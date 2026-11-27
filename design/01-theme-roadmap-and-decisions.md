# `Waitforit` 自研 Obsidian 主题：已锁定设计契约与架构蓝图

> **设计北极星**：以 **[`tufte-css`](../repos/tufte-css)** 的学术书页排版（永久左锚正文列 + 右侧宽幅边注道、`ET Book` 斜体字阶、无框题词与三线表）为骨架，注入 **[`waitforit-theme`](../repos/waitforit-theme)** 的静谧纸墨空间（暖纸墨色、按面板对齐的偏心径向纸纱 `Veil`、底层动态草地溪流 `Meadow`、直角零阴影、顶边发丝线平面卡片），并以 **[`obsidian-baseline`](../repos/obsidian-baseline) / [`obsidian-minimal`](../repos/obsidian-minimal) / [`obsidian-velocity`](../repos/obsidian-velocity)** 级别的现代模块化工程在 Obsidian `1.14+` 上落地。
>
> **领域词汇与关键架构记录**：见 [`GLOSSARY.md`](../GLOSSARY.md) 与 [`docs/adr/`](../docs/adr/)（[`0001`](../docs/adr/0001-companion-plugin-split.md)、[`0002`](../docs/adr/0002-tufte-typography-and-permanent-margin-track.md)、[`0003`](../docs/adr/0003-upright-kaiti-for-cjk-italic-and-marginalia.md)）。

---

## 一、已全部敲定的 16 项设计决策总表（Q1–Q16）

经过三轮 `/grill-with-docs` 视觉对比对齐与架构体检复审，所有设计分支与工程防坑规则均已拍板定案：

| 编号 | 决策域 | 已锁定方案（Design Contract） |
| :--- | :--- | :--- |
| **Q1** | **交付形态** | **渐进增强双轨制**：一期交付 100% 离线合规、零插件依赖的社区主题 `theme.css`（含纸张底色、偏心纸纱 `Veil`、静态噪点、`[!margin]` 边注）；二期提供可选伴生插件 `Companion Plugin`（详见 [ADR-0001](../docs/adr/0001-companion-plugin-split.md)）。 |
| **Q2** | **工作区骨架** | **连续纸面（`Sheet`）+ 裸框架（`Bare Chrome`）**：剔除所有面板圆角卡片与投影，仅用 `1px` 发丝线（`Hairline`）与留白划分区域，浮动菜单是唯一允许 `4px` 圆角与暗色毛玻璃阴影的层；全局 `--background-primary` 严守不透明实色以保护弹窗/悬停预览，仅工作区与笔记容器局部透出底层纸纱与风景。 |
| **Q3** | **英文字体声部** | **Tufte 经典三声部（`Q3-B`）**：正文采用 `ET Book` 衬线（并用 `@font-face` `size-adjust` 校准与中文宋体的光学字号平衡）；UI 导航与数据表格采用人文无衬线（`"Gill Sans", "Gill Sans Nova", "Optima", "Segoe UI", system-ui`）；代码与元数据采用 `Commit Mono`（详见 [ADR-0002](../docs/adr/0002-tufte-typography-and-permanent-margin-track.md)）。 |
| **Q4** | **版心与边注道几何** | **永久居中正文 + 宽屏右侧外挂边注（ADR-0004）**：在开启「缩短行长（`.is-readable-line-width`）」时，`Main Column`（`~41rem / 656px`）在任何面板宽度下**始终居中**；当叶子面板宽 `>= 74em`（`~1184px`）时，利用正文右侧天然留白作为外挂 `Margin Track`（间距 `2rem` + 边注宽 `13.5rem`），不偏移正文；窄面板（`< 74em`）下边注自动收归正文列内。若用户关闭「缩短行长」，则尊重全宽编辑设置。 |
| **Q5** | **色彩纪律** | **纯粹纸墨 + 低色度矿物墨彩（`Mineral Ink`）**：界面、链接、按钮、正文严守纸墨双色；仅在警告、高亮 `==mark==`、搜索匹配、Git/Diff 状态上使用 OKLCH 低色度（`c <= 0.08`）赭/朱/青淡墨，并提供一键 `E-Ink` 零彩墨水屏开关。文本选区采用 `12%–15%` 淡墨晕，不因纯墨主色发黑。 |
| **Q6** | **命名与开源协议** | 正式英文名 **`Waitforit`**（`manifest.json` `"name": "Waitforit"`，符合官方不含 `Obsidian`/`Theme` 铁律）；开源协议采用 **`MIT License`**（严禁复制 `AnuPpuccin` GPL-3.0 代码）。 |
| **Q7** | **中文斜体防伪斜** | 全局锁定 **`font-synthesis-style: none`**（显式保留 `font-synthesis-weight: auto`，防止单字重中文字体 `**加粗**` 失效）；通过 `unicode-range` 让拉丁斜体走真 `ET Book Italic`，中文 `H2`/`H3`、`*强调*` 与题词自动映射为端正手写感**楷书**（详见 [ADR-0003](../docs/adr/0003-upright-kaiti-for-cjk-italic-and-marginalia.md)）。 |
| **Q8** | **按面板对齐的居中纸纱（`Veil`）** | 纸纱挂载于**每个独立的笔记叶子面板**（`.workspace-leaf-content[data-type="markdown"]`），圆心始终居中（`50% 48%`）严密托底居中的 `Main Column`、向左右两侧对称渐薄透出底层风景，彻底避免开侧栏或分屏时错位；左右侧栏采用均匀静谧纸纱。 |
| **Q9** | **边注语法与双视图手感** | 标准脚注 `[^1]` 对应带编号 **`Sidenote`**（伴生插件激活时自动对齐段落右侧，未装时优雅降级为文末脚注）；原生 `> [!margin]` 对应无编号 **`Margin Note`**（Reading View 与 Live Preview 均右浮入轨）。Live Preview 下通过 `:not(.cm-active):not(:focus-within)` 保护编辑态——点击编辑时平滑回到正文宽栏改字，移出光标自动归位右栏。窄面板/手机端（`<= 920px`）折叠为行内角标 `¹` / `⊕` 点击展开抽屉。 |
| **Q10** | **链接、深层标题与表格** | **线型语义区分链接**（均同墨色不染蓝：`[[内部双链]]` 细实线、`[外部链接]()` 点状线 + 微型 `↗`、`[[未创建]]` 浅灰虚线）；`H4–H6` 采用 `small-caps` 小型大写压制层级膨胀；表格采用无竖线 **Booktabs 学术三线表**（无衬线 + `tabular-nums` 等宽数字对齐）。 |
| **Q11** | **离线字体打包策略** | `theme.css` 内 Base64 嵌入裁剪后的 `.woff2` 拉丁子集（`ET Book` 常规/斜体/粗体 + `Commit Mono` 400/700，总计约 **`≤ 250 KB 预算（I0 实测定稿）`** 开箱即用）；中文字体绝不打包，走本地优先级字体栈；另产出剔除 Base64 字体的轻量 `publish.css`。 |
| **Q12** | **插件与配置边界** | `Companion Plugin` 严格只做 3 件事（`24fps` WebGL2 `Meadow` 画布、`[^1]` -> `Sidenote` DOM 同步、可选滚动顶底渐隐模糊）；`Style Settings` 总选项硬性封顶 **<= 35 项**。 |
| **Q13** | **中文字体栈与楷书边注** | **正文中文栈**：`"Chill Jinshu Song", "Noto Serif SC", "LXGW Neo ZhiSong", "Songti SC", "Source Han Serif SC"`；**斜体 / 副标题 / 边注中文栈**：`"LXGW WenKai Screen", "LXGW WenKai", "Kaiti SC", "STKaiti"`（形成“印刷书宋正文 + 古籍手批楷书边注”）；在 Style Settings 中保留切回“同款小号宋边注”或“全文文楷/朱雀仿宋手稿风”的预设。 |
| **Q14** | **正文内容块去盒化** | **书页无盒风**：`> [!epigraph] — 署名` 利用 `flex-direction: column-reverse` 自动将标题行翻至引文右下角，零 HTML 实现无框书页题词（`Epigraph`）；普通 Callout `0` 圆角无外框，仅靠左侧 `2px` 矿物淡墨线 + `3%` 纸底微晕 + 小型大写无衬线标题区分；代码块透明底配上下 `1px` 发丝线。 |
| **Q15** | **宽幅突破与平面卡片** | **双档宽度（`Fullwidth Block`）**：默认图表守在左侧 `Main Column`（`~55%`）且图注可浮入右栏；加 `#full`、`table-wide`、`img-wide` 或 `cards` 时横跨正文与边注道铺满 `~92%`（即父容器 `100%`）全页宽，`Bases / Dataview` 卡片墙采用无外框、无阴影、仅顶边 `1px` 发丝线的 `waitforit` 平面卡片。 |
| **Q16** | **裸框架日常防迷路** | 日常打字鼠标未靠近边缘时，顶栏与侧栏分明暗保留淡墨余影（白昼 `30%` / 夜色 `38%`，避免深色模式对比度过低），当前激活标签与当前目录项始终维持 `>= 72%` 清晰可读，鼠标移近平滑恢复 `100%`；开启 `Focus Mode`（专注模式）时才彻底 `0%` 全隐。 |

---

## 二、Obsidian 高频组件与工程防坑专项规范（Review 补完）

为确保主题不仅“阅读截图美”，而且在每日高频写作中零违和、零卡顿，以下细则作为硬性约束写入实现规范：

1. **Properties（YAML 属性区 `.metadata-container`）**：去除默认灰底卡片与圆角药丸标签（`.multi-select-pill`），重塑为无底色、顶底 `1px` 发丝线、`Commit Mono` 小号极简档案台账风格。
2. **Live Preview 语法标点与编辑交互**：
   - `.cm-formatting`（`#`、`**`、`[[`、`>` 等）采用极淡 `Commit Mono` 弱墨色，不喧宾夺主；
   - **自定义牧羊杖光标禁区**：绝不覆盖文本编辑区的 `cursor: text`（工字光标）及分屏拖拽手柄的 `cursor: col-resize / row-resize`。
3. **搜索高亮与选区可读性**：
   - `--text-selection` 采用 `color-mix(in oklch, var(--wf-ink) 14%, transparent)`；
   - `Ctrl/Cmd+F` 搜索命中高亮（`.search-result-file-matched-text` / `.cm-searchMatch`）采用低色度矿物淡赭底色 + `1px` 底线，保证纯纸墨环境下依然一眼定位；
   - 开关控件（Toggle）与主按钮采用纸墨反色（墨底纸字）明确激活态。
4. **弹窗 / 悬停预览 / PDF 隔离**：
   - `--background-primary` 永远为不透明 `var(--wf-paper)`，Modal、Hover Popover、Command Palette、右键菜单天然保持实底不透字；
   - Obsidian 内置 PDF Viewer（`.pdf-viewer-container`）严禁被 `Sheet`/`Veil` 或衬线字阶误伤。
5. **`:has()` 性能红线**：
   - Live Preview 中 `> [!margin]` 所需的 `:has()` 必须严格锁死在最小局部直接子代路径（如 `.cm-embed-block.cm-callout:not(.cm-active):not(:focus-within):has(> .markdown-rendered > .callout[data-callout="margin"])`），严禁出现 `body:has(...)` 或跨层后代 `:has()`，并附带单行 `stylelint-disable-next-line` 注释说明原因。

---

## 三、技术架构与工程设计蓝图

### 3.1 仓库目录结构设计
融合 `Velocity` 的**数字前缀级联顺序**、`Baseline` 的**职责解耦**与 `Minimal` 的**零框架极简构建**：

```text
obsidian-theme/
├── GLOSSARY.md                   # 领域通用语言词汇表（零实现细节）
├── manifest.json                 # 社区主题清单（"name": "Waitforit", minAppVersion: "1.14.0"）
├── versions.json                 # 版本与 minAppVersion 映射记录
├── theme.css                     # 最终构建产物（唯一运行时样式文件，含拉丁子集 Base64，约 ≤ 250 KB 预算（I0 实测定稿））
├── publish.css                   # 剔除 App 框架与 Base64 字体的轻量 Publish 产物
├── package.json                  # 仅依赖 sass, chokidar, stylelint, stylelint-config-obsidianmd
├── stylelint.config.mjs          # 官方合规自动门禁（拦截外链 URL、监控 :has() 与 !important）
├── scripts/
│   ├── build.mjs                 # 编译 SCSS + 内联静态资源 + 尾部原样拼接 style-settings.css
│   └── encode-assets.mjs         # 将 SVG 光标/图标、噪点 PNG、ET Book & Commit Mono WOFF2 转为 data: URI
├── presets/                      # Style Settings 一键预设（Default-Kaiti-Margin.json, Academic-Song-Margin.json, Manuscript-WenKai.json, E-Ink.json）
├── assets/                       # 原始设计资产（仅供脚本编码，不随社区 Release 分发）
│   ├── fonts/                    # ET Book (Roman/Italic/Bold) & Commit Mono (400/700) OFL woff2 拉丁子集
│   ├── textures/                 # grain-light.png, grain-dark.png (120x120)
│   └── icons/                    # cursor-light.svg, cursor-dark.svg
├── src/
│   ├── theme.scss                # 主入口（声明全局 @layer 顺序并按序 @use）
│   ├── publish.scss              # Publish 独立入口
│   ├── 00-tokens/
│   │   ├── _primitives.scss      # 纸墨基础令牌 + OKLCH 低色度矿物墨彩（c <= 0.08）+ 动效曲线
│   │   ├── _typography.scss      # ET Book (size-adjust) + 锦书宋/文楷 unicode-range 复合栈、Gill Sans UI 栈、Commit Mono 栈
│   │   ├── _obsidian-map.scss    # 将自研令牌一次性映射到 Obsidian 原生变量（保持 --background-primary 不透明）
│   │   └── _fonts-embedded.scss  # 构建生成的 Base64 @font-face（含拉丁/CJK unicode-range 与 size-adjust）
│   ├── 10-surfaces/
│   │   ├── _veil-and-grain.scss  # 按叶子面板 @container 对齐的偏心纸纱（宽屏 36% / 窄屏居中）+ 120px 颗粒层
│   │   └── _cursor-and-focus.scss# 牧羊杖光标（严格避开 text / col-resize）、1px+3px 键盘焦点环、reduced-motion 归零
│   ├── 20-workspace/
│   │   ├── _bare-chrome.scss     # 连续纸面 Sheet、裸文字顶栏/底栏、直角零阴影面板、contain 渲染隔离
│   │   ├── _autohide.scss        # 日常白昼 30% / 夜色 38% 淡墨余影（激活项 >=72%）+ 悬停 100% + Focus Mode 0%
│   │   ├── _modals-menus.scss    # 实底弹窗与唯一允许 4px 圆角与暗色毛玻璃阴影的浮动菜单/命令面板
│   │   └── _mobile.scss          # .is-mobile / .is-phone / .is-tablet >=44px 触控热区与边注抽屉适配
│   ├── 30-prose/
│   │   ├── _tufte-grid.scss      # @container (>=920px) + .is-readable-line-width 下的 92% 总版心（左 55% + 右 38%）
│   │   ├── _headings-rhythm.scss # H1 正体 / H2-H3 斜体&楷体 / H4-H6 small-caps、font-synthesis-style: none
│   │   ├── _marginalia.scss      # [!margin] Margin Note 与 .sidenote 双视图入轨、Live Preview 编辑态回退、<=920px 抽屉
│   │   ├── _links.scss           # 同墨色三态线型语法（内链细实线、外链点状线+↗、未创建虚线）
│   │   ├── _epigraph-and-code.scss# [!epigraph] flex-direction: column-reverse 题词、上下发丝线透明代码块、双环 <kbd>
│   │   └── _properties-and-cm.scss# YAML Properties 无盒发丝线台账、CM6 语法标点弱化、选区与搜索高亮
│   ├── 40-blocks/
│   │   ├── _callouts.scss        # 0 圆角无框 Callout（左侧 2px 矿物淡墨线 + 3% 纸底微晕 + 小型大写标题）
│   │   ├── _tables-and-cards.scss# Booktabs 三线表（tabular-nums）+ Bases/Dataview 顶边 1px 发丝线平面卡片
│   │   ├── _checklists.scss      # 克制纸墨高辨识度任务复选框状态
│   │   └── _fullwidth-media.scss # Fullwidth 跨双栏（100% sizer 宽 ≈ 92% 面板宽）图表突破、右浮图注、#invert/#blend 滤镜
│   ├── 50-integrations/
│   │   ├── _core-plugins.scss    # Graph（纸墨节点）、Canvas（无网格纸面）、Backlinks、PDF 隔离、@media print
│   │   └── _community.scss       # Dataview、Style Settings 面板排版美化、Companion Plugin 钩子对接
│   ├── 60-utilities/
│   │   └── _cssclasses.scss      # table-wide, img-wide, cards, fullwidth, focus-chrome, e-ink 及 :not(.override)
│   └── style-settings.css        # 纯 CSS 注释配置（中英双语 title.zh，严格封顶 <= 35 项）
├── companion-plugin/             # Phase 3 二期独立目录：24fps WebGL2 Meadow + [^1] Sidenote 同步 + 顶底渐隐模糊
├── docs/                         # 调研报告（01~04）与架构决策记录（docs/adr/0001~0003）
└── design/                       # 设计规范与三轮视觉对比看板（round-1~3-visual-board.html）
```

### 3.2 确定性 `@use` 数字前缀级联秩序（禁用顶层 `@layer`）
由于 Obsidian 内置的 `app.css` 为**未分层（unlayered）**样式，根据 CSS Cascade Layers 规范，任何包裹在 `@layer` 内的规则都会无条件输给未分层的 `app.css`。因此 `src/theme.scss` **严禁使用顶层 `@layer` 包裹**，而是与 `Velocity` / `Baseline` 一致，通过 `00`–`60` 数字前缀目录的确定性 `@use` 顺序控制内部级联、杜绝 `!important`，同时保证晚于 `theme.css` 加载的用户 `.obsidian/snippets/*.css` 天然拥有更高覆盖权：

```scss
@use "00-tokens/...";
@use "10-surfaces/...";
@use "20-workspace/...";
@use "30-prose/...";
@use "40-blocks/...";
@use "50-integrations/...";
@use "60-utilities/...";
```

### 3.3 核心 Design Token 映射契约（Obsidian `1.14+`）

```scss
@layer wf.tokens {
  @property --wf-veil-rgb {
    syntax: "<number>+";
    inherits: true;
    initial-value: 250 249 246;
  }

  body {
    /* Q3 & Q13：Tufte 三声部 + 中英书宋/文楷分层栈 + 跨平台 UI 回退 */
    --wf-font-prose-cjk: "Chill Jinshu Song", "Noto Serif SC", "LXGW Neo ZhiSong", "Songti SC", "Source Han Serif SC";
    --wf-font-kaiti-cjk: "LXGW WenKai Screen", "LXGW WenKai", "Kaiti SC", "STKaiti", "KaiTi";
    --wf-font-sans-cjk: "Sarasa UI SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI";

    --wf-font-prose: "ET Book", var(--wf-font-prose-cjk), Georgia, serif;
    --wf-font-marginalia: "ET Book", var(--wf-font-kaiti-cjk), serif;
    --wf-font-ui: "Gill Sans", "Gill Sans Nova", "Optima", "Segoe UI", system-ui, var(--wf-font-sans-cjk), sans-serif;
    --wf-font-mono: "Commit Mono", "Sarasa Mono SC", ui-monospace, "SFMono-Regular", Menlo, monospace;

    --font-text-theme: var(--wf-font-prose);
    --font-interface-theme: var(--wf-font-ui);
    --font-monospace-theme: var(--wf-font-mono);

    /* Q7（Review 修正）：仅禁止机械伪斜体，保留单字重中文字体的伪粗体能力 */
    font-synthesis-style: none;
    font-synthesis-weight: auto;

    /* Q2 & Q14：直角无盒纪律（仅浮动菜单保留 4px） */
    --radius-s: 0px;
    --radius-m: 0px;
    --radius-l: 0px;
    --radius-xl: 0px;
    --menu-radius: 4px;
    --callout-radius: 0px;
    --input-radius: 0px;

    /* Q4：总版心 92% 内的永久左偏双轨几何比例（仅在 .is-readable-line-width 且 >=920px 生效） */
    --wf-page-width: 92%;
    --wf-main-col-ratio: 55%;
    --wf-margin-gap-ratio: 7%;
    --wf-margin-col-ratio: 38%;
    --wf-margin-breakpoint: 920px;

    /* Q8：按叶子面板对齐的偏心纸纱圆心 */
    --wf-veil-center-x: 36%;
    --wf-veil-center-y: 48%;

    /* Q3 & Q10：Tufte 标题字阶（H2/H3 斜体/楷书，H4-H6 小型大写） */
    --h1-size: 2.1rem;
    --h1-weight: 400;
    --h1-style: normal;

    --h2-size: 1.5rem;
    --h2-weight: 400;
    --h2-style: italic;

    --h3-size: 1.22rem;
    --h3-weight: 400;
    --h3-style: italic;

    /* Q10：同墨色线型链接基准 */
    --link-color: var(--text-normal);
    --link-color-hover: var(--text-normal);
    --link-external-color: var(--text-normal);
    --link-external-color-hover: var(--text-normal);
    --link-decoration-thickness: 1px;
  }

  .theme-light {
    --wf-paper: #faf9f6;
    --wf-ink: #353431;
    --wf-muted-ink: rgba(25, 24, 22, 0.60);
    --wf-hairline: rgba(39, 37, 34, 0.16);
    --wf-veil-rgb: 250 249 246;
    --wf-chrome-idle-opacity: 0.30;
    --wf-chrome-active-opacity: 0.78;

    /* Review 修正：全局 --background-primary 保持实色，仅工作区局部透明 */
    --background-primary: var(--wf-paper);
    --background-primary-alt: color-mix(in oklch, var(--wf-ink) 3%, var(--wf-paper));
    --background-secondary: color-mix(in oklch, var(--wf-ink) 4%, var(--wf-paper));
    --background-modifier-border: var(--wf-hairline);
    --text-normal: var(--wf-ink);
    --text-muted: var(--wf-muted-ink);
    --text-selection: color-mix(in oklch, var(--wf-ink) 14%, transparent);
    --interactive-accent: var(--wf-ink);
    --text-on-accent: var(--wf-paper);

    /* Q5：OKLCH 低色度矿物墨彩（c <= 0.08） */
    --color-red: oklch(0.52 0.075 28);
    --color-orange: oklch(0.58 0.070 58);
    --color-yellow: oklch(0.66 0.068 85);
    --color-green: oklch(0.54 0.062 155);
    --color-cyan: oklch(0.55 0.055 205);
    --color-blue: oklch(0.50 0.058 245);
    --color-purple: oklch(0.52 0.058 300);
  }

  .theme-dark {
    --wf-paper: #262523;
    --wf-ink: rgba(238, 236, 231, 0.86);
    --wf-muted-ink: rgba(238, 236, 231, 0.58);
    --wf-hairline: rgba(244, 242, 238, 0.15);
    --wf-veil-rgb: 38 37 35;
    --wf-chrome-idle-opacity: 0.38;
    --wf-chrome-active-opacity: 0.80;

    --background-primary: var(--wf-paper);
    --background-primary-alt: color-mix(in oklch, white 4%, var(--wf-paper));
    --background-secondary: color-mix(in oklch, black 12%, var(--wf-paper));
    --background-modifier-border: var(--wf-hairline);
    --text-normal: var(--wf-ink);
    --text-muted: var(--wf-muted-ink);
    --text-selection: color-mix(in oklch, var(--wf-ink) 16%, transparent);
    --interactive-accent: rgba(238, 236, 231, 0.90);
    --text-on-accent: var(--wf-paper);

    --color-red: oklch(0.70 0.072 28);
    --color-orange: oklch(0.73 0.068 58);
    --color-yellow: oklch(0.78 0.065 85);
    --color-green: oklch(0.72 0.058 155);
    --color-cyan: oklch(0.72 0.052 205);
    --color-blue: oklch(0.70 0.055 245);
    --color-purple: oklch(0.71 0.055 300);
  }
}
```

---

## 四、分阶段实施里程碑（Phased Implementation Plan）

### Phase 0：工程脚手架与字体/纹理内联管线
- 初始化 `manifest.json`（`"name": "Waitforit"`, `"minAppVersion": "1.14.0"`）、`package.json`、`stylelint.config.mjs`（接入官方 `stylelint-config-obsidianmd`）。
- 准备 `ET Book`（Roman / Italic / Bold，配置 `size-adjust` 光学对齐中文宋体）与 `Commit Mono`（400 / 700）的裁剪 `.woff2` 拉丁子集及纸纹颗粒 PNG，编写 `scripts/encode-assets.mjs` 与 `scripts/build.mjs`（同时编译 `theme.css` 与无 Base64 的 `publish.css`）。

### Phase 1：连续纸面（`Sheet`）、按面板对齐的偏心纸纱（`Veil`）与裸框架（`Bare Chrome`）
- 落地 `00-tokens`（`font-synthesis-style: none`、`unicode-range` 中英书宋/文楷分流、实底 `--background-primary`、OKLCH 矿物墨彩与 `E-Ink` 开关）与 `10-surfaces`（按独立叶子面板 `@container` 自适应的偏心纸纱 `Veil` + 静态颗粒 + 安全边界的牧羊杖光标）。
- 落地 `20-workspace`：零圆角零阴影连续纸面，白昼 `30%` / 夜色 `38%` 淡墨余影（激活项 `>= 72%`）/ 悬停 `100%` / `Focus Mode` `0%` 全隐的顶栏与侧栏，实底弹窗与 `4px` 毛玻璃浮动菜单，以及移动端 `>= 44px` 触控适配。

### Phase 2：Tufte 永久左偏双轨、双端边注与无盒内容块
- 落地 `30-prose`：`@container (>= 920px)` 且尊重 `.is-readable-line-width` 的 `92%` 总版心（左 `55%` `Main Column` + 右 `38%` `Margin Track`）；实现 `> [!margin]` 在 Reading View 与 Live Preview 同步右浮入轨（带 `:not(.cm-active):not(:focus-within)` 编辑回退保护）及窄屏 `¹ / ⊕` 抽屉折叠；实现三态线型链接、`> [!epigraph] — 署名` 倒排题词、无盒发丝线 Properties 属性台账、上下 `1px` 发丝线透明代码块与搜索/选区反白。
- 落地 `40-blocks` 与 `60-utilities`：`0` 圆角 `2px` 左淡墨线 Callout、Booktabs 学术三线表（`tabular-nums`）、`Fullwidth Block`（`100%` 总版心宽跨双栏大图/宽表）以及 `Bases / Dataview` 顶边 `1px` 发丝线平面卡片墙。

### Phase 3：生态适配、Style Settings（`<= 35` 项）与伴生插件（`Companion Plugin`）
- 完善 Canvas、Graph、Backlinks、PDF Viewer 隔离与 `@media print` 导出样式；编写中英双语 `style-settings.css`（含“楷书边注 / 小号宋边注 / 全文文楷手稿风 / E-Ink”预设 JSON），跑通官方 `stylelint` 零报错校验。
- 在 `companion-plugin/` 独立初始化可选插件：移植 `24fps` WebGL2 `Meadow` 草地溪流画布、`[^1]` 标准脚注自动同步为段落右侧 `Sidenote`、以及滚动边缘模糊。
