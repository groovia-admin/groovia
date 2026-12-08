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
- No inline `style` attribute. There are currently **zero** across all 7 pages.
- Every text pairing must meet WCAG AA. The sweep in
  `/tmp`-run Playwright covers all 7 pages; at the last run **109 pairings, 0
  failing**.
- Responsive and `prefers-reduced-motion` blocks go **last** in the
  stylesheet, widest breakpoint first. A base rule defined after an override
  wins at equal specificity — that exact mistake once left the hero phone
  clipped on every mobile screen.
