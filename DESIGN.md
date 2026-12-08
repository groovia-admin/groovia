# GrooVia marketing site — design system

The single place the site's shared values live is `:root` in `style.css`.
Everything below is a token there. Write a value through the token, never as
a literal.

## Where the palette comes from

It is the **GrooVia application's** palette, copied from
`dashboard/src/app/globals.css` in `groovia-admin/groovia-bot`. The site and
the product a shopkeeper signs into are one brand, and the two already share
the same logo file.

It also fixed an accessibility failure. The site's previous brand teal
`#2A8C8C` measures **4.02:1** on white — under the 4.5:1 WCAG AA floor — and
was used for link and nav text sitewide. `--brand` `#00685F` is **6.68:1** on
the same background.

| Token | Value | Use |
|---|---|---|
| `--brand` | `#00685F` | Links, accents, nav text |
| `--brand-dark` | `#005049` | Button and CTA surfaces |
| `--brand-hover` | `#003B35` | Hover on those surfaces |
| `--brand-light` | `#89F5E7` | Light accent |
| `--ink` | `#0B1C30` | Headings, footer surface |
| `--ink-muted` | `#3D4947` | Body text |
| `--ink-faint` | `#5F6C69` | Captions, meta |
| `--surface-card` | `#FFFFFF` | Cards, page background |
| `--surface` | `#F6FAF9` | Alternating section bands |
| `--surface-hover` | `#EAF3F1` | Pills, eyebrows, outgoing bubbles |
| `--surface-border` | `#BCC9C6` | Control edges, where definition matters |
| `--border` | `#DCE6E3` | Card edges — deliberately lighter than the app's |
| `--success` `--warning` `--error` | app values | State |
| `--wa-green` | `#1FAF5B` | **Only** where the subject is the WhatsApp connection |
| `--on-ink*` | — | Text on the `--ink` footer |

### Legacy aliases

`--teal`, `--teal-dark`, `--teal-tint`, `--ink-soft`, `--bg`, `--bg-alt` all
point at the tokens above, so existing rules re-skin without being rewritten.
Prefer the real names in new code.

## Spacing — 4px base

`--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 20 · `-6` 24 · `-8` 32 ·
`-10` 40 · `-12` 48 · `-14` 56 · `-16` 64 · `-20` 80 · `-24` 96

Derived from the values already in the stylesheet, not assumed. Before this
the project had no base at all, which every consistency check flagged.

**The base is not yet enforced everywhere.** The sections written before it
existed still carry raw px values off the base (5, 6, 10, 14, 18, 22, 26, 28,
44, 72) and sizes off the type scale (12.5, 13.5, 14.5 px), and the `.legal`
region sizes in `rem` while the rest of the sheet uses `px`. New rules use the
tokens; the old ones are a tracked cleanup, not a licence. `--space-16`,
`--space-24`, `--text-base`, `--text-lg`, `--shadow-sm`, `--success-dark`,
`--wash` and `--wa-green` are defined but not yet referenced.

## Type

`--text-xs` 12 · `--text-sm` 13 · `--text-base` 15 · `--text-md` 17 ·
`--text-lg` 20 · `--text-xl` `clamp(26px,3.5vw,32px)` ·
`--text-2xl` `clamp(34px,5vw,50px)`

This **extends** the application's scale rather than copying it: the app tops
out at 28px because it is a dense dashboard, and a landing page needs display
sizes above that.

Sora for headings and UI labels, Inter for body. Gujarati (`.gu`) uses the
**system** Gujarati face — no webfont is loaded for it.

## Radius and elevation

`--radius-sm` 8 · `--radius` 12 · `--radius-lg` 20 · `--radius-pill` 100px.
Two exceptions carry a comment in the stylesheet: `.phone` (26px) and
`.phone-screen` (18px) are a depicted handset's own geometry.

`--shadow-sm` · `--shadow-md` · `--shadow-lg`, all `--ink` at low alpha. The
channels are written out because `color-mix()` is not safe on the older
Android WebViews this audience uses.

## Rules

- No colour literal outside `:root`.
- No inline `style` attribute. There are currently **zero** across all 9 pages.
- Every text pairing must meet WCAG AA. The sweep in
  `/tmp`-run Playwright covers all 9 pages; at the last run **145 pairings, 0
  failing**.
- Responsive and `prefers-reduced-motion` blocks go **last** in the
  stylesheet, widest breakpoint first. A base rule defined after an override
  wins at equal specificity — that exact mistake once left the hero phone
  clipped on every mobile screen.

## Product showcase, solutions, and the two new pages

Added in the showcase pass. Nothing here introduces a colour, spacing or type
value outside the tokens above.

### Components

| Class | What it is |
|---|---|
| `.showcase` | The section holding the product screenshots, on `--surface`. |
| `.shot` | One screenshot with its caption. `figcaption` first in the markup, so the caption is read before the image. |
| `.shot-split` | The variant for the tall phone shot: caption beside the image, collapsing to one column at 900px. |
| `.frame` / `.frame-bar` / `.frame-dot` / `.frame-url` | Browser chrome drawn in CSS, so a screenshot reads as a screen rather than a picture dropped on the page. |
| `.frame-phone` | The same frame at handset proportions. Its `26px`/`18px` radii are the handset's own geometry, not the UI radius. |
| `.demo-note` | The standing disclosure under the screenshots. |
| `.solutions` / `.solution-grid` / `.solution` | Business types: 3 columns, 2 at 900px, 1 at 640px. |
| `.final-cta` | The closing call to action, on `--ink`. |
| `.facts-on-ink` | `.facts` restated for the dark surface. **It must stay after `.facts li` in the file**: equal specificity, so source order decides. |
| `.fact-list` | The row-per-claim list used on `security.html` and `pricing.html`. |
| `.not-claimed` | The warning-toned box stating what GrooVia does *not* claim. Used once per page, at the top. |

### Screenshots

`assets/product/*.webp`, captured from `docs/demos/` in the private
`groovia-bot` repository — self-contained demo builds with **invented data and
no backend**. No production customer data is used. The demo's phone numbers are
invented but are shaped like real Indian mobile numbers, so they are blurred in
`orders.webp` before publishing.

Each dense dashboard shot ships twice: the full screen at 1440px for desktop,
and a readable detail at 760px served below 640px through `<picture>`. A
1440px dashboard scaled into a 360px column is decoration, not evidence.

Every image carries explicit `width`/`height` and `loading="lazy"`. Total
weight of the eleven files: under 350 KB.

### Claims discipline on `security.html` and `pricing.html`

Both pages open with `.not-claimed`. `security.html` states plainly that
GrooVia holds no certifications, and names its two open items — the rate-limit
race under concurrency and the absent Content Security Policy — rather than
claiming controls it does not have. `pricing.html` publishes the structure
only; there are no numbers, because none are settled.
