---
title: 成果与验证
nav: 成果
slug: results
order: 3
kicker: 从 1+4、1+3、1+2 到 1+1.x · 条件、范围与突破
description: 2026 年 11 月以来我们公开的阶段性数论成果：GRH 条件下的全体偶数 1+4、1+3 与 1+2，Linnik–Goldbach 十八个 2 的幂，1+1.70、1+1.745928，以及 Corrádi–Kátai、Granville、特征 2 有限域、整数 Skolem 与埃尔德什问题等方向的形式化进展。
---

<p class="lead">从 2026 年 11 月下旬开始，我们在这一个多月里陆续公开了 GRH 条件下的全体偶数 1+4 与 1+3、全体偶数 1+2 的两条路线、Linnik–Goldbach 十八个 2 的幂、1+1.70 与 1+1.745928，以及 Corrádi–Kátai、Granville 短区间光滑数、特征 2 有限域、整数 Skolem 与埃尔德什问题等方向的形式化成果。12 月，这些工作背后的 Lean 工程、手稿与工具陆续整理进 OurGoldbachProofs 的 24 个公开仓库。本页逐项整理这些成果的范围、条件、日期、团队与公开 ID，并写明每一篇预印本赖以成立的前提与边界。</p>

## 成果总表

| 成果 | 范围与条件 | 公开日期 | 团队 / 作者 | 公开 ID |
| --- | --- | --- | --- | --- |
| 全体偶数 1+4（Dirichlet GRH） | Dirichlet GRH 下每个偶数 N≥4 表为 1 个素数加 4 个素数之积；4≤N≤4×10^18 用数值验证，4×10^18≤N<10^500 用 58 段区间证书，更大范围由解析界覆盖 | 11-26 | 千早爱音（Visio-Vanitas） | [1+4 证明稿](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-26-one-plus-four/proof.md) |
| 全体偶数 1+3（Dirichlet GRH） | Dirichlet GRH 下每个偶数 N≥4 表为 1 个素数加至多 3 个素数的乘积；Buchstab–Richert 加权切换筛法，127 个有限区间加 1 个无穷区间，低端接 4×10^18 数值验证；含数学推导、精确区间算术证书与 Lean 形式化归约 | 11-27 | 平台队：罗同学（千早爱音，Visio-Vanitas）、宋熙聃 | [1+3 提交记录](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/3289) |
| 全体偶数 1+2（Our Proof） | 陈氏筛法加 2019 个闭区间（43≤log N≤4,600）加显式线性筛；11-26 研究更新在 Dirichlet GRH 下以 2,020 个闭区间覆盖 42.83≤log N≤4,600，低端接 4×10^18 验证；12-14 更新 v2，修改全范围证明、增加定量下界并扩展 Lean 形式化；表示 N=p+q 或 N=p+qr（q<r） | 11-27 宣布；12-01 预印本；12-14 v2 | Nero Ziyu Li、Zihao Shen | [arXiv:2612.02559](https://arxiv.org/abs/2612.02559)；Zenodo 24603388 |
| 全体偶数 1+2（平台队 buchstab-switching 路线） | 纯 Dirichlet GRH 下处理所有 N≥4×10^18 的偶数，再与 4≤N<4×10^18 的有限数值验证衔接（N<200 在 Lean 内核证毕），覆盖全体偶数；Lean 4 证明无 sorry，公理仅 propext、Classical.choice、Quot.sound | 11-29 | 平台队 | [buchstab-switching](https://github.com/Visio-Vanitas/buchstab-switching)；项目记录 |
| Corrádi–Kátai 与 Möbius 推广（Dirichlet GRH） | GRH 下 S_λ(N)=∑_{1≤n<N} λ(n)λ(N−n)=o(N)，并推广到 Möbius 函数；Lean 4 形式化 | 12-08 公开；12-11 预印本 | Yongkang Li、Yuchang Liu、Zhengwang Luo、Xidan Song | [Hexagon 2612.01196v1](https://hexagonmath.org/2612.01196v1)；Zenodo 24971842 |
| Granville 短区间光滑数（Dirichlet GRH） | 任意固定 α>0，x 充分大时 (x,x+√x] 内存在素因子均 ≤x^α 的正整数；证明使用已收录的 Dirichlet GRH 形式化结果，并研究更短区间与数量下界 | 12-13 | Xuan Tang、Hanxiao Zhang | 公开仓库与[预印本](https://dms.umontreal.ca/~andrew/PDF/msrire.pdf) |
| 特征 2 函数域：孪生素数与 Goldbach | F_q[T]（q=2^a）上具有指定差的首一不可约多项式对渐近计数，以及两首一不可约多项式之和的渐近公式与存在性；Lean 4.36 配套形式化 | 12-14 | Changlong Du | [Hexagon 2612.02006v1](https://hexagonmath.org/2612.02006v1)；Zenodo 25012626 |
| 整数 Skolem 问题与有效 Skolem–Mahler–Lech | 任意正整数阶线性递推的零点集为有限集与有限多个等差数列之并；Lean 形式化 | 12-14 | OurGoldbachProofs | [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) |
| 埃尔德什问题 953 | 平面上两两距离均非整数的集合面积下界 c√R，结合外部上界得 Θ(√R) | 12-12 PR 合入 | ProofMesh contributors；OurGoldbachProofs 维护 | [erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) |
| Linnik–Goldbach 十八个 2 的幂 | 偶数表为至多或精确 18 个 2 的幂与素数之和；在 GRH 与所提高区间矩界下；B=4×10^18、E=61、r=18、H_18=1208925207928610747318272 | 11-28 | Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community | arXiv:2611.38910；Zenodo 24631099 |
| 1+1.70 | 充分大偶数；Li–Liu 表述下 α=1.699998、N0=E_7(14000)，E_1(x)=10^x、E_{k+1}(x)=10^{E_k(x)}；另对每个偶数 N≥4 给出 1+1.9996 界 | 12-02 | Zihao Guo、Nero Ziyu Li、Zhengwang Luo、Zihao Shen、Ziang Yan | arXiv:2612.04463；Zenodo 24739366 |
| 1+1.745928 | 充分大偶数；对陈氏筛法权重作二次修正，给出表示数下界（至少 (1/400000)H_N 个素数加数）；Lean 4 中相对公认数学结果形式化验证 | 12-03（研究推进 12-01） | Jianzhao Wang、Taoyu Zhu、Xidan Song | arXiv:2612.04863；Zenodo 24676274（vv9.3，12-02 记录） |
| 陈氏定理孪生素数版本 | 由 1+2 结果延伸的全范围证明 | 12-01 | 罗同学（千早爱音） | 项目记录 |
| 1+1.74602 | 12-01 社区报告把分数指数陈氏定理推进至此数值 | 12-01 | 社区报告 | 项目记录 |
| 1+1.69 | 朱韬宇在罗同学工作基础上推进的数值 | 2026-12 | 朱韬宇 | 项目记录 |
| GRH 形式化证明合入社区引用库 | 11-30 下午合入，为依赖 GRH 的结论提供形式化基础 | 11-30 | Ember Edison | 社区引用库 |
| 4×10^18 数值验证（2014 基础工作） | 4≤N≤4×10^18 的二元 Goldbach 数值验证；多项全范围结果的低端衔接基础 | 2014 | Tomás Oliveira e Silva、Siegfried Herzog、Silvio Pardi | [Math. Comp. 83:2033–2060](https://doi.org/10.1090/S0025-5718-2013-02787-1) |
| 1+1.9（背景） | 活动之前的既有工作，不属于本次活动成果 | 2026-06-01 | 以论文页为准 | arXiv:2606.05224 |

## 从 1+4 到 1+3：GRH 下的全范围殆素数

2026-11-26，千早爱音（GitHub Visio-Vanitas）公开全体偶数 1+4 的条件证明稿：在 Dirichlet GRH 下，每个偶数 N≥4 都可以表为 1 个素数加 4 个素数之积。证明分三段落地：4≤N≤4×10^18 的偶数由已发表的数值验证覆盖；4×10^18≤N<10^500 的区间由 58 段区间证书逐一接管；更大的偶数由解析界处理。这是我们在本次协作中拿到的第一个全范围「素数加固定个数素因子」结果，其条件与各段边界在证明稿中逐项列出。

次日，罗同学（四川大学本科生，化名千早爱音，GitHub Visio-Vanitas）与宋熙聃把 4 个素因子压到 3 个，提交全体偶数 1+3 的条件证明。这次换用 Buchstab–Richert 加权切换筛法，把所有偶数拆成 127 个有限区间加 1 个无穷区间：有限区间由精确区间算术证书覆盖，低端接 4×10^18 的既有数值验证，无穷区间由解析估计处理；提交材料包括数学推导、区间证书与 Lean 形式化归约。

同一天，Our Proof 的 11-26 研究更新也从另一条筛法路线触及 1+3：在 Dirichlet GRH 前提下，以光滑加权筛、覆盖 42.83≤log N≤12,000 的 166 个闭区间证书与显式解析界覆盖其余半直线，低端接 4×10^18 的既有验证。两支队伍沿着不同筛法路线推进同一目标，随后在 1+2 上会师。从 1+4 到 1+3，再到同日的 1+2，素数一侧不变，另一侧的素因子个数从 4 降到 3、再到 2——每一步都带着明确的条件与区间。

## 1+2：两条路线与 2019 / 2020 个闭区间

**Our Proof 路线。** 11-27 下午，Our Proof 宣布全体偶数 1+2：沿陈氏筛法，用 2019 个闭区间（43≤log N≤4,600）与显式线性筛衔接，覆盖所有偶数；同日 Zenodo 记录 24603388 出现。论文《The global 1+2 Goldbach conjecture》（arXiv:2612.02559）于 12-01 公开，作者为 Nero Ziyu Li、Zihao Shen；12-14 更新为 v2，修改全范围证明、增加定量下界，并扩展 Lean 形式化。论文把偶数表为 N=p+q 或 N=p+qr（q<r）两种形式之一。

Our Proof 11-26 的研究更新给出了更细的构造：在 Dirichlet GRH 假设下，按本原特征合并带符号筛系数，在陈氏转换筛中用互补光滑权压低余项，用覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书、再用显式线性筛覆盖 log N≥4,600，低端接已发表的 4×10^18 二元 Goldbach 验证。11-27 的宣布与 12-01 的论文采用 2019 个闭区间的表述，11-26 研究更新记录的是 2,020 个，区间上界同为 4,600；两处相差一个区间，引用时可以对照原文。这一路线在 README 中明确以 Dirichlet GRH 为前提，属于条件性结果。

**平台队路线。** 11-29，平台队沿独立开发的 buchstab-switching 筛法路线完成另一份全体偶数 1+2 的证明，两支队伍在当天中午「会师」。这份证明在纯 Dirichlet GRH 下直接覆盖所有 N≥4×10^18 的偶数，再把 4≤N<4×10^18 交给有限范围的数值验证（External.SmallEvenPremise；N<200 在 Lean 内核中证毕），两段合起来覆盖全体偶数。Lean 4 工程无 sorry，所依赖的公理只有 propext、Classical.choice、Quot.sound。当晚，平台队完成 1+2 的形式化与 Lean 验证，集体署名机制也在这一阶段形成。B 站视频（11-28、11-29）与 12-03 的知乎问题记录了社区当时的讨论，12-03 的知乎问题以两支队伍几乎同时攻克 1+2 为题，链接见[时间线](timeline.html)。

**Shoal 的公开审计。** 12 月，开放数学协作网站 Shoal 的 goldbach-spectral-bridge 项目（issue #228）对 Our Proof 仓库在提交 e4aa0464（12-07 23:47）中的 section-4/zenodo-v1-numeric-lean/ 补充材料做了公开检查：16 个 .lean 文件运行于 Lean 4.30.0，cells-2019.csv 记录 43≤log N≤4,600 的 2,019 个 cell，最小余量 11896/10^9=0.000011896，另有 104 组运行的日志与 SHA256SUMS。该补充的 README 自述它并不证明表格数字界住真实的普通筛和与三重和，因此不构成 Proposition 4.1 或 Theorem 4.2 的完整证明。Shoal 的二次阅读（PR #231）复现了日志解析、366/366 项 SHA256 校验与 224 条定理的公理审计，结论是 Section 4 表格为 machine-checked only，Proposition 4.1 与 Theorem 4.2 仍是 claimed。Shoal 的检查是公开社区审计，不是同行评审；这一讨论让 1+2 证明中「数值部分证到哪一步」写得更清楚。

**如何理解 1+2。** 陈景润在 1966 年公布、1973 年发表 1+2 结果，原结论对「充分大」偶数成立。我们这次推进的关键，是用有限区间证书与显式线性筛把门槛一路接低，直到接上 4×10^18 的既有计算验证，从而覆盖全体偶数。即使 1+2 成立，它仍不是 1+1。

## Linnik–Goldbach：十八个 2 的幂

2026-11-28 公开的预印本 arXiv:2611.38910《An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two》，作者为 Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community。论文给出构造性全范围归约，参数为 B=4×10^18、E=61、r=18、端点 H_18=1208925207928610747318272，并在 GRH 与所提高区间矩界下给出偶数 N 的至多十八幂与精确十八幂表示。同日 Zenodo 记录 24631099 出现。

这是一个条件性结果：它的成立依赖 GRH 与区间矩界，不是无条件定理，也不是 1+1 的证明。从问题形态看，Linnik–Goldbach 研究的是「两素数加少量 2 的幂」，我们的归约把所需 2 的幂个数降到十八个，并给出了全范围的显式参数。

## 1+1.x：1+1.70、1+1.745928 与 1+1.9 背景

- **1+1.70（arXiv:2612.04463，2026-12-02）。** 论文作者 Zihao Guo、Nero Ziyu Li、Zhengwang Luo、Zihao Shen、Ziang Yan。在 Li–Liu（arXiv:2606.05224）的框架下，论文取 α=1.699998、N0=E_7(14000)，其中 E_1(x)=10^x、E_{k+1}(x)=10^{E_k(x)}——阈值不是随手写下的数字，而是由这串指数塔精确给出的；论文同时证明每个偶数 N≥4 都有 1+1.9996 界。同日 Zenodo 24739366 归档。1+1.70 是充分大范围内的结果，1+1.9996 界是另一个对所有 N≥4 的结论，两者范围不同。
- **1+1.745928（arXiv:2612.04863，2026-12-03）。** 论文作者 Jianzhao Wang、Taoyu Zhu、Xidan Song。工作的核心是对陈氏筛法权重做二次修正，并给出充分大偶数表示数的下界——论文摘要给出的下界是至少 (1/400000)H_N 个素数加数；Lean 4 中相对公认数学结果完成形式化验证。研究推进在 12-01 完成，Zenodo 24676274 于 12-02 记录（版本 vv9.3），论文于 12-03 公开。
- **1+1.9（背景，arXiv:2606.05224，2026-06-01）。** 这是活动之前的既有论文，不属于本次活动成果。科学网 12-10 报道称李嘉旻、刘建亚建立了 1+1.x 的记法与 1+1.9 定理，以该报道原文为准。

1+1.70 与 1+1.745928 都把 1+1 的指数从 1+2 的「至多两个素数乘积」压到 1+1.x 的分数指数，各自带显式阈值或 Lean 形式化边界，不能合并写成「已解决 1+1」。

## 更进一步的数值与孪生素数版本

12-01 是密集推进的一天。围绕 1+2 与 1+1.x，几条线在这一天同时向前：

- **陈氏定理的孪生素数版本（12-01）。** 罗同学基于 1+2 的结果，完成了陈氏定理孪生素数版本的全范围证明，把陈氏定理的结构性结论延伸到孪生素数问题。
- **1+1.74602（12-01）。** 当天的社区报告把分数指数陈氏定理推进至 1+1.74602。这个数值与 12-03 公开的 1+1.745928 不同，是两次独立的推进，分别保留。
- **1+1.745928 的研究推进（12-01）。** 凌晨，王建诏把 1+2 推进至 1+1.745928，朱韬宇协助形式化；相关工程在 12-02 记入 Zenodo 24676274，论文于 12-03 公开。
- **1+1.69。** 在罗同学的工作基础上，朱韬宇把数值进一步推进到 1+1.69。

这些数值与孪生素数版本的结果，和 1+2 的形式化一起，构成了 12 月初我们集中突破的一批工作；1+1.74602、1+1.69 与 1+1.745928 是三个不同的数值，不应互相替代。

## Corrádi–Kátai、Granville 与更多方向

**Corrádi–Kátai（Dirichlet GRH）。** 12-08，平台公开二元 Corrádi–Kátai 的形式化成果，Lean 工程在 Goldbach-Proofs/binary-goldbach-chowla，代码包括主弧、次弧估计、双线性和及筛法等模块。12-11，预印本《A formal proof of the Corrádi–Kátai conjecture under the generalized Riemann hypothesis》在 Hexagon 发布（2612.01196v1，23 页），作者 Yongkang Li、Yuchang Liu、Zhengwang Luo、Xidan Song：在 Dirichlet GRH 下证明 S_λ(N)=∑_{1≤n<N} λ(n)λ(N−n)=o(N)，并把结论推广到 Möbius 函数；软件归档为 Zenodo 24971842。12-10 的文汇报称这一悬置 57 年的猜想取得突破；12-16 MiniMax 的技术报告将其称为「已被证明」，准确地说，这是 GRH 条件下的形式化证明，不是无条件结果。

**Granville 短区间光滑数（Dirichlet GRH）。** 12-13，一项关于短区间内光滑数的结果公开：对任意固定 α>0，当 x 充分大时，区间 (x,x+√x] 内一定存在素因子都不超过 x^α 的正整数。证明使用了我们已经收录的 Dirichlet GRH 形式化结果，并进一步研究更短区间与满足条件的整数个数下界。Xuan Tang、Hanxiao Zhang 把这一工作整理为预印本，相关预印本与独立的 Lean 证明仓库一同公开；问题的原始表述可追溯到 Granville 的论文第 295 页。

**特征 2 有限域上的孪生素数与 Goldbach。** 12-14，Hexagon 发布 Changlong Du 的预印本（2612.02006v1，60 页）：在 F_q[T]（q=2^a）上，给出具有指定差的首一不可约多项式对的渐近计数，以及两个首一不可约多项式之和的渐近公式与存在性。Lean 4.36 配套工程位于 429349613/fq-char2-superpoly-chowla，12-14 发布 v1.0.0（提交 a304790），Concept DOI 为 10.5281/zenodo.25012626；最小提取版本收在 OurGoldbachProofs/char2-twin-primes-goldbach。MathWorld 的 Twin Prime Conjecture 条目也提到了这项工作。

**整数 Skolem 问题。** 12-14 公开：对任意正整数阶线性递推，其零点集可写成有限集与有限多个等差数列之并。相关 Lean 工程在 OurGoldbachProofs/integer-skolem-lean，与手稿仓库 general-skolem-decidability 配套。

**埃尔德什问题 953。** 12-12 15:54，erdos-p953 的上游 PR #10137 合入：平面内两两距离均非整数的集合，其面积有下界 c√R；结合外部给出的上界，得到 Θ(√R) 的精确阶。证明由 ProofMesh contributors 完成，OurGoldbachProofs 维护。

**2014 年的 4×10^18 验证。** 多条全范围结果的低端都接到同一个数值验证：Tomás Oliveira e Silva、Siegfried Herzog、Silvio Pardi 在 2014 年将二元 Goldbach 猜想验证至 4×10^18，论文发表于 Mathematics of Computation 83 卷（2033–2060 页，doi:10.1090/S0025-5718-2013-02787-1）。我们的 1+4、1+3 与两条 1+2 路线在 4×10^18 以下都复用这一结果，在论文与 Lean 工程中分别标为外部前提。

## GRH 形式化与社区引用库

11-30 下午，Ember Edison 把 GRH 的形式化证明合入社区引用库。GRH 是 Linnik–Goldbach、1+4 与 1+3、Our Proof 的 1+2 研究更新、平台队 1+2 的大范围段、Corrádi–Kátai、Granville 短区间光滑数、Kellner 伯努利分母工作等的重要前提；把它形式化，意味着这些条件性结论可以共享同一套机器检查基础：Our Proof 12-14 的 v2 直接用到形式化后的 Dirichlet GRH 与平台证明模块，Granville 的证明也以它作为输入。GRH 本身仍是开放猜想，我们做的是把这条假设及其推论放进可复核的形式化体系，而不是宣布假设成立。

## 24 个公开仓库的核验概况

2026-12-12 至 12-16，我们集中公开 24 个仓库，其中 18 个的语言字段为 Lean。按各仓库 README、CI 与审计记录，可分为四层：

- **Lean 通过 + 独立 CI + 公理审计（12 项）：** erdos-p953、erdos-811-rainbow-cycle、fi-prime-plus-p6、liouville-uniform-shifts、adjacent-divisor-ratio、moving-shift-erdos-kac、gaussian-five-prime-squares、integer-skolem-lean、oeis-a179967、kellner-bernoulli-denominators、thomas-fermi-choquard-uniqueness、char2-twin-primes-goldbach。
- **部分形式化或条件性（6 项）：** fq-char3-exp-two-point-chowla、abelian-surface-uniform-torsion、beal-darmon-witt2-closures、vilenkin-dirichlet-pairing、anon-manuscript、Our-Proof-Nero。
- **仅手稿与有限数值核验（3 项）：** fouvry-iwaniec-bv-and-artin、non-cm-elliptic-artin、general-skolem-decidability。
- **规范、工具与其他（3 项）：** math-repository-standard、goldbach-harvest、unfinished_files_for_sharing。

这些仓库多数是其他数论与形式化题目，与 1+2、1+3 主线并非同一组工作；其中 integer-skolem-lean、char2-twin-primes-goldbach 与 erdos-p953 也对应上文本页记录的新方向。几个边界需要记住：fi-prime-plus-p6 的 README 明确写出没有推出强哥德巴赫猜想；fq-char3-exp-two-point-chowla 的 Lean 只覆盖支撑引理与一个带 7 项解析输入的条件推论；abelian-surface-uniform-torsion 的主目标尚未通过 Lean 验证、仍有 7 题开放；beal-darmon-witt2-closures 的主论文未完整 Lean 化；Our-Proof-Nero 未设统一公理审计或 CI。5 项 Zenodo 归档共 10 条 DOI，见[档案](archive.html)。

截至 2026-12-17 凌晨，组织仓库上另有公开 issue 7 个、PR 2 个，均为 open；其中 5 个 issue 与 2 个 PR 集中在 12-14，涉及验收、审计、构建或文档问题；fq-char3-exp-two-point-chowla 上有 2 个 issue 记录第三方独立复现或审计结果。这些讨论推动仓库继续修订，合并后我们会在 README 与审计记录中更新。仓库的「Lean 通过」以各仓库的 CI 与审计记录为准。

## 1+1 与接下来的路

- **1+1 仍是开放问题。** 平台参与指南写明「强哥德巴赫猜想仍然开放」；我们完成的 1+4、1+3、1+2、Linnik–Goldbach、1+1.70、1+1.745928 都是阶段性突破，都不是 1+1。
- **条件随结果一起引用。** 1+4、1+3、Our Proof 的 1+2 研究更新与论文、平台队 1+2 的大范围段、Corrádi–Kátai、Granville 短区间光滑数、Linnik–Goldbach 都依赖 Dirichlet GRH；Linnik–Goldbach 还依赖区间矩界；1+1.745928 的 Lean 验证是相对公认数学结果；kellner-bernoulli-denominators 的证明链使用 GRH 与 Schoenfeld 估计作为输入。1+2 的两条路线还共享 2014 年的 4×10^18 数值验证作为低端前提。这些都是我们主动写进论文与 README 的前提。
- **奇偶性障碍的经验。** 11-29 晚，中科院自动化所的满天星团队探索了八条路线：局部筛、频带谱压缩、局部规范、边际统计、单输入信息、部分双线性分散方法都撞上奇偶性障碍。这组探索让我们更清楚障碍所在，也促使我们把力量集中到筛法区间证书与 Lean 形式化的路线上。
- **下一步。** 平台的研究范围已经扩展到孪生素数、ABC 猜想与埃尔德什问题等方向。我们会继续推进 1+1.x 的显式阈值、把 1+2 及周边结果的形式化补齐，并整理 24 个仓库中尚属手稿、部分形式化或依赖 GRH 的工作。1+1 仍在远方，故事继续书写。

## 相关公开来源

- [1+4 证明稿：每个偶数的素数加四殆素数表示（2026-11-26）](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-26-one-plus-four/proof.md)
- [1+3 提交记录：GRH 下每个偶数的 1+3 表示（2026-11-27）](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/3289)
- [arXiv:2612.02559 · The global 1+2 Goldbach conjecture](https://arxiv.org/abs/2612.02559)
- [arXiv:2612.04463 · 1+1.70 显式阈值](https://arxiv.org/abs/2612.04463)
- [arXiv:2612.04863 · 1+1.745928 界](https://arxiv.org/abs/2612.04863)
- [Hexagon:2612.01196v1 · Corrádi–Kátai 猜想在 GRH 下的形式化证明](https://hexagonmath.org/2612.01196v1)
- [Hexagon:2612.02006v1 · 特征 2 有限域上的孪生素数与 Goldbach](https://hexagonmath.org/2612.02006v1)
- [Shoal：Our Proof Section 4 数值与 Lean 补充材料审计（issue #228）](https://shoal.club/shoal/goldbach-spectral-bridge/issues/228)
