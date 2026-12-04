# Waitforit 可执行编码任务计划与进度追溯账本（Hydrogen 委派版）

> **文档定位**：将 [`design/05-product-roadmap.md`](./05-product-roadmap.md)（产品规划）与 [`design/06-technical-roadmap.md`](./06-technical-roadmap.md)（技术规划）拆解为 **25 项原子化、低歧义、可直接委派给 Hydrogen 模型编码执行** 的任务卡与可追溯进度总账。
> **关联基准**：[`design/04-ecosystem-gap-and-roadmap.md`](./04-ecosystem-gap-and-roadmap.md)（Milestone 1–3 已闭环）、[`docs/06-companion-theme-contract.md`](../docs/06-companion-theme-contract.md)（双仓契约）。
> **推进策略**：严格按 **Route C（顶层打开、分期收口）** 分 4 个 Wave 执行；**Companion 坚守 Waitforit 专属伴生插件定位**，不做跨主题泛化。

---

## 一、Hydrogen 执行协议与硬性红线（Worker Execution Protocol）

### 1.1 领用与状态流转规则
1. **依赖门禁**：只能领取「状态为 `[ ]` 且所有 `前置依赖` 均为 `[x]`」的任务；严禁跳步实施未解锁任务。
2. **开工标记**：动代码前，先将本文档总账中该任务的状态由 `[ ]` 改为 `[~]`。
3. **原子提交**：每完成 1 项任务必须独立提交 1 个干净的 Git Commit，格式严格遵守：
   ```text
   <type>(<scope>): <concise summary> [T-XX / <Roadmap-ID>]
   ```
   示例：`build(theme): compress compiled CSS and decouple stylelint [T-01 / BUD-01]`
4. **回写追溯**：提交通过全部校验后，必须立即更新本文档：
   - 将总账状态改为 `[x]`，填入短 Commit SHA（7 位）与完成日期（`YYYY-MM-DD`）；
   - 在文末「五、执行追溯日志」追加一行（记录变更文件、关键测试结果与指标变化）。
5. **熔断升级条件（Stop & Escalate）**：遇到以下任一情况立即停止，将总账状态标为 `[!]` 并在追溯日志写明原因，**禁止擅自绕过校验或扩改无关代码**：
   - 同一项构建/lint/测试连续修复 2 次仍失败；
   - 发现前置假设与真实代码现状不符；
   - 任务需要新增或破坏跨仓共享契约，但未在当前任务卡授权范围内。

### 1.2 双仓工作路径与必跑校验命令
| 仓库 | 本地绝对路径 | 必跑验收命令 |
| :--- | :--- | :--- |
| **`theme`** | `/Users/linzhikai/Dev/Github/obsidian-waitforit-theme` | `npm run check && npm run lint:self-test` |
| **`companion`** | `/Users/linzhikai/Dev/Github/obsidian-waitforit-companion` | `npm test` |

### 1.3 编码硬性红线（违反即不准提交）
- **Theme 仓**：
  - 零 `!important`、零非 `data:` `url()`、零 CSS 命名色（如 `white`/`black`）、严禁覆盖 `--mono-0` / `--mono-100`；
  - 禁止宽泛 `body:has()` / `html:has()` / `:root:has()`，总 `:has() <= 8`；Style Settings `<= 35` 项；
  - `theme.css <= 240 KB`（完成 `T-01` + `T-02` 后守住 **`<= 220 KB`**）；`publish.css` 完成 `T-03` 后守住 **`<= 32 KB`**。
- **Companion 仓**：
  - 禁止 `.style.*` 直接赋值/访问（用 CSS 类或 `setCssProps` 仅传 `--*` 自定义属性或动态值）；
  - 禁止 `document.createElement`、`innerHTML`、`outerHTML`、`insertAdjacentHTML`（统一用 Obsidian `createEl` / `createDiv` / `createSpan` / `setText`）；
  - 禁止 `setDynamicTooltip`；
  - 所有 UI 文案必须接入 `src/i18n.ts`（`en` / `zh` 同步补全），英文文案严格 Sentence Case；
  - 不引入外部重型运行时依赖（保持零运行时第三方库）。

---

## 二、全局任务总账（Master Progress Ledger）

> 状态图例：`[ ]` 待执行 · `[~]` 执行中 · `[x]` 已完成并验证 · `[!]` 阻塞待人工裁决

### Wave 1 · Step 1：固底盘 & 预留扩展口（9 项 · 当前最高优先级）
> **并行提示**：`T-01`（Theme 线）与 `T-05`（Companion 线）无依赖，可直接双线并行启动。

| 任务编号 | 状态 | 对应规划编号 | 所属仓库 | 前置依赖 | 任务标题 | Commit SHA | 完成日期 |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| **T-01** | `[x]` | `BUD-01` | `theme` | 无 | 构建压缩与 `stylelint` 展开态校验解耦 | `99b3541` | 2026-12-04 |
| **T-02** | `[x]` | `BUD-02` | `theme` | `T-01` | 内嵌字体与纹理资产瘦身审计与优化 | `4a6b08c` | 2026-12-04 |
| **T-03** | `[x]` | `BUD-03` | `theme` | `T-01` | `publish.css` 拆分剥离 App 移动端与 CM6 规则 | `37e3491` | 2026-12-04 |
| **T-04** | `[x]` | `BUD-04` | `theme` | `T-01` | 官方 `snippets/` 编译管线与 4 段字节明细报表 | `e283d05` | 2026-12-04 |
| **T-05** | `[x]` | `CTR-02` | `companion` | 无 | 修补 `lint.mjs` `i18n.ts` Sentence Case 盲区与双语对称校验 | `d2f6eea` | 2026-12-04 |
| **T-06** | `[x]` | `ARC-01` | `companion` | `T-05` | 拆解 `BookReaderView` 并抽象 `BookSource` 接口 | `5ca1b8d` | 2026-12-04 |
| **T-07** | `[x]` | `ARC-02` | `companion` | `T-05` | 拆解 `annotations.ts` 为批注 IR 与双端 `AnnotationHostAdapter` | `e2a9fb3` | 2026-12-04 |
| **T-08** | `[x]` | `ARC-03` 边界 + `CSS-01`–`02` | `companion` | `T-05` | 迁出 `src/editor/`、`styles.css` SCSS 模块化与专属令牌收口 | `44c8aa5` | 2026-12-04 |
| **T-09** | `[x]` | `CTR-01` | `both` | `T-04`, `T-08` | 双仓契约 v2 升级与对称校验 | `1e2a7f1` / `ed34fa7` | 2026-12-04 |

### Wave 2 · Step 2 / Phase A：聚焦收尾深读批注闭环 & Theme 1.2（8 项）

| 任务编号 | 状态 | 对应规划编号 | 所属仓库 | 前置依赖 | 任务标题 | Commit SHA | 完成日期 |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| **T-10** | `[x]` | `DAT-01` | `companion` | `T-06` | `data.json` Schema v2 与统一 `bookId` 命名空间 | `535b945` | 2026-12-04 |
| **T-11** | `[x]` | `ANN-01` | `companion` | `T-07`, `T-08` | 批注总览抽屉（Annotations Index） | `72cf033` | 2026-12-04 |
| **T-12** | `[x]` | `ANN-02` | `companion` | `T-07` | 一键导出标准 Markdown 书摘笔记（Export Digest） | `2fc4311` | 2026-12-04 |
| **T-13** | `[x]` | `SHF-01` | `companion` | `T-10` | 书架与一键续读面板（Shelf & Continue Reading） | `edc8b64` | 2026-12-04 |
| **T-14** | `[x]` | `SHF-02` | `companion` | `T-10` | 显式书签、底部进度条拖拽预览与按章步进 | `03dbfa7` | 2026-12-04 |
| **T-15** | `[x]` | `RDR-01` + `RDR-02` | `companion` | `T-12`, `T-13` | 页内 `Aa` 快速外观浮层与书末牌记（Colophon） | `9e68006` | 2026-12-04 |
| **T-16** | `[x]` | `RDR-03` | `companion` | `T-06`, `T-08` | 图片与 Mermaid 纸墨 Lightbox | `8ef64b3` | 2026-12-04 |
| **T-17** | `[x]` | `THM-01` + `THM-02` | `theme` | `T-02`, `T-03`, `T-04` | Theme 1.2 核心排印补齐与首批官方 `snippets/` | `0767396` | 2026-12-04 |

### Wave 3 · Step 3 / Phase B：静心写作 × 合编成书 × 社区 1.0 上架（6 项）

| 任务编号 | 状态 | 对应规划编号 | 所属仓库 | 前置依赖 | 任务标题 | Commit SHA | 完成日期 |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| **T-18** | `[x]` | `WRT-01` + `ANN-04` | `companion` | `T-07`, `T-08` | Live Preview 边注快捷写作流与 `[^r-N]` 批注回看增强 | `c9b62fd` | 2026-12-04 |
| **T-19** | `[x]` | `WRT-02` + `WRT-03` | `companion` | `T-08`, `T-09` | 沉浸执笔模式（打字机滚动 + 段落柔光聚焦）与墨迹写作结构仪 | `d94b4cb` | 2026-12-04 |
| **T-20** | `[x]` | `BKC-01` | `companion` | `T-10`, `T-11`, `T-12` | `VirtualBookSource` 文件夹 / MOC 虚拟合编成书 | `7eb0507` | 2026-12-04 |
| **T-21** | `[x]` | `ANN-03` + `SHF-03` | `companion` | `T-15` | 书末关联提及（Linked Mentions）与动态剩余阅读时间 | `0fe745a` | 2026-12-04 |
| **T-22** | `[x]` | `TST-01` + `TST-02` | `companion` | `T-16`, `T-20` | 拆分 4 套 Chromium 多视口回归与长文性能/释放基线 | `05597a8` | 2026-12-04 |
| **T-23** | `[x]` | `REL-01`–`03` | `both` | `T-17`, `T-21`, `T-22` | 双仓配置收口、中英 Showcase Vault 与社区官方市场双上架验收 | `c15fcd8` / `d332ef3` / `e155cf7` / `b864104` | 2026-12-04 |

### Wave 4 · Step 4 / Phase C：出版输出深化（2 项）

| 任务编号 | 状态 | 对应规划编号 | 所属仓库 | 前置依赖 | 任务标题 | Commit SHA | 完成日期 |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| **T-24** | `[x]` | `BKC-02` | `companion` | `T-18`, `T-20` | 边注道双链对照（Marginalia Reference） | `6ad2faa` | 2026-12-04 |
| **T-25** | `[x]` | `EXP-01` + `PUB-01`–`02` | `both` | `T-03`, `T-20` | 单篇/虚拟合集精排导出管线与 Publish 专栏交互增强 | `6ad2faa` / `8b9c94c` | 2026-12-04 |

---

## 三、原子任务执行卡（Task Playbooks）

### Wave 1 · 固底盘 & 预留扩展口

#### `T-01` · 构建压缩与 `stylelint` 展开态校验解耦（`BUD-01` · `theme`）
- **目标**：将 `theme.css` 与 `publish.css` 的 SCSS 编译输出改为 `compressed` 零损减重 `15–22 KB`，同时保证 `stylelint` 依然准确识别源码行级 `/* stylelint-disable-next-line */` 注释且不破坏尾部 `/* @settings */` YAML。
- **涉及文件**：`scripts/build.mjs`、`package.json`、`.gitignore`（如产出临时展开态校验文件至 `dist/`）。
- **实施要点**：
  1. 在 `scripts/build.mjs` 中编译 `src/theme.scss` 为两份：`expanded` 产物（写入 `dist/theme.expanded.css`，保留 `/* stylelint-*` 注释供 `stylelint` 校验）与 `compressed` 产物（剥离内部注释后拼接头部版权注释 + 尾部原样 `src/style-settings.css`，写入 `theme.css`）。
  2. `src/publish.scss` 同样改用 `style: "compressed"` 编译写入 `publish.css`。
  3. 更新 `package.json` 的 `lint` 脚本，使 `stylelint` 校验 `dist/theme.expanded.css`（而 `scripts/check-budget.mjs` 继续校验最终产物 `theme.css`）。
  4. 确保 `npm run build` 自动生成 `dist/theme.expanded.css`，且 `dist/` 不污染 Git。
- **验收标准 & 必跑命令**：`npm run check && npm run lint:self-test` 全绿；`theme.css` 体积较 `237.05 KB` 显著下降（预期 `<= 222 KB`）；`/* @settings */` YAML 缩进完整无损。

#### `T-02` · 内嵌字体与纹理资产瘦身审计与优化（`BUD-02` · `theme`）
- **前置依赖**：`T-01`
- **目标**：评估并优化 `assets/fonts/`（5 个 `.woff2`，Base64 `126.23 KB`）与 `assets/textures/`（2 张噪点 PNG，Base64 `18.86 KB`），在不降低拉丁/中文混排质量与纸纹质感的前提下进一步回收体积。
- **涉及文件**：`assets/textures/*`、`assets/fonts/*`、`scripts/encode-assets.mjs`、`src/00-tokens/_assets-embedded.scss`、`src/00-tokens/_fonts-embedded.scss`。
- **实施要点**：
  1. 审计 `grain-light.png` / `grain-dark.png` 位深与尺寸（检查是否可无损压为索引色/灰度 PNG 或极简内联 SVG `feTurbulence` 噪点，对比渲染视觉一致性与字节数）。
  2. 检查 5 个 `.woff2` 是否包含 `ET_BOOK_UNICODE_RANGE` 之外的无用字形或冗余 OpenType 表（若本机具备 `fonttools`/`pyftsubset` 则在保留 `osf`/`lf` 与 `ET_BOOK_UNICODE_RANGE` 前提下裁剪；若缺少工具则仅优化纹理并在日志记录字体裁剪建议，不强行破坏字体）。
  3. 重新运行 `npm run encode && npm run build`。
- **验收标准 & 必跑命令**：`npm run check && npm run lint:self-test` 全绿；`theme.css <= 220 KB`；`test-styles.mjs` 全部字体/纸纹/对比度断言通过。

#### `T-03` · `publish.css` 拆分剥离 App 移动端与 CM6 规则（`BUD-03` · `theme`）
- **前置依赖**：`T-01`
- **目标**：将 `publish.css` 从 `57.31 KB` 压回 `<= 32 KB`，剔除 Obsidian 桌面/移动 App 专属 chrome 与 CodeMirror 6 规则。
- **涉及文件**：`src/publish.scss`、`src/theme.scss`、`src/60-utilities/_print-and-mobile.scss`（拆分为 `_print.scss` 与 `_mobile.scss`）、`src/30-prose/_selection-and-search.scss`（将纯 CM6 规则拆出或隔离至 `_selection-cm6.scss`）。
- **实施要点**：
  1. 将 `_print-and-mobile.scss` 拆为 `_print.scss`（纯 `@media print` 与打印排印规则）和 `_mobile.scss`（`.is-mobile`/`.is-phone`/`.view-header`/`.mobile-navbar` 等 App 专属规则）；`src/theme.scss` 同时引入两者，`src/publish.scss` 仅引入 `_print.scss`。
  2. 将 `_selection-and-search.scss` 中的 `.cm-s-obsidian` / `.cm-highlight-*` / `.cm-formatting-*` 拆入 `_selection-cm6.scss`；`src/publish.scss` 不再引入 CM6 规则。
  3. 核查 `src/theme.scss` 中 `@use` 级联顺序与拆分前完全等价。
- **验收标准 & 必跑命令**：`npm run check && npm run lint:self-test` 全绿；`publish.css <= 32 KB`；`theme.css` 行为零回归。

#### `T-04` · 官方 `snippets/` 编译管线与 4 段字节明细报表（`BUD-04` · `theme`）
- **前置依赖**：`T-01`
- **目标**：让 `scripts/build.mjs` 支持将 `src/snippets/*.scss` 编译为独立 `snippets/*.css` 产物，并升级 `scripts/check-budget.mjs` 输出 4 段字节明细。
- **涉及文件**：`scripts/build.mjs`、`scripts/check-budget.mjs`、`package.json`。
- **实施要点**：
  1. 在 `scripts/build.mjs` 中检测 `src/snippets/` 目录，若存在非 `_` 前缀的 `.scss` 文件，逐个以 `style: "expanded"` 编译到 `snippets/<name>.css`（无外部 URL、零 `!important`），并在 `lint` 中用 `stylelint` 校验 `snippets/*.css`。
  2. 在 `scripts/check-budget.mjs` 中解析输出 4 段体量报告：`fonts (KB)`、`assets (KB)`、`style-settings (KB)`、`css-rules (KB)` 及 `publish.css (KB)`。
  3. 将安全水位断言与 `check-budget.mjs --self-test` 保持全绿。
- **验收标准 & 必跑命令**：`npm run check && npm run lint:self-test` 全绿；控制台明确打印 4 段字节明细。

#### `T-05` · 修补 `lint.mjs` `i18n.ts` Sentence Case 盲区与双语对称校验（`CTR-02` · `companion`）
- **目标**：修复 `scripts/lint.mjs` 仅检查硬编码字面量而漏检 `src/i18n.ts` 的审核漏洞，并补齐 `en`/`zh` 双语 key 对称校验。
- **涉及文件**：`scripts/lint.mjs`、`src/i18n.ts`（修正被新规则检出的任何非 Sentence Case 英文文案）。
- **实施要点**：
  1. 在 `scripts/lint.mjs` 中解析 `src/i18n.ts` 的 `EN_MESSAGES` 与 `ZH_MESSAGES` 对象键值：
     - 校验 `EN_MESSAGES` 与 `ZH_MESSAGES` 的 key 集合 100% 一致（缺 key 或多余 key 均报错）；
     - 对 `EN_MESSAGES` 中面向命令/按钮/设置项的 key（如 `cmd.*`、`action.*`、`settings.*.name`、`settings.group*`）执行 `checkSentenceCase` 检查（按需扩充合理的专有名词白名单如 `CJK`、`Latin`、`ET`、`Book`、`Commit`、`Mono`、`LXGW`、`WenKai`、`Songti`、`PDF` 等）；
     - 扫描 `src/**/*.ts` 检查是否存在未被引用的死 i18n key（可先 warning 或精确白名单动态拼装的 key 如 `anno.color.*`、`font.*`）。
  2. 在 `runSelfTest()` 中补充两条负例：一条 `i18n` Title Case 违规、一条 `en`/`zh` 缺 key 违规。
  3. 同步修复 `src/i18n.ts` 中被检出的任何不规范英文文案。
- **验收标准 & 必跑命令**：`npm test` 全绿；`npm run lint:self-test` 拦截全部新旧负例。

#### `T-06` · 拆解 `BookReaderView` 并抽象 `BookSource` 接口（`ARC-01` · `companion`）
- **前置依赖**：`T-05`
- **目标**：将 `2,503` 行的 `src/reader/view.ts` 拆解为 `<= 600` 行的薄视图壳 + 4 个高内聚子模块，并提前抽象 `BookSource` 接口以无缝支撑 Phase B 虚拟合编成书。
- **涉及文件**：`src/reader/view.ts`；新增 `src/reader/book-source.ts`、`src/reader/gestures.ts`、`src/reader/paginator.ts`、`src/reader/navigation.ts`；新增/更新 `test/` 单元测试。
- **实施要点**：
  1. **`src/reader/book-source.ts`**：定义 `BookSource` 接口（`id: string`、`title: string`、`getChapters()`、`readMarkdown(chapterIdx)`、`resolveFile(chapterIdx): TFile | null`、`onModify(cb)` 等）并实现 `SingleFileBookSource` 包装单个 `TFile`。
  2. **`src/reader/gestures.ts`**：迁出触控拖拽跟手、`OS_EDGE_GUARD_PX` 边缘保护、双指捏合缩放、滚轮 `WheelTurnDetector` 与按键翻页分发。
  3. **`src/reader/paginator.ts`**：迁出 CSS 多栏 `measure()`、`layoutKey` 幂等缓存、`ResizeObserver`（`0.5px` 容差）、章节分块缓存与后台离屏预渲染 `schedulePrefetch`。
  4. **`src/reader/navigation.ts`**：迁出文本锚点捕获/恢复、进度读写、双链内跳与历史栈（`historyBack`/`historyForward`）。
  5. **`src/reader/view.ts`**：保持外部公开方法签名不变（`openFile`、`leaveReader`、`toggleToc`、`openSearch`、`togglePageMode`、`toggleAnnotationToolbar`、`refresh`），代码行数收敛至 `<= 600` 行。
  6. **严禁顺手改功能行为**：本任务是纯结构重构，所有现有功能与快捷键行为必须 100% 保持一致。
- **验收标准 & 必跑命令**：`wc -l src/reader/view.ts <= 600`；`npm test`（含全部单元测试与 `test:webgl`）全绿。

#### `T-07` · 拆解 `annotations.ts` 为批注 IR 与双端 `AnnotationHostAdapter`（`ARC-02` · `companion`）
- **前置依赖**：`T-05`
- **目标**：将 `1,487` 行的 `src/reader/annotations.ts` 拆分为模块化目录，沉淀统一结构化批注 IR，并抽象双端宿主适配器消除 BookReader 与 ReadingView 的重复状态机。
- **涉及文件**：`src/reader/annotations.ts` → 拆为 `src/reader/annotations/types.ts`、`source-map.ts`、`mutator.ts`、`index.ts`（保留 `src/reader/annotations.ts` 作为 barrel re-export 防破坏外部 import）；更新 `src/reader/reading-annotations.ts`、`src/reader/annotation-ui.ts`、`src/reader/view.ts`；补充 `test/annotations.test.mjs`。
- **实施要点**：
  1. `source-map.ts`：迁出 `buildMarkdownSourceMap`、DOM 选区到源码区间定位算法。
  2. `mutator.ts`：迁出高亮、下划线、`[^r-N]` 脚注增删改逻辑。
  3. `index.ts`：新增纯函数 `extractAnnotationsIndex(rawMarkdown: string): AnnotationRecord[]`（提取所有高亮、下划线、`[^r-N]` 笔记及其所属最近章节标题、颜色、行号/偏移）与 `renderAnnotationsDigest(records, meta): string`（生成标准 Markdown 书摘文本），并编写完备单元测试。
  4. 抽象 `AnnotationHostAdapter` 接口（`getFile()`、`getContainerEl()`、`refreshAfterMutation()`、`scrollToLine()` 等），让 `BookReaderView` 与 `ReadingAnnotationController` 共享同一套选区→改写→刷新流。
- **验收标准 & 必跑命令**：`npm test` 全绿；`test/annotations.test.mjs` 新增批注索引提取与书摘生成用例全部通过。

#### `T-08` · 迁出 `src/editor/`、`styles.css` SCSS 模块化与专属令牌收口（`ARC-03` 边界 + `CSS-01`–`02` · `companion`）
- **前置依赖**：`T-05`
- **目标**：建立独立的 `src/editor/` 目录边界；将 `2,236` 行单文件 `styles.css` 拆为 SCSS 模块并接入构建与 `stylelint`；清理冗余跨主题样式并增加 Waitforit 主题激活态检测。
- **涉及文件**：`src/reader/lp-footnotes.ts` → `src/editor/lp-footnotes.ts`、`src/main.ts`、`styles.css` → `src/styles/*.scss`、`scripts/build.mjs`、`package.json`、`stylelint.config.mjs`（新增）、`src/settings.ts`。
- **实施要点**：
  1. 将 `src/reader/lp-footnotes.ts` 迁至 `src/editor/lp-footnotes.ts` 并更新 `src/main.ts` 与 `test/lp-footnotes.test.mjs` 引用。
  2. 引入 `sass` 与 `stylelint`（devDependencies），将根目录 `styles.css` 拆分为 `src/styles/main.scss` 及 `_tokens-bind.scss`、`_meadow.scss`、`_reader-stage.scss`、`_page-turn.scss`、`_toc-rail.scss`、`_annotations.scss`、`_editor.scss`、`_overlays.scss`、`_mobile.scss`；在 `scripts/build.mjs` 中同步编译 `src/styles/main.scss` → `styles.css` 并复制到 `test-vault`。
  3. 接入 `stylelint` 校验 `styles.css`（零 `!important`、零外链 URL、不污染非 `.wf-*` 全局规则）。
  4. 收口 `_tokens-bind.scss`：仅保留最小 `:where(...)` 安全兜底值；在 `src/settings.ts` 顶部增加轻量状态提示（检测当前 Obsidian 激活主题是否为 `Waitforit`，若未启用则温和提示本插件为 Waitforit 专属伴生插件，推荐搭配 Waitforit 主题使用）。
- **验收标准 & 必跑命令**：`npm test` 全绿；新增 `stylelint` 校验零报错零警告；编译后的 `styles.css` 视觉与布局回归零差异。

#### `T-09` · 双仓契约 v2 升级与对称校验（`CTR-01` · `both`）
- **前置依赖**：`T-04`, `T-08`
- **目标**：将 `0.3.x` 新增组件与后续写作专注态槽位全面纳入双仓契约文档与自动化脚本校验。
- **涉及文件**：`obsidian-waitforit-theme/docs/06-companion-theme-contract.md`、`obsidian-waitforit-theme/scripts/check-budget.mjs`、`obsidian-waitforit-companion/scripts/lint.mjs`。
- **实施要点**：
  1. 更新 `docs/06-companion-theme-contract.md`，补充 `.wf-anno-*`、`.wf-md-toc-*`、`.wf-reader-turn-*`、`--wf-font-latin-*`、`--wf-font-cjk-*`、`--wf-kb-offset` 及预留的 `.wf-typewriter-mode` / `.wf-para-focus` 契约说明。
  2. 同步扩充 Theme `REQUIRED_THEME_CONTRACT` 与 Companion `REQUIRED_COMPANION_CSS_CONTRACT`，确保两仓核心共享 token/类名对称受检。
- **验收标准 & 必跑命令**：Theme `npm run check && npm run lint:self-test` 与 Companion `npm test` 同时全绿。

---

### Wave 2 · Phase A：深读批注闭环 & Theme 1.2

#### `T-10` · `data.json` Schema v2 与统一 `bookId` 命名空间（`DAT-01` · `companion`）
- **前置依赖**：`T-06`
- **目标**：重构插件持久化数据结构，支持 `schemaVersion: 2`、无损迁移旧版 `readingPositions`、统一 `bookId`（`file:<path>` / `moc:<path>` / `folder:<path>`）、书签存储、失效路径 GC 与防抖合写。
- **涉及文件**：新增 `src/storage.ts`；更新 `src/main.ts`、`src/reader/navigation.ts`；新增 `test/storage.test.mjs`。
- **实施要点**：
  1. 定义 `PersistedPluginDataV2 { schemaVersion: 2; settings; books: Record<BookId, BookRecord>; }`，其中 `BookRecord` 含 `position`、`bookmarks: BookmarkEntry[]`、`lastReadAt`、`stats`。
  2. 编写纯函数 `migrateStorageData(raw)`，将旧版 `readingPositions[filePath]` 无损迁移为 `books["file:" + filePath]`。
  3. 文件重命名/删除事件自动迁移或清理 `file:<path>` 记录；限制总条目上限（如 300 条 LRU）并合并 1000ms 防抖写盘，减少 Obsidian Sync 冲突。
- **验收标准 & 必跑命令**：`test/storage.test.mjs` 覆盖 v1→v2 迁移、重命名/删除同步、LRU 裁剪；`npm test` 全绿。

#### `T-11` · 批注总览抽屉（`ANN-01` · `companion`）
- **前置依赖**：`T-07`, `T-08`
- **目标**：在 Book Reader 与 Reading View 中提供可一键呼出的批注总览抽屉，按章节展示高亮、下划线与 `[^r-N]` 笔记，支持按 6 色矿物墨筛选、点击跳转与就地编辑/删除。
- **涉及文件**：新增 `src/reader/annotation-drawer.ts`；更新 `src/reader/view.ts`、`src/reader/reading-annotations.ts`、`src/main.ts`、`src/i18n.ts`、`src/styles/_annotations.scss`。
- **实施要点**：
  1. 消费 `T-07` 的 `extractAnnotationsIndex()` 渲染分组列表，顶部提供“全部 / 笔记 / 铅笔灰 / 6 色矿物墨”筛选胶囊。
  2. 点击任意条目：在 Book Reader 中通过文本锚点/页码直达目标页并短暂脉冲高亮；在 Reading View 中滚动至对应行。
  3. 支持就地修改笔记正文或删除批注，直接复用 `mutator.ts` 落盘标准 Markdown；注册命令 `toggle-annotations-drawer`。
- **验收标准 & 必跑命令**：`npm test` 全绿；桌面与窄屏下抽屉可流畅开关、筛选与双向同步。

#### `T-12` · 一键导出标准 Markdown 书摘笔记（`ANN-02` · `companion`）
- **前置依赖**：`T-07`
- **目标**：在批注总览抽屉、翻书菜单与命令面板提供“导出书摘笔记”与“保存选中为摘录”能力，生成带章节标题与 `[[来源#标题]]` 回链的标准 Markdown 笔记。
- **涉及文件**：新增 `src/reader/digest-export.ts`；更新 `src/settings.ts`（新增 `digestFolder` 默认 `Reading Notes`）、`src/reader/annotation-drawer.ts`、`src/main.ts`、`src/i18n.ts`；新增 `test/digest-export.test.mjs`。
- **实施要点**：
  1. 复用 `renderAnnotationsDigest()`，包含 YAML Frontmatter（`source`、`exported_at`、`annotation_count`）、按章节分组的引用块与批注正文。
  2. 安全落盘策略：若目标文件不存在则创建；若已存在且由 Waitforit 生成（带 frontmatter 标记）则弹窗确认覆盖或追加，绝不静默覆写用户无关笔记。
- **验收标准 & 必跑命令**：`test/digest-export.test.mjs` 覆盖空批注、多章节、同名文件冲突保护；`npm test` 全绿。

#### `T-13` · 书架与一键续读面板（`SHF-01` · `companion`）
- **前置依赖**：`T-10`
- **目标**：提供极简纸墨书架视图/浮层与“继续上次阅读”命令，将 `storage.ts` 中持久化的阅读记录可视化。
- **涉及文件**：新增 `src/reader/shelf-modal.ts`；更新 `src/main.ts`、`src/settings.ts`（可选 `readingFolder` 过滤目录）、`src/i18n.ts`、`src/styles/_overlays.scss`。
- **实施要点**：
  1. 展示最近阅读列表（按 `lastReadAt` 倒序）与配置的阅读目录内笔记，显示标题、进度条、`%` 进度与上次阅读时间，支持顶部搜索框即时过滤。
  2. 注册命令 `open-reading-shelf` 与 `continue-last-reading`；点击条目直接在 Book Reader 中续读。
- **验收标准 & 必跑命令**：`npm test` 全绿；书架列表在文件重命名/删除后无死链。

#### `T-14` · 显式书签、底部进度条拖拽预览与按章步进（`SHF-02` · `companion`）
- **前置依赖**：`T-10`
- **目标**：补齐长文翻书的高频定位体验：页内书签增删跳、底部细进度条拖拽实时预览页码/章节、`Shift+←/→` 按目录章节步进。
- **涉及文件**：`src/reader/navigation.ts`、`src/reader/view.ts`、`src/reader/overlays.ts`、`src/i18n.ts`、`src/styles/_reader-stage.scss`。
- **实施要点**：
  1. 书签基于 `TextAnchor` 存储于 `BookRecord.bookmarks`，重排字号或单双页切换后不丢位；TOC 抽屉内新增“书签”标签页或独立列表。
  2. 底部进度条支持指针拖拽预览目标百分比与章节名，松手跳转并压入 `navigation` 历史栈以便 `Alt+←` 一键回退。
  3. `Shift+ArrowLeft` / `Shift+ArrowRight` 按目录章节跳转（从章中回退先回本章首页）。
- **验收标准 & 必跑命令**：`npm test` 全绿；补充 `navigation` 单元测试覆盖书签锚点恢复与按章步进逻辑。

#### `T-15` · 页内 `Aa` 快速外观浮层与书末牌记（`RDR-01` + `RDR-02` · `companion`）
- **前置依赖**：`T-12`, `T-13`
- **目标**：在翻书底栏提供 `Aa` 快捷调参浮层（字号、单/双页、翻页风格、动效），并在翻至末页时呈现克制的书籍牌记（Colophon）。
- **涉及文件**：`src/reader/overlays.ts`、`src/reader/view.ts`、`src/i18n.ts`、`src/styles/_overlays.scss`、`src/styles/_reader-stage.scss`。
- **实施要点**：
  1. `Aa` 浮层：窄屏以底部 sheet 呈现，宽屏锚定底栏上方；调节字号或单双页后必须通过 `navigation` 锚点保位不跳页。
  2. 书末牌记：位于末章内容尾部（不干扰正文分页计算），展示字数/总页数/批注条数，并提供“导出书摘”“返回书架”“退出阅读器”三个发丝线按钮。
- **验收标准 & 必跑命令**：`npm test` 全绿；`e-ink` 与减动模式下样式克制无阴影。

#### `T-16` · 图片与 Mermaid 纸墨 Lightbox（`RDR-03` · `companion`）
- **前置依赖**：`T-06`, `T-08`
- **目标**：解决翻书单栏与长文阅读时大图/复杂 Mermaid 图表看不清的痛点，点击即可纸墨全屏展开缩放。
- **涉及文件**：新增 `src/reader/lightbox.ts`；更新 `src/reader/view.ts`、`src/main.ts`、`src/i18n.ts`、`src/styles/_overlays.scss`。
- **实施要点**：
  1. 监听 Book Reader 与 Reading View 内的 `img` 及 `.mermaid svg` 点击事件（区分点击图片与普通点边翻页，避免误触翻页）。
  2. 支持滚轮缩放、双击复位、拖拽平移、`Escape`/点击遮罩关闭；复用 `--wf-paper` / `--wf-hairline`，`body.e-ink` 下无阴影。
- **验收标准 & 必跑命令**：`npm test` 全绿；关闭 Lightbox 后焦点与翻书快捷键正常恢复。

#### `T-17` · Theme 1.2 核心排印补齐与首批官方 `snippets/`（`THM-01` + `THM-02` · `theme`）
- **前置依赖**：`T-02`, `T-03`, `T-04`
- **目标**：在不突破 `<= 225 KB` 与 `<= 35` 配置项前提下，补齐核心学术排印并上线首批 3 个官方可选 CSS Snippets。
- **涉及文件**：`src/40-blocks/_epigraph-and-callouts.scss`、`src/60-utilities/_cssclasses.scss`、`src/50-plugins/_bases-dataview.scss`；新增 `src/snippets/wf-multi-column.scss`、`src/snippets/wf-semantic-checkboxes.scss`、`src/snippets/wf-paper-tints.scss` 及 `snippets/README.md`。
- **实施要点**：
  1. 主题本体：新增 `[!math]`（及 `theorem`/`lemma`/`proof` 别名）无盒学术数学块；为 `_cssclasses.scss` 辅助类增加 `:not(.override)` 单页豁免；补充 Bases `.bases-plain` 隐藏嵌入工具栏细节。
  2. 官方 `snippets/`：编写纯纸墨多栏（`[!multi-column]`）、克制 4 态几何复选框（`/` `-` `>` `?`）、扩展纸墨色板（宣纸暖黄/淡竹青/柔灰夜纸）三个独立片段，全部零 `!important`、零外链。
- **验收标准 & 必跑命令**：`npm run check && npm run lint:self-test` 全绿；`theme.css <= 225 KB`、`:has() <= 8`、Style Settings `<= 35`；`snippets/*.css` 全部通过 `stylelint`。

---

### Wave 3 · Phase B：静心写作 × 合编成书 × 社区 1.0 上架

#### `T-18` · Live Preview 边注快捷写作流与 `[^r-N]` 批注回看增强（`WRT-01` + `ANN-04` · `companion`）
- **前置依赖**：`T-07`, `T-08`
- **目标**：把 Tufte 边注从“阅读特性”变成“日常顺手写作工具”，在 Live Preview 中一键插入/就地编辑 `[^n]` 与 `> [!margin]`，并打通 `[^r-N]` 批注回看。
- **涉及文件**：新增 `src/editor/marginalia-authoring.ts`；更新 `src/editor/lp-footnotes.ts`、`src/main.ts`、`src/i18n.ts`、`src/styles/_editor.scss`；新增 `test/marginalia-authoring.test.mjs`。
- **实施要点**：
  1. 注册命令 `insert-sidenote-footnote`（自动分配下一个不冲突编号，光标处插入 `[^N]` 并弹出轻量输入浮层，保存时自动追加文末定义并保留正文光标位置）与 `insert-margin-callout`（插入 `> [!margin]` 模板）。
  2. 在 `lp-footnotes.ts` 中点击右侧投影旁注支持直接就地编辑定义或跳回正文原句，支持识别 `[^r-N]` 阅读批注。
  3. 严格通过 CM6 `EditorView.dispatch` 事务修改，保证 `Cmd+Z` 一步撤销完整干净。
- **验收标准 & 必跑命令**：`test/marginalia-authoring.test.mjs` 通过；`npm test` 全绿。

#### `T-19` · 沉浸执笔模式与墨迹写作结构仪（`WRT-02` + `WRT-03` · `companion`）
- **前置依赖**：`T-08`, `T-09`
- **目标**：在 `src/editor/` 中实现打字机居中滚动、当前段落柔光聚焦，并让编辑态左侧墨迹目录轨可视化章节篇幅占比。
- **涉及文件**：新增 `src/editor/typewriter-focus.ts`；更新 `src/reader/markdown-toc.ts`、`src/reader/toc-rail.ts`、`src/settings.ts`、`src/main.ts`、`src/i18n.ts`、`src/styles/_editor.scss`。
- **实施要点**：
  1. `typewriter-focus.ts`：CM6 `ViewPlugin` 实现可选打字机居中滚动（严格规避 IME 组合输入期抖动）与当前段落聚焦（给非激活行添加低透明度类，配合 `body.wf-para-focus` 生效，`e-ink` 与 `prefers-reduced-motion` 下退避）。
  2. 注册命令 `toggle-typewriter-mode`、`toggle-paragraph-focus`。
  3. 在 `toc-rail.ts` 中按章节行数/字符数计算每段权重，在编辑态墨迹轨中以极细刻痕体现章节篇幅比例。
- **验收标准 & 必跑命令**：`npm test` 全绿；桌面长文打字与中文输入法无跳动/卡顿。

#### `T-20` · `VirtualBookSource` 文件夹 / MOC 虚拟合编成书（`BKC-01` · `companion`）
- **前置依赖**：`T-10`, `T-11`, `T-12`
- **目标**：实现基于 `T-06` `BookSource` 接口的 `VirtualBookSource`，支持将指定文件夹或 MOC 索引笔记（解析有序 `[[Chapter]]` 列表）作为一本连续多章书籍打开。
- **涉及文件**：`src/reader/book-source.ts`（新增 `VirtualBookSource`）、`src/reader/view.ts`、`src/reader/annotation-drawer.ts`、`src/reader/digest-export.ts`、`src/main.ts`、`src/i18n.ts`；新增 `test/book-source.test.mjs`。
- **实施要点**：
  1. MOC 解析器：从笔记正文提取有序内部双链（去重、跳过不存在文件），按顺序映射为书籍章节；文件夹模式按自然排序（或 `order` frontmatter）映射 `.md` 文件。
  2. 跨文件 TOC、全局进度百分比、跨章搜索、整册批注总览与整册书摘导出均自动复用 `BookSource` + `bookId`（`moc:<path>` / `folder:<path>`）。
  3. 注册文件/文件夹右键菜单项及命令 `open-as-virtual-book`。
- **验收标准 & 必跑命令**：`test/book-source.test.mjs` 覆盖 MOC 解析、排序、缺失链接过滤与 `bookId` 持久化；`npm test` 全绿。

#### `T-21` · 书末关联提及与动态剩余阅读时间（`ANN-03` + `SHF-03` · `companion`）
- **前置依赖**：`T-15`
- **目标**：在书末牌记下方展示当前笔记的反链上下文卡片，并在底栏提供基于真实翻页速度的可选剩余阅读时间估算。
- **涉及文件**：`src/reader/view.ts`、`src/reader/navigation.ts`、`src/storage.ts`、`src/settings.ts`、`src/i18n.ts`、`src/styles/_reader-stage.scss`。
- **实施要点**：
  1. 利用 `app.metadataCache.resolvedLinks` 提取反链文件与命中段落摘录，以发丝线平面卡片渲染于牌记下方；点击卡片可直接在 Book Reader 连续翻开（压入历史栈）；无反链时零占位隐藏。
  2. 翻页时采集有效阅读间隔（过滤 `<2s` 速翻与 `>180s` 离开挂机），计算平滑阅读速率并估算剩余分钟数，提供独立设置开关控制显隐。
- **验收标准 & 必跑命令**：`npm test` 全绿；速率估算算法附纯函数单测。

#### `T-22` · 拆分 4 套 Chromium 多视口回归与长文性能/释放基线（`TST-01` + `TST-02` · `companion`）
- **前置依赖**：`T-16`, `T-20`
- **目标**：把 `30 KB` 单体 `scripts/test-webgl.mjs` 拆为 4 个清晰场景套件，固定覆盖三档视口，并补齐 100k/500k 字符中文长文性能与资源释放压测。
- **涉及文件**：`scripts/test-webgl.mjs` → 拆为 `scripts/tests/{meadow,reader-pagination,annotations-flow,mobile-layout}.mjs` + 统一入口 `scripts/test-e2e.mjs`；新增 `scripts/bench.mjs`；更新 `package.json` 与 `.github/workflows/ci.yml`。
- **实施要点**：
  1. `mobile-layout.mjs` 固定测试 `1440×900`、`720×800`、`375×812` 三档视口下的顶栏可点击性、底栏安全区、抽屉层级、Lightbox 与翻页零跳高。
  2. `scripts/bench.mjs` 构造 100k / 500k 字符中文长文与多文件 `VirtualBookSource`，断言切章耗时在阈值内且关闭视图后 `ResizeObserver` / `Component` / 定时器无泄漏。
- **验收标准 & 必跑命令**：`npm test` 全绿；CI 工作流同步更新并通过。

#### `T-23` · 双仓配置收口、中英 Showcase Vault 与社区官方市场双上架验收（`REL-01`–`03` · `both`）
- **前置依赖**：`T-17`, `T-21`, `T-22`
- **目标**：消除双仓配置重叠心智，完善中英双语样本库与文档，完成 Obsidian 官方主题与插件市场提交前全量自检。
- **涉及文件**：两仓 `README.md`、`README-zh.md`、`CHANGELOG.md`、`manifest.json`、`versions.json`、`test-vault/`（整理为可复用的 Showcase Vault 结构）、Theme `src/style-settings.css` 与 Companion `src/settings.ts` 引导文案。
- **实施要点**：
  1. 在两仓设置说明与 README 中明确字体/专注/E-Ink 配置优先级契约（Companion 仅在用户主动选择非 `default` 预设时覆写 Theme 声部字体）。
  2. 核对官方主题与插件上架清单（License、Credits、512×288 预览图、无禁用名、Release 资产与 tag 一致性、零 lint 警告）。
- **验收标准 & 必跑命令**：Theme `npm run check && npm run lint:self-test` + Companion `npm test` 全绿；两仓无未跟踪脏文件。

---

### Wave 4 · Phase C：出版输出深化

#### `T-24` · 边注道双链对照（`BKC-02` · `companion`）
- **前置依赖**：`T-18`, `T-20`
- **目标**：宽屏编辑或深读时，允许将当前引用的某篇双链笔记摘录临时固定（Pin）在右侧边注道作对照参考。
- **涉及文件**：新增 `src/editor/marginalia-reference.ts`；更新 `src/main.ts`、`src/i18n.ts`、`src/styles/_editor.scss`。
- **实施要点**：仅在 `@container wf-leaf (min-width: 68.01rem)` 宽屏生效，支持一键关闭或替换当前固定卡片，不阻塞原有边注渲染与编辑光标。
- **验收标准 & 必跑命令**：`npm test` 全绿；窄屏自动退化为普通悬停预览不溢出版心。

#### `T-25` · 单篇/虚拟合集精排导出管线与 Publish 专栏交互增强（`EXP-01` + `PUB-01`–`02` · `both`）
- **前置依赖**：`T-03`, `T-20`
- **目标**：零外部依赖（无需 LaTeX/Pandoc）将单篇笔记或 `VirtualBookSource` 虚拟合集导出为带 Tufte 边注、题词、三线表与牌记的独立单文件 HTML 书页（支持直接打印为 PDF 讲义），并为 Publish 补充轻量交互片段。
- **涉及文件**：Companion 新增 `src/export/html-book.ts`、`test/html-export.test.mjs`；Theme 新增 `src/snippets/wf-publish-enhance.scss`（或独立 Publish 辅助说明）。
- **实施要点**：
  1. 复用 `BookSource` 读取章节 + `MarkdownRenderer.render` 生成语义 HTML + `annotations/index.ts` 可选附带书摘附录 + 内联精简纸墨排版样式，输出单个离线可读 `.html` 文件（含 `@media print` 讲义分栏规则）。
  2. 注册命令 `export-editorial-html-book`。
- **验收标准 & 必跑命令**：`test/html-export.test.mjs` 通过；导出的 HTML 在离线浏览器打开与打印预览中边注、题词、三线表、六色高亮均完整保真；双仓测试全绿。

---

## 四、Hydrogen 委派提示词模板（Copy-Paste Prompt）

### 模板 A：委派单个指定任务（推荐日常精准推进）
```text
请严格阅读并执行 `/Users/linzhikai/Dev/Github/obsidian-waitforit-theme/design/07-executable-task-plan.md` 中的任务 `T-01`：
1. 先核对前置依赖与红线条款，将总账中 `T-01` 状态改为 `[~]`；
2. 严格按 `T-01` 执行卡完成代码改动与对应测试，禁止触碰卡片外无关模块；
3. 运行任务卡要求的全部验收命令直至 100% 通过；
4. 按约定格式提交 Git Commit，并将 Commit SHA、完成日期与结果回写到 `07-executable-task-plan.md` 的总账与文末执行追溯日志。
如遇连续 2 次校验失败或前提不符，按熔断规则标为 `[!]` 并停止汇报。
```

### 模板 B：委派按序执行整个 Wave（适合后台连续推进）
```text
请严格按照 `/Users/linzhikai/Dev/Github/obsidian-waitforit-theme/design/07-executable-task-plan.md` 的执行协议，依次完成 Wave 1 中 `theme` 仓库的所有就绪任务（`T-01` → `T-02` → `T-03` → `T-04`）。
每完成一项任务必须单独通过全部验收命令、单独提交 Commit 并实时回写 `07-executable-task-plan.md` 的总账与追溯日志，再进入下一项；任何一项触发熔断条件时立即停止并汇报。
```

---

## 五、执行追溯日志（Append-Only Execution Log）

| 日期 | 任务编号 | 仓库 | Commit SHA | 执行结果 | 关键指标 / 测试摘要 | 备注 |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| 2026-12-04 | `INIT` | `both` | — | 初始化 | 建立 25 项原子任务（4 个 Wave）与 Hydrogen 执行/回写协议 | 可直接并行启动 `T-01`（theme）与 `T-05`（companion） |
| 2026-12-04 | `T-01` | `theme` | `99b3541` | `[x]` 通过 | `theme.css` 237.05 KB → 227.82 KB，含 157 KB 不可压资产/YAML；`publish.css` 50.82 KB；`check` + `lint:self-test` 全绿 | `dist/theme.expanded.css` 供 `stylelint` 行级校验；YAML 缩进完整无损 |
| 2026-12-04 | `T-05` | `companion` | `d2f6eea` | `[x]` 通过 | `lint:self-test` 拦截 8/8 负例；`npm test` 46/46 单测 + `test:webgl` 全绿 | 发现 7 个历史未引用 i18n key 已标为 `[lint:warn]`；EN/ZH 100% 对称 |
| 2026-12-04 | `T-02` | `theme` | `4a6b08c` | `[x]` 通过 | `theme.css` 227.82 KB → **217.00 KB**（`<= 220 KB`）；纹理 18.86 KB → 7.79 KB base64；`check` + `lint:self-test` 全绿 | 本机无 `fonttools`/`pyftsubset`，5 枚 `.woff2`（93.33 KB）原样保留，已将字体裁剪建议记录至 `08-pending-decisions.md` |
| 2026-12-04 | `T-03` | `theme` | `37e3491` | `[x]` 通过 | `publish.css` 50.82 KB → **31.58 KB**（`<= 32 KB`），残余 CM6/App 规则 0 条；`theme.css` 217.93 KB；`check` + `lint:self-test` 全绿 | 拆出 `_print.scss`、`_mobile.scss`、`_selection-cm6.scss` 与 `_build-target.scss` 条件编译开关 |
| 2026-12-04 | `T-04` | `theme` | `e283d05` | `[x]` 通过 | `check` + `lint:self-test` 全绿；输出 4 段明细 `fonts=125.69 KB / assets=7.85 KB / style-settings=12.15 KB / css-rules=72.24 KB / publish.css=31.58 KB` | `build.mjs` 已支持编译 `src/snippets/*.scss` 并由 `stylelint` 与 `check-budget.mjs` 双校验 |
| 2026-12-04 | `T-06` | `companion` | `5ca1b8d` | `[x]` 通过 | `src/reader/view.ts` 2503 行 → **598 行**（`<= 600`）；`npm test` 49/49 单测 + `test:webgl` 全绿 | 拆出 `book-source.ts`、`gestures.ts`、`paginator.ts`、`navigation.ts` 并补单测 |
| 2026-12-04 | `T-07` | `companion` | `e2a9fb3` | `[x]` 通过 | `annotations.ts` 拆为 `types/source-map/mutator/index`；`npm test` 50/50 单测 + `test:webgl` 全绿 | 新增 `extractAnnotationsIndex`、`renderAnnotationsDigest` 与双端 `AnnotationHostAdapter` |
| 2026-12-04 | `T-08` | `companion` | `44c8aa5` | `[x]` 通过 | `lp-footnotes.ts` 迁至 `src/editor/`；`styles.css` 拆为 9 个 SCSS 局部文件并接入 `stylelint` (`--max-warnings 0`)；`npm test` 51/51 单测 + `test:webgl` + `lint:css` 全绿 | 新增非 Waitforit 主题设置页温和提示并同步更新 `test-vault` |
| 2026-12-04 | `T-09` | `both` | `1e2a7f1` / `ed34fa7` | `[x]` 通过 | Theme `npm run check && npm run lint:self-test` (`217.93 KB` / `33/33` 契约) + Companion `npm test` (`51/51` + `test:webgl` + `lint:css`) 全绿 | `docs/06-companion-theme-contract.md` 升级至 v2；Wave 1 验收时 `orca computer` 仍呈 `screen_locked`，按约定不阻塞推进 |
| 2026-12-04 | `T-10` | `companion` | `535b945` | `[x]` 通过 | 新增 `src/storage.ts`（`schemaVersion: 2`、v1→v2 无损迁移、300 LRU、1000ms 防抖合写、文件夹重命名/删除同步、Vault 就绪后 GC）；`test/storage.test.mjs` 3 用例 + `npm test` 54/54 全绿 | 所有读写均兼容 `file:`/`moc:`/`folder:` 命名空间 |
| 2026-12-04 | `T-11` | `companion` | `72cf033` | `[x]` 通过 | 新增 `src/reader/annotation-drawer.ts`（按标题分组、全部/笔记/7色筛选、跨章跳转脉冲与就地增删改 `[^r-N]`）；`npm test` 54/54 单测 + `test:webgl` + `lint:css` 全绿 | 抽屉双端接入 BookReaderView 与 ReadingView 并受手势白名单保护 |
| 2026-12-04 | `T-12` | `companion` | `2fc4311` | `[x]` 通过 | 新增 `digest-core.ts` 与 `digest-export.ts`（`waitforit_digest: true` 标记与非 Waitforit 笔记覆盖保护弹窗）；新增 `digestFolder` 设置与 `test/digest-export.test.mjs`；`npm test` 57/57 全绿 | 支持从批注抽屉与命令面板导出完整书摘或追加选中摘录 |
| 2026-12-04 | `T-13` | `companion` | `edc8b64` | `[x]` 通过 | 新增 `shelf-core.ts` 与 `ReadingShelfModal`（按最近阅读倒序 + `readingFolder` 融合、即时筛选、无死链）；注册书架与续读命令；`npm test` 58/58 全绿 | 使用 `--wf-shelf-progress` CSS 变量呈现进度条，严守零 `.style.*` 红线 |
| 2026-12-04 | `T-14` | `companion` | `03dbfa7` | `[x]` 通过 | 新增锚点书签（`BookRecord.bookmarks` + 目录抽屉“书签”标签页）、底栏进度条拖拽预览并压入历史栈、`Shift+←/→` 按目录步进；`npm test` 59/59 全绿 | `navigation.ts` 与 `BookTocRail` 均保留纯函数单元覆盖与零 `.style.*` |
| 2026-12-04 | `T-15` | `companion` | `9e68006` | `[x]` 通过 | 新增底栏 `Aa` 快速外观浮层（字号倍率、单双页、翻页质感、动效）与末章书末牌记（字数/页数/批注数 + 3 枚发丝线按钮）；`npm test` 60/60 全绿 | 调整字号与版式通过 `retainLayoutAnchor` 原位保位，`anchors.ts` 自动跳过 `.wf-reader-colophon` |
| 2026-12-04 | `T-16` | `companion` | `8ef64b3` | `[x]` 通过 | 新增 `PaperLightbox`（滚轮缩放、双击复位、拖拽平移、`Escape`/遮罩关闭、焦点与翻书快捷键恢复，兼容 BookReader 与 ReadingView）；`npm test` 61/61 全绿 | 样式采用 `--wf-lb-*` CSS 变量与 `e-ink` 零阴影约束，避免与点击翻页手势冲突 |
| 2026-12-04 | `T-17` | `theme` | `0767396` | `[x]` 通过 | 新增 `[!math]`/`theorem`/`lemma`/`proof` 学术块、`:not(.override)` 豁免与 `.bases-plain`，交付 `wf-multi-column` / `wf-semantic-checkboxes` / `wf-paper-tints` 与 `snippets/README.md`；`check` (`theme.css 218.99 KB / publish.css 31.75 KB`) + `lint:self-test` 全绿 | 同步清理 Publish 冗余 token 并收紧 `maxThemeBytes` 至 `225 KB` |
| 2026-12-04 | `T-18` | `companion` | `c9b62fd` | `[x]` 通过 | 新增 `marginalia-authoring.ts`（`insert-sidenote-footnote`、`insert-margin-callout`，单 CM6 事务可一步撤销）与 LP 旁注就地编辑/回跳（含 `[^r-N]`）；`npm test` 64/64 + `test:webgl` + `lint:css` 全绿 | 点击旁注打开就地编辑，`Cmd/Ctrl+点击` 跳定义 |
| 2026-12-04 | `T-19` | `companion` | `d94b4cb` | `[x]` 通过 | 新增 `typewriter-focus.ts`（IME 组合输入期不滚动、`e-ink`/减动退避）、命令 `toggle-typewriter-mode` / `toggle-paragraph-focus`、设置项；墨迹轨刻痕按章节篇幅加权（`--wf-tick-len`）；`npm test` 65/65 全绿 | 契约预留类 `wf-typewriter-mode` / `wf-para-focus` 已启用 |
| 2026-12-04 | `T-20` | `companion` | `7eb0507` | `[x]` 通过 | 新增 `VirtualBookSource`（`moc:` / `folder:`）与 `parseMocChapterLinks` / `sortFolderChapters`；跨文件 TOC/进度/搜索/批注抽屉/整册书摘复用 `BookSource`；`npm test` 70/70 单测 + `test:webgl` + `lint:css` 全绿 | `bookId` 经 `parseBookId` 统一解析；MOC 跳过嵌入/代码块/自链/重复/缺失链接；文件夹按 `order` frontmatter + 自然排序；抽屉与书末牌记按文件聚合批注 |
| 2026-12-04 | `T-21` | `companion` | `0fe745a` | `[x]` 通过 | 牌记下方新增 `resolvedLinks` 反链发丝卡片（命中段落摘录、点击压栈连续翻开、零反链隐藏）；底栏按有效翻页间隔（过滤 `<2s` / `>180s` / 回翻 / 跨页跳转）估算剩余分钟并受独立开关 `showRemainingReadingTime` 控制；`npm test` 72/72 单测 + `test:webgl` + `lint:css` 全绿 | 新增 `backlinks.ts` 纯函数与 `computeReadingPace`/`estimateRemainingMinutes` 单测；历史栈恢复改为按 `bookId` 重建 `BookSource`，虚拟合集可原样返回 |
| 2026-12-04 | `T-22` | `companion` | `05597a8` | `[x]` 通过 | `scripts/test-webgl.mjs` 拆为 `scripts/tests/{meadow,reader-pagination,annotations-flow,mobile-layout}.mjs` + `test-e2e.mjs`（支持 `--suite=`）；新增 `scripts/bench.mjs`（100k/500k 中文长文、8×60k `VirtualBookSource`、60 次翻页 tearDown 泄漏基线）；CI 新增 `e2e` 作业；`npm test` 72/72 + 全 4 套 E2E + bench 全绿 | `mobile-layout` 固定 1440×900 / 720×800 / 375×812 三档，覆盖 Aa 可点击、底栏齐底、抽屉/灯箱层级、翻页零跳高 |
| 2026-12-04 | `T-24` | `companion` | `6ad2faa` | `[x]` 通过 | 新增 `src/editor/marginalia-reference.ts`（`extractFirstWikiLink` / `buildReferenceExcerpt` / `MarginaliaReference`）与命令 `pin-marginalia-reference`；宽窗外边注轨道渲染发丝对照卡（标题、摘录、关闭、跳转压栈），`.markdown-source-view` 宿主与 `@container` 显隐；`npm test` 75/75 + `test:webgl` + `lint:css` 全绿 | 与 T-25 同一提交（`main.ts` / i18n / 编辑器样式交叉，拆分将破坏中间构建）；窄窗与 E-Ink 自动隐藏 |
| 2026-12-04 | `T-25` | `both` | `6ad2faa` / `8b9c94c` | `[x]` 通过 | 新增 `src/export/html-book.ts`（`assembleHtmlBook` / `renderToHtml` / `exportEditorialHtmlBook`，单篇与 `source.getFiles()` 虚拟合集、内联纸墨 CSS、批注附录、打印分页）与命令 `export-editorial-html-book`；Theme 侧新增 `wf-publish-enhance` snippet（脚注悬浮卡、内链微交互、打印节奏）；`npm test` 75/75 + E2E + `lint:css` + theme `check`/`lint:self-test` 全绿 | HTML 导出使用离屏 `createDiv` + `XMLSerializer` 规避 `innerHTML` 红线；单篇书摘输出保持字节级兼容，仅虚拟合集按文件分组 |
| 2026-12-04 | `T-23` | `both` | `c15fcd8` / `d332ef3` / `e155cf7` / `b864104` | `[x]` 通过 | Theme `1.2.0` / Companion `0.4.0` 版本同步（manifest/package/versions），中英 README 补充虚拟合编、Snippets 与配置优先级契约；新增 `docs/07-release-checklist.md`、`test-vault/README.md` 与 `30-showcase/` 虚拟书籍样例；真实 Obsidian 1.15.1 GUI 验收通过（MOC 3 章合书、跨文件批注抽屉、HTML 导出、剩余时间「<1 分钟」、书末反链、右侧边注对照），并修复虚拟书索引未纳入反链目标；市场页实测渲染正常（Theme `1.1.6`/Plugin `0.3.4`，本地 `1.2.0`/`0.4.0`）；`npm run shots` 重生成 512×288 预览且字节稳定，`npm run release` 双仓产物与校验和生成；theme `check`/`lint:self-test` + companion `npm test`（75/75 + 4 套 E2E）全绿 | 未打 tag、未推送、未代提交市场 PR；`Reading Notes` 测试导出已清理；两仓工作区干净 |
