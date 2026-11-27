# 书页与边注样张 · Centered Page & Marginalia（T2-01 ~ T2-07）

无论笔记是否带有边注、面板是宽是窄，**Waitforit** 的正文列（`Main Column`，`41rem`）始终严格居中；当面板宽度充足（`>= 68.01rem`）时，边注自动浮入正文右侧的天然留白（`Margin Track`），绝不偏移或挤压居中的正文。

> [!margin]
> **无编号边注（Margin Note）**：使用纯 Markdown `> [!margin]` 书写。宽屏下浮于右侧留白；Live Preview 中点击此处改字时自动回到正文栏，离开光标后归位。

## 一、窄屏可折叠 `⊕` 抽屉（Foldable Marginalia）

如果为边注加上 `+` 或 `-` 折叠修饰符（如 `> [!margin]+ 眉批`），在宽屏下它同样完整展开在右侧边注道；而在左右分屏或窄窗口（`< 68rem`）下，它会自动变为行间精巧的 **`⊖ / ⊕` 抽屉开关**，点击即可收起或展开：

> [!margin]+ 眉批 · 窄屏点击折叠或展开
> 这是一条支持交互折叠的边注（`> [!margin]+`）。当你把窗口拖窄或左右分屏时，标题行会出现 `⊖ / ⊕` 标记，点击即可收起或展开正文。

当你在一段较长的论述中顺手记下一句出处或批语时，读者的目光只需轻轻向右平移，便可同时对照主文与眉批，而无需滚动到文档最底部再费力找回原来的阅读行。

## 二、行内编号边注钩子（Numbered Sidenotes）

二期伴生插件会将标准脚注 `[^1]` 自动转化为就地对齐的编号边注；纯主题本体也已内置 `.sidenote` 样式钩子<label for="sn-demo-1" class="wf-margin-toggle sidenote-number">⊕</label><input type="checkbox" id="sn-demo-1" class="wf-margin-check" /><span class="sidenote">这是第一条带自动递增编号的 **Sidenote**（宽屏右侧自动带 `1.` 编号，窄屏点击行内 `⊕` 展开）。</span>，并在窄屏下提供纯 CSS 点击展开能力<label for="sn-demo-2" class="wf-margin-toggle sidenote-number">⊕</label><input type="checkbox" id="sn-demo-2" class="wf-margin-check" /><span class="sidenote">第二条编号边注（自动递增为 `2.`），依靠 `clear: right` 与上一条自然顺延，绝不重叠。</span>。
