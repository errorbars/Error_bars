# Error Bars design system

The rules every page follows. Read this before adding a page, a component or a theme.
If a design skill or a habit disagrees with this file, this file wins (see "Overrides" at the end).

## What the site is

A small magazine of science articles (physics, math, chemistry, biology) written by friends.
Two jobs, two modes:

- **Homepage and subject pages** help a reader pick a story. Structure follows National
  Geographic's homepage: a "Latest stories" column, one big photo story, cards below.
- **Article pages** are for reading. Comfortable measure, real typographic hierarchy,
  equations typeset properly, nothing moving.

The look comes from printed science magazines (the inspiration boards in this repo's history):
covers of Science, Nature, New Scientist, COSMOS, The Biologist, Genes to Cells, mid-century
Scientific American, encyclopedia plates and risograph collage infographics. Readers choose
one of four **themes**; the layout never changes between themes, only color, type, texture
and image treatment.

## Principles

1. **Themes remap tokens, not layout.** Every component reads semantic tokens (`--bg`, `--fg`,
   `--s-ink` …). A theme is a new set of values plus a few treatments, never new markup.
2. **One source of truth for color.** `src/_data/themes.json` holds every theme color. The site's
   CSS (`/css/themes.css`), the theme menu swatches and the contrast checker all read it.
3. **Subject color is information.** Each subject keeps the same hue family in every theme so
   readers learn it: physics warm red-orange, math yellow-ochre, chemistry violet-blue,
   biology green.
4. **Read mode is quiet.** Articles get no decoration beyond the drop cap, rules and equations.
5. **Spend boldness once per theme.** Archive's is the paper and plates, Riso's the two-ink
   duotone photos, Cosmos's the Bodoni masthead on deep indigo, Journal's the black front page.

## Layout

| Token | Value | Use |
|---|---|---|
| `--wrap` | 1240px | Max content width |
| `--gutter` | clamp(16px, 4vw, 40px) | Side padding, at least 16px on phones |
| `--header-h` | 72px | Sticky header height |

Breakpoints (max-width): **960px** (nav collapses into Menu, front page stacks, grids go to two
columns), **720px** (lead, contact and contribute stack; cards go to one column),
**480px** (tiles, products and footer go to one column; hero photo becomes 4:5).

Content is left-aligned everywhere. Nothing is centered except the logo mark's squares.

The header is sticky, so the page keeps `scroll-padding-top` equal to the header height plus
16px: focused fields and `#anchor` targets always land below it.

## Spacing (4px base)

| Token | px | | Token | px |
|---|---|---|---|---|
| `--s-1` | 4 | | `--s-7` | 32 |
| `--s-2` | 8 | | `--s-8` | 40 |
| `--s-3` | 12 | | `--s-9` | 48 |
| `--s-4` | 16 | | `--s-10` | 64 |
| `--s-5` | 20 | | `--s-11` | 80 |
| `--s-6` | 24 | | `--s-12` | 96 |

Fluid spacing always runs between two scale steps, for example section padding
`clamp(48px, 7vw, 96px)` and grid gaps `clamp(20px, 2.5vw, 32px)`.
More space above a heading than below it. Tight inside a group, generous between groups.

## Type

### Roles and sizes

| Token | Phone → desktop | Role |
|---|---|---|
| `--t-1` | 52 → 96px | Subject page name |
| `--t-2` | 40 → 64px | Page titles: article title, Shop, Contact |
| `--t-3` | 32 → 52px | Hero story title, "Latest stories", lead story, contribute heading |
| `--t-4` | 26 → 36px | Section titles (Subjects, Keep reading, subject rows) |
| `--t-5` | 20 → 24px | Card titles, contact headings |
| `--t-6` | 18px | Latest-list headlines, product names |
| `--t-prose` | 18 → 20px | Article body text |
| `--t-body` | 16px | Interface text, card summaries |
| `--t-small` | 14px | Dates, captions, hints, footer note |
| `--t-label` | 12px (Archive 15px small caps) | Subject labels, "Read" |

Adjacent levels differ by at least 1.2× at every width, except where a second cue does the work:
`--t-6`/`--t-body` (18/16) differ by weight (600 vs 400), `--t-body`/`--t-small` (16/14) by color
(`--fg2`), `--t-small`/`--t-label` (14/12) by capitals and tracking.

Headings use `text-wrap: balance`; prose uses `text-wrap: pretty`. Prose measure stays at or
under 70 characters (max-width 820px including gutters). Display type never exceeds 6rem and
tracking never goes below −0.04em.

### Families per theme

| Theme | Display (mastheads, big titles) | Headlines (cards, lists) | Body and interface | Article text |
|---|---|---|---|---|
| Journal | Schibsted Grotesk 800 | Schibsted Grotesk 700 | Schibsted Grotesk | Source Serif 4 |
| Archive | Old Standard TT 700 | Old Standard TT 700 | Old Standard TT | Old Standard TT |
| Riso | Archivo 800, 68% width, capitals | Archivo 700, 85% width | Archivo | Archivo |
| Cosmos | Bodoni Moda 800 | Schibsted Grotesk 700 | Schibsted Grotesk | Schibsted Grotesk |

All fonts are self-hosted from `src/fonts` under the SIL Open Font License. A theme's fonts
download only when that theme is in use.

Why these: Old Standard TT is modelled on late-19th-century scientific publications, the type of
encyclopedia plates and early journals. Archivo's width axis gives Riso the condensed poster
headlines of the collage infographics. Bodoni Moda is the high-contrast didone of the COSMOS
and Science mastheads; Cosmos keeps a sans for reading because light text on dark reads better
in a sans. Cosmos article text gets +0.005em tracking and 1.75 line height to compensate for
light-on-dark. Cosmos turns off optical sizing: Bodoni Moda's display optical size has hairlines
so thin that letters like "y" and "W" look split from their neighbours on screen.

## Color

Semantic tokens, set per theme in `src/_data/themes.json`:

| Token | Role |
|---|---|
| `--bg`, `--bg2`, `--card` | Page canvas, alternate band, card surface |
| `--fg`, `--fg2` | Main text, secondary text |
| `--line`, `--line-strong`, `--field` | Hairlines, strong rules, form field borders |
| `--inv-bg`, `--inv-fg`, `--inv-fg2`, `--inv-line` | Dark bands: front page, contribute, footer, page banners |
| `--btn-bg`, `--btn-fg` | Primary button |
| `--accent` | The theme's signature ink (selection, small highlights) |
| `--danger` | Form errors: message text and the invalid field's border |
| `--focus`, `--inv-focus` | Keyboard focus ring on light / dark bands |
| `--physics`, `--physics-ink`, `--physics-inv` (×4 subjects) | Mark (bars, dots), label text on light, label text on dark |

Components use `.s-physics` (etc.), which sets `--s-mark`, `--s-ink` and `--s-inv`.

| | Journal | Archive | Riso | Cosmos |
|---|---|---|---|---|
| Canvas | `#FFFFFF` | `#ECE4CF` aged paper | `#EEEBE4` riso paper | `#0C0B1E` deep indigo |
| Text | `#000000` | `#221D17` warm ink | `#1B2A6B` blue ink | `#EEEDF7` |
| Secondary | `#4A4F57` | `#584E40` | `#44508A` | `#ABA9CA` |
| Dark band | `#000000` | `#221D17` | `#2E49B3` riso blue | `#05040F` |
| Accent | `#F2C230` yellow | `#9B2C20` oxide red | `#E0453C` riso red | `#E0559B` nebula magenta |
| Physics | `#FF7A45` / `#B23A0A` | `#B0472A` / `#93361C` | `#E0453C` / `#B02C24` | `#FF8A4C` |
| Math | `#F2C230` / `#8A6100` | `#B8901E` / `#6F540C` | `#E9C143` / `#6B5000` | `#F5C25B` |
| Chemistry | `#A98BFF` / `#6D3FD6` | `#7D4A7C` / `#663A65` | `#2E49B3` / `#2C46AE` | `#B9A8FF` |
| Biology | `#3FD19A` / `#0C7050` | `#5C7A3A` / `#425A27` | `#1E9C6B` / `#126B48` | `#5FD1A6` |

Subject cells show mark / label-on-light. Colors were sampled from the inspiration covers:
Archive from the Inca infographic and Hydrozoa plate papers (`#E1DBC2`, `#ECDBB1`) and the red of
Science 1979 (`#982A22`); Riso from Teatro Griego and Science 1988 blues (`#4560CA`, `#3865A3`),
Exposure Therapy's red (`#CC4A43`) and Science's yellow (`#E6BE47`); Cosmos from Nature's
"Brain development" navy (`#0E0A2E`) and The Biologist's magenta.

### Contrast

`python3 scripts/check-contrast.py` checks every pair below in every theme and fails if any
falls short. Current result: **160 pairs, 0 failures.**

- Text (body, secondary, labels, buttons, selection, errors): at least **4.5:1**
- Form field borders, error borders and focus rings: at least **3:1**
- Text over photos sits on a gradient scrim and is checked on the rendered page

Tightest pairs (still passing): Archive field border on the alternate band 3.31:1,
Journal math label on the alternate band 4.85:1, Riso physics label and Riso error text on the
alternate band 4.88:1.

## Texture and images

| Theme | Page texture | Photo treatment |
|---|---|---|
| Journal | none | as shot |
| Archive | faint paper grain | monochrome sepia, multiplied onto the paper, grain on top |
| Riso | finer paper grain | two-ink duotone (riso blue shadows, paper highlights) with a halftone dot screen |
| Cosmos | none | as shot |

Every photo sits in a `.media` frame so treatments apply in one place. Photos inside article
text get a simpler filter (no duotone). Uploaded photos stay in color in the files; treatments
are only CSS, so switching theme back to Journal shows the original.

Riso display headings carry a small red offset, the misregistration of a two-ink print. Only on
large display type, never on body text or anything smaller than `--t-4`.

## Shape

- Corners: 0 on photos, cards and bands. Buttons and fields: 2px (Journal, Cosmos), 0 (Archive, Riso).
- Borders: 1px hairlines in `--line`; 2px for fields; Archive uses a double rule under the header
  and above section heads, like a printed page.
- No shadows, no glass, no gradients except the photo scrims that keep text readable.

## Motion

Tokens: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--dur-press: 160ms`, `--dur-ui: 200ms`,
`--dur-hover: 240ms`.

| What | How | Why |
|---|---|---|
| Homepage hero on load | photo settles from 103% to 100% over 900ms; title lines fade up 8px, 60ms apart | The one authored moment per page load |
| Card hover | photo scales to 1.03 inside its frame; subject bar rises from the bottom edge | Feedback, gated to real pointers |
| Nav hover | underline draws from the left | Feedback |
| Button press | scales to 0.97 | Feedback |
| Theme menu | opens from its button: 0.96 → 1 scale with fade, 200ms; closes in 150ms | Spatial: shows where it came from |
| Theme change | whole page crossfades, 240ms | Prevents a jarring jump |

Only `transform`, `opacity` and `clip-path` animate. Never `transition: all`, never `ease-in`.
Hover motion only under `(hover: hover) and (pointer: fine)`. With reduced motion on, nothing
moves: fades stay, transforms are removed.

## Components

- **Header**: logo (four subject squares + name in the theme's display face), subject links,
  Shop, Contact, Theme, Write for us. Under 960px: logo, Theme, Menu.
- **Theme menu**: a button showing the current theme's colors; opens a panel with four options,
  each previewed in its own colors and display face. Arrow keys move between options and apply
  them; Escape or a click outside closes it. The choice is saved in the browser. With no saved
  choice the site follows the device: dark mode gets Cosmos, light mode gets Journal. Hidden
  when JavaScript is off.
- **Subject label**: the subject's name above a headline, links to the subject page.
- **Stripe title**: section heading with a four-color bar (one block per subject).
- **Hero story**, **Latest list**, **Story card** (light, plain and dark variants), **Subject tile**,
  **Lead story**, **Product**, **Page banner**, **Contact form**, **Footer**.
- **Article**: subject label, title, summary, byline row, photo with caption and credit, prose
  with drop cap, pull quotes, equations in a tinted panel, "Keep reading".

## Forms

Labels above fields. On send, every problem shows at once, under its field, in `--danger` with an
"!" marker, and says what to do ("Enter an email address like name@example.com."). The field gets
`aria-invalid` and is described by its message; focus moves to the first problem; the message
clears as soon as the field is edited.

The contact form sends to Formspree in the background and confirms on the page ("Message sent.
We'll reply within a few days."). If sending fails, it says so and offers the email address.
Without JavaScript it falls back to the browser's own checks and a normal post.

The form only appears once `formspreeId` in `src/_data/site.json` is a real ID. Until then the
Contact page shows the email address instead, and every build prints a reminder.

## Adding things

- **A page**: re-read this file first. Use existing tokens and components; add no colors.
- **A theme**: add an entry to `src/_data/themes.json`, a font block and treatments in
  `src/css/style.css` under `[data-theme="id"]`, then run the contrast checker.
- **A subject**: add it to `subjects.json` and give it mark, ink and inv colors in every theme.

## Overrides

Where the design skills used to build this site disagree with this file, this file wins:

- **Impeccable bans labels above headings.** Kept: the subject label carries real information
  and a link, and it is the NatGeo structure the site was asked to follow.
- **Impeccable bans one-sided bars.** Kept for stripe titles (NatGeo's "Latest stories" marker)
  and pull quotes, a print convention. Removed from equation panels.
- **Impeccable bans hard offset shadows outside neobrutalist work.** Riso's offset is a print
  misregistration on display text only, not a box shadow.
- **Taste: no captions under images.** Overridden: articles keep captions and photo credits,
  as magazines do, and credits are needed for licensed photos.
- **Taste: one section per screen, photo quotas, shader effects, card lift.** Not used; they are
  rules for company websites, not a magazine. Cards get one hover effect, not three.
- **The setup guide's stack (Next.js, Tailwind).** Not used: Eleventy keeps articles as simple
  Markdown files friends can add on github.com.
