# Changelog

All notable changes to **Waitforit** are documented in this file.

## [1.5.0] — 2026-12-13「字体再瘦身、Canvas 与 Bases 三视图精修及等宽 Booktabs 表格」

### Added

- Completed Canvas paper-and-ink styling in `src/50-plugins/_core-views-and-pdf.scss`: `0px` group containers and labels, Mineral Ink `--canvas-color-1..6` node accents, orthogonal/curved path & label rules, focused/selected borders, and `body.e-ink` fallback.
- Completed Obsidian Bases three-view styling in `src/50-plugins/_bases-dataview.scss`: Booktabs Table, top-hairline Cards, hairline List view, `0px` toolbar/filter pills, empty state, and `body.e-ink` fallback.
- Added `test-vault/20-plugins/Waitforit Library.base`, `test-vault/10-stress/ai-longform.md`, `test-vault/QA-MATRIX.md`, and `[test:N2]` style assertions in `scripts/test-styles.mjs`; expanded `test-vault/00-specimen/board.canvas` and `test-vault/20-plugins/catalog.base`.

### Changed

- Re-subsetted embedded ET Book and Commit Mono WOFF2 fonts (`scripts/subset-fonts.py`, `scripts/encode-assets.mjs`) while preserving D1-A CJK punctuation yield (`theme.css` `221.49 KB → 215.58 KB / 225 KB`).
- Aligned default Booktabs tables to `width: 100%` matching the centered `41rem` prose column with `overflow-x: auto` wrapper fallback (`src/40-blocks/_tables-and-ledger.scss`).
- Synced `README.md`, `README-zh.md`, `PRODUCT.md`, and `ROADMAP.md` (9 official snippets, 6 curated presets, N1–N4 evolution completion).

### Fixed

- Excluded Companion AI citation asides (`.sidenote:not(.wf-ai-citation-aside)::before`) from the numbered `0.` sidenote counter prefix in `src/30-prose/_marginalia.scss`.

## [1.4.1] — 2026-12-11「纸墨细线滚动条与墨水屏滚动条对比度优化」

### Changed

- Added semantic Obsidian scrollbar tokens (`--scrollbar-bg`, `--scrollbar-thumb-bg`, `--scrollbar-active-thumb-bg`) in `src/00-tokens/_obsidian-map.scss` and global `body:not(.native-scrollbars)` 0px-radius paper-and-ink hairline scrollbars in `src/20-workspace/_bare-chrome.scss`.
- Added high-contrast monochrome scrollbar overrides for `body.e-ink` in `src/00-tokens/_mineral-and-radii.scss`.

## [1.4.0] — 2026-12-09「CSS 预算瘦身、9 个官方代码片段生态、精选预设与生态兼容」

### Added

- Expanded official snippets in `src/snippets/` → `snippets/` from 4 to 9: added `wf-embed-and-media`, `wf-literary-and-cjk` (`cjk-indent`, `poem`, `justified`, paper-and-ink `cloze`), `wf-editorial-callouts` (`[!infobox]`, `[!timeline]`, `code-line-number`), `wf-table-helpers`, and `wf-reading-atmosphere`, plus `[!blank]` / `dw2`–`dw3` / multi-column lists in `wf-multi-column`, Publish `@view-transition` / `index-list` in `wf-publish-enhance`, and snippet-local `/* @settings */` in `wf-paper-tints` (`scripts/build.mjs`).
- Added bilingual `presets/README.md` and 2 curated Style Settings presets (`presets/05-academic-density.json`, `presets/06-drafting-calm.json`).
- Added pure-variable `--nn-theme-*` skinning for Notebook Navigator (`src/50-plugins/_community-ecosystem.scss`) and basic hairline/zero-radius styling for Obsidian Web Viewer (`src/50-plugins/_core-views-and-pdf.scss`).
- Added `ROADMAP.md` unifying the Theme + Companion release roadmap.

### Changed

- Reclaimed ~4.5 KiB by factoring repeated `.markdown-preview-view` / `.markdown-source-view` selector chains (`src/30-prose/_marginalia.scss`, `src/40-blocks/_fullwidth-media.scss`, `src/60-utilities/_cssclasses.scss`) and tightening `src/style-settings.css` prose (`theme.css` `220.63 KiB / 225 KiB`, `publish.css` `30.49 KiB / 32 KiB`).
- Synced `README.md` / `README-zh.md` links to `PRODUCT.md`, `DESIGN.md`, and `ROADMAP.md`, and added `npm run test` + `SHA256SUMS.txt` upload to `.github/workflows/ci.yml`.

### Fixed

- Added `sup { line-height: 0; }`, heading/marginalia inline `code` scaling + iOS `-webkit-text-size-adjust: 100%`, `.mermaid svg { max-width: 100%; height: auto; }`, full `#blend` / `#invert` / `#invertW` media filter parity, dark-mode `--wf-night-bright` hover ink lift, and Bases mobile embed/header-hover fixes.

## [1.3.0] — 2026-12-08「全局编辑美学重构、WCAG 对比度与真 E-Ink 模式」

### Added

- Added `PRODUCT.md` and `DESIGN.md` establishing the Waitforit product positioning, editorial design principles, and cross-surface visual baseline.

### Changed

- Performed an editorial UI/UX polish across workspace chrome, modals, settings, tooltips, prose typography, callouts/blocks, and Obsidian Publish parity.
- Upgraded muted and faint ink contrast toward WCAG AA, unified `:focus-visible` focus rings across interactive controls, and hardened true E-Ink mode (zero paper grain, shadows, or transitions).

### Fixed

- Fixed `wf-no-grain` selector specificity, print `.workspace::after` artifact, and Bookshelf paper veil coverage while keeping `theme.css` (`<= 225 KB`) and `publish.css` (`<= 32 KB`) within budget.

## [1.2.1] — 2026-12-06「移动端书架顶栏修复与跨端自动化门禁」

### Fixed

- Included `[data-type="waitforit-bookshelf"]` in mobile floating `.view-header` (`position: absolute; z-index: 5`) and phone paper veil coverage (`src/60-utilities/_mobile.scss`), preventing mobile bookshelf pane headers from squeezing content or showing seams.

### Added

- Added cross-repo verification (`npm run verify:all`) and expanded `scripts/check-budget.mjs` + `scripts/lint-self-test.mjs` with historical Obsidian/cross-platform regression gates: banning `@layer`, raw `100vh`, `scrollbar-width: thin`, `--toggle-radius: 0`, CM6/app selectors in `publish.css`, awkward Chinese copy terms, and missing Windows/Linux CJK/mono font fallbacks (`SimSun`, `Noto Sans CJK SC`, `Consolas`).
- Added Bookshelf veil/typography and mobile floating `.view-header` assertions to `scripts/test-styles.mjs`.

### Changed

- Pruned unreferenced design/architecture docs after a 3×3 blinded ablation eval and replaced root instructions with a minimal `AGENTS.md`.

## [1.2.0] — 2026-12-06「公式与证明、官方 Snippets、Publish 阅读增强与独立书架适配」

### Added

- Styled `[!math]`, `[!theorem]`, `[!lemma]`, and `[!proof]` callouts: unboxed Mineral Ink chrome, hidden default pencil icon, italic statement bodies with upright nested `<em>` for theorem/lemma, and a flow-root QED tombstone for proofs (`src/40-blocks/_epigraph-and-callouts.scss`).
- Added `:not(.override)` per-note opt-out on wide/cards/print breakout `cssclasses` (`src/60-utilities/_cssclasses.scss`, `_print.scss`) and `cssclasses: [bases-plain]` to hide embedded Bases toolbars (`src/50-plugins/_bases-dataview.scss`).
- Four opt-in official snippets compiled from `src/snippets/` into `snippets/`: `wf-multi-column`, `wf-semantic-checkboxes` (`[<]`, `[*]`, `[i]`, `["]`), `wf-paper-tints` (`tint-warm-xuan`, `tint-bamboo`, `tint-night-slate`), and `wf-publish-enhance` (Publish side-column dimming, active outline hairline, and `:target` footnote highlight).
- Added Waitforit paper veil, grain, and font skinning for Companion's standalone Bookshelf view (`[data-type="waitforit-bookshelf"]` in `src/10-surfaces/_veil-and-grain.scss` and `src/50-plugins/_waitforit-companion.scss`).
- Documented the Theme ↔ Companion configuration priority contract: Style Settings own the base prose/marginalia voices and E-Ink/focus state; Companion presets only override a voice when the user actively picks a non-`default` option.
- Added a bilingual `test-vault/README.md` describing the reusable Showcase Vault layout (`00-specimen`, `10-stress`, `20-plugins`, `30-showcase`).

### Changed

- Compressed production `theme.css` (`~220 KB`) while linting expanded `dist/theme.expanded.css` and `dist/publish.expanded.css`, quantized paper grain PNGs to 2-bit indexed assets, and split CM6/App rules out of `publish.css` (`~31.9 KB <= 32 KB`).
- Upgraded the Theme ↔ Companion contract to v2 (`docs/06-companion-theme-contract.md`) with 0.4.0 overlay skins and E-Ink guards (`src/50-plugins/_waitforit-companion.scss`).
- Refreshed the Companion integration list for `0.4.0`: standalone multi-format bookshelf, virtual multi-note books, linked mentions, remaining reading time, pinned marginalia references, and editorial HTML export.
- Refined Chinese Style Settings labels and descriptions in `src/style-settings.css` to clearer, more natural modern Chinese.
- Synced `manifest.json` / `package.json` to `1.2.0` and added the official-market submission checklist (`docs/07-release-checklist.md`).

## [1.1.6] — 2026-12-03「Tooltip 与瞬态组件样式优化及 Canvas 留白修复」

### Added

- Styled `.tooltip` (paper-and-ink scrim, hairline border, hidden raw triangle pointer, monospace hotkey), `.notice`, `.menu-item`/`.menu-separator`, `.modal-bg`/`.modal-title`/`.prompt`/`.suggestion-item`/`.suggestion-hotkey`/`kbd`, `.document-search-container`, `.drag-ghost`, `.nav-file-tag`, `.flair`, `select.dropdown`, and `.clickable-icon.is-active`, with full `body.e-ink` protection (`src/20-workspace/_modals-menus.scss`).

### Fixed

- Added top and bottom vertical padding (`padding-block`) to `.canvas-node-content.markdown-embed` and its inner preview/editor scrollers so Canvas text and embedded note cards preserve breathing room (`src/50-plugins/_core-views-and-pdf.scss`).
- Removed deprecated `.wf-anno-collapse-tab` skin rules (`src/50-plugins/_waitforit-companion.scss`).

## [1.1.5] — 2026-12-02「移动端顶栏层级与底部渐隐修复」

### Fixed

- Raised mobile floating `.view-header` to `z-index: var(--layer-cover, 5)` while keeping `.is-floating-nav` transparent, fixing Live Preview / Reading View top header buttons being covered and unclickable on iOS (`src/60-utilities/_print-and-mobile.scss`).
- Moved mobile Markdown bottom safe-area padding from outer `.view-content` into inner `.markdown-preview-sizer` / `.cm-content`, so Companion's bottom scroll-edge fade aligns symmetrically with the bottom of the reading viewport instead of being stranded in outer padding.

## [1.1.4] — 2026-12-02「移动端体验与布局修复」

### Fixed

- Preserved Obsidian mobile's native `position: absolute` floating `.view-header` while keeping desktop `.view-header` `position: relative`, eliminating the duplicate 111px top blank gap on mobile (`src/60-utilities/_print-and-mobile.scss`).
- Excluded `[data-type="waitforit-book-reader"]` from mobile `.view-content` bottom padding so Book Reader manages its own safe-area and navbar clearance cleanly.
- Exempted `.copy-code-button`, `.wf-reader-search .clickable-icon`, `.wf-reader-fn-pop .clickable-icon`, `.wf-anno-note-pop .clickable-icon`, and `.wf-md-toc-card .clickable-icon` from `44×44px` `.clickable-icon` inflation on mobile.
- Added `body.is-phone` responsive heading scale (`1.65rem` inline title, `1.52rem` H1), compact table cell padding, widened `--wf-veil-size-x: 96%` paper protection over Meadow, larger mobile task checkboxes (`1.05rem`), enlarged `.wf-margin-toggle` touch hit-targets, and a non-trapping dimmed Focus Mode header/navbar on mobile.

## [1.1.3] — 2026-12-02「目录浮层与进度刻度适配」

### Added

- Added Waitforit skin and ink-state rules for Companion `.wf-md-toc-preview` floating section preview card and `.wf-md-toc-tick.is-past` / `.is-hovered` progress states across paper and `body.e-ink` modes (`src/50-plugins/_waitforit-companion.scss`).

## [1.1.2] — 2026-12-02「阅读标注样式与单页背景收敛」

### Added

- Added Waitforit skin styles for Companion annotation bars, floating bar, swatches, inline note popover, and editorial `<u>` underline across Reading View and Book Reader (`src/30-prose/_selection-and-search.scss`, `src/50-plugins/_waitforit-companion.scss`).

### Fixed

- Narrowed single-page Book Reader `--wf-veil-size-x` to `60%` for smoother continuous paper lighting across Windows and macOS (`src/50-plugins/_waitforit-companion.scss`).

## [1.1.1] — 2026-12-02「跨端细节修复」

### Fixed

- Restored capsule `--toggle-radius: 18px` in `src/00-tokens/_mineral-and-radii.scss` so settings switch tracks match the circular thumb cleanly on Windows and Linux while preserving `--checkbox-radius: 0px` for task checkboxes.
- Added Windows `"SimSun"`, Linux `"Noto Sans CJK SC"`, and `"Cascadia Mono" / Consolas` fallback stacks in `src/00-tokens/_typography.scss`.

## [1.1.0] — 2026-12-01「六色矿物墨」

### Added

- Re-inked Obsidian `1.14+` native six-color highlights (`==🔴text==` emoji syntax) with low-chroma Mineral Ink pigments in **both Reading View (`mark[data-highlight]`) and Live Preview (`.cm-highlight-*`)**, via `--wf-hl-*` pigment slots aliasing the Mineral palette plus a `--wf-hl-strength` wash percentage (`src/00-tokens/_mineral-and-radii.scss`, `src/30-prose/_selection-and-search.scss`); zero inline padding keeps CM6 formatting-widget fragments seamless inside one highlight.
- Added bilingual Style Settings section "Six-Color Mineral Highlights": one strength slider (`10–45%`) and six light/dark `variable-themed-color` pigment pickers (`src/style-settings.css`).
- Added `print-color-adjust: exact` so plain washes and six-color highlights keep their ink on A4 print / PDF export (`src/60-utilities/_print-and-mobile.scss`); `publish.css` inherits the same slots for Obsidian Publish (colored highlights natively rendered since Publish `2026-10-27`).
- Split `--wf-font-latin-*` and `--wf-font-cjk-*` typography token hooks (`src/00-tokens/_typography.scss`, `src/60-utilities/_style-settings-hooks.scss`) and added Waitforit Companion `0.2.0` skin integration (`src/50-plugins/_waitforit-companion.scss`, `src/50-plugins/_community-ecosystem.scss`, `docs/06-companion-theme-contract.md`) covering Book Reader surfaces, left-edge ink rail TOC (`.wf-md-toc-card` / `.wf-md-toc-tick`), static `.wf-reader-meta-label`, and inline search.

### Changed

- Plain `==highlights==` now render as a faint pencil-ink wash (`--wf-ink 9%` light / `11%` dark) instead of mineral yellow, visually separating "未分类 first-pass" from keyed 🟡 highlights for two-pass reading; the E-Ink preset collapses the six pigments and the wash to uniform mono ink (`--wf-hl-strength: 10%`).

## [1.0.0] — 2026-11-27「上架」

### Added
- Added bilingual (`EN / 中文`) Style Settings schema (`src/style-settings.css`, `24 / 35` items) covering surfaces, centered sheet & marginalia geometry, CJK prose/marginalia voices, editorial block toggles (`D-1` / `D-2` / `D-3` alternatives), and Focus / E-Ink modes (`src/60-utilities/_style-settings-hooks.scss`).
- Added 4 importable Style Settings presets in `presets/` (`01-kaiti-marginalia-default.json`, `02-songti-marginalia.json`, `03-wenkai-manuscript.json`, `04-eink-monochrome.json`) with automated equivalence verification between uninstalled Style Settings and the default preset.
- Added `.published-container` layout adapter (`src/60-utilities/_publish-layout.scss`) for lightweight `publish.css` (`~28.6 KB`), `512×288` `screenshot.png` community market preview, GitHub Actions CI/Release workflow (`.github/workflows/ci.yml`), and comprehensive bilingual `README.md`.

## [0.4.0] — 2026-11-27「安静的界面」

### Added
- Implemented Bare Chrome workspace fading (`30%` light / `38%` dark idle whisper while keeping active tabs & files `>= 78%` legible), hover + keyboard `:focus-within` full restoration, Focus Mode (`body.wf-focus-mode`), window drag region safety, translucent fallback, and stacked tabs (`src/20-workspace/_bare-chrome.scss`).
- Implemented inline SVG shepherd's crook cursors (hotspot `23 3` + `body.wf-system-cursor`) with strict `.cm-content` I-beam and splitter resize boundaries, zero-radius `:focus-visible` rings, `prefers-reduced-motion: reduce`, and `forced-colors: active` guards (`src/10-surfaces/_cursor-and-motion.scss`).
- Implemented monochrome/Mineral Ink Graph View, Canvas toolbar, Backlinks/Outline polish, built-in PDF viewer isolation (`src/50-plugins/_core-views-and-pdf.scss`), and unboxed top-`1px`-hairline flat cards & Booktabs tables for Obsidian Bases and Dataview (`src/50-plugins/_bases-dataview.scss`).
- Implemented `@media print` A4 Tufte two-column handout (`D-3-A`, left `63%` prose + right `31%` marginalia + `156%` fullwidth tables, plus `body.wf-print-single` opt-in) and `.is-mobile` / `.is-phone` safe-area & `>= 44px` tap-target ergonomics (`src/60-utilities/_print-and-mobile.scss`).

## [0.3.0] — 2026-11-27「内容块」

### Added
- Implemented `> [!epigraph] — Attribution` inverted epigraphs, `span.newthought` small-caps lead-ins, editorial blockquotes, and unboxed `2px` Mineral Ink hairline Callouts (`src/40-blocks/_epigraph-and-callouts.scss`).
- Implemented top/bottom `1px` hairline code blocks with Duo-Ink zero-color syntax typography by default (`D-2a-A`), optional `body.wf-syntax-mineral` switch, subtle inline code, and zero-radius `<kbd>` keycaps (`src/40-blocks/_code.scss`).
- Implemented Booktabs academic three-rule tables with lining `tabular-nums` (`zero` vertical borders) and unboxed Properties colophon ledger (`src/40-blocks/_tables-and-ledger.scss`).
- Implemented unboxed marginal `#tag` (`D-2b-A` + `body.wf-tag-stamp`), seven-state editorial pen-mark checkboxes without completed-item strikethrough (`D-2c-A` + `body.wf-task-strike`), hover-revealed list indentation guides, and centered `26%` hairline `---` rules (`D-2d-A` + `body.wf-list-guides-always`, `body.wf-hr-asterism`) (`src/40-blocks/_tags-tasks-lists.scss`).
- Added editorial Kaiti image captions, MathJax display equation overflow protection, dark-mode `#invert` / print Mermaid handling (`src/40-blocks/_fullwidth-media.scss`), `0.3.0` specimen suite (`blocks.md`, `tasks.md`, `media.md`), and `harness/blocks.html` offline assertions (`theme.css` `197.42 KB / 250 KB`).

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
