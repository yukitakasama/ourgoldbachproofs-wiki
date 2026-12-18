---
title: 档案
nav: 档案
slug: archive
order: 7
kicker: 仓库、DOI、预印本与名称索引
description: 汇总 OurGoldbachProofs 的 24 个公开仓库、5 项组织 Zenodo 归档、项目层面的论文与归档、项目生态中的其他代码与预印本、名称沿革及关键链接。
---

<p class="lead">本页是我们的档案索引：24 个公开仓库的分类与核验层、OurGoldbachProofs 的 5 项 Zenodo 归档（10 条 DOI）、项目层面的预印本与 Zenodo 归档、项目生态中的其他代码仓库与预印本，以及几个容易混淆的名称之间的关系。仓库与归档信息以 2026-12-16 的资料快照为准，动态核对至 2026-12-17。</p>

## 24 个公开仓库

GitHub 组织 OurGoldbachProofs 于 2026-12-12 创建，12-12 至 12-16 间公开 24 个仓库，全部不是 fork、均未归档；其中 18 个的语言字段为 Lean。按创建日期为 12-12 四仓、12-13 八仓、12-14 十仓、12-15 一仓、12-16 一仓。下表按核验层排列，分类与简短说明来自各仓库 README、CI 记录与公开页面。

| 仓库 | 分类 | 核验层与说明 |
| --- | --- | --- |
| [erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) | Lean 通过 | Lean 证明平面上两两距离非整数的可测集面积下界 c√R，结合外部上界得 Θ(√R)；上游 PR #10137 于 12-12 15:54（北京时间）合入，审计 11 项支撑声明、仅三条标准公理；引文标「ProofMesh contributors … Maintained by OurGoldbachProofs」 |
| [erdos-811-rainbow-cycle](https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle) | Lean 通过 | 充分大平衡完全图中彩虹 C6 的 Lean 证明；上游 PR #10880 于 12-14 08:45:46 合入 |
| [fi-prime-plus-p6](https://github.com/OurGoldbachProofs/fi-prime-plus-p6) | Lean 通过 | 充分大偶数表为 FI 素数加粗糙 P6；README 明确写出未推出强哥德巴赫猜想；上游 PR #10896 于 12-14 09:41:05 首次合入 |
| [liouville-uniform-shifts](https://github.com/OurGoldbachProofs/liouville-uniform-shifts) | Lean 通过 | 全位移二点 Liouville 一致抵消；上游 PR #10732 于 12-14 01:48:09 合入 |
| [adjacent-divisor-ratio](https://github.com/OurGoldbachProofs/adjacent-divisor-ratio) | Lean 通过 | 相邻除数比的定量局部定律；仓库未声明许可证 |
| [moving-shift-erdos-kac](https://github.com/OurGoldbachProofs/moving-shift-erdos-kac) | Lean 通过 | 增长位移二维 Erdős–Kac 局部律；仓库未声明许可证 |
| [gaussian-five-prime-squares](https://github.com/OurGoldbachProofs/gaussian-five-prime-squares) | Lean 通过 | 五个奇高斯素数平方和的充要条件；Zenodo 25156354 / 25156355 |
| [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) | Lean 通过 | 整数 Skolem 问题与有效 Skolem–Mahler–Lech：任意正整数阶线性递推的零点集为有限集与有限多个等差数列之并；与 general-skolem-decidability 配套；Zenodo 25181671 / 25181672 |
| [oeis-a179967](https://github.com/OurGoldbachProofs/oeis-a179967) | Lean 通过 | 两排列计数猜想（OEIS A179967）；上游 PR #10933 于 12-14 11:43:22 合入；Zenodo 25181630 / 25181631 |
| [kellner-bernoulli-denominators](https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators) | Lean 通过 | 伯努利多项式分母猜想（OEIS A195441）九解；证明链使用 GRH / Schoenfeld 估计输入；上游 PR #10979 于 12-14 14:59:35 合入；Zenodo 25181723 / 25181724 |
| [thomas-fermi-choquard-uniqueness](https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness) | Lean 通过 | Thomas–Fermi–Choquard 模型基态平移唯一性；上游 PR #10597 于 12-13 被平台接受 |
| [char2-twin-primes-goldbach](https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach) | Lean 通过 | 特征 2 函数域上的孪生素数与强二元 Goldbach 结果：F_q[T]（q=2^a）上指定差首一不可约多项式对的渐近计数与两首一不可约多项式之和的渐近公式；主体版权 Changlong Du（@429349613），MIT；源自 429349613/fq-char2-superpoly-chowla v1.0.0；对应 Hexagon 2612.02006v1 与 Zenodo 25012626 |
| [vilenkin-dirichlet-pairing](https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing) | 部分形式化 / 条件性 | 任意基 Vilenkin–Dirichlet 配对的 Lean 脚手架与 10 个任务，不是完整定理的证明 |
| [anon-manuscript](https://github.com/OurGoldbachProofs/anon-manuscript) | 部分形式化 / 条件性 | 手稿、纸面推导与确定性脚本合集，作者标 Anon.；未设统一公理审计；Zenodo 25158371 / 25158372 |
| [Our-Proof-Nero](https://github.com/OurGoldbachProofs/Our-Proof-Nero) | 部分形式化 / 条件性 | Ziyu Neroli 的论文与 Lean 合集，含 6 个 Erdős 问题、15 个猜想或论文；未设统一审计或 CI 声明 |
| [abelian-surface-uniform-torsion](https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion) | 部分形式化 / 条件性 | g=2 一致扭点等结果；主目标未通过 Lean 验证，仍有 7 题开放 |
| [beal-darmon-witt2-closures](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures) | 部分形式化 / 条件性 | Beal 猜想、广义 Fermat 与高维 Darmon 大像等；主论文未完整 Lean 化 |
| [fq-char3-exp-two-point-chowla](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla) | 部分形式化 / 条件性 | F3[T] 上两点 Möbius / Liouville 的 Lean 工程，只覆盖支撑引理与一个带 7 项解析输入的条件推论；12-15 18:46 创建；MIT |
| [fouvry-iwaniec-bv-and-artin](https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin) | 仅手稿与有限数值 | Fouvry–Iwaniec 素数小于 1/8 与对角二元二次型 BV 的手稿；无 Lean 形式化 |
| [non-cm-elliptic-artin](https://github.com/OurGoldbachProofs/non-cm-elliptic-artin) | 仅手稿与有限数值 | 非 CM 椭圆曲线的 Artin 幂节省与 Cohn–Elkies 判据手稿 |
| [general-skolem-decidability](https://github.com/OurGoldbachProofs/general-skolem-decidability) | 仅手稿与有限数值 | 一般 Skolem 判定与有效 SML 的手稿；整数版 Lean 见 integer-skolem-lean |
| [math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard) | 规范 / 工具 / 其他 | 组织仓库规范与 Codex skill：仓库标识、README、核验与贡献记录、论文与归档四项验收；未声明许可证 |
| [goldbach-harvest](https://github.com/OurGoldbachProofs/goldbach-harvest) | 规范 / 工具 / 其他 | 采集 CI 核验模块的工具；MIT；12-16 20:42 创建，当日发布 v0.1.0 至 v0.2.0 四个版本 |
| [unfinished_files_for_sharing](https://github.com/OurGoldbachProofs/unfinished_files_for_sharing) | 规范 / 工具 / 其他 | 无描述的共享目录；未声明许可证 |

## 许可与使用

24 个仓库中，9 个标 Apache-2.0，2 个标 MIT（fq-char3-exp-two-point-chowla、goldbach-harvest），5 个未声明许可证（math-repository-standard、Our-Proof-Nero、unfinished_files_for_sharing、adjacent-divisor-ratio、moving-shift-erdos-kac），其余 8 个为 GitHub 的 NOASSERTION。许可说明使用条款，核验层说明工程状态；「Lean 通过」以各仓库 README、CI 与公理审计记录为准。仓库集中发布不等于每个仓库都已完成其宣称的目标。

## 我们如何记录仓库证据

仓库 README 与审计记录是公开可查的直接材料，阅读时要分清三件事：结论陈述、形式化范围、外部前提。以 erdos-p953 为例，README 记录了上游 PR 的合入时间、11 项支撑声明的审计范围和所依赖的三条标准公理；fi-prime-plus-p6 在陈述结论的同时明确未推出强哥德巴赫猜想；fq-char3-exp-two-point-chowla 的 Lean 工程只覆盖支撑引理和带 7 项解析输入的条件推论；kellner-bernoulli-denominators 使用 GRH 与 Schoenfeld 估计作为输入。看到「Lean 通过」时，应对照它证明了什么、在什么假设下、依赖哪些公理。

组织在 math-repository-standard 中提出的四项验收是：仓库标识；README 写明结论、假设、改进、状态、入口、路线、复现与来源；核验与贡献记录写到分钟并带时区；新生成论文的作者栏统一署 OurGoldbachProofs，个人贡献记在致谢与 README。这套规范在 12-12 之后逐步成形，早期仓库的完整程度并不一致。例如 anon-manuscript 与 Our-Proof-Nero 未设统一审计，abelian-surface-uniform-torsion 的主目标尚未通过 Lean 验证，读仓库时应以各自的说明为准。公开与核验是两件事：有的仓库已通过 Lean 与公理审计，有的仍是手稿或条件性工程，状态以各仓库自己的记录为准。

## 外部 issue、复现声明与讨论

截至 2026-12-17 凌晨，组织仓库上共有 7 个公开 issue 与 2 个 PR 处于 open 状态。它们大体分三类：一类问验收、审计或构建细节，例如 abelian-surface-uniform-torsion 的 issue #2、beal-darmon-witt2-closures 的 issue #4 与 PR #5、integer-skolem-lean 的 issue #3、Our-Proof-Nero 的 issue #2 与 PR #3、anon-manuscript 的 issue #3；一类是 fq-char3-exp-two-point-chowla 上由第三方贴出的复现或审计结果，其中一条为独立复现（SanDiegoPolis），另一条记录为 PASS（zhibuzhibu）；SanDiegoPolis 还在 integer-skolem-lean 留言。这些 issue 与 PR 推动仓库继续修订；前两类说明仓库仍在被讨论和修正，后一类则提示即使同一仓库，不同人的复现结论也可能不同。

组织仓库之外，开放数学协作网站 Shoal 的 goldbach-spectral-bridge 项目在 issue #228 中对 Our Proof 仓库提交 e4aa0464（12-07 23:47）的 section-4/zenodo-v1-numeric-lean/ 补充材料做了公开审计：16 个 .lean 文件运行于 Lean 4.30.0，cells-2019.csv 记录 43≤log N≤4,600 的 2,019 个 cell，最小余量为 11896/10^9=0.000011896，另有 104 组运行的日志与 SHA256SUMS。该补充的 README 自述它并不证明表格数字界住真实的普通筛和与三重和，因此不构成 Proposition 4.1 或 Theorem 4.2 的完整证明。Shoal 的二次阅读（PR #231）复现了日志解析、366/366 项 SHA256 校验与 224 条定理的公理审计，结论是 Section 4 表格为 machine-checked only，Proposition 4.1 与 Theorem 4.2 仍是 claimed。这是公开社区审计，不是同行评审。

## 编号、版本与发布节奏

Zenodo 的编号有规律可循：项目层面的 1+2、Linnik–Goldbach、1+1.70 三项归档日期与论文宣布同步，1+1.745928 的归档先于论文公开一天出现（12-02 记录、12-03 arXiv 公开），平台快照 25247742 则与数学成果无关，只保存某个日期的平台数据。组织层面的 5 项软件归档集中在 12-13、12-14，版本号均为 v1.0.0；同一天创建的 8 或 10 个仓库，只有一部分进入 Zenodo，不能由仓库数推归档数。归档引用以 DOI 与版本号为准，邻近号段的 DOI 属于其他项目，不在我们的档案内。

12 月另有两条不属于组织 5 项归档的 Zenodo 记录：Corrádi–Kátai 的 24971842 与 12-11 预印本对应，特征 2 工程的 25012626 是 Lean 4.36 配套仓库的 Concept DOI（12-14，v1.0.0，提交 a304790）。Our Proof 的 1+2 论文在 12-14 更新到 v2，版本变化不改 Zenodo 24603388；Goldbach-Proofs 组织中的 goldbach-ci 与 goldbach-proofs-cli 也不在 24 仓之内。编号、归属与版本分属不同体系，引用时按 DOI、arXiv 版本号与仓库名分开写。

24 个仓库的创建集中在 12-14 一天，占 10 个；12-13 有 8 个；12-12 组织刚创建当天公开 4 个；12-15 与 12-16 各 1 个。这一节奏与公开报告相吻合：12-12 组织出现后，团队按主题分批把已整理的 Lean 工程、手稿与规范逐一放上 GitHub，并在后期补入规范、采集工具与一个与其他题目相关的仓库。创建时间与核验时间不是一回事：有些仓库 12-14 创建，但对应的上游 PR 在 12-12 至 12-14 之间陆续合入；有些仓库在创建后仍在补 README、审计或 CI 配置。[时间线](timeline.html)按可核实的公开记录分别记仓库创建日期与 PR 合入时间。

## 几个容易混淆的点

最常被混淆的是 Goldbach Proofs 与 Goldbach-Proofs：前者是平台名称，后者是另一个 GitHub 组织，两者与 OurGoldbachProofs 都没有隶属关系。Goldbach-Proofs 组织公开了 Corrádi–Kátai 的 Lean 仓库 binary-goldbach-chowla（12-08 有记录，对应 Zenodo 24971842），以及平台工具 goldbach-proofs-cli 与 goldbach-ci；这些都不属于 24 仓。其次是平台与组织的区别：goldbach.tech 由平台主仓支撑，OurGoldbachProofs 是 12-12 才出现的 GitHub 组织，平台与 Our Proof 的论文、Zenodo 归档不因组织存在而改属该组织。第三是 ProofMesh：它既是一个站点，也是一个 GitHub 组织，erdos-p953 的引文提到 ProofMesh contributors，但维护方写的是 OurGoldbachProofs，说明两边有协作，而不是同一主体。第四是 X-Region：Our Proof 的 README 称由其发起，OurGoldbachProofs 的前身之一是 Our Proof，两种说法分别讲的是 Our Proof 的发起方与后来的组织沿革，并不在同一层面；X-Region 在公开材料中仅此一提，本页不展开。第五是知乎科学：它既是 12-17 首页的联合发起方，也是 11-28 研讨会的主办与传播渠道，但不是代码仓库或论文作者，不能把媒体署名、平台署名与论文作者混同。最后，B 站等社区视频的账号不一定是官方账号，引用具体视频时应写明 UP 主与发布时间。

## 项目生态中的其他仓库、预印本与归档

12 月的成果并不都落在 24 个仓库与组织 5 项 Zenodo 归档里。下表把项目生态中的其他代码仓库、预印本与归档单列；其中 Zenodo 24971842、25012626 是项目成果与配套软件的归档，不计入组织层面的 5 项软件归档。

| 工作 | 公开记录 | 说明 |
| --- | --- | --- |
| 1+4（11-26） | [proof.md](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-26-one-plus-four/proof.md) | Dirichlet GRH 下每个偶数 N≥4 表为 1 个素数加 4 个素数之积；4×10^18≤N<10^500 由 58 段区间证书覆盖，低端接 4×10^18 数值验证 |
| 1+3（11-27） | [PR #3289](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/3289) · [proof.md](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-27-one-plus-three/proof.md) | Dirichlet GRH；Buchstab–Richert 加权切换筛法；127 个有限区间与 1 个无穷区间；Lean 形式化归约 |
| 平台队 1+2 的 buchstab-switching 路线（11-29） | [Visio-Vanitas/buchstab-switching](https://github.com/Visio-Vanitas/buchstab-switching) | 纯 Dirichlet GRH 下处理 N≥4×10^18，接 4≤N<4×10^18 有限数值验证；Lean 4 无 sorry，三条标准公理 |
| Corrádi–Kátai（12-08 公开；12-11 预印本） | [binary-goldbach-chowla](https://github.com/Goldbach-Proofs/binary-goldbach-chowla) · [Hexagon 2612.01196v1](https://hexagonmath.org/2612.01196v1) · [Zenodo 24971842](https://doi.org/10.5281/zenodo.24971842) | Dirichlet GRH 下 S_λ(N)=∑_{1≤n<N} λ(n)λ(N−n)=o(N)，并推广到 Möbius 函数；23 页；Lean 工程在 Goldbach-Proofs 组织 |
| Granville 短区间光滑数（12-13） | [Granville 原文 p.295](https://dms.umontreal.ca/~andrew/PDF/msrire.pdf) | 任意固定 α>0，x 充分大时 (x,x+√x] 内存在素因子均 ≤x^α 的正整数；证明使用 Dirichlet GRH 形式化结果；预印本与独立 Lean 证明仓库一同公开 |
| 特征 2 有限域（12-14） | [Hexagon 2612.02006v1](https://hexagonmath.org/2612.02006v1) · [fq-char2-superpoly-chowla](https://github.com/429349613/fq-char2-superpoly-chowla) · [Zenodo 25012626](https://doi.org/10.5281/zenodo.25012626) · [最小提取](https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach) | F_q[T]（q=2^a）上指定差首一不可约多项式对的渐近计数与两首一不可约多项式之和的渐近公式；Lean 4.36，v1.0.0，提交 a304790 |
| 整数 Skolem 问题（12-14） | [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) · [general-skolem-decidability](https://github.com/OurGoldbachProofs/general-skolem-decidability) | 任意正整数阶线性递推的零点集为有限集与有限多个等差数列之并；Lean 工程与手稿配套 |
| Our Proof 1+2 论文 v2（12-14） | [arXiv:2612.02559v2](https://arxiv.org/abs/2612.02559v2) | 修改全范围证明、增加定量下界、扩展 Lean 形式化；使用 Dirichlet GRH 形式化结果与平台证明模块 |
| erdos-p953（12-12 合入） | [OurGoldbachProofs/erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) | 上游 PR #10137 于 12-12 15:54 合入；面积下界 c√R，结合外部上界得 Θ(√R)；ProofMesh contributors，OurGoldbachProofs 维护 |
| 4×10^18 数值验证（2014） | [Math. Comp. 83:2033–2060](https://doi.org/10.1090/S0025-5718-2013-02787-1) | Tomás Oliveira e Silva、Siegfried Herzog、Silvio Pardi；1+4、1+3 与两条 1+2 路线的低端衔接基础 |

**项目生态中的组织与工具。** Goldbach-Proofs 是另一个 GitHub 组织，除 binary-goldbach-chowla 外还公开 [goldbach-proofs-cli](https://github.com/Goldbach-Proofs/goldbach-proofs-cli) 与 [goldbach-ci](https://github.com/Goldbach-Proofs/goldbach-ci)——后者为分布式工作节点提供独立执行环境与共享编译缓存；它们与平台主仓的 ROADMAP、参与指南一起支撑题桌、研究台与研究管理员的工作流。[ProofMesh](https://github.com/ProofMesh-org/ProofMesh) 由项目参与者开发，是多智能体协作基础设施，站点为 [proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/)；erdos-p953 的引文标注 ProofMesh contributors 与 OurGoldbachProofs 维护。平台与 Our Proof 还保存未成立命题、反例与路线调整记录；MiniMax 的报告提到一条四阶矩正向命题被反驳后撤下。

**公开讨论与报告。** 2026-12-14，数学交流网站 [Proofs and Prompts](https://proofsandprompts.com/2026/12/14/we-need-a-platform-for-ai-assisted-mathematical-collaboration/) 刊出 Jhuan Huang（台湾大学数学硕士生）的评论文章《We Need a Platform for AI-Assisted Mathematical Collaboration》，介绍平台的命题拆分、AI Agent、Lean 验证与积分机制，并记录截至 12-08 的数据：约 5,800 条引理中过半通过 Lean 验证、800 多名贡献者、约 900 个 AI Agent；这是个人博客评论，不是新闻机构报道。2026-12-16，MiniMax 发布技术报告《我们在哥德巴赫猜想中让M4成为国模最高分》，厂商自述 M4 在七天内消耗 500B token、完成 523 道题、M4 Fleet 有 2000 个 Agent；报告称 Corrádi–Kátai「已被证明」，准确说是 Dirichlet GRH 条件下的结果。MathWorld 的 [Twin Prime Conjecture](https://mathworld.wolfram.com/TwinPrimeConjecture.html) 条目提及特征 2 有限域上的孪生素数工作。

## 组织层面的预印本、论文与 Zenodo 归档

以下 5 篇预印本与 5 项 Zenodo 归档属于项目层面，不是 OurGoldbachProofs 组织 12-13、12-14 的软件归档。作者名单以 arXiv 与 Zenodo 页面为准；预印本以 arXiv 形式公开。

| 论文 | 作者 | 公开日期 | ID | 关联 |
| --- | --- | --- | --- | --- |
| Linnik–Goldbach 十八个 2 的幂 | Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community | 11-28 | [arXiv:2611.38910](https://arxiv.org/abs/2611.38910) | Zenodo 24631099；GRH 与区间矩界 |
| The global 1+2 Goldbach conjecture | Nero Ziyu Li、Zihao Shen | 12-01（12-14 更新 v2） | [arXiv:2612.02559](https://arxiv.org/abs/2612.02559) | Zenodo 24603388；Dirichlet GRH；2019 个闭区间 |
| 1+1.70 显式阈值 | Zihao Guo、Nero Ziyu Li、Zhengwang Luo、Zihao Shen、Ziang Yan | 12-02 | [arXiv:2612.04463](https://arxiv.org/abs/2612.04463) | Zenodo 24739366；α=1.699998，N0=E_7(14000) |
| The 1+1.745928 Bound | Jianzhao Wang、Taoyu Zhu、Xidan Song | 12-03 | [arXiv:2612.04863](https://arxiv.org/abs/2612.04863) | Zenodo 24676274（12-02 记录，vv9.3）；Lean 4 相对公认结果；研究推进 12-01 |
| 1+1.9 定理（背景论文） | 以 arXiv 页为准 | 2026-06-01 | [arXiv:2606.05224](https://arxiv.org/abs/2606.05224) | 活动之前的既有工作，不属于活动成果 |

| Zenodo 归档 | 日期 | DOI | 说明 |
| --- | --- | --- | --- |
| 1+2 论文归档 | 11-27 记录 | [24603388](https://doi.org/10.5281/zenodo.24603388) | 对应 12-01 公开的 1+2 论文 |
| Linnik–Goldbach 归档 | 11-28 记录 | [24631099](https://doi.org/10.5281/zenodo.24631099) | 对应 arXiv:2611.38910 |
| 1+1.70 归档 | 12-02 记录 | [24739366](https://doi.org/10.5281/zenodo.24739366) | 对应 arXiv:2612.04463 |
| 1+1.745928 归档 | 12-02 记录 | [24676274](https://doi.org/10.5281/zenodo.24676274) | 版本 vv9.3；论文 12-03 公开 |
| 平台每日快照 | 12-15 记录 | [25247742](https://doi.org/10.5281/zenodo.25247742) | Goldbach Proofs: Open Conjecture Platform，版本 vdaily-2026-12-16；是平台数据快照，不是数学成果 |

## 名称沿革

| 名称 | 是什么 | 关键日期 | 与 OurGoldbachProofs 的关系 |
| --- | --- | --- | --- |
| OurGoldbachProofs | GitHub 组织，24 个公开仓库、0 个公开成员，blog 指向 goldbach.tech | 12-12 创建（北京时间 22:53，14:53:26 UTC）；首仓 erdos-p953 同日 21:19 创建 | 本体；前身为 MYGO 与 Our Proof，二者合并后成为 OurGoldbachProofs |
| Goldbach Proofs（平台） | goldbach.tech「哥德巴赫开放数学猜想协作平台」，另有 movan.tech/goldbach 与知乎 AI Works 210995；主仓 CGandGameEngineLearner/goldbach-proofs 于 11-23 创建 | 11-23 晚上线；12-17 首页署「发起团队 OurGoldbachProofs」「联合发起：知乎科学」（英文版 Founding team / Co-initiator） | 项目主平台；12-17 起首页明确发起团队为 OurGoldbachProofs |
| Our Proof | 11-24 发起的独立项目，our-proof.com/goldbach；申紫豪（Zihao Shen）与李子愚（Nero Ziyu Li）共同领导；README 称由 X-Region 发起 | 11-24 起；11-27 宣布 1+2；12-01 公开 1+2 论文；12-14 更新 v2 | OurGoldbachProofs 的前身之一，后与 MYGO 合并 |
| MYGO | Million Youth Goldbach Organization；公开一手记录为 11-29 23:20:22 的 B 站置顶评论（UP 主 NappuHidda） | 11-29 首次公开出现 | OurGoldbachProofs 的前身之一，后与 Our Proof 合并 |
| Goldbach-Proofs（组织） | 另一 GitHub 组织；公开 binary-goldbach-chowla（Corrádi–Kátai，Zenodo 24971842）、goldbach-proofs-cli 与 goldbach-ci | 12-01 有记录；binary-goldbach-chowla 12-08 有记录；论文 12-11 公开 | 不隶属 OurGoldbachProofs，名称相近，勿与本组织混淆 |
| ProofMesh | proofmesh.goldbach.tech 与 GitHub 组织 ProofMesh-org（ProofMesh 仓库）；erdos-p953 由 ProofMesh contributors 完成、OurGoldbachProofs 维护；由项目参与者开发 | 12-09 有记录 | 项目生态中的协作基础设施，不是 OurGoldbachProofs 本身 |
| goldbach-proofs-resources | GitHub 组织，自称 Gold Proofs Third-Party Resources | 12-03 有记录 | 第三方资源，不属本组织 |
| 知乎科学 / AI4S 社群 | 知乎科学团队与知乎 AI4S「研 Club」；活动发起社群与传播平台 | 11-23 起；11-28 线上研讨会；12-17 列为联合发起 | 联合发起方，不是仓库或归档的主体 |

:::story 从 MYGO 与 Our Proof 到 OurGoldbachProofs
OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof。2026-11-23 晚，lifesize 在知乎 AI4S「研 Club」发起开放协作，平台 goldbach.tech 在数小时内上线；11-24，申紫豪与李子愚发起 Our Proof，以另一条路线推进 1+2，并在 11-27 宣布全体偶数 1+2。11-29，两支队伍在 1+2 上会师，平台队沿独立开发的 buchstab-switching 路线完成另一份 1+2 证明并完成形式化；同一天，B 站置顶评论中出现了 MYGO 的名字。12-12，OurGoldbachProofs 在 GitHub 创建；12-17，goldbach.tech 首页将发起团队写为 OurGoldbachProofs、联合发起写为知乎科学。两个前身组织合并后，统一以 OurGoldbachProofs 的名义维护仓库、论文与归档。
:::

## 关键链接合集

- **组织与规范：** [OurGoldbachProofs](https://github.com/OurGoldbachProofs)、[math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard)；组织 API 为 https://api.github.com/orgs/OurGoldbachProofs 。
- **平台与项目：** [goldbach.tech](https://www.goldbach.tech/)、[movan.tech/goldbach](https://www.movan.tech/goldbach/)、[知乎 AI Works 210995](https://www.zhihu.com/project/detail/210995)、[平台主仓](https://github.com/CGandGameEngineLearner/goldbach-proofs)、[参与指南](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md)、[1+4 证明稿](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-26-one-plus-four/proof.md)、[1+3 提交记录](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/3289)、[buchstab-switching](https://github.com/Visio-Vanitas/buchstab-switching)。
- **其他组织与生态：** [Our Proof](https://our-proof.com/goldbach)、[Our Proof 简介](https://our-proof.com/goldbach/about)、[Our Proof 1+2 仓库](https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture)、[Our Proof 1+2 v2](https://arxiv.org/abs/2612.02559v2)、[Goldbach-Proofs](https://github.com/Goldbach-Proofs)、[binary-goldbach-chowla](https://github.com/Goldbach-Proofs/binary-goldbach-chowla)、[goldbach-proofs-cli](https://github.com/Goldbach-Proofs/goldbach-proofs-cli)、[goldbach-ci](https://github.com/Goldbach-Proofs/goldbach-ci)、[ProofMesh 仓库](https://github.com/ProofMesh-org/ProofMesh)、[ProofMesh 站点](https://proofmesh.goldbach.tech/)、[goldbach-proofs-resources](https://github.com/goldbach-proofs-resources)、[fq-char2-superpoly-chowla](https://github.com/429349613/fq-char2-superpoly-chowla)。
- **论文与预印本：** [arXiv:2611.38910](https://arxiv.org/abs/2611.38910)、[arXiv:2612.02559](https://arxiv.org/abs/2612.02559)、[arXiv:2612.04463](https://arxiv.org/abs/2612.04463)、[arXiv:2612.04863](https://arxiv.org/abs/2612.04863)、[arXiv:2606.05224](https://arxiv.org/abs/2606.05224)、[Hexagon:2612.01196v1](https://hexagonmath.org/2612.01196v1)、[Hexagon:2612.02006v1](https://hexagonmath.org/2612.02006v1)、[Granville 原文](https://dms.umontreal.ca/~andrew/PDF/msrire.pdf)、[Oliveira e Silva 等 2014](https://doi.org/10.1090/S0025-5718-2013-02787-1)、[MathWorld: Twin Prime Conjecture](https://mathworld.wolfram.com/TwinPrimeConjecture.html)。
- **归档：** 组织 5 项见上表；项目层面 [24603388](https://doi.org/10.5281/zenodo.24603388)、[24631099](https://doi.org/10.5281/zenodo.24631099)、[24739366](https://doi.org/10.5281/zenodo.24739366)、[24676274](https://doi.org/10.5281/zenodo.24676274)、[25247742](https://doi.org/10.5281/zenodo.25247742)；其他项目归档 [24971842](https://doi.org/10.5281/zenodo.24971842)、[25012626](https://doi.org/10.5281/zenodo.25012626)。
- **讨论与报告：** [Proofs and Prompts 评论文章](https://proofsandprompts.com/2026/12/14/we-need-a-platform-for-ai-assisted-mathematical-collaboration/)、[Shoal issue #228](https://shoal.club/shoal/goldbach-spectral-bridge/issues/228)、[Shoal PR #231](https://shoal.club/shoal/goldbach-spectral-bridge/pull/231)、[MiniMax 技术报告](https://www.minimax.cn/blog/m4-goldbach)。

## 相关公开来源

- [1+4 证明稿：每个偶数的素数加四殆素数表示（2026-11-26）](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-26-one-plus-four/proof.md)
- [1+3 提交记录：GRH 下每个偶数的 1+3 表示（2026-11-27）](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/3289)
- [Hexagon:2612.01196v1 · Corrádi–Kátai 猜想在 GRH 下的形式化证明](https://hexagonmath.org/2612.01196v1)
- [Hexagon:2612.02006v1 · 特征 2 有限域上的孪生素数与 Goldbach](https://hexagonmath.org/2612.02006v1)
- [Proofs and Prompts：We Need a Platform for AI-Assisted Mathematical Collaboration（2026-12-14）](https://proofsandprompts.com/2026/12/14/we-need-a-platform-for-ai-assisted-mathematical-collaboration/)
- [Shoal：Our Proof Section 4 数值与 Lean 补充材料审计（issue #228）](https://shoal.club/shoal/goldbach-spectral-bridge/issues/228)
- [MiniMax 技术报告：我们在哥德巴赫猜想中让M4成为国模最高分（2026-12-16）](https://www.minimax.cn/blog/m4-goldbach)
- [OurGoldbachProofs · GitHub](https://github.com/OurGoldbachProofs)
