# Waitforit 待人工裁决与默认实现沉淀账本

> **使用规则**：
> - 在连续推进 [`design/07-executable-task-plan.md`](./07-executable-task-plan.md)（Wave 1–4）过程中，遇到**局部可逆**的细节决策，不打断自动化执行，采用最符合路线图与美学红线的保守默认值先行落地，并将决策上下文、采用方案与备选方案记录于本文档，供事后集中审阅与微调。
> - 仅当遇到**不可逆且严重阻塞后续迭代**的问题时才停机升级（并在 `07` 总账标为 `[!]`）。

---

## 一、异步待审阅决策记录（Reversible Decisions Log）

| 编号 | 任务 | 决策主题 | 已采用的默认方案 | 备选方案 / 影响范围 | 是否可逆 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `D-01` | `T-02` | 纸纹纹理与内嵌字体瘦身方式 | 将 `grain-light.png` / `grain-dark.png`（120×120）量化为 4 色阶 2-bit 索引 PNG（14.3 KB → 5.98 KB raw，Base64 18.86 KB → 7.79 KB），保持 PNG 契约与 `test-styles.mjs` 断言零改动；因本机未安装 `fonttools`/`pyftsubset`，5 枚 `.woff2`（93.33 KB raw / 124.45 KB Base64）保持原样，已将 `theme.css` 压至 `217.00 KB <= 220 KB` | 若希望极简 SVG `feTurbulence` 进一步降至 <1 KB，或后续在安装 `fonttools` 后对 `et-book` / `commit-mono` 按 `ET_BOOK_UNICODE_RANGE` 与冗余 OpenType 表做二次裁剪，随时可从 Git 历史 `99b3541` 恢复原 16 色阶 PNG 或重跑 `npm run encode` | 完全可逆 |
| `D-02` | `T-08` | `companion` SCSS 模块化与 `stylelint` 规则收口 | `_tokens-bind.scss` 保留 `:where(...)` 安全兜底以保证无主题安装及 `test:webgl` 独立沙箱全绿；`stylelint.config.mjs` 继承 `stylelint-config-obsidianmd` 并关闭与 Sass 编译输出及 Waitforit 命名冲突的非功能格式项（`rgba()` 别名、`--wf-*`/`--day` 类名），硬拦截 `!important`、命名颜色、`all`、`url(http/https/file)` 与非 `.wf-*` 全局规则 | 若未来要求更严格的颜色函数格式可改用 PostCSS 插件转换 Sass 输出；随时可编辑 `stylelint.config.mjs` | 完全可逆 |
| `D-06` | `T-22` | E2E 拆分方式与性能阈值 | 4 个场景套件共享同一 Chromium 页面（`--suite=` 可单独运行），bundles 在入口统一注入以保证套件独立；bench 采用 Node 纯函数耗时（100k `<1.5s`、500k `<9s`）与浏览器 60 次 `play/cancel` 的 DOM/ResizeObserver 归零基线（阈值留足 CI 余量）；真实 Obsidian GUI 验收仍依赖 `orca computer`，主机锁屏期间以 Chromium + 单测替代 | 若 CI 机器更慢可上调阈值；如需真实 Obsidian 端到端可增加 Playwright Electron 驱动 | 完全可逆 |
| `D-05` | `T-21` | 剩余阅读时间估算口径与默认显隐 | 采集仅统计同章/跨章的顺序翻页（`goTo` 相邻页与 `goNext`/`goPrevious` 跨章），过滤 `<2s` 速翻、`>180s` 挂机、回翻与单次前进 `>25%` 的跳转；取最近 40 个样本的加权进度/耗时（progress per ms）估算剩余分钟，`>=90` 分钟折算小时；设置项 `showRemainingReadingTime` 默认开启（可随时关闭，样本不足时不渲染占位） | 若希望默认关闭、改用每页字数/阅读速度模型、或按章节展示剩余时间，可调整 `computeReadingPace` 过滤阈值与 `getRemainingLabel` 格式化逻辑 | 完全可逆 |
| `D-04` | `T-20` | 虚拟合编成书（MOC / 文件夹）解析与书摘口径 | MOC 仅提取正文有序内部 `[[双链]]`：跳过 `![[嵌入]]`、代码围栏、自链、重复链接与不存在文件；文件夹按 `order` frontmatter 升序（有 order 优先），其余按路径自然排序；整册书摘合并为单篇笔记，多文件时按「文件名 · 章节标题」分组并回链各自源文件；文件夹默认序列化 `folder:<path>`，`folder:` 记录在 `garbageCollectBooks` 中按文件夹存在性校验 | 若需 MOC 中嵌入也作为章节、或按 `weight`/日期排序、或整册书摘拆分为多篇，可在 `parseMocChapterLinks` / `sortFolderChapters` / `exportBookDigest` 局部调整 | 完全可逆 |
| `D-03` | `T-10` | `data.json` Schema v2 持久化与 GC 策略 | 采用 `PersistedPluginDataV2 { schemaVersion: 2, settings, layoutRate, books }`；`MAX_BOOK_RECORDS = 300` 按 `lastReadAt` LRU 裁剪；`saveReadingPosition` 保留 `1000ms` 防抖合写并在 `onunload` 强制落盘；悬空路径 GC 仅在 `app.workspace.onLayoutReady` 且 `vault.getFiles().length > 0` 时触发 | 若需更大历史书目保留可调整 `MAX_BOOK_RECORDS`；v1 字段结构随时可从 `migrateStorageData` 映射回退 | 完全可逆 |
| `D-07` | `T-23` | 双市场上架时点 | 两仓版本已收口（Theme `1.2.0` / Companion `0.4.0`）并提交本地 Commit，但**不打 tag、不推送、不代提交**官方市场 PR；宿主解锁后已完成真实 Obsidian 1.15.1 GUI 验收（虚拟合书、跨文件批注、HTML 导出、剩余时间、反链卡、边注对照）并重生成 512×288 `screenshot.png`；市场页当前仍显示 Theme `1.1.6` / Plugin `0.3.4`，属未发布预期 | 若希望立即上架，可自行打 tag（触发 CI Release）并向 `obsidianmd/obsidian-releases` 提交两个 PR；验收记录见 `docs/07-release-checklist.md` 第 4 节 | 完全可逆（未推送） |

---

## 二、真机 Obsidian GUI 验证记录（Orca Computer Use / Cua-Driver）

| 日期 | 检查点 | 工具 | 结果 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-04 | 初始预检 | `orca status` + `cua-driver list_windows` + `get_window_state` | `screen_locked`（预检受限） | `test-vault` 已开启（Obsidian `pid 59894`, `window_id 4500`）；主机处于锁屏状态，暂不唤醒 |
| 2026-12-04 | Wave 1 结束 | `orca computer permissions --json` | `screen_locked`（延后至可用时） | Wave 1 全部自动化校验（Theme `check` + Companion Playwright `test:webgl` + 51 单测）已全绿 |
| 2026-12-04 | Wave 2 结束 | `orca computer permissions --json` | `screen_locked`（延后至可用时） | Wave 2 全部自动化校验（Companion 61 单测 + `test:webgl` + Theme `check` & 3 枚 snippets `stylelint`）即将或已全绿 |
| 2026-12-04 | Wave 4 结束 | `orca computer permissions --json` | `screen_locked`（延后至可用时） | Wave 4 自动化校验全绿（Companion 75 单测 + 4 套 Chromium E2E + bench；Theme `check` / `lint:self-test` / 4 枚 snippets）；`1.2.0` / `0.4.0` 上架物料与 Showcase Vault 已提交，市场提交与 512×288 预览图待解锁后执行 |
| 2026-12-04 | Wave 4 GUI 验收 | `orca computer` + Obsidian 1.15.1 | 通过（市场未发布） | 主题 1.2.0 已在真实 vault 生效；MOC 虚拟书 3 章、跨文件批注抽屉、HTML 书页导出、剩余阅读时间、书末反链卡与右侧边注对照均实测通过；反链卡初次未命中虚拟书索引，已修复为把 `primaryFile` 纳入提及目标 | 市场列表仍为 Theme `1.1.6` / Plugin `0.3.4`（本地已安装 `1.2.0` / `0.4.0`），待打 tag + 提交后更新 |
