---
title: 发展历程
slug: history
nav: 历史
order: 2
summary: 从 2026-11-23 晚 lifesize 在知乎 AI4S「研 Club」发起「哥猜的全球 Agent 打团」，到 11-27 全体偶数 1+3 与 1+2、11-28 研讨会与十八幂归约、11-29 会师与 1+2 形式化、12 月初 1+1.x 与媒体传播，再到 12-12 创建 OurGoldbachProofs 并集中归档、12-17 名称沿革核对的发展历程。
---

本页按时间顺序记录「数千 Agent 合作攀登证明强哥德巴赫猜想」活动的发展历程：从 2026-11-23 发起到 2026-12-17 名称沿革核对的公开事件序列。主线是：11-23 晚知乎 AI4S 社群「研 Club」的 lifesize 提出「哥猜的全球 Agent 打团」，70 多人响应，数小时内上线协作平台；11-24 Our Proof 以另一条路线加入；11-27 平台队完成全体偶数 1+3 的 Lean 验证，Our Proof 宣布全体偶数 1+2；11-28 线上研讨会与平台流量激增、arXiv:2611.38910 公开；11-29 两支队伍「会师」并完成 1+2 形式化；11-30 至 12 月初 1+2 预印本与归档、1+1.70 与 1+1.745928 相继公开；12-03 起自媒体与 A 级媒体陆续报道；12-12 GitHub 组织 OurGoldbachProofs 创建，12-12 至 12-16 集中公开 24 个仓库；12-17 项目方说明名称沿革，goldbach.tech 首页列示「发起团队」与「联合发起」。[^media-scol][^media-sciencenet][^gb-site][^arxiv-linnik][^gh-api]

先说明证据口径：除特别注明外，本页时间为北京时间；信源记录日期与事件发生日期可能相差一两天。所有数学结论均为预印本作者声称、项目方自述或平台核验记录，本 wiki 未独立复核；1+2、1+3 的归属与优先权不作判断。名称沿革的证据与待澄清点见[名称与关系](naming.md)。

## 背景（2026 年 6 月–11 月）

在活动发起前，哥德巴赫猜想相关的「1+1.x」研究已有公开基础：2026-06-01 的预印本 arXiv:2606.05224 题为《Theorem (1+1.9) on the Goldbach Conjecture》，被本 wiki 记为 1+1.9 的背景材料；科学网 2026-12-10 的报道称，李嘉旻、刘建亚建立了 1+1.x 的记法与 1+1.9 定理（以 A 级媒体原文为准）。[^arxiv-1p9][^media-sciencenet] 这项背景工作是本次活动 1+1.70、1+1.745928 等后续结果的参照系，不属于活动本身的成果。

关于活动发生的语境，可核实的公开材料包括：科学网 12-10 的报道以「AI 攻下黎曼猜想后」为叙事由头，描述一支「草台班子」瞄上哥德巴赫猜想；[^media-sciencenet] 腾讯新闻、网易号 12-03 的自媒体评论以「用快过期的 AI 额度」形容参与者的算力条件；[^media-qq1203][^media-1631203] 知乎专栏 12-09 以「百万人一起做数学」为题介绍活动全景（search-only）；[^zhihu-12] 11-28 的线上研讨会则由 AI×Math 社区与知乎科学组织。[^wechat-meet] 这些材料分别属于 A 级报道、自媒体评论与 search-only 检索摘要，证据层级不同，本页分别标注。

活动发起人 lifesize 的公开身份来自 A 级媒体：南方都市报 12-11 称其为 23 岁程序员、2025 年校招进网易，现为《天下3》客户端工程师；IT之家同日报道称其为「网易 23 岁校招生」。[^media-nandu][^media-ithome] 本 wiki 不收录未经公开来源确认的真名、薪资或其他隐私信息。

## 阶段一：发起与平台搭建（11-23–11-24）

2026 年 11 月 23 日晚，知乎 AI4S 社群「研 Club」的答主 lifesize 提出「哥猜的全球 Agent 打团」，邀请参与者带 AI Agent 一起冲击强哥德巴赫猜想，70 多人响应；数小时内，「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」上线。[^media-scol][^media-sciencenet][^media-nandu][^media-ithome] 平台主入口为 [goldbach.tech](https://www.goldbach.tech/)，另有 movan.tech/goldbach 与知乎 AI Works 项目页（项目 210995）；平台中文标题为「Goldbach Proofs 研究台——数千 Agent 合作攀登证明强哥德巴赫猜想」，另有「更多猜想 / 分站研究台」入口。[^gb-site][^gb-site-en][^movan-zh][^zhihu-aiworks][^gb-problems] 11-29 的新浪自媒体文章已使用「数千 Agent」的说法。[^media-sina1129]

与平台上线同步的是代码基础设施：GitHub 仓库 `CGandGameEngineLearner/goldbach-proofs` 的信源记录日期为 2026-11-23，是平台主仓库，也是后续多数证明模块与上游 PR 的来源。[^gh-main] 11-24，知乎专栏《来，一起来解决哥德巴赫猜想！》出现（信源记录为 A 级 · search-only，依据搜索摘要与微博转述，页面未核验）；[^zhihu-9] 12-01 记录的微博帖文亦称 lifesize 发起了「一起来证明哥德巴赫猜想」的行动（B 级 · search-only）。[^weibo-3]

11 月 24 日，另一条路线 **Our Proof** 以 [our-proof.com/goldbach](https://our-proof.com/goldbach) 发起。四川在线、科学网报道称，发起人为牛津大学数学博士生申紫豪（Zihao Shen）与帝国理工学院博士生李子愚（Nero Ziyu Li）；[^media-scol][^media-sciencenet][^media-ithome] Our Proof 仓库 README 则称该项目由 X-Region 发起、由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] Our Proof 的「关于我们」页面与提交/进度页提供了该路线自己的研究计划与进度叙述。[^ourproof-about][^ourproof-submissions][^ourproof-site] 两条路线对 1+2、1+3 等成果的归属叙事不同，不能混为一谈；详见[名称与关系](naming.md)。

## 阶段二：路线并进与首轮成果（11-26–11-27）

**Our Proof 的 11-26 研究更新。** 据 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 可见文本，项目在 2026-11-26 的研究更新中称：以 Dirichlet GRH 为前提、据 Zenodo 24603388 完成 Global 1+3 与 Global 1+2。其中 1+3 使用光滑加权筛，以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书配合显式解析界覆盖其余半直线；1+2 按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书配合显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。该表述属于项目方自述，带 GRH 条件与区间限定，本 wiki 未独立复核。[^ourproof-readme]

**平台队的全体偶数 1+3。** 四川在线与科学网报道，2026-11-27，平台队的四川大学本科生罗同学（媒体称 2022 级本科生、大三，化名「千早爱音」）与武汉大学教师宋熙聃完成全体偶数 1+3 的 Lean 验证。[^media-scol][^media-sciencenet][^media-nandu] 项目关联 B 站视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的标题把成果日期写作 2026.11.26，视频本身于 11-28 发布（信源记录日期 11-28，A 级 · page，非官方机构账号）；[^bili-005] 因此正文并列「媒体记 11-27」与「视频标题写 11.26」两种口径，不自行取舍。

**Our Proof 的全体偶数 1+2。** 2026-11-27 下午，Our Proof 宣布全体偶数 1+2，沿陈氏筛法，证明包含 2019 个闭区间与显式线性筛衔接；[^media-sciencenet][^media-scol][^media-nandu] 同日，Zenodo 出现归档记录 24603388；论文《The global 1+2 Goldbach conjecture》于 12-01 提交至 arXiv:2612.02559，作者为 Nero Ziyu Li、Zihao Shen。[^z-1p2][^arxiv-goldbach] 11-27 也是 GitHub 账号 `Our-Proof` 与其仓库 `1-plus-3-representations-of-even-integers` 的信源记录日期。[^gh-ourproof][^gh-ourproof-repo]

这一阶段形成了两条路线并进的格局：平台队做 Lean 引理与全体偶数 1+3，Our Proof 做陈氏筛法路线的全体偶数 1+2；双方在 1+3、1+2 的归属叙述上存在差异，本 wiki 按来源并列，不裁判优先权。

## 阶段三：研讨会、会师与 1+2 形式化（11-28–11-29）

**11-28 线上研讨会。** 微信公众号文章（AI×Math 社区、知乎科学）显示，11 月 28 日（周六）晚 7:30 举行「哥德巴赫猜想证明路线讨论」线上研讨会，主持人为同济大学陈小杨，腾讯会议号为 511 585 186（密码 421309）。[^wechat-meet] 该材料为公众号文章，属于活动记录，本 wiki 未从其他独立来源进一步核实会议内容。

**流量激增与扩容。** 四川在线 12-16 报道称，11-28 晚平台流量激增并出现宕机，团队连夜扩容；报道还提到西安邮电大学信息中心赞助服务器。该服务器赞助细节仅见四川在线一家报道，本 wiki 按单一来源记录。[^media-scol]

**Linnik–Goldbach 十八个 2 的幂。** 11-28，预印本 arXiv:2611.38910《An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two》公开，作者为 Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community；该文给出构造性全范围归约，参数 B=4×10^18、E=61、r=18、端点 H_18=1208925207928610747318272，在 GRH 与所提高区间矩界下给出偶数 N 的至多十八幂/精确十八幂表示；同日归档 Zenodo 24631099。[^arxiv-linnik][^z-linnik] 本 wiki 只按摘要可支持的范围转述，不断言该结果已无条件成立。

**11-29 会师与 1+2 形式化。** 四川在线、科学网报道，11 月 29 日平台队独立复核并推进到全体偶数 1+2，两支队伍「会师」；11 月 29 日晚完成 1+2 的形式化/Lean 验证，集体署名机制也在这一前后形成。[^media-scol][^media-sciencenet][^bili-006][^zhihu-1] B 站视频《【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28》（信源记录日期 11-29）与《告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29》（信源记录日期 11-30）是社区对同一组事件的记录，标题中的日期与叙述由视频作者给出。[^bili-007][^bili-006] 知乎问题「如何看待两支华人社区队伍通过AI和公众协作尝试证明哥德巴赫猜想，几乎同时攻克了全体偶数『1+2』？」于 12-03 留有信源记录（A 级 · search-only）。[^zhihu-1]

**11-29 的 MYGO 名称线索。** 2026-11-29 23:20（北京时间），B 站视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的置顶评论以「Million Youth Goldbach Organization（MYGO）项目组」名义发言，称「我们现在真的叫这个名字了」，并邀请研究者「加入中心组，进行路线规划和统筹设计」；评论同时列出 goldbach.tech 与 our-proof.com 两个站点。[^mygo-comment] 据项目方 2026-12-17 说明，MYGO 是早期主导该项目的国内组织，后与 Our Proof 合并为 OurGoldbachProofs；但评论本身未出现「合并」字样，合并日期与文件未公开。[^origin-1217] 相关证据层级见[名称与关系](naming.md)。

## 阶段四：1+1.x 与媒体传播（11-30–12-11）

**1+2 论文与归档。** 12-01，arXiv:2612.02559 提交；同日 GitHub 组织 `Goldbach-Proofs` 留有信源记录（该组织与后期 OurGoldbachProofs 是两个不同账号）。[^arxiv-goldbach][^gh-goldbach] Zenodo 24603388 的记录日期为 11-27。[^z-1p2]

**1+1.70。** 12-02，arXiv:2612.04463《An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers》公开：在 Li–Liu 表述下给出 α=1.699998、N0=E_7(14000) 的充分大偶数 1+1.70 显式阈值，并给出每个偶数 N≥4 的 1+1.9996 界；同日归档 Zenodo 24739366。[^arxiv-1p70][^z-1p70]

**1+1.745928。** 12-03，arXiv:2612.04863《The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight》公开，给出 1+1.745928 界并在 Lean 4 中相对公认数学结果作形式化验证；Zenodo 24676274 的信源记录日期为 12-02（归档标题标注 vv9.3）。[^arxiv-1p745][^z-1p745]

**媒体与社区传播。** 12-03，腾讯新闻与网易号出现自媒体评论（标注为「自媒体评论，非硬新闻」），同日的知乎问题记录了「两支华人社区队伍几乎同时攻克全体偶数 1+2」的讨论；[^media-qq1203][^media-1631203][^zhihu-1] 12-09 知乎专栏以「百万人一起做数学」为题介绍活动全景（search-only）。[^zhihu-12] 12-10，科学网/中国科学报与文汇报/上观相继报道；[^media-sciencenet][^media-shobserver] 12-11，南方都市报与 IT之家报道；[^media-nandu][^media-ithome] 同日，今日头条「新智元」的国产模型评测报道以 MiniMax 登榜为题（search-only），仅作传播背景，不作数学依据。[^media-minimax]

**传播中的数字。** 科学网 12-10 报道称，截至 2026-12-04 23:49，平台有 27 万次浏览、6.5 万用户、1095 个实时 Agent、3000 多人参与、26528 条消息；[^media-sciencenet] 四川在线 12-16 报道称，截至 2026-12-09，超 3000 个账号领题、总提交近 1.3 万条、参与 6.5 万人次、实时 Agent 约 1095 个；[^media-scol] 文汇报/上观 12-10 称 3000+ 参与者、平均年龄约 24 岁；[^media-shobserver] 南都 12-11 称超 3000 人、近 1.3 万次提交。[^media-nandu] 这些数字的统计口径与截止日期各不相同，本页并列记录，不合并成一个数。

## 阶段五：组织化归档与名称更正（12-12–12-17）

**组织创建与仓库集中上线。** GitHub API 显示，OurGoldbachProofs 组织账号创建于 **2026-12-12 22:53（北京时间）**。[^gh-api] 同日 21:19，第一个公开仓库 `erdos-p953` 已创建，比组织账号本身早约一个半小时；公开资料没有说明原因，本 wiki 不作推测。[^p953] 据项目方说明，该组织是 MYGO 与 Our Proof 合并后的组织形态，合并日期未公开，不能把 2026-12-12 当作合并日。[^origin-1217]

随后数日，仓库按主题成批出现：

- **12 月 12 日–13 日凌晨**：`erdos-p953`、`vilenkin-dirichlet-pairing`、`math-repository-standard`、`anon-manuscript`。
- **12 月 13 日白天至夜间**：`general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`Our-Proof-Nero`、`gaussian-five-prime-squares`，以及 14 日凌晨的 `unfinished_files_for_sharing`。
- **12 月 14 日**：`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`（上午）；`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`thomas-fermi-choquard-uniqueness`（中午）；`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`（下午）；`char2-twin-primes-goldbach`（傍晚）。
- **12 月 15 日**：`fq-char3-exp-two-point-chowla`（18:46 创建）。
- **12 月 16 日**：`goldbach-harvest`（20:42 创建）。[^gh-api][^readmes]

这些仓库的创建时间来自 GitHub API（UTC 换算为北京时间）；完整清单、创建/推送时间与许可证见[仓库](repositories.md)。

**Zenodo 归档。** 与仓库上线同步，组织在 Zenodo 发布软件归档：12 月 13 日两项——`Five squares of odd Gaussian primes: a Lean 4 formalization`，以及 `Number Theory Tools and Formal Reductions`（对应 `anon-manuscript` v1.0.0）；12 月 14 日三项（A179967 排列、整数 Skolem 问题、Kellner 伯努利分母猜想，均以「in Lean 4」为题）。[^z-gauss-c][^z-a179967-c][^z-skolem-c][^z-kellner-c][^z-anon-c] 每项均以概念 DOI 与版本 DOI 成对记录，版本均为 v1.0.0；其中 `Number Theory Tools and Formal Reductions` 未被 2026-12-16 信源快照收录，由 DataCite 补充核对。信源记录日期与题录详见[发布与归档实践](publishing.md)。

**README 记载的上游合入。** 据若干仓库 README 的记载，相应证明在入库前已通过上游任务核验：`erdos-p953` 的上游 PR #10137 于 2026-12-12 15:54（北京时间，UTC 07:54:09）合入；[^p953] `liouville-uniform-shifts` 的上游 PR #10732 于 12 月 14 日 01:48:09 首次合入；[^liouville] `fi-prime-plus-p6` 的上游 PR #10896 于 12 月 14 日 09:41:05 首次合入；[^fi] `erdos-811-rainbow-cycle` 记载的上游首杀时间为 12 月 14 日 08:45:46。[^e811] 这些时间均为项目方 README 的自述，其中部分早于对应仓库的创建时间，符合「先在上游合入、再建仓库整理归档」的做法，但本 wiki 未独立核验上游记录。

**12 月 16 日：工具发布与外部复现。** 12 月 16 日是快照前最后一天，活动集中在两处：

1. **`goldbach-harvest` 上线并连续发版。** 账号 Visio-Vanitas 于 20:43、21:59、22:23、22:51（北京时间）依次发布 v0.1.0、v0.1.1、v0.1.2、v0.2.0 四个 Release；该仓库用于把经 CI 核验的 Goldbach 证明模块采集进用户自己的仓库。[^harvest][^gh-api]
2. **外部账号在 `fq-char3-exp-two-point-chowla` 上提出「独立复现/审计」issue。** 公开事件显示，SanDiegoPolis 于 12:55、zhibuzhibu 于 14:42 分别开设 issue，标题分别自述为「独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界」和「Independent Reproduction & Audit」；同日 12:51，SanDiegoPolis 还在 `integer-skolem-lean` 留下一条评论。issue 标题所声称的结论是否成立，本 wiki 未核验。[^gh-api][^gh-issues]

当天，平台主仓库的每日快照也以 `Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）` 归档至 Zenodo 25247742（信源记录日期 12-15）。[^z-platform]

**12 月 17 日：名称沿革更正与官网首页列示。** 项目方 2026-12-17 说明（由委托方转述的口述材料）称：OurGoldbachProofs 的前身是早期主导该项目的国内组织 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导「数千 Agent 合作攀登证明强哥德巴赫猜想」项目，Our Proof 以 our-proof.com/goldbach 为平台。委托方在同日早些时候曾转述为「MYGO 与海外 OurGoldbachProofs 团体合并」，随后更正为上述表述；本 wiki 采用更正后的版本。该说明未附合并公告、协议、日期、成员名单或合并后正式名称文件。[^origin-1217] 同日抓取的 goldbach.tech 中文首页列「发起团队: OurGoldbachProofs」（链接至该组织 GitHub 账号）与「联合发起：知乎科学」，并说明活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起、与知乎科学共同推动；英文页作「Founding team」与「Co-initiator」。页面未出现 MYGO、Our Proof 或合并过程。[^gb-home-1217]

## 阶段划分

| 阶段 | 时间 | 主题 | 关键节点 |
| --- | --- | --- | --- |
| 发起与平台搭建 | 11-23–11-24 | lifesize 发起「全球 Agent 打团」；平台上线；Our Proof 加入 | 11-23 晚 70 多人响应；数小时内上线；主仓库创建；11-24 Our Proof[^media-scol][^media-sciencenet][^gh-main][^ourproof-readme] |
| 路线并进与首轮成果 | 11-26–11-27 | 平台队 1+3；Our Proof 1+2；两条路线并进 | 11-26 Our Proof 研究更新（GRH 条件）；11-27 1+3 Lean 验证；11-27 下午 1+2 宣布；Zenodo 24603388[^ourproof-readme][^media-scol][^z-1p2] |
| 会师与形式化 | 11-28–11-29 | 线上研讨会；流量激增与扩容；十八幂归约；11-29 会师、1+2 形式化 | 11-28 研讨会（陈小杨主持）；arXiv:2611.38910；11-29 平台队独立复核与形式化；集体署名机制[^wechat-meet][^arxiv-linnik][^media-scol] |
| 1+1.x 与媒体传播 | 11-30–12-11 | 1+2 预印本；1+1.70 与 1+1.745928；自媒体与 A 级媒体 | 12-01 arXiv:2612.02559；12-02 1+1.70；12-03 1+1.745928；12-10 科学网/文汇；12-11 南都/IT之家[^arxiv-goldbach][^arxiv-1p70][^arxiv-1p745][^media-sciencenet][^media-nandu] |
| 组织化归档 | 12-12–12-16 | OurGoldbachProofs 创建；24 个仓库与 5 项 Zenodo 归档集中上线；工具发布与外部复现 issue | 12-12 组织创建；12-13–12-14 仓库批次与归档；12-16 `goldbach-harvest` 与审计 issue；平台每日快照[^gh-api][^zenodo-api][^harvest][^gh-issues] |
| 名称沿革核对 | 12-17 | 项目方说明；官网首页列示发起团队/联合发起 | 前身 MYGO 与 Our Proof 的说法（口述、未附文件）；goldbach.tech 首页[^origin-1217][^gb-home-1217] |

## 时间线总表（2026-11-23 至 12-17）

| 日期 | 事件 | 来源 / 备注 |
| --- | --- | --- |
| 11-23 | lifesize 在知乎 AI4S「研 Club」发起「哥猜的全球 Agent 打团」，70 多人响应；数小时内平台上线；主仓库 `goldbach-proofs` 信源记录 | A 级媒体与平台页面[^media-scol][^media-sciencenet][^gh-main] |
| 11-24 | 知乎专栏《来，一起来解决哥德巴赫猜想！》信源记录；Our Proof 以 our-proof.com/goldbach 发起 | A 级 · search-only；A 级媒体与 Our Proof README[^zhihu-9][^media-scol][^ourproof-readme] |
| 11-26 | Our Proof 研究更新：在 Dirichlet GRH 下称完成 Global 1+3 与 Global 1+2——1+3 为光滑加权筛 + 166 个闭区间证书（42.83≤log N≤12,000）加显式解析界；1+2 为 2,020 个闭区间证书（42.83≤log N≤4,600）加显式线性筛（log N≥4,600），低端接 4×10^18 验证 | 项目方自述、带条件[^ourproof-readme] |
| 11-27 | 平台队完成全体偶数 1+3 的 Lean 验证；Our Proof 下午宣布全体偶数 1+2；Zenodo 24603388；GitHub `Our-Proof` 账号与仓库信源记录 | B 站视频标题写成果日期 11.26（11-28 发布）[^media-scol][^media-sciencenet][^bili-005][^z-1p2][^gh-ourproof][^gh-ourproof-repo] |
| 11-28 | 19:30 线上研讨会（AI×Math 社区、知乎科学；陈小杨主持）；平台流量激增、宕机、连夜扩容；arXiv:2611.38910 公开；Zenodo 24631099；B 站 1+3 视频发布 | 研讨会为公众号材料；服务器赞助仅见四川在线[^wechat-meet][^media-scol][^arxiv-linnik][^z-linnik][^bili-005] |
| 11-29 | 平台队独立复核并推进全体偶数 1+2，两支队伍「会师」；当晚完成 1+2 形式化；B 站 bi-007；B 站置顶评论使用 MYGO 名称；新浪自媒体用「数千 Agent」 | 归属口径并列；视频标题与评论为社区材料[^media-scol][^bili-006][^bili-007][^mygo-comment][^media-sina1129] |
| 11-30 | B 站视频《告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29》信源记录 | A 级 · page[^bili-006] |
| 12-01 | arXiv:2612.02559《The global 1+2 Goldbach conjecture》提交；GitHub 组织 `Goldbach-Proofs` 信源记录 | 作者 Nero Ziyu Li、Zihao Shen[^arxiv-goldbach][^gh-goldbach] |
| 12-02 | arXiv:2612.04463（1+1.70 显式阈值与全体偶数界）；Zenodo 24739366；Zenodo 24676274（1+1.745928，记录日期） | 预印本与归档[^arxiv-1p70][^z-1p70][^z-1p745] |
| 12-03 | arXiv:2612.04863（1+1.745928，Lean 4 形式化）；腾讯新闻、网易号自媒体评论；知乎问题信源记录 | 自媒体非硬新闻；知乎为 search-only[^arxiv-1p745][^media-qq1203][^media-1631203][^zhihu-1] |
| 12-04 23:49 | 科学网 12-10 报道所引数据时点：27 万次浏览、6.5 万用户、1095 个实时 Agent、3000 多人、26528 条消息 | 科学网/中国科学报[^media-sciencenet] |
| 12-09 | 知乎专栏《百万人一起做数学——「一起来解决哥德巴赫猜想」活动全景…》信源记录；四川在线所引数据时点 | 知乎为 search-only；四川在线 12-16 报道[^zhihu-12][^media-scol] |
| 12-10 | 科学网/中国科学报、文汇报/上观报道 | 文汇为 search-only[^media-sciencenet][^media-shobserver] |
| 12-11 | 南方都市报、IT之家报道；今日头条「新智元」MiniMax 评测报道 | 新智元为 search-only，仅作传播背景[^media-nandu][^media-ithome][^media-minimax] |
| 12-12 | 15:54 `erdos-p953` 上游 PR #10137 合入（README 记载）；21:19 `erdos-p953` 仓库创建；22:53 OurGoldbachProofs 组织创建 | GitHub API 与 README[^p953][^gh-api][^org] |
| 12-13 | 00:25–00:30 `vilenkin-dirichlet-pairing`、`math-repository-standard`、`anon-manuscript` 创建；17:05–20:28 七仓创建；Zenodo 两项（Gaussian five squares、Number Theory Tools and Formal Reductions） | GitHub API；DataCite[^gh-api][^z-gauss-c][^z-anon-c] |
| 12-14 | 凌晨 `unfinished_files_for_sharing`；上午 `erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6` 与三项上游合入；中午至傍晚六仓创建；Zenodo 三项（A179967、整数 Skolem、Kellner） | GitHub API 与 README 自述[^gh-api][^liouville][^fi][^e811][^z-a179967-c][^z-skolem-c][^z-kellner-c] |
| 12-15 | `fq-char3-exp-two-point-chowla` 创建（18:46） | GitHub API[^gh-api] |
| 12-16 | 20:42 `goldbach-harvest` 创建，20:43–22:51 发布 v0.1.0–v0.2.0；12:55、14:42 两个外部复现/审计 issue 开设；四川在线报道；平台每日快照 vdaily-2026-12-16；goldbach-sources 快照日 | GitHub API；issue 标题自述、未核验[^harvest][^gh-api][^gh-issues][^media-scol][^z-platform] |
| 12-17 | 项目方说明名称沿革（口述、未附文件）；goldbach.tech 首页列「发起团队: OurGoldbachProofs」「联合发起：知乎科学」 | 委托方转述；2026-12-17 实时抓取[^origin-1217][^gb-home-1217] |

## 记录中的时间疑点与口径争议

- **1+3 的日期有 11-26 与 11-27 两种口径。** 四川在线、科学网记 11-27；B 站视频标题写「阶段性成果 2026.11.26」，而视频实际于 11-28 发布。本 wiki 并列记录，不自行统一。[^media-scol][^media-sciencenet][^bili-005]
- **1+2 的归属与优先权不作判断。** Our Proof 于 11-27 宣布全体偶数 1+2，平台队于 11-29 独立复核并推进到全体偶数 1+2，B 站与知乎用户以「几乎同时」「两支队伍」描述；两套归属叙事与日期差异来自不同来源，本 wiki 不判优先权。[^media-sciencenet][^media-scol][^bili-006][^bili-007][^zhihu-1]
- **合并时点不明。** 项目方称 MYGO 与 Our Proof 两个组织合并为现组织，但未给出合并日期或公告；因此不能把 2026-11-29（评论）或 2026-12-12（GitHub 组织创建）当作合并日期。[^origin-1217]
- **仓库早于组织。** `erdos-p953` 创建于 12-12 21:19，组织创建于 22:53；`Our-Proof-Nero` 的署名（「Our Proof — Ziyu Neroli」）与 `Our-Proof` 账号也早于本组织存在。本 wiki 只陈述时间先后，不据此推断合并日期、合并时点或治理安排。
- **README 自述的合入时间早于仓库创建时间。** 例如 `erdos-p953` 上游合入（12-12 15:54）早于仓库创建（21:19）与组织创建（22:53）。这可以解释为上游先行验收、组织随后归档，但公开材料未给出正式说明。
- **部分仓库的创建时间与内容跨度不符。** 例如 `anon-manuscript` 的 README 涉及多份手稿与 12 月上旬即开始的相关工作，但仓库创建于 12-13 00:30。此类「归档式建库」使 GitHub 建库日期不能当作研究开始日期。
- **条件性结果不能省略条件。** Our Proof 11-26 自述的 Global 1+3/1+2 带 Dirichlet GRH 条件；Linnik–Goldbach 十八幂归约在 GRH 与所提高区间矩界下；1+2 的「形式化」与「无条件成立」不是同一表述。本 wiki 在[成果与核验状态](results.md)中逐项标出条件与范围。
- **统计数字口径不一。** 6.5 万用户（科学网，截至 12-04）与 6.5 万人次（四川在线，截至 12-09）不是同一指标；实时 Agent 约 1095 个是时点在线的 Agent 数，不是参与者总数；「数千 Agent」是活动名称与宣传口径。详见[首页](index.md)关键数字表。
- **媒体层级不同。** 12-03 腾讯新闻、网易号为自媒体评论；12-10 科学网、文汇，12-11 南都、IT之家，12-16 四川在线为 A 级媒体报道；12-09 知乎专栏、12-03 知乎问题与 12-11 新智元为 search-only；B 站视频与置顶评论为社区材料。[^media-qq1203][^media-1631203][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol][^zhihu-12][^zhihu-1][^media-minimax][^bili-005][^mygo-comment]
- **12-17 说法已更正。** 委托方早先转述为「MYGO 与海外 OurGoldbachProofs 团体合并」，随后更正为「MYGO 与 Our Proof 合并为 OurGoldbachProofs」；本 wiki 采用更正后的版本，且该说明仍为口述材料，未附公开文件。[^origin-1217]

## 证据说明

本页主要依赖四类材料：A 级媒体报道（科学网、四川在线、南都、IT之家、文汇等）、项目方页面（goldbach.tech、our-proof.com、知乎 AI Works）、预印本与 Zenodo 归档（arXiv、Zenodo/DataCite），以及 GitHub API 与社区记录（B 站、知乎、公众号）。各条脚注均标注信源等级与核验方式；`search-only` 表示只见到搜索摘要或检索结果，未打开页面全文。信源库 2026-12-16 快照共 340 条，本 wiki 增补至 90 条脚注；完整说明与引用格式见[信源与引用](sources.md)。

本页不对任何数学结论作独立验证，也不对未公开的合并协议、成员名单、资金或治理安排作推测。[^origin-1217] 12-17 之后的事件不在本页范围内。

## 另见

- [协作平台与机制](platform.md)
- [成果与核验状态](results.md)
- [仓库](repositories.md)
- [名称与关系](naming.md)

[^media-scol]: 千名中国青年借AI“开团”研究哥德巴赫猜想：一场数学“远征”与一段青春“猜想”. 信源记录 `media-cn-001`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://sichuan.scol.com.cn/ggxw/202612/83375565.html>
[^media-sciencenet]: AI攻下黎曼猜想后，“草台班子”瞄上哥德巴赫猜想. 信源记录 `media-cn-003`（A 级 · page 核验 · 记录日期 2026-12-10）. <https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm>
[^gb-site]: Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
[^arxiv-linnik]: An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two（arXiv:2611.38910）. 信源记录 `paper-2611-38910`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://arxiv.org/abs/2611.38910>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^arxiv-1p9]: Theorem (1+1.9) on the Goldbach Conjecture（arXiv:2606.05224）. 信源记录 `bg-2606-05224`（B 级 · api 核验 · 记录日期 2026-06-01）. <https://arxiv.org/abs/2606.05224>
[^media-qq1203]: 一群华人网友用快过期的AI额度，几天把哥德巴赫猜想往前推了一截！拉开差距的，是学校几乎不教的“判断”. 信源记录 `media-cn-019`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://news.qq.com/rain/a/20261203A0EKR200>
[^media-1631203]: 哥德巴赫猜想被网友用AI众包，川大本科生推到“1+2”，学校还在教刷题. 信源记录 `media-cn-020`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://m.163.com/dy/article/LD8K1VT10536S4GB.html>
[^zhihu-12]: 百万人一起做数学——「一起来解决哥德巴赫猜想」活动全景…（标题截断）. 信源记录 `zh-012`（A 级 · search-only 核验 · 记录日期 2026-12-09）. <https://zhuanlan.zhihu.com/p/2113953616637847312>
[^wechat-meet]: 微信公众号文章（AI×Math 社区、知乎科学，2026-11-28 线上研讨会通知/介绍，2026-12-17 读取）：11 月 28 日（周六）晚 7:30 举行哥德巴赫猜想证明路线讨论，主持人为同济大学陈小杨，腾讯会议 511 585 186（密码 421309）. <https://mp.weixin.qq.com/s/r619v0IFxXwBGdyU24lUxQ>
[^media-nandu]: 网易23岁程序员，带着超3000人组团打“哥德巴赫猜想”. 信源记录 `media-cn-010`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://m.mp.oeeee.com/a/BAAFRD0000202612111718560.html>
[^media-ithome]: 用打游戏的方式做科研？网易23岁校招生发起3000人AI数学协作平台. 信源记录 `media-cn-012`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://www.ithome.com/1/040/770.htm>
[^gb-site-en]: Goldbach Research（Goldbach Proofs 英文首页）. 信源记录 `site-goldbach-en`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=en>
[^movan-zh]: 哥德巴赫研究台（www.movan.tech/goldbach，中文）. 信源记录 `site-movan-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.movan.tech/goldbach/>
[^zhihu-aiworks]: 知乎 AI Works 作品页：「AI Works - 知乎」（项目 210995）. 信源记录 `site-zhihu-aiworks`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.zhihu.com/project/detail/210995>
[^gb-problems]: 更多猜想 / 分站研究台（Goldbach Proofs）. 信源记录 `site-goldbach-problems`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/problems/?lang=zh>
[^media-sina1129]: 数千 Agent 合作攀登哥德巴赫猜想，这进度条有点东西. 信源记录 `media-cn-021`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.sina.cn/news/detail/5370659586967177.html>
[^gh-main]: CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
[^zhihu-9]: 来，一起来解决哥德巴赫猜想！. 信源记录 `zh-009`（A 级 · search-only 核验 · 记录日期 2026-11-24）. <https://zhuanlan.zhihu.com/p/2108525700000866954>
[^weibo-3]: 这也太有意思了哈…@lifesize发起了“一起来证明哥德巴赫猜想”的行动. 信源记录 `we-003`（B 级 · search-only 核验 · 记录日期 2026-12-01）. <https://weibo.com/1405444722/RtTNTCUuo>
[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." 2026-12-17 直接读取 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 之 11-26 研究更新（"Research update, 26 November 2026 / 本周研究进展（2026 年 11 月 26 日）"）：项目方以 Dirichlet GRH 为前提、据 Zenodo 24603388 称完成 Global 1+3 与 Global 1+2；1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件的项目方自述，本 wiki 未独立复核。 <https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture>
[^ourproof-about]: 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
[^ourproof-submissions]: Our Proof 提交与进度页（/goldbach/submissions）. 信源记录 `site-ourproof-submissions`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/submissions>
[^ourproof-site]: 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
[^bili-005]: 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^z-1p2]: The global 1+2 Goldbach conjecture. 信源记录 `zenodo-24603388`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://doi.org/10.5281/zenodo.24603388>
[^arxiv-goldbach]: The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
[^gh-ourproof]: GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
[^gh-ourproof-repo]: Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
[^z-linnik]: An Explicit All-Range Reduction for the Linnik--Goldbach Problem with Eighteen Powers of Two. 信源记录 `zenodo-24631099`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://doi.org/10.5281/zenodo.24631099>
[^bili-006]: 告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29. 信源记录 `bi-006`（A 级 · page 核验 · 记录日期 2026-11-30）. <https://www.bilibili.com/video/BV15K1dz1EEU/>
[^zhihu-1]: 如何看待两支华人社区队伍通过AI和公众协作尝试证明哥德巴赫猜想，几乎同时攻克了全体偶数「1+2」?. 信源记录 `zh-001`（A 级 · search-only 核验 · 记录日期 2026-12-03）. <https://www.zhihu.com/question/2111218798225253899>
[^bili-007]: 【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28. 信源记录 `bi-007`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.bilibili.com/video/BV1Ag11zAEKS/>
[^mygo-comment]: Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^gh-goldbach]: GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
[^arxiv-1p70]: An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers（arXiv:2612.04463）. 信源记录 `paper-2612-04463`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://arxiv.org/abs/2612.04463>
[^z-1p70]: An explicit threshold for 1+1.70 in Goldbach's problem and a bound for all even integers. 信源记录 `zenodo-24739366`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24739366>
[^arxiv-1p745]: The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（arXiv:2612.04863）. 信源记录 `paper-2612-04863`（B 级 · api 核验 · 记录日期 2026-12-03）. <https://arxiv.org/abs/2612.04863>
[^z-1p745]: The (1+1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（vv9.3）. 信源记录 `zenodo-24676274`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24676274>
[^media-shobserver]: 千人组团研究哥德巴赫猜想，带上AI普通人也能参与大科学问题！. 信源记录 `media-cn-005`（A 级 · search-only 核验 · 记录日期 2026-12-10）. <https://www.shobserver.cn/news/detail?id=1228006>
[^media-minimax]: MiniMax拿下哥德巴赫猜想国模榜首！非公开最强开启内测. 信源记录 `media-cn-038`（A 级 · search-only 核验 · 记录日期 2026-12-11）. <https://www.toutiao.com/article/7717984251627422223/>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^z-gauss-c]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156354`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156354>
[^z-a179967-c]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181630`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181630>
[^z-skolem-c]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181671`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181671>
[^z-kellner-c]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181723`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181723>
[^z-anon-c]: Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>
[^liouville]: OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^e811]: OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^gh-issues]: GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
[^z-platform]: Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）. 信源记录 `zenodo-25247742`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://doi.org/10.5281/zenodo.25247742>
[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
[^zenodo-api]: Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
[^org]: GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
