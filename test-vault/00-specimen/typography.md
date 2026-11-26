# 一、纸与墨的秩序 · The Tufte Handout

Edward Tufte 在 *Beautiful Evidence* 与 *Envisioning Information* 中反复强调：好的书页设计依靠字阶声部、留白比例与克制墨色，而非繁琐的卡片外框与阴影。当 `ET Book` 拉丁衬线（配置 `size-adjust: 106%` 与旧式数字 1990 / 2026）与中文屏显宋体并排时，字高与灰度应当温润匀称，中文既不显得突兀肥大，英文也不显得纤弱发虚。

## 二、斜体防伪斜与端正楷书 · Voices & Italic Discipline

在传统西文排版里，二级与三级标题常使用真斜体（*True Old-Style Italic*）建立优雅节奏；但中文字体一旦被浏览器强行施加机械伪斜（`oblique`），横竖撇捺就会歪斜发虚。因此 **Waitforit** 全局锁定 `font-synthesis-style: none`，让英文走真斜体 *ET Book Display Italic*，中文自动切换为端正手写感楷书。

### 三、楷书加粗压测 · Kaiti Bold Synthesis

*这是一整段斜体与中文楷书声部：即使系统回退到单字重楷体（如 macOS 的 Kaiti SC），因为我们显式保留了 `font-synthesis-weight: auto` 而非粗暴的 `font-synthesis: none`，此处的 **楷书内部加粗文字（Bold inside Kaiti）** 与 **English Bold Italic** 依然能清晰看出字重加粗，不会在阅读中静默失效。*

#### Section IV · Small Caps Subheading 四级标题

四至六级深层标题采用小型大写字母（`small-caps`）与微宽字距，压制深层大纲的视觉膨胀。

##### Section V · Minor Subheading 五级标题

正文与代码声部对照：行内代码如 `font-synthesis-style: none`、`color-mix(in oklch, ...)` 采用等宽字体 `Commit Mono`。

###### Section VI · Deep Caption 六级标题

次级弱墨色深层小节标题，适合附录与文献条目。
