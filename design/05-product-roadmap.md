# Waitforit 下一阶段产品规划（`Theme 1.2+` & `Companion 0.4+ → 1.0+`）

> **文档定位**：面向 `obsidian-waitforit-theme`（主题）与 `obsidian-waitforit-companion`（专属伴生插件）的下一阶段产品路线图——以**「静谧数字书房与纸墨出版工坊」**为顶层愿景，采用**「顶层打开、分期收口（Route C）」**的工程推进节奏，包含全盘参考功能取舍矩阵与可追溯产品需求账本。
> **上游与关联文档**：[`design/01-theme-roadmap-and-decisions.md`](./01-theme-roadmap-and-decisions.md)（Q1–Q16 设计北极星）、[`design/04-ecosystem-gap-and-roadmap.md`](./04-ecosystem-gap-and-roadmap.md)（Milestone 1–3 已全部闭环基线）、[`design/06-technical-roadmap.md`](./06-technical-roadmap.md)（配套技术演进规划）、[`docs/01-feature-catalog.md`](../docs/01-feature-catalog.md)、[`docs/03-theme-specs-and-boundaries.md`](../docs/03-theme-specs-and-boundaries.md)、[`docs/05-pagination-engine-reference.md`](../docs/05-pagination-engine-reference.md)、[`docs/adr/0001-companion-plugin-split.md`](../docs/adr/0001-companion-plugin-split.md)。
> **追溯约定**：本阶段产品需求采用独立稳定编号——`WRT-*`（执笔与静心写作）、`ANN-*`（批注与知识沉淀）、`SHF-*`（书架与阅读导航）、`RDR-*`（沉浸阅读与媒体体验）、`BKC-*`（合编成书与知识编织）、`PUB-*`（排印输出与体面发布）、`THM-*`（主题排印与官方 Snippets）、`REL-*`（配置收口、演示库与社区上架），不与 `04` 文档已闭环编号冲突。

---

## 一、现状拐点与双仓产品定位升级（2026-12-03 基线）

[`design/04-ecosystem-gap-and-roadmap.md`](./04-ecosystem-gap-and-roadmap.md) 所规划的 Milestone 1–3（17 项核心任务）已全部闭环，且双仓实际交付已大幅超越初版蓝图：

| 仓库 | 当前版本 | 已交付核心能力基线 | 关键转折与战略判断 |
| :--- | :---: | :--- | :--- |
| **`obsidian-waitforit-theme`** | `1.1.6` | 纸墨令牌、居中 `41rem` 版心与宽屏外挂边注道（含独立图注右浮）、`ET Book` + 书宋/文楷三声部、无框题词/Callout/三线表、六色矿物墨高亮、Bare Chrome / Focus Mode / E-Ink、A4 打印、`publish.css`、Style Settings（34 项 / 4 预设）、`.cards` 卡片网格、5 类社区插件适配、瞬态浮层纸墨化 | `theme.css` 已达 **`237.05 / 240 KB`**（仅余 `2.95 KB`），Style Settings **`34 / 35`**，`:has()` **`6 / 8`**。<br>主题本体已接近视觉完成态，后续应**收口核心、守住体积与克制边界，将非普适扩展下沉为官方可选 `snippets/`**。 |
| **`obsidian-waitforit-companion`** | `0.3.4` | WebGL2 活态草地 `Meadow`、长文顶底纸光渐隐、阅读视图 `[^1]` 自动转 Tufte 编号边注 + LP 非激活行脚注投影、CSS 多栏横向翻书引擎（含拟真卷页 `curl`/覆盖 `cover`、文本锚点保位、双链连续阅读、跨章搜索、触控手势）、左侧墨迹目录轨（Dock 波浪交互 + 悬停摘要预览）、双端 PDF 式高亮/下划线/笔记批注（`[^r-N]`） | 插件已从早期“草地 + 边注 + 渐隐”小工具成长为完整深读引擎，但若仅止步于“深读与批注”，会把自身限制在纯消费端，与 Obsidian 用户的日常写作、整理、合编与输出脱节。 |

### 统一北极星：「静谧数字书房与纸墨出版工坊（Quiet Digital Study & Editorial Bookcraft Studio）」

结合 **读写双核** 与 **Note-to-Book 编辑出版工坊** 的产品定位，**Theme 负责书房的纸墨空间与排印语法，Companion 坚守「Waitforit 专属伴生插件」定位**（不做泛化跨主题独立工具），共同构成书房里的整套桌案工具，支撑 **四大产品支柱**：

1. **支柱 1 · 执笔与静心写作（Quiet Writing Sanctuary）**
   - 边注写作流（Live Preview 一键插/改 `[^1]` 脚注与 `> [!margin]` 眉批）、沉浸执笔模式（打字机居中滚动 + 段落/句子柔光聚焦 + 极简写作节律提示）、左侧墨迹目录轨升级为“写作结构仪”。
2. **支柱 2 · 展卷深读与眉批（Deep Reading & Marginalia）**
   - 横向翻书与拟真卷页、批注总览抽屉、一键导出书摘、书架续读、书签/进度拖拽、`Aa` 浮层、书末牌记、图片/Mermaid 纸墨 Lightbox。
3. **支柱 3 · 化零为整与合编成书（Bookcraft & Synthesis）**
   - 文件夹 / MOC 合编成书（Virtual Book / Anthology：将多篇原子笔记作为一本连续多章的书翻阅、全局检索、统一目录进度与汇总批注）、边注道双链对照（Marginalia Reference）与书末关联提及。
4. **支柱 4 · 排印输出与体面发布（Editorial Publishing & Export）**
   - 单篇或虚拟合集精排导出（带 Tufte 边注、题词、三线表、目录与牌记的印刷级 PDF 讲义 / 独立单文件静态 HTML 书页，零 LaTeX/Pandoc 门槛）+ `publish.css` 专栏化出版。

### 反膨胀过滤网（Anti-Bloat Filter）

顶层格局打开后，一切新能力仍必须同时穿过四维过滤网：
**`静心（Calm）× 排印（Editorial）× 思想对话（Marginalia）× 成书（Bookcraft）`**。凡不服务于写、读、批、编、印一体的功能一律克制。

---

## 二、`repos/` 13 个参考项目全盘横向盘点与取舍矩阵

结合 [`docs/01-feature-catalog.md`](../docs/01-feature-catalog.md) 所收录的 9 个参考主题/布局库，以及 `repos/obsidian-md-reader`、`repos/obsidian-pagewise`、`repos/tufte-css`、`repos/waitforit-theme` 的机制特征，按 8 大能力域逐一明确「已覆盖 / 值得吸收与超越 / 拆为 Snippet / 明确克制不做」：

| 能力域 | 已覆盖能力 | 值得吸收与超越（对齐四大支柱） | 拆为独立 Snippet（不占主题本体） | 明确克制不做（违背设计北极星） |
| :--- | :--- | :--- | :--- | :--- |
| **1. 工作区与框架**<br>*(Baseline / Minimal / Velocity / Border)* | Bare Chrome、淡墨余影、Focus Mode、瞬态组件纸墨化、Canvas 留白 | • 窄窗口（`<800px`）侧栏自动收敛与轻量状态提示（`Velocity`）<br>• 独立 Pop-out 窗口与跨亮暗毛玻璃透底兜底（`Minimal` / `Baseline`） | — | • 多工作区卡片/圆角边框骨架（Classic / Cards / Cupertino）<br>• 彩虹目录树（Rainbow Folders）<br>• 重绘系统原生窗口三键 |
| **2. 页面与块级布局**<br>*(MCL / Minimal / Baseline / Velocity)* | `@container` 居中版心 + 宽屏边注道、`table-wide` / `img-wide` / `fullwidth` / `cards` | • `cssclasses` 单页豁免机制 `:not(.override)`（`Velocity`，防止辅助类冲突）<br>• Obsidian 原生 **Bases** 进阶视图适配（如 `.bases-plain` 隐藏嵌入工具栏、卡片与三线表细节同步） | • `[!multi-column]` 多栏布局（`MCL`）<br>• `[!blank]` 透明容器、`[!infobox]` 维基信息框（`ITS`） | • 纯 CSS 伪看板（Pseudo-Kanban）与花哨时间线（已有 Kanban 插件纸墨适配） |
| **3. 排版、边注与写作**<br>*(Tufte / Things / Velocity / Border)* | 三声部字体、防伪斜、三态线型链接、Booktabs、无框题词/Callout、六色矿物墨、自动边注 + LP 脚注投影 | • **学术数学环境 `[!math]`**（定理/引理/证明块，参考 `Velocity`，契合 Tufte 学术基因）<br>• 标题内加粗光学字重叠加（`--bold-modifier`）与细部微排版对齐<br>• **超越参考主题（支柱 1）**：在 Companion 中提供**边注快捷写作流**（一键插/改 `[^1]` 与 `> [!margin]`）、**打字机居中滚动 + 段落柔光聚焦**、LP `[^r-N]` 批注回看 | • **克制版语义复选框**（仅 4–6 个纯纸墨几何态：进行中 `/`、取消 `-`、推迟 `>`、疑问 `?`，无彩色涂抹） | • 20+ 彩色 Emoji 替代复选框与对话气泡（`Blue Topaz` / `Things`）<br>• 编辑器左侧彩色行指示条 |
| **4. 图片与媒体**<br>*(Minimal / Baseline / ITS / MCL)* | `#full` 全宽、宽屏默认图注右浮 + `.wf-caption-inline`、`#invert` / `#blend` 滤镜 | • **纸墨 Lightbox 看图与 Mermaid 放大**（Companion：点击图片或大型 Mermaid 流程图全屏查看、滚轮/双指缩放、`Esc` 退出） | • 连续图片自动画廊（Image Grid，避免消耗主题 `:has()` 配额）<br>• 图片尺寸/比例微语法（`ITS`） | • Notion 风顶部大图 Banner + Emoji 图标叠放（破坏书页克制感，且重度依赖 `:has()`） |
| **5. 翻书阅读引擎**<br>*(MD Reader / Pagewise)* | 单/双页多栏分页、卷页/覆盖动画、文本锚点保位、TOC/墨迹轨、跨章搜索、双链内跳、触控手势 | • **书架与续读面板（Shelf / Continue Reading）**：聚合最近阅读记录 + 进度条一键续读<br>• **显式书签 + 进度条拖拽预览 + 章节步进（`Shift+←/→`）**<br>• **页内 `Aa` 快速外观浮层**与**动态剩余阅读时间**<br>• **书末牌记（Colophon）**：统计、导出书摘、反链出口<br>• **超越参考插件（支柱 3）**：支持 **文件夹 / MOC 虚拟合编成书（Virtual Book）**，将碎片笔记合编为连续多章书籍 | — | • `Pagewise` 纵向 A4 模拟纸页视图（与现有长文纵向 + 横向翻书 + A4 打印重叠）<br>• 短期不做重型 `.epub` / `.fb2` 格式转换器（维持纯 Markdown 创作与深读核心） |
| **6. 批注与知识沉淀**<br>*(Waitforit 原创 + MD Reader 2.0 + Pagewise)* | 双端高亮/下划线/笔记（`[^r-N]`）、六色矿物墨、选区浮条与右键菜单 | • **批注总览抽屉（Annotations Index）**：按章节/六色筛选、一键跳回原页或源码行、就地编辑/删除<br>• **一键导出书摘笔记（Export Digest）**：整理为带双链回跳的标准 Markdown 摘录页（支持单篇与合编书籍）<br>• **书末关联提及（Linked Mentions）**与**边注道双链对照（Marginalia Reference）** | — | • 引入私有 JSON 批注数据库（必须坚持 100% 落盘标准 Markdown 文本与脚注，绝不锁定用户数据） |
| **7. 色彩与配置体系**<br>*(Baseline / AnuPpuccin / Minimal / Border)* | 纸墨令牌、低色度 OKLCH 矿物墨、E-Ink、34 项双语 Style Settings、4 预设 | • 厘清 **Theme Style Settings vs Companion 设置**的重叠项（字体、专注模式、E-Ink），确立单一事实源与面板提示<br>• 严守 Theme Style Settings `<= 35` 项上限 | • **扩展纸墨调色包**（如古宣纸、淡竹青、柔灰夜纸等，仿 `AnuPpuccin` 独立 Snippet，不占主体体积） | • OKLCH 彩虹滑块引擎（`Colorist`）与上百项调色开关 |
| **8. 生态、跨端与分发**<br>*(Obsidian 官方市场规范)* | iOS/移动端手势与排版、A4 打印、`publish.css`、5 款社区插件适配 | • **双仓正式上架 Obsidian 官方社区市场（1.0 里程碑）**：配套中英 Showcase Vault、市场预览图与轻量引导<br>• **超越常规主题（支柱 4）**：支持 **单篇/虚拟合集精排导出（独立单文件 HTML 书页 / 印刷级 PDF 讲义）**，并打磨 `publish.css` 专栏出版 | • 低频第三方插件皮肤按需以 Snippet 交付 | • **不做泛化跨主题独立适配**（保持 Companion 专属 Waitforit 一体化设计）<br>• 不在主题本体无限堆砌几十个第三方插件的兼容 CSS |

---

## 三、分阶段产品路线图（采用 Route C：顶层打开、分期收口）

> **推进原则**：顶层视野融合读写双核与出版工坊，但工程执行拒绝多线散焦——**技术底座先预留 `BookSource`、`src/editor/`、批注 IR 与 `bookId` 等扩展接缝，产品交付则一阶段专注收口一个核心闭环**。

### Phase A（近期 · `Theme 1.2` + `Companion 0.4`）：聚焦收尾支柱 2（深读与批注闭环）& 主题减重扩展

> **阶段目标**：把手头已成型的“翻书 + 批注”收束为顺手、可沉淀产出的完整闭环；同时完成主题减重并建立官方 `snippets/` 扩展机制，不额外加塞写作或合编功能。

1. **批注回收与导出闭环（Companion）**
   - **批注总览抽屉（`ANN-01`）**：侧边/浮层抽屉按章节展示全部高亮、下划线与 `[^r-N]` 笔记，支持按 6 色矿物墨 + 纯铅笔灰过滤，点击直达翻书页或源码行，支持就地改色/编辑/删除。
   - **一键导出书摘笔记（`ANN-02`）**：将整篇或选中批注整理为结构化 Markdown 书摘（含书名属性、章节标题、原句引用、批注正文与 `[[来源#标题]]` 回链），落盘至可配置目录。
2. **阅读导航与沉浸体验完善（Companion）**
   - **书架与一键续读（`SHF-01`）**：基于已有的 `readingPositions` 与指定阅读目录生成极简书架视图，展示最近阅读、进度百分比与批注计数，支持“继续上次阅读”。
   - **显式书签、进度条拖拽与章节步进（`SHF-02`）**：支持页内打书签/跳书签；底部进度条支持拖拽预览目标页与章节名；支持 `Shift+←/→` 按目录章节步进。
   - **页内 `Aa` 快速外观浮层（`RDR-01`）**：不退出翻书视图即可实时调整字号倍率、单/双页模式、翻页风格（`curl` / `cover`）与动效开关。
   - **书末牌记（`RDR-02`）**：到达末页时展示克制的排版牌记（字数/页数/批注统计 + 一键导出书摘 + 返回书架或退出阅读器入口）。
   - **图片与 Mermaid 纸墨 Lightbox（`RDR-03`）**：翻书与阅读视图下点击图片或 Mermaid 图表全屏展开查看，支持双指/滚轮缩放与 `Esc` 关闭。
3. **主题精修与官方 Snippets 体系（Theme）**
   - **核心排印补齐（`THM-01`）**：新增 `[!math]` 学术定理/引理/证明块、`cssclasses` 单页豁免类 `:not(.override)`、Bases `.bases-plain` 等进阶细节。
   - **官方可选 `snippets/` 上线（`THM-02`）**：随主题仓库提供开箱即用的轻量扩展片段（首期：`wf-multi-column.css` 多栏、`wf-semantic-checkboxes.css` 克制纸墨复选框、`wf-paper-tints.css` 扩展纸色包），并验证 `publish.css` 减重效果。

---

### Phase B（中期 · `Theme 1.3` + `Companion 0.5–0.8`）：切入支柱 1（静心写作）+ 支柱 3 核心（合编成书）+ 社区 1.0 上架

> **阶段目标**：补齐执笔写作流与 MOC/文件夹合编成书，形成“写—读—批—编”完整闭环，同时统一双仓配置并完成 Obsidian 官方社区市场 1.0 上架。

1. **支柱 1 · 执笔与静心写作（Companion）**
   - **边注快捷写作流（`WRT-01`）**：在 Live Preview 中提供命令/快捷键一键插入 `[^n]` 脚注或 `> [!margin]` 眉批，并支持在右侧边注区就地弹窗/内联编辑脚注定义，写完自动归位正文光标。
   - **沉浸执笔模式（`WRT-02`）**：提供打字机居中滚动（Typewriter Scroll）、当前段落/句子柔光聚焦（非激活段淡墨退让）及极简写作节律提示，与 `Bare Chrome` / `Meadow` 深度协同。
   - **墨迹目录轨写作结构仪（`WRT-03`）**：在编辑态复用左侧墨迹轨展示各章节篇幅比例与当前写作位置，支持长文结构快速扫视与跳转。
2. **支柱 3 核心 · 合编成书与知识串联（Companion）**
   - **文件夹 / MOC 虚拟合编成书（`BKC-01`）**：支持将指定文件夹或包含章节双链的 MOC 笔记作为一本连续多章的“虚拟书籍”在 Book Reader 中打开——统一生成跨文件 TOC、全局页码与进度百分比、跨章搜索及整册批注汇总导出。
   - **书末关联提及（`ANN-03`）**、**LP `[^r-N]` 批注回看增强（`ANN-04`）** 与 **动态剩余阅读时间估算（`SHF-03`）**。
3. **双仓配置统一与社区市场上架（Both）**
   - **配置单一事实源收口（`REL-01`）**：厘清字体预设、专注模式、E-Ink 状态在 Theme Style Settings 与 Companion 设置页之间的归属与联动提示。
   - **中英双语 Showcase Vault 与市场资产（`REL-02`）**：构建覆盖静心写作、Tufte 边注、数学块、`.cards`、翻书+批注、MOC 合编成书、A4 打印的完整演示库与 16:9 预览资产。
   - **Obsidian 官方社区市场双仓上架（`REL-03`）**：完成 `Waitforit` 主题与 `Waitforit Companion` 插件的官方市场 PR 提交与审核闭环。

---

### Phase C（远期 · `1.0+`）：完善支柱 3 与支柱 4（出版输出）及按需探索

> **阶段目标**：打通“成书之后体面输出”，让书房里的作品与批注可直接沉淀为出版级读物，并按真实社区反馈决定扩展边界。

1. **支柱 3 深化 · 边注道双链对照（`BKC-02`）**：写作或深读时，支持将引用到的双链笔记摘录优雅钉在右侧边注道作对照参考，减少频繁分屏与切标签。
2. **支柱 4 · 精排出版输出与专栏化**：
   - **单篇与虚拟合集精排导出（`PUB-01`）**：基于标准 Markdown 与批注结构，一键导出带 Tufte 边注、题词、三线表、目录与牌记的**独立单文件静态 HTML 书页**或**印刷级 PDF 讲义**（零 LaTeX / Pandoc 配置门槛）。
   - **Obsidian Publish 纸墨专栏交互增强（`PUB-02`）**：为 Publish 静态站点提供轻量可折叠边注与目录轨的官方外挂片段。
3. **按真实社区反馈解锁的探索方向**：
   - 评估是否引入轻量本地 `.epub` / `.txt` → Markdown 转换管线；
   - 针对 iPad 分屏 + 外接键盘 / Apple Pencil 深读与批注做专项人体工学打磨。

---

## 四、可追溯产品需求账本（Traceable Product Backlog）

> 状态图例：`[ ]` 待规划实施 · `[~]` 进行中 · `[x]` 已完成 · `[-]` 暂缓/取消

| 任务编号 | 状态 | 所属仓库 | 优先级 | 所属阶段 | 需求目标与用户价值 | 前置技术依赖（见 `06`） | 完成定义（DoD） |
| :--- | :---: | :--- | :---: | :---: | :--- | :--- | :--- |
| **ANN-01** | `[ ]` | `companion` | P0 | Phase A | **批注总览抽屉（Annotations Index）**：按章节汇总高亮、下划线与 `[^r-N]` 笔记，支持按 6 色矿物墨筛选、跳转与就地编辑/删除 | `ARC-02`, `CSS-01` | Book Reader 与 Reading View 均可一键呼出，筛选/跳转/编辑/删除与 Markdown 源码双向同步 |
| **ANN-02** | `[ ]` | `companion` | P0 | Phase A | **一键导出书摘笔记（Export Digest）**：将整篇或选中批注整理为带章节结构与 `[[来源#标题]]` 回链的标准 Markdown 笔记 | `ARC-02` | 输出笔记无私有格式锁定，不覆盖已有无关笔记，支持自定义保存目录 |
| **SHF-01** | `[ ]` | `companion` | P0 | Phase A | **书架与一键续读（Shelf & Continue Reading）**：聚合最近阅读记录与指定目录书籍，展示进度条并一键续读 | `DAT-01`, `ARC-01` | 复用 `readingPositions`，重命名/删改自动同步，支持过滤与“继续上次阅读”命令 |
| **SHF-02** | `[ ]` | `companion` | P1 | Phase A | **显式书签、进度条拖拽与章节步进**：支持页内书签、`Shift+←/→` 按章步进及底部进度条拖拽预览 | `ARC-01`, `DAT-01` | 拖拽松手后支持一步回退（`Alt+←`），书签基于文本锚点重排不丢位 |
| **RDR-01** | `[ ]` | `companion` | P1 | Phase A | **页内 `Aa` 快速外观浮层**：在翻书底栏就地调节字号、单/双页、翻页风格与动效开关 | `ARC-01`, `CSS-02` | 修改实时生效且不丢失当前文本锚点页位，窄屏以底部 sheet 呈现 |
| **RDR-02** | `[ ]` | `companion` | P2 | Phase A | **书末牌记（End-of-Book Colophon）**：末页展示统计信息、导出书摘、返回书架与退出阅读器出口 | `ANN-02`, `SHF-01` | 样式遵循 Waitforit 书籍牌记排印，不破坏末页分页计算 |
| **RDR-03** | `[ ]` | `companion` | P1 | Phase A | **图片与 Mermaid 纸墨 Lightbox**：点击图片或 Mermaid 图表全屏缩放查看，`Esc`/点击遮罩退出 | `CSS-01` | 不拦截普通翻页点击误触，支持滚轮/双指缩放，`e-ink` 下无阴影 |
| **THM-01** | `[ ]` | `theme` | P1 | Phase A | **主题核心排印补齐**：新增 `[!math]` 学术块、`:not(.override)` 单页豁免及 Bases 进阶细节 | `BUD-01`, `BUD-02` | `theme.css <= 225 KB`、零 `!important`、`:has()` 不超 `8`、Style Settings 不超 `35` |
| **THM-02** | `[ ]` | `theme` | P1 | Phase A | **官方可选 `snippets/` 体系上线**：提供多栏布局、克制纸墨复选框、扩展纸色包等独立片段 | `BUD-04` | 与主题本体完全解耦，零外链 URL，附带中英启用说明 |
| **WRT-01** | `[ ]` | `companion` | P0 | Phase B | **边注快捷写作流（Marginalia Authoring）**：Live Preview 一键插入 `[^n]` / `> [!margin]` 并支持右侧就地编辑定义 | `ARC-03` | 不破坏 CM6 光标与撤销栈，写完可一键回到正文继续输入 |
| **WRT-02** | `[ ]` | `companion` | P1 | Phase B | **沉浸执笔模式（Writer's Focus）**：打字机居中滚动 + 当前段落/句子柔光聚焦 + 极简写作节律提示 | `ARC-03`, `CTR-01` | 与 `Bare Chrome` / `Meadow` / `E-Ink` 无缝协同，无输入延迟或 IME 组合输入错位 |
| **WRT-03** | `[ ]` | `companion` | P2 | Phase B | **墨迹目录轨写作结构仪**：编辑态在左侧墨迹轨可视化各章节篇幅比例与当前写作位置 | `ARC-03` | 复用现有墨迹轨 DOM 与性能预算，大文件编辑无卡顿 |
| **BKC-01** | `[ ]` | `companion` | P0 | Phase B | **文件夹 / MOC 虚拟合编成书（Virtual Book）**：将文件夹或 MOC 双链目录作为连续多章书籍在 Book Reader 中翻阅、搜索与批注 | `ARC-01`, `ARC-02`, `DAT-01` | 统一 TOC、跨文件跳页、全文批注可按章节汇总导出，支持单篇回源编辑 |
| **ANN-03** | `[ ]` | `companion` | P1 | Phase B | **书末关联提及（Linked Mentions）**：在翻书末页展示当前笔记的 Backlinks 片段卡片，点击可连续翻开 | `ARC-01` | 复用 Waitforit 发丝线卡片美学，无反链时自动隐藏不留空块 |
| **ANN-04** | `[ ]` | `companion` | P1 | Phase B | **Live Preview 批注回看增强**：打通编辑态下 `[^r-N]` 批注旁注与高亮的跳转/编辑连贯性 | `ARC-02`, `ARC-03` | 写作时点击 `[^r-N]` 或旁注可直接定位定义或原句 |
| **SHF-03** | `[ ]` | `companion` | P2 | Phase B | **动态剩余阅读时间估算**：基于用户实际翻页速度在状态栏展示剩余分钟数，可独立隐藏 | `DAT-01` | 翻页样本不足时不显示误导估算，E-Ink/极简底栏可一键隐藏 |
| **REL-01** | `[ ]` | `both` | P0 | Phase B | **双仓配置边界与字体单一事实源收口**：明确 Theme Style Settings 与 Companion 设置的主从与引导提示 | `CSS-02`, `CTR-01` | 用户不再困惑“两处都能设字体该调哪边”，文档与 UI 文案一致 |
| **REL-02** | `[ ]` | `both` | P1 | Phase B | **中英 Showcase Vault 与市场发布资产**：构建覆盖写/读/批/编/印全能力的演示库、双语手册与预览图 | — | 新用户 3 分钟内可通过演示库完整体验 Waitforit 书房工作流 |
| **REL-03** | `[ ]` | `both` | P0 | Phase B | **Obsidian 官方社区市场双仓上架**：提交 `obsidian-waitforit-theme` 与 `obsidian-waitforit-companion` 社区 PR | `CTR-01`, `CTR-02`, `TST-01` | 通过官方主题与插件审核全量规则，CI 与 Release 产物自动校验通过 |
| **BKC-02** | `[ ]` | `companion` | P1 | Phase C | **边注道双链对照（Marginalia Reference）**：写作或深读时在右侧边注道优雅钉住参考笔记片段卡片 | `ARC-01`, `ARC-03` | 宽屏下不挤占正文主列，支持快速切换/取消固定 |
| **PUB-01** | `[ ]` | `both` | P1 | Phase C | **单篇与虚拟合集精排导出**：一键导出带 Tufte 边注、题词、三线表与牌记的独立静态 HTML 书页或印刷级 PDF 讲义 | `EXP-01` | 零 LaTeX/Pandoc 依赖，离线可读，中英混排与矿物墨高亮保真 |
| **PUB-02** | `[ ]` | `theme` | P2 | Phase C | **Obsidian Publish 专栏交互增强**：为 Publish 静态站点提供轻量可折叠边注与目录轨官方片段 | `BUD-03`, `BUD-04` | 不拖慢首屏加载，保持纸墨一致视觉 |

---

## 五、明确的非目标清单（Non-Goals / 反膨胀护栏）

为防止产品在扩大格局后偏离 Waitforit 的设计北极星，以下事项明确列入 **不做清单**：

1. **不做跨主题泛化改造**：Companion 坚持作为 **Waitforit 专属伴生插件**，不为了兼容外部主题而编写冗余的通用覆盖层或妥协纸墨视觉语言。
2. **不做重型项目管理与 AI 侧栏堆砌**：不引入甘特图、多维数据库后台或内置 AI 聊天窗口，守住“静心写、读、批、编、印”的纯正书房定位。
3. **不做重型多工作区骨架**：不引入 `Cards` / `Border` / `Cupertino` 等悬浮圆角面板骨架或彩虹目录树，守住连续纸面 + 裸框架 + `1px` 发丝线纪律。
4. **不做彩虹调色引擎与花哨图标**：不引入 OKLCH 全色相彩虹滑块，不在主题本体加入 20+ 彩色 Emoji 复选框或对话气泡。
5. **不做 Notion 风顶部 Banner 叠放**：破坏书籍留白感且过度消耗 `:has()` 性能预算。
6. **不做纵向 A4 模拟纸页视图（Pagewise 路线）**：Waitforit 已具备“长文纵向自然流 + 横向拟真翻书 + A4 双栏/单列打印”，不再叠加第四种分页形态。
7. **不做私有非 Markdown 批注或书籍数据库**：所有高亮、下划线、笔记与虚拟书籍目录必须 100% 基于标准 Markdown 文本与脚注 `[^r-N]`，确保离开插件后笔记仍完整可读、可迁移。
8. **不突破主题硬性红线**：任何情况下不突破 `theme.css <= 240 KB`（`250 KB` 社区硬上限安全线）、`:has() <= 8`、`!important = 0` 与 Style Settings `<= 35` 项的克制约束。
