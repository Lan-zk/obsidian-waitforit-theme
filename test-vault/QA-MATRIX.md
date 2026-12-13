# Waitforit 跨端实机回归清单（QA Matrix）

> 用于每个大版本在五类真实设备上完成手工回归并留存记录。自动化门禁（`npm run verify:all`）仅覆盖 Chromium/Node 逻辑，真实渲染、字体回退、触摸手势与墨水屏观感以此表为准。

## 测试环境记录

| 设备类别 | 具体机型 / 系统版本 | Obsidian 版本 | Theme / Companion 版本 | 测试日期 | 结果 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| macOS | macOS (Obsidian 1.15.1 via `cua-driver`) | 1.15.1 | Theme `1.4.1+N2` / Companion `0.7.0+N2-N4` | 2026-12-13 | ☑（N1–N4 6 项截图全绿） |
| Windows | | | | | ☐ |
| iOS (Phone) | | | | | ☐ |
| iPadOS | | | | | ☐ |
| E-Ink 墨水屏 | | | | | ☐ |

---

## 一、Theme 核心检查项（`test-vault`）

1. **排版与字体回退**：打开 `00-specimen/typography.md` 与 `cjk-punct.md`
   - [ ] 西文 `ET Book`、中文宋体正文与直立楷体强调/H2/H3 正常，无合成斜体。
   - [ ] 中文标点（`·`、`—`、`‘’`、`“”`、`…`）由中文字体渲染，未出现西文错位。
   - [ ] Windows 下宋体/楷体/等宽回退（`SimSun` / `KaiTi` / `Consolas`）无发虚或缺字。
2. **Tufte 边注与宽幅**：打开 `00-specimen/marginalia.md`、`wide.md`
   - [ ] 宽屏（`>= 68.01rem`）下 `[!margin]` 与脚注自动浮于右栏；Live Preview 点击编辑时平滑退回正文流。
   - [ ] 窄屏与手机端自动折叠为内联 `⊖ / ⊕` 抽屉，无横向滚动条溢出。
3. **Chrome、滚动条与亮暗对比**：
   - [ ] 纸墨色纸纹在日间（`#faf9f6`）与夜间（`#262523`）均无断层。
   - [ ] 非原生滚动条呈 0px 直角细线；弹窗、设置面板、菜单不透明、无透底。
4. **真 E-Ink 模式**（开启 `body.e-ink` 或 `04-eink-monochrome.json`）：
   - [ ] 零纸纹、零阴影、零过渡动画、滚动条高对比纯黑白。
5. **移动端专项**（iOS / iPadOS）：
   - [ ] 输入框聚焦（搜索、设置、书架筛选）不触发 WKWebView 自动放大（`>= 16px`）。
   - [ ] 浮动 `.view-header` 不遮挡正文首行，不挤压书架顶栏。

## 二、Companion 核心检查项

1. **书架与电子书导入**：
   - [ ] 书架视图卡片 / 书脊渲染正常，右键菜单与删除确认弹窗正常。
   - [ ] 离线导入 `.epub` / `.txt` / `.fb2` 能正确生成 Markdown 与封面资源。
2. **Book Reader 翻书与手势**：
   - [ ] `1P` / `2P` 排版切换无空白半页；macOS 触控板惯性防抖一次滑一页。
   - [ ] 手机端左缘 `28px` 保留系统抽屉手势，中间滑动流畅翻页；`Aa` 面板与状态栏跳转准确。
3. **标注与大纲轨**：
   - [ ] 六色高亮与 `[^r-N]` 批注在 Reading View 与 Book Reader 中读写一致。
   - [ ] 左侧墨轨目录悬停预览与点击跳转准确（桌面与移动端）。
4. **Zen Mode 与独立降级**：
   - [ ] Zen Mode 进入与 `Escape` 退出顺畅；弹出窗口同步专注态，重启后侧栏状态可恢复。
   - [ ] 切换至 Obsidian Default 主题时，Companion 书架、阅读器与标注仍清晰可用。
