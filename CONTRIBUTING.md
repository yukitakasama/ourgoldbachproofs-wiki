# 参与协作

感谢你愿意改进这部关于 **2026 年 11–12 月“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动**的中文百科。它是一个公开协作项目：事实更正、补充信源、改进表达、修复站点与脚本都欢迎。条目以这场开放数学协作活动及其成果、协作平台、基础设施和后期组织 OurGoldbachProofs 为主线，不把活动写成任何单一组织的“官方项目”。

本仓库是独立编写的百科资料，**不是 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点**。提交内容即表示你同意：文字与数据整理按 [CC BY 4.0](LICENSE) 授权，代码按 [MIT](LICENSE-CODE) 授权，并同意按本仓库的署名方式注明贡献。

## 1. 先开 Issue，还是直接 PR？

- **事实错误、过时信息、措辞争议、来源不足**：先开 [事实更正](https://github.com/yukitakasama/ourgoldbachproofs-wiki/issues/new?template=fact-correction.md) 或 [补充信源](https://github.com/yukitakasama/ourgoldbachproofs-wiki/issues/new?template=source-suggestion.md) Issue。涉及活动主线与主体关系、名称沿革、组织关系、成果核验状态等敏感口径时，请先讨论再改正文。
- **错别字、断链、样式/脚本小修复**：可直接 PR。
- **较大改写或新增页面**：先开 Issue 说明范围与拟用信源，避免重复劳动。
- **自建百科站（`encyclopedia/`）的名单/匿名/隐私问题**：`people.md` 的名单与分工来自项目方记录；如本人希望更正、匿名或撤下信息，请通过 Issue 简要说明（不要公开贴私人信息），由维护者处理。
- **安全问题、隐私、凭据或侵权**：不要公开贴出敏感内容，先通过 Issue 简要说明，由维护者私下联系。

## 2. 证据要求

公开 Wiki 采用的是“信源库 + 原始材料 + 可核查时间点”的写法（`encyclopedia/` 自建百科站的写作规则见第 6 节）。新增或修改断言时，请同时提供：

1. **原始 URL**（必须能访问，或明确说明需要登录/已失效），以及访问日期。
2. **原文引文或截图**：引文尽量短而准确；不要转述成引语的语气。
3. **来源类型与核验方式**：对应信源库的 `tier`（A–D）与 `verification`（api / page / search-only / unverified），或说明它是否是项目方说明、口述、媒体报道、个人资料等。
4. **时间限定**：动态信息写成“截至 2026-12-16 快照”并另注核对日期；不要写“目前”“最近”这类会过期的表述。
5. **证据层级**：公开一手材料、项目方自述、委托方转述的口述材料要分开写。不能把口述当公告，也不能把项目方自述当独立核验。
6. **原始标题与 URL**：引用 `goldbach-sources` 条目时用原始 `title` 与 `url`，不要用 `title_en` 或 `source_en` 作为标题/来源名。

明确不要做的事：

- 不把 `candidates`（待核实线索）或 D 级条目当作已确认事实。
- 不把 tier 当真实性评分；tier 与 verification 要一起报告。
- 不写没有来源的引文、数字、日期、摘要、贡献者或“全球首证”判断；成品自评（如“菲尔兹奖级”“四大刊级潜力”）只能标为项目方自评。
- 不把 Lean 仓库等同于全部内容已形式化；不把条件性结论写成无条件定理；不把“已通过”用于全维主定理等尚未验证的目标；不把预印本或团队宣布写成“已证明哥德巴赫猜想”。1+2 的团队宣布与独立复核并列呈现，不裁判优先权。
- 不把 OurGoldbachProofs 写成整场活动的主办方、发起方或“官方主体”，也不把 goldbach.tech、Our Proof、知乎 AI4S 研 Club 写成该组织的附属平台；活动 2026-11-23 晚发起、OurGoldbachProofs 2026-12-12 才创建，其“发起团队”身份只见于 2026-12-17 核对的官网列示，须按证据层级表述。
- 不删除或弱化已有的证据层级、条件、更正记录与局限说明。
- **名称口径**：`OurGoldbachProofs` 是真实存在的 GitHub 组织；据项目方 2026-12-17 说明（由委托方转述），其前身为 **MYGO 与 Our Proof** 两个组织，二者合并为现在的 OurGoldbachProofs。公开一手线索是 2026-11-29 的 B 站项目组评论；合并公告、协议、日期与治理文件尚未公开。此前委托方“与海外 OurGoldbachProofs 团体合并”的转述已更正，不要回退为旧说法；不要把 MYGO 写成当前 GitHub 账号正式全称，也不要与动画 MyGO!!!!!、UP 主个人简介或成员个人资料混同。不要把 Our Proof 平台直接写成现组织当前运营/控制的平台。
- 不引入外部 CDN、分析脚本、跟踪像素或在线字体；站点必须保持离线可用。
- 不提交 `site/node_modules/`、`site/dist-test/`、`__pycache__/` 或密钥、凭据、个人非公开信息。

## 3. 内容改动流程

内容的事实来源是 `content/pages/*.md` 与 `research/footnotes.json`；`sources.md` 与 `review/哥德巴赫猜想AI众包协作-审阅稿.md` 由脚本生成，`site/dist/` 由构建生成。**不要手改这些生成物**，改源文件后运行生成链。

```bash
# 0) 如为新克隆，先安装依赖
cd site && npm ci && cd ..

# 1) 修改 content/pages/<slug>.md（正文不要写一级标题 #；互链用 x.md 或 x.md#锚点）
#    正文脚注写 [^alias]，不要手写 [^alias]: 定义；在页面需要的位置放 <!-- FOOTNOTES: alias1, alias2 --> 标记。
#    新增/修改脚注：编辑 research/footnotes.json（值形如 "[^alias]: 文本. <url>"）。

# 2) 同步页面脚注（展开标记、重写已有定义、补齐缺失定义）
python3 research/apply_footnotes.py

# 3) 若参考条目有增删，重建 sources.md（全部脚注按组生成）
python3 research/build_sources_page.py

# 4) 重建线性审阅稿
python3 research/build_review.py

# 5) 重建站点并跑完整校验（输出会更新 site/dist/）
cd site && npm run test:content
```

提交前请确认：

- `npm run test:content` 通过：build 无警告、check 通过、smoke 全部通过。
- 生成链是幂等的：再次运行第 2–4 步不应产生新的改动；`site/dist/` 已随内容更新。
- 若新增/删除页面：同步更新 `site/site.config.json` 的 `expectedPages`、导航与 `research/build_review.py` 的页面顺序；并检查 `site/placeholder-pages/` 是否仍可独立回归。
- 改动互链或标题时，检查锚点是否仍有效（`npm run check` 会报错）。

### 关于 front matter

每个页面开头：

```yaml
---
title: 页面标题
slug: 与文件名一致
nav: 导航短标签
order: 1-8
summary: 一句话摘要（用于 meta description 与搜索）
---
```

完整的 8 页顺序为 `index`（1）、`history`（2）、`platform`（3）、`results`（4）、`repositories`（5）、`publishing`（6）、`naming`（7）、`sources`（8）。

完整语法（infobox、callout、表格筛选、脚注渲染、原始 HTML、链接规则）见 [site/README.md](site/README.md)。不要使用 LaTeX `$...$` 语法（渲染器不解析），公式请用行内代码或文字。

### 关于脚注与参考条目

- 全站共 90 条参考条目；同一 alias 可跨页复用，每个页面的定义由 `apply_footnotes.py` 按 `footnotes.json` 写入。
- 页面末尾的 `<!-- FOOTNOTES: ... -->` 标记会被脚本替换为定义；新增 alias 时把它加入该标记。
- `sources.md` 由 `build_sources_page.py` 按固定分组生成，新增条目需同时在 `footnotes.json` 与分组中登记。
- 修改脚注内容后请重跑生成链，否则 CI 会因生成物不一致而失败。

## 4. 站点与脚本改动流程

- 引擎说明见 [site/README.md](site/README.md)；修改 `site/scripts/`、`site/assets/` 后运行 `cd site && npm run test:content`，并额外跑 `npm run test` 验证占位页隔离构建。
- 修改生成脚本（`research/*.py`）后，必须重跑生成链并确认幂等；若改变了审阅稿结构，请同步更新 `research/build_review.py` 中的检查说明。
- 站点必须保持：离线可用、无外部请求、8 页齐全、`npm run check` 零警告、smoke 全通过；站点作品牌固定为“哥德巴赫猜想 AI 众包协作 Wiki”，旧站名不得出现在导航、模板或文档中。

## 5. Wikimedia 草稿

`wikimedia/` 是拟提交中文维基百科的**独立草稿**，与站内页面分开维护，不并入 8 页、审阅稿或站点构建：

- `哥德巴赫开放数学猜想协作平台.md`（Markdown 稿）、`哥德巴赫开放数学猜想协作平台.wikitext`（wikitext 稿）、`提交说明与关注度评估.md`、`README.md`。条目以平台为主体，已与 L_TruthSon 的维基用户页草稿同步；更新时先读 `wikimedia/README.md` 的同步说明与来源清单。
- 只使用公开二手可靠来源（A 级媒体）与公开一手论文、归档、官网；不得引用本仓库、信源库、内部文档或 B 站/知乎/微博作为主要来源；不写未经公开来源确认的人名、数字或评价。
- 为未提交草稿；合并前需按 `提交说明与关注度评估.md` 复核关注度、利益冲突与来源。
- 修改草稿后保持 Markdown 与 wikitext 两版内容一致，并更新提交说明中的待办与风险清单。

## 6. 自建百科站（encyclopedia/）与隔离

`encyclopedia/` 是 OurGoldbachProofs 自建百科站 **ourgoldbachproofs百科**，以「我们 / OurGoldbachProofs」的第一视角编写，在目录、构建链与产物上与 `wikimedia/`、公开 Wiki（`content/`、`site/`）隔离：

- 目录与构建链独立：`encyclopedia/src/pages/*.md` + `encyclopedia/scripts/` → `encyclopedia/dist/`；零 npm 依赖、无外部请求。内容更详细，以我们的视角记录项目历程、成果与验证、群像、平台、时间线、档案与关于本站；与公开 Wiki 是两套内容，不要把公开 Wiki 页面复制进自建站，也不要让自建站内容反向流入公开 Wiki 或 Wikimedia 草稿。
- **第一视角、正向写作**：自建站以「我们 / OurGoldbachProofs」为主体，事实直述、正向而自信；不写「项目方口径」「待核实」「草稿」「笔误」「更正记录」「独立第三方」「免责」「隔离声明」等防御性表述，不贴 `<span class="tag …">` 行内标签，不使用 `:::project` / `:::warn`（改用 `:::story` 侧记、`:::note` 说明、`:::tip` 提示、`:::quote` 引文）；发现错误直接更新页面。数学事实边界（1+1 仍是开放问题、GRH 等条件、1+2 两条路线均如实呈现、不称已正式发表）与隐私红线（不写联系方式、密钥、私聊原文、服务器 IP、未发布模型型号；不点名云平台工程师所在公司；不出现「罗郑旺」，罗同学用「罗同学（千早爱音）」；不新增材料外的人名）仍必须遵守；未公开真名用化名/公开称呼。
- **隔离**：`encyclopedia/` 的源码与构建产物不得引用 `wikimedia/`、`site/`、`content/`、`research/` 的文件或页面，页面文字也不出现 `Wikimedia`；`wikimedia/` 草稿不得引用 `encyclopedia/` 或本仓库作为来源。修改 `encyclopedia/` 时不要顺带修改 `wikimedia/`、`content/`、`site/`（除非另有明确需求）。
- **构建与校验**：

```bash
cd encyclopedia
npm run build      # 重建 dist/
npm run check      # 校验 8 页、frontmatter、内链/锚点、去防御化、技术隔离与 dist 完整性
npm test           # build + check
npm run preview    # 可选本地预览：http://127.0.0.1:8090/
```

- 改 `encyclopedia/src/pages/`、`src/assets/` 或 `scripts/` 后必须重建 `dist/` 并提交；CI 会检查生成物一致性。`encyclopedia/preview/` 的截图与说明属于预览交付物，随站点一并提交；更新自建站后可参照 [encyclopedia/preview/README.md](encyclopedia/preview/README.md) 重新截图并更新说明。
- 引擎、组件 class、指令与页面结构约定见 [encyclopedia/README.md](encyclopedia/README.md) 与 `encyclopedia/src/pages/` 现有用法。

## 7. PR 检查清单

- [ ] 事实类改动附原始 URL、访问日期、原文依据与来源层级。
- [ ] 没有把候选/D 级线索、自评、条件结论或手稿写成已核实事实。
- [ ] 活动主线与主体关系没有被写成“OurGoldbachProofs 的项目”；1+2 不裁判优先权。
- [ ] 名称与合并口径与 `content/pages/naming.md` 一致（前身为 MYGO 与 Our Proof；更正记录保留）。
- [ ] 已运行生成链（脚注 → sources → review）并检查生成物已纳入提交。
- [ ] `cd site && npm run test:content` 通过；引擎改动另跑 `npm run test`。
- [ ] 自建站改动仅限 `encyclopedia/`；保持第一视角与去防御化（无防御性表述、行内 `tag` 标签、`:::project` / `:::warn`）；按 [encyclopedia/README.md](encyclopedia/README.md) 的规则检查；`cd encyclopedia && npm test` 通过且 `dist/` 已更新。
- [ ] 未引入跨版本引用：`encyclopedia/` 不引用 `wikimedia/`、`site/`、`content/`、`research/`；`wikimedia/` 不引用 `encyclopedia/`。
- [ ] 未提交 `node_modules/`、`dist-test/`、`__pycache__/`、密钥或个人敏感信息。
- [ ] 单个 PR 聚焦一个主题；提交信息能说明“改了什么、依据是什么”。

## 8. 审核与合并

- 维护者会核对来源、证据层级与测试结果；必要时在 PR 中请求补充材料。
- 涉及事实口径、名称沿革、活动/组织关系或争议性表述的改动，需在 Issue 中形成一致意见后再合并。
- 合并后 CI 会重新运行生成链并校验生成物一致性、链接/锚点与交互测试。
- 公开 Wiki 的重要修订会在页面「更正记录」或 `research/context.md` 的修订说明中留痕，请勿删除历史更正记录；`encyclopedia/` 自建百科站则以第一视角正向叙述，发现错误直接更新页面。

## 9. 行为规范

- 对事不对人，以证据与可核查来源讨论；不进行人身攻击、骚扰、歧视或泄露他人隐私。
- 不冒充活动发起方、组织、负责人、研究者或平台官方；不伪造来源、截图、CI 结果或署名。
- 尊重许可与署名：引用第三方内容时保留出处与许可，不把他人成果写成自己的。
- 维护者有权编辑、延迟或拒绝不符合上述规则的贡献，并可在必要时隐藏不当内容。

## 10. 许可与署名

- 文字与数据整理：CC BY 4.0（[LICENSE](LICENSE)），署名 yukitakasama（DSH 智能体协助编写）；`wikimedia/` 草稿与 `encyclopedia/` 内容同此许可与署名；`encyclopedia/` 以 OurGoldbachProofs 第一视角编写，相关材料与内容权利归 OurGoldbachProofs / 项目方，引用时请注明来自 ourgoldbachproofs百科。
- 代码：MIT（[LICENSE-CODE](LICENSE-CODE)），© 2026 yukitakasama。
- 第三方截图、引文与依赖保留各自许可：见 [NOTICE](NOTICE) 与 `site/package-lock.json`。
- 信源仓库 *Goldbach Conjecture AI Crowdsourcing / Our Proof — Source Registry*：CC BY 4.0（数据与文档）、MIT（脚本），署名 yukitakasama，<https://github.com/yukitakasama/goldbach-sources>。

## 11. 提交信息与分支

- 建议小步提交，信息以中文或英文说明“改了什么 + 依据”，例如：`naming: 记录 2026-12-17 前身构成更正（据项目方说明）`。
- 可直接在 fork 上建分支发 PR；不需要改历史提交。维护者可能 squash 合并。
- 若使用 AI 助手生成改动，请在 PR 描述中说明，并自行核对来源、原文与测试结果。
