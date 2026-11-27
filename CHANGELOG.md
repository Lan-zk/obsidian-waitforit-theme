# Changelog

All notable changes to **Waitforit** are documented in this file.

## [0.1.0] — 2026-11-27「纸与墨」

### Added
- Built modular Dart Sass pipeline (`scripts/build.mjs`, `scripts/encode-assets.mjs`), `stylelint-config-obsidianmd` zero-warning lint gate, budget guardrails (`<= 250 KB`, `:has() <= 8`, `!important = 0`), and headless Chrome offline DOM harness (`npm run check`, `npm run shots`).
- Implemented light (`#faf9f6` / `#353431`) and dark (`#262523` / soft ivory) paper-and-ink tokens, opaque modal/popover protection, zero-radius geometry (`4px` floating menus only), OKLCH low-chroma Mineral Ink (`c <= 0.08` + `body.e-ink`), soft ink-wash selection, search match underline, centered radial `Veil`, and Base64 `120px` static paper grain.
- Bundled Latin WOFF2 subsets of `ET Book` (`size-adjust: 106%`, CJK-first punctuation `unicode-range` per D1-A) and `Commit Mono` (`93.33 KB` WOFF2 total; `theme.css` `164.15 KB`), paired with CJK Songti prose and upright Kaiti italics (`font-synthesis-style: none`, `font-synthesis-weight: auto`), Tufte `H1–H6` scale, `text-autospace: normal` + `text-spacing-trim: space-first` (D1b-A), and three-state monochrome links.
- Added `CREDITS.md`, `LICENSES/`, `test-vault/` specimen suite, experimental marginalia/container probes (`wf-probe-margin.css`, `wf-probe-container.css`), and `docs/releases/0.1.0.md` T1 test checklist.
- Initialized repository baseline with domain glossary (`GLOSSARY.md`), ADRs (`0001`–`0003`), research reports (`docs/01`–`04`), and agile delivery plan (`design/01`–`03`).
