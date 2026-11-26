# `Waitforit` 可迭代工程方案

> 上游设计契约：[`01-theme-roadmap-and-decisions.md`](./01-theme-roadmap-and-decisions.md) · 术语：[`GLOSSARY.md`](../GLOSSARY.md) · 决策记录：[`docs/adr/`](../docs/adr/)
>
> 本文回答三个问题：**怎么切迭代**、**每轮怎么验收**、**哪些风险必须先用 Spike 证伪**。最后一节是对整体设计的二次 Review（遗漏项清单）。

---

## 0. 工程原则

1. **每轮迭代都产出一个可安装、可日用的 `theme.css`**（垂直切片，而不是先写完所有 token 再写组件）。I1 结束时你就应该能把它当日常主题用。
2. **高风险先 Spike，后铺量**：凡是“纯 CSS 在 CM6 里能不能稳定做到”的问题，先用最小原型 + 实机验证，证伪失败再改设计，而不是写完 2000 行再发现。
3. **Fixture Vault 即契约测试**：每个组件都有一篇固定的样张笔记；“做完”= 样张在规定矩阵下截图通过。
4. **默认即完全体**：不装 Style Settings / Companion Plugin 时就是推荐形态；所有开关都是“关掉某个默认行为”。
5. **预算硬卡**：`theme.css` ≤ 250 KB（含 Base64 字体）、`:has()` 使用点 ≤ 8 处且全部带注释、`!important` = 0、Style Settings ≤ 35 项。CI 自动检查。

---

## 1. 工具链与开发循环

```mermaid
flowchart LR
  A["src/**/*.scss"] --> B["scripts/build.mjs (sass)"]
  F["assets/fonts/*.woff2"] --> E["scripts/encode-assets.mjs"]
  E --> B
  S["src/style-settings.css"] --> B
  B --> T["dist/theme.css"]
  B --> P["dist/publish.css"]
  T --> V["test-vault/.obsidian/themes/Waitforit/"]
  T --> L["stylelint + budget checks"]
  V --> O["Obsidian 实机 / 截图矩阵"]
```

| 环节 | 方案 | 备注 |
| :--- | :--- | :--- |
| 运行时 | Node LTS + `sass`（Dart Sass）+ `chokidar` | 零框架，参考 `repos/obsidian-minimal/build.js` |
| 字体子集 | `fonttools pyftsubset --flavor=woff2`（需 `brotli`） | **ET Book 上游只有 `.woff`（约 44 KB/个），无 woff2**，需自行转码 + 拉丁子集 |
| Lint | `stylelint` + `stylelint-config-obsidianmd` + 自定义规则 | 外链 URL = error；`:has()` 需 `stylelint-disable-next-line` 并写原因 |
| 预算检查 | `scripts/check-budget.mjs` | 体积、`:has()` 计数、`!important`、已废弃变量（`--*-rgb` / `--*-hsl`）、命名颜色 |
| 本地开发 | `npm run dev`：watch → 写入 `test-vault/.obsidian/themes/Waitforit/theme.css` | 测试库文件夹名必须等于 `manifest.json` 的 `name`；改 `manifest.json` 需重启 Obsidian |
| 截图 | 离线样张页 + 无头 Chrome 快速截图；Obsidian 实机测试由人工按版本测试流程执行（见 [`03`](./03-agile-delivery-plan.md)） | 不再尝试自动化驱动 Obsidian |
| 发布 | GitHub Actions：打 tag → 校验 `manifest.json` 版本一致 → 上传 `theme.css` + `manifest.json` 为 Release Assets | 内测期用 BRAT（支持主题 beta） |

### 1.1 仓库布局增量（相对 01 文档）

```text
obsidian-theme/
├── test-vault/                 # Fixture Vault（纳入 git，.obsidian/workspace*.json 忽略）
│   ├── 00-specimen/            # 每个组件一篇样张：typography.md, marginalia.md, callouts.md ...
│   ├── 10-stress/              # 极限内容：超长标题、10 条连续边注、宽表、CJK/Latin 混排、深嵌套列表
│   └── 20-plugins/             # Dataview / Bases / Canvas / Excalidraw 样张
├── scripts/
│   ├── build.mjs
│   ├── encode-assets.mjs
│   ├── check-budget.mjs
│   └── snapshot.mjs            # I3 引入
├── snapshots/                  # 基准截图（按 矩阵编号/样张名 存放）
├── CREDITS.md                  # 字体与资产的版权行、许可全称、来源
└── LICENSES/                   # OFL.txt（Commit Mono）、ET Book 许可文本
```

### 1.2 截图验收矩阵（每轮至少跑与本轮相关的格）

| 编号 | 布局 | 说明 |
| :--- | :--- | :--- |
| M1 | 1440 宽，单面板，侧栏关闭 | 主形态：左正文 + 右边注道 |
| M2 | 1440 宽，左侧栏开 + 右侧栏开 | 验证 `Veil` 按面板对齐 |
| M3 | 1440 宽，左右分屏两篇笔记 | 两个面板各自触发窄屏折叠 |
| M4 | 800 宽 | 单列 + `¹ / ⊕` 抽屉 |
| M5 | `emulateMobile` 手机 | 触控热区、safe-area |
| M6 | 悬停预览 / 嵌入笔记 / Canvas 卡片 | **嵌套渲染不得套用双栏几何** |
| M7 | 关闭「缩短行长」 | 尊重用户全宽 |
| M8 | Ctrl+滚轮放大到 20px 字号 | 断点随字号缩放 |

每格 × `Light / Dark` × `Reading / Live Preview`。

---

## 2. 迭代计划

```mermaid
flowchart LR
  I0["I0 脚手架 + Spike"] --> I1["I1 纸墨底座 MVP"]
  I1 --> I2["I2 排版声部"]
  I2 --> I3["I3 双栏几何 + 边注"]
  I3 --> I4["I4 内容块"]
  I4 --> I5["I5 工作区 Bare Chrome"]
  I5 --> I6["I6 生态与移动端"]
  I6 --> I7["I7 Style Settings + 发布"]
  I7 --> I8["I8 Companion Plugin"]
```

每轮 1 个 PR 系列、1 个 `0.x.0` 版本号；每轮末尾更新本文的“状态”列。

### I0 · 脚手架 + 三个技术 Spike（先证伪最大风险）

**交付**：`manifest.json`、`package.json`、`build/dev/lint/budget` 脚本、空 `theme.css` 可安装、Fixture Vault 骨架、`CREDITS.md`。

**Spike（各自一个丢弃式 snippet，在 test-vault 实机验证）**：

| Spike | 要回答的问题 | 失败时的退路 |
| :--- | :--- | :--- |
| **S1 CM6 边注** | `> [!margin]` 在 Live Preview 中右浮入轨，是否会破坏 CM6 高度测量（滚动跳动、光标错位、长文虚拟渲染后边注消失/重叠）？ | 退为：Live Preview 中边注就地显示为窄缩进楷体块，仅 Reading View 入轨 |
| **S2 容器查询副作用** | 在 `.view-content` 上设 `container-type: inline-size`（隐含 layout containment）是否影响 CM6 补全弹窗、表格编辑器、拖拽、PDF？用 `em` 断点能否随 Ctrl+滚轮缩放？ | 退为挂在 `.markdown-source-view` / `.markdown-reading-view` 层；或用 `--file-line-width` 变量方案 |
| **S3 中文标点** | `ET Book` 会抢占 `“ ” ‘ ’ — …`，中文里变成西文窄标点。用 `unicode-range` + `local()` 的标点专用 `@font-face` 能否稳定命中本机宋体？`text-autospace` / `text-spacing-trim` 在当前 Electron 是否生效？ | 退为 Style Settings 开关 + 文档说明 |

**退出标准**：`npm run build && npm run lint` 通过；三个 Spike 各写一页结论到 `docs/spikes/`，影响设计的结论回写 01 文档或新增 ADR；字体实际 Base64 体积实测并定稿预算。

### I1 · 纸墨底座 MVP（可日用）

**范围**：`00-tokens`（纸/墨/发丝线/矿物墨彩/选区）、`_obsidian-map`（`--background-primary` 实色）、Light/Dark、`10-surfaces` 静态 `Veil`（先挂全局、居中）+ 颗粒、零圆角零阴影。
**验收**：M1/M7 截图；弹窗、悬停预览、命令面板不透字；所有正文/次级墨色对比度实测记录（正文 ≥ 7:1，次级 ≥ 4.5:1）。
**发布**：`0.1.0`，自己开始日用。

### I2 · 排版声部

**范围**：`ET Book` Base64 + `size-adjust`、中文宋/楷栈、`font-synthesis-style: none`、H1–H6 字阶（H4–H6 small-caps）、正文行高（CJK 与 Latin 折中值）、链接三态、`S3` 结论落地。
**验收**：`00-specimen/typography.md` 样张：中英混排灰度均匀、中文斜体为正体楷书、`**加粗**` 在楷体中可见、中文引号为全角。
**附带视觉决策**：若 S3 需要你在“中文标点优先 / 西文标点优先”之间选择，本轮出 ELI5 视觉对比板。

### I3 · 双栏几何 + 边注（核心卖点）

**范围**：`@container` 双栏（`92%` 版心、`55/7/38`）、`Veil` 改为按面板偏心、`> [!margin]` 双视图（按 S1 结论）、窄屏 `⊕` 抽屉、`Fullwidth Block`、**嵌套渲染隔离**（popover / embed / canvas 节点中禁用双栏）。
**验收**：M1–M4、M6、M8 全矩阵；`10-stress/` 连续 10 条边注不重叠（实机部分由人工测试流程覆盖，见 [`03`](./03-agile-delivery-plan.md)）。
**发布**：`0.3.0`。

### I4 · 内容块

**范围**：`[!epigraph]`、无框 Callout、发丝线代码块、Booktabs 表格、Properties 台账、复选框状态、标签 `#tag` 样式、图片 `#invert` / `#blend`、数学公式与 Mermaid 墨色、代码语法高亮方案。
**验收**：`00-specimen/blocks.md` 全部组件双视图一致。

### I5 · 工作区 Bare Chrome

**范围**：顶栏/侧栏淡墨余影（30% / 38%，激活项 ≥ 72%）、悬停与**键盘聚焦**（`:focus-within`）恢复、`Focus Mode`、浮动菜单 `4px`、牧羊杖光标（避开 `text` / `resize`）、窗口框架（macOS 红绿灯与拖拽区、Windows 无框标题栏、`is-translucent`、弹出窗口、堆叠标签页）。
**验收**：纯键盘可完成切标签/开命令面板；三个平台窗口控件不被隐藏。

### I6 · 生态与移动端

**范围**：Graph / Canvas / Backlinks / Outline / PDF 隔离 / `@media print`、Bases 与 Dataview 平面卡片、移动端（safe-area、底部工具栏、44px 热区）、首批社区插件兼容（见 §3 H）。
**验收**：M5 + `20-plugins/` 样张；打印 PDF 样张。

### I7 · Style Settings + 发布

**范围**：≤ 35 项双语设置、4 套预设 JSON、`publish.css`、README、`512×288` 预览图、Release CI。
**验收**：未装 Style Settings 时外观与默认预设完全一致；提交 `obsidianmd/obsidian-releases` 的 `community-css-themes.json` PR。
**发布**：`1.0.0`。

### I8 · Companion Plugin（独立轨道，可与 I6–I7 并行）

`24fps` WebGL2 `Meadow`（读取主题 CSS 变量、页面隐藏时暂停、`prefers-reduced-motion` 停帧）→ `[^1]` → `Sidenote` 同步（Reading View 后处理器 + CM6 `ViewPlugin`）→ 滚动边缘模糊。主题只暴露钩子类名与变量，不依赖插件存在。

---

## 3. 二次 Review：整体设计仍有的遗漏

> 带 ★ 的会影响 I0–I3 的结构，必须在对应迭代前定下；其余在所属迭代内处理即可。推荐默认值已写入上面的迭代范围。

### A ★ 中文排版细节
- **中文标点被 `ET Book` 抢占**：`“”‘’—…` 都在 ET Book 字符集里，中文正文会显示成西文窄引号。Obsidian 不按笔记设置 `lang`，无法用 `:lang(zh)` 区分。→ S3 验证，推荐默认“中文标点优先”。
- **中西文间距**：`text-autospace`（自动加四分之一空格）与 `text-spacing-trim`（标点挤压）——Electron 新版 Chromium 已支持，需实测。
- **行高折中**：Tufte 拉丁正文约 1.5，中文长文舒适值约 1.75；混排需要一个折中值（推荐 1.7）。
- **ET Book 没有真小型大写**：`H4–H6 small-caps` 会被浏览器合成（缩小的大写字母），偏细偏淡，需在 I2 实看；不满意则改为“字距加宽的大写 + 小一号”。
- **数字样式**：ET Book 区分旧式数字与等高数字两套文件；正文用旧式数字、表格/元数据用等高数字（表格本就走无衬线）。

### B ★ 嵌套渲染隔离
悬停预览（popover）、嵌入笔记 `![[note]]`、Canvas 卡片、Bases 卡片里也会渲染 Markdown。双栏几何、偏心 `Veil`、右浮边注**只能作用于根笔记面板**，嵌套处一律单列、边注就地显示。01 文档此前没有写明。

### C 窗口框架与平台
macOS 红绿灯与 `-webkit-app-region: drag` 拖拽区不能被自动隐藏的顶栏吃掉；Windows 无框模式的最小化/关闭按钮；`is-translucent` 半透明窗口；弹出窗口（popout）；堆叠标签页（stacked tabs）。

### D 无障碍
- 淡出的顶栏/侧栏必须在**键盘聚焦**时恢复（不只是鼠标悬停）。
- 键盘焦点环全局可见；`prefers-reduced-motion` 归零过渡；`forced-colors` 模式下不靠透明度表达状态。
- 断点用 `em` 而非 `px`，用户放大字号时双栏自动更早折叠（S2 验证）。

### E 内容组件覆盖缺口
01 文档未定样式的组件：代码语法高亮配色（推荐：双墨色 + 粗细/斜体区分，矿物墨彩作为可选开关）、`#tag`（推荐：无底色、小号无衬线 + 前缀 `#` 淡墨）、复选框各状态的具体图形、列表缩进引导线、分隔线 `---`、折叠箭头、Inline Title、数学公式、Mermaid、图片图注。→ I4 内出一块 ELI5 视觉对比板集中决定。

### F 打印 / 导出 PDF
未定：导出 PDF 时保留双栏边注，还是收为单列？推荐 A4 保留双栏（Tufte 书页本色），窄纸收为单列。→ I6。

### G Obsidian Publish
`publish.css` 的 DOM（`.published-container`）与 App 不同，双栏几何需单独适配；Publish 不能运行插件，边注只能靠 `[!margin]`。→ I7，可降级为“仅纸墨 + 排版，不做双栏”。

### H 社区插件支持分级
建议明确三档并写进 README：
- **一级（保证）**：Style Settings、Dataview、Bases（核心）、Canvas（核心）。
- **二级（尽量）**：Tasks、Excalidraw、Kanban、Outliner、Iconize、Calendar。
- **不支持**：任何依赖彩色 accent 的插件主题化。
另需说明：主题会忽略 Obsidian 设置里的“强调色”。

### I 工程与合规
- **字体许可**：Commit Mono 为 OFL，Base64 嵌入后也必须随附许可文本与版权行（`theme.css` 头注释 + `CREDITS.md` + `LICENSES/`）。**ET Book 的许可需在 I0 核实**（`tufte-css` 仓库本身是 MIT，但其 `et-book/` 目录没有独立许可文件；上游 `edwardtufte/et-book` 仓库需确认）。
- **体积修正**：此前给出的 `240–320 KB` 偏高。按实测原始文件估算：ET Book 3 款 woff2 子集约 90–110 KB + Commit Mono 2 款 30 KB，Base64 后约 160–190 KB，加样式约 220–250 KB。参照：`Minimal` 约 267 KB、`Baseline` 约 531 KB、`Velocity` 约 735 KB。
- **版本与回滚**：`versions.json` 记录每个版本的 `minAppVersion`；Obsidian 主要版本更新后跑一次截图矩阵。

### J 领域语言
已补 `Focus Mode` 到 [`GLOSSARY.md`](../GLOSSARY.md)。I3 结束后视 S1 结论，可能需要补一条 ADR：“Live Preview 中边注的显示策略”。

---

## 4. 状态追踪

| 迭代 | 版本 | 状态 | 关键结论 / 链接 |
| :--- | :--- | :--- | :--- |
| I0 | 0.0.x | 未开始 | |
| I1 | 0.1.0 | 未开始 | |
| I2 | 0.2.0 | 未开始 | |
| I3 | 0.3.0 | 未开始 | |
| I4 | 0.4.0 | 未开始 | |
| I5 | 0.5.0 | 未开始 | |
| I6 | 0.6.0 | 未开始 | |
| I7 | 1.0.0 | 未开始 | |
| I8 | 插件 0.1.0 | 未开始 | |
