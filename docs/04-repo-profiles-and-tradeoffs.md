# 参考项目定位、主打特点与工程优缺点对比

> **分析原则**：按照 [repos/README.md](../repos/README.md) 的角色划分，本文将 **9 个 Obsidian 功能/架构参考仓库** 与 **2 个视觉/排版目标仓库** 分开画像。所有评价均基于各仓库当前源码结构、构建链路与真实 CSS 实现，最后汇总成一份**「自研主题抄作业速查矩阵」**。

---

## 一、9 个 Obsidian 功能与架构参考项目深度剖析

### 1. `obsidian-minimal`（by @kepano）
- **规模与构建**：`v9.1.4`（`minAppVersion: 1.14.0`），Node + Dart Sass 极简构建脚本 `repos/obsidian-minimal/build.js`（仅依赖 `sass` + `chokidar`，无繁重打包器），源码位于 `repos/obsidian-minimal/src/scss/`（按 `variables` / `app` / `components` / `content` / `features` / `mobile` / `plugins-core` / `plugins` / `color-schemes` 拆分）。
- **主打特点与最值得借鉴的亮点**：
  1. **社区事实标准的辅助类生态（Helper Classes）**：定义了 `wide`、`max`、`table-100`、`cards`、`list-cards`、`img-grid`、`row-alt` 等简洁正交的 `cssclasses` 词汇表（见 `src/scss/features/cards.scss`、`block-width.scss`），已被 Baseline、AnuPpuccin 等后续主题广泛兼容。
  2. **三层色彩抽象（15 个短变量驱动全局）**：`src/scss/variables/dynamic-color.scss` -> `theme.scss` 将底层 HSL 收敛为 `--bg1..3`、`--ui1..3`、`--tx1..4`、`--ax1..3`，让编写一套高对比 E-ink 墨水屏模式（`src/scss/color-schemes/eink.scss`）只需覆写十几个变量。
  3. **零污染 `#hash` 图片滤镜**：`src/scss/features/image-filters.scss` 利用 `[src$="#invert"]` / `#blend` 在不占用图片 `alt` 文本的前提下实现深浅色智能反相与混合。
- **工程优缺点**：
  - **优点**：作者即 Obsidian 现任 CEO，对官方原生变量演进跟进最快（如第一时间适配 `1.14.0` 与 `Bases`），选择器克制、构建脚本干净到极致（90 行 `build.js`）。
  - **缺点 / 局限**：历史包袱导致配置割裂在**两个插件**之间（`Minimal Theme Settings` 负责切换预设类名与快捷键，`Style Settings` 负责微调细节变量）；部分早期模块仍使用传统 HSL 运算与双类名提权（`.cm-contentContainer.cm-contentContainer`，见 `src/scss/features/block-width.scss` L30），导致外部浮动插件/片段适配困难。

---

### 2. `obsidian-baseline`（by @svnaxis）
- **规模与构建**：`v4.1.2`（`minAppVersion: 1.14.0`），模块化 Dart Sass 架构 `repos/obsidian-baseline/src/`（入口 `src/theme.scss` 仅 76 行 `@use`），产物 `theme.css` 约 530 KB（其中 `src/app/style-settings.scss` 占 3,588 行）。
- **主打特点与最值得借鉴的亮点**：
  1. **正交六维工程架构**：将 `app`（核心底座）、`editor`（编辑器块）、`layouts`（6 套窗口骨架）、`elements`（Cupertino/Fluent/Material/Adwaita 控件皮肤）、`features`（功能增强）、`color-schemes`（22 套配色）彻底解耦（`src/theme.scss` L1-L76）。
  2. **纯 CSS 的 OKLCH 动态调色引擎（Colorist）+ 定制化设置面板 UI**：`src/app/colorist.scss` (L1-L97, L601-L681) 用 `oklch(pow(...))` 感知均匀空间取代了旧式 HSL，并直接用 CSS Grid 与彩虹渐变轨道美化了 Style Settings 面板本身。
  3. **前沿 CSS 实战教科书**：`src/features/block-width.scss` (L16-L105) 用 `@container` + `100cqw` 完美解决分屏宽表计算；`src/features/banners.scss` (L85-L227) 用 `display: contents` + `:focus-within` 做出零插件双端可编辑头图；外围还搭建了在线预设市场（Marketplace）与旧主题配置迁移工具（Converter）。
- **工程优缺点**：
  - **优点**：目前社区**工程现代化程度最高**的综合主题，完整兼容 Minimal 辅助类且代码现代感极强（OKLCH、容器查询、相对颜色语法）。
  - **缺点 / 局限**：“大而全”定位使其同时背负 6 套布局 × 5 套系统组件皮肤 × 22 套配色，组合测试矩阵庞大；为强覆盖部分原生交互仍存在局部 `!important`（如 `src/app/root.scss` L63, L212）。

---

### 3. `Obsidian--ITS-Theme`（by @SlRvb）
- **规模与构建**：`v1.4.30`，包含 `SCSS/`（含 `ITS Theme/`、`Insiders ITS Theme/`、`Theme Rewrite/` 及独立 `publish.scss`）、`Snippets/`、`Alt Color Schemes/`，编译后 `theme.css` 约 854 KB（14,997 行），另有独立 `publish.css`（681 KB）。
- **主打特点与最值得借鉴的亮点**：
  1. **纯 CSS 笔记内容表现力的“天花板字典”**：自定义 Callout 体系极其完备——从 `[!infobox]` 维基信息框、`[!kanban]` 列表看板、`[!cards]` 网格卡片、`[!timeline]` 左右时间轴，到直接内置了 **`[!aside|tufte]` Tufte 边栏注记**（`SCSS/ITS Theme/Custom CSS/_CCSS-SlRvb - Callouts.scss` L929-L970）与 `.aside-hide/.aside-show/.aside-clean` 旁注系统（`_CCSS-SlRvb - Asides.scss` L4-L93）。
  2. **空格分词的 Callout 元数据微语法**：统一使用 `[data-callout-metadata~="..."]` 支持十几种排版修饰词自由拼接（`_CCSS-SlRvb - Callouts.scss` L27-L237）。
  3. **全套独立 Snippet 抽离**：将 Callouts、Image Adjustments、Alternate Checkboxes 同时提供独立 `.scss` 编译入口（`SCSS/Callouts.scss` 等），允许其他主题用户按需只取其内容排版模块。
- **工程优缺点**：
  - **优点**：探索“不装插件光靠 Markdown + CSS 能摆出什么版式”的最佳灵感宝库；独立 `publish.scss` 思路清晰。
  - **缺点 / 局限**：诞生较早（`minAppVersion: 0.16.0`），源码内新旧目录并存（正在经历 `Theme Rewrite`）；为对抗嵌套权重大量使用 `.callout.callout.callout.callout` 四重自身类名叠加（`_CCSS-SlRvb - Callouts.scss` L99, L117）与 `img[alt][alt][alt*="..."]`（`_CCSS-SlRvb - Image Adjustments.scss` L235）；且高级浮动（如 `[!aside]`、`[!infobox]`）在 Live Preview 下大多直接放弃并退化为普通块（`float: unset`）。

---

### 4. `obsidian-modular-css-layout`（MCL，by @efemkay）
- **规模与形态**：**非完整主题**，而是由 3 个模块化纯 CSS Snippet 组成（`MCL Wide Views.css` 396 行、`MCL Multi Column.css` 879 行、`MCL Gallery Cards.css` 527 行），配有一套完整文档与 Showcase 示例。
- **主打特点与最值得借鉴的亮点**：
  1. **攻克 Live Preview 浮动与无框布局难关**：通过 `.cm-embed-block.cm-callout:has(> div.markdown-rendered > [data-callout-metadata*="float-right"]) { display: inline; }` 让边栏浮动块在实时预览编辑器里也能真正环绕文字（`MCL Multi Column.css` L323-L355）。
  2. **`[!multi-column]` + `display: contents` 容器魔法**：将外层 Callout 变为纯 Flexbox 布局壳，支持 `fw1..9`（固定百像素）、`pw1..9`（百分比）、`dw1..9`（弹性权重）及 `no-wrap` 横向画廊（`MCL Multi Column.css` L95-L234）。
  3. **`#mcl/*` 标签驱动列表变形**：利用 `:has()` 将带特定标签的普通无序列表直接渲染为多栏（`columns`）、网格（`grid`）或卡片（`MCL Multi Column.css` L460-L583）。
- **工程优缺点**：
  - **优点**：纯 CSS 布局技巧最纯粹、注释极其详尽（甚至保留了每次性能优化的演进说明）。
  - **缺点 / 局限（前车之鉴）**：作为跨主题通用 Snippet，它被迫承担了沉重的**“跨主题兼容税”**——仅 `MCL Wide Views.css` 中就有近一半代码在用 `body[class*="minimal-tab-title"]`、`body[class*="ctp-"]`、`body[class*="notebook-liked-markdown-page"]` 修补不同主题的边距冲突；此外个别顶层 `body:has(.cm-gutters)`（`MCL Wide Views.css` L92）在超大库中存在样式重算性能隐患。**但如果你是在自研主题内部原生集成这套布局，就能彻底免除那 50% 的跨主题兼容补丁！**

---

### 5. `Blue-Topaz_Obsidian-css`（by WhyI & PKMer）
- **规模与形态**：`v2026110301`（`minAppVersion: 1.13.0`），仓库无模块化 SCSS 源码，直接维护单文件巨石 `repos/Blue-Topaz_Obsidian-css/theme.css`（**31,187 行，1.33 MB**；历史 `obsidian.css` 达 3.2 MB），外加 `Snippets/` 与中英文 `TIPS vault/` 示例库。
- **主打特点与最值得借鉴的亮点**：
  1. **中文 PKM 真实高频场景百科**：覆盖了方格/点阵/横线手账纸背景（L365-L450）、`- [0]`~`- [9]` 对话气泡（L3415-L3418 & `Snippets/speech bubbles-1.css`）、伪看板 `.kanban`（L4817-L4930, L11040-L11185）、Admonition 学术定理框（L4404）、日历与 Memos 插件深度定制等丰富本土玩法。
  2. **完善的 Style Settings 中英双语示范**：近 5,000 行 `@settings` 全面提供 `title.zh` 与 `description.zh`，并善用 `addCommand: true` 将背景开关注册为快捷命令（L166-L172）。
  3. **官方隐私/离线合规的活教材**：因官方严禁主题内置远程图片请求，其将内置网络图全部剥离并改为用户自填 `variable-text` URL 槽位（`README.md` L5-L8，`theme.css` L37-L42, L204-L210）。
- **工程优缺点**：
  - **优点**：接地气、中文生态配套文档（TIPS 示例库）完备。
  - **缺点 / 局限（核心反面教材）**：**无源码模块化的 3.1 万行单文件 CSS 已达人类维护极限**；多代贡献者的代码层层堆叠，每种配色（如 Flamingo、Nord、Draft Paper）都要手工复制一遍 Calendar、Table 等组件变量（L5820-L10105），耦合度极高、选择器冗长、配置面板严重过载。

---

### 6. `obsidian-border`（by @Akifyss）
- **规模与形态**：`v1.13.10`，直接维护 `repos/obsidian-border/theme.css`（9,166 行）+ **35+ 个独立 JSON 预设文件**（`repos/obsidian-border/presets/*.json`，含 `Paper-like.json`、`Flexoki`、`Neumorphism`、`Borderless` 等）。
- **主打特点与最值得借鉴的亮点**：
  1. **边界感极强的卡片/边框工作区模型**：通过 `.workspace::before` 伪元素与 `.card-layout-open-*` 将“底层桌面画布（Underlying Background）”与“前景工作面板”清晰剥离（`theme.css` L4623-L4856），与 `waitforit-theme`“背景景观在下、纸张浮于上”的空间层次有异曲同工之妙。
  2. **全套丝滑的边缘悬停自动隐藏联动**：顶栏、侧栏头部、左侧 Ribbon、底部状态栏各自可独立开启自动隐藏，并用 `:has()` 协调相邻面板分割线高度伸缩（`theme.css` L5252-L5400）。
  3. **“多面板 `@settings` + 外部 `presets/*.json`”减负策略**：把几百个设置项拆入 7 个独立 `@settings` 块，并提供现成 JSON 预设（如 `presets/Paper-like.json`）供用户一键导入，化解了高自由度主题的上手门槛；编辑器悬停行号/列表层级指示器（L7639-L7720）也非常巧妙。
- **工程优缺点**：
  - **优点**：UI 框架结构感极佳，预设分发机制成熟，中英双语配置友好。
  - **缺点 / 局限**：未采用 SCSS 模块化拆分，明暗模式大量规则在单文件内对称手写两遍（如 `card-layout-open-light` 与 `card-layout-open-dark`）；悬停隐藏区域大量依赖跨兄弟节点的长链 `:has()` 选择器（L5260-L5391），选择器复杂度偏高。

---

### 7. `AnuPpuccin`（by @AnubisNekhet）
- **规模与构建**：`v1.5.0`（`minAppVersion: 1.6.0`，**GPL-3.0 协议**），`Makefile` 驱动 Dart Sass 同时构建主文件 `src/base.scss -> theme.css` 与 5 个独立外挂片段 `snippets/src/*.scss -> snippets/*.css`。
- **主打特点与最值得借鉴的亮点**：
  1. **教科书级“主干 + 外挂 Snippet”解耦架构**：主包只内置 6 套核心风味，而将 Flexoki、Kanagawa、Gruvbox、Rosé Pine 等 28 套扩展配色拆到独立编译的 `snippets/extended-colorschemes.css`（见 `Makefile` L6-L13），防止主 `theme.css` 无限膨胀。
  2. **三级 CSS 变量回退链**：`--ctp-base: var(--ctp-custom-base, var(--ctp-ext-base, <default-rgb>))`（见 `src/modules/Core/default-colorschemes.scss` L11-L26），优雅实现了“用户手调颜色 > 外挂配色包 > 默认内置配色”的无冲突覆盖优先级。
  3. **清晰的六模块目录组织**：`Core` / `Base` / `Workspace` / `Markdown-Elements` / `Features` / `Integrations` 职责分明。
- **工程优缺点**：
  - **优点**：色彩架构扩展性极强，主包与外挂包边界清晰。
  - **缺点 / 局限**：仍采用较旧的 `@import`（Sass 官方已逐步弃用，推荐改用 `@use`）和 RGB 三通道数值拼接（`rgb(var(--ctp-base))`），尚未升级至 Obsidian 1.13+ 的 OKLCH 体系；**且需特别留意其 `GPL-3.0` 许可证限制**（只学架构思路，勿直接拷贝源码，以免传染自研仓库协议）。

---

### 8. `obsidian-velocity`（by Floodlight / @Gonzalo-D-Sales）
- **规模与构建**：`v2.2.1`（`minAppVersion: 1.13.0`），采用极具秩序感的编号目录 `00_elements` ~ `70_extras`（见 `src/theme.scss`）+ 自研 147 行 Dart 构建器 `repos/obsidian-velocity/compile.dart`（支持 250ms 防抖 `--watch` 并将 SCSS 压缩产物与纯文本 `src/style-settings.css` 安全拼接）。
- **主打特点与最值得借鉴的亮点**：
  1. **极致克制的现代 CSS 细节与渲染性能优化**：主动使用 `contain: content` 与 `contain: size` 隔离面板重排（`src/30_interface/_layout.scss` L8, L89）；使用 `text-box-trim: trim-both; text-box-edge: cap alphabetic;` 和光学字号 `opsz` 打磨标题对齐（`src/20_markdown/_callouts.scss` L49-L51）；使用 `--bold-modifier: 250` 和 `oklch(from ...)` 紧跟 Obsidian 1.13+ 最新标准。
  2. **带“紧急制动阀（`override`）”的 `cssclasses` 设计**：`src/70_extras/_css-classes.scss` (L8-L80) 允许单页随时用 `override` 一键旁路所有辅助样式并可视化变红提醒。
  3. **窄屏自适应收起与状态提示**：`src/70_extras/_auto-hide.scss` 在 `<800px` 下自动收拢侧栏并在状态栏温柔提示 `auto-hide is active`。
- **工程优缺点**：
  - **优点**：代码洁癖级整洁，编号分层让级联顺序一目了然，性能意识（CSS Containment）在所有参考主题中最强。
  - **缺点 / 局限**：依赖 Dart SDK 运行 `compile.dart`（在前端/Obsidian 生态不如 Node `build.js` 通用）；部分实验性 CSS（如 `text-box-trim`、`-electron-corner-smoothing`）强绑定新版 Electron，若未来分发 `publish.css` 需注意旧浏览器降级。

---

### 9. `obsidian-things`（by @colineckert）
- **规模与形态**：`v2.2.6`（`minAppVersion: 1.0.0`），无构建脚本，直接维护单文件 `repos/obsidian-things/theme.css`（**仅 2,003 行，72 KB**；对比其旧版 Minimal 派生文件 `obsidian.css` 的 264 KB 缩减了 73%）。
- **主打特点与最值得借鉴的亮点**：
  1. **“站在原生肩膀上做减法”的演进样本**：Things v1 曾完整拷贝 Minimal 源码改造，而 Things v2 果断抛弃了沉重的派生底座，直接基于 Obsidian 1.0+ 原生变量体系只写那 **2000 行真正产生差异化的代码**（色彩、标题装饰、代码块行号、复选框、移动端按钮）。
  2. **精巧的移动端平台差异化处理**：在 `theme.css` L864-L937 专门区分了 `body.is-mobile.is-ios`（适配 iOS 胶囊玻璃栏）与 Android（右下角固定悬浮圆钮 FAB 及 Advanced Toolbar 避让）。
- **工程优缺点**：
  - **优点**：体积极小、易读易懂，证明了“好主题不需要覆盖一切，只需精准定制关键触点”。
  - **缺点 / 局限**：缺少 SCSS 模块化拆分，像 H1~H6 的 `small-caps` 和 `underline` 开关以及 20 种 `[data-task]` 复选框选择器只能手工平铺重复书写（L362-L471, L944-L1238）；部分变量仍停留在早期 `--mono-rgb-*` 与 `-l`/`-d` 自定义后缀阶段。

---

## 二、2 个样式与氛围目标项目（迁移视角拆解）

### 10. `tufte-css`（正文排版基准）
- **核心设计基因**（`repos/tufte-css/tufte.css` 460 行 + `index.html`）：
  - **纸墨克制**：微暖象牙纸底 `#fffff8` + `#111111` 墨色（暗色 `#151515` + `#dddddd`），正文绝不使用彩色，链接同墨色仅靠精细下划线（`text-underline-offset: 0.1em; text-decoration-thickness: 0.05em`）标识。
  - **古典书籍字阶与留白**：`ET Book`（Bembo 数字复刻，独立真斜体与旧式数字 `et-book-roman-old-style`），克制的三级标题（`h1` 正体 `3.2rem`，`h2`/`h3` **400 字重斜体**，反对使用 `h4+`），首句 `span.newthought` 小型大写字母，`div.epigraph` 章节题词。
  - **非对称双轨空间**：`max-width: 1400px` 内左侧 `55%` 给正文，右侧留出宽阔边栏给 `.sidenote` / `.marginnote` / `figcaption`（`width: 50%; margin-right: -60%; float: right; clear: right;`），`<760px` 窄屏下隐藏边注并通过点击符号 `⊕` 或编号展开到行间。
- **向 Obsidian 移植的契合点与水土不服**：
  - **契合点**：色彩克制、标题斜体层级、宽行距、边栏留白与全宽图表突破（`.fullwidth` -> 对应 Obsidian 的 `.img-wide` / `.table-wide`）可完美迁入。
  - **水土不服处**：① 原生 `<label> + <input class="margin-toggle"> + <span class="sidenote">` HTML 结构在 Markdown 写作中不可接受，需转译为 Callout `[!margin]` / `[!sidenote]`（纯 CSS）或伴生插件转换 `[^1]` 脚注；② `tufte-css` 硬编码百分比宽度（`width: 55%`）是基于全屏单页网页设计的，进入有左右侧边栏和多标签分屏的 Obsidian 必须改用 `@container` 响应式阈值驱动。

### 11. `waitforit-theme`（视觉氛围与系统纪律基准）
- **核心设计基因**（`repos/waitforit-theme/DESIGN.md`、`assets/css/tokens.css`、`assets/css/style.css`）：
  - **结构性极简（Structural Austerity）**：全系统严格限定 **13 个颜色令牌**（日间 `--wf-paper: #faf9f6` / `--wf-ink: #353431` / `--wf-muted-ink` / `--wf-hairline`，夜间 `--wf-night-paper: #2e2d2b` / `--wf-night-ink` 等，无任何彩色强调色）、**2 族 OFL 字体**（`Newsreader` 衬线代表人的声音，`Commit Mono` 等宽代表机器与界面控件的声音）、**直角几何**（除浮动菜单 `4px` 与按键 `5px` 外全部 `0px` 圆角，零凸起卡片与阴影）。
  - **四层空间景深（Stack Is the Depth）**：底层 WebGL2 低饱和草地溪流景观（`z:0`）-> 椭圆形径向纸光遮罩（`z:1`，中心不透明度 `0.985` 向四周渐隐露出草地，支持 `@property --wf-veil-rgb` 900ms 日夜交叉淡化）-> `120px` 静态纸张颗粒层（`z:2`）-> 边缘悬浮裸文字控件框架（`z:3`）。
  - **静谧微交互与严苛降级**：点状下划线悬停变实线、悬停浮现 `15px` 八芒星、牧羊杖原生光标；`prefers-reduced-motion: reduce` 时所有时长令牌归零且景观定格首帧。
- **向 Obsidian 移植的契合点与水土不服**：
  - **契合点**：`Newsreader`（`--font-text-theme`）+ `Commit Mono`（`--font-interface-theme` & `--font-monospace-theme`）与 Obsidian 字体系统天生一对！13 色令牌、直角无阴影准则、发丝线代码块、点状下划线、SVG 光标、径向纸光 + Base64 噪点层全部能在纯 CSS 主题中惊艳还原。
  - **水土不服处**：① Obsidian 毕竟是重度生产力编辑器而非纯阅读展示站，完全“无第三色”在面对语法高亮（代码块）、错误警告（删除确认弹窗）、多色 Callout 或图谱状态时需设定温和的**低饱和墨彩扩展策略**（平时隐身，仅在语义必需处低饱和显现）；② WebGL2 草地溪流与滚动感知四阶边缘模糊需剥离至可选伴生插件。

---

## 三、横向对比总表：「自研主题该从哪抄哪部分作业？」

| 参考仓库 | 构建与目录架构 | 色彩与 Token 系统 | 工作区 UI 框架 | 正文排版与边注 | 复杂块 / 布局扩展 | Style Settings 治理 | 自研借鉴建议（一句话决策） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`obsidian-minimal`** | ⭐⭐⭐⭐⭐ (`build.js`) | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ (`.cards` / `#invert`) | ⭐⭐⭐⭐ | **抄构建脚本（`build.js`）、`cssclasses` 命名规范与 `#hash` 图片滤镜** |
| **`obsidian-baseline`** | ⭐⭐⭐⭐⭐ (`@use` 六维) | ⭐⭐⭐⭐⭐ (OKLCH) | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ (`100cqw` / `banners`) | ⭐⭐⭐⭐⭐ (Grid UI) | **抄 SCSS 顶层模块化、OKLCH 混色、`@container` 宽块与零插件 Banner** |
| **`obsidian-velocity`** | ⭐⭐⭐⭐ (`00..70` 编号) | ⭐⭐⭐⭐ (`oklch(from)`) | ⭐⭐⭐⭐⭐ (`contain`) | ⭐⭐⭐⭐ (`opsz`) | ⭐⭐⭐⭐ (`override` 类) | ⭐⭐⭐⭐ | **抄编号分层思想、`contain` 渲染隔离、`<800px` 自动收起与 `.override` 豁免机制** |
| **`obsidian-border`** | ⭐⭐ (单文件) | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ (画布分离) | ⭐⭐⭐ (悬停行标) | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ (`presets/`) | **抄“底层背景 + 悬浮工作区”分离结构、悬停自动显隐顶底栏、以及 `presets/*.json` 分发** |
| **`AnuPpuccin`** | ⭐⭐⭐⭐ (`Makefile`) | ⭐⭐⭐⭐⭐ (三级回退) | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ | **抄“主主题 + 独立外挂 Snippet”拆分思路与三级变量回退链（注意避开 GPL-3.0 代码复制）** |
| **`Obsidian--ITS-Theme`** | ⭐⭐⭐ (`publish.scss`) | ⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ (`[!aside\|tufte]`) | ⭐⭐⭐⭐⭐ (Callout 百科) | ⭐⭐⭐ | **抄 `[data-callout-metadata~="..."]` 分词选择器、`[!aside\|tufte]` 思路与独立 `publish.scss`** |
| **`obsidian-modular-css-layout`** | N/A (纯片段) | N/A | N/A | ⭐⭐⭐⭐⭐ (LP 浮动) | ⭐⭐⭐⭐⭐ (`[!multi-column]`) | ⭐⭐⭐ | **抄 Live Preview 环绕浮动 Callout 突围写法与 `[!multi-column]` / `[!blank]` 弹性布局** |
| **`obsidian-things`** | ⭐⭐ (纯手写轻量) | ⭐⭐⭐ | ⭐⭐⭐ (移动端 FAB) | ⭐⭐⭐⭐ (`small-caps`) | ⭐⭐⭐⭐ (`[data-task]`) | ⭐⭐⭐ | **抄“克制减法哲学”、iOS/Android 差异化悬浮按钮与打印 `@media print` 修正** |
| **`Blue-Topaz`** | ⭐ (3.1 万行巨石) | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ (本土场景) | ⭐⭐⭐ (`title.zh`) | **抄 `title.zh` 双语配置与 `addCommand: true` 快捷开关；以单文件膨胀失控为戒** |
| **`tufte-css`** *(目标)* | — | ⭐⭐⭐⭐ | — | ⭐⭐⭐⭐⭐ (基准) | ⭐⭐⭐⭐ (边注/全宽图) | — | **确立非对称版心、边栏注记、三级斜体标题、题词与图表一体化的正文灵魂** |
| **`waitforit-theme`** *(目标)* | ⭐⭐⭐⭐⭐ (Tokens 唯一源) | ⭐⭐⭐⭐⭐ (13 令牌) | ⭐⭐⭐⭐⭐ (四层景深) | ⭐⭐⭐⭐⭐ (`Newsreader`+`Commit Mono`) | ⭐⭐⭐⭐ (直角发丝线) | — | **确立纸墨色板、双字体法则、径向纸光+噪点景深、直角几何与静谧交互的总纲** |
