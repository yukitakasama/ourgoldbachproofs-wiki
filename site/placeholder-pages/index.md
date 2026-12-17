---
title: OurGoldbachProofs Wiki（占位首页）
slug: index
nav: 首页
order: 1
summary: 占位首页：用于演示 infobox、提示框、表格、脚注、互链与搜索；正式内容由 content/pages/ 提供。
---

> **占位说明**：本页来自 `site/placeholder-pages/`，仅在 `content/pages/` 为空（或显式使用 `--placeholder`）时用于站点自测与语法演示。示例数据不是对任何组织、仓库或数学结论的陈述。

::: infobox OurGoldbachProofs | GitHub 组织（占位示例）
| 字段 | 值 |
| --- | --- |
| 名称 | OurGoldbachProofs |
| 类型 | GitHub 组织 |
| 公开仓库 | 24 个（示例数字） |
| 快照 | 截至 2026-12-16 |
| 条目数 | 8 篇 |
:::

**OurGoldbachProofs Wiki** 是一个离线可读的静态百科站点，用来整理解释与 OurGoldbachProofs 及其相关公开材料有关的条目。本占位首页用于验证站点的排版、导航、搜索与深色模式。[^demo1]

::: callout note 关于占位内容
正式构建会优先读取 `content/pages/` 下的 Markdown；只要该目录存在页面，就会忽略本占位页。把正式内容放进 `content/pages/` 后运行 `node scripts/build.mjs` 即可。
:::

## 站点导航

- **[历史沿革](history.md)**：一条示例时间线与锚点跳转。
- **[定位与治理](organization.md#治理与协作)**：定位、治理与协作（含锚点链接）。
- **[仓库总览](repositories.md#全部仓库)**：24 行大表格与筛选框。
- **[主要成果](results.md)**：任务列表与核验状态示例。
- **[发布与归档](publishing.md)**：代码块、提示框与表格。
- **[名称与关系](naming.md)**：名称辨析与“同页锚点”。
- **[信源与引用](sources.md)**：脚注、引用与外部链接。

## 快速检查

| 检查项 | 预期行为 | 备注 |
| --- | --- | --- |
| 表格筛选 | 6 行以上的表格自动出现筛选框 | 见[仓库总览](repositories.md#全部仓库) |
| 脚注 | 页末“参考资料”可跳回正文 | 本页有 2 条脚注 |
| 深色模式 | 点击右上角切换，写入 localStorage | 刷新后保持 |
| 搜索 | 输入“占位”“仓库”等关键词 | 结果可跳转并高亮 |
| 外链 | 新窗口打开 | [示例外链](https://example.com/) |

::: callout tip 小提示
按 `/` 或 `Ctrl+K` 可聚焦搜索框；`Esc` 关闭搜索与移动端抽屉。
:::

## 引用示例

正文引用脚注时写作 `[^demo1]`，页末定义以 `[^demo1]: ...` 开头。重复引用会复用同一编号。[^demo1][^demo2]

[^demo1]: 占位脚注一：说明脚注的跳转与回链行为。
[^demo2]: 占位脚注二：示例来源 `example.com`。<https://example.com/reference>
