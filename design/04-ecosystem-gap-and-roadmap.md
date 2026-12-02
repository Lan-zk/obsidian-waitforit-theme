# Waitforit 双仓能力差距分析与可追溯任务规划

> **文档定位**：面向 `obsidian-waitforit-theme`（主题）与 `obsidian-waitforit-companion`（伴生插件）的统一功能与设计路线图、现状差距基线及可追溯任务账本。
> **上游依据**：[`design/01-theme-roadmap-and-decisions.md`](./01-theme-roadmap-and-decisions.md)（Q1–Q16）、[`docs/adr/0001`–`0004`](../docs/adr/0001-companion-plugin-split.md)、[`docs/05-pagination-engine-reference.md`](../docs/05-pagination-engine-reference.md)。
> **追溯约定**：所有任务采用稳定编号（`ATM-*` / `MAR-*` / `BKR-*` / `ECO-*` / `ENG-*`），后续提交与变更记录可直接引用编号（如 `feat(reader): text anchor restore [BKR-01]`），并在此文档同步更新状态与关联 Commit。

---

## 一、双仓现状总览与硬性预算基线（2026-12-02）

| 仓库 | 当前基线 | 核心已交付能力 | 架构红线与当前余量 |
| :--- | :--- | :--- | :--- |
| **`obsidian-waitforit-theme`** | `1.1.0` + Milestone 1–3 完成 & 全审精修 | 纸墨令牌、居中 `41rem` 版心与宽屏外挂边注道（含独立图注右浮与 `.wf-caption-inline` 退让）、`ET Book` + 书宋/文楷三声部、无框题词/Callout/Booktabs/台账、原生六色矿物墨高亮、Bare Chrome / Focus Mode / E-Ink 快捷键、`wf-print-single` 单列与 A4 双栏打印、`publish.css`、Style Settings（34 项，4 预设）、翻书皮肤层（含底栏检索/阴影/亮暗匹配）、`.cards` 卡片网格（Q15 宽幅与未聚焦 LP 支持）、5 类社区插件适配、双仓契约与 `240 KB` 水位门禁 | `theme.css`: `229.18 / 240 KB` 安全水位（余 `10.82 KB`，硬上限 `250 KB`）<br>`:has()`: `6 / 8`（余 `2`）<br>Style Settings: `34 / 35`（余 `1`）<br>Contract: `23 / 23` |
| **`obsidian-waitforit-companion`** | `0.1.1` + Milestone 1–3 完成 & 全审精修 | WebGL2 活态草地与溪流 `Meadow`（静态 FBO 零冗余重绘）、专注模式与长文滚动顶底渐隐（嵌入隔离 + `ResizeObserver` + 独立弹窗支持）、CSS 多栏横向翻书引擎（固定栏高 + `BookReaderView` 跨章节过渡动效 + 全局进度 %、规范化检索与跨标签高亮、`Mod+F` 重开定位恢复、TOC 干净标题与同屏首标判定、脚注浮层点击开关与同页链接关闭、边界回弹/代码块横滑/捏合无抖动缩放、全库文件重命名/删改同步）、阅读视图 `[^1]` 自动转 Tufte 编号边注（`data-sidenote-num` 防重排 + Callout 安全回落）+ LP 同行多脚注纵栈与点击定义跳转 | 100% 通过 `npm run lint`（含 `6` 项自检），`24` 项单元测试与 Chromium `test:webgl` 全绿 |

---

## 二、按功能与设计方向的差距分析（现状 vs 目标）

### 方向 A · 纸墨空间与视觉氛围（Atmosphere & Surface Grammar）

- **现状**：主题静态纸墨层、伴生底层动态草地 `Meadow`、翻书阅读器专属皮肤层 `_waitforit-companion.scss`（`ATM-02`）、长文纵向滚动顶底 `--wf-veil-rgb` 纸光渐隐（`ATM-01`）及解耦的 `slide`/`dissolve` 翻页表现层与双页书脊层次（`ATM-03`）均已闭环。
- **剩余差距**：无（Milestone 1–3 规划项已全部达成）。

### 方向 B · Tufte 学术排版与边注体系（Typography & Marginalia）

- **现状**：主题侧 `> [!margin]` 眉批与宽屏默认图注右浮（`MAR-04`）四端均已打通；伴生插件已完成阅读视图 `[^1]` 自动转 Tufte 编号边注（`MAR-01`）、翻书模式页内脚注浮层（`MAR-02`）与 Live Preview 非激活行脚注轻量投影 `createLpFootnoteExtension`（`MAR-03`）。
- **剩余差距**：无（Milestone 1–3 规划项已全部达成）。

### 方向 C · 横向翻书阅读引擎（Paginated Book Reader Engine）

- **现状**：已闭环主力与进阶阅读能力：文本锚点保位与回跳源码行（`BKR-01`）、极简 TOC 目录抽屉（`BKR-02`）、后台预渲染与自适应分块（`BKR-03`）、双链内跳历史栈与热更新（`BKR-04`）、`Mod+F` 跨章搜索与按文件持久化续读（`BKR-05`），以及触屏双指捏合调字号与横向拖拽跟手回弹（`BKR-06`）。
- **剩余差距**：无（Milestone 1–3 规划项已全部达成）。

### 方向 D · 内容块、工作区与生态集成（Blocks & Ecosystem）

- **现状**：主流写作块与核心视图已完整；伴生插件设置页已收口（`ECO-03`）；主题侧已交付 `cssclasses: [cards]` 通用响应式平面卡片墙（`ECO-01`）与 Style Settings / Tasks / Omnisearch / Kanban / Excalidraw 轻量化纸墨适配（`ECO-02`）。
- **剩余差距**：无（Milestone 1–3 规划项已全部达成）。

### 方向 E · 工程护栏与双仓契约（Architecture & Guardrails）

- **现状**：双仓静态审核门禁（`ENG-01`）、`docs/06-companion-theme-contract.md` 契约清单及双仓自动化契约与 `240 KB` 安全水位校验（`ENG-02`）已全部落地，并同步覆盖 Milestone 3 新增交互、DOM 钩子与离线自动化测试。
- **剩余差距**：无（基线护栏与自动化测试全部闭环）。

---

## 三、可追溯任务跟踪总表

> 状态图例：`[ ]` 待开始 · `[~]` 进行中 · `[x]` 已完成 · `[-]` 已取消/暂缓

### A. 纸墨空间与视觉氛围（`ATM`）

| 任务编号 | 状态 | 所属仓库 | 优先级 | 任务与设计目标 | 关联依据 | 完成定义（DoD） | 追溯记录 |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| **ATM-01** | `[x]` | `companion` | P2 | **滚动顶底渐隐模糊（Scroll Edge Fade）**：为长文纵向滚动的 Markdown 面板增加可开关的柔和纸光顶底渐隐过渡 | `design/01` Q12 | 顶部/底部渐变复用 `--wf-veil-rgb`，在 E-Ink 与 `wf-no-veil` 下自动关闭，不影响滚动与点击穿透 | 2026-12-01 完成（`src/reader/scroll-fade.ts` + `styles.css` `.wf-scroll-fade`/`.wf-fade-*` + 设置/命令，含 `test-webgl.mjs` E-Ink 退避断言） |
| **ATM-02** | `[x]` | `theme` | P1 | **翻书阅读器主题专属皮肤层**：新增 `src/50-plugins/_waitforit-companion.scss`，校准翻书栏内题词、三线表、代码块、TOC 浮层，并抑制全宽块 `100cqw` 在多栏内越界 | `docs/05` §4.1、§4.5 | `theme.css` 增量 `<= 2.5 KB`，`> [!epigraph]` / 宽表 / `#full` 图片在翻书单双页内严格贴合栏宽且风格与阅读视图一致 | 2026-12-01 完成（`+2.02 KB`，`src/50-plugins/_waitforit-companion.scss`，含 `test-styles.mjs` 断言） |
| **ATM-03** | `[x]` | `companion` | P2 | **翻书表现层解耦与质感微调**：在分页引擎之外提供可选的轻量翻页风格（静默平移 / 纸页叠化）与双页中缝微弱书脊层次 | `docs/05` §4.7 | 表现层与 `measure()` 完全解耦，`prefers-reduced-motion` 与 `e-ink` 下自动归零为瞬时切换 | 2026-12-01 完成（`bookPageStyle: "slide" | "dissolve"` WAAPI 叠化 + `.wf-reader-stage.wf-two::before` 书脊渐变与减动/E-Ink 瞬切） |

### B. Tufte 学术排版与边注体系（`MAR`）

| 任务编号 | 状态 | 所属仓库 | 优先级 | 任务与设计目标 | 关联依据 | 完成定义（DoD） | 追溯记录 |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| **MAR-01** | `[x]` | `companion` | P0 | **标准脚注 `[^1]` 自动转 Tufte 编号边注（Sidenotes）**：通过 `MarkdownPostProcessor` 将阅读视图内的 `[^1]` 引用与文末定义组装为主题 `.sidenote` / `.wf-margin-check` 结构，并接通设置页 `enableSidenotes` 与 `hideBottomFootnotesWhenFloated` | `ADR-0001`、`design/01` Q9 | 宽屏（`>= 68.01rem`）自动编号浮入右侧边注道、窄屏点击上标展开行内抽屉；开启隐藏开关后已浮出脚注自动从文末收起；嵌套 Embed/Popover 内不外溢 | 2026-12-01 完成（`src/reader/sidenotes.ts` + `footnotes.ts`，含 `sidenotes.test.mjs` 与 Chromium 显隐测试） |
| **MAR-02** | `[x]` | `companion` | P1 | **翻书模式页内脚注浮层（Footnote Popover）**：在 `BookReaderView` 中点击 `[^1]` 上标时不跳页，改为在锚点附近弹出无阴影 `1px` 发丝框纸墨注释卡片 | `docs/05` §4.5 | 支持点击外部或 `Escape` 关闭，支持多行/含链接脚注，不触发翻页误触 | 2026-12-01 完成（`src/reader/footnotes.ts` + `overlays.ts`，含 `test/footnotes.test.mjs`） |
| **MAR-03** | `[x]` | `companion` | P2 | **Live Preview 脚注边注轻量投影**：探索 CM6 编辑器中非激活行 `[^1]` 的无打扰右侧提示或悬浮预览，避免打断编辑流 | `design/01` Q9 | 不破坏 CM6 光标定位与撤销栈，编辑当前行时自动退让 | 2026-12-01 完成（`src/reader/lp-footnotes.ts` CM6 `ViewPlugin` + `footnotes.ts` 纯扫描/摘录 + `lp-footnotes.test.mjs` 与 `test-webgl.mjs` 布局断言） |
| **MAR-04** | `[x]` | `theme` | P2 | **宽屏默认图注右浮（Right-Floated Captions）**：宽屏下让默认正文宽度的图片/图表图注（`figcaption` / `img + em`）优雅浮入右侧边注道，全宽图则保留在正下方 | `design/01` Q15 | 仅在 `@container wf-leaf (min-width: 68.01rem)` 且非全宽图时生效，不新增 `:has()` 预算超标 | 2026-12-01 完成（`src/40-blocks/_fullwidth-media.scss`，`:has()` 保持 `6/8`，含 `probe-margin.html` + `test-styles.mjs` 断言） |

### C. 横向翻书阅读引擎（`BKR`）

| 任务编号 | 状态 | 所属仓库 | 优先级 | 任务与设计目标 | 关联依据 | 完成定义（DoD） | 追溯记录 |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| **BKR-01** | `[x]` | `companion` | P0 | **文本锚点索引与无损保位（Text Anchor Restore）**：建立规范化文本索引与 `{ quote, prefix, hint }` 锚点；支持重排保位及 `leaveReader()` 退出时精准滚动到 Markdown 对应行 | `docs/05` §2.3、§4.4 | 调整字号、窗口尺寸、单双页切换及图片晚加载后仍落回原句所在页；按 `Escape` 返回编辑视图时自动滚至当前页首附近行 | 2026-12-01 完成（`src/reader/anchors.ts` + `view.ts`，含 `anchors.test.mjs` 与 Chromium 重排测试） |
| **BKR-02** | `[x]` | `companion` | P0 | **极简目录抽屉（TOC Overlay）**：基于 `split.toc` 与 `headingPages`，点击底栏章节名或快捷键呼出目录浮层，展示层级缩进与当前高亮项并支持跨章直达 | `docs/05` §2.1、§4.2 | 支持点击与键盘上下/回车/Escape 导航；跨章跳转自动渲染目标块并定位到对应标题页 | 2026-12-01 完成（`src/reader/overlays.ts` `TocOverlay` + `view.ts` + `t` 快捷键/命令） |
| **BKR-03** | `[x]` | `companion` | P1 | **后台章节预渲染与自适应分块（Prefetch & Adaptive Packing）**：阅读当前块过半且空闲时离屏预渲染下一块；记录 `scrollWidth` 耗时并动态缩放 `CHAPTER_TARGETS`（移动端默认减半） | `docs/05` §2.2 | 跨章翻页零明显白屏停顿，离屏 `Component` 卸载清理无内存泄漏；慢设备/移动端自动使用更小块预算 | 2026-12-01 完成（`adaptiveChapterTargets`、`chapterCache` 与 `schedulePrefetch`） |
| **BKR-04** | `[x]` | `companion` | P1 | **翻书连续阅读（双链内跳 & 笔记热更新）**：点击 `[[内部双链]]` 在当前翻书视图连续翻开目标笔记并维护浏览历史栈；监听 `vault.on("modify")` 防抖重绘并借 `BKR-01` 锚点保位 | 翻书日常闭环 | 支持 `Mod+Click` 新标签打开、浏览器式后退/前进；外部编辑保存后不丢当前阅读位置 | 2026-12-01 完成（`historyBack/Forward`、`handleInternalLinkClick`、`scheduleLiveReload`） |
| **BKR-05** | `[x]` | `companion` | P2 | **页内搜索高亮与跨会话阅读进度**：支持 `Cmd+F` 页内搜索匹配并自动翻页定位；按笔记路径持久化最近阅读的章节与文本锚点 | `docs/05` §2.1、§2.3 | 搜索命中复用主题 `--wf-search-match-*`；关闭重开同一本书自动续读上次位置 | 2026-12-01 完成（`src/reader/search.ts` + `SearchOverlay` + `readingPositions` 上限 200 条持久化，含 `search.test.mjs` 与 `test-webgl.mjs` DOM 高亮校验） |
| **BKR-06** | `[x]` | `companion` | P2 | **移动端手势深化（捏合字号 & 拖拽跟手）**：支持触屏双指捏合调节 `bookFontScale`，以及横向滑动过程中的实时跟手位移与边界阻尼 | `docs/05` §4.6 | 多指手势与单指滑动互斥不跳页，松手按位移阈值或速度（momentum）自然吸附 | 2026-12-01 完成（`src/reader/view.ts` 双指捏合字体缩放 + `.is-dragging` 实时位移、0.28 边界阻尼与速度吸附） |

### D. 内容块、工作区与生态集成（`ECO`）

| 任务编号 | 状态 | 所属仓库 | 优先级 | 任务与设计目标 | 关联依据 | 完成定义（DoD） | 追溯记录 |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| **ECO-01** | `[x]` | `theme` | P2 | **通用平面卡片 `cssclasses: [cards]`**：将普通 Markdown 表格在声明 `cards` 类时渲染为 Waitforit 无外框、顶边 `1px` 发丝线响应式卡片网格 | `design/01` Q15、3.1 | 兼容 Reading View，窄屏单列、宽屏多列自适应，不影响普通 Booktabs 三线表 | 2026-12-01 完成（`src/60-utilities/_cssclasses.scss` `$wf-cards-table` 卡片网格 + 嵌套隔离，含 `test-styles.mjs` 网格/发丝线/不漏线/隔离断言） |
| **ECO-02** | `[x]` | `theme` | P2 | **高频社区插件轻量化纸墨适配**：在 `src/50-plugins/` 下按需适配 Tasks、Omnisearch、Kanban/Excalidraw 与 Style Settings 面板细节 | 生态一致性 | 仅做低侵入 token 与去盒化映射，零 `!important`，总增量受控于 `240 KB` 安全线内 | 2026-12-01 完成（`src/50-plugins/_community-ecosystem.scss` 零 `!important`，`theme.css` `237.92 / 240 KB`，含 `test-styles.mjs` 断言） |
| **ECO-03** | `[x]` | `companion` | P1 | **伴生插件设置体系收口与状态联动**：按“草地氛围 / 翻书阅读 / 自动边注”重组设置页，清理未实现占位字段或在 `MAR-01` 落地后完整暴露；补齐 E-Ink/专注模式下的状态说明 | `src/settings.ts` | 设置项与已实现功能 100% 一一对应，无死配置、无隐藏未接通开关 | 2026-12-01 完成（`src/settings.ts` 三组结构化设置与实时 `syncSidenotes`/`syncBookReader`/`syncMeadow`） |

### E. 工程护栏与双仓契约（`ENG`）

| 任务编号 | 状态 | 所属仓库 | 优先级 | 任务与设计目标 | 关联依据 | 完成定义（DoD） | 追溯记录 |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| **ENG-01** | `[x]` | `companion` | P1 | **社区插件审核静态门禁脚本**：在 `companion` 仓库建立 `npm run lint` 检查（禁止 `.style.*` 静态赋值、禁止裸 `document.createElement`、校验命令/设置 Sentence Case 文案）并接入 CI | `6591358` / `ccbe068` 经验沉淀 | 本地与 GitHub Actions 每次 PR/Push 自动拦截违规写法 | 2026-12-01 完成（`scripts/lint.mjs` + `--self-test` + `.github/workflows/ci.yml`） |
| **ENG-02** | `[x]` | `both` | P1 | **双仓 Token 与类名契约基线化**：固化主题与插件共享变量/类名接口（`--wf-paper`、`--wf-ink`、`--wf-veil-rgb`、`--wf-ease`、`--wf-hl-*`、`.wf-reader-*`、`.sidenote`），并在预算脚本中持续守住 `theme.css <= 240 KB` 安全水位 | `ADR-0001` | 任一仓库改动共享 token 或类名时有明确契约对照，避免样式漂移或孤立样式 | 2026-12-01 完成（`docs/06-companion-theme-contract.md` + `check-budget.mjs` 14 项契约与 `240 KB` 水位 + `lint.mjs` CSS 契约校验） |

---

## 四、建议版本编排（按依赖顺序）

| 里程碑 | 覆盖任务编号 | 阶段定位与交付价值 |
| :--- | :--- | :--- |
| **Milestone 1 · 翻书核心体验闭环**<br>（Companion `0.2.0` + Theme `1.2.0`） | `BKR-01`, `BKR-02`, `BKR-03`, `BKR-04`, `ATM-02`, `MAR-02`, `ENG-01` | 让翻书阅读器达到主力长文阅读水准（不丢位、有目录、可跨链连续读、换章零白屏、页内浮层看脚注、主题皮肤无缝融合） |
| **Milestone 2 · Tufte 自动编号边注**<br>（Companion `0.3.0` + Theme `1.2.x`） | `MAR-01`, `ECO-03`, `MAR-04`, `ENG-02` | 补齐 `ADR-0001` 与 `Q9` 的最后一块核心设计承诺，形成“纸墨主题 + 活态草地 + 翻书阅读 + 自动编号边注”完整四位一体体验 |
| **Milestone 3 · 体验精修与生态扩展**<br>（Companion `0.4.0` + Theme `1.3.0`） | `BKR-05`, `BKR-06`, `ATM-01`, `ATM-03`, `MAR-03`, `ECO-01`, `ECO-02` | 补齐页内搜索/书签、移动端捏合与跟手手势、滚动顶底渐隐、通用 `cards` 卡片墙及高频社区插件纸墨适配 |

---

## 五、变更与追溯日志

| 日期 | 变更摘要 | 涉及任务编号 |
| :--- | :--- | :--- |
| 2026-12-01 | 建立双仓统一差距基线与可追溯任务总表（涵盖 5 大设计方向、17 项核心任务与 3 个版本里程碑） | 初始化基线 |
| 2026-12-01 | 完成 Milestone 1 全部 7 项任务：插件静态审核门禁、翻书文本锚点与源码回跳、TOC 抽屉、页内脚注浮层、后台预渲染与自适应分块、双链连续阅读与热更新、主题翻书皮肤层 | `ENG-01`, `BKR-01`–`04`, `MAR-02`, `ATM-02` |
| 2026-12-01 | 完成 Milestone 2 全部 4 项任务：阅读视图 `[^1]` 自动转 Tufte 编号边注（含长文异步回退与隐藏开关）、三组设置收口、宽屏默认图注右浮、双仓 Token/类名契约与 `240 KB` 安全水位门禁 | `MAR-01`, `ECO-03`, `MAR-04`, `ENG-02` |
| 2026-12-01 | 完成 Milestone 3 全部 7 项任务：跨章搜索高亮与续读、触屏双指捏合与拖拽跟手、`wf-scroll-fade` 滚动渐隐、`slide`/`dissolve` 翻页质感与书脊渐变、CM6 非激活行脚注轻量投影、主题 `.cards` 平面卡片网格及 5 类高频社区插件纸墨适配，并同步更新契约与全套自动化校验 | `BKR-05`, `BKR-06`, `ATM-01`, `ATM-03`, `MAR-03`, `ECO-01`, `ECO-02` |
| 2026-12-01 | 完成 `cua-driver`（Obsidian 1.15.1 `test-vault`）实机 GUI 验收与修复：`SidenoteManager` 改用同次渲染哈希绑定与 off-DOM 片段兼容（修复 `MAR-01` 多分块失效），阅读器新增 `--wf-page-height` 约束长图缩放、调整 `.wf-reader-search` 至底栏上方并优化 `.wf-lp-fn-aside` 宽栏换行 | `MAR-01`, `MAR-03`, `BKR-05`, `ATM-02` |
| 2026-12-02 | 完成全量设计/工程审核三批次修复与 UI/UX 精修：构建期注释剥离与零 `@charset` 减重至 `229.18 KB`；移除插件组件 `:where()` 优先级坍塌并保留主题契约、`wf-print-single` 单列保留边注、`.cards` `Q15` 宽幅与未聚焦 LP 支持、`MAR-04` 独立图注约束与 `wf-caption-inline` 开关、Style Settings 新增卡宽/图注两项与默认预设同步；修复 `settings.ts` 存储覆写、全局文件事件同步、跨标签安全高亮与 `anchors/search` 一致化、LP 同行多脚注 `--wf-lp-fn-top` 纵栈与点击跳转定义、Embed 隔离 `ScrollFade` + `ResizeObserver` + 独立窗体支持、`data-sidenote-num` 防重排及 TOC/脚注/手势与跨章动效增强 | `ATM-01`–`03`, `MAR-01`–`04`, `BKR-01`–`06`, `ECO-01`–`03`, `ENG-01`–`02` |
