# Waitforit Official CSS Snippets / 官方 CSS 片段

Waitforit ships nine optional snippets built from [`src/snippets/`](../src/snippets/). Copy the desktop snippets you want into your vault’s `.obsidian/snippets/` folder, then enable them under **Settings → Appearance → CSS snippets**.

Waitforit 提供九个可选片段，由 [`src/snippets/`](../src/snippets/) 编译。将所需的桌面片段复制到仓库的 `.obsidian/snippets/` 目录，在 **设置 → 外观 → CSS 代码片段** 中启用。

| Snippet / 片段 | Usage / 用法 |
| :--- | :--- |
| [`wf-multi-column.css`](./wf-multi-column.css) | Nest callouts under `[!multi-column]`. Use `[!blank]` or `[!blank-container]` for a titleless, borderless column and `\|dw2` or `\|dw3` for a wider column. Add `cssclasses: [two-column-list]` or `[three-column-list]` for reading-view lists. Use the theme’s `[!multi-column\|wide]` for more room on wide panes. / 在 `[!multi-column]` 中嵌套 Callout。用 `[!blank]` 或 `[!blank-container]` 去除边框和标题，用 `\|dw2` 或 `\|dw3` 加宽该栏。给笔记添加上述属性可将阅读视图的列表分成两栏或三栏。宽窗格中可用主题的 `[!multi-column\|wide]` 给多栏留出更多空间。 |
| [`wf-embed-and-media.css`](./wf-embed-and-media.css) | Use `![[Chapter\|clean no-title no-h1 nlk]]` to remove the frame, title, H1 headings and source shortcut independently. Use `cssclasses: [embed-strict]` for seamless note embeds across a page. Put image embeds in one paragraph with `cssclasses: [img-grid]` or inside a `[!grid]` callout. Wrap an iframe in `<div class="iframe-wrapper">` for a fluid 16:9 frame. / 在转嵌的竖线后按需添加参数，分别隐藏边框、标题、一级标题和来源入口。用 `embed-strict` 统一简化整页的笔记转嵌。将多张图片放在同一段并添加 `img-grid`，或放进 `[!grid]`，即可排成图版。用 `iframe-wrapper` 包裹 iframe 可获得响应式 16:9 外框。 |
| [`wf-literary-and-cjk.css`](./wf-literary-and-cjk.css) | Add `cssclasses: [cjk-indent]` for 2em paragraph indents, `[poem]` for centered stanzas, `[justified]` for justified prose, or `[cloze]` to mask `==~~term~~==` until hovered or pressed. Use a blank line between stanzas and hard breaks within them. / 分别用这些属性启用中文段首缩进两字、诗节居中、正文两端对齐或悬停与按压显词。诗节之间留空行，节内使用 Markdown 硬换行。 |
| [`wf-editorial-callouts.css`](./wf-editorial-callouts.css) | Put a table in `[!infobox]` for a dossier that floats on wide panes. Use a list within `[!timeline]` for chronological ticks. Set `cssclasses: [code-line-number]` for line numbers inside Live Preview code fences. / 在 `[!infobox]` 中放入表格可制作宽窗格右浮档案框。在 `[!timeline]` 中用列表制作时间线。添加 `code-line-number` 可显示实时预览围栏代码块的行号。 |
| [`wf-table-helpers.css`](./wf-table-helpers.css) | Add `table-small` (85%), `table-tiny` (75%), `table-numbers`, `table-nowrap`, `table-nowrap-first`, `row-lines`, or `col-lines` to `cssclasses`. / 将相应类名加入 `cssclasses`，即可缩小字号、给数据行编号、禁止全表或仅首列换行，或增加细行线与列线。 |
| [`wf-reading-atmosphere.css`](./wf-reading-atmosphere.css) | Adds progressive blur at the scroll edges of Reading View and a 3px scrollbar thumb on hover in Markdown scrollers. Add `cssclasses: [wf-inverted-selection]` for inverted text selection. Blur yields to E-Ink and reduced motion. / 阅读视图的滚动边缘渐进虚化，Markdown 滚动区域悬停时显示 3px 细滚动条。添加 `wf-inverted-selection` 可反转选区颜色。墨水屏模式及减少动态效果设置会停用虚化。 |
| [`wf-semantic-checkboxes.css`](./wf-semantic-checkboxes.css) | Adds `- [<]` scheduled, `- [*]` star/key, `- [i]` info and `- ["]` quote alongside the core states (`/` `-` `>` `!` `?`). / 在主题原有状态外增加待排期、重点、信息、引用四种复选框。 |
| [`wf-paper-tints.css`](./wf-paper-tints.css) | Add `cssclasses: [tint-warm-xuan]`, `[tint-bamboo]`, or `[tint-night-slate]` or choose vault-wide tints under **Style Settings → Waitforit Paper Tints**. E-Ink keeps its default paper color. / 用笔记属性调整单页纸色，或在 **Style Settings → Waitforit Paper Tints** 中设置全库纸色。墨水屏模式保留默认纸色。 |
| [`wf-publish-enhance.css`](./wf-publish-enhance.css) | Append to the `publish.css` at the root of your vault and publish that file. Includes dimmed navigation columns, footnote targets, anchor spacing, native same-origin cross-document transitions where supported, and ruled archive lists via `cssclasses: [index-list]`. / 追加到仓库根目录的 `publish.css` 后发布。提供侧栏淡化、脚注定位高亮、锚点留白，以及浏览器支持时的同源跨文档过渡。用 `index-list` 将列表排成带分隔线的归档。 |

## Examples / 示例

```markdown
> [!multi-column]
>> [!blank|dw2]
>> Main column / 主栏
>
>> [!blank-container]
>> Side column / 辅栏
```

```markdown
> [!grid] Plates / 图版
> ![[plate-a.png]] ![[plate-b.png]]
```

For keyboard reveal, use `<mark><del tabindex="0">term</del></mark>` in a note with `cloze`. Plain Markdown clozes offer pointer reveal, because the rendered strike element has no tab stop. / 使用键盘显词时，在带有 `cloze` 的笔记中使用上面的 HTML 写法。普通 Markdown 生成的删除线元素无法用 Tab 聚焦，适合用鼠标或触屏显词。

For a custom HTML scroller, use a `.wf-reading-edges` wrapper around the scrollport and put two empty `<span class="wf-reading-edge" aria-hidden="true"></span>` elements directly in the wrapper. Add `.wf-reading-scroller` to the scrollport for the scrollbar styling. / 自定义 HTML 滚动区域时，在滚动容器外包一层 `.wf-reading-edges`，在外层直接放入两个空的 `wf-reading-edge` 元素，并给滚动容器添加 `.wf-reading-scroller`。
