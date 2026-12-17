---
title: 历史沿革
slug: history
nav: 历史
order: 2
summary: 从早期国内组织 MYGO 与 Our Proof（据项目方说明为两个前身组织）到 OurGoldbachProofs 于 2026 年 12 月 12 日创建 GitHub 账号、并在五天内集中上线 24 个仓库与 5 项 Zenodo 软件归档的时间线。
---

OurGoldbachProofs 的公开活动集中在 2026 年 12 月 12 日至 16 日。据项目方 2026-12-17 说明，它的前身是早期主导该项目的国内组织 **MYGO（Million Youth Goldbach Organization）** 与 **Our Proof**，两个组织合并为现在的 OurGoldbachProofs；合并日期与文件未公开。这使其“前史”可上溯到 2026 年 11 月的早期项目组活动。它出现于 Goldbach Proofs（goldbach.tech）协作平台已运行约三周、并已存在多个相关 GitHub 账号与组织之后，在数日内集中上线了形式化证明、手稿、规范与工具类仓库。因此，本页的“历史”主要是可公开核验的事件序列，而非长期机构沿革；名称沿革的证据与待澄清点见[名称与关系](naming.md)。

## 背景（2026 年 11 月–12 月上旬）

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

## 成立与仓库集中上线（12 月 12–15 日）

GitHub API 显示，OurGoldbachProofs 组织账号创建于 **2026-12-12 22:53（北京时间）**。[^gh-api] 同日 21:19，第一个公开仓库 `erdos-p953` 已创建——**比组织账号本身早约一个半小时**；公开资料没有说明原因，本 wiki 不作推测。[^p953] 据项目方说明，这个 GitHub 账号是其前身 MYGO 与 Our Proof 合并后的组织形态；合并的具体日期未公开，不能把 2026-12-12 当作合并日。[^origin-1217]

随后数日，仓库按主题成批出现：

- **12 月 12 日–13 日凌晨**：`erdos-p953`、`vilenkin-dirichlet-pairing`、`math-repository-standard`、`anon-manuscript`。
- **12 月 13 日白天至夜间**：`general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`Our-Proof-Nero`、`gaussian-five-prime-squares`，以及 14 日凌晨的 `unfinished_files_for_sharing`。
- **12 月 14 日**：`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`（上午）；`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`thomas-fermi-choquard-uniqueness`（中午）；`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`（下午）；`char2-twin-primes-goldbach`（傍晚）。
- **12 月 15 日**：`fq-char3-exp-two-point-chowla`（18:46 创建）。
- **12 月 16 日**：`goldbach-harvest`（20:42 创建）。[^gh-api][^readmes]

这些仓库的创建时间来自 GitHub API（UTC 换算为北京时间）；完整清单、创建/推送时间与许可证见[仓库](repositories.md)。

与仓库上线同步，组织在 Zenodo 发布软件归档：12 月 13 日两项——`Five squares of odd Gaussian primes: a Lean 4 formalization`，以及 `Number Theory Tools and Formal Reductions`（对应 `anon-manuscript` v1.0.0）；12 月 14 日三项（A179967 排列、整数 Skolem 问题、Kellner 伯努利分母猜想，均以“in Lean 4”为题）。[^z-gauss-c][^z-a179967-c][^z-skolem-c][^z-kellner-c][^z-anon-c] 每项均以概念 DOI 与版本 DOI 成对记录，版本均为 v1.0.0；其中 `Number Theory Tools and Formal Reductions` 未被 2026-12-16 信源快照收录，由 DataCite 补充核对。信源记录日期与题录详见[发布与归档实践](publishing.md)。

另据若干仓库 README 的记载，相应证明在入库前已通过上游任务核验：`erdos-p953` 的上游 PR #10137 于 2026-12-12 15:54（北京时间，UTC 07:54:09）合入[^p953]；`liouville-uniform-shifts` 的上游 PR #10732 于 12 月 14 日 01:48:09 首次合入[^liouville]；`fi-prime-plus-p6` 的上游 PR #10896 于 12 月 14 日 09:41:05 首次合入[^fi]；`erdos-811-rainbow-cycle` 记载的上游首杀时间为 12 月 14 日 08:45:46[^e811]。这些时间均为项目方 README 的自述，其中部分早于对应仓库的创建时间，符合“先在上游合入、再建仓库整理归档”的做法，但本 wiki 未独立核验上游记录。

## 2026 年 12 月 16 日：工具发布与外部复现

12 月 16 日是快照前最后一天，活动集中在两处：

1. **`goldbach-harvest` 上线并连续发版。** 账号 Visio-Vanitas 于 20:43、21:59、22:23、22:51（北京时间）依次发布 v0.1.0、v0.1.1、v0.1.2、v0.2.0 四个 Release；该仓库用于把经 CI 核验的 Goldbach 证明模块采集进用户自己的仓库。[^harvest][^gh-api]
2. **外部账号在 `fq-char3-exp-two-point-chowla` 上提出“独立复现/审计” issue。** 公开事件显示，SanDiegoPolis 于 12:55、zhibuzhibu 于 14:42 分别开设 issue，标题分别自述为“独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界”和“Independent Reproduction & Audit”；同日 12:51，SanDiegoPolis 还在 `integer-skolem-lean` 留下一条评论。issue 标题所声称的结论是否成立，本 wiki 未核验。[^gh-api]

## 时间线速览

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

## 记录中的时间疑点

- **合并时点不明。** 项目方称 MYGO 与 Our Proof 两个组织合并为现组织，但未给出合并日期或公告；因此不能把 2026-11-29（评论）或 2026-12-12（GitHub 组织创建）当作合并日期。[^origin-1217]
- **仓库早于组织。** `erdos-p953` 创建于 12-12 21:19，组织创建于 22:53；`Our-Proof-Nero` 的署名（“Our Proof — Ziyu Neroli”）与 `Our-Proof` 账号也早于本组织存在。本 wiki 只陈述时间先后，不据此推断合并日期、合并时点或治理安排。
- **README 自述的合入时间早于仓库创建时间。** 例如 `erdos-p953` 上游合入（12-12 15:54）早于仓库创建（21:19）与组织创建（22:53）。这可以解释为上游先行验收、组织随后归档，但公开材料未给出正式说明。
- **部分仓库的创建时间与内容跨度不符。** 例如 `anon-manuscript` 的 README 涉及多份手稿与 12 月上旬即开始的相关工作，但仓库创建于 12-13 00:30。此类“归档式建库”使 GitHub 建库日期不能当作研究开始日期。

## 另见

- [组织概况](organization.md)
- [仓库](repositories.md)
- [成果与核验状态](results.md)
- [名称与关系](naming.md)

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
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^z-gauss-c]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156354`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156354>
[^z-a179967-c]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181630`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181630>
[^z-skolem-c]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181671`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181671>
[^z-kellner-c]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181723`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181723>
[^liouville]: OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^e811]: OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>

[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." <https://github.com/Our-Proof>
[^z-anon-c]: Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>

[^mygo-comment]: Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
