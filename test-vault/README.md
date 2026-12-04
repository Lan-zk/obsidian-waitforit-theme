# Waitforit Showcase Vault / 展示仓库

Open this folder as an Obsidian vault (`Open folder as vault`) with the Waitforit theme enabled. It is the shared manual + automated specimen library and is safe to copy into your own sandbox.

将此目录作为 Obsidian 仓库打开（`打开文件夹作为仓库`），启用 Waitforit 主题即可。本目录同时承担人工验收与自动化取景，可整体复制到自己的测试沙盒。

## Structure / 结构

| Folder | Purpose |
| :--- | :--- |
| `00-specimen/` | Typography, marginalia, callouts, links, tables, tasks, media, Canvas, and print specimens（字体、边注、Callout、双链、表格、任务、媒体、Canvas 与打印样张） |
| `10-stress/` | Long-note and deep-margin stress fixtures（长文与深边注压力样张） |
| `20-plugins/` | Companion Book Reader sample, Bases/Dataview, and plugin interop（翻书样张、Bases/Dataview 与插件兼容） |
| `30-showcase/` | Virtual book: `00-index.md` is a MOC; open it with **Read linked notes as a virtual book**, or open the folder with **Read folder as a book**（虚拟合编书籍样例） |

## Checks / 校验

- Theme: `npm run check && npm run lint:self-test`
- Companion: `npm test`, plus `npm run test:webgl` / `npm run test:bench` for browser regressions
- Mobile: open `20-plugins/翻书试读样张.md` and verify the reader status bar, Aa popover, and bottom sheet hit targets（移动端检查状态栏、Aa 浮层与底部批注面板）
