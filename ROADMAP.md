# Waitforit 演进路线图（Theme + Companion）

> **单一真相源（Single Source of Truth）**：本文档统筹 [`obsidian-waitforit-theme`](./README.md) 与 [`obsidian-waitforit-companion`](../obsidian-waitforit-companion/README.md) 的后续开发、设计与发版推进，按 **30% 短期收口 + 70% 中期演进** 编排。

---

## 基线快照（2026-12-09）

- **当前版本**：
  - `obsidian-waitforit-theme`：`1.4.0`（已发布至远端）
  - `obsidian-waitforit-companion`：`0.6.0`（已发布至远端）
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

- [ ] 按 Obsidian 官方审核清单完成 **Community Themes** 与 **Community Plugins** 正式提交 PR 与审查响应。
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

---

## 四、验收与维护规范

- 任何涉及样式、脚本或契约的改动后，在主题仓执行 `npm run verify:all`（或在各自仓库执行 `npm run check && npm run lint:self-test` / `npm test`）。
- 每个里程碑完成或发版时，同步勾选本文档任务状态并更新顶部「基线快照」。
