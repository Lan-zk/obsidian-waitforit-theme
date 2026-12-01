# Waitforit

![Waitforit Preview](./screenshot.png)

**Waitforit** is an Obsidian (`1.14+`) reading and writing environment shaped like a quiet printed book resting on warm paper—uniting **Edward Tufte**'s marginalia typography (`ET Book` + CJK Songti/upright Kaiti) with **paper-and-ink** austerity.

**Waitforit** 是一款面向深度阅读与长文写作的 Obsidian（`1.14+`）主题，将 **Tufte 讲义版式**（拉丁 `ET Book` + 中文书宋正文 / 端正楷书眉批）与克制的**纸墨美学**融为一体：正文始终严格居中，宽屏右侧留白自然承载眉批边注，全界面零圆角、零冗余色块、零 `!important`。

---

## Highlights · 核心特性

- **Permanently Centered Sheet + Outer Marginalia（永久居中版心 + 右侧外挂边注）**
  - The `41rem` Main Column stays **100% centered** at every window width.
  - When a note pane is wide enough (`>= 68.01rem`), `> [!margin]` callouts and `.sidenote` notes float into the natural right whitespace (`12.5rem` Margin Track) in **both Reading View and Live Preview**—automatically stepping back inline while you click inside a margin note to edit it.
  - On split panes, narrow windows (`< 68rem`), and mobile, marginalia fold cleanly into inline Kaiti asides or interactive `⊖ / ⊕` drawers (`> [!margin]+`).
- **Authentic Bilingual Book Voices（拉丁 `ET Book` + 中文书宋/文楷分层声部）**
  - Bundles clean-room Latin WOFF2 subsets of **ET Book** (`size-adjust: 106%`) and **Commit Mono** directly inside `theme.css` (`0` network requests, `100%` offline).
  - Enforces `font-synthesis-style: none` + `font-synthesis-weight: auto`: `H2/H3`, blockquotes, and `*emphasis*` render true Latin italic paired with **upright CJK Kaiti（中文楷书端正不伪斜，且保留粗体层级）**.
  - CJK-first shared punctuation (`“ ” ‘ ’ — … ·`) plus native `text-autospace: normal` and `text-spacing-trim: space-first`.
- **Editorial Content Blocks（无框学术内容块）**
  - Inverted epigraphs (`> [!epigraph] — Attribution`), `<span class="newthought">` small-caps lead-ins, unboxed `2px` Mineral Ink callouts (`OKLCH c <= 0.08`), Duo-Ink hairline code blocks, **Booktabs** three-rule tables (`lining-nums tabular-nums`), archival Properties colophon ledger, unboxed `#tag`, and 7-state pen-mark checkboxes (`[ ]`, `[x]`, `[/]`, `[-]`, `[>]`, `[!]`, `[?]`).
- **Six-Color Mineral Highlights（原生六色矿物墨高亮）**
  - Obsidian `1.14+` native `==🔴colored==` highlights re-inked with low-chroma Mineral pigments in **both Reading View and Live Preview**, with E-Ink mono collapse, A4 print washes, and Obsidian Publish support; plain `==highlights==` render as a faint pencil-ink wash (未分类), visually distinct from keyed 🟡 highlights.
- **Quiet Bare Chrome & Print Handout（淡墨退隐界面与 A4 双栏讲义打印）**
  - Inactive tabs, ribbon, and sidebars recede to a soft whisper (`30%` light / `38%` dark) while active items remain `>= 78%` legible, restoring to `100%` on hover or keyboard focus (`:focus-within`).
  - Built-in `@media print` exports notes as an A4 Tufte two-column handout (or single-column manuscript via Style Settings).

---

## Markdown Conventions · 常用写作语法

### 1. Margin Notes & Foldable Drawers · 边注与窄屏抽屉

```markdown
> [!margin]
> 无编号边注：宽屏（>= 68.01rem）下自动浮于居中正文右侧；Live Preview 点击改字时自动回到正文流。

> [!margin]+ 眉批 · 点击展开
> 带 `+` 或 `-` 的可折叠边注：窄屏与手机端自动呈现 `⊖ / ⊕` 抽屉开关。
```

### 2. Epigraphs · 章节题词

```markdown
> [!epigraph] — Edward R. Tufte, *Beautiful Evidence*
> Good design is clear thinking made visible.
```

### 3. Symmetric Fullwidth Breakout & Media Helpers · 对称宽幅突破与图表滤镜

- **Per-note wide tables / images**: add `cssclasses: [table-wide]` or `cssclasses: [img-wide]` (or `fullwidth`) in YAML frontmatter.
- **Single wide block**: `> [!note|wide] Title` or `![[diagram.svg#full]]` / `![alt|wide](chart.png)`.
- **Dark-mode chart inversion / paper multiply**: `![[chart.svg#invert]]` (inverts in dark mode) or `![[sketch.png#blend]]` (multiplies onto warm paper in light mode).

### 4. Six-Color Mineral Highlights · 六色矿物墨高亮

Obsidian `1.14+` natively colors a highlight when a color emoji hugs the opening marks:

```markdown
==🟡若你寻求安宁，少做一些==   ← 🟡 keyed 主旨（mineral yellow wash）
==🔴周五前重读第二卷==         ← 🔴 keyed 待办（mineral red wash）
==还有待分类的普通高亮==       ← plain，faint pencil-ink wash（未分类）
```

- The emoji must sit **immediately after `==`** (one space breaks the highlight entirely); the right-click Format menu, the `==` suggester, and per-color hotkeys are all native interactions.
- Waitforit re-inks all six slots (`--wf-hl-red/orange/yellow/green/blue/purple`) with Mineral Ink and exposes them, plus a strength slider (`--wf-hl-strength`), in Style Settings — keep custom colors within the same hue neighborhood (vermilion yes, cyan no): the emoji is the color promise stored in the file.

---

## Style Settings & Presets · 个性化开关与 4 套预设

Waitforit works **100% out of the box without any plugins**. Installing **[Style Settings](https://github.com/mgmeyers/obsidian-style-settings)** unlocks 20 bilingual (`EN / 中文`) switches, sliders, and 4 importable presets in [`presets/`](./presets/):

| Preset File | Style · 预设说明 |
| :--- | :--- |
| [`01-kaiti-marginalia-default.json`](./presets/01-kaiti-marginalia-default.json) | **Default · 书宋正文 + 文楷眉批**：开箱默认经典搭配 |
| [`02-songti-marginalia.json`](./presets/02-songti-marginalia.json) | **Scholarly · 书宋正文 + 小号书宋边注**：适合严肃文献校勘与学术札记 |
| [`03-wenkai-manuscript.json`](./presets/03-wenkai-manuscript.json) | **Manuscript · 全文文楷手稿风**：正文与眉批皆采用温润楷书 |
| [`04-eink-monochrome.json`](./presets/04-eink-monochrome.json) | **E-Ink · 墨水屏零彩高对比**：关闭纸纹与纸纱、零彩色、界面常驻清晰 |

> **Note on Obsidian Accent Color**: By design, Waitforit uses a monochrome paper-and-ink hierarchy with low-chroma OKLCH Mineral Ink (`c <= 0.08`) for semantic states and intentionally ignores Obsidian's custom neon accent color picker.

---

## Plugin Compatibility Tiers · 插件兼容分级

- **Tier 1 (Guaranteed · 一级原生精调)**: Style Settings, Obsidian Bases (flat `1px` top-hairline cards & clean tables), Canvas, Graph, PDF Viewer (isolated), Dataview.
- **Tier 2 (Compatible · 二级友好兼容)**: Tasks, Outliner, Calendar, Excalidraw, Kanban.
- **Obsidian Publish**: A lightweight [`publish.css`](./publish.css) (`~29 KB`, without Base64 desktop fonts) is built and attached to every GitHub Release.

---

## Installation & Development · 安装与本地开发

- **BRAT / Manual**: Download `manifest.json` and `theme.css` from the latest [GitHub Release](https://github.com/Lan-zk/obsidian-waitforit-theme/releases) into `<Vault>/.obsidian/themes/Waitforit/`.
- **Build & Verify Locally**:
  ```bash
  npm ci
  npm run check        # Dart Sass build + stylelint-config-obsidianmd + budget & headless Chrome assertions
  npm run shots        # Generate specimen, mobile, and 512x288 screenshot.png previews
  ```

## Documentation & License · 文档与许可

- [Domain Glossary](./GLOSSARY.md) · [Architecture Decision Records](./docs/adr/) · [Changelog](./CHANGELOG.md)
- [Credits & Bundled Font Licenses (`ET Book` MIT & `Commit Mono` OFL-1.1)](./CREDITS.md)
- Theme code is released under the [MIT License](./LICENSE).
