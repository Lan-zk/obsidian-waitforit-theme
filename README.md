<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/logo-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/logo-light.svg">
  <img alt="Waitforit Emblem" src="./assets/logo-light.svg" width="96">
</picture>

# Waitforit

**An Obsidian reading and writing theme shaped like a quiet printed book resting on warm paper.**  
Uniting Edward Tufte's outer marginalia typography with paper-and-ink austerity.

English | [简体中文](./README-zh.md)

[![Release](https://img.shields.io/github/v/release/Lan-zk/obsidian-waitforit-theme?style=flat-square&color=191816)](https://github.com/Lan-zk/obsidian-waitforit-theme/releases)
[![Obsidian](https://img.shields.io/badge/Obsidian-1.14%2B-191816?style=flat-square)](https://obsidian.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-191816?style=flat-square)](./LICENSE)

![Waitforit Theme Preview](./screenshot.png)

</div>

---

## Overview

**Waitforit** is designed for deep reading, long-form writing, and scholarly note-taking in Obsidian (`1.14+`). Its core layout holds the prose column strictly centered at every viewport width while projecting marginalia into the natural outer right whitespace—built with zero rounded corners, zero redundant color blocks, zero `!important` overrides, and zero external network requests.

## Features

- **Centered Sheet & Outer Marginalia**
  - Keeps a `41rem` main column strictly centered across all window widths.
  - On wide panes (`>= 68.01rem`), `> [!margin]` callouts and `.sidenote` notes float into a `12.5rem` outer right margin track in **both Reading View and Live Preview**—automatically stepping back inline when you click inside a margin note to edit.
  - On split panes, narrow windows (`< 68rem`), and mobile screens, marginalia fold cleanly into upright Kaiti inline asides or interactive `⊖ / ⊕` drawers (`> [!margin]+`).
- **Bilingual Book Voices (`ET Book` + CJK Songti / Upright Kaiti)**
  - Bundles clean-room Latin WOFF2 subsets of **ET Book** (`size-adjust: 106%`) and **Commit Mono** directly inside `theme.css` (`100%` offline, `0` external requests).
  - Enforces `font-synthesis-style: none` and `font-synthesis-weight: auto`: `H2`/`H3`, blockquotes, and `*emphasis*` render true Latin old-style italic paired with **upright CJK Kaiti** (preserving bold hierarchy without slanted pseudo-italics).
  - Applies CJK-first punctuation spacing (`text-autospace: normal`, `text-spacing-trim: space-first`).
- **Editorial Content Blocks**
  - Inverted epigraphs (`> [!epigraph] — Attribution`), `<span class="newthought">` small-caps lead-ins, unboxed `2px` Mineral Ink callouts (`OKLCH c <= 0.08`), Duo-Ink hairline code blocks, **Booktabs** three-rule tables (`lining-nums tabular-nums`), archival Properties colophon ledger, unboxed `#tag`, and 7-state pen-mark checkboxes (`[ ]`, `[x]`, `[/]`, `[-]`, `[>]`, `[!]`, `[?]`).
- **Native Six-Color Mineral Highlights**
  - Re-inks Obsidian `1.14+` native `==🔴colored==` highlights with low-chroma Mineral pigments in **both Reading View and Live Preview**, with E-Ink monochrome collapse, `print-color-adjust: exact` print washes, and Obsidian Publish support.
  - Plain `==highlights==` render as a faint pencil-ink wash by default (visually separating unclassified first-pass marks from keyed 🟡 highlights).
- **Math & Theorem Callouts + Official Snippets**
  - Styles `[!math]`, `[!theorem]`, `[!lemma]`, and `[!proof]` in the same unboxed Mineral Ink rhythm, with italic statement bodies and a QED tombstone.
  - Ships nine opt-in snippets in [`snippets/`](./snippets/README.md) compiled from `src/snippets/`: multi-column callout grids, embed/media controls, literary/CJK helpers, editorial callouts, table helpers, reading atmosphere, semantic checkboxes, extended paper tints, and Publish reading enhancements.
- **Quiet Bare Chrome & A4 Handout Print**
  - Inactive tabs, ribbon, and sidebars recede to a whisper (`30%` light / `38%` dark) while active items remain `>= 78%` legible, restoring to `100%` on hover or `:focus-within`.
  - Built-in `@media print` exports notes as an A4 Tufte two-column handout (or centered single-column manuscript via Style Settings).

## Markdown Conventions

### Margin Notes & Foldable Drawers

```markdown
> [!margin]
> Unnumbered margin note: floats beside centered prose on wide panes (>= 68.01rem) and returns inline while editing in Live Preview.

> [!margin]+ Margin Note · Click to Expand
> Collapsible margin note: renders an interactive `⊖ / ⊕` drawer on narrow panes and mobile devices.
```

### Epigraphs

```markdown
> [!epigraph] — Edward R. Tufte, *Beautiful Evidence*
> Good design is clear thinking made visible.
```

### Fullwidth Breakout, Bases & Opt-Out Helpers

- **Per-note wide layout**: add `cssclasses: [table-wide]`, `cssclasses: [img-wide]`, `cssclasses: [fullwidth]`, or `cssclasses: [bases-plain]` (hides embedded Bases toolbars) in YAML frontmatter.
- **Per-note wide opt-out**: add `override` (e.g. `cssclasses: [table-wide, override]`) to suppress wide/cards/print breakout on that note.
- **Single wide block**: `> [!note|wide] Title`, `![[diagram.svg#full]]`, or `![alt|wide](chart.png)`.
- **Diagram adaptation**: `![[chart.svg#invert]]` (inverts in dark mode) or `![[sketch.png#blend]]` (multiplies onto warm paper in light mode).

### Six-Color Mineral Highlights

Place a color emoji immediately after `==` (with no space):

```markdown
==🟡Less is more when seeking peace==   ← 🟡 keyed thesis (mineral yellow wash)
==🔴Re-read Volume II before Friday==    ← 🔴 keyed action (mineral red wash)
==Unclassified first-pass highlight==    ← plain pencil-ink wash
```

## Customization (Style Settings & Presets)

Waitforit works **100% out of the box without any plugins**. Installing **[Style Settings](https://github.com/mgmeyers/obsidian-style-settings)** unlocks 34 bilingual (`EN / 中文`) schema entries (section headings, toggles, sliders, voice selectors, and pigment pickers) plus 6 importable presets in the [preset guide](./presets/README.md):

| Preset File | Description |
| :--- | :--- |
| [`01-kaiti-marginalia-default.json`](./presets/01-kaiti-marginalia-default.json) | **Default**: Songti prose + Kaiti marginalia (matches out-of-the-box defaults) |
| [`02-songti-marginalia.json`](./presets/02-songti-marginalia.json) | **Scholarly**: Songti prose + smaller Songti marginalia for critical editions |
| [`03-wenkai-manuscript.json`](./presets/03-wenkai-manuscript.json) | **Manuscript**: Warm WenKai calligraphy across both prose and marginalia |
| [`04-eink-monochrome.json`](./presets/04-eink-monochrome.json) | **E-Ink**: Zero grain, zero veil, zero chroma, always-solid chrome |
| [`05-academic-density.json`](./presets/05-academic-density.json) | Academic density with wider prose, inline captions, Mineral Ink syntax, and framed tags |
| [`06-drafting-calm.json`](./presets/06-drafting-calm.json) | Calm drafting with Focus Mode, WenKai prose and notes, and asterism rules |

> **Design Note on Accent Color**: Waitforit uses a monochrome paper-and-ink hierarchy with low-chroma Mineral Ink (`OKLCH c <= 0.08`) and intentionally ignores Obsidian's custom neon accent color picker.

### Official CSS Snippets

Optional, copy-paste snippets live in [`snippets/`](./snippets/README.md). They are compiled from `src/snippets/` so they inherit the theme's tokens; enable only the ones you need in **Settings → Appearance → CSS snippets** (see [`snippets/README.md`](./snippets/README.md) for the full 9-snippet reference):

- `wf-multi-column.css` — `> [!multi-column]` grids, `[!blank]`, `dw2`/`dw3` weights, and multi-column lists
- `wf-embed-and-media.css` — embed modifiers (`clean`, `no-title`, `no-h1`, `nlk`), `embed-strict`, `img-grid` / `[!grid]`, and `.iframe-wrapper`
- `wf-literary-and-cjk.css` — `cjk-indent`, `poem`, `justified`, and paper-and-ink `cloze`
- `wf-editorial-callouts.css` — `[!infobox]`, `[!timeline]`, and `code-line-number`
- `wf-table-helpers.css` — `table-small`, `table-tiny`, `table-numbers`, `table-nowrap`, `row-lines`, `col-lines`
- `wf-reading-atmosphere.css` — Reading View progressive edge blur, 3px hover scrollbar, and `wf-inverted-selection`
- `wf-semantic-checkboxes.css` — four extra geometric checkbox states (`[<]`, `[*]`, `[i]`, `["]`)
- `wf-paper-tints.css` — extended Xuan / Bamboo / Night Slate paper tints (`cssclasses: [tint-warm-xuan]` etc.)
- `wf-publish-enhance.css` — Publish column dimming, active outline indicator, `@view-transition`, `index-list`, and `:target` footnote highlight (append to root `publish.css`)

### Configuration Priority (Theme ↔ Companion)

Theme Style Settings are the source of truth for prose, marginalia, E-Ink, and focus states. Waitforit Companion only overrides a voice when you actively select a non-`default` font preset in its settings; leaving it on `default` preserves the theme's ET Book + Songti/Kaiti stack. Its shader and motion features respect `body.e-ink`, `body.wf-focus-mode`, and `prefers-reduced-motion: reduce`.

## Plugin Compatibility & Obsidian Publish

- **Tier 1 (Deeply Styled)**: Style Settings, Obsidian Bases, Canvas, Graph, PDF Viewer, Dataview, [Waitforit Companion](https://github.com/Lan-zk/obsidian-waitforit-companion).
- **Tier 2 (Compatible)**: Tasks, Outliner, Calendar, Excalidraw, Kanban.
- **Obsidian Publish**: A lightweight [`publish.css`](./publish.css) (without Base64 desktop font subsets) is built and attached to every GitHub Release.

## Companion Plugin

Pair this theme with **[Waitforit Companion](https://github.com/Lan-zk/obsidian-waitforit-companion)** to unlock:
- Paginated **Book Reader** (`1P` / `2P` spreads, physical page curl & cover slide turns, cross-chapter search)
- Left-edge **ink-rail outline** with proximity wave motion and section-excerpt hover preview
- PDF-style **reading & book annotations** synced to `[^r-N]` Tufte sidenotes
- Automatic Markdown `[^1]` → **Tufte sidenotes** conversion and **24 fps WebGL2 Meadow** backdrop
- **Virtual multi-note books** (folder / MOC), book-end linked mentions, remaining reading time, pinned marginalia references, and editorial HTML book export

## Installation

### Option 1: Obsidian Community Themes / BRAT
1. Open **Settings → Appearance → Themes → Manage** and search for **Waitforit** (or install via [BRAT](https://github.com/TfTHacker/obsidian42-brat) using `Lan-zk/obsidian-waitforit-theme`).
2. Select **Waitforit** as your active theme.

### Option 2: Manual Installation
1. Download `manifest.json` and `theme.css` from the latest [GitHub Release](https://github.com/Lan-zk/obsidian-waitforit-theme/releases).
2. Place them in `<YourVault>/.obsidian/themes/Waitforit/`.
3. Enable **Waitforit** in **Settings → Appearance → Themes**.

## Development

```bash
npm ci
npm run check          # Dart Sass build + stylelint + budget/contract gates + style assertions
npm run shots          # Regenerate specimen, mobile, and 512x288 screenshot.png previews
npm run release 1.3.0  # Stage release artifacts and SHA256SUMS.txt in dist/release/
```

## Documentation & License

- [Product](./PRODUCT.md) · [Design](./DESIGN.md) · [Roadmap](./ROADMAP.md) · [Changelog](./CHANGELOG.md)
- [Credits & Bundled Font Licenses (`ET Book` MIT & `Commit Mono` OFL-1.1)](./CREDITS.md)
- Released under the [MIT License](./LICENSE).
