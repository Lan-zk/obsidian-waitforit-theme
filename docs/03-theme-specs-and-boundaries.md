# Obsidian 主题开发的官方规范与能力边界

> **权威性说明**：本文档第一部分严格依据最新的 **Obsidian 官方开发者文档**（[`obsidianmd/obsidian-developer-docs`](https://docs.obsidian.md/Themes/App+themes/Build+a+theme)）及官方社区审核工具 **[`stylelint-config-obsidianmd`](https://github.com/obsidianmd/stylelint-config)** 整理；第二、三部分结合 `repos/` 实证，划清**纯 CSS 主题、CSS Snippets 与 JS 插件**的硬边界，并专项评估 `tufte-css` 与 `waitforit-theme` 迁入 Obsidian 的落地路径。

---

## 1. 官方权威合规规范（Official Specifications）

### 1.1 仓库与发布交付物要求
依据官方文档 [*Submit your theme*](https://docs.obsidian.md/Themes/App+themes/Submit+your+theme) 与 [*Build a theme*](https://docs.obsidian.md/Themes/App+themes/Build+a+theme)：

1. **客户端实际加载的运行时文件只有 2 个**：
   - `manifest.json`：主题元数据清单。
   - `theme.css`：最终编译合并后的**单一**样式表文件（旧版 `<1.0` 曾使用 `obsidian.css`，现仅部分老主题为兼容历史版本保留双份，新主题**只需发布 `theme.css`**，见 `repos/obsidian-baseline` 与 `repos/obsidian-velocity` 根目录）。
   - **关键加载机制**：用户在社区市场安装主题时，Obsidian 客户端是从 **与 `manifest.json` 中 `version` 完全同名的 GitHub Release 二进制附件（Assets）** 下载 `manifest.json` 和 `theme.css`，而不是拉取 Git 分支源码！
2. **上架官方社区市场（`community.obsidian.md`）根目录必备文件**：
   - `README.md`：介绍文档（市场详情页会提取摘要，相对路径图片会自动重写解析到你的 GitHub 仓库）。
   - `LICENSE`：开源许可证文件（注意版权传染性：如 `AnuPpuccin` 采用 `GPL-3.0`，直接复制其代码会导致你的主题也必须 `GPL-3.0`；而 `Minimal`、`Baseline`、`tufte-css`、`waitforit-theme` 均为 `MIT`）。
   - **预览缩略图**：官方推荐尺寸 **512 × 288 px（16:9）**。
   - `manifest.json`（提交在默认分支 HEAD，且版本号与最新 GitHub Release Tag 严格一致）。

### 1.2 `manifest.json` 字段与命名铁律
依据官方文档 [*Manifest*](https://docs.obsidian.md/Reference/Manifest)：

```json
{
  "name": "Quiet Pastures",
  "version": "1.0.0",
  "minAppVersion": "1.13.0",
  "author": "Your Name",
  "authorUrl": "https://github.com/your-name",
  "fundingUrl": "https://buymeacoffee.com/your-name"
}
```

- **必填字段**：`name`、`version`（严格遵循 `x.y.z` 语义化版本，不支持 `-beta.1` 等后缀）、`minAppVersion`、`author`。可选字段：`authorUrl`、`fundingUrl`（字符串或键值对象）。（注：不要混入插件专属字段 `id`、`isDesktopOnly`）。
- **本地开发目录强校验**：在测试库 `.obsidian/themes/<FolderName>/` 开发时，**文件夹名称必须与 `manifest.json` 中的 `name` 完全一致**，且每次修改 `manifest.json` 必须重启 Obsidian 才会生效。
- **官方命名红线（一旦上架不可改名！）**：
  1. 仅限 **Basic Latin 字符**（英文、数字、空格），除连字符 `-`、加号 `+`、圆括号 `()` 外禁止其他标点、Emoji 或特殊字符。
  2. **禁止包含 `"Obsidian"`** 及其变体（如 `"Obsi-"`、`"-sidian"`）。
  3. **主题名称禁止包含 `"Theme"` 一词**！（历史上如 `ITS Theme` 属于早期遗留，新提交会被自动审核拦截）。
  4. 禁止直接使用 Obsidian 核心插件或内置功能名称（如 `"Live Preview"`、`"Bases"`）。

### 1.3 编码规范与官方自动化审核规则（`stylelint-config-obsidianmd`）
结合官方文档 [*Theme guidelines*](https://docs.obsidian.md/Themes/App+themes/Theme+guidelines)、[*Embed fonts and images in your theme*](https://docs.obsidian.md/Themes/App+themes/Embed+fonts+and+images+in+your+theme) 以及官方仓库 [`obsidianmd/stylelint-config/index.js`](https://github.com/obsidianmd/stylelint-config/blob/master/index.js) 的真实规则：

| 规则项 | 审核级别 | 官方规范内容与实战影响 |
| :--- | :--- | :--- |
| **严禁任何外部或本地文件 URL 请求**（`function-url-scheme-disallowed-list: ["http", "https", "file"]`） | **`ERROR`（直接拦截上架）** | 为保障离线可用与用户隐私，`url()` **只允许 `data:` 协议（Base64 / UTF-8 内联 SVG）**！连 `file://` 或相对路径 `url("../images/grain.png")` 在社区主题中都会失效或报错。这也是 `Blue Topaz` 被迫删除内置壁纸链接的原因（见 `repos/Blue-Topaz_Obsidian-css/README.md` L5-L8）。 |
| **明暗模式与变量作用域规范** | 官方指南核心要求 | - **与明暗无关的通用布局/字号变量**：挂载在 `body` 下（官方建议谨慎使用 `:root`，因 `:root` 常被插件填充默认变量，除非注册全局底层常量）。<br>- **随明暗切换的色彩变量**：必须严格限定在 `.theme-light` 与 `.theme-dark` 下（**不要**用 `@media (prefers-color-scheme: dark)` 替代 `.theme-dark`，因为用户可在浅色系统下强制开启 Obsidian 深色主题！）。<br>- **严禁修改 `--mono-0` 与 `--mono-100`**（官方 `Colors.md` 明确警告）。 |
| **避免 `!important`**（`declaration-no-important`） | `WARNING` | 滥用 `!important` 会导致用户的个人 CSS Snippets 无法覆盖你的主题样式（典型反例见 `MCL Wide Views.css` L117 吐槽不得不重写整段规则来对抗其他主题的 `!important`）。 |
| **禁止使用 CSS 命名颜色**（`color-named: "never"`） | `WARNING` | 避免写 `white`、`black`、`red`，改用十六进制/`oklch()` 或 Obsidian 原生变量，确保明暗模式受控。 |
| **避免宽泛 `:has()` 选择器**（`selector-pseudo-class-disallowed-list: ["has"]`） | `WARNING` | 官方明确指出宽泛的 `:has()` 会引发大范围样式失效重算（broad selector invalidation）导致打字卡顿。确需使用时必须锁死在最小局部选择器上。 |
| **禁止 `all` 简写重置**（`property-disallowed-list: ["all"]`） | `WARNING` | 禁止 `all: unset` / `all: initial`，防止意外清空 Obsidian 核心可访问性或交互属性。 |
| **目标渲染引擎与现代语法白名单** | `electron >= 43` | 官方 linter 明确放行 **原生 CSS Nesting**、`@layer`、`@property`、`@container`；同时自 **Obsidian 1.13+** 起官方推荐 `color-mix(in oklch, ...)` 替代已废弃的 `*-rgb` / `*-hsl` 变量（见 [*Colors*](https://docs.obsidian.md/Reference/CSS+variables/Foundations/Colors)）。 |
| **App 主题 vs Publish 主题分离** | 官方最佳实践 | 在 App 端可用 Base64 内嵌字体/噪点图；但在 [*Obsidian Publish*](https://docs.obsidian.md/Themes/Obsidian+Publish+themes/Best+practices+for+Publish+themes) 中，多 MB 的 Base64 `publish.css` 会严重阻塞访客首屏渲染，且访客浏览器版本不一，应单独构建轻量化 `publish.css`。 |

---

## 2. 能力边界全景图：Theme vs Snippet vs Plugin

很多主题设计中途返工，根源在于没分清“什么能放进 `theme.css`”、“什么该拆成可选 Snippet”、“什么只有写 Obsidian 插件（TypeScript/JS）才能办到”。

| 维度 | 纯社区主题（`theme.css`） | 独立 CSS Snippets（`.obsidian/snippets/*.css`） | Obsidian 插件（`main.js` + `styles.css`） |
| :--- | :--- | :--- | :--- |
| **技术权限** | 纯单文件 CSS（含 `data:` URI 内联静态字体/SVG/小尺寸 PNG、CSS 变量、伪元素、动画、`@container`） | 与 `theme.css` 权限相同，但在级联顺序中**晚于主题加载**，可覆盖主题；且**不受社区主题商店单文件体积与外链审核限制**（用户自用时） | 完整 JavaScript / TypeScript、Obsidian Workspace & Vault API、CodeMirror 6 Editor Extension（`ViewPlugin` / `StateField` / `Decoration`）、任意 DOM 注入、`<canvas>` / **WebGL2** |
| **能做到的极限** | - 完整重塑工作区框架、悬浮栏、明暗调色板<br>- 基于 `cssclasses`、`[data-callout]`、`#hash`、`[data-task]` 的纯 CSS 多栏/卡片/边注/头图<br>- 静态噪点纹理（Base64 小图）、SVG 自定义光标、悬停微交互、CSS `@property` 渐变过渡 | - 超大体积扩展配色包（如 `AnuPpuccin/snippets/extended-colorschemes.css`）<br>- 侵入性强、并非人人需要的重型版式补丁（如 `MCL` 三大布局片段）<br>- 用户私有的本地大尺寸背景图或自托管字体 | - **动态图形渲染**：WebGL2 草地溪流着色器（`waitforit-theme`）<br>- **DOM 结构重组**：将文末 Markdown 标准脚注 `[^1]` 实时搬移/镜像到正文引用处生成 Tufte 编号边注<br>- **状态感知交互**：监听滚动距离动态调节顶底渐进模糊强度、根据时间段自动切换天光、快捷键切换主题参数（如 `Minimal Theme Settings`） |
| **绝对做不到的红线** | ❌ 无法新增真实 DOM 节点（每个元素最多 `::before` 和 `::after` 两个伪元素）<br>❌ 无法读取滚动条位置（Chrome Scroll-driven animations 虽逐步进入 Chromium，但跨容器受限）或文本字数<br>❌ 无法改写 Markdown 解析器输出顺序<br>❌ 无法运行 Canvas / WebGL / 事件监听脚本 | 同左（依然只是纯 CSS） | 受限于插件自身维护成本与移动端兼容性（若不依赖 Node/Electron 原生模块，`isDesktopOnly: false` 可同时运行在 iOS/Android） |

---

## 3. 目标风格迁移可行性专项评估：`tufte-css` + `waitforit-theme`

你的自研主题以 **`tufte-css`（正文排版基准）** 与 **`waitforit-theme`（视觉语言与氛围基准）** 为目标。下面逐项拆解这两套系统进入 Obsidian 时，哪些可以**由纯 `theme.css` 原生落地**，哪些**触及纯 CSS 边界并需要替代方案或伴生插件**。

### 3.1 `tufte-css` 特征落地边界拆解

| Tufte 核心特征（附 `repos/tufte-css/tufte.css` 出处） | 纯 `theme.css` 能否实现？ | 冲突根源与 Obsidian 落地路径 |
| :--- | :---: | :--- |
| **暖白纸色 `#fffff8` / 柔黑墨色 `#111`、克制无色下划线链接**（L53-L55, L234-L239） | ✅ **100% 原生支持** | 直接通过 `.theme-light` / `.theme-dark` 映射 `--background-primary`、`--text-normal`、`--link-color: inherit`、`--link-decoration: underline`。 |
| **三级克制标题层级（H1 正体大字，H2/H3 斜体 400 字重，弱化 H4+）与宽行距段落**（L67-L91, L129-L142） | ✅ **100% 原生支持** | 映射 `--h1-size/weight/style` ~ `--h3-*` 及 `--p-spacing`、`--line-height-normal` 即可双端生效。 |
| **非对称版心（左侧 55% 正文列 + 右侧约 35%~40% 宽边注留白区）**（L48-L56, L187-L199） | ✅ **纯 CSS 可实现**（推荐结合 `@container`） | 不能像网页那样粗暴写死 `p { width: 55% }`（会导致窄分屏下文字只剩一窄条）。最佳实践：对笔记面板启用 `container-type: inline-size`，仅当面板宽度 **`@container (min-width: 960px)`** 时将正文列左偏并为右侧预留 `260px~340px` 边注轨道；窄屏或分屏自动回退居中单列。 |
| **章节题词（Epigraph）与首句小型大写字母（`span.newthought`）**（L149-L170, L350-L353） | ⚠️ **需适配 Markdown 载体** | 纯 Markdown 没有 `<div class="epigraph">` 或 `<span class="newthought">`。**纯 CSS 优雅替代**：<br>1. 题词：定义自定义 Callout `> [!epigraph]`（去除图标与边框，斜体右对齐署名）；<br>2. 首句 Small-caps：支持 `<span class="newthought">` HTML 直写，或通过 `cssclasses: [tufte-lead]` 用 `h2 + p::first-line` / 首段加粗映射 `font-variant: small-caps`。 |
| **无编号边注（Margin Notes）与边栏小图**（L251-L263） | ⚠️ **Reading View 完美 / Live Preview 需 Callout 突围** | `tufte-css` 原生依赖 `<label>` + `<input type="checkbox" class="margin-toggle">` + `<span class="marginnote">`（见 `index.html` L82-L86），手写 HTML 极毁写作体验。**纯 CSS 最优载体**：采用 `> [!margin]` 或 `> [!aside\|tufte]`（结合 `ITS` 的负右外边距 `margin-right: calc(-1 * var(--tufte-margin-width))` + `MCL` 的 `.cm-embed-block.cm-callout:has(...)` Live Preview 突围技巧），即可用纯 Markdown 写出双端可用的边栏注记与边栏配图！ |
| **带自动递增编号且就地对齐的标准脚注（Numbered Sidenotes）**（L265-L287） | ❌ **纯 CSS 无法将 `[^1]` 移至旁注**（需伴生插件或行内语法） | **核心硬边界**：Obsidian 的标准 Markdown 脚注 `正文[^1]` 在 Reading View 中会把脚注内容全部集中渲染在文档最底部的 `<section class="footnotes">` 里，CSS **不可能**把文档末尾的 `<li>` 逆向瞬移回几千像素上方的对应段落旁边！<br>- **纯主题方案**：用行内 `<span class="sidenote">内容</span>`（CSS `counter-increment: sidenote-counter` 自动编号并 `float: right` 推入右边栏，但写起来是 HTML）。<br>- **伴生轻量插件方案（终极体验）**：写一个百行左右的配套小插件（或兼容社区 Sidenotes 插件），在 Reading View 后处理器（`MarkdownPostProcessor`）与 CM6 `ViewPlugin` 中读取标准 `[^1]` 并在引用行旁注入 `.tufte-sidenote` 节点，由主题 CSS 负责全部排版与 `<760px` 点击展开。 |

### 3.2 `waitforit-theme` 特征落地边界拆解

| waitforit 核心特征（附 `repos/waitforit-theme/` 出处） | 纯 `theme.css` 能否实现？ | 冲突根源与 Obsidian 落地路径 |
| :--- | :---: | :--- |
| **13 令牌纸墨色板（`#faf9f6` 暖纸、`#353431` 墨色、`#2e2d2b` 夜纸、发丝线 `hairline`、无第三强调色）**（`DESIGN.md` L176-L199，`tokens.css` L24-L40） | ✅ **100% 原生支持** | 完美契合 Obsidian `.theme-light` / `.theme-dark`；且可将 Obsidian 的 `--color-accent` 收束为墨色系（参考 `Baseline` 未开启 `accented-interface` 时将 `--interactive-accent` 设为 `--color-base-100`，见 `repos/obsidian-baseline/src/app/root.scss` L285-L290）。 |
| **双字体声音法则（The Two Faces Rule：`Newsreader` 人类阅读衬线 + `Commit Mono` 机器界面/元数据/代码等宽）**（`DESIGN.md` L203-L222） | ✅ **100% 原生契合** | Obsidian 天然拆分了 `--font-text-theme`（正文 -> `Newsreader` + 中文思源宋体/宋体回退）与 `--font-interface-theme` / `--font-monospace-theme`（UI 菜单、Properties 属性栏、状态栏、代码 -> `Commit Mono` + 等宽中文回退）！拉丁子集 `.woff2` 可转 Base64 内嵌进 `theme.css`（注意体积控制在几百 KB 内），中文字体走本地系统字体栈回退（与 `waitforit-theme/README.md` L164 策略完全一致！）。 |
| **零海拔、直角几何（仅浮动菜单 `4px`、`<kbd>` 按键 `5px` 圆角，代码块透明仅上下发丝线）**（`DESIGN.md` L237-L260, L289-L291） | ✅ **100% 原生支持** | 全局将 `--radius-s/m/l` 归零，单独赋 `--menu-radius: 4px`、`<kbd>` `border-radius: 5px` 与双层按键环阴影，代码块 `--code-background: transparent` + 上下 `1px solid var(--wf-hairline)`。 |
| **点状下划线（`0.06em` 粗、`0.14em` 偏移，悬停变实线）+ 悬停显现 `15px` 八芒星 + 牧羊杖自定义光标**（`DESIGN.md` L254-L267，`style.css` L32-L43） | ✅ **纯 CSS 可实现** | - 牧羊杖 `cursor-dark.svg` / `cursor-light.svg` 体积极小（`<2KB`），转 `data:image/svg+xml` 内联到 `.theme-light body` 与 `.theme-dark body` 完全符合官方规范！<br>- 链接悬停八芒星：在特定导航项或外部/动作链接 `::after` 上用内联 `star-18.svg` mask + `opacity: 0 -> 1` 过渡即可（注意普通正文密集双链需克制，避免改变行内字宽引发重排跳动）。 |
| **四层表面栈中的“纸光径向遮罩（Radial Veil）+ 120px 静态纸张颗粒（Grain）+ 裸悬浮框架（Bare Chrome）”**（`style.css` L103-L250） | ✅ **85% 纯 CSS 可实现** | 在 Obsidian 中可利用 `body::before`（径向纸光 `--wf-veil` + `@property --wf-veil-rgb` 900ms 切光过渡）与 `body::after`（Base64 内联 `grain-light.png` / `grain-dark.png` `120px` 平铺，`pointer-events: none`），配合透明化的 `.workspace` 与悬停显隐的极简 `Commit Mono` 顶底栏，营造出“悬浮在微光背景上的温润纸页”质感！ |
| **阅读列顶底 4 阶渐进边缘模糊（Progressive Reading-Edge Blur）**（`DESIGN.md` L281，`style.css` L552-L594） | ⚠️ **单层可纯 CSS / 四阶滚动衰减需插件** | 纯 CSS 只能在 `.view-content::before` / `::after` 提供最多 2 个伪元素做固定边缘柔和遮罩（且无法根据“是否滚到顶部/底部”自动把 `--wf-edge-strength` 归零，纯 CSS 强开常驻模糊会在页面最顶端遮挡首行标题）。若想要完整的 4 层 `1px/2px/4px/8px` 随滚动距离动态归零的边缘模糊，需放进伴生插件。 |
| **WebGL2 原创草地与溪流动态景观（`scene.js` 24fps 风场草叶与透视溪流波纹）**（`DESIGN.md` L292-L296） | ❌ **超出纯 CSS 主题边界（必须由伴生插件承载）** | **核心硬边界**：纯 `theme.css` 绝对无法创建 `<canvas>` 或执行 WebGL2 GLSL 着色器。<br>- **双轨架构解法（强烈推荐）**：与 `waitforit-theme` 自身的渐进增强哲学（`features.scene=false` 时纸面、颗粒、排版依然完整成立，见 `waitforit-theme/README.md` L160-L162）一脉相承：<br>  1. **主题本体（`theme.css`）**：内置无 WebGL 时的“静谧天光渐变底 + 径向纸光遮罩 + 静态颗粒层”，100% 满足官方主题商店纯离线无脚本规范，开箱即美。<br>  2. **可选伴生插件（如 `Waitforit Companion`）**：专为追求极致氛围的用户挂载底层 `<canvas class="wf-canvas">` WebGL2 草地溪流（复用 `scene.js`，读取主题暴露的 `--wf-horizon`、`--wf-grass-sway` 等 CSS 变量），顺带一并解决“标准脚注 `[^1]` 转 Tufte 边注”与“阅读边缘动态渐进模糊”三大 JS 专属能力！ |
