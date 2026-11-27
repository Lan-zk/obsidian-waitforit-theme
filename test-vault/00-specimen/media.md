# 图注、公式与流程图 · Media, Math & Mermaid（T3-06）

## 1. 暗色自动反色图表（`#invert`）与楷书图注

下方嵌入 `wide-chart.svg#invert`：在浅色纸面上原样呈现；切换到深色模式（Dark Mode）时自动柔和反色融入暖炭纸底，紧随其后的斜体行渲染为端正楷书图注：

![[wide-chart.svg#invert]]
*图 1：数据墨水比（Data-Ink Ratio）随冗余装饰削减而稳步提升的示意曲线。*

---

## 2. 独立数学公式（MathJax Display Equation）

$$\text{Data-Ink Ratio} = \frac{\text{Data-Ink}}{\text{Total ink used to print the graphic}} = 1 - \text{Proportion of a graphic that can be erased}$$

---

## 3. 纸墨流程图（Mermaid Diagram）

```mermaid
flowchart LR
  A["Markdown 原文"] --> B["居中 41rem 正文列"]
  A --> C["右侧 12.5rem 边注道"]
  C --> D["窄屏 < 68rem 自动折为 ⊕ 抽屉"]
```
