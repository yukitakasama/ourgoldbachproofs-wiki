---
title: 信源与引用（占位）
slug: sources
nav: 信源
order: 8
summary: 占位信源页：演示脚注集中引用、外部链接、引用格式与代码块。
---

> **占位说明**：本页为语法自测用的示例内容，所配“来源”全部指向 example.com，仅用于演示引用格式与脚注回链。

## 信源分级

正式条目可按 A/B/C/D 级别说明信源性质，并区分核验方式。本占位页不展开，以免与正式口径冲突。[^demo-src-1][^demo-src-2]

## 引用格式

```text
[^demo-src-1]: 信源记录 `source-id`（A 级 · api 核验 · 记录日期 2026-12-16）.
              <https://example.com/source>
```

同一脚注可被多次引用（重复引用会复用同一编号并生成多个回链）。[^demo-src-1]

## 外部链接

- [示例外链（新窗口）](https://example.com/)
- [带路径的示例链接](https://example.com/path?query=1&x=2)

> 占位引述：本段用于演示引用样式，无实际含义。

## 信源库与更正

正式站点的信源库、逐条核对方式与全部参考条目由 `research/footnotes.json` 与生成脚本统一维护；本占位页只演示引用格式，不列真实信源。发现事实错误或缺失署名时，请按 `CONTRIBUTING.md` 提交 Issue。

[^demo-src-1]: 占位信源一：示例记录 `demo-source-1`（占位）。<https://example.com/source-1>
[^demo-src-2]: 占位信源二：示例记录 `demo-source-2`（占位）。<https://example.com/source-2>
