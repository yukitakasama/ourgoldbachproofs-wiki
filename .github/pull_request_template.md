## 改了什么

<!-- 概括本 PR 的内容与范围。 -->

## 依据

<!-- 事实类改动请附原始 URL、访问日期、原文依据与来源层级（tier / verification）。 -->

## 类型

- [ ] 事实更正
- [ ] 补充信源
- [ ] 文字/结构改进
- [ ] 站点或脚本修复
- [ ] 文档/工程改进

## 测试

- [ ] 已运行生成链：`apply_footnotes.py` → `build_sources_page.py` → `build_review.py`
- [ ] `cd site && npm run test:content` 通过
- [ ] 引擎/脚本改动另跑 `npm run test`（占位页隔离回归）
- [ ] 生成物（content 页末脚注定义、sources.md、review、site/dist）已更新并提交

## 检查

- [ ] 未把候选/D 级线索、项目方自评、条件性结论或手稿写成已核实事实
- [ ] 名称/合并口径与 naming.md 一致，未删除更正记录与证据层级
- [ ] 未引入外部 CDN 或在线资源
- [ ] 未提交 `node_modules/`、`dist-test/`、`__pycache__/` 或敏感信息
- [ ] 如使用 AI 助手，已在下方说明并自行核对来源与测试结果

## 备注
