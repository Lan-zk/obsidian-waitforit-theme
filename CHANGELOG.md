# Changelog

All notable changes to **Waitforit** are documented in this file.

## [0.2.0] — 2026-11-27「书页与边注」

### Added
- Implemented permanently centered `41rem` Main Column (`ADR-0004`) with per-leaf inline-size container queries (`@container wf-leaf (min-width: 68.01rem)`) in `src/30-prose/_tufte-grid.scss`, strictly respecting Obsidian's `.is-readable-line-width` toggle.
- Implemented Tufte outer right marginalia (`src/30-prose/_marginalia.scss`) across both Reading View and CodeMirror 6 Live Preview (`> [!margin]`, foldable `> [!margin]+/-`, and `.sidenote` / `.marginnote` hooks), including automatic inline fallback when clicking a margin note to edit (`.cm-active` / `:focus-within`), `< 68rem` `⊖ / ⊕` collapsible drawers, and nested render isolation inside `.hover-popover`, `.markdown-embed`, and `.canvas-node`.
- Implemented symmetric Fullwidth Blocks (`src/40-blocks/_fullwidth-media.scss`, `src/60-utilities/_cssclasses.scss`) for `cssclasses: [table-wide, img-wide, fullwidth, wide]`, `> [!note|wide]`, and `#full` / `|wide` images (`min(68rem, 100cqi - 4rem)`), bypassing CM6 `margin: 0 !important` and `contain: paint !important` with zero `!important`, plus `#invert` and `#blend` media helpers.
- Added `0.2.0` specimen fixtures (`marginalia.md`, `wide.md`, `wide-chart.svg`, `embeds.md`, `board.canvas`), offline container-query & isolation assertions in `scripts/test-styles.mjs`, and `docs/releases/0.2.0.md` (`T2` verification report on Obsidian `1.15.0`).

### Removed
- Retired temporary `0.1.0` experimental CSS snippet probes (`wf-probe-margin.css`, `wf-probe-container.css`) now that marginalia and container queries are integrated into `theme.css` (`180.34 KB / 250 KB`).

## [0.1.0] — 2026-11-27「纸与墨」

### Added
- Built modular Dart Sass pipeline (`scripts/build.mjs`, `scripts/encode-assets.mjs`), `stylelint-config-obsidianmd` zero-warning lint gate, budget guardrails (`<= 250 KB`, `:has() <= 8`, `!important = 0`), and headless Chrome offline DOM harness (`npm run check`, `npm run shots`).
- Implemented light (`#faf9f6` / `#353431`) and dark (`#262523` / soft ivory) paper-and-ink tokens, opaque modal/popover protection, zero-radius geometry (`4px` floating menus only), OKLCH low-chroma Mineral Ink (`c <= 0.08` + `body.e-ink`), soft ink-wash selection, search match underline, centered radial `Veil`, and Base64 `120px` static paper grain.
- Bundled Latin WOFF2 subsets of `ET Book` (`size-adjust: 106%`, CJK-first punctuation `unicode-range` per D1-A) and `Commit Mono` (`93.33 KB` WOFF2 total; `theme.css` `164.15 KB`), paired with CJK Songti prose and upright Kaiti italics (`font-synthesis-style: none`, `font-synthesis-weight: auto`), Tufte `H1–H6` scale, `text-autospace: normal` + `text-spacing-trim: space-first` (D1b-A), and three-state monochrome links.
- Added `CREDITS.md`, `LICENSES/`, `test-vault/` specimen suite, experimental marginalia/container probes (`wf-probe-margin.css`, `wf-probe-container.css`), and `docs/releases/0.1.0.md` T1 test checklist.
- Initialized repository baseline with domain glossary (`GLOSSARY.md`), ADRs (`0001`–`0003`), research reports (`docs/01`–`04`), and agile delivery plan (`design/01`–`03`).
