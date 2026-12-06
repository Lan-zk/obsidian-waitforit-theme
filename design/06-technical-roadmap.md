# Waitforit 下一阶段技术规划（架构拆解、体积治理与扩展接缝）

> **文档定位**：面向 `obsidian-waitforit-theme`（`v1.2+`）与 `obsidian-waitforit-companion`（`v0.4+ → 1.0+`）的底层架构演进、技术债清理、工程门禁与性能质量规划；支撑 [`design/05-product-roadmap.md`](./05-product-roadmap.md) 的「静谧数字书房与纸墨出版工坊」四大支柱，并按 **Route C（顶层打开、分期收口）** 在 Step 1 前置预留关键抽象接缝，避免 Phase B/C 二次重写。
> **关联文档**：[`design/05-product-roadmap.md`](./05-product-roadmap.md)（配套产品规划）、[`design/02-engineering-plan.md`](./02-engineering-plan.md)、[`design/04-ecosystem-gap-and-roadmap.md`](./04-ecosystem-gap-and-roadmap.md)、[`docs/06-companion-theme-contract.md`](../docs/06-companion-theme-contract.md)。
> **追溯约定**：本阶段技术任务采用独立稳定编号——`BUD-*`（主题体积与构建管线）、`ARC-*`（插件核心架构拆解与抽象）、`CSS-*`（插件样式工程化与专属耦合收口）、`CTR-*`（双仓契约与静态门禁）、`TST-*`（自动化测试与多视口回归）、`DAT-*`（数据 Schema 与性能基线）、`EXP-*`（精排出版导出管线）。

---

## 一、双仓技术现状与五大瓶颈诊断（2026-12-03 实测数据）

在启动 [`design/05-product-roadmap.md`](./05-product-roadmap.md) 的产品迭代之前，两仓代码与构建产物的实测体检已亮出 5 个明确的工程红黄灯，且面向“静心写作 + 合编成书 + 精排导出”的扩展接缝尚未建立：

### 1.1 Theme 仓库实测体量与结构瓶颈（`v1.1.6`）

| 指标 / 文件 | 当前实测基线 | 上限 / 历史参考 | 瓶颈诊断 |
| :--- | :--- | :--- | :--- |
| `theme.css` 总大小 | **`237.05 KB`**（`242,741 B`） | 安全水位 `240 KB`（社区上限 `250 KB`） | **仅剩 `2.95 KB` 余量**，连常规 Obsidian 新版本适配都会触及红线 |
| `_fonts-embedded.scss` | **`126.23 KB`**（占比 `53.3%`） | — | 5 个 `.woff2` 原始 `94 KB`，Base64 膨胀约 1.34× |
| `_assets-embedded.scss` | **`18.86 KB`**（占比 `8.0%`） | — | 2 张噪点 PNG 原始 `14 KB`，Base64 编码后近 19 KB |
| `src/style-settings.css` | **`12.15 KB`**（占比 `5.1%`） | `34 / 35` 项 | 配置项余 1 项即封顶 |
| 纯 CSS 规则体 | **`79.81 KB`**（占比 `33.7%`） | — | `scripts/build.mjs` 当前以 `style: "expanded"` 编译输出，未做规则体压缩 |
| `publish.css` | **`57.31 KB`**（`58,685 B`） | `1.0.0` 时期约 `28.6 KB` | 体积翻倍：`src/publish.scss` 引入了含大量 App 移动端与 CM6 规则的 `_print-and-mobile.scss` 与 `_selection-and-search.scss` |

### 1.2 Companion 仓库结构与质量瓶颈（`v0.3.4`）

1. **核心模块“巨石文件”化与单文件假设过死（24 个 TS 文件共 `13,551` LOC）**：
   - `src/reader/view.ts` 已达 **`2,503` 行**：同时承载 `ItemView` 生命周期、键盘/触控拖拽/双指捏合/惯性滚轮手势、CSS 多栏 `measure()` 与分块缓存/预渲染、文本锚点与双链历史栈、浮层与批注联动；
   - `src/reader/annotations.ts` 达 **`1,487` 行**，叠加 `annotation-ui.ts`（`960` 行）和 `reading-annotations.ts`（`714` 行），批注系统合计 **`3,161` 行**；
   - **架构前瞻缺口**：当前 `BookReaderView` 与 `readingPositions` 强绑定单个 `TFile` 路径，且 `src/reader/lp-footnotes.ts` 孤悬于阅读目录内；若不在本次拆解中抽象出 `BookSource`、`bookId` 命名空间与独立的 `src/editor/` 模块层，后续 Phase B 引入写作流与 MOC 合编成书将引发二次大改。
2. **Companion CSS 无模块化与无静态校验**：
   - `styles.css` 为单文件手写 **`2,236` 行 / `56.00 KB`**，缺乏 SCSS 分模块组织与 `stylelint` 门禁。`0.3.0`–`0.3.4` 连续出现 Windows 按钮优先级、`[hidden]` 特异性冲突、Meadow 覆盖用户字体等回归，根因均在此。
3. **双仓契约与静态门禁出现“盲区”**：
   - `docs/06-companion-theme-contract.md`、`check-budget.mjs`（23 项）与 `lint.mjs`（16 项）仍停留在 Milestone 3 基线，**未覆盖 `0.3.x` 新增的 `.wf-anno-*`、`.wf-md-toc-*`、卷页容器、分声部字体钩子**；
   - **已实测确认的门禁漏洞**：`obsidian-waitforit-companion/scripts/lint.mjs`（L92–L113）的 Sentence Case 检查仅扫描 `main.ts`/`settings.ts` 里的硬编码英文字符串，而 UI 文案已全部迁入 `src/i18n.ts` 通过 `t(...)` 调用，导致该门禁实际上已被静默绕过。
4. **测试金字塔不均衡（算法单测强、视图集成与移动端弱）**：
   - 纯算法 Node 单元测试（13 个文件）覆盖扎实，但 `BookReaderView`、`reading-annotations` 与移动端（iOS WKWebView 安全区、抽屉拦截、键盘顶起）缺乏自动化多视口回归；`scripts/test-webgl.mjs` 单文件已膨胀至 `30 KB`。

---

## 二、四大技术演进主线

### 主线 T1：Theme 体积治理与“核心 + Snippets”双层构建管线（`BUD-*`）

1. **`BUD-01` · 构建压缩与 Stylelint 解耦**：
   - 在 `scripts/build.mjs` 中对 SCSS 主体规则改用 `style: "compressed"` 编译，再在尾部原样拼接 `src/style-settings.css`（确保 `/* @settings */` YAML 注释不被压缩破坏），预计零功能损耗回收 **`15–22 KB`**。
   - **关键约束（Pitfall）**：因为 `stylelint` 依赖源码行内的 `/* stylelint-disable-next-line ... */` 注释，压缩后注释与行号会发生变化；因此需将 `stylelint` 调整为在压缩前的展开态中间产物执行校验，再输出压缩版 `theme.css` 与 `publish.css`。
2. **`BUD-02` · 内嵌字体与纹理资产瘦身审计**：
   - 核查 `assets/fonts/` 5 个 `.woff2`（`94 KB` raw → `126.23 KB` Base64）的冗余 OpenType 表与字形覆盖；评估 `assets/textures/` 两张噪点 PNG（`14 KB` raw → `18.86 KB` Base64）的调色板位深/尺寸或轻量 SVG 噪点替代方案。
   - 目标：结合 `BUD-01`，将 `theme.css` 稳定压回 **`<= 215–220 KB`**，为 Phase A/B 预留 `20+ KB` 安全余量。
3. **`BUD-03` · `publish.css` 精简拆分**：
   - 将 `src/60-utilities/_print-and-mobile.scss` 拆分为纯打印/阅读排版规则与 Obsidian App 移动端 chrome 规则；将 `src/30-prose/_selection-and-search.scss` 中的 CM6 规则与阅读态规则解耦，使 `src/publish.scss` 不再携带桌面/移动 App 专属规则，将 `publish.css` 压回 **`<= 32 KB`**。
4. **`BUD-04` · 官方 `snippets/` 编译目标与细粒度预算报表**：
   - 扩展 `scripts/build.mjs` 支持编译 `src/snippets/*.scss` → `snippets/*.css`（同步接入 `stylelint` 零警告校验）。
   - 升级 `scripts/check-budget.mjs`，每次构建输出「内嵌字体 / 内嵌纹理 / Style Settings / 纯 CSS 规则」四段字节明细与占比，第一时间暴露体积异常增长。

---

### 主线 T2：Companion 架构拆解、扩展接缝预留与专属伴生样式工程化（`ARC-*`, `CSS-*`）

1. **`ARC-01` · 拆解 `BookReaderView` 并抽象 `BookSource` 接口（`2,503` LOC → 薄壳 + 子控制器）**：
   - `src/reader/gestures.ts`：触控横向拖拽跟手、边缘防误触（`OS_EDGE_GUARD_PX`）、双指捏合字体缩放、`WheelTurnDetector` 惯性去抖；
   - `src/reader/paginator.ts`：CSS 多栏 `measure()`、`layoutKey` 幂等缓存、`ResizeObserver`（`0.5px` 容差）、章节分块缓存与后台离屏预渲染；
   - `src/reader/navigation.ts`：文本锚点捕获/恢复、阅读进度读写、双链内跳与历史栈、书签跳转与按章步进；
   - **`BookSource` 抽象接缝**：定义统一书籍数据源接口（提供章节列表、按章 Markdown 读取、文件映射与变更订阅）；Phase A 仅实现 `SingleFileBookSource`（零额外功能复杂度），Phase B 通过新增 `VirtualBookSource`（文件夹 / MOC 双链目录）即可零重写复用分页、TOC、跨章搜索与进度体系；
   - `src/reader/view.ts`：收敛至 **`<= 600` 行**的 `ItemView` 装配壳，仅负责生命周期编排、子控制器绑定与资源清理。
2. **`ARC-02` · 拆解批注核心、定义结构化批注 IR 与统一双端 Adapter**：
   - 将 `src/reader/annotations.ts`（`1,487` LOC）拆分为模块化目录 `src/reader/annotations/`：
     - `source-map.ts`（DOM 选区 ↔ Markdown 源码行/字符偏移映射）
     - `mutator.ts`（高亮、下划线、`[^r-N]` 脚注安全改写与删除）
     - `index.ts`（**统一结构化批注 IR + 标准 Markdown 书摘生成器**——Phase A 直接喂给 [`ANN-01`](./05-product-roadmap.md)/[`ANN-02`](./05-product-roadmap.md)，Phase B 聚合 `VirtualBookSource` 整册批注，Phase C 输入精排导出管线）
   - 抽象统一的 `AnnotationHostAdapter` 接口，消除 `BookReaderView` 与 `ReadingAnnotationController` 两端在选区、改写、刷新上的状态重复。
3. **`ARC-03` · 独立 CM6 写作模块层 `src/editor/`（Step 1 定边界，Phase B 落地）**：
   - 将当前孤立在 `src/reader/lp-footnotes.ts` 的编辑器扩展迁入与 `src/reader/` 平级的 **`src/editor/`** 层；
   - 预留 `typewriter-focus.ts`（打字机居中滚动 + 段落柔光聚焦，对应 [`WRT-02`](./05-product-roadmap.md)）与 `marginalia-authoring.ts`（快捷键插入/就地编辑 `[^n]` 与 `> [!margin]`，对应 [`WRT-01`](./05-product-roadmap.md)）；
   - 严格隔离 CM6 事务、IME 组合输入与撤销栈安全，与翻书阅读器零耦合。
4. **`CSS-01` · Companion `styles.css` SCSS 模块化与 `stylelint` 门禁**：
   - 将 `2,236` 行单文件 `styles.css` 拆分为 `src/styles/` 模块（`_tokens-bind.scss`、`_meadow.scss`、`_reader-stage.scss`、`_page-turn.scss`、`_toc-rail.scss`、`_annotations.scss`、`_editor.scss`、`_overlays.scss`、`_mobile.scss`），由 `scripts/build.mjs` 编译输出根目录 `styles.css`（保持插件发布产物结构不变），并接入 `stylelint` 严禁 `!important` 与全局污染。
5. **`CSS-02` · Waitforit 专属伴生令牌收口（单一事实源）**：
   - 坚持 **Waitforit 专属伴生插件**定位，**不再维护冗杂的跨主题通用兼容层**；
   - 精简 `styles.css` 中与主题重复声明的视觉规则，仅保留最小安全默认值防止主题未启用或短暂加载瞬间白屏；
   - 在 Companion 启动/设置页提供明确的 Waitforit 主题激活态检测与配置归属提示，确立字体与外观配置的单一事实源。

---

### 主线 T3：双仓契约 v2、静态门禁补盲与多视口测试金字塔（`CTR-*`, `TST-*`）

1. **`CTR-01` · 双仓契约清单 v2 与跨仓对称校验**：
   - 同步更新 [`docs/06-companion-theme-contract.md`](../docs/06-companion-theme-contract.md)、主题 `scripts/check-budget.mjs` 与插件 `scripts/lint.mjs`，将 `0.3.x` 新增与后续规划的共享接口纳入自动契约：
     - 批注系统：`.wf-anno-*`（工具栏、色板、选区浮条、行内笔记浮层）
     - 墨迹目录轨：`.wf-md-toc-*`（轨道、刻度、波浪态、悬停预览卡片、完整目录卡）
     - 卷页与表现层：`.wf-reader-turn-*`、`--wf-pop-origin`、移动端 `--wf-kb-offset`
     - 分声部字体钩子：`--wf-font-latin-*`、`--wf-font-cjk-*`
     - 写作专注态预留槽位：`.wf-typewriter-mode`、`.wf-para-focus`
2. **`CTR-02` · 修补 Companion `lint.mjs` i18n 审核盲区**：
   - 扩展 `scripts/lint.mjs`，直接解析检查 `src/i18n.ts` 的全部英文 UI 词条，恢复 Sentence Case 自动门禁；
   - 新增中/英字典（`en` / `zh`）key 100% 对称校验与未使用 key 扫描，防止双语文案漂移。
3. **`TST-01` · 拆分并扩充 Chromium 集成与多视口回归测试**：
   - 将当前 `30 KB` 的 `scripts/test-webgl.mjs` 拆分为 4 个独立测试套件：`meadow`、`reader-pagination`、`annotations-flow`、`mobile-layout`；
   - 在 headless Chromium 中固定覆盖 **桌面宽屏（`1440×900`）、窄分屏（`720×800`）、手机端（`375×812`）** 三档视口，固化顶栏点击命中、底栏安全区、抽屉层级、卷页不跳高、Lightbox 缩放等回归断言。

---

### 主线 T4：数据 Schema 版本化、性能基线与出版导出管线（`DAT-*`, `TST-02`, `EXP-*`）

1. **`DAT-01` · `data.json` Schema v2 与统一 `bookId` 命名空间**：
   - 为持久化数据引入显式 `schemaVersion` 与幂等迁移逻辑；
   - 采用统一 **`bookId` 命名空间**（如 `file:<path>`、`moc:<path>`、`folder:<path>`）索引阅读进度、显式书签 `bookmarks` 与阅读速率统计——Phase A 服务单文件书架，Phase B 虚拟合集直接共用同一套存储与孤立路径 GC，免去二次数据迁移；
   - 建立合并防抖写入策略，降低 Obsidian Sync / iCloud 下的 `data.json` 冲突概率。
2. **`TST-02` · 长文与多文件合集性能及内存释放基线**：
   - 建立 `100k` / `500k` 字符中文长文与多文件 `VirtualBookSource` 切换的离线性能基准测试：量化记录首屏分词/渲染耗时、CSS 多栏 `scrollWidth` 量测耗时、切章与视图关闭后 `Component` / `ResizeObserver` / `WeakMap` 释放校验。
3. **`EXP-01` · 精排出版导出管线（Phase C）**：
   - 基于 `BookSource` + 结构化批注 IR + Theme 纸墨令牌与 `publish.css` 精简排版层，构建零外部依赖（无需 LaTeX / Pandoc）的导出引擎：输出自带内联字阶/纸墨 CSS 与目录牌记的**独立单文件静态 HTML 书页**，并支持调用规范化打印通道生成**印刷级 PDF 讲义**。

---

## 三、产品与技术协同排期表（Route C 四步演进）

```mermaid
flowchart LR
  S1["Step 1: 固底盘 & 预留接缝<br/>BUD-01~04 / ARC-01~03<br/>CSS-01~02 / CTR-01~02"] --> S2["Step 2: Phase A 聚焦收尾<br/>DAT-01(bookId) + Companion 0.4<br/>深读与批注闭环 + Theme 1.2"]
  S2 --> S3["Step 3: Phase B 写作 × 合编 × 1.0<br/>src/editor/ + VirtualBookSource<br/>TST-01~02 + 社区双上架"]
  S3 --> S4["Step 4: Phase C 出版输出深化<br/>EXP-01 精排导出 + 边注双链对照<br/>+ Publish 专栏增强"]
```

| 执行阶段 | 前置技术底座 | 解锁的产品交付（对应 `05`） | 核心验收门禁 |
| :--- | :--- | :--- | :--- |
| **Step 1：固底盘 & 预留扩展口** | `BUD-01`–`04`、`ARC-01`–`02`（含 `BookSource` 与批注 IR）、`ARC-03` 目录边界、`CSS-01`–`02`、`CTR-01`–`02` | 零功能回退的清爽底座，为 Phase A 腾出体积并预留 Phase B/C 接缝 | `theme.css <= 220 KB`、`publish.css <= 32 KB`、`view.ts <= 600` 行、`i18n` lint 闭环、全套测试绿灯 |
| **Step 2：Phase A 聚焦收尾** | `DAT-01`（`schemaVersion` + `bookId`） | **Companion `0.4`**：`ANN-01`–`02`、`SHF-01`–`02`、`RDR-01`–`03`<br>**Theme `1.2`**：`THM-01`–`02` | 端到端深读批注闭环走通，桌面/窄屏/手机三档视口自动化回归全绿 |
| **Step 3：Phase B 写作 × 合编 × 1.0 上架** | `ARC-03`（`src/editor/` 落地）、`VirtualBookSource`、`TST-01`–`02` | **Companion `0.5–0.8` + Theme `1.3`**：`WRT-01`–`03`、`BKC-01`、`ANN-03`–`04`、`SHF-03`、`REL-01`–`03` | 静心写作与 MOC 成书可用，长文性能基线达标，双仓通过社区审核正式上架 |
| **Step 4：Phase C 出版输出深化** | `EXP-01`（精排导出管线） | `BKC-02`、`PUB-01`–`02` | 单篇与虚拟合集可零依赖导出精排 HTML/PDF 讲义 |

---

## 四、可追溯技术任务账本（Traceable Technical Backlog）

> 状态图例：`[ ]` 待规划实施 · `[~]` 进行中 · `[x]` 已完成 · `[-]` 暂缓/取消

| 任务编号 | 状态 | 所属仓库 | 优先级 | 涉及核心文件 / 目录 | 支撑产品需求 | 完成定义（DoD） |
| :--- | :---: | :--- | :---: | :--- | :--- | :--- |
| **BUD-01** | `[x]` | `theme` | P0 | `scripts/build.mjs`, `package.json` | `THM-01` | CSS 规则体走 `compressed` 编译，展开态产物先过 `stylelint`，尾部拼接保留 `@settings` YAML |
| **BUD-02** | `[x]` | `theme` | P0 | `assets/fonts/*`, `assets/textures/*`, `scripts/encode-assets.mjs` | `THM-01` | 字体与纹理完成裁剪评估，合并 `BUD-01` 后 `theme.css <= 220 KB` |
| **BUD-03** | `[x]` | `theme` | P1 | `src/publish.scss`, `src/60-utilities/_print-and-mobile.scss`, `src/30-prose/_selection-and-search.scss` | `THM-02`, `PUB-02` | `publish.css` 剔除 App 移动端与 CM6 规则，体积回落至 `<= 32 KB` |
| **BUD-04** | `[x]` | `theme` | P1 | `scripts/build.mjs`, `scripts/check-budget.mjs`, `src/snippets/*` | `THM-02` | 支持 `snippets/*.css` 编译与 `stylelint` 校验；预算脚本输出 4 段字节明细 |
| **ARC-01** | `[x]` | `companion` | P0 | `src/reader/view.ts`, `gestures.ts`, `paginator.ts`, `navigation.ts`, `book-source.ts` | `SHF-01`–`02`, `RDR-01`, `BKC-01` | `view.ts <= 600` 行；抽象 `BookSource` 接口并实现 `SingleFileBookSource`；现有测试零回归 |
| **ARC-02** | `[x]` | `companion` | P0 | `src/reader/annotations/*`, `reading-annotations.ts`, `annotation-ui.ts` | `ANN-01`–`02`, `ANN-04`, `BKC-01` | 双端共享 `AnnotationHostAdapter`；`index.ts` 提供统一批注 IR 与书摘生成并附单测 |
| **ARC-03** | `[x]` | `companion` | P1 | `src/editor/*`（迁入 `lp-footnotes.ts`、预留 `typewriter-focus.ts`、`marginalia-authoring.ts`） | `WRT-01`–`03`, `ANN-04` | 与 `src/reader/` 物理隔离，CM6 事务/IME/撤销栈安全可单测 |
| **CSS-01** | `[x]` | `companion` | P1 | `src/styles/*`, `styles.css`, `scripts/build.mjs`, `stylelint` | `ANN-01`, `RDR-03`, `WRT-02` | `styles.css` 由 SCSS 模块编译生成，零 `!important`，通过 `stylelint` 校验 |
| **CSS-02** | `[x]` | `both` | P1 | `src/styles/_tokens-bind.scss`, `src/settings.ts` | `REL-01`, `RDR-01` | 清理冗余跨主题覆盖，主题激活态检测就位，双仓字体/外观设置职责边界清晰 |
| **CTR-01** | `[x]` | `both` | P0 | `docs/06-companion-theme-contract.md`, `check-budget.mjs`, `lint.mjs` | `REL-01`, `REL-03`, `WRT-02` | 契约清单补齐 `.wf-anno-*` / `.wf-md-toc-*` / 字体钩子与写作专注态槽位，两仓对称校验全绿 |
| **CTR-02** | `[x]` | `companion` | P0 | `scripts/lint.mjs`, `src/i18n.ts` | `REL-03` | `lint.mjs` 覆盖 `i18n.ts` 英文 Sentence Case 检查及 `en`/`zh` key 对称性检查，含自测负例 |
| **TST-01** | `[x]` | `companion` | P1 | `scripts/test-webgl.mjs` → `scripts/tests/*` | `REL-03`, `RDR-03` | 拆分为 4 个独立 Chromium 套件，固定覆盖 `1440×900` / `720×800` / `375×812` 三档视口 |
| **TST-02** | `[x]` | `companion` | P2 | `test/perf/*` 或 `scripts/bench.mjs` | `REL-03`, `BKC-01` | 100k / 500k 字符中文长文与多文件 `VirtualBookSource` 切换的耗时与释放校验可重复执行 |
| **DAT-01** | `[x]` | `companion` | P1 | `src/main.ts`, `src/settings.ts` | `SHF-01`–`03`, `BKC-01` | `data.json` 具备 `schemaVersion`、统一 `bookId` 命名空间、幂等迁移、失效路径 GC 与防抖合写保护 |
| **EXP-01** | `[x]` | `both` | P1 | `src/export/*`（Companion）, `src/publish.scss`（Theme） | `PUB-01` | 基于 `BookSource` + 批注 IR + 纸墨令牌，零外部依赖导出独立单文件 HTML 书页与印刷级 PDF 讲义 |
