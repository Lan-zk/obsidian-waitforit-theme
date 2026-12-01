# 翻页阅读引擎借鉴研究（MD Reader + Pagewise）

> **定位说明**：伴生插件"翻书阅读模式"的引擎选型与实现借鉴研究。两个参考项目均为 MIT 协议 Obsidian 插件，已浅克隆至 `repos/obsidian-md-reader` 与 `repos/obsidian-pagewise`（本地忽略，不入库）。已确认方向：**伴生插件内自研分页引擎**，视觉直接消费主题 `--wf-*` token，与 Waitforit 不割裂。本文所有行号基于 2026-12 克隆时的 HEAD。

---

## 1. 两引擎总览

| 维度 | MD Reader（横向翻书） | Pagewise（纵向纸张堆叠） |
| :--- | :--- | :--- |
| **内容管线** | 自有 `ItemView`，用 `MarkdownRenderer.render` 自渲染分块后的 Markdown | 原地作用于真实阅读视图，**完全不碰** Obsidian 渲染产物 |
| **分页机制** | CSS 多栏：`column-width = 页宽`，栏即页，`scrollWidth / pageStride = 总页数` | 量测自然流：读子元素 rect → 纯数学排页 → 在块间插入 spacer div |
| **翻页方式** | `transform: translateX(-page × stride)`，横向；单页/双页跨页 | 纵向滚动，页间隙由 spacer 绘制成"纸间地面"+页码 |
| **大文件** | 按标题切块 + 自适应块大小 + 后台预渲染下一块 | 依赖阅读视图自身懒渲染，用占位符技巧对齐量测原点 |
| **异步内容** | `MarkdownRenderer.render` 天然跑 post-processor（Dataview 等可用）；图片 `img.complete` 轮询重排 | ResizeObserver 监听每块高度变化，晚绘制的块自动触发重排 |
| **移动端** | 完整支持（滑动/点边/捏合缩放，刘海屏安全区） | 仅桌面 |
| **对我们的可借鉴度** | ★★★ 横向翻书形态的直接蓝本 | ★★★ "内容稳定性优先"的量测与重排纪律 |

**核心结论**：两个项目共同揭示了一条硬规律——

- **横向翻页 ⇒ 必须自有渲染管线**。Obsidian 阅读视图的懒渲染/虚拟化按纵向可视区工作，把 `.markdown-preview-sizer` 原地改成固定高度横向多栏，未渲染的远端内容永远不会进"可视区"，分页必坏。MD Reader 为此自建视图 + 分块渲染，Pagewise 为此留在纵向。**没有第三条路**（除非等 Obsidian 官方改懒渲染策略）。
- 因此 Waitforit 翻书模式的正确形态：**伴生插件注册自有阅读视图（命令一键切换，体验上等同"阅读视图切模式"），引擎走 MD Reader 路线，样式全部吃主题 token**。

---

## 2. MD Reader 深挖（`main.js`，纯 JS 无构建，4924 行）

### 2.1 分页核心：CSS 多栏 + transform 翻页

`measure()`（`main.js:1778-1875`）一次完成量测与分页：

- 页宽 = `(可用宽 - gap×(n-1)) / n`；`pageMode=auto` 时桌面 `≥820px` 起双栏，双栏页宽 `<260px` 自动退单栏（`main.js:1796-1803`）。
- 同时设 `content.style.width = stageW` 与 `columnWidth = pageW`（**必须同设**，否则栏宽计算漂移，`main.js:1809-1810`）。
- 读 `scrollWidth` 强制栏布局并数页：`totalPages = round((scrollWidth + gap) / pageStride)`（`main.js:1817-1820`）。这是全引擎最贵的一步，顺带计时喂给自适应块大小。
- 翻页 = `translateX(-page × pageStride)`（`applyTransform`，`main.js:1877-1881`）；重排/换章时先 `transition: none` 跳转再恢复动画（`main.js:1863-1868`）。
- 任意 rect → 页码：`floor((rect.left - content.left) / pageStride + 0.001)`（`pageOfRect`，`main.js:2527-2532`），标题页索引、锚点、搜索命中全走它。

### 2.2 大文件：分块渲染 + 自适应块大小 + 预取

- 切块策略（`splitChapters`，`main.js:851-890`）：先按**任意级别标题**切成 section（标题扫描 `scanHeadings` `main.js:785-826` 同时处理 ATX/Setext，且正确跳过围栏代码块内的假标题），再把相邻 section **打包**成 ≤ PACK_TARGET 的渲染块；无标题长文退化为按段落边界 `chunkBySize`。
- 尺寸常量（`main.js:767-769`）：桌面 120k 起切 / 60k 打包 / 45k 分片；移动端减半。实测依据：Chromium 栏布局对文本量**严格线性**，~0.28ms/千字符。
- **自适应**：`blockTargets()`（`main.js:4599`）按每台机器实测的布局速率收紧 PACK 目标——慢机器自动用小块，用户无感知。
- **预取下一块**（`prefetchChapter`，`main.js:1743-1767`）：在**脱离 DOM 的 div** 里提前 `MarkdownRenderer.render` 下一块（只解析不算布局），挂活 `Component` 让 embed 有生命周期；读到当前块过半且主线程空闲才触发。

### 2.3 位置恢复：文本锚点（防重排丢位）

- 渲染 DOM 建规范化文本索引（`readerTextIndex`，`main.js:1102-1140`）：TreeWalker 只走文本节点，跳过 embed/按钮/MathML，段落间插合成空格，维护"规范化字符 → DOM Range"的二分映射。
- 锚点 = `{quote: 页首起 96 字符, prefix: 前 48 字符, hint: 全书占比}`（`captureAnchor`，`main.js:1149-1168`）；匹配时用 prefix 区分重复段落、用 hint 距离打破平局（`anchorMatch`，`main.js:1080-1098`）。
- 找不到锚点 → 回退百分比；**图片未加载完 (`img.complete`) 前不终结恢复流程**，每次加载后重测重定位（`main.js:1826-1858`）。

### 2.4 皮肤钩子（主题适配层直接可用）

结构 `.hr-viewport > .hr-dimmer + .hr-stage > .hr-content`，CSS 全部 `hr-` 前缀（`styles.css:5-176`）：tint 预设（sepia/cream/gray/night）、`.hr-two` 双页书脊 `::after`、`.hr-title` 首页标题。`theme-aware` 的本质就是**不写死颜色、全部引用 `--text-normal` 等主题变量**（`styles.css:79-85`）——Waitforit 只需对这些类做一层 `--wf-*` 皮肤 CSS。

---

## 3. Pagewise 深挖（TypeScript，`src/pagination/` 628 行，职责切分极清晰）

### 3.1 纯数学排页（`layoutEngine.ts`）

- 排页与 DOM 完全解耦：输入 `blocks[{top,height}] + contentHeight + breakHeight`，输出每个块前的 spacer 高度（`planLayout`，`layoutEngine.ts:37-69`）。
- **超高块优雅降级**：比整页还高的块（超大图/长表格）不插断点直接跨页流过，后续块落在它结束的页上，保证 spacer 永不为负。
- 懒渲染对齐（`layoutBlocks`，`layoutEngine.ts:88-102`）：阅读视图用 `.markdown-preview-pusher` 占位符顶替未渲染区，量测原点取首个占位符底部，"已渲染窗口当作一页的开头"。

### 3.2 量测与应用（`paginator.ts`）

- 读 sizer 直接子元素的 `getBoundingClientRect()` → 算断点 → 插 `.pagewise-break` / `.pagewise-tail` spacer，CSS 把 spacer 画成纸间地面和页码（`paginator.ts:28-57`）。
- **幂等记忆**：layoutKey = sizer 宽度 + 页面参数 + 每个子元素的 (WeakMap 自增 id, 高度)；无变化直接跳过（`paginator.ts:80-83`），滚动引发的成批后处理器通知只花一次重排。

### 3.3 异步内容与重排纪律（`blockWatcher.ts` + `controller.ts`）

- ResizeObserver 逐块监听高度 + 监听 sheet 宽度；**0.5px 容差**滤掉亚像素舍入（`blockWatcher.ts:30,76-87`）；首报不算变化（observe 后第一次回报的就是量测值）。
- 每轮重排后重新 `track(本轮量过的块)`，离开的块自动 unobserve（`blockWatcher.ts:56-67`）。
- 控制器全入口汇入一个 **120ms debounce** 的单次布局 pass（`controller.ts:15,51`）；逐 pane 判定 activate/deactivate/relayout 的状态机处理换笔记、关面板、pop-out 窗口（`controller.ts:81-104`）；`pruneClosedViews` 清离岸状态防泄漏（`controller.ts:216-228`）。

### 3.4 页面几何

mm → px 固定 96dpi 换算，`contentHeight = 页高 - 2×边距`（`pageSizes.ts:40-49`）；几何用 CSS 变量挂在 pane 容器上，pop-out 窗口自然生效（`controller.ts:17,187-191`）。

---

## 4. Waitforit 伴生插件的落地路线（综合两家长处）

1. **形态**：自有阅读视图（MD Reader 路线），命令/右键一键切换进出，退出完整还原工作区；主题仓库出皮肤 CSS 消费 `--wf-*`（纸色、发丝线、页码字体用 Commit Mono）。
2. **引擎**：CSS 多栏 + `pageStride` 翻页 + `pageOfRect` 定位照搬（2.1）；分块策略照搬（2.2），块大小常量按 Waitforit 正文（ET Book 较大行高）实测后再定。
3. **稳定性纪律**（用户定义的核心）：layoutKey 幂等记忆 + 逐块 ResizeObserver + 0.5px 容差 + 120ms debounce 单 pass（Pagewise 3.2/3.3）原样移植到多栏引擎的重排路径上。
4. **位置恢复**：文本锚点（quote+prefix+hint+百分比回退）照搬（2.3）。
5. **Waitforit 特有适配点**（进视图前必须验证）：
   - **边注轨道**：Tufte 边注 `float: right` + 负外边距在多栏里会推进栏间隙，翻书模式下需改为栏内行内注/可折叠/页脚注三选一；
   - **全宽块**：`100cqw` 宽表格/宽图基于 `container-type: inline-size`，翻书容器需重定义或禁用突破；
   - `cssclasses` 与 Style Settings 预设在自有视图内的继承关系。
6. **移动端**：触屏滑动/点边翻页、捏合字号、刘海安全区（MD Reader 2.0.1-2.0.3 的修复清单即兔子洞地图）。
7. **后续增强**：双页跨页书脊、翻页动画、3D 翻书（表现层，与引擎解耦，最后做）。
8. **致谢**：上线时在 `CREDITS.md` "Typographic & Architectural Inspiration" 补两个项目的借鉴条目（均 MIT）。
