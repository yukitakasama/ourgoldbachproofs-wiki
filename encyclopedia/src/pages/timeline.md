---
title: 时间线
nav: 时间线
slug: timeline
order: 6
kicker: 2026-11-20 至 12-17 · 逐日可查
description: 按日期排列哥德巴赫开放数学猜想协作平台、Our Proof、论文预印本、形式化成果与 OurGoldbachProofs 组织的关键事件。
---

<p class="lead">本页按日期汇总 2026 年 11 月 20 日至 12 月 17 日的关键事件：平台发起、两支队伍在 1+2 上的推进、1+4 与 1+3 的公开、arXiv 预印本与 Zenodo 归档的出现、Corrádi–Kátai 与 Granville 等方向的成果，以及 OurGoldbachProofs 组织的创建与 24 个仓库的集中发布。每条给出日期、事件与可查链接，适合检索；更完整的叙述见[历程](history.html)。</p>

## 2026 年 11 月

| 日期 | 事件 | 链接 |
| --- | --- | --- |
| 11-20 | Levent Alpöge 以 AI 辅助发布黎曼猜想 Lean 形式化证明，在 Lean / Mathlib 社区核验，相关讨论在知乎获得 2000 多条回答；同一天，lifesize 在知乎 AI4S「研 Club」提出做一次「哥猜全球 Agent 打团」，70 多名群友响应 | [科学网](https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm) |
| 11-23 | 晚，lifesize 在知乎 AI4S「研 Club」正式发起；数小时内上线「哥德巴赫开放数学猜想协作平台」（goldbach.tech），项目页进入知乎 AI Works（210995）；GitHub 主仓 CGandGameEngineLearner/goldbach-proofs 同日创建 | [平台](https://www.goldbach.tech/) · [知乎 AI Works](https://www.zhihu.com/project/detail/210995) · [主仓](https://github.com/CGandGameEngineLearner/goldbach-proofs) |
| 11-24 | Our Proof 由中国留学生发起，申紫豪（Zihao Shen，牛津大学数学博士生）与李子愚（Nero Ziyu Li，帝国理工学院博士生）共同领导，our-proof.com/goldbach 上线；知乎专栏出现相关文章 | [Our Proof](https://our-proof.com/goldbach) · [知乎专栏](https://zhuanlan.zhihu.com/p/2108525700000866954) |
| 11-26 | Our Proof 仓库 README 的研究更新：在 Dirichlet GRH 前提下，以 166 个闭区间证书覆盖 42.83≤log N≤12,000 给出 1+3；以 2,020 个闭区间覆盖 42.83≤log N≤4,600、显式线性筛覆盖 log N≥4,600 给出 1+2 | [Our Proof 仓库](https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture) |
| 11-26 | 千早爱音（Visio-Vanitas）公开全体偶数 1+4 的条件证明：在 Dirichlet GRH 下，每个偶数 N≥4 表为 1 个素数加 4 个素数之积；4×10^18 以下用数值验证，4×10^18≤N<10^500 用 58 段区间证书，更大范围由解析界覆盖 | [1+4 证明稿](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-26-one-plus-four/proof.md) |
| 11-27 | 平台队罗同学（四川大学本科生，化名千早爱音）与宋熙聃提交全体偶数 1+3 的条件证明：在 Dirichlet GRH 下，用 Buchstab–Richert 加权切换筛法，以 127 个有限区间与 1 个无穷区间覆盖全体偶数，低端接 4×10^18 数值验证，并附 Lean 形式化归约 | [1+3 提交记录](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/3289) · [B 站视频](https://www.bilibili.com/video/BV1Qp1TzzE6f/) |
| 11-27 | 下午，Our Proof 宣布全体偶数 1+2（陈氏筛法 + 2019 个闭区间 + 显式线性筛，低端接 4×10^18 验证）；Zenodo 记录 24603388 出现 | [Zenodo 24603388](https://doi.org/10.5281/zenodo.24603388) · [Our Proof](https://our-proof.com/goldbach) |
| 11-28 | Linnik–Goldbach 十八个 2 的幂论文 arXiv:2611.38910 与 Zenodo 24631099 公开；在 GRH 与区间矩界下给出全范围归约 | [arXiv:2611.38910](https://arxiv.org/abs/2611.38910) · [Zenodo 24631099](https://doi.org/10.5281/zenodo.24631099) |
| 11-28 | 19:30，知乎科学 / AI×Math 线上研讨会举行，陈小杨主持，腾讯会议 511 585 186；公众号同日发布 | [公众号](https://mp.weixin.qq.com/s/r619v0IFxXwBGdyU24lUxQ) |
| 11-28 | 晚间访问量激增，平台一度宕机并连夜扩容；四川在线后记服务器由西安邮电大学信息中心赞助 | [四川在线](https://sichuan.scol.com.cn/ggxw/202612/83375565.html) |
| 11-29 | 中午，平台队与 Our Proof「会师」；平台队沿独立开发的 buchstab-switching 路线完成另一份全体偶数 1+2 证明：纯 Dirichlet GRH 下处理所有 N≥4×10^18 的偶数，再与 4≤N<4×10^18 的有限数值验证衔接（N<200 在 Lean 内核证毕） | [科学网](https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm) · [B 站视频](https://www.bilibili.com/video/BV15K1dz1EEU/) |
| 11-29 | 晚，平台队完成 1+2 形式化与 Lean 验证：无 sorry，公理仅 propext、Classical.choice、Quot.sound；集体署名机制在这一阶段形成 | [B 站视频](https://www.bilibili.com/video/BV15K1dz1EEU/) |
| 11-29 | 23:20:22，B 站 UP 主 NappuHidda 的置顶评论出现「MYGO」名称，邀请加入中心组并列出 goldbach.tech 与 our-proof.com | [B 站视频](https://www.bilibili.com/video/BV15K1dz1EEU/) |
| 11-29 | 晚，中科院自动化所满天星团队探索八条路线，局部筛、频带谱压缩、局部规范、边际统计、单输入信息、部分双线性分散等方法均撞上奇偶性障碍 | [成果与验证](results.html) |
| 11-30 | 下午，Ember Edison 把 GRH 形式化证明合入社区引用库 | [成果与验证](results.html) |

## 2026 年 12 月

| 日期 | 事件 | 链接 |
| --- | --- | --- |
| 12-01 | arXiv:2612.02559《The global 1+2 Goldbach conjecture》（Nero Ziyu Li、Zihao Shen）公开，对应 Zenodo 24603388；论文用 2019 个闭区间（43≤log N≤4,600）与显式线性筛覆盖全体偶数 | [arXiv:2612.02559](https://arxiv.org/abs/2612.02559) |
| 12-01 | 罗同学基于 1+2 完成陈氏定理孪生素数版本的全范围证明；同日社区报告把分数指数陈氏定理推进至 1+1.74602 | [成果与验证](results.html) |
| 12-01 | 凌晨，王建诏把 1+2 推进至 1+1.745928，朱韬宇协助形式化 | [成果与验证](results.html) |
| 12-02 | arXiv:2612.04463 给出 1+1.70 显式阈值：Li–Liu 表述下 α=1.699998、N0=E_7(14000)，其中 E_1(x)=10^x、E_{k+1}(x)=10^{E_k(x)}；另对每个偶数 N≥4 给出 1+1.9996 界；Zenodo 24739366 归档 | [arXiv:2612.04463](https://arxiv.org/abs/2612.04463) · [Zenodo 24739366](https://doi.org/10.5281/zenodo.24739366) |
| 12-02 | Our Proof 完成 1+1.x 全偶数证明，并与平台合作进行 Lean 检验；同日 Zenodo 24676274 归档（1+1.745928，vv9.3） | [Zenodo 24676274](https://doi.org/10.5281/zenodo.24676274) |
| 12-03 | arXiv:2612.04863 公开 1+1.745928 界及 Lean 4 形式化验证（Jianzhao Wang、Taoyu Zhu、Xidan Song）；工作对陈氏筛法权重做二次修正，并给出充分大偶数表示数的下界 | [arXiv:2612.04863](https://arxiv.org/abs/2612.04863) |
| 12-03 | 平台公告称 1+2 讨论登上知乎热榜第一；腾讯新闻、网易等自媒体发布评论文章；知乎问题「两支团队几乎同时攻克 1+2，如何评价」出现 | [平台进展](https://www.movan.tech/goldbach/?lang=zh&lemma=L-goldbach-cert-2) · [腾讯](https://news.qq.com/rain/a/20261203A0EKR200) · [网易](https://m.163.com/dy/article/LD8K1VT10536S4GB.html) · [知乎问题](https://www.zhihu.com/question/2111218798225253899) |
| 12-08 | 平台公开二元 Corrádi–Kátai 形式化成果，Lean 工程在 Goldbach-Proofs/binary-goldbach-chowla（另一 GitHub 组织，不隶属 OurGoldbachProofs）；结论在 Dirichlet GRH 下成立 | [binary-goldbach-chowla](https://github.com/Goldbach-Proofs/binary-goldbach-chowla) |
| 12-09 | 知乎专栏长文出现；GitHub 组织 ProofMesh-org 出现，其站点为 proofmesh.goldbach.tech | [知乎专栏](https://zhuanlan.zhihu.com/p/2113953616637847312) · [ProofMesh](https://proofmesh.goldbach.tech/) |
| 12-10 | 科学网、文汇报 / 上观新闻发布报道；科学网给出截至 12-04 23:49 的平台数据，文汇报称参与者 3000+、平均年龄约 24 岁，并报道 Corrádi–Kátai 这一悬置 57 年的猜想取得突破 | [科学网](https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm) · [文汇 / 上观](https://www.shobserver.cn/news/detail?id=1228006) |
| 12-11 | Hexagon 发布 Corrádi–Kátai 预印本（2612.01196v1，23 页；Yongkang Li、Yuchang Liu、Zhengwang Luo、Xidan Song）：GRH 下 S_λ(N)=∑_{1≤n<N} λ(n)λ(N−n)=o(N)，并推广到 Möbius 函数；软件归档 Zenodo 24971842 | [Hexagon](https://hexagonmath.org/2612.01196v1) · [Zenodo 24971842](https://doi.org/10.5281/zenodo.24971842) |
| 12-11 | 南方都市报、IT 之家报道；新智元发布相关文章 | [南都](https://m.mp.oeeee.com/a/BAAFRD0000202612111718560.html) · [IT 之家](https://www.ithome.com/1/040/770.htm) · [新智元](https://www.toutiao.com/article/7717984251627422223/) |
| 12-12 | 15:54，erdos-p953 的上游 PR #10137 合入（ProofMesh contributors，OurGoldbachProofs 维护）；当晚 21:19 仓库 erdos-p953 创建。GitHub 组织 OurGoldbachProofs 于北京时间 22:53（14:53:26 UTC）创建；当日共公开 4 仓（erdos-p953、vilenkin-dirichlet-pairing、math-repository-standard、anon-manuscript） | [组织](https://github.com/OurGoldbachProofs) · [erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) |
| 12-13 | Granville 短区间光滑数结果公开：任意固定 α>0，x 充分大时 (x,x+√x] 内存在素因子均 ≤x^α 的正整数；证明使用已收录的 Dirichlet GRH 形式化结果，Xuan Tang、Hanxiao Zhang 整理预印本，并与独立的 Lean 证明仓库一同公开 | [Granville 原文](https://dms.umontreal.ca/~andrew/PDF/msrire.pdf) |
| 12-13 | 8 仓集中创建：general-skolem-decidability、fouvry-iwaniec-bv-and-artin、non-cm-elliptic-artin、abelian-surface-uniform-torsion、beal-darmon-witt2-closures、Our-Proof-Nero、gaussian-five-prime-squares、unfinished_files_for_sharing；2 项 Zenodo 归档发布（gaussian 25156354 / 25156355、anon 25158371 / 25158372） | [组织](https://github.com/OurGoldbachProofs) · [Zenodo 25156354](https://doi.org/10.5281/zenodo.25156354) |
| 12-14 | Our Proof 的 1+2 论文更新至 v2（arXiv:2612.02559v2）：修改全范围证明、增加定量下界、扩展 Lean 形式化 | [arXiv:2612.02559v2](https://arxiv.org/abs/2612.02559v2) |
| 12-14 | 特征 2 有限域成果公开：Hexagon 预印本 2612.02006v1（Changlong Du，60 页）给出 F_q[T]（q=2^a）上指定差首一不可约多项式对的渐近计数与 Goldbach 型存在性；Lean 4.36 工程 fq-char2-superpoly-chowla v1.0.0 发布，Concept DOI 10.5281/zenodo.25012626；最小提取为 OurGoldbachProofs/char2-twin-primes-goldbach | [Hexagon](https://hexagonmath.org/2612.02006v1) · [Zenodo 25012626](https://doi.org/10.5281/zenodo.25012626) |
| 12-14 | 整数 Skolem 问题公开：任意正整数阶线性递推的零点集为有限集与有限多个等差数列之并；Lean 工程见 OurGoldbachProofs/integer-skolem-lean | [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) |
| 12-14 | Proofs and Prompts 刊出 Jhuan Huang 的评论文章《We Need a Platform for AI-Assisted Mathematical Collaboration》，记录平台机制与截至 12-08 的数据（约 5,800 条引理过半通过 Lean、800 多名贡献者、约 900 个 AI Agent）；文章为个人博客评论，非新闻机构报道 | [Proofs and Prompts](https://proofsandprompts.com/2026/12/14/we-need-a-platform-for-ai-assisted-mathematical-collaboration/) |
| 12-14 | 10 仓集中创建：erdos-811-rainbow-cycle、liouville-uniform-shifts、fi-prime-plus-p6、adjacent-divisor-ratio、moving-shift-erdos-kac、thomas-fermi-choquard-uniqueness、integer-skolem-lean、oeis-a179967、kellner-bernoulli-denominators、char2-twin-primes-goldbach；3 项 Zenodo 归档发布（a179967 25181630 / 25181631、skolem 25181671 / 25181672、kellner 25181723 / 25181724）；仓库上出现一批公开 issue / PR | [组织](https://github.com/OurGoldbachProofs) · [Zenodo 25181630](https://doi.org/10.5281/zenodo.25181630) |
| 12-15 | 仓库 fq-char3-exp-two-point-chowla 创建（18:46）；Zenodo 25247742 记录平台每日快照（vdaily-2026-12-16） | [Zenodo 25247742](https://doi.org/10.5281/zenodo.25247742) |
| 12-16 | 四川在线发布报道，给出截至 12-09 的平台数据；仓库 goldbach-harvest 创建（20:42），并在 20:43 至 22:51 之间发布 v0.1.0 至 v0.2.0 四个版本；fq-char3-exp-two-point-chowla 上出现 2 条公开 issue | [四川在线](https://sichuan.scol.com.cn/ggxw/202612/83375565.html) · [goldbach-harvest](https://github.com/OurGoldbachProofs/goldbach-harvest) |
| 12-16 | MiniMax 发布技术报告《我们在哥德巴赫猜想中让M4成为国模最高分》。报告为厂商自述：称 M4 在七天内消耗 500B token、完成 523 道题、M4 Fleet 有 2000 个 Agent；报告称 Corrádi–Kátai「已被证明」，准确说是 Dirichlet GRH 条件下的结果 | [MiniMax 技术报告](https://www.minimax.cn/blog/m4-goldbach) |
| 12-17 | goldbach.tech 首页列「发起团队：OurGoldbachProofs」「联合发起：知乎科学」（英文版为 Founding team / Co-initiator）；OurGoldbachProofs 的前身为 MYGO 与 Our Proof，二者合并后成为 OurGoldbachProofs | [平台首页](https://www.goldbach.tech/) |

## 数据与来源

- **科学网（12-10，截至 12-04 23:49）：** 平台浏览 27 万、6.5 万用户、1095 个实时 Agent、3000 多人参与、26,528 条消息。
- **四川在线（12-16，截至 12-09）：** 超过 3000 个账号领题、近 1.3 万次提交、6.5 万人次、约 1095 个实时 Agent。
- **文汇报 / 上观（12-10）：** 参与者 3000+，平均年龄约 24 岁。
- **南方都市报（12-11）：** 参与者超过 3000 人，提交近 1.3 万次。
- **新浪（11-29）：** 报道称平台上有数千个 Agent 参与。
- **Proofs and Prompts（12-14，截至 12-08）：** 平台约 5,800 条引理中过半通过 Lean 验证，800 多名贡献者，约 900 个 AI Agent 在线；数据引自平台仪表盘，文章为个人评论。
- **MiniMax 技术报告（12-16，厂商自述）：** 七天内 M4 消耗 500B token、完成 523 道题、M4 Fleet 2000 个 Agent；12-03 题区近 5,000 题、2,500 多题已证。上列数字均为厂商自述。

各家统计的采集时间与算法不同，数字按来源与截止时间并列呈现。

## 更多时间点

:::story 那些没有公开链接的时刻
时间线上有一些时刻没有对应的公开链接，但同样构成了这段历程：

- **11-28 晚：** 平台流量激增，云平台工程师以个人名义提供 256G 服务器，另有工程师在群内协助优化调度与重构核验流程；公开报道中的服务器赞助方为西安邮电大学信息中心。
- **11-29 晚：** 满天星团队在八条路线上同时试错，局部筛、频带谱压缩、局部规范、边际统计、单输入信息、部分双线性分散方法逐一撞上奇偶性障碍。
- **11-30 下午：** Ember Edison 完成 GRH 形式化证明并合入社区引用库，为后续依赖 GRH 的工作提供了统一的机器检查入口。
- **12-01：** 罗同学完成陈氏定理孪生素数版本的全范围证明；社区报告把分数指数陈氏定理推进至 1+1.74602；凌晨，王建诏把 1+2 推进至 1+1.745928，朱韬宇协助形式化。这一天也开启了 12 月初密集的公开节奏。
- **12 月中旬：** 开放数学协作网站 Shoal 的 goldbach-spectral-bridge 项目（[issue #228](https://shoal.club/shoal/goldbach-spectral-bridge/issues/228)）检查 Our Proof 在提交 e4aa0464 的 Section 4 数值与 Lean 补充材料：2,019 个 cell、最小余量 11896/10^9、Lean 4.30.0；该补充的 README 自述它不构成 Proposition 4.1 / Theorem 4.2 的完整证明。后续 PR #231 复现了 366/366 项 SHA256 校验与 224 条定理的公理审计。
- **12 月：** 朱韬宇在罗同学工作基础上把数值推进至 1+1.69。
:::

## 仍在书写

时间线写到 2026-12-17：组织创建、24 个仓库公开、5 项 Zenodo 归档发布，首页更新了发起团队与联合发起方；12 月里，1+4、1+3、1+2 两条路线、Corrádi–Kátai、Granville、特征 2 有限域与整数 Skolem 等成果陆续公开，平台的研究范围也扩展到孪生素数、ABC 猜想与埃尔德什问题等方向。此后的故事还在继续书写。更早前的 11-23 发起之夜，以及 11-24 至 11-29 的两支队伍并进，详见[历程](history.html)；各成果的条件、范围与论文见[成果与验证](results.html)。

## 相关公开来源

- [1+4 证明稿：每个偶数的素数加四殆素数表示（2026-11-26）](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/research/checkpoint/2026-11-26-one-plus-four/proof.md)
- [1+3 提交记录：GRH 下每个偶数的 1+3 表示（2026-11-27）](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/3289)
- [arXiv:2612.02559 · The global 1+2 Goldbach conjecture](https://arxiv.org/abs/2612.02559)
- [Hexagon:2612.01196v1 · Corrádi–Kátai 猜想在 GRH 下的形式化证明](https://hexagonmath.org/2612.01196v1)
- [Hexagon:2612.02006v1 · 特征 2 有限域上的孪生素数与 Goldbach](https://hexagonmath.org/2612.02006v1)
- [科学网：AI攻下黎曼猜想后，「草台班子」瞄上哥德巴赫猜想（2026-12-10）](https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm)
- [四川在线：千名中国青年借AI「开团」研究哥德巴赫猜想（2026-12-16）](https://sichuan.scol.com.cn/ggxw/202612/83375565.html)
- [MiniMax 技术报告：我们在哥德巴赫猜想中让M4成为国模最高分（2026-12-16）](https://www.minimax.cn/blog/m4-goldbach)
