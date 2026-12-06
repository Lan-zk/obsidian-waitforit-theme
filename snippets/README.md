# Waitforit Official CSS Snippets

Waitforit ships four optional paper-and-ink CSS snippets compiled automatically from [`src/snippets/`](../src/snippets/) into `snippets/*.css`. Keep `theme.css` focused and lean; copy any desktop snippet below into your vault's `.obsidian/snippets/` folder and enable it in **Settings → Appearance → CSS snippets**.

| File | Feature / 功能 | Usage |
| :--- | :--- | :--- |
| [`wf-multi-column.css`](./wf-multi-column.css) | Multi-column editorial callout grids（纯纸墨多栏 Callout） | Wrap nested callouts or blocks inside `> [!multi-column]` (pair with `> [!multi-column\|wide]` for 3+ columns) |
| [`wf-semantic-checkboxes.css`](./wf-semantic-checkboxes.css) | 4 extra geometric checkboxes（4 态扩展几何复选框） | Adds `- [<]` scheduled, `- [*]` star/key, `- [i]` info, and `- ["]` quote beyond core (`/` `-` `>` `!` `?`) |
| [`wf-paper-tints.css`](./wf-paper-tints.css) | Extended Xuan / Bamboo / Night Slate paper tints（扩展宣纸/淡竹/夜石青色调） | Add `cssclasses: [tint-warm-xuan]`, `[tint-bamboo]`, or `[tint-night-slate]` (or `wf-tint-*` body classes; yields in E-Ink) |
| [`wf-publish-enhance.css`](./wf-publish-enhance.css) | Publish column dimming & footnote target highlight（Publish 栏位降噪与脚注定位高亮） | Append to your Obsidian Publish site's root `publish.css` (Publish ignores `.obsidian/snippets/`) |
