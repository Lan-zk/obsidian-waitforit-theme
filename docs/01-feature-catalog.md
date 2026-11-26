# Obsidian 主题功能实现清单（可溯源速查字典）

> **定位说明**：本文档按**能力域横向归类** `repos/` 下 9 个 Obsidian 参考项目（8 个社区主题 + 1 个纯 CSS 布局片段库 `obsidian-modular-css-layout`）的核心功能实现。遵循 [repos/README.md](../repos/README.md) 约定，此处**只提取功能机制、选择器写法与工程组织**，不采纳各参考主题的视觉配色；每一项均标注**工作区相对路径与精确行号范围**，可直接跳入源码查阅。

---

## 目录

1. [工作区与窗口框架（Workspace & Chrome）](#1-工作区与窗口框架workspace--chrome)
2. [页面级与容器级布局引擎（Page & Block Width / Multi-Column）](#2-页面级与容器级布局引擎page--block-width--multi-column)
3. [边栏注记与浮动排版（Sidenotes / Asides / Floats）](#3-边栏注记与浮动排版sidenotes--asides--floats)
4. [正文排版与行内增强（Typography & Inline Mechanics）](#4-正文排版与行内增强typography--inline-mechanics)
5. [扩展块表现（Callouts / 列表看板 / 表格 / Databases / 代码块）](#5-扩展块表现callouts--列表看板--表格--databases--代码块)
6. [图片与媒体排版（Banners / Galleries / Filters / Zoom）](#6-图片与媒体排版banners--galleries--filters--zoom)
7. [色彩体系与大规模配置架构（Color Engines & Style Settings）](#7-色彩体系与大规模配置架构color-engines--style-settings)
8. [移动端与多平台适配（Mobile / OS / Publish / Print）](#8-移动端与多平台适配mobile--os--publish--print)

---

## 1. 工作区与窗口框架（Workspace & Chrome）

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **多工作区骨架切换**（Classic / Cards / Border / Frame / Cupertino / Viewfinder） | 同一主题内按偏好切换“平铺原生态 / 悬浮卡片 / 边框包裹”等窗口结构 | 将面板间距、圆角、外框阴影抽离为独立 layout 模块，通过 `body.<layout-class>` 切换 `.workspace-split` 与 `.workspace-tab-container` 的容器边距和背景层级 | - `repos/obsidian-baseline/src/theme.scss` (L24-L30)<br>- `repos/obsidian-baseline/src/layouts/`（6 个独立模块）<br>- `repos/AnuPpuccin/src/modules/Workspace/Layouts/cards.scss` (L1-L190)<br>- `repos/AnuPpuccin/src/modules/Workspace/Layouts/border.scss` |
| **边框式画布与底层背景分离**（Bordered Frame + Underlying Surface） | 在笔记卡片下方透出独立壁纸、噪点纸张或毛玻璃底色 | 用 `body:not(.is-mobile) .workspace::before` 绘制全局内嵌边框阴影，或开启 `.card-layout-open-*` 让 `.workspace-tabs` 背景透明并在 `.workspace-split.mod-vertical` 设 `gap: 16px` | - `repos/obsidian-border/theme.css` (L4623-L4856)<br>- `repos/obsidian-border/presets/Paper-like.json` (L12-L44) |
| **专注模式 / 悬停自动显隐 UI**（Hover-Reveal Chrome） | 平时隐藏顶栏标签、左侧 Ribbon、底部状态栏与面板分割线，鼠标移近边缘才平滑展开 | 将 `.workspace-tab-header-container` 高度压为 `0px`~`16px`、`opacity: 0`，利用透明伪元素留出鼠标触发热区（hit area），配合 `:hover` / `:has(> .workspace-tab-header-container:hover)` 联动调整分割线高度 | - `repos/obsidian-minimal/src/scss/features/focus-mode.scss` (L12-L177)<br>- `repos/obsidian-border/theme.css` (L5252-L5400)<br>- `repos/obsidian-things/theme.css` (L327-L337) |
| **窄窗口响应式自动收起侧栏**（Viewport `<800px` Auto-Hide） | 桌面端分屏或窄窗口写作时自动隐藏左右侧栏与 Ribbon，并在状态栏提示当前处于自动隐藏态 | `@media only screen and (width < 800px)` 下对 `:is(.mod-right-split, .mod-left-split, .workspace-ribbon)` 设 `display: none`，并用 `.status-bar::after` 输出状态胶囊 | - `repos/obsidian-velocity/src/70_extras/_auto-hide.scss` (L7-L68) |
| **面板渲染隔离与防抖过渡**（Containment & Anti-Thrash Transitions） | 侧边栏开关动画掉帧、主编辑区重排抖动 | 在 `.workspace-tab-container` 声明 `contain: content`，侧边栏声明 `contain: size`，并为 `margin-inline-start/end` 设置非对称延迟变量 `--left-margin-delay` 避免侧栏按钮闪烁 | - `repos/obsidian-velocity/src/30_interface/_layout.scss` (L6-L44, L88-L90) |
| **自定义窗口控制按钮与 Electron 超椭圆圆角** | Windows/Linux 下原生标题栏三键违和；Chromium 圆角生硬 | 隐藏原生 `.titlebar-button svg` 路径，用 `mask-image: url("data:image/svg+xml,...")` 重绘最小化/最大化/关闭图标；利用 `-electron-corner-smoothing: 60%` 或 `--corner-shape: superellipse(1.1)` 平滑圆角 | - `repos/obsidian-baseline/src/app/root.scss` (L31, L231-L270)<br>- `repos/obsidian-border/theme.css` (L4931-L4985)<br>- `repos/obsidian-velocity/src/30_interface/_layout.scss` (L69-L71) |
| **彩虹目录树与文件图标定制**（Rainbow Folders） | 多层级文件夹视觉区分 | 利用 `:nth-child()` 循环或属性选择器为 `.nav-folder` 注入循环调色板变量，支持折叠指示线着色 | - `repos/AnuPpuccin/src/modules/Features/Rainbow-File-Browser/`<br>- `repos/obsidian-baseline/src/features/colorful-folders.scss`<br>- `repos/Obsidian--ITS-Theme/SCSS/Folder Styles.scss` |

---

## 2. 页面级与容器级布局引擎（Page & Block Width / Multi-Column）

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **基于容器查询（`cqw`/`cqi`）的局部宽块突破** | 正文保持舒适窄行宽（如 `700px`），但单张大表、Bases 数据库、宽图扩宽至 `wide` / `max` / `100%` 面板宽度，且在分屏下不溢出 | 在 `.mod-root .view-content` 上声明 `container-type: inline-size`，用 `100cqw`（而非破坏分屏的 `100vw`）配合 `margin-inline` 负偏移实现跨 Reading View 与 Live Preview 的居中撑满 | - `repos/obsidian-baseline/src/features/block-width.scss` (L6-L145)<br>- `repos/obsidian-modular-css-layout/MCL Wide Views.css` (L74-L112)<br>- `repos/obsidian-minimal/src/scss/features/block-width.scss` (L12-L200) |
| **页面级 `cssclasses` 组合与局部豁免机制** | 单篇笔记通过 YAML `cssclasses` 开启宽页、隐藏标题/属性栏，同时能临时一键豁免单页全部辅助类 | 所有辅助类统一写成 `.hide-metadata:not(.override, .hide-override)`，一旦往 `cssclasses` 加入 `override`，立即停用全部装饰并将 `cssclasses` 胶囊标红提示 | - `repos/obsidian-velocity/src/70_extras/_css-classes.scss` (L8-L80) |
| **无外框透明容器 `[!blank]`** | 需要一个纯布局分组 `<div>` 但不想写 HTML 标签（保证内部 Markdown 继续正常渲染） | 定义 `div[data-callout*="blank"]`，隐藏 `.callout-title`，令 `.callout-content { display: contents; }` 并清空边框、阴影和混合模式 | - `repos/obsidian-modular-css-layout/MCL Multi Column.css` (L266-L285) |
| **多栏嵌套 Callout 引擎（`[!multi-column]`）** | 在笔记中并排摆放多个卡片、段落、列表或 Dataview 结果，支持按比例/固定像素控宽与横向滚动 | 外层 `[!multi-column]` 设 `display: flex; flex-wrap: wrap` 且 `.callout-content { display: contents; }`；子块通过 `[data-callout-metadata*="pw3"]` / `fw2` / `dw2` 控制 `flex-basis` 与 `flex-grow` | - `repos/obsidian-modular-css-layout/MCL Multi Column.css` (L93-L234)<br>- `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Callouts.scss` (L980-L1045) |
| **无序列表转多栏 / 网格 / 看板卡片**（Tag 或 `cssclasses` 触发） | 不写繁琐的嵌套 `>>` Callout，仅在普通无序列表首项加 `#mcl/list-column`、`#mcl/list-grid`、`#mcl/list-card` 即变成多栏或网格卡片 | 使用 `ul:has(> li > [href*="#mcl/list-grid"])` 将顶层 `<ul>` 转为 CSS `columns` 或 `display: grid`，并在阅读态隐藏控制标签 `a[href*="#mcl"] { display: none; }` | - `repos/obsidian-modular-css-layout/MCL Multi Column.css` (L431-L583) |

---

## 3. 边栏注记与浮动排版（Sidenotes / Asides / Floats）

> **对自研主题尤为关键**：你的排版基准是 `tufte-css`，以下三个文件展示了 Obsidian 社区目前在纯 CSS 下处理边注与环绕浮动的三种真实解法及局限。

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **Tufte 外推式边注 Callout**（`[!aside\|tufte]`） | 将旁注推入正文右侧留白区，不挤占正文行宽 | `float: right; position: relative; width: 400px; margin-right: -25.3em; background: transparent;`；注意 ITS 在 `.is-live-preview` 下显式取消了 `float: unset` 以规避编辑器行盒裁剪 | - `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Callouts.scss` (L877-L970) |
| **行内 HTML/Span 旁注与悬停气泡旁注**（`.aside-show` / `.aside-clean` / `.aside-hide`） | 在段落中穿插干净边注，或默认折叠为右侧 `🗨` 小图标、悬停才展开为 `400px` 浮层 | `.aside-show` / `.aside-clean` 用 `float: right; clear: right; margin-right: -25.3em`；`.aside-hide` 默认宽高 `1.5em`、`color: transparent`、`:before { content: "🗨 " }`，`:hover` 时展开宽高与背景 | - `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Asides.scss` (L4-L99) |
| **双视图同步环绕浮动 Callout**（支持 Live Preview！） | 让 `> [!info\|float-right-small]` 在阅读视图与实时预览（CM6）下都能右浮动并让后续正文环绕 | Reading View 直接 `float: right`；Live Preview 下用 `.cm-embed-block.cm-callout:has(> div.markdown-rendered > [data-callout-metadata*="float-right"]) { display: inline; }` 打破 CM6 块级独占包裹层，再令内部 `.callout` 浮动 | - `repos/obsidian-modular-css-layout/MCL Multi Column.css` (L298-L382) |
| **维基百科式右侧信息框**（`[!infobox]`） | 人物/项目/词条页右上角结构化摘要表与封面图 | `float: right; max-width: 20vw;`，收拢内部表格与图片边距，默认隐藏标题栏仅悬停显示折叠箭头；移动端与 Live Preview 默认退化为全宽块 | - `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Callouts.scss` (L303-L418) |

---

## 4. 正文排版与行内增强（Typography & Inline Mechanics）

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **光学字重叠加与现代首尾行高修剪** | 标题内加粗（`## 标题 **重点**`）不明显；Callout 标题上下留白不均 | 采用 Obsidian 1.6+ `--bold-modifier: 250` 动态叠加字重；使用现代 Chromium CSS `text-box-trim: trim-both; text-box-edge: cap alphabetic;` 与 `font-variation-settings: 'opsz' 24` 精细对齐光学字号与大写字高 | - `repos/obsidian-velocity/src/00_elements/__root.scss` (L52-L55, L115-L126)<br>- `repos/obsidian-velocity/src/20_markdown/_callouts.scss` (L47-L54) |
| **标题 Small-Caps 与下划线分级开关** | 学术/书籍风排版中某几级标题改用小型大写字母（`small-caps`）或底部分割线 | 同时命中 `.markdown-rendered h1..h6` 与 `.HyperMD-header.HyperMD-header-1..6.cm-line`，应用 `font-variant-caps: small-caps` 或 `border-bottom` | - `repos/obsidian-things/theme.css` (L339-L471)<br>- `repos/obsidian-minimal/src/scss/variables/root.scss` (L41-L46) |
| **编辑器左侧行悬停指示器 / 列表层级与代码行号提示** | 写作时定位当前悬停行、一眼看清嵌套列表是第几层或代码块第几行 | 利用 `.cm-content > div::after` 绘制左侧 `3px` 竖线；结合 `counter-increment: code-line` 或 `.HyperMD-list-line-1..4::after` 在悬停时显示行号或列表层级数字 | - `repos/obsidian-border/theme.css` (L7639-L7720)<br>- `repos/obsidian-things/theme.css` (L595-L605) |
| **多色高亮兼容（Obsidian 1.14+ 原生高亮扩展）** | 除默认 `==高亮==` 外，适配 `mark[data-highlight="red"]` 等多色下划线+底纹双层高亮 | 用双停点 `linear-gradient(0deg, underline 2px, fill 2px)` 同时为 `span.cm-highlight-*` 与 `.markdown-rendered mark[data-highlight=*]` 赋色 | - `repos/obsidian-things/theme.css` (L510-L563) |
| **等宽表格数字辅助类（`.tabular` / `.table-tabular`）** | 财务/实验数据对齐 | `font-variant-numeric: tabular-nums` | - `repos/obsidian-minimal/src/scss/features/helpers.scss` (L1-L3)<br>- `repos/obsidian-baseline/src/features/helpers-tables.scss` |

---

## 5. 扩展块表现（Callouts / 列表看板 / 表格 / Databases / 代码块）

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **Callout 元数据微语法（DSL）** | 不新增几十种 Callout 名字，用 `> [!note\|no-t no-i clean txt-c wm-sm c-blue]` 按需组合无标题、无图标、去边框、居中、宽度与颜色 | 使用空格分词属性选择器 `[data-callout-metadata~="no-t"]`（优于易误伤子串的 `*=`）正交组合布局修饰符 | - `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Callouts.scss` (L27-L237) |
| **数学定理 / 学术环境 Callout（`[!math]`）** | 数学证明、定义、引理块排版 | `[data-callout*="math"]` 隐藏图标，标题切至 MathJax 字体 `MJXZERO, MJXTEX`，边框使用 `color-mix()` 低饱和描边并支持 `math-red` 等变体 | - `repos/obsidian-velocity/src/70_extras/_math-callouts.scss` (L1-L52) |
| **纯 Markdown 伪看板（Pseudo-Kanban）与时间线（Timeline）** | 不用第三方看板插件，直接把嵌套列表或 Callout 渲染成横向泳道看板或左右交替时间轴 | 看板：通过 `[data-callout~="kanban"] ul` 或 `.kanban ul` 设 `display: flex; overflow: auto`，二级 `ul ul` 设 `flex-direction: column`；时间线：`[data-callout~="timeline"]` 配合 `t-l` / `t-r` 在 `49.6%` 中轴线左右交替排布 | - `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Callouts.scss` (L498-L579, L1048-L1148)<br>- `repos/Blue-Topaz_Obsidian-css/theme.css` (L11040-L11185) |
| **20+ 语义化替代复选框（Alternate Checkboxes）与对话气泡** | 用 `- [/]` 半完成、`- [-]` 取消、`- [>]` 推迟、`- [?]` 疑问、`- [!]` 重要、`- [" ]` 摘录等表达丰富任务状态；Blue Topaz 还支持 `- [0]`~`- [9]` 渲染对话气泡 | 匹配 `input[data-task='!']:checked` 与 `li[data-task='!'] > input:checked`（及 CM6 `.HyperMD-task-line[data-task='-']`），用内联 SVG `mask-image` 替换勾选图标并控制是否划除文字 | - `repos/obsidian-things/theme.css` (L940-L1238)<br>- `repos/obsidian-baseline/src/features/alternative-checkboxes.scss`<br>- `repos/Blue-Topaz_Obsidian-css/theme.css` (L3415-L3418) |
| **Dataview 表格 / 普通列表转响应式卡片墙（`.cards` / `.list-cards`）** | 书影音库、项目索引页将表格每行 `<tr>` 渲染为自适应网格卡片，且保留列头悬停排序菜单 | `.cards table.dataview tbody` 设 `display: grid; grid-template-columns: repeat(auto-fit, minmax(var(--cards-min-width), 1fr))`；`<tr>` 设 `flex-direction: column`；`<thead>` 折叠为右上角排序下拉按钮 | - `repos/obsidian-minimal/src/scss/features/cards.scss` (L13-L250)<br>- `repos/obsidian-baseline/src/features/dataview-cards.scss`<br>- `repos/obsidian-modular-css-layout/MCL Gallery Cards.css` (L234-L277) |
| **Obsidian 原生 Bases 数据库深度适配** | 适配 Obsidian 新版核心插件 Bases 的表格/卡片视图、隐藏嵌入工具栏（`.bases-plain`）、斑马纹（`.bases-row-alt`） | 覆盖 `--bases-table-*` / `--bases-cards-*` 原生变量，工具栏默认透明悬停显现（`.bases-toolbar`），支持 `bases-wide`/`bases-100` 突破行宽 | - `repos/obsidian-minimal/src/scss/app/bases.scss` (L1-L32)<br>- `repos/obsidian-baseline/src/editor/bases.scss`<br>- `repos/obsidian-velocity/src/00_elements/__root.scss` (L19-L40) |
| **纯 CSS 代码块行号与固定复制按钮** | 阅读态长代码横向滚动时复制按钮跟着滚走；希望显示行号与顶部语言栏 | 阅读态 `.el-pre { position: relative }` + `pre { position: static; overflow-x: auto }` 固定 `.copy-code-button`；编辑态用 `.HyperMD-codeblock-begin { counter-reset: ... }` 生成纯 CSS 行号 | - `repos/obsidian-things/theme.css` (L623-L763)<br>- `repos/AnuPpuccin/src/modules/Features/codeblock-numbers.scss` |

---

## 6. 图片与媒体排版（Banners / Galleries / Filters / Zoom）

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **纯 CSS 笔记顶部头图 + 图标 + 标题叠放（Note Banner）** | 不装 Banners 插件，仅靠 `cssclasses: [banner, banner-fade, banner-icon, banner-title, y35]` + `![[cover.jpg\|banner]]` + `> [!banner-icon] 🌿` 实现 Notion 风头图，点击标题还能平滑切回编辑态 | 给 `.markdown-preview-sizer` 和 `.cm-sizer` 预留 `margin-top`；Live Preview 下对 `.image-embed[alt="banner"]` 与 `.cm-callout:has(.callout[data-callout="banner-icon"])` 设 `display: contents !important` 脱离 CM6 行容器绝对定位到顶部；`.inline-title:not(:focus-within)` 叠放至图标旁 | - `repos/obsidian-baseline/src/features/banners.scss` (L3-L228)<br>- `repos/obsidian-modular-css-layout/MCL Gallery Cards.css` (L280-L350) |
| **URL `#hash` 图像滤镜与裁切**（不污染 `alt` 文本） | 手写白底扫描图/架构图在深色模式下刺眼（`#invert`），或需混合纸面底色（`#blend`）、裁成圆形头像（`#circle`） | 利用 Obsidian 保留资源后缀的特性匹配 `img[src$="#invert"]`、`span[src$="#invert"] img`，在 `.theme-dark` 下执行 `filter: invert(1) hue-rotate(180deg); mix-blend-mode: screen;` | - `repos/obsidian-minimal/src/scss/features/image-filters.scss` (L34-L102)<br>- `repos/obsidian-baseline/src/features/image-filters.scss` |
| **`alt` / `src` 参数化图片尺寸、比例与图注** | 单张图快速指定宽高档位（`wsmall`）、裁剪焦点（`p+tc`）、宽高比（`16-9`）或把 `alt` 渲染为底部斜体图注（`#cap` / `caption`） | 图注用 `.image-embed[src*="caption"]::after { content: attr(alt); display: block; }`（仅限本地嵌入图，因外链 `<img>` 无包裹容器不支持 `::after`）；比例用 `aspect-ratio` + `object-fit: cover` | - `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Image Adjustments.scss` (L30-L350)<br>- `repos/obsidian-modular-css-layout/MCL Gallery Cards.css` (L352-L374) |
| **连续图片自动排成等高画廊 / 网格**（Image Grid / Gallery） | 在同一段落或 `[!note\|gallery]` 内连续放多张图，自动并排成等高画廊 | Reading View / Callout 内利用 `p:has(> .image-embed ~ .image-embed)` 设 `display: grid` 或 `flex`；Live Preview 无外层 `<p>` 时，MCL 对非激活行 `.cm-line:not(.cm-active):has(> .image-embed)` 设 `display: flex` | - `repos/obsidian-minimal/src/scss/features/image-grid.scss` (L29-L79)<br>- `repos/obsidian-modular-css-layout/MCL Gallery Cards.css` (L51-L102)<br>- `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Callouts.scss` (L421-L472) |
| **纯 CSS 点击放大图片与 Mermaid 图表**（Click-to-Zoom） | 不装 Image Toolkit 插件，按住图片或超大 Mermaid 流程图即可全屏查看 | 利用 `:active` 伪类（如 `img:active`、`.mermaid svg:active`）临时切换 `position: fixed; inset: 0; z-index: 100; object-fit: contain;` | - `repos/obsidian-modular-css-layout/MCL Gallery Cards.css` (L186-L232)<br>- `repos/Obsidian--ITS-Theme/SCSS/ITS Theme/Custom CSS/_CCSS-Kepano - Image Zoom.scss` |

---

## 7. 色彩体系与大规模配置架构（Color Engines & Style Settings）

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **OKLCH 感知均匀动态调色引擎（Colorist）** | 传统 HSL 调色在不同色相下明度忽亮忽暗、对比度崩坏；只需 3 个滑块（Clarity / Vibrancy / Spectrum）即可实时生成全套明暗色阶 | 定义 12 档基准明度 `--colorist-l-00..100` 与色度 `--colorist-c-00..100`，通过 CSS 数学函数 `oklch(pow(var(--colorist-l-00), var(--colorist-l-light)) min(0.1, ...) var(--colorist-h-light))` 实时计算 `--color-base-*` | - `repos/obsidian-baseline/src/app/colorist.scss` (L1-L152) |
| **三级回退可扩展调色板架构**（内置主色板 + 外部 Snippet 扩展色板 + 用户自定义覆盖） | 主题本体保持轻量，同时允许用户挂载外部配色包（如 Flexoki、Kanagawa、Rosé Pine）或单独微调任意一色 | SCSS `@each` 循环生成 `--ctp-base: var(--ctp-custom-base, var(--ctp-ext-base, <default>))` 三级回退链；28 套扩展配色拆分为独立编译的 `snippets/extended-colorschemes.css` | - `repos/AnuPpuccin/src/modules/Core/default-colorschemes.scss` (L1-L27)<br>- `repos/AnuPpuccin/src/modules/Core/default-variables.scss` (L55-L140)<br>- `repos/AnuPpuccin/snippets/src/ext-colorschemes/flexoki-dark.scss` (L1-L31) |
| **中间语义层 Token 压缩**（15 个短变量驱动全站 100+ 原生变量） | 写新配色（如 E-ink 墨水屏模式、纯黑 OLED 模式）时无需重复覆盖上百个 Obsidian 变量 | 先将 HSL 派生为 `--bg1..3`、`--ui1..3`、`--tx1..4`、`--ax1..3`、`--hl1..2` 共 15 个核心槽位，再在 `theme.scss` 一次性映射到 Obsidian 全部语义变量 | - `repos/obsidian-minimal/src/scss/variables/dynamic-color.scss` (L49-L267)<br>- `repos/obsidian-minimal/src/scss/variables/theme.scss` (L16-L109)<br>- `repos/obsidian-minimal/src/scss/color-schemes/eink.scss` (L123-L196) |
| **Style Settings 面板本身的 CSS 美化与条件联动显隐** | 配置项上百个时滑块单调、无关选项干扰用户 | 直接针对 `.style-settings-container .setting-item[data-id="..."]` 编写样式：用 CSS Grid 排成多列紧凑面板、给色相滑块画上 OKLCH 彩虹渐变轨，并用 `body:not(.baseline-light) ... { display: none; }` 隐藏非当前模式子选项 | - `repos/obsidian-baseline/src/app/colorist.scss` (L601-L681)<br>- `repos/obsidian-velocity/src/60_integrations/_style-settings.scss` |
| **多模块 `@settings` 拆分 + JSON 预设分发 + 双语本地化** | 避免单块 5000 行 YAML 难以检索；降低新手配置门槛 | Border 将 `@settings` 拆成 7 个独立一级面板并维护 `presets/*.json` 供一键导入；Baseline 提供外部预设市场与跨主题配置迁移器；Blue Topaz / Border 使用 `title.zh` / `description.zh` 原生双语字段 | - `repos/obsidian-border/theme.css` (L1-L319) & `repos/obsidian-border/presets/`<br>- `repos/obsidian-baseline/src/app/style-settings.scss` (L1-L50)<br>- `repos/Blue-Topaz_Obsidian-css/theme.css` (L32-L165) |
| **构建期分离拼接 `@settings`**（防 Sass 压缩破坏 YAML） | 开启 Sass `compressed` 压缩构建时，`/* @settings */` 注释会被剔除或缩进错乱导致插件解析失败 | 构建脚本先压缩编译 SCSS 主体，最后原样读取并拼接独立的 `style-settings.css`（及 `plugin-compatibility.css`）写入 `theme.css` | - `repos/obsidian-minimal/build.js` (L40-L55)<br>- `repos/obsidian-velocity/compile.dart` (L14-L26) |

---

## 8. 移动端与多平台适配（Mobile / OS / Publish / Print）

| 功能点 | 解决的场景 | 核心实现机制简述 | 最优参考源码（相对路径 + 行号） |
| :--- | :--- | :--- | :--- |
| **手机 / 平板 / iOS 精细分流**（`.is-mobile` / `.is-phone` / `.is-ios`） | 桌面悬浮卡片在手机小屏浪费宽度；iOS 顶部胶囊栏与 Android 悬浮编辑按钮位置冲突 | 桌面卡片边距限定在 `body:not(.is-phone)` 或 `body:not(.is-mobile)`；高分屏手机（`min-device-pixel-ratio: 2`）将 `--border-width` 降为 `0.75px`；区分 `body.is-mobile.is-ios` 与 `:not(.is-ios)` 定制右下角悬浮切换按钮（FAB） | - `repos/obsidian-minimal/src/scss/variables/root.scss` (L116-L126)<br>- `repos/AnuPpuccin/src/modules/Workspace/Layouts/cards.scss` (L175-L190)<br>- `repos/obsidian-things/theme.css` (L864-L937) |
| **macOS 红绿灯留白与毛玻璃透底适配**（`.mod-macos` / `.is-translucent`） | 无边框模式下左侧面板与 macOS 窗口红绿灯重叠；深浅色系统与主题不匹配时透底发灰 | 针对 `.mod-macos` 补偿 `--top-left-padding-y` / `--frame-left-space`；在 `@media (prefers-color-scheme: light) { .theme-dark { ... } }` 回退 `--workspace-background-translucent` 防止跨亮暗透底失真 | - `repos/obsidian-baseline/src/app/root.scss` (L200-L223)<br>- `repos/obsidian-minimal/src/scss/variables/root.scss` (L112-L114) |
| **PDF 导出 / 打印深色模式修正**（`@media print`） | 用户处于深色模式时导出 PDF，标题白字印在白纸上消失或图片半透明 | 在 `@media print` 中重置 `.theme-dark` 的标题色、分割线色与 `--image-muted: 1` | - `repos/obsidian-things/theme.css` (L318-L325)<br>- `repos/obsidian-minimal/src/scss/features/image-filters.scss` (L17-L21)<br>- `repos/AnuPpuccin/src/modules/Base/print.scss` |
| **独立构建轻量 `publish.css`** | 桌面 `theme.css` 含大量窗口 UI 与 Base64 资源，直接放到 Obsidian Publish 导致首屏加载慢 | 维护独立的 `publish.scss` 入口，剔除侧栏框架/设置弹窗/插件兼容样式，仅打包正文排版、色彩变量与自定义块样式 | - `repos/Obsidian--ITS-Theme/SCSS/publish.scss` (L1-L95) |
