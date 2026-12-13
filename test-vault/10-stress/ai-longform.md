---
wf-shelf: AI Research
wf-status: reading
author: Waitforit Stress Corpus
---

# 长文调研：分布式检索与排印边界

本文模拟典型的 AI 生成深度调研报告，用于检验 Waitforit 在长表格、长围栏代码块、多层标题、双链引用 [[01-paper]] 与 [[02-typography]]，以及行内文献引用 [1] 与 [2, 3] 下的整体可读性。

## 一、核心架构对比

在多阶段检索系统中，稀疏检索与稠密向量检索各有权衡 [1]。为了避免长上下文窗口中的注意力稀释（Lost in the Middle），通常需要结合重排器与结构化分块 [2]。

| 阶段 | 召回策略 | 延迟 (P95) | 显存占用 | 适用场景 |
| :--- | :--- | ---: | ---: | :--- |
| Stage 1 | BM25 + HNSW 混合检索 | 18.4 ms | 1.2 GB | 百万级笔记库初筛 |
| Stage 2 | Cross-Encoder 重排 | 42.7 ms | 2.8 GB | 高精度前 20 片段精排 |
| Stage 3 | 引用验证与边注对齐 | 6.1 ms | 0.1 GB | 长文归因与溯源展示 |

## 二、实现片段与代码块验证

下面的示例展示了如何在离线环境下保持确定的重定位索引 [3]；注意代码块内部的 `[1]` 和任务复选框 `[ ]` 绝不能被误识别为引用边注：

```typescript
// Code block [1] must not be converted into a citation sidenote
const refs = ["[1]", "[2]"];
const tasks = ["- [ ] unchecked [1]", "- [x] checked"];
export function matchCitation(token: string): boolean {
  return /^\[(\d+)\]$/.test(token) && refs.includes(token);
}
```

- [ ] 待核对：检查 `[1]` 在列表项和普通文本链接 [示例文档](https://example.com) 中的安全隔离。
- [x] 已验证：标准脚注 `[^fn-check]` 与 AI 行内引用 `[4]` 共存。

[^fn-check]: 这是一条标准的 Markdown 脚注，应与 AI 引用边注共存而不冲突。

### 2.1 二级子节与双链上下文

在笔记网络中，参见 [[01-paper]] 关于纸墨对比度的说明，以及 [[02-typography]] 中直立楷体的排印规则 [4]。

#### 2.1.1 三级微调细节

当正文持续延伸超过数屏时，左侧墨轨目录应保持清晰的章节层级指示，并且阅读位置可在重启后恢复。

## References

[1] Robertson, S., & Zaragoza, H. (2009). *The Probabilistic Relevance Framework: BM25 and Beyond*. Foundations and Trends in Information Retrieval.
[2] Liu, N. F., et al. (2023). *Lost in the Middle: How Language Models Use Long Contexts*. TACL.
[3] Tufte, E. R. (1990). *Envisioning Information* — Marginalia & Sidenote Spatial Alignment.
[4] Waitforit Design System — *Paper-and-Ink Austerity & Low-Chroma Mineral Pigments*.
