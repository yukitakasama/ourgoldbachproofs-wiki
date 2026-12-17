---
title: 发布与归档（占位）
slug: publishing
nav: 发布与归档
order: 6
summary: 占位发布页：演示代码块、表格、提示框与脚注。
---

> **占位说明**：本页为语法自测用的示例内容，所举流程与数字均为虚构占位。

## 发布流程

```bash
# 占位示例：构建与归档（请勿直接执行）
cd site
node scripts/build.mjs
tar -czf wiki-dist.tar.gz dist
```

| 环节 | 产物（示例） | 备注 |
| --- | --- | --- |
| 源码 | Markdown 页面 | 位于 `content/pages/` |
| 构建 | `site/dist/` | 纯静态、可离线 |
| 归档 | 示例发布包 | 占位 |

::: callout tip 归档建议
发布包应包含完整的 `dist/`，确保 `index.html`、`assets/` 与所有 `<slug>.html` 在同一目录下，便于直接双击打开。[^demo-pub]
:::

## 规范检查

- [x] 校验内部链接与锚点
- [x] 校验搜索索引覆盖全部页面
- [ ] 发布前人工复核（正式流程中执行）

[^demo-pub]: 占位发布脚注：示例流程为虚构。<https://example.com/publishing>
