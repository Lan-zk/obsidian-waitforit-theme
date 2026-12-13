# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Deep readers, long-form writers, and scholarly note-takers using Obsidian (`1.14+`) in English and Simplified Chinese across desktop, tablet (iPad), phone, Obsidian Publish, and E-Ink hardware.

## Product Purpose

Waitforit unifies Obsidian's reading and writing workspace (`obsidian-waitforit-theme`) with an interactive reading and library companion (`obsidian-waitforit-companion`) into a calm, print-caliber paper-and-ink sanctuary. It makes long-form reading, marginalia authoring, paginated book reading, multi-format shelf curation, and scholarly annotation feel like working inside a well-printed monograph.

## Positioning

- **Strictly centered `41rem` prose measure** with automatic right-margin Tufte marginalia (`[!margin]`, `.sidenote`, and auto-converted `[^1]` footnotes) on wide panes (`>= 68.01rem`), collapsing cleanly into inline drawers on narrow panes and mobile.
- **Four-voice Latin + CJK typography** (`ET Book` + Songti / upright Kaiti, `Gill Sans` / `Optima` UI, `Commit Mono` monospace) with `font-synthesis-style: none` so Chinese emphasis renders in upright Kaiti rather than synthetic slant.
- **Zero-compromise engineering**: zero `!important`, zero external network requests (`100%` offline WOFF2/asset embedding), zero `@layer`, and seamless fallback compatibility when Theme or Companion runs standalone.

## Operating Context

- Obsidian `1.14+` Reading View, Live Preview (CodeMirror 6), popout windows, Obsidian Publish (`publish.css`), A4 PDF print export (`@media print`), Style Settings (`34` controls, `6` presets), and `9` official CSS snippets (`snippets/`).
- Companion plugin workflows: Paginated Book Reader (`1P`/`2P` spreads with curl or cover slide), Multi-Format Bookshelf (`MD`, `Folder`, `MOC`, `PDF`, `EPUB`, `TXT`), Wave Ink-Rail Outline, PDF-style Reading & Book Annotations, Editorial HTML Book Export, and a `24 fps` WebGL2 Meadow backdrop.

## Capabilities and Constraints

- **Theme budgets (`scripts/check-budget.mjs`)**: `theme.css <= 225 KB`, `publish.css <= 32 KB`, `:has() <= 8` (no root/body `:has()`), Style Settings `<= 35` items, zero `!important`, zero non-`data:` `url()`, zero named CSS colors, zero `@layer`, zero `100vh`, zero `scrollbar-width: thin`, `--toggle-radius` kept capsule-shaped (`18px`), zero `--mono-0`/`--mono-100` overrides, and `publish.css` free of editor-only selectors.
- **Companion review & contract (`scripts/lint.mjs`)**: No direct `.style.*` access, no `createElement()`, no `innerHTML`/`outerHTML`/`insertAdjacentHTML`, no network calls (`fetch`/`XHR`/`requestUrl`/`WebSocket`), no `console.log()`, strict 1:1 `EN_MESSAGES` / `ZH_MESSAGES` parity, English UI labels in sentence case, banned Chinese jargon terms blocked, and all CSS selectors scoped to `.wf-*`, `waitforit-book-reader`, or `:where(...)`.
- **Priority contract (Theme ↔ Companion)**: Theme Style Settings remain the baseline for prose, marginalia, E-Ink, and Focus Mode; Companion overrides a voice only when the user explicitly selects a non-`default` preset, and all shader/motion effects step back under `body.e-ink` and `prefers-reduced-motion: reduce`.

## Brand Commitments

- **Paper-and-ink austerity**: Warm day paper (`#faf9f6`), warm charcoal night paper (`#262523`), crisp ink (`#353431` / `rgb(238 236 231 / 0.86)`), and low-chroma OKLCH Mineral Ink accents (`c <= 0.08`).
- **Zero-radius geometry**: Sharp `0px` corners across all sheets, cards, inputs, buttons, callouts, and modals — with only two intentional exceptions (`4px` floating context menus and `18px` toggle switches).
- **Accent restraint**: Intentionally ignores Obsidian's custom neon accent picker to protect reading calm.

## Evidence on Hand

- Visual specimen & regression harness: `harness/` (`specimen.html`, `blocks.html`, `probe-margin.html`, `market-preview.html`, `harness/output/*.png`) and `screenshot.png`.
- Style Settings presets & official snippets: `presets/` (`01`–`06`) and `src/snippets/` -> `snippets/` (9 official snippets).
- Test vault & sibling Companion repo: `test-vault/` and `../obsidian-waitforit-companion`.

## Product Principles

1. **Column Primacy**: The centered `41rem` reading column leads every surface; chrome, sidebars, and tools recede until summoned.
2. **Quiet Receding Chrome**: Inactive tabs, sidebars, ribbon, and status bars fade to soft ink echoes and restore crisply on hover or keyboard focus.
3. **Honest Degradation**: Every feature adapts gracefully across wide desktop spreads, split panes, iPad, 375px phones, Obsidian Publish, A4 print, `prefers-reduced-motion`, and true monochrome E-Ink hardware.
4. **Unified Paper-and-Ink Vocabulary**: Theme and Companion share one design token contract (`--wf-*`) so Bookshelf, Reader, Ink-Rail, and Annotations feel native to the same book.
5. **Zero-Cost Offline Craft**: All fonts, textures, and shaders ship locally with zero external dependencies and strict byte/DOM budgets.

## Accessibility & Inclusion

- WCAG AA contrast (`>= 4.5:1` on muted/UI metadata and mineral ink labels; `>= 7.0:1` on running prose).
- Crisp keyboard `:focus-visible` indicators across workspace chrome, modals, settings, Bookshelf, Reader HUD, Ink-Rail, and Annotations.
- `>= 16px` mobile form inputs to prevent iOS WKWebView auto-zoom, `>= 44px` mobile touch targets where appropriate, `prefers-reduced-motion`, `forced-colors`, and zero-dither `body.e-ink` mode.
