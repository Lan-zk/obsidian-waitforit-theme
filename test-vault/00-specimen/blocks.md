---
author: Edward R. Tufte
edition: 0.3.0
status: published
tags:
  - typography
  - booktabs
---

# 内容块样张 · Editorial Content Blocks（T3-01 ~ T3-04）

> [!epigraph] — Edward R. Tufte, *Beautiful Evidence* (2006)
> Good design is clear thinking made visible; bad design is stupidity made visible. 好的版式让推理自然浮现，而非用沉重的色块与方框切割读者的视线。

<span class="newthought">In printed monographs</span>，章节开篇常以数词小型大写（`span.newthought`）轻巧起笔，并在行文中自然穿插 #typography 与 #tufte/内容块 等无框书眉标签，或提示读者按下 <kbd>Cmd</kbd> + <kbd>E</kbd> 切换阅读与实时预览视图。

---

## 一、无框发丝线 Callouts（Unboxed Mineral Callouts）

> [!note] Note · 矿物青黛旁白
> 去除底色卡片与外框圆角，仅保留左侧 `2px` 低色度矿物墨线与无衬线小标题。

> [!tip] Tip · 松石绿批注
> 在阅读视图与 Live Preview 中保持完全一致的留白节奏，点击即可顺畅编辑。

> [!warning] Warning · 赭石提醒
> 即使同时出现多种语义类型，色度严格受控于 `OKLCH c <= 0.08`，绝不刺眼。

## 二、素墨雕版代码块（Duo-Ink Code Block）

```js
// 素墨雕版：零彩色，仅靠粗细、浓淡、斜体与细底线区分语法角色
export function computeTrackLayout(leafRem, readable = true) {
  if (!readable) return "full-bleed";
  return leafRem >= 68.01 ? "outer-margin-track" : "inline-drawer";
}
```

## 三、Booktabs 学术三线表与等宽对齐数字

| 观测样本 | 传统网格表（竖线数） | Booktabs 三线表（竖线数） | 数据墨水比（Data-Ink） | 对比度实测 |
| :--- | :---: | :---: | ---: | ---: |
| 样本甲（2024） | 6 | 0 | 0.62 | 11.82 : 1 |
| 样本乙（2025） | 6 | 0 | 0.84 | 10.45 : 1 |
| 样本丙（2026） | 6 | 0 | 0.93 | 11.82 : 1 |

## 四、静默多级列表与悬停引导线

- 第一层论点：平时不画多余竖向格线，依靠清晰缩进维持秩序
  - 第二层论据 A：鼠标悬停或光标进入列表时，自动浮现 `1px` 发丝引导线
    - 第三层补充说明：离开列表后引导线重新隐去，归还干净纸面
  - 第二层论据 B：配合上方 `---` 的 `26%` 居中短横线，收束章节节奏
