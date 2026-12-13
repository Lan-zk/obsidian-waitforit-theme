# Waitforit 演进路线图（Theme + Companion）

> **单一真相源（Single Source of Truth）**：本文档统筹 [`obsidian-waitforit-theme`](./README.md) 与 [`obsidian-waitforit-companion`](../obsidian-waitforit-companion/README.md) 的后续开发、设计与发版推进，按 **30% 短期收口 + 70% 中期演进** 编排。

---

> **方向更新（2026-12-11）**：S1–M4 已全部完成，两个仓库均已上架官方市场。后续演进见文末「五、下一阶段方向（N 系列）」，该部分取代原 M5 中「提交上架」的表述。

## 基线快照（2026-12-13 · N1–N4 全部落地）

- **当前版本**：
  - `obsidian-waitforit-theme`：`1.5.0`（已上架）
  - `obsidian-waitforit-companion`：`0.8.0`（已上架）
- **最新预算水位**：
  - `theme.css`：`215.47 / 225 KB`（余量 `9.53 KB`；其中字体 `117.19 KB`）
  - `publish.css`：`30.52 / 32 KB`
  - Companion `main.js`：`515.36 KB / 550 KiB`（解析耗时 `5.81 ms`）；`styles.css`：`121.74 KB / 128 KiB`
  - 单元测试：`133/133`（含 20/20 锚点矩阵与 0 写入断言）+ Chromium E2E 全套通过
- **设计基线**：[PRODUCT.md](./PRODUCT.md)、[DESIGN.md](./DESIGN.md)
- **主题预算水位（`scripts/check-budget.mjs`）**：
  - `theme.css`：`220.63 / 225 KiB`（余量 `4.37 KiB`；其中字体 `125.69 KiB`、资产 `7.85 KiB`、Style Settings `9.32 KiB`、CSS 规则 `77.77 KiB`）
  - `publish.css`：`30.49 / 32 KiB`（余量 `1.51 KiB`）
  - Style Settings：`34 / 35` 项；`:has()`：`6 / 8` 个
- **核心约束**：零 `!important`、零外网请求、零 `@layer`、零 `100vh`、低饱和矿物墨（`OKLCH c <= 0.08`）、直角几何（仅浮层菜单 `4px` 与开关 `18px` 例外）、真黑白 `body.e-ink` 降级。

---

## 里程碑总览

| 阶段 | 编号 | 目标版本 | 归属仓库 | 优先级 | 主要参考来源（`repos/`） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 短期收口（30%） | **S1** | `1.3.0` / `1.3.1` + `0.5.0` / `0.5.1` | 双仓 | P0 | 双仓现状核查 |
| 短期收口（30%） | **S2** | Theme `1.3.1` | Theme | P0 | `obsidian-minimal`、`tufte-css`、`waitforit-theme`、`obsidian-velocity`、`obsidian-baseline` |
| 短期收口（30%） | **S3** | Companion `0.5.1` | Companion | P0 | `obsidian-md-reader`、`obsidian-pagewise` |
| 短期收口（30%） | **S4** | Theme `1.3.1` | Theme | P1 | `obsidian-border`、`AnuPpuccin` |
| 中期演进（70%） | **M1** | Companion `0.6.0` | Companion | P0 | `obsidian-md-reader` |
| 中期演进（70%） | **M2** | Companion `0.6.0` | Companion | P1 | `obsidian-md-reader`、`obsidian-pagewise` |
| 中期演进（70%） | **M3** | Theme `1.4.0` | Theme | P1 | `obsidian-modular-css-layout`、`Obsidian--ITS-Theme`、`obsidian-minimal`、`Blue-Topaz_Obsidian-css`、`AnuPpuccin`、`waitforit-theme` |
| 中期演进（70%） | **M4** | Theme `1.4` + Companion `0.7` | 双仓 | P2 | `obsidian-minimal`、`obsidian-baseline`、`obsidian-pagewise` |
| 中期演进（70%） | **M5** | 社区正式上架 | 双仓 | P1 | Obsidian 官方规范与跨端实机 |

---

## 一、短期收口（30% · Theme `1.3.1` + Companion `0.5.1`）

### S1. 双仓发布、文档与 CI 门禁对齐（Theme + Companion）

- [x] 推送本地 `1.3.0`（Theme）与 `0.5.0`（Companion）标签至远端并验收 GitHub Release 产物。
- [x] 修复 Theme [README.md](./README.md) 与 [README-zh.md](./README-zh.md) 中的失效文档链接（移除不存在的 `GLOSSARY.md`、`docs/adr/`、`docs/06-companion-theme-contract.md`），补充链接 [PRODUCT.md](./PRODUCT.md)、[DESIGN.md](./DESIGN.md) 与 [ROADMAP.md](./ROADMAP.md)，将旧发布示例版本号（`1.2.0`）更新为当前版本，并清理 [README-zh.md](./README-zh.md) 中残余的旧版生硬译词。
- [x] 更新 Companion [README.md](../obsidian-waitforit-companion/README.md) 与 [README-zh.md](../obsidian-waitforit-companion/README-zh.md)：补全 `0.5.0` 设置清单（书架视图/材质、阅读目录、左侧/右侧/隐藏大纲位置、打字机滚动、段落聚焦、摘要导出目录等）并同步发布示例版本号（`0.3.1` → 当前版本）。
- [x] 补齐 CI 门禁：Theme [.github/workflows/ci.yml](./.github/workflows/ci.yml) 增加 `npm run test` 并在 Release 时一并上传 `SHA256SUMS.txt`；Companion [.github/workflows/ci.yml](../obsidian-waitforit-companion/.github/workflows/ci.yml) 增加 `npm run lint:css`。

### S2. Theme CSS 预算瘦身与微缺陷清零（Theme）

- [x] **选择器与变量重构瘦身（目标腾出 `3–5 KiB`）**：合并 `src/30-prose/_marginalia.scss`、`src/40-blocks/_fullwidth-media.scss`、`src/60-utilities/_cssclasses.scss` 中重复的 `.markdown-preview-view` / `.markdown-source-view` 选择器链为 `:is(...)` + 共享变量，并精简 `src/style-settings.css` 冗余说明文字，将 `theme.css` 压回 `~220 KiB`、`publish.css` 压回 `~30.5 KiB`。
- [x] **微排版与兼容性精修（总增量 `< 600 B`，不新增 Style Settings 槽位）**：
  - [x] 增加 `sup { line-height: 0; }`，防止 `[^1]` 脚注上标撑裂宋体/ET Book 行距（参考 `tufte-css`）。
  - [x] 协调标题与边注内行内 `code` 字号（`0.80em` / `0.88em`），补充 `-webkit-text-size-adjust: 100%` 防止 iOS 横屏代码块字体放大（参考 `tufte-css`）。
  - [x] 为 `.mermaid svg` 增加 `max-width: 100%; height: auto;`，避免窄栏与分屏下横向溢出（参考 `obsidian-modular-css-layout`）。
  - [x] 补全图片后缀 `#blend`（深色 `mix-blend-mode: screen`）、`#invert`（深色 `screen` 融纸）与浅色 `#invertW`（参考 `obsidian-minimal`）。
  - [x] 深色模式链接与导航悬停引入 `--wf-night-bright` 轻度提亮（参考 Hugo `waitforit-theme`）。
  - [x] 在 `src/50-plugins/_core-views-and-pdf.scss` 中补入 Obsidian Web Viewer 基础细线与直角适配（参考 `obsidian-velocity`）。
  - [x] 在 `src/50-plugins/_bases-dataview.scss` 中补入 Bases 表头悬停字色与移动端嵌入表宽防裁切修复（参考 `obsidian-baseline`）。

### S3. Companion 体验细节与防御性加固（Companion）

- [x] 修复多章或长书分块下 `End` 键只跳到当前渲染块末尾而非整本书末尾的问题（`src/reader/gestures.ts` + `navigation.ts`，参考 `obsidian-md-reader`）。
- [x] 为目录（TOC）与全文检索跳转补齐历史回退点（`pushHistoryCheckpoint`），新增 `Backspace` 回退、`Mod+=/−` 桌面端字号缩放与 `Mod+B` 快捷书签（`src/reader/gestures.ts`、`src/reader/navigation.ts`）。
- [x] 为 `SidenoteManager.process` 增加 `el.closest(".print")` 保护，避免干扰 Obsidian 原生导出 PDF（`src/main.ts` / `src/reader/sidenotes.ts`，参考 `obsidian-pagewise`）。
- [x] 摘录保存（`saveSelectionAsExcerpt`）升级为串行写入队列 + `vault.process` 原子修改，并用 `range.comparePoint` 精确匹配选区前最近的标题（`src/reader/digest-export.ts`、`src/main.ts`，参考 `obsidian-md-reader`）。
- [x] 收紧 `src/storage.ts` 中 `normalizeSettings`，增加已知字段白名单过滤与数值滑块边界夹紧，清理历史遗留键（参考 `obsidian-pagewise`）。

### S4. 预设与 Snippet 发现体验（Theme · 0 B 核心成本）

- [x] 新建中英双语 `presets/README.md`（各预设适用场景、导入与重置说明），并增补 2 套精选预设（如 `05-academic-density.json` 学术密排、`06-drafting-calm.json` 沉浸写作，参考 `obsidian-border`）。
- [x] 为 `src/snippets/wf-paper-tints.scss` 增加 Snippet 级 `/* @settings */` 配置块，让用户在 Style Settings 面板下拉切换宣纸 / 淡竹 / 夜石青色调，不占用核心 35 项槽位与 `225 KiB` 预算（参考 `AnuPpuccin`）。

---

## 二、中期演进（70% · Theme `1.4` + Companion `0.6`–`0.7`）

### M1. 离线零依赖电子书导入流水线（Companion `0.6.0` · P0）

- [x] 基于浏览器原生 `DecompressionStream('deflate-raw')` 实现零依赖、零网络的本地转换器，支持 `.epub`、`.txt`、`.fb2` 转为 Vault 标准 `.md` + `<slug>.assets/`（自动提取封面、章节标题、题记，探测文本编码，将电子书脚注转为标准 `[^1]`，并做大小写不敏感的安全路径去重；参考 `obsidian-md-reader`）。
- [x] 在书架顶栏接入「导入书籍」按钮，并在文件浏览器右键菜单接入「转为 Markdown 书籍」入口。
- [x] 补齐 `.epub` / `.txt` / `.fb2` 解析与脚注映射单元测试，确保导入后可直接进入 1P/2P 翻书、Tufte 边注、六色标注、摘要导出与 HTML 出版流水线。

### M2. 深度阅读与书末知识连接升级（Companion `0.6.0`）

- [x] **跨书持久化阅读速度（`readingCpm`）**：在 `PersistedPluginDataV2` 中持久化个人 EMA 阅读速度（并启用 `BookStats` 相关统计），让任意新开书籍第 1 页与书架详情面板即可显示准确剩余阅读时间（参考 `obsidian-md-reader`）。
- [x] **书末「关联提及」升级为纸墨对照卡**：重写 `src/reader/backlinks.ts`，利用 `metadataCache` 提取精确段落与行号，通过 `MarkdownRenderer.render`（配合 `withoutEmbeds` 防嵌套循环）渲染富文本片段、高亮自链、接入原生 `hover-link` 悬停预览、支持点击直达引用行、按估算高度做双栏均衡排布，并将纯 Frontmatter 属性链接收为底部轻量行（参考 `obsidian-pagewise`）。
- [x] **沉浸专注模式闭环**：将 `wf-focus-mode` 同步至弹出窗口（pop-out）；在 `data.json` 持久化进入专注前的侧栏折叠状态 `sidebarPrev`（中途退出 Obsidian 重启后仍可还原）；支持可选“进入阅读器自动折叠侧栏”、移动端/专注态点击中央显隐控制栏，以及两段式 `Escape`（首次显栏/退出专注，二次退出阅读器；参考 `obsidian-md-reader`）。
- [x] **语种感知两端对齐与 `Aa` 面板扩充**：加载书籍时探测文本语种并写入 `.wf-reader-content` 的 `lang` 属性，安全开启拉丁文两端对齐与 `hyphens: auto`（不误伤中文）；在 `Aa` 浮层（`src/reader/overlays.ts`）中扩充行距/页边距微调与脚注显示模式（浮层 / 行内 / 隐藏）。

### M3. 官方 `snippets/` 学术与文学排版生态（Theme `1.4.0`）

将所有高阶可选排版能力沉淀在 `src/snippets/` → `snippets/`（按需配 Snippet 级 `@settings`），确保 `theme.css` 始终保持轻盈与克制：

- [x] 升级 `wf-multi-column.scss`：增加 `> [!blank]` 无框容器、`dw2`/`dw3` 非对称分栏权重，以及细线多栏列表 `two-column-list` / `three-column-list`（参考 `obsidian-modular-css-layout`）。
- [x] 新增 `wf-embed-and-media.scss`：支持 `![[章节|clean no-title no-h1 nlk]]` 嵌入控制、`cssclasses: [embed-strict]`、Tufte 图版网格 `img-grid` / `> [!grid]`，以及响应式 `.iframe-wrapper`（参考 `Obsidian--ITS-Theme`、`obsidian-minimal`、`tufte-css`）。
- [x] 新增 `wf-literary-and-cjk.scss`：提供 `cjk-indent`（中文出版首行缩进两字）、`poem`（诗歌居中韵律）、`justified`（专著两端对齐）与纸墨遮罩复习 `cloze`（`==~~词~~==` 悬停/点击显隐；参考 `Blue-Topaz_Obsidian-css`、`Obsidian--ITS-Theme`）。
- [x] 新增 `wf-editorial-callouts.scss`：提供 `> [!infobox]` 学术信息卡、`> [!timeline]` 极简竖线年表，以及 `code-line-number` 代码块等宽行号（参考 `Obsidian--ITS-Theme`、`AnuPpuccin`）。
- [x] 新增 `wf-table-helpers.scss`：提供兼容常用手感的表格辅助类 `table-small`、`table-tiny`、`table-numbers`、`table-nowrap`、`row-lines`、`col-lines`（参考 `obsidian-minimal`）。
- [x] 新增 `wf-reading-atmosphere.scss` 并升级 `wf-publish-enhance.scss`：移植 Hugo `waitforit-theme` 的 4 层渐进模糊阅读边缘（`body.e-ink` 自动关闭）、悬停 3px 隐形细滚动条、Publish 原生 `@view-transition` 跨页过渡、`scroll-padding-block` 与 `index-list` 归档列表。
- [x] 同步更新 [snippets/README.md](./snippets/README.md)，并确保所有片段通过 `checkCssBudget` 与 Stylelint 门禁。

### M4. 主题 ↔ 插件协作桥梁与“开箱即用”体验（Theme + Companion `0.7.0`）

- [x] **Companion 一键预设与 Publish 打包**：在 Companion 设置页提供 Waitforit 精选预设的一键切换（无需用户手动导入 JSON），并提供一键导出合并后的 `publish.css`（可选拼入 `wf-publish-enhance.css`；参考 `obsidian-minimal`、`obsidian-baseline`）。
- [x] **阅读态自动收纳 Properties 栏**：在 Companion 中增加可选开关，进入阅读视图时自动折叠笔记内 Properties 框，并用 `WeakSet` 仅追踪由插件折叠的实例，尊重用户手动展开（参考 `obsidian-pagewise`）。
- [x] **生态兼容与键盘无障碍升级**：Theme 侧在 `src/50-plugins/_community-ecosystem.scss` 中用纯 `--nn-theme-*` 变量映射兼容 Notebook Navigator（`~350 B`，参考 `obsidian-baseline`）；Companion 侧为阅读标注工具栏与底部状态栏接入 WAI-ARIA `RovingTabStop` 单 Tab 键盘漫游（参考 `obsidian-pagewise`）。

### M5. 官方市场上架与长期质量护城河（Theme + Companion）

- [x] 两个仓库均已上架官方市场；此后只需保持审核合规并响应 issue（持续项）。
- [ ] 完成跨端实机回归验收：macOS、Windows、iOS、iPad 与真实墨水屏设备。
- [x] 补充 Companion 在未启用 Waitforit 主题（Default / Minimal 主题下）独立运行的降级 E2E 回归测试。

---

## 三、明确不做清单（Non-Goals）

为守住 Waitforit「纸墨静书 / Tufte 边注 / 离线零依赖」的核心边界，以下来自参考项目的方向**明确不做**：

1. **不做 Word 式常驻文档格式化工具栏与交互式表格编辑器**（`obsidian-pagewise`）：破坏阅读沉静感，且插件 API 维护面过大。
2. **不做滚动阅读视图中的 A4 灰底纸张分页**（`obsidian-pagewise`）：与 Waitforit「连续边注滚动 + 水平翻书阅读器」双范式冲突。
3. **不做多色盘皮肤库、彩虹文件夹/标题、玻璃拟态、壁纸背景或上百个 Style Settings 开关**（`AnuPpuccin` / `obsidian-baseline` / `obsidian-border` / `Blue-Topaz_Obsidian-css`）：纸色微调严格留在 `snippets/wf-paper-tints.css`。
4. **不在 Companion 阅读器里做独立 Sepia/Cream 调色盘、亮度遮罩或私有 Capacitor 状态栏隐藏**（`obsidian-md-reader`）：纸墨色彩主权归主题，移动端安全区走标准 CSS。
5. **不往 `theme.css` 继续塞入 Base64 字体，也不妥协 `!important`、`:has()`、`225 KiB` 与禁用术语等自动化门禁**。
6. **不做任何 AI / LLM 功能**（摘要、问答、自动标签）：违反零网络原则，也会打破沉静感。（本主题与插件服务 AI 生成的文档的*阅读*，而不集成 AI。）
7. **不自建同步、账号或社交功能**：同步交给 Obsidian Sync 或用户自己的方案。
8. **不做游戏化**：没有连胜、打卡、成就、阅读排行。
9. **不再扩展草地 / WebGL 氛围效果**：保持现状不变。
10. **不在主题核心中新增功能**：新能力一律放进 snippet 或 Companion。
11. **不做出版方向**：EPUB 导出、竖排阅读器、出版流水线、文献笔记自动汇总、写作摘录面板、温书。（2026-12-11 评估后撤销：这些服务的是少数「写书」用户，偏离通用定位。现有的 HTML 书导出与 `publish.css` 导出保持原样、不再投入。）

---

## 四、验收与维护规范

- 任何涉及样式、脚本或契约的改动后，在主题仓执行 `npm run verify:all`（或在各自仓库执行 `npm run check && npm run lint:self-test` / `npm test`）。
- 每个里程碑完成或发版时，同步勾选本文档任务状态并更新顶部「基线快照」。

---

## 五、下一阶段方向（N 系列 · 2026-12-11 立项，尚未开发）

### 定位

**面向「每天要读大量 Markdown 的 Obsidian 用户」**：读 AI 生成长文的、做双链知识库的、剪藏阅读的。「书」只是其中一种内容形态，不再是产品中心。一句话：**让 Obsidian 里的长文与链接网络，读起来像整理过的印刷品。**

- **主题**的审美有取向（零圆角、纸墨），价值靠「对各种内容类型的覆盖」来支撑，而不是靠「像一本书」。
- **插件**的功能不依赖这套审美，在任何主题下都应对任何用户有用（延续「独立运行降级」测试）。
- **判断标准**：一个功能是否把双链 / Bases / Canvas / Properties 变得更好用，而不是另造一套。

### N1. 夯实（Theme `1.5.0` · Companion `0.7.1`）

- [x] 修正文档漂移：README 与 PRODUCT.md 中的 snippet 数量（4 → 9）与预设数量（4 → 6）。
- [x] Companion `main.js` 开启 `minify`（`0.7.0` 含 Zen Mode 未压缩为 `808 KiB`，压缩后 `491.28 KiB`），设定体积预算 `main.js <= 550 KiB`、`styles.css <= 120 KiB`，并将冷启动解析耗时纳入 `test:bench` 门禁。
- [x] 拆分超长文件（`navigation.ts`、`main.ts`、`bookshelf-view.ts`、`gestures.ts`，全部拆至 `< 900` 行），按功能模块组织。
- [x] Theme 字体按实际字形重新子集化，留出 `12.01 KB` 预算余量（`theme.css` `221.49 KB → 212.99 KB / 225 KB`；**只留作余量，不拿来加功能**）。
- [ ] 跨端实机回归（macOS、Windows、iOS、iPad、墨水屏）并留存记录（见 [`test-vault/QA-MATRIX.md`](./test-vault/QA-MATRIX.md)）。

### N2. Canvas 与 Bases（Theme `1.6.0` · Companion `0.8.0`）

- [x] 主题：补完 Canvas 卡片、连线、分组、文本卡的排版（现仅零星规则，是最大缺口）。
- [x] 主题：补齐 Bases 表格 / 卡片 / 列表三种视图的排版（现仅表头悬停与移动端修复）。
- [x] 插件：新增 `canvas:` 阅读来源，按连线与位置把 Canvas 展开为连续文档（复用现有 `moc:` / `folder:` 虚拟书与阅读器）。
- [x] 插件：提供 Bases 驱动书架的示例 `.base`，自绘书架作为「封面视图」。
- [x] `test-vault` 补 Canvas / Bases 专属样本与视觉回归。

### N3. 双链边注（Companion `0.9.0`）

- [x] **反链边注**：宽屏下在右侧边注栏静默显示「哪些笔记提到了本段 / 本标题」及上下文片段，面向**任意笔记**（复用「书末关联提及」与钉住引用卡的渲染、悬停预览）。
- [x] **出链预览边注**：可选地把 `[[链接]]` 目标笔记的首句挂到边注栏（只读、可折叠）。
- [x] **AI 引用识别**：识别 `[1]` + 文末参考列表等常见格式并转为边注（现已支持脚注转边注）。
- [x] **AI 长文阅读**：目录轨道与续读在 Reading View / Live Preview 对任意笔记默认可用；在 `test-vault/10-stress` 补 AI 风格样本（大表格、长代码块、超长标题链）。
- [x] 默认安静、可整体关闭。

### N4. 笔记写入策略（Companion `1.0`）

现状：插件对用户已有笔记的写入仅一处——阅读标注经 `vault.process` 把脚注 `[^r-N]` 写进原文（`src/reader/reading-annotations.ts`）；其余导出均为新建文件。

新增设置项「笔记写入策略」，三档：

| 档位 | 行为 | 适合 |
| :--- | :--- | :--- |
| **只读** | 绝不修改任何已有文件；标注、书签、进度、书架存插件数据，标注靠引用原文的锚点定位，原文变动时尽力重新匹配 | 担心插件改文件、同步 / Git 流程敏感的用户 |
| **旁路文件** | 只**新建**独立文件（如 `书名.annotations.md`），不动原文 | 想让数据落在 Vault、又不碰原笔记 |
| **写入笔记** | 现行为：标注写入原文脚注，阅读状态写入 frontmatter（`wf-*`） | 要求数据完全可移植 |

- [x] **前置技术验证**：基于 `anchors.ts` 与 `anchors.test.mjs`，量化「只读」档下原文被编辑后标注重新定位的成功率，达到 `20/20 (100.0%)`。
- [x] 新用户默认「只读」；**已有用户升级后保持其当前行为**，不静默改变。
- [x] 提供迁移命令（迁移前备份 `data.json`），并去掉 `MAX_BOOK_RECORDS = 300` 上限（仅在可行的档位下）。
- [x] 验收：自动化 0 写入断言 + macOS Obsidian 1.15.1 真机实测验证通过。

> 若前置验证很快通过，N4 可提前与 N2 并行。

### N 系列成功指标

- Companion `main.js <= 550 KiB`；Theme 保持 `>= 12 KiB` 预算余量。
- Canvas / Bases 有专属样本且通过视觉回归。
- 在非书籍笔记中即可使用反链边注。
- 「只读」档对原文的写入次数为 `0`（有自动化断言）。
- 每个大版本在五类设备上完成手工回归并记录。
