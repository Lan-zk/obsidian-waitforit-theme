<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/logo-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/logo-light.svg">
  <img alt="Waitforit 徽章" src="./assets/logo-light.svg" width="96">
</picture>

# Waitforit

**一款如暖纸静书般的 Obsidian 阅读与写作主题。**  
将 Edward Tufte 的外挂边注版式与克制的纸墨美学融为一体。

[English](./README.md) | 简体中文

[![Release](https://img.shields.io/github/v/release/Lan-zk/obsidian-waitforit-theme?style=flat-square&color=191816)](https://github.com/Lan-zk/obsidian-waitforit-theme/releases)
[![Obsidian](https://img.shields.io/badge/Obsidian-1.14%2B-191816?style=flat-square)](https://obsidian.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-191816?style=flat-square)](./LICENSE)

![Waitforit 主题预览](./screenshot.png)

</div>

---

## 简介

**Waitforit** 是一款面向深度阅读、长文写作与学术札记的 Obsidian（`1.14+`）主题。核心设计保证正文版心在任意窗宽下始终严格居中，宽屏时将旁注自然投射到右侧留白轨道；全界面坚持零圆角、零冗余色块、零 `!important` 覆盖以及零外部网络请求。

## 核心特性

- **永久居中版心 + 右侧外挂边注**
  - `41rem` 主正文栏在任意窗口宽度下均保持 **100% 居中**。
  - 当笔记窗格足够宽（`>= 68.01rem`）时，`> [!margin]` 标注块与 `.sidenote` 边注会在 **阅读视图（Reading View）与实时预览（Live Preview）** 中自动浮入右侧 `12.5rem` 边注轨道；点击边注编辑时自动退回正文流避免遮挡。
  - 在分栏、窄窗（`< 68rem`）与移动端下，边注自动折叠为端正楷书旁注或 `⊖ / ⊕` 交互抽屉（`> [!margin]+`）。
- **双语书籍字体（`ET Book` + 中文书宋 / 端正楷书）**
  - 在 `theme.css` 内离线内嵌干净的 **ET Book**（`size-adjust: 106%`）与 **Commit Mono** 拉丁 WOFF2 字体子集（`100%` 本地离线，`0` 外链）。
  - 强制禁用伪斜体（`font-synthesis-style: none`）并保留字重层级（`font-synthesis-weight: auto`）：`H2`/`H3`、引文与 `*强调*` 渲染纯正拉丁旧式斜体，中文则配以**端正楷书（不倾斜，保留粗体层级）**。
  - 启用中英文自动微距与标点挤压（`text-autospace: normal`、`text-spacing-trim: space-first`）。
- **无框学术内容块**
  - 倒置章节题词（`> [!epigraph] — 出处`）、`<span class="newthought">` 小型大写引语、无框 `2px` 矿物墨 Callout（`OKLCH c <= 0.08`）、双墨发丝线代码块、**Booktabs** 三线表（等宽对齐数字）、档案风 YAML Properties 牌记、无框 `#tag` 与 7 态钢笔复选框（`[ ]`、`[x]`、`[/]`、`[-]`、`[>]`、`[!]`、`[?]`）。
- **原生六色矿物墨高亮**
  - 为 Obsidian `1.14+` 原生 `==🔴彩色高亮==` 重绘低饱和矿物墨颜料（同时覆盖**阅读视图与实时预览**），支持 E-Ink 单墨退化、`print-color-adjust: exact` 导出着色与 Obsidian Publish。
  - 无色普通 `==高亮==` 默认呈现铅笔淡墨底色，与带色彩标记的 🟡 主旨高亮形成两遍阅读区分。
- **公式与证明 Callout + 官方 Snippets**
  - 为 `[!math]`、`[!theorem]`、`[!lemma]`、`[!proof]` 提供同一套无框矿物墨样式，定理/引理正文采用拉丁斜体，证明末尾自动落 QED 证毕符号。
  - [`snippets/`](./snippets/README.md) 内置九款可选代码片段（源自 `src/snippets/`）：多栏网格、转嵌与图版、文学与中文排版、学术信息卡与年表、表格辅助、阅读氛围、语义复选框、扩展纸色调与 Publish 阅读增强。
- **淡墨退隐界面与 A4 双栏讲义打印**
  - 非激活标签页、功能带与侧边栏自动退隐为淡墨余影（白昼 `30%` / 夜色 `38%`），当前焦点保持 `>= 78%` 清晰可读，悬停或键盘聚焦（`:focus-within`）时平滑恢复 `100%`。
  - 内置 `@media print` 支持一键导出 A4 Tufte 双栏边注讲义（也可在 Style Settings 中切换为居中单栏书稿）。

## 常用写作语法约定

### 边注与可折叠抽屉

```markdown
> [!margin]
> 无编号边注：宽屏（>= 68.01rem）下自动浮于居中正文右侧；Live Preview 点击改字时自动回到正文流。

> [!margin]+ 边注 · 点击展开
> 带 `+` 或 `-` 的可折叠边注：窄屏与手机端自动呈现 `⊖ / ⊕` 抽屉开关。
```

### 章节题词

```markdown
> [!epigraph] — Edward R. Tufte, *Beautiful Evidence*
> Good design is clear thinking made visible.
```

### 对称宽幅突破与图表滤镜

- **整篇笔记宽表/大图**：在 YAML frontmatter 添加 `cssclasses: [table-wide]`、`cssclasses: [img-wide]` 或 `cssclasses: [fullwidth]`。
- **单个宽幅块**：使用 `> [!note|wide] 标题`、`![[diagram.svg#full]]` 或 `![alt|wide](chart.png)`。
- **暗色反相与纸面正片叠底**：`![[chart.svg#invert]]`（深色模式自动反相）或 `![[sketch.png#blend]]`（浅色模式与暖纸融合）。

### 六色矿物墨高亮

将颜色 emoji 紧贴写在开头的 `==` 后面（中间不要留空格）：

```markdown
==🟡若你寻求安宁，少做一些==   ← 🟡 主旨标记（矿物缃黄）
==🔴周五前重读第二卷==         ← 🔴 待办标记（矿物朱砂）
==还有待分类的普通高亮==       ← 普通高亮（铅笔淡墨）
```

## 个性化配置（Style Settings 与预设）

Waitforit **零插件即可 100% 开箱使用**。安装 **[Style Settings](https://github.com/mgmeyers/obsidian-style-settings)** 后可解锁 34 项双语（`EN / 中文`）配置项（开关、滑块、字体选择、颜料槽微调）以及 [预设指南](./presets/README.md)中的 6 套可导入预设：

| 预设文件 | 风格说明 |
| :--- | :--- |
| [`01-kaiti-marginalia-default.json`](./presets/01-kaiti-marginalia-default.json) | **默认搭配**：书宋正文 + 文楷边注（与未装插件开箱默认一致） |
| [`02-songti-marginalia.json`](./presets/02-songti-marginalia.json) | **学术校勘**：书宋正文 + 小号书宋边注，适合严肃文献札记 |
| [`03-wenkai-manuscript.json`](./presets/03-wenkai-manuscript.json) | **温润手稿**：正文与边注全篇采用文楷字体 |
| [`04-eink-monochrome.json`](./presets/04-eink-monochrome.json) | **墨水屏专版**：关闭纸纹与背景渐变、零彩色高对比、界面常驻清晰 |
| [`05-academic-density.json`](./presets/05-academic-density.json) | 学术密排，正文加宽、图注留在图下、代码彩色高亮、标签加细框 |
| [`06-drafting-calm.json`](./presets/06-drafting-calm.json) | 沉浸写作，专注模式、文楷正文与边注、三点分隔线 |

> **关于主题强调色（Accent Color）**：Waitforit 采用单色纸墨层级与低饱和矿物墨（`OKLCH c <= 0.08`）表达语义，为避免高饱和霓虹色破坏纸面静谧感，主题有意忽略 Obsidian 自定义强调色选择器。

### 官方 CSS 代码片段

可选片段位于 [`snippets/`](./snippets/README.md)，由 `src/snippets/` 编译并继承主题设计令牌；按需复制到仓库 `.obsidian/snippets/` 并在 **设置 → 外观 → CSS 代码片段** 中启用（完整 9 项说明见 [`snippets/README.md`](./snippets/README.md)）：

- `wf-multi-column.css` — `> [!multi-column]` 多栏网格、`[!blank]`、`dw2`/`dw3` 权重与多栏列表
- `wf-embed-and-media.css` — 转嵌控制（`clean`/`no-title`/`no-h1`/`nlk`）、`embed-strict`、`img-grid`/`[!grid]` 与 `.iframe-wrapper`
- `wf-literary-and-cjk.css` — `cjk-indent`、`poem`、`justified` 与纸墨复习遮罩 `cloze`
- `wf-editorial-callouts.css` — `[!infobox]`、`[!timeline]` 与 `code-line-number`
- `wf-table-helpers.css` — `table-small`、`table-tiny`、`table-numbers`、`table-nowrap`、`row-lines`、`col-lines`
- `wf-reading-atmosphere.css` — 阅读视图边缘渐进虚化、3px 悬停细滚动条与 `wf-inverted-selection`
- `wf-semantic-checkboxes.css` — 四种额外几何复选框状态（`[<]`、`[*]`、`[i]`、`["]`）
- `wf-paper-tints.css` — 扩展宣纸 / 淡竹 / 夜石纸色调（`cssclasses: [tint-warm-xuan]` 等）
- `wf-publish-enhance.css` — Publish 侧栏降噪、目录高亮、`@view-transition`、`index-list` 与 `:target` 脚注定位（需追加至 Publish 根目录 `publish.css`）

### 配置优先级契约（主题 ↔ 伴侣插件）

主题 Style Settings 是正文、边注、E-Ink 与专注状态的唯一基准。Waitforit Companion 仅在用户主动选择非 `default` 字体预设时覆写对应字体；保持 `default` 即完整沿用主题的 ET Book + 书宋/文楷字体栈。其动效与着色器会尊重 `body.e-ink`、`body.wf-focus-mode` 与 `prefers-reduced-motion: reduce`。

## 插件兼容与 Obsidian Publish

- **一级原生精调**：Style Settings、Obsidian Bases、Canvas、Graph、PDF 阅读器、Dataview、[Waitforit Companion](https://github.com/Lan-zk/obsidian-waitforit-companion)。
- **二级友好兼容**：Tasks、Outliner、Calendar、Excalidraw、Kanban。
- **Obsidian Publish**：每次 GitHub Release 均会构建并附带不含桌面 Base64 字体体积的轻量 [`publish.css`](./publish.css)。

## 配套伴侣插件

配合 **[Waitforit Companion](https://github.com/Lan-zk/obsidian-waitforit-companion)** 可获得完整增强体验：
- 分栏排版 **翻书阅读器**（`1P / 2P` 单双页、仿真卷页/封面平推翻页、跨章检索）
- **左缘波浪刻度目录**（近邻波浪缩放 + 跟手章节正文预览卡 + 完整目录切换）
- **阅读与翻书标注系统**（荧光笔、下划线、Markdown `[^r-N]` 批注同步）
- 阅读视图 **`[^1]` 自动转 Tufte 边注** 与 **24 fps WebGL2 昼夜草地底景**
- **虚拟合编书籍**（文件夹 / MOC）、书末关联提及、剩余阅读时间、边注双链对照卡与精排 HTML 整册导出

## 安装方式

### 方式一：社区主题 / BRAT 安装
1. 在 Obsidian 中打开 **设置 → 外观 → 主题 → 管理**，搜索 **Waitforit** 安装（或通过 [BRAT](https://github.com/TfTHacker/obsidian42-brat) 添加 `Lan-zk/obsidian-waitforit-theme`）。
2. 启用 **Waitforit** 主题。

### 方式二：手动安装
1. 从最新 [GitHub Release](https://github.com/Lan-zk/obsidian-waitforit-theme/releases) 下载 `manifest.json` 与 `theme.css`。
2. 放入 `<你的库目录>/.obsidian/themes/Waitforit/`。
3. 在 **设置 → 外观 → 主题** 中启用 **Waitforit**。

## 本地开发与校验

```bash
npm ci
npm run check          # Dart Sass 编译 + stylelint + 体积/契约门禁 + 离线样式断言
npm run shots          # 重新生成样张、移动端与 512x288 screenshot.png 预览图
npm run release 1.3.0  # 在 dist/release/ 暂存发布文件与 SHA256SUMS.txt
```

## 文档与开源协议

- [产品说明](./PRODUCT.md) · [设计规范](./DESIGN.md) · [路线图](./ROADMAP.md) · [更新日志](./CHANGELOG.md)
- [致谢与内嵌字体许可（`ET Book` MIT & `Commit Mono` OFL-1.1）](./CREDITS.md)
- 基于 [MIT License](./LICENSE) 开源。
