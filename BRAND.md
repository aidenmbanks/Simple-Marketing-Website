# Smpl Mktg — Brand direction

A quick reference for the visual identity. The actual tokens live in
`src/styles/global.css` (the `@theme` block) so they're easy to tweak in one
place.

## The feeling
Boutique, warm, and human — a small business that genuinely helps other small
businesses. Uncluttered and calm, so the design itself feels like a *relief*
from marketing complexity. Approachable for a shop or restaurant owner, never
cold/SaaS, never loud growth-hacker energy. Polished and trustworthy, never
cheap-looking.

## Throughline
**“Marketing made simple — and affordable.”**

## Colour palette
Warm “paper” surfaces with a friendly terracotta primary and a calm sage-green
secondary. All text combinations meet WCAG AA contrast.

| Token            | Hex       | Use                                   |
| ---------------- | --------- | ------------------------------------- |
| `paper`          | `#FBF8F3` | Page background (warm off-white)      |
| `card`           | `#FFFFFF` | Raised cards / panels                 |
| `line`           | `#ECE3D8` | Hairline borders                      |
| `ink`            | `#2A2622` | Primary text (warm near-black)        |
| `muted`          | `#6F665D` | Secondary text (AA on paper)          |
| `clay`           | `#B5512C` | **Primary** — terracotta (AA w/ white)|
| `clay-dark`      | `#93401F` | Hover / pressed                       |
| `peach`          | `#F4E3D6` | Soft clay tint (icon chips, fills)    |
| `sage`           | `#3C7A6F` | **Secondary** accent (calm green)     |
| `sage-dark`      | `#2F6058` | Sage text on tint                     |
| `sage-tint`      | `#E4EEEA` | Sage fill (callouts)                  |

Why these: terracotta reads warm, handmade and inviting (think clay, kraft
paper, a neighbourhood café) rather than corporate blue; sage grounds it and
nods to growth without shouting. The cream background keeps everything soft.

## Typography (Google Fonts — free)
- **Headings — Fraunces** (serif): soft, characterful, a little boutique.
- **Body — Figtree** (sans): warm, rounded, highly legible humanist sans.

The serif/sans pairing gives personality up top and calm readability in the
copy. Loaded in `src/layouts/BaseLayout.astro`.

## Logo / wordmark
Text-based wordmark “**Smpl** Mktg” (ink + clay) next to a small SVG mark: a
sprout inside a rounded terracotta tile — a friendly nod to *growth, made
simple*. No custom illustration or external asset; it's pure SVG and scales
anywhere. See `src/components/Logo.astro` and `public/favicon.svg`.

## Imagery & illustration
No hotlinked stock. We use simple, on-brand SVG: line icons (`Icon.astro`), a
custom hand-built storefront illustration on the home hero
(`components/illustrations/Storefront.astro`), a loose hand-drawn underline
accent (`Underline.astro`), and a soft dot texture (`.dot-grid`) instead of
heavy gradient blobs. Photography slots use the `Figure` component with
clearly-marked, one-line-swappable placeholders (see the README). The
social-share card (`public/og-default.svg`) is an on-brand placeholder — see
the README for swapping in a PNG.

## Layout principles
Generous whitespace, a single readable column max-width (`container-page`,
72rem), clear type hierarchy, rounded corners, and one obvious primary action
on every screen: **Book a free consultation**.
