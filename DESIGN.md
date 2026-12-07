---
name: Waitforit
description: Tufte marginalia typography and paper-and-ink austerity for Obsidian and Waitforit Companion.
colors:
  warm-paper: "#faf9f6"
  charcoal-paper: "#262523"
  charcoal-elevated: "#2b2a27"
  ink-light: "#353431"
  ink-dark: "rgb(238 236 231 / 0.86)"
  muted-light: "rgb(25 24 22 / 0.64)"
  muted-dark: "rgb(238 236 231 / 0.58)"
  hairline-light: "rgb(39 37 34 / 0.16)"
  hairline-dark: "rgb(244 242 238 / 0.15)"
  mineral-red: "oklch(52% 0.075 28deg)"
  mineral-orange: "oklch(52% 0.07 58deg)"
  mineral-yellow: "oklch(64% 0.068 85deg)"
  mineral-green: "oklch(54% 0.062 155deg)"
  mineral-cyan: "oklch(55% 0.055 205deg)"
  mineral-blue: "oklch(50% 0.058 245deg)"
  mineral-purple: "oklch(52% 0.058 300deg)"
  mineral-pink: "oklch(55% 0.062 350deg)"
typography:
  display:
    fontFamily: "ET Book, Chill Jinshu Song, Noto Serif SC, Georgia, serif"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "ET Book, Chill Jinshu Song, Noto Serif SC, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.28
  title:
    fontFamily: "ET Book, LXGW WenKai Screen, Kaiti SC, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "ET Book, Chill Jinshu Song, Noto Serif SC, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.72
  marginalia:
    fontFamily: "ET Book, LXGW WenKai Screen, Kaiti SC, Georgia, serif"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.56
  label:
    fontFamily: "Gill Sans, Gill Sans Nova, Optima, Segoe UI, system-ui, PingFang SC, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 400
    letterSpacing: "0.04em"
  mono:
    fontFamily: "Commit Mono, Sarasa Mono SC, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.85em"
    fontWeight: 400
    lineHeight: 1.58
rounded:
  none: "0px"
  menu: "4px"
  toggle: "18px"
spacing:
  measure: "41rem"
  margin-track: "12.5rem"
  margin-gap: "1.75rem"
  fullwidth: "68rem"
components:
  button-primary:
    backgroundColor: "{colors.ink-light}"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.none}"
    padding: "6px 14px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.none}"
    padding: "5px 11px"
  overlay-surface:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.none}"
---

# Design System: Waitforit

## Overview

**Creative North Star: "The Quiet Monograph — 纸墨静书"**

Waitforit treats every Obsidian workspace, note, bookshelf, and paginated spread as a printed scholarly monograph resting on warm paper. Rather than decorating the interface with cards, boxes, or saturated accent pills, hierarchy comes from centered proportion, typographic voice contrast, hairline rules, and deliberate whitespace.

The system balances two modes: **Read** (the centered `41rem` column with Tufte marginalia and footnotes) and **Operate** (receding Bare Chrome, crisp hairline modals/settings, the multi-format Bookshelf, and the Reader HUD). On Operate surfaces, controls stay quiet at rest and snap into sharp focus on hover or keyboard navigation.

**Key Characteristics:**
- Warm day paper (`#faf9f6`) and charcoal night paper (`#262523`) with subtle radial illumination and `120px` paper grain.
- Zero border-radius geometry (`0px`) everywhere except floating menus (`4px`) and capsule toggles (`18px`).
- Strictly low-chroma OKLCH Mineral Ink accents (`c <= 0.08`) that degrade to pure monochrome under `body.e-ink`.

## Colors

Waitforit uses a restrained two-pole paper-and-ink neutral ramp paired with eight low-chroma Mineral Ink pigments (`OKLCH c <= 0.08`).

### Primary
- **Paper Ink (`--wf-ink`)**: `#353431` (Light, `11.82:1` AAA) / `rgb(238 236 231 / 0.86)` (Dark, `9.95:1` AAA). Used for running prose, primary CTAs, active indicators, and focus rings.

### Secondary (Mineral Ink Semantic Accents, `c <= 0.08`)
- **Vermilion (`--color-red` / `--wf-hl-red`)**: `oklch(52% 0.075 28deg)` (L) / `oklch(70% 0.072 28deg)` (D) — Errors, `[!danger]`, `🔴` highlights, `[!]` tasks.
- **Ochre (`--color-orange` / `--wf-hl-orange`)**: `oklch(52% 0.07 58deg)` (L, WCAG AA) / `oklch(73% 0.068 58deg)` (D) — Warnings, `[!warning]`, `🟠` highlights, `[?]` tasks, search matches.
- **Mineral Yellow (`--color-yellow` / `--wf-hl-yellow`)**: `oklch(64% 0.068 85deg)` (L) / `oklch(78% 0.065 85deg)` (D) — `🟡` main-idea highlight wash.
- **Pine Green (`--color-green` / `--wf-hl-green`)**: `oklch(54% 0.062 155deg)` (L) / `oklch(72% 0.058 155deg)` (D) — Success, `[!success]`, `🟢` highlights, Graph tag nodes.
- **Celadon (`--color-cyan`)**: `oklch(55% 0.055 205deg)` (L) / `oklch(72% 0.052 205deg)` (D) — `[!tip]`, `[!abstract]`, `[!important]` callouts.
- **Indigo Ink (`--color-blue` / `--wf-hl-blue`)**: `oklch(50% 0.058 245deg)` (L) / `oklch(70% 0.055 245deg)` (D) — `[!info]`/`[!note]` callouts, `🔵` highlights, `[>]` tasks.
- **Plum (`--color-purple` / `--wf-hl-purple`)**: `oklch(52% 0.058 300deg)` (L) / `oklch(71% 0.055 300deg)` (D) — `[!example]` callouts, `🟣` highlights.

### Neutral
- **Warm Paper (`--wf-paper`)**: `#faf9f6` (L) / `#262523` (D) — Primary reading sheet and surface base.
- **Elevated Charcoal (`--modal-background` Dark)**: `#2b2a27` (D, opaque `alpha: 1`) — Floating modals, prompts, and popovers in dark mode.
- **Muted Ink (`--wf-muted-ink`)**: `rgb(25 24 22 / 0.64)` (L, `5.21:1` AA) / `rgb(238 236 231 / 0.58)` (D, `5.34:1` AA) — Marginalia, secondary labels, metadata, and instructions.
- **Faint Ink (`--wf-faint-ink`)**: `rgb(25 24 22 / 0.38)` (L) / `rgb(238 236 231 / 0.36)` (D) — Strictly reserved for decorative syntax tokens (`cm-formatting`, `#` prefix) and non-critical ticks.
- **Hairline (`--wf-hairline`)**: `rgb(39 37 34 / 0.16)` (L) / `rgb(244 242 238 / 0.15)` (D) — `1px` borders, dividers, and rules.

### Named Rules
**The Low-Chroma Mineral Rule.** All semantic colors stay at `OKLCH c <= 0.08` and map to pure `--wf-ink` in `body.e-ink`.

## Typography

**Display & Prose Font:** `"ET Book"`, Songti CJK stack (`"Chill Jinshu Song", "Noto Serif SC", "Songti SC", "SimSun"`), `Georgia, serif`
**Italic & Marginalia Font:** `"ET Book"`, upright Kaiti CJK stack (`"LXGW WenKai Screen", "LXGW WenKai", "Kaiti SC", "KaiTi"`), `Georgia, serif`
**UI Label Font:** `"Gill Sans", "Gill Sans Nova", "Optima", "Segoe UI", system-ui`, Sans CJK stack, `sans-serif`
**Mono Font:** `"Commit Mono"`, `"Sarasa Mono SC"`, `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

**Character:** Classical book typography paired with humanist sans-serif chrome. `font-synthesis-style: none` forbids synthetic oblique slant on CJK glyphs while preserving bold weights.

### Hierarchy
- **Inline Title** (`400`, `2.1rem` / `1.65rem` phone, `1.25` lh, `-0.005em` tracking): Note titles and Bookshelf masthead.
- **H1** (`400`, `2rem` / `1.52rem` phone, `1.28` lh): Document chapters.
- **H2 / H3** (`400`, `1.5rem` / `1.22rem`, `italic` / upright Kaiti): Section and subsection headers.
- **H4 / H5 / H6** (`400`, `1.04rem` / `0.95rem` / `0.88rem`, `small-caps`): Minor structural labels.
- **Body** (`400`, `1rem`, `1.72` lh, `41rem` measure): Long-form reading and editing.
- **Marginalia** (`400`, `0.86rem`, `1.56` lh, `--wf-muted-ink`): Sidenotes, `[!margin]`, footnotes, TOC excerpts.
- **Label / UI** (`400–500`, `0.74rem–0.85rem`): Chrome tabs, settings, buttons, and badges.

## Layout

- **Tufte Grid (`@container wf-leaf`)**: Prose stays strictly centered at `var(--wf-main-width, 41rem)`. At `min-width: 68.01rem`, `[!margin]`, `.sidenote`, and `.wf-lp-fn-aside` project into the right `12.5rem` track separated by `1.75rem`. At `min-width: 50rem`, `|wide` and `#full` elements break out symmetrically up to `68rem`.
- **Bookshelf Split**: Desktop renders a flexible main bookcase + `330px` right inspector. Tablet (`<= 900px`) slides the inspector as a right drawer; Phone (`<= 540px`) presents a `2`-column cover grid and a bottom sheet inspector.
- **Book Reader Stage**: Full-height flex viewport with CSS multi-column pagination (`1P` or `2P` spread) and a `36px` bottom colophon bar.

## Elevation & Depth

Surfaces are **flat by default**. Depth is communicated by `1px` hairlines (`--wf-hairline`), subtle tonal contrast (`--background-secondary`, dark `#2b2a27` modal lift), and `--wf-menu-shadow` reserved strictly for transient floating overlays (`.modal`, `.prompt`, `.menu`, `.tooltip`, `.notice`, Reader popovers, and Bookshelf book covers). Under `body.e-ink`, all shadows, veils, and grain textures are removed (`box-shadow: none`).

## Shapes

Strict **zero-radius (`0px`)** geometry across cards, inputs, buttons, callouts, tables, tags, checkboxes, and overlays. Only two platform exceptions exist: floating `.menu` (`4px` radius, `2px` items) and Obsidian's capsule toggle switches (`--toggle-radius: 18px`).

## Components

- **Workspace Chrome**: Bare Chrome dims inactive tabs/trees (`0.30` L / `0.38` D) and restores to `1` on hover/`:focus-within`; active items use `2px` left ink hairlines or subtle underlines.
- **Modals, Prompts & Settings**: Strictly opaque paper surfaces, flat zero-radius inputs (`--input-shadow: none`), `2px` left ink selection bars on `.suggestion-item.is-selected` and `.vertical-tab-nav-item.is-active`.
- **Blocks & Ledger**: Booktabs three-rule tables (`tabular-nums`), unboxed `2px` left-border Mineral Ink callouts, inverted `column-reverse` epigraphs, Duo-Ink hairline code blocks, and zero-radius Properties pills.
- **Companion Surfaces**: Bookshelf (`waitforit-bookshelf`), Book Reader (`waitforit-book-reader`), Wave Ink-Rail TOC (`.wf-md-toc-host`), Reading Annotations (`.wf-anno-*`), and Paper Lightbox (`.wf-lightbox`) all bind `--wf-paper`, `--wf-ink`, `--wf-hairline`, `--wf-font-*`, and `--wf-hl-*`.

## Do's and Don'ts

- **Do** use `var(--wf-hairline)`, `var(--wf-ink)`, and `var(--wf-paper)` so Light, Dark, Publish, and E-Ink stay coherent.
- **Do** guard app-only Theme rules with `@if not target.$publish` and keep `publish.css <= 32 KB`.
- **Don't** add `!important`, `100vh`, `@layer`, `scrollbar-width: thin`, external `url()`, or high-chroma (`c > 0.08`) colors.
- **Don't** add rounded corners to buttons, inputs, cards, or tags, or flatten `--toggle-radius` to `0px`.
