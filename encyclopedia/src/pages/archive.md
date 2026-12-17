---
title: 档案
nav: 档案
slug: archive
order: 7
kicker: 仓库、DOI、预印本与名称索引
description: 汇总 OurGoldbachProofs 的 24 个公开仓库、5 项组织 Zenodo 归档、项目层面论文与归档、名称关系及关键链接。
---

<p class="lead">本页是本站的档案索引：24 个公开仓库的分类与核验层、OurGoldbachProofs 的 5 项 Zenodo 归档（10 条 DOI）、项目层面的预印本与 Zenodo 归档，以及几个容易混淆的名称之间的关系。仓库与归档信息以 2026-12-16 的资料快照为准，动态核对至 2026-12-17。</p>

## 24 个公开仓库

GitHub 组织 OurGoldbachProofs 于 2026-12-12 创建，12-12 至 12-16 间公开 24 个仓库，全部不是 fork、均未归档；其中 18 个的语言字段为 Lean。按创建日期为 12-12 四仓、12-13 八仓、12-14 十仓、12-15 一仓、12-16 一仓。下表按核验层排列，分类与简短说明来自仓库 README、CI 记录与公开页面，本站未重新运行任何构建。

| 仓库 | 分类 | 核验层与说明 |
| --- | --- | --- |
| [erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) | Lean 通过 | Lean 证明平面上两两距离非整数的可测集面积下界 c√R，结合外部上界得 Θ(√R)；上游 PR #10137 于 12-12 15:54（北京时间）合入，审计 11 项支撑声明、仅三条标准公理；引文标「ProofMesh contributors … Maintained by OurGoldbachProofs」 |
| [erdos-811-rainbow-cycle](https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle) | Lean 通过 | 充分大平衡完全图中彩虹 C6 的 Lean 证明；上游 PR #10880 于 12-14 08:45:46 合入 |
| [fi-prime-plus-p6](https://github.com/OurGoldbachProofs/fi-prime-plus-p6) | Lean 通过 | 充分大偶数表为 FI 素数加粗糙 P6；README 明确写出未推出强哥德巴赫猜想；上游 PR #10896 于 12-14 09:41:05 首次合入 |
| [liouville-uniform-shifts](https://github.com/OurGoldbachProofs/liouville-uniform-shifts) | Lean 通过 | 全位移二点 Liouville 一致抵消；上游 PR #10732 于 12-14 01:48:09 合入 |
| [adjacent-divisor-ratio](https://github.com/OurGoldbachProofs/adjacent-divisor-ratio) | Lean 通过 | 相邻除数比的定量局部定律；仓库未声明许可证 |
| [moving-shift-erdos-kac](https://github.com/OurGoldbachProofs/moving-shift-erdos-kac) | Lean 通过 | 增长位移二维 Erdős–Kac 局部律；仓库未声明许可证 |
| [gaussian-five-prime-squares](https://github.com/OurGoldbachProofs/gaussian-five-prime-squares) | Lean 通过 | 五个奇高斯素数平方和的充要条件；Zenodo 25156354 / 25156355 |
| [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) | Lean 通过 | 整数 Skolem 问题与 SML 的 Lean 源码，与 general-skolem-decidability 配套；Zenodo 25181671 / 25181672 |
| [oeis-a179967](https://github.com/OurGoldbachProofs/oeis-a179967) | Lean 通过 | 两排列计数猜想（OEIS A179967）；上游 PR #10933 于 12-14 11:43:22 合入；Zenodo 25181630 / 25181631 |
| [kellner-bernoulli-denominators](https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators) | Lean 通过 | 伯努利多项式分母猜想（OEIS A195441）九解；证明链使用 GRH / Schoenfeld 估计输入；上游 PR #10979 于 12-14 14:59:35 合入；Zenodo 25181723 / 25181724 |
| [thomas-fermi-choquard-uniqueness](https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness) | Lean 通过 | Thomas–Fermi–Choquard 模型基态平移唯一性；上游 PR #10597 于 12-13 被平台接受 |
| [char2-twin-primes-goldbach](https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach) | Lean 通过 | 特征 2 函数域上的孪生素数与强二元 Goldbach 结果；主体版权 Changlong Du（@429349613），MIT；源自 429349613/fq-char2-superpoly-chowla v1.0.0 |
| [vilenkin-dirichlet-pairing](https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing) | 部分形式化 / 条件性 | 任意基 Vilenkin–Dirichlet 配对的 Lean 脚手架与 10 个任务，不是完整定理的证明 |
| [anon-manuscript](https://github.com/OurGoldbachProofs/anon-manuscript) | 部分形式化 / 条件性 | 手稿、纸面推导与确定性脚本合集，作者标 Anon.；未见统一公理审计；Zenodo 25158371 / 25158372 |
| [Our-Proof-Nero](https://github.com/OurGoldbachProofs/Our-Proof-Nero) | 部分形式化 / 条件性 | Ziyu Neroli 的论文与 Lean 合集，含 6 个 Erdős 问题、15 个猜想或论文；未见统一审计或 CI 声明 |
| [abelian-surface-uniform-torsion](https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion) | 部分形式化 / 条件性 | g=2 一致扭点等结果；主目标未通过 Lean 验证，仍有 7 题开放 |
| [beal-darmon-witt2-closures](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures) | 部分形式化 / 条件性 | Beal 猜想、广义 Fermat 与高维 Darmon 大像等；主论文未完整 Lean 化 |
| [fq-char3-exp-two-point-chowla](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla) | 部分形式化 / 条件性 | F3[T] 上两点 Möbius / Liouville 的 Lean 工程，只覆盖支撑引理与一个带 7 项解析输入的条件推论；12-15 18:46 创建；MIT |
| [fouvry-iwaniec-bv-and-artin](https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin) | 仅手稿与有限数值 | Fouvry–Iwaniec 素数小于 1/8 与对角二元二次型 BV 的手稿；无 Lean 形式化 |
| [non-cm-elliptic-artin](https://github.com/OurGoldbachProofs/non-cm-elliptic-artin) | 仅手稿与有限数值 | 非 CM 椭圆曲线的 Artin 幂节省与 Cohn–Elkies 判据手稿 |
| [general-skolem-decidability](https://github.com/OurGoldbachProofs/general-skolem-decidability) | 仅手稿与有限数值 | 一般 Skolem 判定与有效 SML 的手稿；整数版 Lean 见 integer-skolem-lean |
| [math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard) | 规范 / 工具 / 其他 | 组织仓库规范与 Codex skill：仓库标识、README、核验与贡献记录、论文与归档四项验收；未声明许可证 |
| [goldbach-harvest](https://github.com/OurGoldbachProofs/goldbach-harvest) | 规范 / 工具 / 其他 | 采集 CI 核验模块的工具；MIT；12-16 20:42 创建，当日发布 v0.1.0 至 v0.2.0 四个版本 |
| [unfinished_files_for_sharing](https://github.com/OurGoldbachProofs/unfinished_files_for_sharing) | 规范 / 工具 / 其他 | 无描述的共享目录；未声明许可证 |

:::note 许可与边界
24 个仓库中，9 个标 Apache-2.0，2 个标 MIT（fq-char3-exp-two-point-chowla、goldbach-harvest），5 个未声明许可证（math-repository-standard、Our-Proof-Nero、unfinished_files_for_sharing、adjacent-divisor-ratio、moving-shift-erdos-kac），其余 8 个为 GitHub 的 NOASSERTION。许可只说明使用条款，不改变核验层；「Lean 通过」表示 README 与 CI、公理审计记录所报告的状态，本站未独立复核。仓库集中发布不等于每个仓库都已完成其宣称的目标。
:::

## 仓库的证据链怎么读

仓库 README 与审计记录是公开可查的直接材料，阅读时要分清三件事：结论陈述、形式化范围、外部前提。以 erdos-p953 为例，README 记录了上游 PR 的合入时间、11 项支撑声明的审计范围和所依赖的三条标准公理，证据链相对完整；fi-prime-plus-p6 在陈述结论的同时明确未推出强哥德巴赫猜想；fq-char3-exp-two-point-chowla 的 Lean 工程只覆盖支撑引理和带 7 项解析输入的条件推论；kellner-bernoulli-denominators 使用 GRH 与 Schoenfeld 估计作为输入。看到「Lean 通过」时，应同时问它证明了什么、在什么假设下、依赖哪些公理。

组织在 math-repository-standard 中提出的四项验收是：仓库标识；README 写明结论、假设、改进、状态、入口、路线、复现与来源；核验与贡献记录写到分钟并带时区；新生成论文的作者栏统一署 OurGoldbachProofs，个人贡献记在致谢与 README。这套规范在 12-12 之后逐步成形，早期仓库的完整程度并不一致。例如 anon-manuscript 与 Our-Proof-Nero 未见统一审计，abelian-surface-uniform-torsion 的主目标尚未通过 Lean 验证，读仓库时应以各自的说明为准，不能把「公开」等同于「已核验」。公开可见的审计文件是团队或上游的自我记录，是否经过第三方复核要看 issue 与 PR 的讨论；截至快照，只有 fq-char3-exp-two-point-chowla 上出现过第三方复现或审计声明，其余仓库未见独立复核记录。

## 外部 issue、复现声明与讨论

截至 2026-12-17 凌晨，组织仓库上共有 7 个公开 issue 与 2 个 PR 处于 open 状态。它们大体分三类：一类问验收、审计或构建细节，例如 abelian-surface-uniform-torsion 的 issue #2、beal-darmon-witt2-closures 的 issue #4 与 PR #5、integer-skolem-lean 的 issue #3、Our-Proof-Nero 的 issue #2 与 PR #3、anon-manuscript 的 issue #3；一类是 fq-char3-exp-two-point-chowla 上由第三方贴出的复现或审计结果，其中一条自称独立复现（SanDiegoPolis），另一条记录为 PASS（zhibuzhibu）；SanDiegoPolis 还在 integer-skolem-lean 留言。这些 issue 与 PR 都是公开页面上的标题与状态，本站未打开附件、未复跑代码，也没有把「自称复现」当作已核验。前两类说明仓库仍在被讨论和修正，后一类则提示即使同一仓库，不同人的复现结论也可能不同。

## 编号、版本与发布节奏

Zenodo 的编号有规律可循：项目层面的 1+2、Linnik–Goldbach、1+1.70 三项归档日期与论文宣布同步，1+1.745928 的归档先于论文公开一天出现（12-02 记录、12-03 arXiv 公开），平台快照 25247742 则与数学成果无关，只保存某个日期的平台数据。组织层面的 5 项软件归档集中在 12-13、12-14，版本号均为 v1.0.0；同一天创建的 8 或 10 个仓库，只有一部分进入 Zenodo，不能由仓库数推归档数。引用归档时请同时给出 DOI 与版本号（如有），不要用邻近号段的 DOI 代替。

24 个仓库的创建集中在 12-14 一天，占 10 个；12-13 有 8 个；12-12 组织刚创建当天公开 4 个；12-15 与 12-16 各 1 个。这一节奏与公开报告相吻合：12-12 组织出现后，团队按主题分批把已整理的 Lean 工程、手稿与规范逐一放上 GitHub，并在后期补入规范、采集工具与一个与其他题目相关的仓库。创建时间与核验时间不是一回事：有些仓库 12-14 创建，但对应的上游 PR 在 12-12 至 12-14 之间陆续合入；有些仓库在创建后仍在补 README、审计或 CI 配置。按创建日期推断成果完成顺序并不可靠，[时间线](timeline.html)按可核实的公开记录分别记仓库创建日期与 PR 合入时间。

## 几个容易混淆的点

最常被混淆的是 Goldbach Proofs 与 Goldbach-Proofs：前者是平台名称，后者是另一个 GitHub 组织，两者与 OurGoldbachProofs 都没有隶属关系。其次是平台与组织的区别：goldbach.tech 由平台主仓支撑，OurGoldbachProofs 是 12-12 才出现的 GitHub 组织，平台与 Our Proof 的论文、Zenodo 归档不因组织存在而改属该组织。第三是 ProofMesh：它既是一个站点，也是一个 GitHub 组织，erdos-p953 的引文提到 ProofMesh contributors，但维护方写的是 OurGoldbachProofs，说明两边有协作，而不是同一主体。第四是 X-Region：Our Proof 的 README 称由其发起，OurGoldbachProofs 项目方又称 Our Proof 是合并前的前身之一，两种说法分别讲的是 Our Proof 的发起方与合并后的组织沿革，并不在同一层面；X-Region 在公开材料中仅此一提，本站不展开。第五是知乎科学：它既是 12-17 首页的联合发起方，也是 11-28 研讨会的主办与传播渠道，但它不是代码仓库或论文作者，不能把媒体署名、平台署名与论文作者混同。最后，B 站等社区视频的账号不一定是官方账号，引用具体视频时应写明 UP 主与发布时间，并注明标题中的日期与信源记录日期的差异。

## 组织 Zenodo 归档：5 项 10 DOI

OurGoldbachProofs 在 2026-12-13 至 12-14 发布 5 项 Zenodo 软件归档，每项有两条 DOI，共 10 条。5 项均为 v1.0.0、类型 Software、许可 Apache-2.0、creator 为 Organisational 的 OurGoldbachProofs。DataCite 记录未直接给出 concept DOI 字段；按信源库整理，每项的小号对应概念记录、大号对应具体版本。其余 19 个仓库没有本组织的 Zenodo 记录。

| 项目 | 归档标题 | 概念 DOI | 版本 DOI | 发布日期 | 对应仓库 |
| --- | --- | --- | --- | --- | --- |
| 高斯素数平方和 | Five squares of odd Gaussian primes: a Lean 4 formalization | [25156354](https://doi.org/10.5281/zenodo.25156354) | [25156355](https://doi.org/10.5281/zenodo.25156355) | 12-13 | gaussian-five-prime-squares |
| 数论工具与形式化归约 | Number Theory Tools and Formal Reductions | [25158371](https://doi.org/10.5281/zenodo.25158371) | [25158372](https://doi.org/10.5281/zenodo.25158372) | 12-13 | anon-manuscript |
| A179967 排列 | Permutations with large adjacent differences (OEIS A179967) in Lean 4 | [25181630](https://doi.org/10.5281/zenodo.25181630) | [25181631](https://doi.org/10.5281/zenodo.25181631) | 12-14 | oeis-a179967 |
| 整数 Skolem 问题 | The integer Skolem problem and effective zero sets of linear recurrences in Lean 4 | [25181671](https://doi.org/10.5281/zenodo.25181671) | [25181672](https://doi.org/10.5281/zenodo.25181672) | 12-14 | integer-skolem-lean |
| Kellner 伯努利分母 | Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4 | [25181723](https://doi.org/10.5281/zenodo.25181723) | [25181724](https://doi.org/10.5281/zenodo.25181724) | 12-14 | kellner-bernoulli-denominators |

其中 anon-manuscript 的合集描述称收录 20 个研究项目，并注明「Some proofs are partial or conditional」；该合集在 OurGoldbachProofs 的信源库中未单独收录，靠 DataCite 检索补充。其 skolem 归档只覆盖「整数版」，不等于一般 Skolem 问题。Zenodo 号段相近的 25154771 / 25154772（Granville 相关）、25184003（Du Changlong）、25186663（Li / Shen 1+2 v2）均不属于本组织；Goldbach-Proofs/binary-goldbach-chowla 的 Zenodo 24971842 也不属于本组织。

## 项目层面的预印本、论文与 Zenodo 归档

以下 5 篇预印本与 5 项 Zenodo 归档属于活动与项目层面，不是 OurGoldbachProofs 组织 12-13、12-14 的软件归档。所有预印本截至资料快照未见同行评审记录；作者名单以 arXiv 与 Zenodo 页面为准。

| 论文 | 作者 | 公开日期 | ID | 关联 |
| --- | --- | --- | --- | --- |
| Linnik–Goldbach 十八个 2 的幂 | Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community | 11-28 | [arXiv:2611.38910](https://arxiv.org/abs/2611.38910) | Zenodo 24631099；GRH 与区间矩界 |
| The global 1+2 Goldbach conjecture | Nero Ziyu Li、Zihao Shen | 12-01 | [arXiv:2612.02559](https://arxiv.org/abs/2612.02559) | Zenodo 24603388 |
| 1+1.70 显式阈值 | Zihao Guo、Nero Ziyu Li、Zhengwang Luo、Zihao Shen、Ziang Yan | 12-02 | [arXiv:2612.04463](https://arxiv.org/abs/2612.04463) | Zenodo 24739366 |
| The 1+1.745928 Bound | Jianzhao Wang、Taoyu Zhu、Xidan Song | 12-03 | [arXiv:2612.04863](https://arxiv.org/abs/2612.04863) | Zenodo 24676274（12-02 记录，vv9.3）；Lean 4 相对公认结果 |
| 1+1.9 定理（背景论文） | 以 arXiv 页为准 | 2026-06-01 | [arXiv:2606.05224](https://arxiv.org/abs/2606.05224) | 活动之前的既有工作，不属于活动成果 |

| Zenodo 归档 | 日期 | DOI | 说明 |
| --- | --- | --- | --- |
| 1+2 论文归档 | 11-27 记录 | [24603388](https://doi.org/10.5281/zenodo.24603388) | 对应 12-01 公开的 1+2 论文 |
| Linnik–Goldbach 归档 | 11-28 记录 | [24631099](https://doi.org/10.5281/zenodo.24631099) | 对应 arXiv:2611.38910 |
| 1+1.70 归档 | 12-02 记录 | [24739366](https://doi.org/10.5281/zenodo.24739366) | 对应 arXiv:2612.04463 |
| 1+1.745928 归档 | 12-02 记录 | [24676274](https://doi.org/10.5281/zenodo.24676274) | 版本 vv9.3；论文 12-03 公开 |
| 平台每日快照 | 12-15 记录 | [25247742](https://doi.org/10.5281/zenodo.25247742) | Goldbach Proofs: Open Conjecture Platform，版本 vdaily-2026-12-16；是平台数据快照，不是数学成果 |

## 名称与关系

| 名称 | 是什么 | 关键日期 | 与 OurGoldbachProofs 的关系 |
| --- | --- | --- | --- |
| OurGoldbachProofs | GitHub 组织，24 个公开仓库、0 个公开成员，blog 指向 goldbach.tech | 12-12 创建（北京时间 22:53，14:53:26 UTC）；首仓 erdos-p953 同日 21:19 创建 | 本站主体；项目方口径称由 MYGO 与 Our Proof 合并而成，合并文件未公开 |
| Goldbach Proofs（平台） | goldbach.tech「Goldbach Proofs 研究台」，另有 movan.tech/goldbach 与知乎 AI Works 210995；主仓 CGandGameEngineLearner/goldbach-proofs 于 11-23 创建 | 11-23 晚上线；12-17 首页署「发起团队 OurGoldbachProofs」「联合发起：知乎科学」（英文版 Founding team / Co-initiator） | 项目主平台；项目方称 OurGoldbachProofs 是发起团队。首页未出现 MYGO、Our Proof 或合并字样 |
| Our Proof | 11-24 发起的独立项目，our-proof.com/goldbach；申紫豪（Zihao Shen）与李子愚（Nero Ziyu Li）共同领导；README 称由 X-Region 发起 | 11-24 起；11-27 宣布 1+2；12-01 公开 1+2 论文 | 项目方 12-17 称其为前身组织之一；两队在 1+2 上「会师」，归属与时间叙事各自保留 |
| MYGO | Million Youth Goldbach Organization；公开一手记录为 11-29 23:20:22 的 B 站置顶评论（UP 主 NappuHidda） | 11-29 首次公开出现；12-17 项目方说明其为前身 | 项目方 12-17 称前身为 MYGO 与 Our Proof；公开页面未提到合并，合并文件未公开 |
| Goldbach-Proofs（组织） | 另一 GitHub 组织，示例仓 binary-goldbach-chowla 与 Zenodo 24971842 | 12-01 有记录；示例仓 12-08 有记录 | 不隶属 OurGoldbachProofs，名称相近，勿与本组织混淆 |
| ProofMesh | proofmesh.goldbach.tech 与 GitHub 组织 ProofMesh-org；erdos-p953 由 ProofMesh contributors 完成、OurGoldbachProofs 维护 | 12-09 有记录 | 项目生态中的协作组织，不是 OurGoldbachProofs 本身 |
| goldbach-proofs-resources | GitHub 组织，自称 Gold Proofs Third-Party Resources | 12-03 有记录 | 第三方资源，不属本组织 |
| 知乎科学 / AI4S 社群 | 知乎科学团队与知乎 AI4S「研 Club」；活动发起社群与传播平台 | 11-23 起；11-28 线上研讨会；12-17 列为联合发起 | 联合发起方，不是仓库或归档的主体 |

:::project 名称口径的更正
2026-12-17 项目方说明：OurGoldbachProofs 的前身是 MYGO 与 Our Proof 两个组织，后合并为 OurGoldbachProofs，合并文件未公开。委托方此前的转述曾写作「海外 OurGoldbachProofs 团体合并」，该说法已更正。组织创建于 12-12，合并与更名的具体日期、合并文件内容未见公开材料。以上属项目方口径；12-17 平台首页仅列发起团队与联合发起方，未提合并。
:::

## 关键链接合集

- **组织与规范：** [OurGoldbachProofs](https://github.com/OurGoldbachProofs)、[math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard)；组织 API 为 https://api.github.com/orgs/OurGoldbachProofs （仅作数据接口说明，不作条目链接）。
- **平台与项目：** [goldbach.tech](https://www.goldbach.tech/)、[movan.tech/goldbach](https://www.movan.tech/goldbach/)、[知乎 AI Works 210995](https://www.zhihu.com/project/detail/210995)、[平台主仓](https://github.com/CGandGameEngineLearner/goldbach-proofs)、[参与指南](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md)。
- **Our Proof 与其他组织：** [Our Proof](https://our-proof.com/goldbach)、[Our Proof 简介](https://our-proof.com/goldbach/about)、[1+2 论文仓库](https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture)、[ProofMesh](https://proofmesh.goldbach.tech/)、[Goldbach-Proofs](https://github.com/Goldbach-Proofs)、[goldbach-proofs-resources](https://github.com/goldbach-proofs-resources)。
- **论文：** [arXiv:2611.38910](https://arxiv.org/abs/2611.38910)、[arXiv:2612.02559](https://arxiv.org/abs/2612.02559)、[arXiv:2612.04463](https://arxiv.org/abs/2612.04463)、[arXiv:2612.04863](https://arxiv.org/abs/2612.04863)、[arXiv:2606.05224](https://arxiv.org/abs/2606.05224)。
- **归档：** 组织 5 项见上表；项目层面 [24603388](https://doi.org/10.5281/zenodo.24603388)、[24631099](https://doi.org/10.5281/zenodo.24631099)、[24739366](https://doi.org/10.5281/zenodo.24739366)、[24676274](https://doi.org/10.5281/zenodo.24676274)、[25247742](https://doi.org/10.5281/zenodo.25247742)。

## 相关公开来源

- [OurGoldbachProofs · GitHub](https://github.com/OurGoldbachProofs)
- [goldbach.tech 平台首页](https://www.goldbach.tech/)
- [Our Proof 网站](https://our-proof.com/goldbach)
- [arXiv:2611.38910](https://arxiv.org/abs/2611.38910)
- [arXiv:2612.02559](https://arxiv.org/abs/2612.02559)
- [arXiv:2612.04863](https://arxiv.org/abs/2612.04863)
- [Zenodo：OurGoldbachProofs 归档 25156354](https://doi.org/10.5281/zenodo.25156354)
- [Zenodo：平台每日快照 25247742](https://doi.org/10.5281/zenodo.25247742)
