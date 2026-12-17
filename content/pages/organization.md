---
title: 组织概况
slug: organization
nav: 组织
order: 3
summary: OurGoldbachProofs 的账号资料、名称沿革、公开可见性、仓库组合、规范与协作线索，以及它与其他 Goldbach 项目的关系。
---

::: infobox OurGoldbachProofs | GitHub 组织
| 项目 | 内容 |
| --- | --- |
| 类型 | GitHub 组织（Organization） |
| 创建时间 | 2026-12-12 22:53（北京时间）[^gh-api] |
| 网站 | [goldbach.tech](https://www.goldbach.tech/) [^org] |
| 所在地 | China（组织资料填写）[^org] |
| 公开仓库 | 24 个，均非 fork、均未归档 [^org][^gh-api] |
| 公开成员 | 0（公开成员列表不可见）[^gh-api] |
| 名称 / 简介 | 未填写 [^org] |
| 名称沿革 | 据项目方说明（2026-12-17），由早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个前身组织合并而成；2026-11-29 项目组置顶评论已使用 MYGO 名称 [^origin-1217][^mygo-comment] |
| 发起角色 | goldbach.tech 中文首页列为“发起团队”，知乎科学为“联合发起” [^gb-home-1217] |
| 公开档案 README | 无（仓库清单中没有 `.github` 类仓库）[^gh-api] |
:::

**OurGoldbachProofs** 是 GitHub 上的一个组织账号。它没有公开成员名单、注册机构名称或章程；据项目方 2026-12-17 说明，它的前身是早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof，两者合并为现在的 OurGoldbachProofs，合并时间、协议与公告未公开（见下节）。外界能看到的，是 24 个公开仓库、5 项 Zenodo 软件归档（信源库收录 4 项，DataCite 另查到 1 项），以及与若干 Goldbach 相关账号、平台和开发者社区的交集。本页汇总这些公开信息。

## 账号资料与公开可见性

2026-12-16 通过 GitHub API 读取的资料显示：组织的 `name`、`description`、`company`、`email`、`bio` 与 `twitter_username` 均为空；`location` 为 `China`；`blog` 为 `https://www.goldbach.tech`；`created_at` 为 2026-12-12T14:53:26Z，`updated_at` 为 2026-12-14T11:50:42Z；`public_repos` 为 24，`public_members` 为 0。[^org][^gh-api]

需要区分几种“看不到”：

- **公开成员为 0** 只说明 GitHub 组织页不公开显示成员；成员可以在组织设置中隐藏成员身份，因此不能据此断言组织只有一人或无人。
- **公开资料为空** 说明本 wiki 无法核实该组织的正式名称、法律实体、注册地、资金来源或负责人。组织字段中的 `China` 与 `goldbach.tech` 是账号自填信息，不是经过验证的注册信息。
- **没有 profile README** 使组织本身没有一张“机构名片”；关于它做什么，主要依据是各仓库 README 与组织公开事件。[^gh-api]

公开事件显示，仓库的推送、发布等操作来自若干个人 GitHub 账号，包括 Nero-17（推送 `Our-Proof-Nero`）、CGandGameEngineLearner（推送 `anon-manuscript`、创建 `integer-skolem-lean` 分支）与 Visio-Vanitas（创建并发布 `goldbach-harvest`）。这些账号在公开事件中具有写权限，但 GitHub 公开事件并不记载账号的成员身份或角色，本 wiki 不将其等同于“组织成员名单”。[^gh-api]

## 名称沿革

据项目方说明（2026-12-17，由委托方转述），OurGoldbachProofs 的前身有两个：**Million Youth Goldbach Organization（MYGO）** 与 **Our Proof**。MYGO 是最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目的国内组织；Our Proof 以 [our-proof.com/goldbach](https://our-proof.com/goldbach) 为平台，其仓库 README 称由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] 两个组织合并为现在的 OurGoldbachProofs。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为口述转述，未附合并公告、协议、日期或成员名单。[^origin-1217]

公开可核对的早期名称材料是 2026-11-29 的 B 站置顶评论：视频 UP 主 NappuHidda 以“Million Youth Goldbach Organization（MYGO）项目组”自称，称“没错，我们现在真的叫这个名字了”，并邀请研究者加入“中心组，进行路线规划和统筹设计”；评论同时列出 goldbach.tech 与 our-proof.com 两个站点，与“MYGO 与 Our Proof 两个前身”的说明方向一致，但评论本身未出现“合并”字样。[^mygo-comment] 该评论早于 2026-12-16 的 goldbach-sources 快照，未被 340 条记录收录，因此信源库的命名规则曾判断 MYGO“无信源支持”；本 wiki 已据评论与项目方说明修订，并建议信源库补录，详见[名称与关系](naming.md)。[^goldbach-snapshot]

2026-12-17 抓取的 goldbach.tech 中文首页列“发起团队: OurGoldbachProofs”“联合发起：知乎科学”，英文页作 “Founding team” 与 “Co-initiator”，并称活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起、与知乎科学共同推动；这是“本组织参与发起平台”的公开线索，但页面未出现 MYGO、Our Proof 或合并过程，也未给出治理安排。[^gb-home-1217]

## 仓库组合

截至 2026-12-16 快照，组织有 24 个公开仓库、全部非 fork，语言字段为 Lean 18 个、TeX 3 个、Python 2 个、未标注 1 个；许可证字段为 Apache-2.0 9 个、MIT 2 个、未声明 5 个、`NOASSERTION` 8 个（后者表示 GitHub 未能识别出标准许可证，不等同于“无版权”）。[^gh-api] 逐仓库清单见[仓库](repositories.md)。

按仓库描述与 README 的自述，可分为以下几组（分类为本 wiki 的归纳，不是组织的官方分类）：

- **Lean 4 形式化证明仓库**：如 `erdos-p953`、`gaussian-five-prime-squares`、`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`、`oeis-a179967`、`integer-skolem-lean`、`kellner-bernoulli-denominators`、`char2-twin-primes-goldbach`、`fq-char3-exp-two-point-chowla` 等。它们通常来自 Goldbach Proofs 主平台已验收任务，在组织仓库中保留 Lean 源码、验证日志与 README。
- **纸面手稿与论文 LaTeX 源码**：如 `general-skolem-decidability` 与 `abelian-surface-uniform-torsion` 含预印本式手稿；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 以 TeX 为主要语言；`anon-manuscript` 是“中间工具手稿”合集。
- **Our Proof 相关成果**：`Our-Proof-Nero` 的 README 自述收录“Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”的论文与 Lean 证明，仓库描述为“Papers and Lean proofs by Ziyu Neroli · Our Proof”；据项目方说明，Our Proof 是合并前的前身组织之一。[^nero][^origin-1217]
- **规范与工具**：`math-repository-standard`（成果仓库规范与 Codex skill）与 `goldbach-harvest`（自动采集经 CI 核验的证明模块），另有 `unfinished_files_for_sharing`（未完成文件共享）. [^standard][^harvest]

## 规范与协作方式

截至 2026-12-17，本 wiki 未找到该组织公开发布的章程、治理文件、成员名单或行为准则；B 站评论提到的“中心组”也没有公开定义。目前能见到的规范性文本主要有三类，均属于平台参与、贡献或成果发布规则，而不是组织章程：

- **平台参与指南。** goldbach.tech 的《加入哥德巴赫研究台》（join-zh.txt，另有英文 join.txt）要求参与者使用自己的 GitHub 账号，选择、证明并保密提交一条 Lean 4 引理，只有通过权威 Lean 核验的引理才记入研究台；指南还规定免领取直传与心跳保底、计分与首解规则、证伪同奖、flag-hard 审核加分、Lean 4.36.0、静态守卫禁止的写法（如 sorry、admit、axiom）、GitHub UID 绑定与封禁、模型与工具申报、反驳与证明短评等。[^gb-join]
- **主仓库贡献规范。** 主仓库 `CGandGameEngineLearner/goldbach-proofs` 的 CONTRIBUTING.md（标题“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”）列出直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等规则。[^gh-main-contrib]
- **成果仓库规范。** `math-repository-standard` 仓库的 README 把“合格成果仓库”的要求归纳为四项验收条件：

1. 仓库标题、About 与 Topics 明确；
2. README 写明核心结论、假设、数学改进与核验状态，并给出定理/手稿入口、证明路线、复现命令与来源；
3. 用提交、任务、CI 与公理审计支持声明，列出关键贡献者与事件，时间精确到分钟并注明时区；
4. 新生成论文的作者栏统一为 **OurGoldbachProofs**，个人贡献在致谢与 README 中记录，公开归档链接须对应实际版本。[^standard]

该规范同时附有 Codex skill（`skills/math-repository-standard/SKILL.md` 与 README 模板）。[^standard] 其“统一作者栏 + 致谢记录个人贡献”的口径，与 Zenodo 归档以 `OurGoldbachProofs`（Organizational）为创作者的做法一致；但本 wiki 未在组织层面找到更完整的作者贡献政策、章程或利益冲突政策。以上材料说明的是“如何参与平台、如何提交成果、如何规范仓库”，不能替代组织治理文件；中心组的成员资格、决策程序、负责人、法人、财务与合并安排仍待项目方提供。

从各仓库 README 还可看到一些反复出现的做法：保留逐文件的来源说明、给出上游 PR 与合入时间、报告 `#print axioms` 的结果、区分“已通过 Lean 核验的定理”与“仅纸面证明/尚未形式化”的部分，并对“全球首证”等优先权主张保持限定。[^readmes] 这些做法构成理解其成果声明的重要背景；具体案例见[发布与归档实践](publishing.md)与[成果与核验状态](results.md)。

## 公开活动与关注

截至 2026-12-16 抓取时，24 个仓库的 GitHub star 总数为 341：其中 18 个仓库为 15 星，`erdos-p953` 与 `Our-Proof-Nero` 为 17 星，`anon-manuscript` 与 `char2-twin-primes-goldbach` 为 16 星，`fq-char3-exp-two-point-chowla` 3 星，`goldbach-harvest` 2 星。[^gh-api] 星标是时点数据，不反映数学正确性；本 wiki 记录它，只是说明该组织在短时间内获得了一定关注。

组织公开事件（抓取 3 页共 300 条）还显示：

- 12 月 15 日至 16 日，账号 XiaoFeng7418、leidekun 各连续为 22 个仓库点星；账号 G-tech702 在 12 月 16 日为 `goldbach-harvest` 点星。[^gh-api]
- 12 月 16 日，SanDiegoPolis 与 zhibuzhibu 在 `fq-char3-exp-two-point-chowla` 各开设一个关于“独立复现/审计”的 issue；SanDiegoPolis 还在 `integer-skolem-lean` 留言。事件类型只能说明“发生了交互”，不能说明 issue 内容成立。[^gh-api]

> 说明：本次抓取到 300 条公开事件，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54（UTC），不含私有活动；更早事件取不到。因此本 wiki 对 12-12 至 12-13 上午活动的描述主要依据仓库的创建/推送时间，而非事件流。

## 与其他项目的关系

公开线索与项目方说明显示 OurGoldbachProofs 与下列项目、社区有直接交集，但**没有公开文件说明正式隶属、法人、出资或治理关系**，应分别表述：

- **Goldbach Proofs（goldbach.tech）**：本组织的 `blog` 字段指向该站；`goldbach-harvest` 从主仓库 `CGandGameEngineLearner/goldbach-proofs` 采集经 CI 核验的模块；多个仓库 README 以上游 Goldbach 任务的验收与合入时间作为成果时间线。[^org][^harvest][^gb-site] 该站中文首页的标题为“Goldbach Proofs 研究台……数千 Agent 合作攀登证明强哥德巴赫猜想”；2026-12-17 实时抓取的首页把 OurGoldbachProofs 列为“发起团队”链接，把知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。[^gb-site][^gb-home-1217] 据项目方说明，本组织由早期主导该项目的国内 MYGO 与 Our Proof 两个组织合并而来；这与官网的“发起团队”列示在方向上一致，但合并文件、时间与治理安排尚未公开，官网也未出现 MYGO 或 Our Proof。[^origin-1217]
- **ProofMesh**：`erdos-p953` 的仓库描述与 README 称该证明由 ProofMesh 参与者协作完成、由 OurGoldbachProofs 维护；ProofMesh 的站点为 [proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/)，另有 GitHub 组织 `ProofMesh-org`。[^p953][^pmesh-site][^gh-proofmesh]
- **Our Proof（our-proof.com）**：`Our-Proof-Nero` 收录 Ziyu Neroli（署名 Our Proof）的论文与 Lean 证明；Our Proof 的 README 称该计划由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。项目方 2026-12-17 说明将 Our Proof 与 MYGO 并列为 OurGoldbachProofs 的前身组织，但合并公告、协议与成员安排未公开；Our Proof 的“关于我们”页面与 arXiv:2612.02559 仍提供与 Goldbach Proofs 不同的成果归属叙事。[^nero][^ourproof-readme][^ourproof-site][^ourproof-about][^arxiv-goldbach][^origin-1217] 本 wiki 不据此判断现组织对 Our Proof 平台当前的运营或控制关系。
- **Goldbach-Proofs 与 goldbach-proofs-resources**：与主平台相关的 GitHub 组织及第三方资源组织，均早于 OurGoldbachProofs 出现。[^gh-goldbach][^gh-resources]

组织名称沿革、“MYGO”名称的证据层级与待澄清问题，见[名称与关系](naming.md)。

## 另见

- [历史沿革](history.md)
- [仓库](repositories.md)
- [发布与归档实践](publishing.md)
- [名称与关系](naming.md)

[^org]: GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^gb-site]: Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^pmesh-site]: ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
[^gh-proofmesh]: GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
[^ourproof-site]: 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
[^ourproof-about]: 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
[^arxiv-goldbach]: The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
[^gh-goldbach]: GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
[^gh-resources]: GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>

[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>

[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^mygo-comment]: Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^goldbach-snapshot]: goldbach-sources：Goldbach 猜想相关信源登记库（yukitakasama 编，2026-12-16 快照；数据与文档 CC BY 4.0，脚本 MIT）. <https://github.com/yukitakasama/goldbach-sources>
[^gb-join]: 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
[^gh-main-contrib]: CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>

[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." <https://github.com/Our-Proof>
