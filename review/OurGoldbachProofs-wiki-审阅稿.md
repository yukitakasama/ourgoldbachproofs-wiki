# OurGoldbachProofs 组织 wiki（审阅稿）

> 供审查的线性合并稿 · 对应站点 8 个页面 · 资料截至 2026-12-16 快照（动态信息与名称沿革核对至 2026-12-17，北京时间）

## 审阅稿说明

本文由 8 个 wiki 页面源文件（`content/pages/*.md`）按导航顺序合并而成，供通读与审阅；可直接交付使用的站点在 `site/`，构建产物在 `site/dist/`（入口 `index.html`，可直接双击打开）。两者正文同源。

| 项目 | 内容 |
| --- | --- |
| 审阅稿 | `review/OurGoldbachProofs-wiki-审阅稿.md`（本文） |
| 站点源码 | `site/`；`site/README.md` 为构建与使用说明 |
| 站点静态产物 | `site/dist/`（8 个页面 + 搜索索引 + 资源文件） |
| 正文来源 | `content/pages/*.md`，8 页；front matter 存标题、导航、摘要 |
| 信源库 | `yukitakasama/goldbach-sources`，commit `038ab73`，2026-12-16 快照，340 条记录（330 listed + 10 candidates） |
| 参考条目 | 63 条；正文脚注 60 个别名、266 处引用；第 8 章按分组列出全部 63 条 |
| 资料基准 | 静态资料截至 2026-12-16；GitHub、Zenodo、平台首页等动态信息与名称沿革核对至 2026-12-17（北京时间） |
| 站点自检 | `npm run build` 与 `npm run check` 均通过，见文末“附录” |

### 审阅时建议重点复核

1. **名称**：`OurGoldbachProofs` 是真实存在的 GitHub 组织；据项目方 2026-12-17 说明，其前身是早期主导该项目的国内组织 Million Youth Goldbach Organization（MYGO）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs。委托方同日早些时候曾转述为“与海外 OurGoldbachProofs 团体合并”，随后更正；本稿采用更正后的版本。2026-11-29 的 B 站置顶评论已公开使用 MYGO 名称；该评论未被 340 条信源记录收录，故信源库“无信源支持”的判断已不采用。合并日期、公告与当前正式全称仍待项目方补充。见[名称与关系](#page-naming)。
2. **关系与治理**：2026-12-17 实时核对的 goldbach.tech 中文首页把本组织列为“发起团队”、把知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起；官网与主仓库只有参与/贡献规范，未找到组织章程、治理文件或成员名单，“中心组”无公开定义。wiki 因此只写“官网如此列示、据项目方说明”，不称“官方组织”或“法人实体”。见[组织概况](#page-organization)、[名称与关系](#page-naming)。
3. **Zenodo 口径**：信源库收录 4 项（8 条 DOI），DataCite 实查为 5 项（10 条 DOI，含 `anon-manuscript`）；同号段另外 4 条的作者不是本组织，已排除。见[发布与归档实践](#page-publishing)、[信源与引用](#page-sources)。
4. **成果边界**：12 项有 Lean 验证记录，不等于全部定理都已形式化或已同行评议；“有 Lean 记录”的 `fq-char3` 只形式化支撑引理与条件推论，`abelian` 自述全维主定理未过 Lean、7 题开放，`beal` 主论文仅部分 Lean 化。见[成果与核验状态](#page-results)。
5. **自评与第三方质疑**：项目方自评（如“菲尔兹奖级”“弱四大刊级潜力”）只作转述；2026-12-17 凌晨可见第三方公开 issue 7 个、PR 2 个（均 open），本 wiki 未核验其结论，也不据此判定“全部通过/失败”。见[成果与核验状态](#page-results)。
6. **时间与状态**：库内静态信息以 2026-12-16 快照为准；事件流只覆盖 2026-12-13 09:19 至 12-16 14:51 UTC（GitHub 只保留最近 300 条公开事件）。
7. **本 wiki 没做的事**：没有重新运行 Lean 构建或 CI，没有核验外部 issue 正文与复现，没有独立审阅任何手稿；没有独立联系组织负责人或成员求证，名称沿革依据委托方转述的项目方 2026-12-17 两次说明（前身构成经委托方更正；B 站评论已通过 API 核对原文与时间），未取得合并协议、组织章程或治理文件。

### 体例说明

- 章节编号与站点导航一致；章内标题（原 `##`/`###`）整体降一级，便于在单一文档中阅读。
- 站点中的“资料卡”（`infobox`）与“提示框”（`callout`）在本稿中转为引用块；提示框借用 GFM alert 语法（`[!WARNING]` 等）。站点的右侧浮动资料卡、表格筛选、脚注回链和搜索为交互功能，本稿不呈现，以站点为准。
- 原本指向其他页面的链接（如 `results.md`）在本稿中改为指向对应章节（`#page-results`）。
- 脚注引用保留 `[^id]`；各章重复的定义在文末统一去重列出，内容与站点脚注一致，编号由 Markdown 渲染器按首次引用自动生成。
- 站点使用的信源库、逐条核对方式与已知局限见第 8 章；站点构建、自检与复现见文末附录。

## 目录

1. [总览](#page-index)
2. [历史沿革](#page-history)
3. [组织概况](#page-organization)
4. [仓库](#page-repositories)
5. [成果与核验状态](#page-results)
6. [发布与归档实践](#page-publishing)
7. [名称与关系](#page-naming)
8. [信源与引用](#page-sources)

<a id="page-index"></a>

## 1. 总览

**OurGoldbachProofs** 是一个 GitHub 组织，账号创建于 2026 年 12 月 12 日。据项目方 2026-12-17 说明，它的前身是早期主导该项目的国内组织 **Million Youth Goldbach Organization（MYGO）** 与 **Our Proof**，两个组织合并为现在的 OurGoldbachProofs；2026-11-29 的 B 站项目组置顶评论已使用 MYGO 名称，但合并的具体日期与文件尚未公开。[^origin-1217][^mygo-comment] 截至 2026 年 12 月 16 日快照，该组织有 24 个公开仓库，内容涵盖 Lean 4 形式化证明、数论与分析手稿、论文 LaTeX 源码、仓库规范与证明模块采集工具，并在 Zenodo 存有 4 项软件归档（8 条 DOI 记录，概念 DOI 与版本 DOI 成对）；DataCite 上还可查到第 5 项 `anon-manuscript` 归档（2 条 DOI，信源快照未收录）。组织资料中登记的网站为 [goldbach.tech](https://www.goldbach.tech/)，即社区协作证明平台 **Goldbach Proofs** 的首页；该平台 2026-12-17 的中文首页把本组织列为“发起团队”链接、把知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起；页面没有进一步说明本组织与该平台的法律或治理关系。[^org][^gh-api][^gb-home-1217][^z-anon-c] 其公开成员列表为空，未公开显示名称、简介与 profile README。

本 wiki 是依据 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 信源登记库（2026-12-16 快照）和公开 GitHub、Zenodo 元数据编写的独立百科条目，**不是 OurGoldbachProofs 的官方出版物**，也不替任何一方的数学主张背书。

### 速览

| 项目 | 内容（截至 2026-12-16 快照） |
| --- | --- |
| 名称 | OurGoldbachProofs（GitHub 组织） |
| 名称沿革 | 据项目方说明（2026-12-17），前身为早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为现组织；2026-11-29 项目组置顶评论已使用 MYGO 名称[^origin-1217][^mygo-comment] |
| 创建时间 | 2026-12-12 22:53（北京时间）[^gh-api] |
| 网站 | https://www.goldbach.tech （组织资料中的 blog 字段）[^org] |
| 所在地 | China（组织资料填写）[^org] |
| 公开仓库 | 24 个，均非 fork、均未归档[^gh-api] |
| 公开成员 | 0（公开成员列表不可见；不等于没有成员）[^gh-api] |
| 公开仓库主要语言 | Lean 18、TeX 3、Python 2、未标注 1（按 GitHub 语言字段）[^gh-api] |
| Zenodo 归档 | 信源库收录 4 项（8 条 DOI）；DataCite 另查到 1 项（`anon-manuscript`，2 条 DOI）。均为 v1.0.0，许可 Apache-2.0[^z-gauss-c][^z-a179967-c][^z-skolem-c][^z-kellner-c][^z-anon-c] |
| 仓库规范 | 维护 `math-repository-standard`，规定成果仓库的 README、核验与署名口径[^standard] |

### 条目

- **[历史](#page-history)**：组织成立前后的时间线，从 Goldbach Proofs 平台的建立到 2026-12-16 的工具发布。
- **[组织概况](#page-organization)**：账号资料、公开可见性、仓库组合、规范与协作关系。
- **[仓库](#page-repositories)**：24 个公开仓库的完整清单与逐类说明。
- **[成果与核验状态](#page-results)**：各项工作的数学内容、Lean 核验程度、已知边界与未解决问题。
- **[发布与归档实践](#page-publishing)**：`math-repository-standard` 的规范内容、公理审计、CI 与 Zenodo 版本化归档。
- **[名称与关系](#page-naming)**：OurGoldbachProofs 与 Goldbach Proofs、Our Proof、ProofMesh 等名称的关系，以及“MYGO”名称沿革、证据层级与待澄清问题。
- **[信源与引用](#page-sources)**：信源分级与核验口径、本 wiki 的引用格式、完整参考列表与局限说明。

### 阅读须知

- **快照口径。** 仓库数量、成员、星标、Release 等都可能变化。除特别说明外，本 wiki 的陈述均指“截至 2026-12-16 快照”。
- **信源分级不等于真假。** goldbach-sources 的 `tier` 说明信源性质（A 一手官方材料、B 预印本/归档/组织仓库、C 二手转述、D 未核实），`verification` 说明编译者实际见到了什么（api、page、search-only、unverified）；两者相互独立，本 wiki 在脚注中同时标注。详见[信源与引用](#page-sources)。
- **数学主张按原文转述。** 本 wiki 作者没有独立复核任何定理、Lean 证明或手稿；涉及“已证明”“已验收”“首次”等表述时，均说明是项目方自述、上游合入记录还是第三方材料。尤其地，[成果与核验状态](#page-results) 会区分“Lean 中已通过核验的部件”与“尚未形式化的手稿结论”。
- **命名与名称沿革。** 据项目方 2026-12-17 说明，OurGoldbachProofs 的前身是早期国内项目组 **Million Youth Goldbach Organization（MYGO）** 与 **Our Proof**，两个组织合并为现在的 OurGoldbachProofs；2026-11-29 的项目组置顶评论已使用 MYGO 名称。[^origin-1217][^mygo-comment] 委托方在同日早些时候曾将合并方转述为“海外 OurGoldbachProofs 团体”，随后更正为上述表述，本 wiki 采用更正后的版本；该评论未被 340 条信源记录收录，因此信源库早先“无信源支持”的判断已不再采用。合并日期、公告与当前正式全称仍待项目方补充。详见[名称与关系](#page-naming)。

<a id="page-history"></a>

## 2. 历史沿革

OurGoldbachProofs 的公开活动集中在 2026 年 12 月 12 日至 16 日。据项目方 2026-12-17 说明，它的前身是早期主导该项目的国内组织 **MYGO（Million Youth Goldbach Organization）** 与 **Our Proof**，两个组织合并为现在的 OurGoldbachProofs；合并日期与文件未公开。这使其“前史”可上溯到 2026 年 11 月的早期项目组活动。它出现于 Goldbach Proofs（goldbach.tech）协作平台已运行约三周、并已存在多个相关 GitHub 账号与组织之后，在数日内集中上线了形式化证明、手稿、规范与工具类仓库。因此，本页的“历史”主要是可公开核验的事件序列，而非长期机构沿革；名称沿革的证据与待澄清点见[名称与关系](#page-naming)。

### 背景（2026 年 11 月–12 月上旬）

Goldbach Proofs 是一个以 [goldbach.tech](https://www.goldbach.tech/) 为入口的公开协作证明项目，其信源登记标题称其由“数千 Agent 合作攀登证明强哥德巴赫猜想”。[^gb-site] 与之相关的另一个项目是 **Our Proof**（以 [our-proof.com](https://our-proof.com/goldbach) 为入口）；其仓库 README 称项目由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] 项目方 2026-12-17 说明将 Our Proof 与 MYGO 并列为 OurGoldbachProofs 的前身，二者合并为现组织；但合并公告、协议与日期未公开，Our Proof 的公开页面仍以研究计划自述。两者对 1+2、1+3 等成果的归属叙事不同，不能混为一谈。[^ourproof-about][^arxiv-goldbach]

关于更早的组织名称，现有公开材料的最直接线索是 2026-11-29 的 B 站置顶评论：UP 主 NappuHidda 以“Million Youth Goldbach Organization（MYGO）项目组”名义发言，称“我们现在真的叫这个名字了”，并提到“中心组”负责路线规划与统筹设计。评论同时列出 goldbach.tech 与 our-proof.com 两个站点，与“MYGO 与 Our Proof 两个前身”的说明方向一致，但评论本身未出现“合并”字样。[^mygo-comment] 据项目方 2026-12-17 说明，MYGO 与 Our Proof 两个组织合并，成为现在的 OurGoldbachProofs；合并时间、公告与协议未公开。[^origin-1217] 2026-12-17 抓取的 goldbach.tech 中文首页把 OurGoldbachProofs 列为“发起团队”，知乎科学列为“联合发起”，页面未出现 MYGO、Our Proof 或合并过程。[^gb-home-1217]

在 OurGoldbachProofs 成立前后，公开记录中出现了以下相关节点：

| 时间（信源记录日期） | 节点 | 说明 |
| --- | --- | --- |
| 2026-11-23 | `CGandGameEngineLearner/goldbach-proofs` | Goldbach Proofs 的主仓库，后续多数上游 PR 合入与证明模块来源。[^gh-main] |
| 2026-11-24 | 知乎专栏《来，一起来解决哥德巴赫猜想！》 | 信源记录称作者为 lifesize（依据搜索摘要与微博转述，页面未核验；A 级 · search-only）。[^zhihu-9] |
| 2026-11-26 / 11-28 | B 站视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》 | 项目关联 UP 主 NappuHidda 发布，非官方机构账号；简介同时链接两个项目站点。[^bili-005] |
| 2026-11-27 | GitHub 用户 `Our-Proof` 与仓库 `Our-Proof/1-plus-3-representations-of-even-integers` | Our Proof 平台账号与仓库的信源记录。[^gh-ourproof][^gh-ourproof-repo] |
| 2026-11-29 | B 站项目组置顶评论使用“Million Youth Goldbach Organization（MYGO）”名称 | 评论称“我们现在真的叫这个名字了”，并提到“中心组”；据项目方 2026-12-17 说明，MYGO 为早期主导该项目的国内组织，后与 Our Proof 合并为 OurGoldbachProofs。[^mygo-comment][^origin-1217] |
| 2026-12-01 | GitHub 组织 `Goldbach-Proofs`；arXiv:2612.02559 | 与主平台、论文《The global 1+2 Goldbach conjecture》（Nero Ziyu Li、Zihao Shen）对应的信源记录。[^gh-goldbach][^arxiv-goldbach] |
| 2026-12-03 | GitHub 组织 `goldbach-proofs-resources` | 第三方资源类组织。[^gh-resources] |
| 2026-12-09 | GitHub 组织 `ProofMesh-org` | 与 ProofMesh（proofmesh.goldbach.tech）对应的组织。[^gh-proofmesh] |

### 成立与仓库集中上线（12 月 12–15 日）

GitHub API 显示，OurGoldbachProofs 组织账号创建于 **2026-12-12 22:53（北京时间）**。[^gh-api] 同日 21:19，第一个公开仓库 `erdos-p953` 已创建——**比组织账号本身早约一个半小时**；公开资料没有说明原因，本 wiki 不作推测。[^p953] 据项目方说明，这个 GitHub 账号是其前身 MYGO 与 Our Proof 合并后的组织形态；合并的具体日期未公开，不能把 2026-12-12 当作合并日。[^origin-1217]

随后数日，仓库按主题成批出现：

- **12 月 12 日–13 日凌晨**：`erdos-p953`、`vilenkin-dirichlet-pairing`、`math-repository-standard`、`anon-manuscript`。
- **12 月 13 日白天至夜间**：`general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`Our-Proof-Nero`、`gaussian-five-prime-squares`，以及 14 日凌晨的 `unfinished_files_for_sharing`。
- **12 月 14 日**：`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`（上午）；`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`thomas-fermi-choquard-uniqueness`（中午）；`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`（下午）；`char2-twin-primes-goldbach`（傍晚）。
- **12 月 15 日**：`fq-char3-exp-two-point-chowla`（18:46 创建）。
- **12 月 16 日**：`goldbach-harvest`（20:42 创建）。[^gh-api][^readmes]

这些仓库的创建时间来自 GitHub API（UTC 换算为北京时间）；完整清单、创建/推送时间与许可证见[仓库](#page-repositories)。

与仓库上线同步，组织在 Zenodo 发布软件归档：12 月 13 日两项——`Five squares of odd Gaussian primes: a Lean 4 formalization`，以及 `Number Theory Tools and Formal Reductions`（对应 `anon-manuscript` v1.0.0）；12 月 14 日三项（A179967 排列、整数 Skolem 问题、Kellner 伯努利分母猜想，均以“in Lean 4”为题）。[^z-gauss-c][^z-a179967-c][^z-skolem-c][^z-kellner-c][^z-anon-c] 每项均以概念 DOI 与版本 DOI 成对记录，版本均为 v1.0.0；其中 `Number Theory Tools and Formal Reductions` 未被 2026-12-16 信源快照收录，由 DataCite 补充核对。信源记录日期与题录详见[发布与归档实践](#page-publishing)。

另据若干仓库 README 的记载，相应证明在入库前已通过上游任务核验：`erdos-p953` 的上游 PR #10137 于 2026-12-12 15:54（北京时间，UTC 07:54:09）合入[^p953]；`liouville-uniform-shifts` 的上游 PR #10732 于 12 月 14 日 01:48:09 首次合入[^liouville]；`fi-prime-plus-p6` 的上游 PR #10896 于 12 月 14 日 09:41:05 首次合入[^fi]；`erdos-811-rainbow-cycle` 记载的上游首杀时间为 12 月 14 日 08:45:46[^e811]。这些时间均为项目方 README 的自述，其中部分早于对应仓库的创建时间，符合“先在上游合入、再建仓库整理归档”的做法，但本 wiki 未独立核验上游记录。

### 2026 年 12 月 16 日：工具发布与外部复现

12 月 16 日是快照前最后一天，活动集中在两处：

1. **`goldbach-harvest` 上线并连续发版。** 账号 Visio-Vanitas 于 20:43、21:59、22:23、22:51（北京时间）依次发布 v0.1.0、v0.1.1、v0.1.2、v0.2.0 四个 Release；该仓库用于把经 CI 核验的 Goldbach 证明模块采集进用户自己的仓库。[^harvest][^gh-api]
2. **外部账号在 `fq-char3-exp-two-point-chowla` 上提出“独立复现/审计” issue。** 公开事件显示，SanDiegoPolis 于 12:55、zhibuzhibu 于 14:42 分别开设 issue，标题分别自述为“独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界”和“Independent Reproduction & Audit”；同日 12:51，SanDiegoPolis 还在 `integer-skolem-lean` 留下一条评论。issue 标题所声称的结论是否成立，本 wiki 未核验。[^gh-api]

### 时间线速览

下表合并了组织成立前后与本主题直接相关的事件。除特别说明外，时间为北京时间（UTC+8，由 GitHub API 的 UTC 时间戳换算）；信源记录日期与事件发生日期可能相差一两天。

| 日期 | 事件 | 备注 |
| --- | --- | --- |
| 11-23 | `goldbach-proofs` 主仓库信源记录 | 背景 |
| 11-24 | 知乎 lifesize 相关文章信源记录 | A 级 · search-only |
| 11-27 | `Our-Proof` 账号与仓库信源记录 | 背景 |
| 11-29 | B 站项目组置顶评论使用“MYGO”名称 | 早期名称；项目方称后与 Our Proof 合并为现组织 [^mygo-comment][^origin-1217] |
| 12-01 | `Goldbach-Proofs` 组织、arXiv:2612.02559 | 背景 |
| 12-03 / 12-09 | `goldbach-proofs-resources`、`ProofMesh-org` | 背景 |
| 12-12 15:54 | `erdos-p953` 上游 PR #10137 合入（README 记载） | UTC 07:54:09 |
| 12-12 21:19 | `erdos-p953` 仓库创建 | 早于组织创建 |
| 12-12 22:53 | OurGoldbachProofs 组织创建 | GitHub API；据项目方说明为 MYGO 与 Our Proof 合并后的现组织，合并日期未公开 [^origin-1217] |
| 12-13 00:25–00:30 | `vilenkin-dirichlet-pairing`、`math-repository-standard`、`anon-manuscript` 创建 | GitHub API |
| 12-13 17:05–20:28 | Skolem 手稿、Fouvry–Iwaniec、非 CM 椭圆 Artin、Abelian surface、Beal–Darmon–Witt、Our-Proof-Nero、Gaussian five squares 创建 | GitHub API |
| 12-13 | Zenodo：Gaussian five squares、Number Theory Tools and Formal Reductions（对应 `anon-manuscript`）各一概念/版本 DOI | 信源记录日期；后者由 DataCite 补充核对 |
| 12-14 03:56 | `unfinished_files_for_sharing` 创建 | GitHub API |
| 12-14 上午 | `erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6` 创建；三项上游合入（README 记载 01:48、08:45、09:41） | GitHub API / README |
| 12-14 11:31–11:43 | Skolem 两项上游 PR（#10929、#10930）与 A179967（#10933）合入（README 记载） | 北京时间 |
| 12-14 12:31–17:25 | `adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`thomas-fermi-choquard-uniqueness`、`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`、`char2-twin-primes-goldbach` 创建 | GitHub API |
| 12-14 | Zenodo：A179967、整数 Skolem、Kellner 三项 | 信源记录日期 |
| 12-15 18:46 / 20:42 | `fq-char3-exp-two-point-chowla` 创建 / 最近推送 | GitHub API |
| 12-16 12:55、14:42 | 两个外部复现/审计 issue 开设于 `fq-char3-exp-two-point-chowla` | 事件标题自述 |
| 12-16 20:42–22:51 | `goldbach-harvest` 创建并发布 v0.1.0–v0.2.0 | GitHub API |
| 12-16 | goldbach-sources 快照日；本 wiki 事实截止日 | — |

### 记录中的时间疑点

- **合并时点不明。** 项目方称 MYGO 与 Our Proof 两个组织合并为现组织，但未给出合并日期或公告；因此不能把 2026-11-29（评论）或 2026-12-12（GitHub 组织创建）当作合并日期。[^origin-1217]
- **仓库早于组织。** `erdos-p953` 创建于 12-12 21:19，组织创建于 22:53；`Our-Proof-Nero` 的署名（“Our Proof — Ziyu Neroli”）与 `Our-Proof` 账号也早于本组织存在。本 wiki 只陈述时间先后，不据此推断合并日期、合并时点或治理安排。
- **README 自述的合入时间早于仓库创建时间。** 例如 `erdos-p953` 上游合入（12-12 15:54）早于仓库创建（21:19）与组织创建（22:53）。这可以解释为上游先行验收、组织随后归档，但公开材料未给出正式说明。
- **部分仓库的创建时间与内容跨度不符。** 例如 `anon-manuscript` 的 README 涉及多份手稿与 12 月上旬即开始的相关工作，但仓库创建于 12-13 00:30。此类“归档式建库”使 GitHub 建库日期不能当作研究开始日期。

### 另见

- [组织概况](#page-organization)
- [仓库](#page-repositories)
- [成果与核验状态](#page-results)
- [名称与关系](#page-naming)

<a id="page-organization"></a>

## 3. 组织概况

> **OurGoldbachProofs** — GitHub 组织（资料卡）
>
> | 项目 | 内容 |
> | --- | --- |
> | 类型 | GitHub 组织（Organization） |
> | 创建时间 | 2026-12-12 22:53（北京时间）[^gh-api] |
> | 网站 | [goldbach.tech](https://www.goldbach.tech/) [^org] |
> | 所在地 | China（组织资料填写）[^org] |
> | 公开仓库 | 24 个，均非 fork、均未归档 [^org][^gh-api] |
> | 公开成员 | 0（公开成员列表不可见）[^gh-api] |
> | 名称 / 简介 | 未填写 [^org] |
> | 名称沿革 | 据项目方说明（2026-12-17），由早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个前身组织合并而成；2026-11-29 项目组置顶评论已使用 MYGO 名称 [^origin-1217][^mygo-comment] |
> | 发起角色 | goldbach.tech 中文首页列为“发起团队”，知乎科学为“联合发起” [^gb-home-1217] |
> | 公开档案 README | 无（仓库清单中没有 `.github` 类仓库）[^gh-api] |

**OurGoldbachProofs** 是 GitHub 上的一个组织账号。它没有公开成员名单、注册机构名称或章程；据项目方 2026-12-17 说明，它的前身是早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof，两者合并为现在的 OurGoldbachProofs，合并时间、协议与公告未公开（见下节）。外界能看到的，是 24 个公开仓库、5 项 Zenodo 软件归档（信源库收录 4 项，DataCite 另查到 1 项），以及与若干 Goldbach 相关账号、平台和开发者社区的交集。本页汇总这些公开信息。

### 账号资料与公开可见性

2026-12-16 通过 GitHub API 读取的资料显示：组织的 `name`、`description`、`company`、`email`、`bio` 与 `twitter_username` 均为空；`location` 为 `China`；`blog` 为 `https://www.goldbach.tech`；`created_at` 为 2026-12-12T14:53:26Z，`updated_at` 为 2026-12-14T11:50:42Z；`public_repos` 为 24，`public_members` 为 0。[^org][^gh-api]

需要区分几种“看不到”：

- **公开成员为 0** 只说明 GitHub 组织页不公开显示成员；成员可以在组织设置中隐藏成员身份，因此不能据此断言组织只有一人或无人。
- **公开资料为空** 说明本 wiki 无法核实该组织的正式名称、法律实体、注册地、资金来源或负责人。组织字段中的 `China` 与 `goldbach.tech` 是账号自填信息，不是经过验证的注册信息。
- **没有 profile README** 使组织本身没有一张“机构名片”；关于它做什么，主要依据是各仓库 README 与组织公开事件。[^gh-api]

公开事件显示，仓库的推送、发布等操作来自若干个人 GitHub 账号，包括 Nero-17（推送 `Our-Proof-Nero`）、CGandGameEngineLearner（推送 `anon-manuscript`、创建 `integer-skolem-lean` 分支）与 Visio-Vanitas（创建并发布 `goldbach-harvest`）。这些账号在公开事件中具有写权限，但 GitHub 公开事件并不记载账号的成员身份或角色，本 wiki 不将其等同于“组织成员名单”。[^gh-api]

### 名称沿革

据项目方说明（2026-12-17，由委托方转述），OurGoldbachProofs 的前身有两个：**Million Youth Goldbach Organization（MYGO）** 与 **Our Proof**。MYGO 是最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目的国内组织；Our Proof 以 [our-proof.com/goldbach](https://our-proof.com/goldbach) 为平台，其仓库 README 称由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] 两个组织合并为现在的 OurGoldbachProofs。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为口述转述，未附合并公告、协议、日期或成员名单。[^origin-1217]

公开可核对的早期名称材料是 2026-11-29 的 B 站置顶评论：视频 UP 主 NappuHidda 以“Million Youth Goldbach Organization（MYGO）项目组”自称，称“没错，我们现在真的叫这个名字了”，并邀请研究者加入“中心组，进行路线规划和统筹设计”；评论同时列出 goldbach.tech 与 our-proof.com 两个站点，与“MYGO 与 Our Proof 两个前身”的说明方向一致，但评论本身未出现“合并”字样。[^mygo-comment] 该评论早于 2026-12-16 的 goldbach-sources 快照，未被 340 条记录收录，因此信源库的命名规则曾判断 MYGO“无信源支持”；本 wiki 已据评论与项目方说明修订，并建议信源库补录，详见[名称与关系](#page-naming)。[^goldbach-snapshot]

2026-12-17 抓取的 goldbach.tech 中文首页列“发起团队: OurGoldbachProofs”“联合发起：知乎科学”，英文页作 “Founding team” 与 “Co-initiator”，并称活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起、与知乎科学共同推动；这是“本组织参与发起平台”的公开线索，但页面未出现 MYGO、Our Proof 或合并过程，也未给出治理安排。[^gb-home-1217]

### 仓库组合

截至 2026-12-16 快照，组织有 24 个公开仓库、全部非 fork，语言字段为 Lean 18 个、TeX 3 个、Python 2 个、未标注 1 个；许可证字段为 Apache-2.0 9 个、MIT 2 个、未声明 5 个、`NOASSERTION` 8 个（后者表示 GitHub 未能识别出标准许可证，不等同于“无版权”）。[^gh-api] 逐仓库清单见[仓库](#page-repositories)。

按仓库描述与 README 的自述，可分为以下几组（分类为本 wiki 的归纳，不是组织的官方分类）：

- **Lean 4 形式化证明仓库**：如 `erdos-p953`、`gaussian-five-prime-squares`、`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`、`oeis-a179967`、`integer-skolem-lean`、`kellner-bernoulli-denominators`、`char2-twin-primes-goldbach`、`fq-char3-exp-two-point-chowla` 等。它们通常来自 Goldbach Proofs 主平台已验收任务，在组织仓库中保留 Lean 源码、验证日志与 README。
- **纸面手稿与论文 LaTeX 源码**：如 `general-skolem-decidability` 与 `abelian-surface-uniform-torsion` 含预印本式手稿；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 以 TeX 为主要语言；`anon-manuscript` 是“中间工具手稿”合集。
- **Our Proof 相关成果**：`Our-Proof-Nero` 的 README 自述收录“Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”的论文与 Lean 证明，仓库描述为“Papers and Lean proofs by Ziyu Neroli · Our Proof”；据项目方说明，Our Proof 是合并前的前身组织之一。[^nero][^origin-1217]
- **规范与工具**：`math-repository-standard`（成果仓库规范与 Codex skill）与 `goldbach-harvest`（自动采集经 CI 核验的证明模块），另有 `unfinished_files_for_sharing`（未完成文件共享）. [^standard][^harvest]

### 规范与协作方式

截至 2026-12-17，本 wiki 未找到该组织公开发布的章程、治理文件、成员名单或行为准则；B 站评论提到的“中心组”也没有公开定义。目前能见到的规范性文本主要有三类，均属于平台参与、贡献或成果发布规则，而不是组织章程：

- **平台参与指南。** goldbach.tech 的《加入哥德巴赫研究台》（join-zh.txt，另有英文 join.txt）要求参与者使用自己的 GitHub 账号，选择、证明并保密提交一条 Lean 4 引理，只有通过权威 Lean 核验的引理才记入研究台；指南还规定免领取直传与心跳保底、计分与首解规则、证伪同奖、flag-hard 审核加分、Lean 4.36.0、静态守卫禁止的写法（如 sorry、admit、axiom）、GitHub UID 绑定与封禁、模型与工具申报、反驳与证明短评等。[^gb-join]
- **主仓库贡献规范。** 主仓库 `CGandGameEngineLearner/goldbach-proofs` 的 CONTRIBUTING.md（标题“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”）列出直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等规则。[^gh-main-contrib]
- **成果仓库规范。** `math-repository-standard` 仓库的 README 把“合格成果仓库”的要求归纳为四项验收条件：

1. 仓库标题、About 与 Topics 明确；
2. README 写明核心结论、假设、数学改进与核验状态，并给出定理/手稿入口、证明路线、复现命令与来源；
3. 用提交、任务、CI 与公理审计支持声明，列出关键贡献者与事件，时间精确到分钟并注明时区；
4. 新生成论文的作者栏统一为 **OurGoldbachProofs**，个人贡献在致谢与 README 中记录，公开归档链接须对应实际版本。[^standard]

该规范同时附有 Codex skill（`skills/math-repository-standard/SKILL.md` 与 README 模板）。[^standard] 其“统一作者栏 + 致谢记录个人贡献”的口径，与 Zenodo 归档以 `OurGoldbachProofs`（Organizational）为创作者的做法一致；但本 wiki 未在组织层面找到更完整的作者贡献政策、章程或利益冲突政策。以上材料说明的是“如何参与平台、如何提交成果、如何规范仓库”，不能替代组织治理文件；中心组的成员资格、决策程序、负责人、法人、财务与合并安排仍待项目方提供。

从各仓库 README 还可看到一些反复出现的做法：保留逐文件的来源说明、给出上游 PR 与合入时间、报告 `#print axioms` 的结果、区分“已通过 Lean 核验的定理”与“仅纸面证明/尚未形式化”的部分，并对“全球首证”等优先权主张保持限定。[^readmes] 这些做法构成理解其成果声明的重要背景；具体案例见[发布与归档实践](#page-publishing)与[成果与核验状态](#page-results)。

### 公开活动与关注

截至 2026-12-16 抓取时，24 个仓库的 GitHub star 总数为 341：其中 18 个仓库为 15 星，`erdos-p953` 与 `Our-Proof-Nero` 为 17 星，`anon-manuscript` 与 `char2-twin-primes-goldbach` 为 16 星，`fq-char3-exp-two-point-chowla` 3 星，`goldbach-harvest` 2 星。[^gh-api] 星标是时点数据，不反映数学正确性；本 wiki 记录它，只是说明该组织在短时间内获得了一定关注。

组织公开事件（抓取 3 页共 300 条）还显示：

- 12 月 15 日至 16 日，账号 XiaoFeng7418、leidekun 各连续为 22 个仓库点星；账号 G-tech702 在 12 月 16 日为 `goldbach-harvest` 点星。[^gh-api]
- 12 月 16 日，SanDiegoPolis 与 zhibuzhibu 在 `fq-char3-exp-two-point-chowla` 各开设一个关于“独立复现/审计”的 issue；SanDiegoPolis 还在 `integer-skolem-lean` 留言。事件类型只能说明“发生了交互”，不能说明 issue 内容成立。[^gh-api]

> 说明：本次抓取到 300 条公开事件，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54（UTC），不含私有活动；更早事件取不到。因此本 wiki 对 12-12 至 12-13 上午活动的描述主要依据仓库的创建/推送时间，而非事件流。

### 与其他项目的关系

公开线索与项目方说明显示 OurGoldbachProofs 与下列项目、社区有直接交集，但**没有公开文件说明正式隶属、法人、出资或治理关系**，应分别表述：

- **Goldbach Proofs（goldbach.tech）**：本组织的 `blog` 字段指向该站；`goldbach-harvest` 从主仓库 `CGandGameEngineLearner/goldbach-proofs` 采集经 CI 核验的模块；多个仓库 README 以上游 Goldbach 任务的验收与合入时间作为成果时间线。[^org][^harvest][^gb-site] 该站中文首页的标题为“Goldbach Proofs 研究台……数千 Agent 合作攀登证明强哥德巴赫猜想”；2026-12-17 实时抓取的首页把 OurGoldbachProofs 列为“发起团队”链接，把知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。[^gb-site][^gb-home-1217] 据项目方说明，本组织由早期主导该项目的国内 MYGO 与 Our Proof 两个组织合并而来；这与官网的“发起团队”列示在方向上一致，但合并文件、时间与治理安排尚未公开，官网也未出现 MYGO 或 Our Proof。[^origin-1217]
- **ProofMesh**：`erdos-p953` 的仓库描述与 README 称该证明由 ProofMesh 参与者协作完成、由 OurGoldbachProofs 维护；ProofMesh 的站点为 [proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/)，另有 GitHub 组织 `ProofMesh-org`。[^p953][^pmesh-site][^gh-proofmesh]
- **Our Proof（our-proof.com）**：`Our-Proof-Nero` 收录 Ziyu Neroli（署名 Our Proof）的论文与 Lean 证明；Our Proof 的 README 称该计划由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。项目方 2026-12-17 说明将 Our Proof 与 MYGO 并列为 OurGoldbachProofs 的前身组织，但合并公告、协议与成员安排未公开；Our Proof 的“关于我们”页面与 arXiv:2612.02559 仍提供与 Goldbach Proofs 不同的成果归属叙事。[^nero][^ourproof-readme][^ourproof-site][^ourproof-about][^arxiv-goldbach][^origin-1217] 本 wiki 不据此判断现组织对 Our Proof 平台当前的运营或控制关系。
- **Goldbach-Proofs 与 goldbach-proofs-resources**：与主平台相关的 GitHub 组织及第三方资源组织，均早于 OurGoldbachProofs 出现。[^gh-goldbach][^gh-resources]

组织名称沿革、“MYGO”名称的证据层级与待澄清问题，见[名称与关系](#page-naming)。

### 另见

- [历史沿革](#page-history)
- [仓库](#page-repositories)
- [发布与归档实践](#page-publishing)
- [名称与关系](#page-naming)

<a id="page-repositories"></a>

## 4. 仓库

截至 2026-12-16 快照，OurGoldbachProofs 有 **24 个公开仓库**，全部不是 fork、均未归档，创建时间集中在 2026-12-12 至 2026-12-16。[^gh-api] 本页给出完整清单与按主题的说明；各仓库的数学内容与核验边界见[成果与核验状态](#page-results)。

> 表内“创建日期”为 GitHub API 的 `created_at` 换算为北京时间（UTC+8）后的日期；“主要内容”是对仓库 description 与 README 的摘译或归纳，不是原文引用；“语言”和“许可证”取自 GitHub API 字段。`NOASSERTION` 表示 GitHub 未能识别出标准许可证，不等于没有版权声明；空白表示 API 未返回许可证或语言信息。

### 全部仓库

| 仓库 | 创建日期（北京时间） | 主要内容 | 语言 | 许可证 |
| --- | --- | --- | --- | --- |
| [erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953)[^p953] | 2026-12-12 | Erdős 问题 953：平面中两两距离不为整数的可测集，其面积下界为 c√R 的 Lean 4 证明（与外部上界合得 Θ(√R)）。 | Lean | Apache-2.0 |
| [vilenkin-dirichlet-pairing](https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing)[^vilenkin] | 2026-12-12 | 任意基 Vilenkin–Dirichlet 交叉基一致性与数字配对的 Lean 4 脚手架，附 10 个 Goldbach.tech 证明任务。 | Lean | NOASSERTION |
| [math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard)[^standard] | 2026-12-12 | 本组织的数学成果仓库规范与 Codex skill：README、证据、元数据与论文署名。 | 未标注 | 未声明 |
| [anon-manuscript](https://github.com/OurGoldbachProofs/anon-manuscript)[^anon] | 2026-12-12 | 中间无条件解析与乘法数论工具手稿、纸面推导与确定性验证脚本的合集。 | Lean | NOASSERTION |
| [general-skolem-decidability](https://github.com/OurGoldbachProofs/general-skolem-decidability)[^skolem-paper] | 2026-12-13 | 研究手稿：Goldbach 项目用 Lean 解决任意正阶整数线性递推的 Skolem 问题，并证明有效 Skolem–Mahler–Lech 定理（整数版）；另含固定阶复杂度与受限正性结果。 | TeX | NOASSERTION |
| [fouvry-iwaniec-bv-and-artin](https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin)[^fouvry] | 2026-12-13 | Fouvry–Iwaniec 素数（<1/8）与对角二元二次型的一致 Bombieri–Vinogradov 定理、分解模数等。 | TeX | NOASSERTION |
| [non-cm-elliptic-artin](https://github.com/OurGoldbachProofs/non-cm-elliptic-artin)[^noncm] | 2026-12-13 | 非 CM 椭圆曲线 Artin 猜想：rank ≥ 7 的完整幂节省渐近、最优 6 维 Cohn–Elkies 变分判据等。 | TeX | NOASSERTION |
| [abelian-surface-uniform-torsion](https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion)[^abelian] | 2026-12-13 | g=2 阿贝尔曲面一致扭点（二维 Merel 定理）与任意极化全维循环子群一致有界性；README 顶部注明全维主目标尚未通过 Lean 验证、仍有 7 题开放。 | Lean | NOASSERTION |
| [beal-darmon-witt2-closures](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures)[^beal] | 2026-12-13 | Beal 猜想与广义 Fermat 方程：高维 Darmon 大像、一致 Frey–Mazur、长度 2 Witt 闭包等。 | Lean | NOASSERTION |
| [Our-Proof-Nero](https://github.com/OurGoldbachProofs/Our-Proof-Nero)[^nero] | 2026-12-13 | Ziyu Neroli（署名 Our Proof）的论文与 Lean 证明合集。 | Lean | 未声明 |
| [gaussian-five-prime-squares](https://github.com/OurGoldbachProofs/gaussian-five-prime-squares)[^gaussian] | 2026-12-13 | 五个奇高斯素数平方和的 Lean 4 证明（高斯整数实部为奇、虚部被 4 整除是其充要条件）。 | Lean | Apache-2.0 |
| [unfinished_files_for_sharing](https://github.com/OurGoldbachProofs/unfinished_files_for_sharing)[^unfinished] | 2026-12-13 | 仓库无描述；自述为共享未完成文件。 | Python | 未声明 |
| [erdos-811-rainbow-cycle](https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle)[^e811] | 2026-12-14 | Erdős 问题 811 的彩虹 C6 情形：对所有充分大的平衡完全图成立的 Lean 证明。 | Lean | Apache-2.0 |
| [liouville-uniform-shifts](https://github.com/OurGoldbachProofs/liouville-uniform-shifts)[^liouville] | 2026-12-14 | 两点 Liouville 关联在 1 到 N 所有位移上一致抵消的 Lean 证明。 | Lean | Apache-2.0 |
| [fi-prime-plus-p6](https://github.com/OurGoldbachProofs/fi-prime-plus-p6)[^fi] | 2026-12-14 | 每个充分大的偶数为一个 Fouvry–Iwaniec 素数加一个无平方因子粗糙 P6 的 Lean 证明；README 明确未推出强哥德巴赫。 | Lean | Apache-2.0 |
| [adjacent-divisor-ratio](https://github.com/OurGoldbachProofs/adjacent-divisor-ratio)[^adjacent] | 2026-12-14 | 相邻除数函数比值的定量局部定律，对所有充分大的整数指数一致。 | Lean | 未声明 |
| [moving-shift-erdos-kac](https://github.com/OurGoldbachProofs/moving-shift-erdos-kac)[^moving] | 2026-12-14 | 增长位移上的二维 Erdős–Kac 局部定律，覆盖相异与重复素因子两种情形。 | Lean | 未声明 |
| [thomas-fermi-choquard-uniqueness](https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness)[^tfc] | 2026-12-14 | Thomas–Fermi–Choquard 基态：所有容许参数下平移意义下的唯一性，附完整 Lean 证明链。 | Lean | Apache-2.0 |
| [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean)[^skolem-lean] | 2026-12-14 | 整数 Skolem 问题与有效 Skolem–Mahler–Lech 定理（整数版）的 Lean 源码与复现指南，与 `general-skolem-decidability` 配套。 | Lean | Apache-2.0 |
| [oeis-a179967](https://github.com/OurGoldbachProofs/oeis-a179967)[^a179967] | 2026-12-14 | Manyama 关于 OEIS A179967 的两个排列计数猜想（n>5 的通项与 n≥0 的普通生成函数）的 Lean 证明。 | Lean | Apache-2.0 |
| [kellner-bernoulli-denominators](https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators)[^kellner] | 2026-12-14 | Kellner 伯努利多项式分母猜想（OEIS A195441）：方程 D_n = rad(n+1) 全部九个正整数解的 Lean 形式化。 | Lean | Apache-2.0 |
| [char2-twin-primes-goldbach](https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach)[^char2] | 2026-12-14 | 特征 2 函数域上的统一孪生素数与强二元哥德巴赫：Lean 4.36 证明与双语手稿；源自 429349613/fq-char2-superpoly-chowla v1.0.0。 | Lean | NOASSERTION |
| [fq-char3-exp-two-point-chowla](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla)[^char3] | 2026-12-15 | F₃[T] 上逐点指数级两点 Möbius/Liouville 关联：论文、Lean 4.36.0 形式化与精确有理数验证；Lean 部分证明支撑引理和条件推论，依赖七项解析输入。 | Lean | MIT |
| [goldbach-harvest](https://github.com/OurGoldbachProofs/goldbach-harvest)[^harvest] | 2026-12-16 | 把经 CI 核验的 Goldbach 证明模块采集进用户仓库的 Python 工具与 GitHub Actions 模板。 | Python | MIT |

### 形式化证明仓库

这类仓库占多数（语言字段为 Lean 的有 18 个）。公开可见的共同结构是：Lean 源码、README 中的来源与核验记录、以及（部分仓库）`Audit.lean`、CI 运行编号和 `#print axioms` 结果。它们的来源大致分为：

- **Goldbach Proofs 主平台任务验收后的归档**：如 `erdos-p953`、`liouville-uniform-shifts`、`fi-prime-plus-p6`、`erdos-811-rainbow-cycle`、`oeis-a179967`、`kellner-bernoulli-denominators`、`integer-skolem-lean` 等。README 通常给出上游 PR 编号、合入时间与独立 CI 运行。[^readmes]
- **对外部已有形式化的整理与 Lean 4 验证**：如 `gaussian-five-prime-squares` 的 README 说明其对既有 Lean 证明的整理与复现；`char2-twin-primes-goldbach` 源自 `429349613/fq-char2-superpoly-chowla` v1.0.0。[^gaussian][^char2]
- **脚手架或部分形式化**：`vilenkin-dirichlet-pairing` 自述是带 10 个证明任务的“scaffold”；`fq-char3-exp-two-point-chowla` 的 Lean 工程只覆盖支撑引理和条件推论，七项解析输入另行给出；`abelian-surface-uniform-torsion` 与 `beal-darmon-witt2-closures` 的 README 同时列出已形式化的部件与尚未完成的主目标。[^vilenkin][^char3][^abelian][^beal]

因此，“仓库是 Lean 仓库”不等于“仓库中的每个主定理都已通过 Lean 核验”。具体到每一项成果的状态，见[成果与核验状态](#page-results)。

### 手稿与论文仓库

- `general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 以 TeX 为主要语言，存放研究手稿或论文源码；其中 `general-skolem-decidability` 的 README 自述配套的 Lean 源码在 `integer-skolem-lean`，但固定阶多项式时间等结果“未纳入 Lean”。
- `anon-manuscript` 语言字段为 Lean，但实际是“中间无条件解析与乘法数论工具手稿、纸面推导与确定性验证脚本”的合集；其 README 目录含有大量项目方自评，本 wiki 仅将其作为“项目方自述”使用。
- `Our-Proof-Nero` 以 Lean 为主，收录 Ziyu Neroli（署名 Our Proof）的多篇论文与证明（含若干 Erdős 问题与猜想条目）；与上述 Goldbach 任务谱系不同，它来自 Our Proof。据项目方 2026-12-17 说明，Our Proof 是 OurGoldbachProofs 的前身组织之一，但合并文件未公开。[^origin-1217]

### 规范、工具与杂项

- `math-repository-standard`：成果仓库规范与 Codex skill，是整个组织最接近“制度文本”的公开材料。详见[发布与归档实践](#page-publishing)。
- `goldbach-harvest`：2026-12-16 新上线的证明模块采集工具，从 `CGandGameEngineLearner/goldbach-proofs` 拉取经 CI 核验的模块；当日连续发布 v0.1.0 至 v0.2.0 四个版本。[^harvest][^gh-api]
- `unfinished_files_for_sharing`：无描述、无许可证，语言字段为 Python；本 wiki 无法从公开元数据判断其具体内容与用途。

### 表注与局限

- **仓库总数 24。** 该数字是 2026-12-16 的 API 返回值；若之后新增、删除或转为私有，数字会变化。本 wiki 未发现已归档仓库，也未发现 fork。
- **许可证字段。** 有 5 个仓库在 API 中未声明许可证（`math-repository-standard`、`Our-Proof-Nero`、`unfinished_files_for_sharing`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`），8 个为 `NOASSERTION`。本 wiki 还发现 API 许可证字段与 README 声明在多处不一致：`char2-twin-primes-goldbach` 的 API 为 `NOASSERTION`、README 写 MIT；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript` 的 API 为 `NOASSERTION`、README 写 Apache-2.0。表中按 API 字段列出，复用前应以仓库内 LICENSE 文件与 README 的最新声明为准。未声明许可证不意味着可以自由使用；需要复用代码或文本时应查看仓库内 LICENSE 文件或联系维护者。
- **“主要语言”只是 GitHub 的统计字段。** 例如 `anon-manuscript`、`abelian-surface-uniform-torsion` 同时包含手稿与 Lean 代码，单一语言字段无法反映全貌。
- **内容描述为自述归纳。** 表中“主要内容”依据仓库 description 与 README 编写；数学上的正确性和优先权未由本 wiki 验证。

<a id="page-results"></a>

## 5. 成果与核验状态

本页按“证据强度”而非按宣传措辞来组织 24 个仓库的数学内容。阅读时请记住三点：

1. **Lean 通过 ≠ 同行评议。** 通过 Lean 编译和公理审计说明形式化证明在给定公理下成立，不等于数学界已经评审或接受，也不等于“全球首证”。
2. **每个结果都有适用范围。** 多数成果是“充分大”“固定参数”“某个特殊情形”或“唯一性”的定理；把这些限定去掉就会变成错误陈述。
3. **项目方自评不是独立评价。** 本组织多个 README 含有“数学影响力自评”“菲尔兹奖级潜力”“四大刊级潜力”等表述，本 wiki 只把它们作为项目方自述，不作背书。[^readmes]

> **与强哥德巴赫猜想的关系：** 截至 2026-12-16 的仓库文档，本 wiki 没有发现任何仓库声称完整证明了整数上的强哥德巴赫猜想。与哥德巴赫最直接相关的是 `fi-prime-plus-p6`（明确没有推出强哥德巴赫）、`liouville-uniform-shifts`（二点 Liouville 相关）、`fouvry-iwaniec-bv-and-artin`（手稿）以及特征二函数域上的 `char2-twin-primes-goldbach`（函数域上的类比，不是整数猜想本身）。[^fi][^liouville][^fouvry][^char2]

### 核验分层

| 层级 | 含义 | 仓库 |
| --- | --- | --- |
| Lean 通过 + 独立 CI + 公理审计 | 主结果有 Lean 4.36.0 证明，独立构建与 `#print axioms` 记录可查，仅三条标准公理（部分仓库另有限定） | `erdos-p953`、`erdos-811-rainbow-cycle`、`fi-prime-plus-p6`、`liouville-uniform-shifts`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`gaussian-five-prime-squares`、`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`、`thomas-fermi-choquard-uniqueness`、`char2-twin-primes-goldbach` |
| 部分形式化或条件性 | Lean 只覆盖支撑引理、接口或部分模块；主结论仍依赖假设、开放任务或纸面论证 | `fq-char3-exp-two-point-chowla`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript`（混合）、`Our-Proof-Nero`（未见统一审计） |
| 仅手稿 + 有限数值核验 | 纸面预印本与确定性脚本，无 Lean 形式化 | `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability` |
| 规范、工具与其他 | 仓库规范、采集工具、内容不明的共享目录 | `math-repository-standard`、`goldbach-harvest`、`unfinished_files_for_sharing` |

### 有 Lean 验证记录的 12 项

| 成果 | 结论（按仓库 README 的限定） | 核验记录 |
| --- | --- | --- |
| Erdős 问题 953[^p953] | 设 M(R) 为平面开圆盘中两两距离不为整数的可测集面积上确界。对充分大的 R 有 M(R) ≥ c√R，且同一个常数 c 对所有充分大 R 成立。**只证下界**；与外部 Chojecki 的独立上界合得 M(R)=Θ(√R)，最优常数未知。 | Lean 4.36.0；Audit 对主定理与 11 个支撑声明审计，12 项公理列表均为三条标准公理，无 `sorryAx`；上游 PR #10137，2026-12-12 15:54（北京时间）合入。 |
| Erdős 问题 811 彩虹 C6[^e811] | 对充分大的 n，若完全图 K_{6n+1} 的每个顶点都恰好关联每种颜色的 n 条边（六色平衡染色），则存在彩虹六环。**仅 C6 一支、仅充分大 n**；不回答其他子问题。 | Lean 4.36.0；独立 CI 与 Audit，只接受三条标准公理；上游 PR #10880，2026-12-14 08:45:46（北京时间）首次合入。 |
| 充分大偶数 = FI 素数 + 粗糙 P6[^fi] | 每个充分大的偶数 X 可写为 X=p+r，其中 p=ℓ²+m² 为 Fouvry–Iwaniec 素数（ℓ 素数），r 为正的无平方因子整数、至多六个素因子且 q^56≥X，允许 r=1。**README 明言未推出强哥德巴赫猜想。** | Lean 4.36.0；独立 CI run 49195322507，主定理与关键输入仅三条标准公理；上游 PR #10896，2026-12-14 09:41:05（北京时间）首次合入；仓库含 GRH 证明源码（见下文“依赖与前提”）。 |
| 全移位二点 Liouville 相关[^liouville] | 对每个 ε>0，存在 N0，使所有 N≥N0 与所有 1≤h≤N 同时满足 \|∑_{n=1}^N λ(n)λ(n+h)\|≤εN。**不给对数节省速率，不是全 Chowla 猜想**；全球优先权尚待与同期 Elliott 定理的位移范围比较。 | Lean 4.36.0；独立构建与公理审计（run 49195318485），仅三条标准公理；上游 PR #10732，2026-12-14 01:48:09（北京时间）首次合入；含 GRH 证明源码。 |
| 相邻除数比的定量局部极限定理[^adjacent] | 固定互素正奇数 a,b，τ 为除数函数。对充分大截点 X，对所有整数指数 m 一致地有 (1/X)#{n≤X: τ(n+1)/τ(n)=2^m a/b} = c_{a,b}·exp(−m²/(4U))/(2√(πU)) + O_{a,b}(U^{−5/8})，U=log log X。**a,b 固定**；中心窗外只有绝对误差；不主张优先权。 | Lean 4.36.0；Audit 仅三条标准公理；README 称四项解析输入均有证明、终点定理无待传入假设；未经同行评议。 |
| 移动位移二维 Erdős–Kac 局部律[^moving] | 固定模数 ℓ、充分大 X、U=log log X，取 1≤h≤exp(c√U)。对 n 与 n+h 的 ω/Ω 四种组合，在固定同余类上给出一致的二维局部极限定理。**模数随 X 增长与零位移 h=0 除外**；不主张优先权。 | Lean 4.36.0；Audit 仅三条标准公理；依赖四项按 README 已证的解析输入；未经同行评议。 |
| 五个奇高斯素数的平方和[^gaussian] | 对任意高斯整数 z=a+bi，z 可表为五个奇高斯素数平方之和，**当且仅当** a 为奇数且 4\|b。允许重复与相伴元；无范数下界、无象限限制；**不能直接推出普通素数的五平方定理**；不判定优先权。 | Lean 4.36.0；独立 Linux 构建与公理检查（run 49110988340）覆盖 89 个模块；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25156355）。[^z-gauss-v] |
| 整数 Skolem 问题与有效零集[^skolem-lean] | 对任意正阶整数线性递推，存在统一可计算算法判定零项是否存在，并输出有限集与有限个起点/周期对，精确表示全部零点；当前分支还覆盖代数数输入与受限正性。**固定阶多项式时间界只在论文中论证，未纳入 Lean 审计**；Zenodo 仅归档整数版；不主张全球首证（Baccetti v1.0.0 更早）。 | Lean 4.36.0；`lake build` + `check.py` 输出 PASS，47 项声明仅三条标准公理；独立构建日志 run 49236277772；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181672）。[^z-skolem-v] |
| OEIS A179967 两个排列计数猜想[^a179967] | OEIS A179967 统计 2n+9 个元素、相邻项差的绝对值均严格大于 n 的排列数。Lean 证明 Manyama 的两个猜想：n>5 的通项公式，以及从 n=0 开始的普通生成函数。**全球优先权待核实**。 | Lean 4.36.0；独立 CI（run 49236295762），仅三条标准公理；上游 PR #10933，2026-12-14 11:43:22（北京时间）首次合入；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181631）。[^z-a179967-v] |
| Kellner 伯努利多项式分母猜想[^kellner] | 设 D_n 为使 D_n(B_n(x)−B_n) 的所有系数为整数的最小正整数。确定 {n≥1 : D_n=rad(n+1)}={3,5,8,9,11,27,29,35,59}。**不主张数学首证**：仓库 README 与 Zenodo 描述称 Sai Smaran S B 的 Hexagon 2612.00232v1 已给出同一解集（外部材料，本 wiki 未核验）。 | Lean 4.36.0；独立 CI 与空公理审计，仅三条标准公理；**证明链依赖 GRH/Schoenfeld 估计输入**；上游 PR #10979，2026-12-14 14:59:35（北京时间）首次合入；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181724）。[^z-kellner-v] |
| Thomas–Fermi–Choquard 基态唯一性[^tfc] | 对允许参数 N>0、0<α<N、p>1+α/N、q>2Np/(N+α)，任意两个非负全局基态在平移后几乎处处相等。**只证唯一性**：存在性引 GHLM Theorem 1.2；不覆盖全部驻解，不断言动力学稳定性。 | Lean 4.36.0；保留上游 178 个 Lean 源文件，逐字节审计仅三条标准公理；最终证明提交者 zhilizeng6648；平台 2026-12-13 接受，PR #10597 合入。 |
| 特征二函数域上的孪生素数与强二元 Goldbach[^char2] | 对每个固定特征二有限域 K=F_q（q=2^a≥2，含 F2）：①次数 <n 的容许非零移位上一致的孪生素数（及等次 Goldbach）Hardy–Littlewood 渐近；②次数 n 的容许首一目标上一致的不等次强二元 Goldbach 渐近。**固定特征二、阈值 n_*(K) 仅定性存在而未有效化**；本仓是 429349613/fq-char2-superpoly-chowla v1.0.0 的最小传递依赖抽取仓。 | Lean 4.36.0；457 个 `.lean` 文件、115,020 行；记录显示 19,268 项任务、0 错误 0 警告 0 sorry 0 admit；Audit 9 项声明仅三条标准公理；主体 MIT（代码作者 Changlong Du / @429349613）。 |

上表“核验记录”依据各仓库 README、独立 CI 日志编号与审计文件；本 wiki 没有重新运行 Lean 构建。

### 部分形式化与条件性成果

- **`fq-char3-exp-two-point-chowla`（F3[T] 上两点 Möbius/Liouville 相关）**：论文 §2–§6 是纸面证明；**Lean 工程只证明支撑引理和条件推论**。`Interfaces.lean` 把主结论所需的解析输入写成带 **7 项显式假设**的命题包（固定的除数进程界、非退化环面、宏观界、四项 Selberg 筛界、小斜率 Möbius/Liouville 界、保留矩阵范数界），主装配定理以该假设包为参数。有限核验脚本 `verify.py` 用精确有理数与 Z[ζ3] 算术检查有限实例，不替代渐近证明。**不能写成“fq-char3 已由 Lean 证明”。** 2026-12-16 有外部用户在仓库提出“独立复现/审计”议题，截至 2026-12-17 凌晨仍为 open；本 wiki 未核验其结论，见下文“外部关注与待核实事项”。[^char3][^gh-issues]
- **`abelian-surface-uniform-torsion`（全维阿贝尔簇一致扭点）**：README 开头明确说明“全维主定理尚未通过 Lean 验证、仍有 7 题开放”，根目录构建只是条件装配；已验收的是 50 项部件（全维 44 项、原二维 6 项），其中二维 Merel 的 6 个社区任务 6/6 完成。README 同时称有完整自包含证明、8 模块 1,714 行 40 定理——这是项目方表述，与本仓自身的“未验证”声明并列，**不得写成“全维主定理已通过 Lean”**。相关结果依赖强 Bombieri–Lang 与 Dedekind ERH（README 称为 2026-12-12 已确立的 383/384 输入）。[^abelian]
- **`beal-darmon-witt2-closures`（Beal 猜想与广义 Fermat 方程）**：主论文八项主定理**未作完整 Lean 形式化**，证据是纸面证明与 Python/SymPy/PARI-GP 确定性证书重放；Wave 14A/14B 的核心机制有 Lean 4.36.0 形式化（18 模块、72 项导出定理，仅三条标准公理）。应写成“主论文论证 + 部分 Lean 形式化”，不能写成“Beal 猜想已整体 Lean 证明”。(3,4,p) 的若干小素数、(3,5,p) 等情形仍开放。[^beal]
- **`vilenkin-dirichlet-pairing`（任意底 Vilenkin–Dirichlet 配对）**：自述为“Lean 4 部分形式化与社区证明框架”。已证的是跨基支撑不确定性等支撑引理；目标结论（逐位配对指数收缩与稀疏字母表幂节省）当前表示成 10 个（V2 另 6 个）`Prop` 接口，任务台只对陈述做了类型检查。**不能写成“已证明逐位配对主定理”。** [^vilenkin]
- **`anon-manuscript`（20 项手稿合集）**：混合状态。根目录静态验收脚本不运行 Lean、不回放数值脚本；20 项中 00、15、16、19 等有 Lean 记录，01–07、12–14、17–18 在自评表中为“纸面 + 有限核验”。其自评表把 15（Merel）与 16（Beal）标为 P+L“已解决”，但独立仓 README 分别写“全维主目标未验证、7 题开放”和“主论文未完整 Lean 化”——**本 wiki 以独立仓边界为准**。[^anon]
- **`Our-Proof-Nero`（Ziyu Neroli 论文与 Lean 证明合集）**：README 署名 “Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”。收录 6 个 Erdős 问题（其中 1084 仅 PDF）与 15 项猜想/论文，多数条目带 Lean 链接；但 README **未给出统一公理审计、CI 记录或“全部已验证”声明**，也无许可证。不能把“是 Lean 仓库”当作每篇论文均已形式化的证据。[^nero]

### 仅手稿与有限数值核验

- **`fouvry-iwaniec-bv-and-artin`**：32 页手稿，README 作者 Anon.；在“已证 Dirichlet GRH 与 Dedekind ERH”框架下证明 Fouvry–Iwaniec 素数（<1/8）与对角二元二次型的一致 Bombieri–Vinogradov 定理、可分解模分布（<3/22）与单底 Artin 原根结果。**未经同行评议、未作 Lean 形式化**；`verify.py` 只是有限数值核验。[^fouvry]
- **`non-cm-elliptic-artin`**：21 页手稿；在 Dedekind ERH 下给出 rank≥7 的幂节省渐近、rank=6 的 Cohn–Elkies 判据、13 点生成与 17 点锐利性定理。仅有确定性证书与至 2×10⁶ 的素数普查，无 Lean，未经同行评议。[^noncm]
- **`general-skolem-decidability`**：13 页预印本；对一般 Skolem 判定与有效 Skolem–Mahler–Lech 的证明、固定阶确定性多项式时间（Theorem 2）与主根正性结果**只在该手稿中论证**，仓库未做 Lean 编译或公理审计；配套 Lean 在 `integer-skolem-lean`，但不覆盖固定阶复杂度。README 承认 Baccetti v1.0.0（2026-12-13）已更早公开同范围的整数版判定与零集证明，**不主张全球首证**。[^skolem-paper]

### 依赖与前提

一些成果的证明链并非只依赖 Mathlib 与三条标准公理，本 wiki 按 README 的表述标出如下（不替项目方下“已确立”的结论）：

- **GRH 源码。** `fi-prime-plus-p6`、`liouville-uniform-shifts` 包含主仓的 GRH 证明源码（`Migrated/lsernau/grh-lean`），README 称顶层定理没有 GRH 假设参数、实际公理依赖以独立检查为准；`kellner-bernoulli-denominators` 的 README 与 Zenodo 描述则明确提到证明链使用 GRH/Schoenfeld 估计输入。因此本 wiki 对 kellner 写“在 GRH 输入的 Lean 证明链下”，对 fi、liouville 标注“含 GRH 源码，公理边界以仓库审计为准”。
- **2026-12-12 定理栈。** `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures` 与 `anon-manuscript` 的部分旗舰，均以 README 称为“已确立”的 OpenAI 2026-12-12 定理声明（有效 abc、有效截断 Vojta、Dedekind ERH 等；仓库中简称 382/383/384）为前提。这些前提不在本组织仓库内重建，其“已确立”地位是项目方表述，本 wiki 不将其视为独立社区已确认的事实。
- **上游任务与“首次”。** 各仓库多把优先权限定为“上游任务首次验收”或“项目首次”，多处明确“全球首证优先权尚未确认”“不主张全球首证”。上表所列 PR 合入时间是 GitHub 记录，不等于数学结果首次公开的时间。

### 外部关注与待核实事项

截至 2026-12-17 凌晨，本组织仓库上可见第三方公开 issue 7 个、PR 2 个，均为 open；其中 5 个 issue 与 2 个 PR 集中在 2026-12-14。这些标题分别提出验收失败、审计失败或文档/构建问题，也有外部复现声明；本 wiki 只记录标题与状态，未核对正文、CI 日志或复现结论，不据此判定“全部通过”或“全部失败”。[^gh-issues]

| 仓库 | 公开 issue / PR 标题所述 | 作者 · 日期（UTC） |
| --- | --- | --- |
| `abelian-surface-uniform-torsion` #2 | 验收失败：两个 `Family.lean` 定义同名 `MerelProjNorm.Transfer.Bin`，导致 `Audit.lean` 导入冲突与 `check.py`/CI 失败 | ElixirTradingSystem · 12-14 |
| `beal-darmon-witt2-closures` #4 / PR #5 | README 称 29 页 PDF，但 `paper/main.pdf` 有 56 页；PR 标题为修正 README 页数 | ElixirTradingSystem · 12-14 |
| `integer-skolem-lean` #3 | 在 `ba1757ac` 上 `Audit.lean` 因两处全局重名失败；47 项单独审计通过 | WowQAQ · 12-14 |
| `Our-Proof-Nero` #2 / PR #3 | Czipszer Lean 子项目缺 Lake library 目标与 `lake-manifest.json`；PR 标题为修正构建目标并固定依赖 | WowQAQ · 12-14 |
| `anon-manuscript` #3 | `CommunityTasks check.py` 失败：`Audit.lean` 导入冲突（CI run 49242188396） | ElixirTradingSystem · 12-14 |
| `fq-char3-exp-two-point-chowla` #1 | 独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界 | SanDiegoPolis · 12-16 |
| `fq-char3-exp-two-point-chowla` #2 | Independent Reproduction & Audit：标题称 PASS（Conditional Hybrid P+L，33/33 `--trust=0`） | zhibuzhibu · 12-16 |

- 上述 issue 中，`fq-char3-exp-two-point-chowla` 的两条属于“独立复现/审计”声明，其余五条属于对验收/审计/构建或文档的质疑；两组结论都未经本 wiki 复核。SanDiegoPolis 还在 `integer-skolem-lean` 留言。[^gh-api][^gh-issues]
- 优先权对照（均由各仓库 README 自己提及）：Kellner 解集与 Sai Smaran S B 的 Hexagon 2612.00232v1 重合；整数 Skolem 与 Baccetti v1.0.0（2026-12-13）重合；erdos-811 与 a179967 的全球优先权在 README 中自认未确认。
- 本页未逐篇复核 24 个仓库的全部证明细节，也未检查项目方自评的合理性；具体到某项成果的引用，应以仓库内的 README、Lean 源码、Audit 文件与 CI 日志为准。[^readmes]

<a id="page-publishing"></a>

## 6. 发布与归档实践

OurGoldbachProofs 的公开材料里，除数学成果外，还有一套围绕“如何发布可核查的成果”的做法：一份仓库规范、一套 README/CI/公理审计的写法、五个 Zenodo 软件归档（信源库收录其中四个），以及一个把已核验模块导入用户仓库的工具。本页把这些分散在各仓库中的规则与实践整理到一起，并区分“规范文本的要求”与“实际仓库的落实情况”。

### 仓库规范：math-repository-standard

`math-repository-standard` 是组织的成果仓库规范，附一个 Codex skill（`skills/math-repository-standard/SKILL.md` 与 `assets/README.template.md`）。其 README 对每个数学成果仓库提出四项发布验收标准：[^standard]

| 验收项 | 要求 |
| --- | --- |
| 1. 仓库标识 | 标题、About、Topics 明确，使仓库可被检索与识别。 |
| 2. README 内容 | 写明核心结论、假设、数学改进、核验状态、定理与手稿入口、证明路线、复现命令与来源。 |
| 3. 核验与贡献记录 | 用可查的提交、任务、CI、公理审计支持声明；列出关键贡献者与事件，时间精确到分钟并带时区。 |
| 4. 论文与归档 | **新生成论文的作者栏统一为 OurGoldbachProofs**；个人贡献在致谢与 README 中记录；公开归档链接对应实际版本。 |

规范中的示例仓库是 `Goldbach-Proofs/binary-goldbach-chowla`，属于 Goldbach-Proofs 组织，**不是 OurGoldbachProofs 的仓库**；其 Zenodo 归档 10.5281/zenodo.24971842 同样不是本组织的归档。[^gh-chowla]

规范文本本身未声明许可证，也未署名个人贡献者；本 wiki 未核查该仓库内模板文件与 README 是否逐字一致。

### README 与证据链的常见写法

从 24 个仓库的 README 与元数据可以归纳出几种反复出现的做法：

- **上游来源与合入时间。** 来自 Goldbach Proofs 主平台任务的仓库，通常给出上游仓库、任务编号、PR 编号与合入时间（精确到秒，带时区）。例如 `erdos-p953` 记录 PR #10137 于 2026-12-12 15:54（北京时间）合入；`fi-prime-plus-p6` 记录 PR #10896 于 2026-12-14 09:41:05（北京时间）首次合入。[^p953][^fi]
- **独立 CI 与公理审计。** 常见组合是 `Audit.lean` + `#print axioms` + 独立 GitHub Actions 运行编号，并明确“只接受 `propext`、`Classical.choice`、`Quot.sound` 三条标准公理”。`erdos-p953` 的审计覆盖主定理与 11 个支撑声明，12 项公理列表均为标准三公理、无 `sorryAx`；`integer-skolem-lean` 的 `check.py` 输出“PASS: 47 declarations”；`char2-twin-primes-goldbach` 记录 19,268 项构建任务、0 错误 0 警告 0 sorry。[^p953][^skolem-lean][^char2]
- **明确写出边界。** 较好的例子是 `fi-prime-plus-p6` 直接写“没有推出强哥德巴赫猜想”，`erdos-p953` 只主张下界，`thomas-fermi-choquard-uniqueness` 只主张唯一性；`abelian-surface-uniform-torsion` 与 `fq-char3-exp-two-point-chowla` 则分别用“7 题开放、根构建只是条件装配”与“7 项解析输入”说明 Lean 覆盖范围。[^fi][^p953][^tfc][^abelian][^char3]
- **优先权措辞。** 多数 README 把“首次”限定为“上游任务首次验收”或“项目首次”，并注明全球优先权未确认或不主张全球首证；Kellner 与 integer-skolem 两仓还主动列出更早的公开工作。[^kellner][^skolem-lean]
- **项目方自评。** 一些 README 或 `anon-manuscript` 附有“数学影响力自评”“量级评分”等表格，并注明“作者判断、仅供选题参考”。这些不是同行评议结论，本 wiki 不将其当作独立评价。[^anon]

### Zenodo 归档

截至 2026-12-16，DataCite 上 creator（nameType: Organizational）为 OurGoldbachProofs 的软件归档共有 **5 项、10 条 DOI 记录**，每项各有两条成对 DOI，均标为 v1.0.0、资源类型 Software、许可 Apache-2.0；DataCite 只用 `HasVersion`/`IsVersionOf` 互指、没有单独的 concept DOI 字段，本 wiki 按 Zenodo 惯例把较小号称为“概念 DOI”、较大号称为“版本 DOI”。[^zenodo-api] 2026-12-16 信源注册表在同号段（`zenodo-2515*` 与 `zenodo-2518*`）收录了其中 4 项（8 条）；第 5 项 `Number Theory Tools and Formal Reductions`（`25158371`/`25158372`，2026-12-13 发布，对应 `anon-manuscript` v1.0.0）未被信源库收录，由本 wiki 在编制时通过 DataCite 补充核对。[^z-anon-c][^z-anon-v]

| 成果 | 归档标题（原始标题） | 概念 DOI | 版本 DOI | 发布日期 |
| --- | --- | --- | --- | --- |
| `gaussian-five-prime-squares` | Five squares of odd Gaussian primes: a Lean 4 formalization | [10.5281/zenodo.25156354](https://doi.org/10.5281/zenodo.25156354) | [10.5281/zenodo.25156355](https://doi.org/10.5281/zenodo.25156355) | 2026-12-13 |
| `anon-manuscript` | Number Theory Tools and Formal Reductions | [10.5281/zenodo.25158371](https://doi.org/10.5281/zenodo.25158371) | [10.5281/zenodo.25158372](https://doi.org/10.5281/zenodo.25158372) | 2026-12-13 |
| `oeis-a179967` | Permutations with large adjacent differences (OEIS A179967) in Lean 4 | [10.5281/zenodo.25181630](https://doi.org/10.5281/zenodo.25181630) | [10.5281/zenodo.25181631](https://doi.org/10.5281/zenodo.25181631) | 2026-12-14 |
| `integer-skolem-lean` | The integer Skolem problem and effective zero sets of linear recurrences in Lean 4 | [10.5281/zenodo.25181671](https://doi.org/10.5281/zenodo.25181671) | [10.5281/zenodo.25181672](https://doi.org/10.5281/zenodo.25181672) | 2026-12-14 |
| `kellner-bernoulli-denominators` | Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4 | [10.5281/zenodo.25181723](https://doi.org/10.5281/zenodo.25181723) | [10.5281/zenodo.25181724](https://doi.org/10.5281/zenodo.25181724) | 2026-12-14 |

查阅这些记录时要注意：

- **已核实 5 项成果被归档。** 其余 19 个仓库没有本组织名下的 Zenodo 记录；不能把“有 README/CI”与“已归档”混为一谈。信源库只收录了其中 4 项，引用 `anon-manuscript` 归档时须注明其来自 DataCite 补充核对。
- **信源库同号段的另外 4 条不属于本组织。** `25154771/25154772` 的 creator 是 lXiaoSel1（Granville 的 smooth numbers 问题），`25184003` 的 creator 是 Du, Changlong（特征二孪生素数/强 Goldbach，与 `char2-twin-primes-goldbach` 主题相关但为个人发布），`25186663` 的 creator 是 Li, Nero Ziyu 与 Shen, Zihao（The global 1+2 Goldbach conjecture，v2）。它们与 OurGoldbachProofs 的归档是不同作者的记录。[^zenodo-api][^char2][^nero]
- **版本含义。** 注册表标题带“（v1.0.0）”；DataCite 描述说明 Gaussian 的结果是“实部奇、虚部被 4 整除的充要条件，无范数阈值”，A179967 是“n>5 的闭式与 n≥0 的生成函数”，Skolem 是“零点存在判定与完整零集”，Kellner 是“九个正整数解”。`Number Theory Tools and Formal Reductions` 是 `anon-manuscript` 的合集归档，DataCite 描述称其收录 20 个研究项目的手稿、推导笔记、Lean 4 源码与验证脚本，并明确“Some proofs are partial or conditional”。这些描述与仓库 README 的限定大体一致；本 wiki 未另行核对 DataCite 的全文字段。[^z-anon-c]
- **integer-skolem 归档只含整数版。** 该仓当前主分支还覆盖代数输入与受限正性，这些不在 Zenodo v1.0.0 中。[^skolem-lean]

### 论文署名惯例

规范要求“新生成论文的作者栏统一为 OurGoldbachProofs”，个人贡献写在致谢与 README。实际可见的公开文本中：

- `erdos-p953` 的引用格式写为 “ProofMesh contributors. Erdős Problem 953: … archive-2026-12-12, commit 34249b7. Maintained by OurGoldbachProofs.”，把 ProofMesh 参与者列为工作贡献者、OurGoldbachProofs 列为维护方。[^p953]
- `Our-Proof-Nero` 则以个人名义署名 “Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”，属于以 Our Proof 署名的个人合集，不是组织统一署名的论文；项目方 2026-12-17 说明将 Our Proof 列为 OurGoldbachProofs 的前身组织之一，但合并文件未公开，本 wiki 不据此判断该仓库与平台当前的隶属关系。[^nero][^origin-1217]
- `char2-twin-primes-goldbach` 的主体代码版权署名为 Changlong Du（@429349613），README 记录其完成提取、验证与发布；这是上游个人工作的整理与发布，不能仅凭组织仓库就写成“组织原创”。[^char2]
- `general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 等手稿 README 的作者栏为 “Anon.”；本 wiki 未在信源注册表中找到对应的正式发表记录。[^skolem-paper][^fouvry][^noncm]

### goldbach-harvest：让其他仓库复用已核验模块

`goldbach-harvest` 是 2026-12-16 上线的工具仓库，About 为 “Harvest CI-verified Goldbach proof modules into your repository”。它面向外部任务发布方：[^harvest]

- **做什么。** 从 `CGandGameEngineLearner/goldbach-proofs` 自动导入经平台 CI 验证的 Goldbach 证明模块到用户自己的 Lean 仓库；来源可以是任务 URL、任务编号、route 或平台 API 的任务索引。
- **怎么做。** 配置 `harvest.toml`；用定时 GitHub Actions 检查上游 main；只挑选已证明、经平台 CI 验证、传递导入闭包完整的任务；以**逐字节不变**的 PR 提交，并保留每个任务原始 Git 作者。
- **安全性设计。** 默认不覆盖内容不同的文件、不重复打开已有 PR、支持 `--dry-run`，在隔离的临时 git worktree 中发布；仅依赖 Python 3.11+ 标准库；提供可复用工作流 `harvest-reusable.yml@v0.2.0`。
- **发布节奏。** 2026-12-16 晚间连续出现四个版本：v0.1.0（20:43）、v0.1.1（21:59）、v0.1.2（22:23）、v0.2.0（22:51），均为北京时间，见组织公开事件流。[^gh-api]
- **边界。** 它是工程工具，不是数学证明；README 未列测试结果、安全审计或机构背书。运行依赖上游仓库与平台索引；默认配置 `require_verified_index=false`。README 的示例来源之一是 `Visio-Vanitas/buchstab-switching`。

### 观察与局限

1. **规范是自我约束文本。** 四项验收标准没有对应的公开合规检查；本 wiki 只能确认多个仓库在 README 中采用了其中的写法（来源、CI、公理审计、边界声明），不能确认每个仓库都满足全部四项。
2. **归档范围有限。** 5 项成果有本组织 Zenodo 记录（其中 1 项由 DataCite 补充核对），其余 19 个仓库没有；且归档与仓库状态会随版本更新，引用时应写清版本与 DOI。
3. **许可与元数据不统一。** 仓库规范本身未声明许可证；多个仓库的 GitHub API 许可字段与 README 声明不一致（见[仓库](#page-repositories)表注）。归档记录标注 Apache-2.0，并不意味着所有仓库代码都可按同一许可复用。
4. **未见同行评议流程。** 截至快照，24 个仓库的 README 中没有经独立期刊或会议同行评议的记录；多处明确写“未经同行评议”。引用的可靠性应结合具体仓库的 Lean 审计、手稿状态与外部对照判断，见[成果与核验状态](#page-results)。

<a id="page-naming"></a>

## 7. 名称与关系

“OurGoldbachProofs”“Goldbach Proofs”“Our Proof”“Goldbach-Proofs”“ProofMesh”和“MYGO”在中文讨论中时常被混用。它们有的指不同的 GitHub 账号，有的指不同的网站；**“MYGO”与 Our Proof 是据项目方说明的两个前身组织**，与当前的 OurGoldbachProofs 有沿革关系，不能与动画《BanG Dream! It's MyGO!!!!!》的梗或 B 站 UP 主的个人简介混为一谈。本页先给出名称对照，再按证据层级说明“MYGO”名称沿革与几个容易混淆的问题。

> [!WARNING]
> **先看结论**
>
> - **OurGoldbachProofs** 是本条目记述的 GitHub 组织，账号创建于 2026-12-12。[^org] **据项目方 2026-12-17 说明**，它的前身是早期主导该项目的国内组织 **MYGO（Million Youth Goldbach Organization）** 与 **Our Proof**，两个组织合并为现在的 OurGoldbachProofs；委托方在同日早些时候曾转述为“与海外 OurGoldbachProofs 团体合并”，随后更正。合并时间、协议与正式公告未公开，详见下节。[^origin-1217]
> - **2026-11-29 的 B 站置顶评论**已以“Million Youth Goldbach Organization（MYGO）项目组”自称，并提到“中心组”；这是目前可公开核对的早期名称一手材料。[^mygo-comment]
> - **Goldbach Proofs**（goldbach.tech）与 **Our Proof**（our-proof.com/goldbach）是面向公众的两个项目平台，对 1+2、1+3 的成果归属叙事不同；项目方说明将 Our Proof 列为 OurGoldbachProofs 的前身组织之一，但 Our Proof 的公开页面仍以研究计划自述，未提及合并。[^gb-site][^ourproof-site][^origin-1217]
> - 公开材料与项目方说明**没有给出完整的法人、出资或治理结构**；官网 2026-12-17 将本组织列为“发起团队”，知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。这足以说明本组织在平台发起中的角色，但不足以核实其法律或治理含义。[^gb-home-1217]

### 名称对照

| 名称 | 指代什么 | 与本条目的关系 |
| --- | --- | --- |
| **OurGoldbachProofs** | GitHub 组织，2026-12-12 创建；截至 2026-12-16 有 24 个公开仓库，blog 字段指向 goldbach.tech。据项目方说明，为 MYGO 与 Our Proof 两个前身组织合并后的现组织 | 本条目主体[^org][^gh-api][^origin-1217] |
| **Million Youth Goldbach Organization（MYGO）** | 早期国内项目组名称；2026-11-29 项目组置顶评论已使用，评论称“我们现在真的叫这个名字了” | 据项目方说明为本组织前身组织之一，与 Our Proof 合并为 OurGoldbachProofs；不是当前 GitHub 账号名，合并细节待补[^mygo-comment][^origin-1217] |
| **Goldbach Proofs** | 以 goldbach.tech 为入口的公开协作项目，页面标题自称“数千 Agent 合作攀登证明强哥德巴赫猜想” | 本组织 blog 字段指向该站；2026-12-17 中文首页将本组织列为“发起团队”链接，知乎科学为“联合发起”；多个仓库的工作来自该平台任务[^gb-site][^org][^gb-home-1217] |
| **Our Proof** | 以 our-proof.com/goldbach 为入口的项目；信源登记将其来源标注为“our-proof.com（Our Proof / X-Region）”。仓库 README 称由 X-Region 发起，Zihao Shen 与 Nero Ziyu Li 共同领导 | 据项目方说明为 OurGoldbachProofs 的前身组织之一，与 MYGO 合并为现组织；公开材料与平台页面未确认合并。本组织有仓库与署名层面的交集（**Our-Proof-Nero**）；人员身份对应无公开证据；本 wiki 不判断现组织对平台当前运营或控制关系[^ourproof-site][^ourproof-about][^nero][^ourproof-readme][^origin-1217] |
| **Goldbach-Proofs** | 另一个 GitHub 组织，2026-12-01 创建 | 与 OurGoldbachProofs 是两个不同账号；关系未见公开说明[^gh-goldbach] |
| **ProofMesh** | 以 proofmesh.goldbach.tech 为站点的协作项目，另有 GitHub 组织 ProofMesh-org（2026-12-09） | **erdos-p953** 的证明署名“ProofMesh contributors”，由 OurGoldbachProofs 维护[^p953][^gh-proofmesh] |
| **CGandGameEngineLearner/goldbach-proofs** | Goldbach Proofs 项目的主仓库，2026-11-23 创建 | **goldbach-harvest** 从该仓库采集经 CI 核验的模块；其 CONTRIBUTING.md 是平台贡献规范[^gh-main][^harvest] |
| **goldbach-proofs-resources** | GitHub 组织，2026-12-03 创建；其自称“Gold Proofs Third-Party Resources” | 第三方资源类账号，早于本组织出现[^gh-resources] |

表中所列各名称的创建时间与仓库数均以 2026-12-16 快照为准；平台与组织状态此后可能变化。

### “MYGO”名称沿革与核查

信源库 2026-12-16 快照的命名规则曾把 MYGO 记为“无信源支持”；本 wiki 依据 2026-11-29 的 B 站置顶评论与 2026-12-17 的项目方说明（由委托方转述），将其修订为“本组织前身组织之一（早期名称）”，并把 Our Proof 列入前身构成；以下按证据层级呈现。

> [!NOTE]
> **更正记录（2026-12-17）**
>
> 委托方最初转述为“MYGO 与海外的 OurGoldbachProofs 团体合并”，随后更正为“OurGoldbachProofs 的前身是 Our Proof 与 MYGO，两个组织合并为 OurGoldbachProofs”。本页及全站相关表述均采用更正后的版本；两次表述都来自项目方说明（由委托方转述），均无公开合并文件。

1. **公开一手材料：B 站置顶评论（2026-11-29）。** 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的 UP 主 NappuHidda 在置顶评论中写道：“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”。评论还称“就在29日，千早爱音（Visio-Vanitas/stellarei）完成了对全体偶数1+2的形式化验证”，感谢其贡献，并邀请“对数学有所研究的成员踊跃地加入中心组，进行路线规划和统筹设计”，文末列出 www.goldbach.tech 与 our-proof.com 两个站点。[^mygo-comment][^bili-005] 该评论于 2026-11-29 23:20:22（北京时间）发布，获 139 赞；2026-12-17 通过 Bilibili 评论 API 读取原文，与用户提供的截图一致。
2. **项目方说明（2026-12-17，委托方转述）。** 据委托方转述的项目方说明：OurGoldbachProofs 的前身是 MYGO 与 **Our Proof** 两个组织，二者合并为现在的 OurGoldbachProofs。MYGO 是最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目的国内组织；Our Proof 以 our-proof.com/goldbach 为平台，其仓库 README 称由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] 委托方在同日早些时候曾转述为“MYGO 与海外的 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明没有附合并公告、协议、日期、成员名单或正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现。[^origin-1217]
3. **官网列示（2026-12-17）。** goldbach.tech 中文首页列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）、“联合发起：知乎科学”，并称“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”。这些文本可佐证本组织是平台的发起团队，但页面没有出现 MYGO、Our Proof、合并过程或治理安排。[^gb-home-1217]
4. **信源库状态。** goldbach-sources 的 340 条记录没有收录上述 2026-11-29 评论，因此其命名规则写“MYGO / Million Youth Goldbach Organization 无信源支持”；这是语料缺口（评论早于 2026-12-16 快照且未入编），并非对该名称存在的否定。本 wiki 的建议是：信源库补录该评论及项目方说明，并相应修订命名说明。[^goldbach-snapshot][^mygo-comment]

![B 站视频置顶评论截图：UP 主 NappuHidda 以“Million Youth Goldbach Organization（MYGO）项目组”自称（用户提供，2026-12-17；经 Bilibili 评论 API 核对）](../content/assets/mygo-comment-2026-12-17.webp)

*图：2026-11-29 项目组置顶评论（截图由用户提供；2026-12-17 经 Bilibili 评论 API 核对原文）。截图只显示评论的前半部分，完整原文还包含“我们的项目还在起步阶段……”“也欢迎……加入中心组”等内容。*

“MYGO”同时是动画《BanG Dream! It's MyGO!!!!!》的简称，相关视频以千早爱音、丰川祥子等角色名叙述数学进展；B 站 UP 主 NappuHidda 的个人简介含“爱祥科技 mygo 区 UP 主”，GitHub 账号 Visio-Vanitas 的资料中 name 为“Chihaya Anon”、company 为“It's MyGO!!!!!”。这些属于作品梗与个人资料，**不能用来否定组织曾使用 MYGO 名称，也不构成独立的组织证据**；组织名称沿革的证据仍是上列评论与项目方说明。该 GitHub 账号资料来自 2026-12-16 API 抓取，不在 340 条信源记录内。[^gh-api][^bili-005]

仍需项目方补充的信息包括：合并的具体日期与公告或协议、合并前 MYGO 与 Our Proof 各自使用的正式名称、合并决策与成员安排、当前正式全称是否仅为 OurGoldbachProofs、MYGO 是否作为曾用名保留、Our Proof 平台当前由谁运营，以及“中心组”的成员与职责。在这些信息公开前，本 wiki 的写法是：

- 把 MYGO 记为 **OurGoldbachProofs 的前身组织之一（早期名称，据项目方说明）**，把 Our Proof 记为另一前身组织；注明 MYGO 的公开证据是 2026-11-29 评论，合并经过来自项目方口述说明；不再写成“无信源支持的传闻”。
- 不把 MYGO 写成当前 GitHub 账号的正式全称或平台名称，也不把项目方说明写成有公开文件支持的事实；不因 Our Proof 是前身之一，就把它与当前组织或平台直接等同。
- 涉及名称沿革时注明证据层级（B 站评论为公开一手材料；合并经过为项目方口述说明，且委托方先转述后更正；官网“发起团队”为公开列示），方便读者判断。
- 不把动画梗、UP 主自称或 GitHub 个人资料当作组织层面的独立证据。

### 与 Goldbach Proofs、Our Proof 的关系

#### 可以核实的交集

- **网站指向与首页署名。** 组织资料的 blog 字段为 https://www.goldbach.tech ，即 Goldbach Proofs 的首页；2026-12-17 实时抓取的中文首页把 OurGoldbachProofs 列为“发起团队”链接，把知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。据项目方说明，本组织由早期主导该项目的国内 MYGO 与 Our Proof 两个组织合并而来；这与官网“发起团队”的列示在方向上一致，但官网未出现 MYGO、Our Proof 或合并过程，合并文件、法人、出资与治理结构仍未公开。[^org][^gb-home-1217][^origin-1217]
- **任务来源。** 多个仓库的 README 以上游 Goldbach 任务或合入记录作为成果时间线；**goldbach-harvest** 的采集源之一就是主仓库 **CGandGameEngineLearner/goldbach-proofs**。[^harvest][^readmes]
- **ProofMesh 与维护声明。** **erdos-p953** 的引文格式写明“ProofMesh contributors … Maintained by OurGoldbachProofs”，说明该成果由 ProofMesh 参与者完成、由本组织维护。[^p953]
- **Our Proof 的仓库与署名。** **Our-Proof-Nero** 收录署名“Our Proof & Department of Mathematics, Imperial College London”的论文与 Lean 证明，是组织内唯一以“Our Proof”命名的仓库；其 README 署名与 Our Proof 平台重叠。[^nero] 据 Our Proof 仓库 README，该计划由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] 项目方说明将 Our Proof 列为前身组织之一，但合并文件未公开；本组织公开成员列表为空，仓库账号与 Our Proof 人员之间没有公开的身份对应证据，因此只能确认**仓库与署名层面**的交集，不能确认人员交集或正式隶属。[^gh-api][^origin-1217]

#### 仍然无法核实的关系

截至 2026-12-17，公开材料与项目方说明仍没有给出：

- OurGoldbachProofs 与 Goldbach Proofs、Our Proof 或 ProofMesh 之间的隶属、控制、财务或治理文件；平台首页仅将其列为“发起团队”，项目方说明也只叙述了 MYGO 与 Our Proof 两个组织合并为现组织，没有章程、合并协议或公告可供核对；
- 合并的具体时间、参与方名单、法律安排，以及合并前后“发起团队”如何组成；
- 组织公开成员（列表为空）与各平台核心团队之间的对应关系；
- 上述平台之外，是否还有未公开的机构或资助方。

因此，本 wiki 不使用“Goldbach Proofs 官方组织”“Our Proof 官方仓库”一类表述，只说明具体仓库、事件或引文中的联系与证据层级。[^gh-api]

### 1+2、1+3 的归属叙事

Goldbach Proofs 与 Our Proof 对弱哥德巴赫型成果的归属有不同说法，信源库对此保留了双方叙事：

| 来源 | 说法 |
| --- | --- |
| Our Proof 页面 | 把 **1+3** 归功于 goldbach.tech／千早爱音，把 **1+2** 归功于 Our Proof；与主站叙事不同[^ourproof-site] |
| Goldbach Proofs 主站及关联视频 | 主站以“数千 Agent 合作”叙述整体进展；项目关联视频标题把 1+3 阶段性成果归于“千早爱音”[^gb-site][^bili-005] |
| arXiv:2612.02559 | 论文题为《The global 1+2 Goldbach conjecture》，作者为 Nero Ziyu Li、Zihao Shen；信源登记备注同样记录了双方对 1+2 归属的不同叙事[^arxiv-goldbach] |
| **Our-Proof-Nero** README | 署名“Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”；与前述 arXiv 作者姓名的排列不同，信源未直接说明二者是否为同一人的不同署名[^nero] |

本 wiki 不对“谁先证明”“全球首证归谁”作裁判，也不把任一方的自我陈述当作已核实的优先权；相关数学内容及核验边界见[成果与核验状态](#page-results)。需要特别注意，**Our-Proof-Nero** 只是本组织的一个仓库名，不能据此推出本组织即 Our Proof 平台本身；项目方说明将 Our Proof 列为前身组织，但合并文件未公开，Our Proof 的公开页面也未提及合并。

### 引用与写作建议

编写本条目或其他材料时，建议遵循以下用语：

- 首次出现写全称 **OurGoldbachProofs（GitHub 组织）**，并给出版本快照日期；如涉及名称沿革，可写“据项目方说明（2026-12-17），前身为早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为现在的 OurGoldbachProofs”；委托方同日早先的“海外 OurGoldbachProofs 团体”转述已更正，不宜再沿用，并注明证据层级。[^origin-1217]
- 不把 MYGO 写成当前 GitHub 账号的正式全称，也不写成“无信源支持/纯属传闻”；涉及合并经过时注明“据项目方说明”，涉及早期名称时优先引 2026-11-29 的 B 站置顶评论。[^mygo-comment]
- 提到平台时写 **Goldbach Proofs（goldbach.tech）** 或 **Our Proof（our-proof.com/goldbach）**；提到 GitHub 账号时加“GitHub 组织”或仓库全名，避免彼此混淆。
- 提到 1+2、1+3 归属时注明“据某方页面/README”，不要把任何一方主张写成无争议事实。
- 本 wiki 是独立编写的资料条目，**不是 OurGoldbachProofs 的官方出版物**；引用本 wiki 时亦不应写成“官方介绍”。

<a id="page-sources"></a>

## 8. 信源与引用

本 wiki 的事实基础是 yukitakasama 编制的信源登记库 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources)（2026-12-16 快照），以及编写时抓取的 GitHub、Zenodo（DataCite）公开元数据与各仓库 README。本页说明这些材料的口径、引用方式与局限，并在末尾列出全部参考条目。

### 信源库概览

| 项目 | 说明 |
| --- | --- |
| 仓库 | [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources)，快照日期 2026-12-16 |
| 规模 | 340 条记录：330 条 listed（已登记）与 10 条 candidates（未核实线索） |
| 内容 | **仅元数据**：标题、URL、来源、作者、日期、类型、语言、分级与核验备注；不含文章正文、摘要或分析 |
| 涵盖 | 2026 年 11–12 月的 Goldbach Proofs（goldbach.tech）与 Our Proof（our-proof.com）相关材料，含官方平台与仓库、Zenodo 归档、论文、社区与媒体内容 |
| 分级 | A、B、C、D 四级；核验方式分 api、page、search-only、unverified 四种 |
| 许可 | 数据与文档 CC BY 4.0，脚本 MIT；署名 yukitakasama |
| 关联性 | 信源库自述不与任何项目关联，是独立的资料汇编 |

与本条目直接相关的信源记录共 **33 条**（1 条组织、24 条仓库、8 条 Zenodo），全部为 listed、tier B 或 A、api 核验；另外使用了 `anon-manuscript` 的 2 条 Zenodo 记录、21 条平台与背景材料、2 条名称沿革材料（2026-11-29 B 站置顶评论与 2026-12-17 项目方说明，均不在信源库 340 条内）、5 条数据接口与说明，以及 2 条编制时补充核对的材料（goldbach.tech 首页实时抓取、Our Proof 仓库 README）。因此页面末尾共有 **63 条**参考条目。

需要强调的是：信源库只登记“有什么、在哪里、何时可见”，**不判断这些材料中的数学主张是否成立**。本 wiki 对具体定理、证明与优先权的转述，均来自仓库 README、论文页面或平台自述，并会在正文标明其性质。

### 分级与核验口径

#### tier（信源层级）

| 级别 | 含义 | 本 wiki 中的例子 |
| --- | --- | --- |
| **A** | 一手官方材料：项目官网、官方账号与仓库、官方发布 | 本组织 GitHub 账号与仓库、goldbach.tech、Our Proof 页面 |
| **B** | 可核验的归档或项目材料：Zenodo、arXiv、仓库中的 README／手稿 | Zenodo 条目、arXiv:2612.02559、`Our-Proof-Nero` |
| **C** | 二手转述：媒体报道、他人整理 | 本 wiki 使用较少，主要用于时间线背景 |
| **D** | 未核实线索 | 本 wiki **未**把任何 D 级或 candidate 记录当作事实依据 |

#### verification（编译者实际见到什么）

| 值 | 含义 | 注意 |
| --- | --- | --- |
| **api** | 通过平台 API 读取元数据 | 信源库中与本组织相关的 33 条记录均属此类；补充核对的 DataCite 记录亦为 api 读取 |
| **page** | 编译者访问了页面 | 页面正文所见，不等同于独立复核 |
| **search-only** | 仅通过搜索结果见到 | 正文未核验；例如知乎文章、微博帖文、部分媒体转述 |
| **unverified** | 未能核验 | 本 wiki 未作事实依据 |

**tier 不是真假评分，verification 也不是质量评分。** 一条 A 级、page 核验的记录，可能只是项目自己的页面；一条 C 级记录也可能转述准确。本 wiki 对每条关键陈述同时交代信源性质与具体证据（例如“据 README”“据上游合入记录”“据项目方自评”）。

#### 快照与动态信息

除特别注明外，本 wiki 的仓库数量、成员、星标、Release、组织资料等均指 **2026-12-16 的快照**，不表示写作日或阅读日的状态。信源库本身也声明“核验截至 2026-12-16，链接和平台计数可能已变化”。因此本 wiki 使用“截至 2026-12-16 快照”“信源登记时”等限定语，而不写“目前”“现在”。

### 本 wiki 的引用格式与写法

#### 页面脚注

正文引用以脚注呈现。各页脚注条目格式为：

> 标题. 信源记录 `id`（T 级 · verification 核验 · 记录日期 YYYY-MM-DD）. URL

例如：“GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）.”

- 标题与 URL 一律使用信源库的 **原始 title 与 URL**，不使用供导航用的 `title_en` 译名。
- 记录 `id` 是稳定标识，可用于与信源库逐条对照。
- 对 GitHub API、仓库 README、Zenodo API 等编写时直接读取的材料，脚注说明抓取日期与读取方式，不虚构信源记录编号。
- 同一事实有多个来源时并列引用；互相矛盾时在正文并列呈现，不替读者挑选“正确版本”。

#### 对主张的措辞分级

本 wiki 尽量用不同措辞区分证据强度：

- **Lean 中已核验的部件**：注明核验范围、假设与边界，例如“证下界”“在 GRH 假设下”“仅唯一性”“在特征二情形下”；不说“完整证明哥德巴赫”。
- **项目方自述**：写“README 称”“项目方自评”“仓库描述称”。例如“菲尔兹奖级”“四大刊级潜力”“国际竞争力重大成果”都是项目方自评，本 wiki 原样引述并标明性质。
- **上游合入或 CI 记录**：写“据 README 记录的 PR 编号与合入时间”“据 README 引用的独立 CI 运行”；本 wiki 未重新运行这些 CI。
- **优先权**：只写“上游任务首次”“项目内首次”“README 不主张全球首证”等原文口径；全球首证、首创权均不作判断。
- **手稿结论**：注明“尚未形式化”“未经同行评议”“依赖 README 称为已确立的外部定理”。本 wiki 也未逐篇核对手稿数学内容。

#### 本 wiki 未做的事

- 未独立复核任何 Lean 证明、公理审计或 CI 运行，未重新提交 `#print axioms` 检查；
- 未逐篇阅读或核对论文、手稿的全部数学内容与证明；
- 未独立联系组织负责人或成员求证，未取得合并协议、组织章程或治理文件；名称沿革中的“项目方说明”系委托方转述（委托方先转述后更正前身构成），B 站置顶评论已通过评论 API 核对原文与时间；
- 未把信源库的元数据当作正文引文；正文中的引文只来自实际读取的 README、论文摘要或平台页面；
- 未对 1+2、1+3、强哥德巴赫等成果的归属作裁判。

### 已知局限

- **公开信息有限。** 组织公开成员列表为空，本次抓取到 3 页共 300 条公开事件，覆盖 2026-12-13 09:19 至 12-16 14:51（UTC），更早事件取不到；本 wiki 无法据此还原成员名单、内部决策或早期事件全貌。
- **站点渲染方式。** goldbach.tech 为 SPA 壳，信源库的相关事实来自公开 API、加入指南与前端 bundle，而非渲染截图；知乎文章在抓取时返回 403，只能按 search-only 记录；B 站视频与微博帖文未能核验全部正文。
- **README 的自述性质。** 各仓库 README、手稿、自评表均由项目方撰写；本 wiki 转述其内容时不代表认可其结论。个别仓库的 README 与 About 或不同章节之间表述不一致（例如 `anon-manuscript` 的自评表与独立仓库对全维 Merel 目标的说明、`abelian-surface-uniform-torsion` 顶部声明与正文措辞），本 wiki 以独立仓库、可核验的 Lean 范围为准，并在[成果与核验状态](#page-results)并列说明。
- **许可信息的差异。** GitHub API 的 `license` 字段与 README 声明在若干仓库不一致（如 API 返回 NOASSERTION 或空值，README 声明 Apache-2.0／MIT）；本 wiki 在[仓库](#page-repositories)表中同时给出 API 值与 README 声明，不以其中之一覆盖另一者。
- **信源库的语料缺口。** 信源库 2026-12-16 快照未收录 2026-11-29 的 B 站置顶评论，其命名规则据此判断“MYGO 无信源支持”；本 wiki 依据公开评论与项目方说明（含委托方对前身构成的更正）更正了名称沿革，并建议信源库补录该评论与 Our Proof 前身说明。
- **时间敏感。** 组织、仓库、Release、星标与平台页面均在变化；本 wiki 的静态描述可能迅速过时。
- **编写方式。** 本条目是依据上述公开材料编写的独立审阅稿，由 AI 辅助整理，经用户审阅后使用；它不是 OurGoldbachProofs 或任何平台的官方出版物，也不替任何一方背书。如发现事实错误或遗漏，欢迎以信源为准提出更正。

### 更正与讨论

信源库的维护方式是在 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 提交 Issue 或 Pull Request，并附原始 URL 与日期。建议信源库在下次更新时补录 2026-11-29 B 站置顶评论，并修订 README/AGENTS 中关于 MYGO 的“无信源支持”判断；本 wiki 的名称沿革依据 2026-12-17 项目方说明（前身构成经委托方同日更正为 Our Proof 与 MYGO），待合并公告、章程等文件公开后应再次核对。本 wiki 如公开托管，也可按同样方式更正；本 wiki 中每条陈述的脚注 id 都可回到信源库对应记录，便于逐条核对。

### 完整参考条目

以下 63 条与各页脚注同源，按“本组织与仓库—Zenodo—平台与背景—名称沿革与项目方说明—数据接口与说明”分组，组内按正文使用顺序排列。每条给出脚注别名、条目内容与链接（部分材料经 API 读取，无单一公开链接，已在条目中注明）。

#### 一、本组织与公开仓库（25 条）

- **`org`** — GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
- **`p953`** — OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
- **`vilenkin`** — OurGoldbachProofs/vilenkin-dirichlet-pairing. 信源记录 `repo-ourgoldbachproofs-vilenkin-dirichlet-pairing`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing>
- **`standard`** — OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
- **`anon`** — OurGoldbachProofs/anon-manuscript. 信源记录 `repo-ourgoldbachproofs-anon-manuscript`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/anon-manuscript>
- **`skolem-paper`** — OurGoldbachProofs/general-skolem-decidability. 信源记录 `repo-ourgoldbachproofs-general-skolem-decidability`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/general-skolem-decidability>
- **`fouvry`** — OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
- **`noncm`** — OurGoldbachProofs/non-cm-elliptic-artin. 信源记录 `repo-ourgoldbachproofs-non-cm-elliptic-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/non-cm-elliptic-artin>
- **`abelian`** — OurGoldbachProofs/abelian-surface-uniform-torsion. 信源记录 `repo-ourgoldbachproofs-abelian-surface-uniform-torsion`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion>
- **`beal`** — OurGoldbachProofs/beal-darmon-witt2-closures. 信源记录 `repo-ourgoldbachproofs-beal-darmon-witt2-closures`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures>
- **`nero`** — OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
- **`gaussian`** — OurGoldbachProofs/gaussian-five-prime-squares. 信源记录 `repo-ourgoldbachproofs-gaussian-five-prime-squares`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/gaussian-five-prime-squares>
- **`unfinished`** — OurGoldbachProofs/unfinished_files_for_sharing. 信源记录 `repo-ourgoldbachproofs-unfinished_files_for_sharing`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/unfinished_files_for_sharing>
- **`e811`** — OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
- **`liouville`** — OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
- **`fi`** — OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
- **`adjacent`** — OurGoldbachProofs/adjacent-divisor-ratio. 信源记录 `repo-ourgoldbachproofs-adjacent-divisor-ratio`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/adjacent-divisor-ratio>
- **`moving`** — OurGoldbachProofs/moving-shift-erdos-kac. 信源记录 `repo-ourgoldbachproofs-moving-shift-erdos-kac`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/moving-shift-erdos-kac>
- **`tfc`** — OurGoldbachProofs/thomas-fermi-choquard-uniqueness. 信源记录 `repo-ourgoldbachproofs-thomas-fermi-choquard-uniqueness`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness>
- **`a179967`** — OurGoldbachProofs/oeis-a179967. 信源记录 `repo-ourgoldbachproofs-oeis-a179967`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/oeis-a179967>
- **`skolem-lean`** — OurGoldbachProofs/integer-skolem-lean. 信源记录 `repo-ourgoldbachproofs-integer-skolem-lean`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/integer-skolem-lean>
- **`kellner`** — OurGoldbachProofs/kellner-bernoulli-denominators. 信源记录 `repo-ourgoldbachproofs-kellner-bernoulli-denominators`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators>
- **`char2`** — OurGoldbachProofs/char2-twin-primes-goldbach. 信源记录 `repo-ourgoldbachproofs-char2-twin-primes-goldbach`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach>
- **`char3`** — OurGoldbachProofs/fq-char3-exp-two-point-chowla. 信源记录 `repo-ourgoldbachproofs-fq-char3-exp-two-point-chowla`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla>
- **`harvest`** — OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>

#### 二、Zenodo 归档（10 条）

- **`z-gauss-c`** — Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156354`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156354>
- **`z-gauss-v`** — Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156355`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156355>
- **`z-a179967-c`** — Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181630`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181630>
- **`z-a179967-v`** — Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181631`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181631>
- **`z-skolem-c`** — The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181671`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181671>
- **`z-skolem-v`** — The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181672`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181672>
- **`z-kellner-c`** — Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181723`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181723>
- **`z-kellner-v`** — Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181724`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181724>
- **`z-anon-c`** — Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>
- **`z-anon-v`** — Number Theory Tools and Formal Reductions（v1.0.0，版本 DOI）. DataCite 记录 `zenodo-25158372`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158372>

#### 三、平台、项目与背景材料（21 条）

- **`gb-site`** — Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
- **`gb-site-en`** — Goldbach Research（Goldbach Proofs 英文首页）. 信源记录 `site-goldbach-en`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=en>
- **`gb-join`** — 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
- **`gb-imports`** — verified-imports.json（Goldbach Proofs 已核验导入清单）. 信源记录 `site-goldbach-verified-imports`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/verified-imports.json>
- **`gb-home-1217`** — goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
- **`pmesh-site`** — ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
- **`ourproof-site`** — 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
- **`ourproof-about`** — 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
- **`ourproof-readme`** — Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." <https://github.com/Our-Proof>
- **`arxiv-goldbach`** — The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
- **`gh-goldbach`** — GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
- **`gh-resources`** — GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>
- **`gh-proofmesh`** — GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
- **`gh-ourproof`** — GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
- **`gh-main`** — CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
- **`gh-chowla`** — Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
- **`gh-ourproof-repo`** — Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
- **`bili-005`** — 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
- **`zhihu-9`** — 来，一起来解决哥德巴赫猜想！. 信源记录 `zh-009`（A 级 · search-only 核验 · 记录日期 2026-11-24）. <https://zhuanlan.zhihu.com/p/2108525700000866954>
- **`weibo-3`** — 这也太有意思了哈…@lifesize发起了“一起来证明哥德巴赫猜想”的行动. 信源记录 `we-003`（B 级 · search-only 核验 · 记录日期 2026-12-01）. <https://weibo.com/1405444722/RtTNTCUuo>
- **`gh-main-contrib`** — CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>

#### 四、名称沿革与项目方说明（2 条）

- **`mygo-comment`** — Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
- **`origin-1217`** — 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.

#### 五、数据接口、仓库文档与信源库说明（5 条）

- **`goldbach-snapshot`** — goldbach-sources：Goldbach 猜想相关信源登记库（yukitakasama 编，2026-12-16 快照；数据与文档 CC BY 4.0，脚本 MIT）. <https://github.com/yukitakasama/goldbach-sources>
- **`gh-api`** — GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
- **`gh-issues`** — GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
- **`zenodo-api`** — Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
- **`readmes`** — 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.

## 参考资料与脚注

下列定义按章序首次引用去重（共 60 个条目）；第 8 章已按分组列出全部 63 条参考条目及说明。

[^org]: GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^z-gauss-c]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156354`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156354>
[^z-a179967-c]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181630`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181630>
[^z-skolem-c]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181671`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181671>
[^z-kellner-c]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181723`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181723>
[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
[^z-anon-c]: Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>
[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^mygo-comment]: Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^gb-site]: Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
[^ourproof-about]: 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
[^arxiv-goldbach]: The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
[^gh-main]: CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
[^zhihu-9]: 来，一起来解决哥德巴赫猜想！. 信源记录 `zh-009`（A 级 · search-only 核验 · 记录日期 2026-11-24）. <https://zhuanlan.zhihu.com/p/2108525700000866954>
[^bili-005]: 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^gh-ourproof]: GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
[^gh-ourproof-repo]: Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
[^gh-goldbach]: GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
[^gh-resources]: GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>
[^gh-proofmesh]: GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^liouville]: OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^e811]: OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." <https://github.com/Our-Proof>
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^pmesh-site]: ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
[^ourproof-site]: 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
[^goldbach-snapshot]: goldbach-sources：Goldbach 猜想相关信源登记库（yukitakasama 编，2026-12-16 快照；数据与文档 CC BY 4.0，脚本 MIT）. <https://github.com/yukitakasama/goldbach-sources>
[^gb-join]: 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
[^gh-main-contrib]: CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>
[^vilenkin]: OurGoldbachProofs/vilenkin-dirichlet-pairing. 信源记录 `repo-ourgoldbachproofs-vilenkin-dirichlet-pairing`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing>
[^anon]: OurGoldbachProofs/anon-manuscript. 信源记录 `repo-ourgoldbachproofs-anon-manuscript`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/anon-manuscript>
[^skolem-paper]: OurGoldbachProofs/general-skolem-decidability. 信源记录 `repo-ourgoldbachproofs-general-skolem-decidability`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/general-skolem-decidability>
[^fouvry]: OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
[^noncm]: OurGoldbachProofs/non-cm-elliptic-artin. 信源记录 `repo-ourgoldbachproofs-non-cm-elliptic-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/non-cm-elliptic-artin>
[^abelian]: OurGoldbachProofs/abelian-surface-uniform-torsion. 信源记录 `repo-ourgoldbachproofs-abelian-surface-uniform-torsion`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion>
[^beal]: OurGoldbachProofs/beal-darmon-witt2-closures. 信源记录 `repo-ourgoldbachproofs-beal-darmon-witt2-closures`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures>
[^gaussian]: OurGoldbachProofs/gaussian-five-prime-squares. 信源记录 `repo-ourgoldbachproofs-gaussian-five-prime-squares`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/gaussian-five-prime-squares>
[^unfinished]: OurGoldbachProofs/unfinished_files_for_sharing. 信源记录 `repo-ourgoldbachproofs-unfinished_files_for_sharing`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/unfinished_files_for_sharing>
[^adjacent]: OurGoldbachProofs/adjacent-divisor-ratio. 信源记录 `repo-ourgoldbachproofs-adjacent-divisor-ratio`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/adjacent-divisor-ratio>
[^moving]: OurGoldbachProofs/moving-shift-erdos-kac. 信源记录 `repo-ourgoldbachproofs-moving-shift-erdos-kac`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/moving-shift-erdos-kac>
[^tfc]: OurGoldbachProofs/thomas-fermi-choquard-uniqueness. 信源记录 `repo-ourgoldbachproofs-thomas-fermi-choquard-uniqueness`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness>
[^skolem-lean]: OurGoldbachProofs/integer-skolem-lean. 信源记录 `repo-ourgoldbachproofs-integer-skolem-lean`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/integer-skolem-lean>
[^a179967]: OurGoldbachProofs/oeis-a179967. 信源记录 `repo-ourgoldbachproofs-oeis-a179967`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/oeis-a179967>
[^kellner]: OurGoldbachProofs/kellner-bernoulli-denominators. 信源记录 `repo-ourgoldbachproofs-kellner-bernoulli-denominators`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators>
[^char2]: OurGoldbachProofs/char2-twin-primes-goldbach. 信源记录 `repo-ourgoldbachproofs-char2-twin-primes-goldbach`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach>
[^char3]: OurGoldbachProofs/fq-char3-exp-two-point-chowla. 信源记录 `repo-ourgoldbachproofs-fq-char3-exp-two-point-chowla`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla>
[^z-gauss-v]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156355`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156355>
[^z-skolem-v]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181672`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181672>
[^z-a179967-v]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181631`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181631>
[^z-kellner-v]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181724`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181724>
[^gh-issues]: GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
[^gh-chowla]: Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
[^zenodo-api]: Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
[^z-anon-v]: Number Theory Tools and Formal Reductions（v1.0.0，版本 DOI）. DataCite 记录 `zenodo-25158372`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158372>


## 附录：交付物、构建与自检

### 工程与交付物

| 路径 | 说明 |
| --- | --- |
| `README.md`、`CONTRIBUTING.md`、`LICENSE`、`LICENSE-CODE`、`NOTICE` | 仓库说明、协作规范、许可范围与第三方内容说明 |
| `review/OurGoldbachProofs-wiki-审阅稿.md` | 本审阅稿，合并 8 页正文、脚注与构建说明 |
| `site/` | 可直接使用的静态 wiki 源码（构建脚本、主题、测试、README、配置） |
| `site/dist/` | 构建好的静态站点，入口 `site/dist/index.html`，支持 `file://` 直接打开 |
| `content/pages/` | 8 页正文源文件（与站点同源） |
| `research/` | 信源核对与生成脚本：`footnotes.json`（63 条脚注）、`apply_footnotes.py`、`build_sources_page.py`、`build_review.py`、`context.md`、`repos.md` 等 |

### 构建与自检

```bash
cd site
npm ci               # 首次安装依赖（node_modules 不随仓库提交）
npm run build        # 读取 ../content/pages，输出 dist/
npm run check        # 校验 8 页结构、导航、内链、锚点、外链、脚注、搜索索引
npm run smoke        # 在 jsdom 中执行前端脚本的冒烟测试
# 也可一次运行：npm run test:content（build + check + smoke）
```

最近一次自检输出（2026-12-17）：页面 8 个；链接 1055 个（其中外链 298）；锚点 630 个；本地资源 33 个；脚注 156 条；搜索索引 8 页。所有内部链接、锚点与脚注均通过校验，无警告。

### 修改内容

1. 编辑 `content/pages/<slug>.md`；正文中的脚注用 `[^alias]`，不要手写定义。
2. 若需增改脚注，编辑 `research/footnotes.json`（值形如 `[^alias]: 文本. <url>`），然后运行 `python3 research/apply_footnotes.py`，它会重写各页已有定义、展开标记并补齐缺失定义。
3. 若脚注条目有增减，运行 `python3 research/build_sources_page.py` 重建第 8 章“信源与引用”。
4. 运行 `python3 research/build_review.py` 重建本审阅稿，然后回到 `site/` 运行 `npm run test:content`（build + check + smoke）。
5. 协作流程与证据要求见 `CONTRIBUTING.md`；站点外观、导航、检索与测试见 `site/README.md`；署名、许可与页脚声明在 `site/site.config.json`。

### 许可与署名

- **wiki 正文**：CC BY 4.0；页脚署名由 `site/site.config.json` 的 `license.attribution` 控制（当前为“yukitakasama（DSH 智能体协助编写）”）。
- **信源库**：数据与文档为 CC BY 4.0、脚本为 MIT，须保留 “Source Registry by yukitakasama, CC BY 4.0” 并链接 <https://github.com/yukitakasama/goldbach-sources>；其条目已逐条列在第 8 章，页面脚注保留原始标题与 URL。
- **引用规则**：引用信源库条目时使用原始 `title` 与 `url`，不使用导航用译名 `title_en`；不使用信源库中不存在的正文引文。
- **免责声明**：本站为独立编写的百科资料，非 OurGoldbachProofs 官方站点；页面与页脚的 “资料截至 2026-12-16 快照” 说明动态信息的时效。
