#!/usr/bin/env python3
"""Pre-flight checks for the GrooVia static site.

Catches the three things that have actually broken this site before:
  1. a placeholder string shipped to production (a dead form key discards
     every submission silently, including legal deletion requests);
  2. an internal link or asset path that points at nothing;
  3. a page that is indexable but missing from sitemap.xml, or listed in
     sitemap.xml while carrying noindex;
  4. FAQ structured data that no longer matches the FAQ a visitor reads.
     Google treats a mismatch as a manual-action risk, and the two are in
     separate places in the same file, so they drift silently.

Run it from the repository root. Exits non-zero on any failure.
"""
import html
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = "https://groovia.co.in"
failures = []


def fail(msg):
    failures.append(msg)


def html_files():
    return sorted(f for f in os.listdir(ROOT) if f.endswith(".html"))


# --- 1. placeholders -------------------------------------------------------
UNFINISHED = [
    r"\bTODO\b",
    r"\bFIXME\b",
    r"\bXXX\b",
    r"lorem ipsum",
    r"example\.com",
]
# A placeholder VALUE shipped in markup is a dead form or a dead link. The same
# words appear legitimately in assets/forms.js, which names the placeholder key
# in order to detect it, so these patterns are not applied to JavaScript.
PLACEHOLDER_VALUES = [
    r"YOUR_[A-Z0-9_]+",
    r"\bPLACEHOLDER\b",
]
MARKUP = html_files() + ["style.css", "robots.txt"]
SCRIPTS = ["assets/forms.js", "assets/form-fallback.js"]

for rel, patterns in [(f, UNFINISHED + PLACEHOLDER_VALUES) for f in MARKUP] + \
                     [(f, UNFINISHED) for f in SCRIPTS]:
    path = os.path.join(ROOT, rel)
    if not os.path.exists(path):
        continue
    text = open(path, encoding="utf-8").read()
    for pattern in patterns:
        for m in re.finditer(pattern, text, re.IGNORECASE):
            line = text.count("\n", 0, m.start()) + 1
            fail(f"{rel}:{line}: placeholder left in the shipped file: {m.group(0)!r}")

# The signup and deletion forms are useless without a real Web3Forms key.
for rel in html_files():
    text = open(os.path.join(ROOT, rel), encoding="utf-8").read()
    for form in re.findall(r"<form\b[^>]*>.*?</form>", text, re.S):
        if "api.web3forms.com" not in form:
            continue
        field = re.search(r'<input\b[^>]*name="access_key"[^>]*>', form)
        key = re.search(r'value="([^"]*)"', field.group(0)) if field else None
        if not key:
            fail(f"{rel}: a Web3Forms form has no access_key value")
        elif len(key.group(1)) < 20 or key.group(1).startswith("YOUR"):
            fail(f"{rel}: Web3Forms access_key does not look like a real key")
        # The honeypot arrives with assets/forms.js. Require it only once that
        # file is in the tree, so this check does not depend on merge order.
        if os.path.exists(os.path.join(ROOT, "assets/forms.js")) \
                and 'name="botcheck"' not in form:
            fail(f"{rel}: a Web3Forms form is missing the botcheck honeypot")

# --- 2. internal links and asset paths ------------------------------------
for rel in html_files():
    text = open(os.path.join(ROOT, rel), encoding="utf-8").read()
    for target in re.findall(r'(?:href|src)="([^"]+)"', text):
        if re.match(r"^(https?:|mailto:|tel:|data:|#|//)", target):
            continue
        path_part = target.split("#")[0].split("?")[0]
        if not path_part:
            continue
        # 404.html is served from any depth, so it uses root-relative paths
        candidate = path_part.lstrip("/") if path_part.startswith("/") else path_part
        if candidate == "" or candidate.endswith("/"):
            candidate += "index.html"
        if not os.path.exists(os.path.join(ROOT, candidate)):
            fail(f"{rel}: link or asset points at nothing: {target!r}")

# --- 3. sitemap agrees with the pages -------------------------------------
sitemap = os.path.join(ROOT, "sitemap.xml")
if not os.path.exists(sitemap):
    fail("sitemap.xml is missing")
else:
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    locs = [e.text.strip() for e in ET.parse(sitemap).getroot().findall(".//s:loc", ns)]
    listed = set()
    for loc in locs:
        if not loc.startswith(SITE):
            fail(f"sitemap.xml: entry is not on {SITE}: {loc!r}")
            continue
        rest = loc[len(SITE):].lstrip("/") or "index.html"
        listed.add(rest)
        if not os.path.exists(os.path.join(ROOT, rest)):
            fail(f"sitemap.xml lists a page that does not exist: {loc!r}")

    for rel in html_files():
        text = open(os.path.join(ROOT, rel), encoding="utf-8").read()
        noindex = re.search(r'<meta\s+name="robots"[^>]*noindex', text) is not None
        if rel == "404.html":
            if not noindex:
                fail("404.html should carry meta robots noindex")
            continue
        if noindex and rel in listed:
            fail(f"sitemap.xml lists {rel}, which carries noindex")
        if not noindex and rel not in listed:
            fail(f"{rel} is indexable but missing from sitemap.xml")

    if not os.path.exists(os.path.join(ROOT, "robots.txt")):
        fail("robots.txt is missing")
    else:
        robots = open(os.path.join(ROOT, "robots.txt"), encoding="utf-8").read()
        if f"{SITE}/sitemap.xml" not in robots:
            fail("robots.txt does not point at the sitemap")


# --- FAQ structured data matches the visible FAQ --------------------------
# The JSON-LD is generated from the markup, but nothing stops a later edit
# touching only one of them. Marking up questions a visitor cannot see is
# exactly what Google's structured-data policy forbids.
def _plain(frag):
    frag = re.sub(r"<[^>]+>", "", frag)
    frag = html.unescape(frag)
    return re.sub(r"\s+", " ", frag).strip()


home = os.path.join(ROOT, "index.html")
if os.path.exists(home):
    text = open(home, encoding="utf-8").read()
    visible = [
        (_plain(q), _plain(a))
        for q, a in re.findall(
            r'<div class="faq-item">\s*<h3>(.*?)</h3>\s*<p>(.*?)</p>\s*</div>',
            text,
            re.S,
        )
    ]
    m = re.search(r'<script type="application/ld\+json">\s*(\{.*?\})\s*</script>', text, re.S)
    if not m:
        fail("index.html has no JSON-LD block")
    elif not visible:
        fail("index.html has JSON-LD but no .faq-item markup to check it against")
    else:
        try:
            graph = json.loads(m.group(1).replace("\\u003c", "<")).get("@graph", [])
        except json.JSONDecodeError as exc:
            graph = []
            fail(f"index.html JSON-LD does not parse: {exc}")
        faqs = [n for n in graph if n.get("@type") == "FAQPage"]
        if not faqs:
            fail("index.html JSON-LD has no FAQPage node")
        else:
            marked = [
                (e["name"], e["acceptedAnswer"]["text"])
                for e in faqs[0].get("mainEntity", [])
            ]
            if marked != visible:
                fail(
                    "index.html FAQ structured data does not match the visible FAQ "
                    f"({len(marked)} marked up, {len(visible)} on the page). "
                    "Regenerate the JSON-LD from the markup."
                )

# --- report ---------------------------------------------------------------
if failures:
    print(f"{len(failures)} problem(s) found:\n", file=sys.stderr)
    for f in failures:
        print(f"  {f}", file=sys.stderr)
    sys.exit(1)
print("Site checks passed.")
