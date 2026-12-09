# Waitforit presets · 主题预设

| Preset / 预设 | When to use it / 适用场景 |
| --- | --- |
| [01 · Default / 默认搭配](01-kaiti-marginalia-default.json) | Songti prose with WenKai marginalia · 书宋正文与文楷边注 |
| [02 · Scholarly / 学术校勘](02-songti-marginalia.json) | Songti throughout, with smaller marginalia · 书宋正文与小号书宋边注 |
| [03 · Manuscript / 文楷手稿](03-wenkai-manuscript.json) | WenKai prose and marginalia with extra line spacing · 文楷正文与边注，行距更宽 |
| [04 · E-Ink / 墨水屏](04-eink-monochrome.json) | Monochrome ink, flat paper, and fully visible controls · 黑白配色、纯色纸面、界面控件始终清晰 |
| [05 · Academic density / 学术密排](05-academic-density.json) | 46rem prose with Readable Line Length enabled, captions below figures, Mineral Ink syntax, and hairline tag borders · 开启「缩减行宽」后正文宽 46rem，图注留在图下，代码彩色高亮，标签加细框 |
| [06 · Calm drafting / 沉浸写作](06-drafting-calm.json) | Focus Mode, WenKai prose and marginalia, and three-dot rules · 专注模式、文楷正文与边注、三点分隔线 |

## Import · 导入

1. Activate Waitforit and enable the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) community plugin. 启用 Waitforit 主题和 Style Settings 社区插件。
2. To keep a backup, open **Settings → Style Settings** and export the **Waitforit** section. 如需备份，在 **设置 → Style Settings** 中导出 **Waitforit** 分组。
3. Choose **Import** in Style Settings, then select the preset JSON file or paste its contents and choose **Save**. 在 Style Settings 中选择 **Import**，打开预设 JSON 文件，或粘贴文件内容后点击 **Save**。

Presets update the settings they list. For a clean switch between presets, reset Waitforit first. 导入只更新预设列出的设置。切换预设时，可先重置 Waitforit，避免沿用上一套设置。

## Reset · 重置

Use the reset button in the **Waitforit** section of Style Settings to restore all theme defaults, including any custom pigment values. To restore your own setup, import your backup. 在 Style Settings 的 **Waitforit** 分组点击重置按钮，恢复主题默认值，包括自定义高亮配色。如需恢复个人设置，请导入备份。

## Paper tints · 纸面色调

Enable [`wf-paper-tints.css`](../snippets/README.md) under **Settings → Appearance → CSS snippets**, then choose a light or dark tint in **Style Settings → Waitforit Paper Tints**. Choose **Theme default** to restore the corresponding paper color. 在 **设置 → 外观 → CSS 代码片段**中启用该片段，再到 **Style Settings → Waitforit Paper Tints** 选择浅色或深色色调。选择 **Theme default** 可恢复对应模式的默认纸色。
