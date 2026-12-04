# Waitforit 双仓 Token 与类名契约规范 v2（ENG-02 / CTR-01）

> **定位**：冻结 `obsidian-waitforit-theme` 与 `obsidian-waitforit-companion` 之间的跨仓共享接口，防止样式漂移、变量重命名或选择器破坏；本契约已由 `obsidian-waitforit-theme/scripts/check-budget.mjs` 与 `obsidian-waitforit-companion/scripts/lint.mjs` 自动化对称校验。

---

## 一、核心设计令牌（CSS Custom Properties）

| 类别 | Token | 定义方（主） | 兜底方 | 语义与约定 |
| :--- | :--- | :--- | :--- | :--- |
| **纸墨基底** | `--wf-paper`、`--wf-ink`、`--wf-muted-ink`、`--wf-faint-ink`、`--wf-hairline` | Theme (`00-tokens/_primitives.scss`) | Companion (`:where(.theme-light/.theme-dark)`) | `--wf-paper` 保持不透明实色；弹窗与菜单读取 `--modal-background` / `--wf-menu-shadow` |
| **径向纸纱** | `--wf-veil-rgb`、`--wf-veil-center-*`、`--wf-veil-size-*`、`--wf-veil-alpha-*` | Theme (`10-surfaces/_veil-and-grain.scss`) | Companion (`:where(body)`) | Companion 翻书视图 `[data-type="waitforit-book-reader"]` 与 Markdown 面板共享同一纸纱光照参数 |
| **声部字体** | `--wf-font-prose`、`--wf-font-italic`、`--wf-font-marginalia`、`--wf-font-ui`、`--wf-font-mono` | Theme (`00-tokens/_typography.scss`) | Obsidian `--font-*-theme` | `BookReaderView` 内容与页内浮层直接消费，保证书宋正文 + 文楷眉批 + Commit Mono 统一 |
| **中西分轨字体** | `--wf-font-latin-prose`、`--wf-font-cjk-prose`、`--wf-font-latin-marginalia`、`--wf-font-cjk-marginalia` | Theme (`00-tokens/_typography.scss`) | Companion (`_tokens-bind.scss` `:where(body)` & `src/typography.ts`) | 独立覆写拉丁与汉字声部而不互相覆盖，Companion 通过 `body` 行内变量注入覆写 |
| **移动安全区偏移** | `--wf-kb-offset` | Companion (`src/reader/annotation-ui.ts` / `_mobile.scss`) | `0px` | 软键盘弹起时上推 `.wf-anno-note-pop.is-sheet` 等底栏浮层，禁止破坏 `env(safe-area-inset-bottom)` |
| **动效与焦点** | `--wf-ease`、`--wf-motion-hover`、`--wf-motion-chrome`、`--wf-motion-theme` | Theme (`00-tokens/_primitives.scss`) | `cubic-bezier(0.22, 1, 0.36, 1)` | 翻书水平位移及页脚显隐复用主题统一缓动曲线，并响应 `prefers-reduced-motion` |
| **六色矿物墨** | `--wf-hl-red/orange/yellow/green/blue/purple`、`--wf-hl-strength` | Theme (`00-tokens/_mineral-and-radii.scss`) | — | 同时在 `body` 与 `.theme-light`/`.theme-dark` 声明，确保深色下打印与独立探测精确求值 |
| **Meadow 风景** | `--wf-horizon`、`--wf-grass-*`、`--wf-wind-*`、`--wf-shore-softness`、`--wf-stream-*`、`--wf-scene-opacity-*` | Theme 可覆写 | Companion (`:where(body)`) | Companion `MeadowEngine` 离线读取这些令牌动态烘焙昼夜 WebGL2 地形与草叶 |

---

## 二、全局 `body` 状态类名契约

| 类名 | 写入方 | 消费方 | 行为契约 |
| :--- | :--- | :--- | :--- |
| `body.wf-companion-meadow` | Companion (`MeadowEngine.mount`) | Companion `styles.css` | 透明化根容器以透出 Layer 0 草地画布 |
| `body.wf-focus-mode` | Theme Style Settings / Companion 命令 | Theme (`_bare-chrome.scss`) + Companion 兜底 | 隐藏功能带、侧栏、状态栏与视图头，仅悬停显影标签栏 |
| `body.e-ink` | Theme Style Settings | Theme + Companion (`MeadowEngine` / CSS) | 关闭草地画布，所有矿物墨收束为纯黑白素墨，取消浮层阴影 |
| `body.wf-no-veil` / `body.wf-no-autospace` | Theme Style Settings | Theme + Companion | 关闭径向纸纱 / 中西文自动微距（同步作用于 `.wf-reader-content`） |
| `body.wf-sidenotes-active` | Companion (`syncSidenotes`) | Companion `styles.css` | 控制自动转换的 `.wf-auto-sidenote*` 显隐及原 `sup.footnote-ref.wf-fn-replaced` 退让 |
| `body.wf-sidenotes-hide-floated` | Companion (`syncSidenotes`) | Companion `styles.css` | 隐藏已浮出的底部 `.wf-footnote-floated` 列表项及空 `.footnotes` 容器 |
| `body.wf-scroll-fade` + `.wf-fade-top` / `.wf-fade-bottom` | Companion (`ScrollFadeController`) | Companion `styles.css` | 为可滚动 Markdown 视图提供顶底 `--wf-veil-rgb` 渐隐（`body.e-ink` / `body.wf-no-veil` / 打印下自动失效） |
| `body.wf-typewriter-mode` / `body.wf-para-focus` *(预留)* | Companion Wave 3 (`src/editor/typewriter-focus.ts`) | Theme + Companion | 打字机居中滚动与段落柔光聚焦状态类，必须与 `e-ink`、`prefers-reduced-motion`、`wf-no-veil` 兼容且不干扰纸纱与边注 |

---

## 三、边注与翻书阅读器 DOM 契约

### 1. Tufte 编号边注与 Live Preview 钩子（Theme `30-prose/_marginalia.scss` ⇄ Companion `src/reader/sidenotes.ts` & `lp-footnotes.ts`）

- 触发器：`<label for="wf-sn-N" class="wf-margin-toggle sidenote-number wf-auto-sidenote-toggle" data-sidenote-num="N">⊕</label>`
- 折叠框：`<input type="checkbox" id="wf-sn-N" class="wf-margin-check wf-auto-sidenote-check" />`
- 边注体：`<span class="sidenote wf-auto-sidenote" data-sidenote-num="N">...</span>`（内部多段使用 `<span class="wf-sidenote-line">`，严禁在 `<span>` 内放 `<p>`；显式 `data-sidenote-num` 防止长文虚拟化卸载重排编号错乱）
- Live Preview 非激活行轻量旁注：`.wf-lp-fn-aside`（宽屏 `@container wf-leaf (min-width: 68.01rem)` 投射至右栏 `--wf-margin-width`，同行多脚注消费 `--wf-lp-fn-top` 纵向错位并支持点击跳至 `[^label]:` 定义行）
- 计数器归零：Theme 在 `.markdown-preview-sizer`、`.cm-content` 与 `.wf-reader-content` 维护 `counter-reset: wf-sidenote`

### 2. 翻书阅读器与生态扩展钩子（Theme `50-plugins/*` / `60-utilities/_cssclasses.scss` ⇄ Companion `src/reader/view.ts`）

- 视图类型与宿主：`[data-type="waitforit-book-reader"]`、`.wf-book-reader-pane`
- 视口与裁切舞台：`.wf-reader-viewport` > `.wf-reader-stage`（`.wf-two` 双页书脊渐变、`.is-dragging` / `.is-turning` 限时合成层提升） > `.wf-reader-content.markdown-rendered`
- 翻页动效层（Companion 渲染）：`.wf-turn-clone`、`.wf-curl-layer`（`.wf-curl-front` / `.wf-curl-back` / `.wf-curl-cast-shadow` / `.wf-curl-underlay`）、`.wf-cover-layer`（`.wf-cover-sheet` / `.wf-cover-dim` / `.wf-cover-edge-shadow`），后续扩展统一归属 `.wf-reader-turn-*` / `.wf-curl-*` / `.wf-cover-*` 命名族
- 文档标题与底栏：`.wf-reader-doc-title`、`.wf-reader-status`、`.wf-reader-status-actions`、`.wf-reader-meta-btn`、`.wf-reader-back-btn[hidden]`
- 左缘隐墨目录轨（Theme 统一表面 + 墨水屏适配 ⇄ Companion `toc-rail.ts`）：`.wf-md-toc-host`（`.is-preview-open` / `.is-open` / `.is-pinned` / `.is-modal-open`）、`.wf-md-toc-rail`、`.wf-md-toc-tick`、`.wf-md-toc-preview`、`.wf-md-toc-card`
- 快捷阅读批注工具链（Theme 卡片纸墨表面 + `--wf-hl-*` ⇄ Companion `annotation-ui.ts`）：`.clickable-icon.wf-annotation-action`、`.wf-anno-topbar`、`.wf-anno-float`（`.is-mobile-sheet`）、`.wf-anno-note-pop`、`.wf-anno-swatch[data-color]`
- 浮层、脚注与页内检索：`.wf-reader-toc`（`@starting-style` 动效）、`.wf-reader-fn`、`.wf-reader-fn-pop`（消费 `--wf-pop-origin`）、`.wf-reader-search`（底栏安全区锚定）、`mark.wf-reader-hit`（复用 `--wf-search-match-*`）
- 主题卡片助手、图注与插件适配：`.cards`（`--wf-cards-min-width`、`Q15` 宽幅突破与未聚焦 LP 支持）、`.wf-caption-inline`（禁用图注右浮）及 `50-plugins/_community-ecosystem.scss`（Style Settings、Tasks、Omnisearch、Kanban、Excalidraw）

---

## 四、主题体积与性能预算水位

- **安全水位（Hard Check）**：`theme.css <= 220 KB`（Wave 1；Wave 2 起放宽至 `225 KB`）、`publish.css <= 32 KB`（`check-budget.mjs` 校验全部跨仓契约；构建期压缩并禁发非法 `@charset`；社区上限 `250 KB` 留出充足缓冲区）
- **性能与兼容性红线**：`:has() <= 8`、`!important = 0`、Style Settings `<= 35` 项、零外链 `url()`。
