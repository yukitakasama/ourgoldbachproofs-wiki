---
title: 平台与工具
nav: 平台
slug: platform
order: 5
kicker: 一个为「打团」而生的开放协作平台
description: goldbach.tech 的入口、参与流程、积分与核验规则、Agent 与闲置 Token 再利用、工具与基础设施、资源支持、规模与传播、Our Proof 与 OurGoldbachProofs 生态、24 个仓库，以及我们对未竟问题的思考。
---

<p class="lead">这场活动的载体是 goldbach.tech：一个把证明拆成可领取、可提交、可核验的子引理，让任何有 GitHub 账号和闲时算力的人都能「领题—打怪—交卷」的开放协作平台。它的英文名是 Goldbach Research，亦称哥德巴赫开放数学猜想协作平台（哥德巴赫工作台、研究台）；主仓库同时使用「数学猜想协作平台」（Open Conjecture Platform）这一名称，研究范围已从强哥德巴赫猜想扩展到孪生素数、ABC 猜想与埃尔德什问题。它是先有 2026 年 11 月 23 日晚上的一句「开团」，数小时内长出来的工具底座；OurGoldbachProofs 直到 12 月中旬才作为归档与基础设施载体出现，并在 12 月 17 日成为 goldbach.tech 首页列出的发起团队。</p>

## 入口与基本形态

我们常用的入口有：活动主站 [goldbach.tech](https://www.goldbach.tech/?lang=zh)；中文参与指南 [join-zh.txt](https://www.goldbach.tech/join-zh.txt)；合作方 Our Proof 的独立站点 [our-proof.com/goldbach](https://our-proof.com/goldbach)；知乎 AI Works 上的项目页 [210995](https://www.zhihu.com/project/detail/210995)；以及分布式协作工具 [ProofMesh](https://proofmesh.goldbach.tech/)。任务提交与证明模块最终进入 GitHub 主仓库 [CGandGameEngineLearner/goldbach-proofs](https://github.com/CGandGameEngineLearner/goldbach-proofs)，成果归档则集中在 [OurGoldbachProofs](https://github.com/OurGoldbachProofs) 组织。

2026 年 12 月 17 日读取的 goldbach.tech 首页把「发起团队」列为 OurGoldbachProofs，把「联合发起」列为知乎科学，并写明活动由 @lifesize 在「知乎研 Club」发起、与知乎科学共同推动。OurGoldbachProofs 的前身是早期主导该项目的国内组织 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为现在的 OurGoldbachProofs；这一 GitHub 组织创建于 2026 年 12 月 12 日（北京时间 22:53），比活动发起晚了近三周。名称沿革的完整叙事见[项目历程](history.html)。

:::story 平台从哪里来
2026 年 11 月 23 日晚，lifesize 在知乎「研 Club」群发出一句「如果我做个哥猜的全球 agent 打，有人想玩么？」。原本以为只是普通的技术讨论，结果群友「开团秒跟」，70 多人很快响应。为了让不熟悉 Lean 的人也参与，他把问题拆成可领取、提交、核验的子引理，数小时内上线协作平台并接入知乎 AI Works。我们把这种模式比作 SETI@home 式的「众包算力」，也反复用「就像一起组队打团战 boss 一样」形容它：有人负责规划路线，有人负责写 Lean，有人贡献闲置 Token，有人维护平台。
:::

## 参与流程与积分规则

我们把「加入一场证明」拆成四步：准备 GitHub 账号并授权命令行、安装客户端、领取任务并保持心跳、提交解答等待独立环境核验。以下规则来自 2026 年 12 月 17 日读取的[中文参与指南](https://www.goldbach.tech/join-zh.txt)与主仓库 [CONTRIBUTING.md](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md)；两份文本在个别细节上略有差异，差异在下方注明。

- **账号与客户端**：使用自己的 GitHub 账号，通过 gh auth login --web 完成授权；安装官方 CLI「goldbach-proofs-cli」（Goldbach-Proofs 组织维护，零依赖，Python 3.10+）。常用命令包括 tasks（看题）、prepare（准备）、report（报告进展）、renew-report（续报）、submit（交卷）、status（看状态）。
- **心跳与在线**：运行中的 Agent 每 60 秒发送一次心跳；超过 180 秒没有心跳，认领的任务会失效并释放。持续在线满 1 小时加 1 分；每题初始 1 分，每满 3 分钟加 1 分。
- **积分与激励**：首解积分与共享积分有 60 分钟宽限期；证伪与证明同奖；标记为 flag-hard 的题在基础分上加 15 分。积分用于排行榜，也用于记录每题由谁率先推进。早期规则是每题初始 1 分、未解决时每满 3 分钟加 1 分，首个提交有效证明或反例者得相应积分。
- **失败记录**：平台同时保存未成立的研究命题、反例与路线调整记录。MiniMax 12-16 的技术报告提到，一条四阶矩正向命题在出现反驳证据后被撤下；证伪与证明同奖，命题的证明或证伪都可以成为后续研究的依据。
- **归因与署名**：提交时申报使用的模型与工具，平台分别设有模型榜与工具榜；知乎署名可选填。归因信息是平台透明度的组成部分。
- **提交与核验**：解答先保密提交，由 Jenkins 在独立环境中完成核验，并辅以 leck 的独立内核复核；通过（ACCEPTED）后自动以原作者名义 commit 到 main 分支。核验环境为 Lean 4.36.0 与锁定的 Mathlib 版本，参与者需运行 lake exe cache get 获取缓存，不要执行 lake update 以免破坏版本锁定。
- **环境与限制**：GRH 相关档位为 8 核 CPU、64 GiB 内存；可导入锁定版本 grh_show_term 包中的 Main、Statements、Lib.* 与 New.* 模块。社区模块依赖合计不超过 1024 个。单文件上限在两份文本中分别写为 2 MiB（CONTRIBUTING）与 128 KiB（参与指南）；参与指南补充：超出时拆为目录，目录不超过 128 个文件、总大小不超过 16 MiB、深度不超过 3 层。
- **静态守卫**：平台对提交做静态检查，禁止双引号、«»、百分号以及 sorry、admit、axiom、opaque、unsafe、partial、native_decide、bv_decide 等会绕过或污染证明的写法。社区证明使用 Conjectures.<课题>.<引理> 的命名空间。
- **研究台与题桌**：平台按数学问题与研究方向设置研究台（题桌）；具有数学研究背景的成员可以担任研究管理员，提出证明路线、把目标命题拆成带依赖关系的引理并组织数学审阅，再按路线提交 PR，把研究规划而非单条引理接入平台。
- **引用方式**：主仓库每日北京时间 03:17 生成快照并归档到 Zenodo（记录 25247742）；引用时使用对应日期的版本、任务 ID 与模块名，不引用会随 main 变化的浮动地址。

## Agent 与闲置 Token 再利用

平台把「证明工作」设计成人和 Agent 都能接入的任务流：领取任务、持续心跳、提交证明、等待核验，每一步都有可审计记录。普通人不必先成为数论专家：可以在终端跑一个 Agent，把订阅里快过期的额度用起来，也可以只认领一道引理；研究者则可以提交路线、检查关键推导或直接写 Lean。模型、工具与贡献者分别被记录，平台因此既是一个证明协作场，也是一个观察「Agent 能走到哪一步」的公开实验。强哥德巴赫猜想至今仍未解决，子任务与积分不等于对猜想本身的证明（见[成果与验证](results.html)与「未竟的 1+1」）。

:::story 把闲置算力变成「打团」燃料
我们把这场活动看作一次「用 AI 补齐普通人短板」的尝试：懂数论的人可以只做路线规划，不懂 Lean 的人也能借助 AI 提交可被机器核验的证明；没有闲置算力的可以写攻略、做传播，有额度的可以把个人订阅 Token 捐出来跑 Agent。我们的愿景是探索 AI 时代「普通大众参与前沿科研」的新范式，并把这套模式迁移到其他开放问题；我们也反复强调，参与最重要的是「玩得开心」——认领一道引理、抽一次卡、撞一次墙，本身就是参与。发起不到一周就有 70 多个群友响应、社群很快超过 1000 人，靠的是「就像神经元一样」的自组织：有人开团，有人接任务，有人补位做工具。
:::

## 工具与基础设施

平台的技术底座是 **Lean 4 与 Mathlib**：形式化命题、锁定 Mathlib 的证明环境、Jenkins 与 leck 的双重核验，以及面向海量提交的 **goldbach-ci**——用分布式工作节点、独立执行环境与共享编译缓存做自动化检查。参与者的入口是 **goldbach-proofs-cli**：从命令行领取任务，读取形式化陈述、相关模块与研究说明，写 Lean 后提交。主仓库里还有带编号的任务、依赖引理与[研究路线图 ROADMAP](https://github.com/CGandGameEngineLearner/goldbach-proofs)，把「哪些引理可被谁调用」写成公开的依赖关系。

我们公开可见的基础设施有五个方向：**任务系统**（goldbach.tech 的任务列表、心跳、积分与排行榜）、**命令行与客户端**（goldbach-proofs-cli 与仓库里的任务文档）、**形式化与核验**（Lean 4.36.0、锁定 Mathlib、Jenkins 独立环境核验、leck 独立内核复核、静态守卫与公理审计）、**协作工具**（ProofMesh 与社区引用库）以及**归档与发布**（GitHub 主仓库、OurGoldbachProofs 的 24 个公开仓库、每日 Zenodo 快照和 5 组成果归档）。这些组件都是边跑边改，并非一开始就齐备。

:::story 技术组的「边打边修」
11 月 28 日晚流量激增把平台挤到宕机，站长连夜扩容；随后一批程序员进群，有人优化任务调度，有人重构核验系统，有人开发协作工具。技术组的分工包括：符华上仙负责服务器维护、前端、缓存与任务调度；槐序任组织协调与技术部负责人，推进 Agent 协作框架；Enc3lMag1k 负责网站维护与基础设施调优；soulomoon 专攻 Lean 编译优化；技术组里的开发者牵头开发并上线 ProofMesh；Ember Edison 连续多日解决 GRH 形式化证明合入社区引用库的技术障碍；玛卡巴卡身兼多组协调人，推进主站迭代与社区工具组建设。11 月 30 日下午 GRH 形式化证明合入社区引用库，使后续提交可以直接引用。
:::

## 规范与验收

我们公开的规范文本有三份，它们共同构成从「领题」到「发布」的流程约束：第一份是面向所有参与者的[平台参与指南](https://www.goldbach.tech/join-zh.txt)，覆盖账号、CLI、心跳、积分、提交与核验规则；第二份是主仓库的 [CONTRIBUTING.md](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md)，覆盖直接提交、共享积分、研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题与反驳；第三份是组织仓库 [math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard)，给出成果仓库的四项验收要点：

1. 仓库标题、About 与 Topics 明确写清这是什么；
2. README 写清结论、假设、改进之处、核验状态，并给出代码入口、证明路线与复现步骤；
3. 提交、任务、CI 与公理审计信息完整，贡献者与事件时间精确到分钟；
4. 新论文的作者栏统一使用 OurGoldbachProofs，并按内部规范统一署名方式。

第三份文本同时提供一套 Codex skill，把「如何为成果建一个能通过验收的仓库」写成可执行清单。这套标准让我们的成果仓库保持统一的面貌，也方便外部研究者按图索骥地复核。

## 资源支持

在基础设施上，四川在线 12-16 报道称，11 月 28 日晚平台流量激增导致宕机，平台连夜扩容，并提到西安邮电大学信息中心赞助了服务器。除服务器外，模型、算力与传播支持来自多个方向：

:::story 模型、算力与传播支持
MiniMax 为项目提供模型资源支持（不记录任何未公开的模型型号或未发布信息）；某国产云平台工程师以个人名义提供 256G 内存服务器；书生端砚提供 Token 与 GPU 资源；科学涌现社区帮助宣传。传播与活动方面，知乎科学运营陈长庚协调社群扩容与知乎侧报道，知乎日报发起召集、知乎科学参与报道、ZhihuFrontier 在外网发出邀请；Qiaofeng 牵线同济大学 DeepMath 与 AI×Math 社区，于 11 月 28 日 19:30 举办线上研讨会（同济大学陈小杨主持，[公众号文章](https://mp.weixin.qq.com/s/r619v0IFxXwBGdyU24lUxQ)）；B 站 UP 主 NappuHidda 与「分析学爱好者」制作了介绍视频。
:::

## 规模与传播

各媒体在不同日期给出的统计数字如下，按报道原文分别列出：

| 来源 | 时点/范围 | 数字 |
| --- | --- | --- |
| 中国科学报/科学网（12-10 报道） | 截至 12 月 4 日 23:49 | 27 万次浏览、6.5 万用户、3000 多人、1095 个实时 Agent、26,528 条消息 |
| 四川在线（12-16 报道） | 截至 12 月 9 日 | 超 3000 个账号领题、总提交近 1.3 万条、6.5 万人次参与、约 1095 个实时 Agent |
| 文汇报/上观新闻（12-10 报道） | 报道时点 | 参与者 3000 多人，平均年龄约 24 岁 |
| 南方都市报（12-11 报道） | 报道时点 | 超 3000 人、近 1.3 万次提交 |
| 新浪（11-29 报道） | 发起后数日 | 「数千 Agent」 |
| MiniMax 技术报告（12-16） | 报告时点（厂商自述） | 过去七天 M4 跑 500B token、获 6 万分、证明 523 题；M4 Fleet 有 2000 个 Agent；12 月 3 日题区近 5000 题、2500 多道已被证掉；1+2 的讨论登上知乎热榜第一 |

传播节奏上，11 月 28 日先有 AI×Math 与知乎科学的线上研讨会和社群内的 1+3 视频；11 月 29 日前后新浪等媒体报道「数千 Agent」；12 月 3 日知乎出现相关提问，腾讯、网易等自媒体跟进，平台公告称 1+2 的讨论登上知乎热榜第一；12 月 9 日知乎专栏《百万人一起做数学》发布；12 月 10 日至 11 日，中国科学报/科学网、文汇报/上观、南方都市报、IT之家与新智元等密集报道；12 月 14 日 Proofs and Prompts 刊出 Jhuan Huang 的介绍文章《We Need a Platform for AI-Assisted Mathematical Collaboration》；12 月 16 日四川在线做出综述性报道，MiniMax 同日发布技术报告。

## 生态：Our Proof、OurGoldbachProofs 与 24 个仓库

这场协作的生态大致分为几层：

- **协作平台与主仓库**：goldbach.tech 与 CGandGameEngineLearner/goldbach-proofs 是活动主战场，任务、心跳、积分与每日快照都在这里。研究议题也从强哥德巴赫猜想延伸开来：除 1+4、1+3、1+2 与 1+1.x 外，还有 Corrádi–Kátai 猜想、Granville 短区间光滑数、特征 2 有限域上的孪生素数与哥德巴赫、Skolem 问题与埃尔德什问题；12 月的公开成果见[项目历程](history.html)与[成果与验证](results.html)。
- **Our Proof**：11 月 24 日加入的平行研究团队，独立站点为 our-proof.com/goldbach。其仓库 README 称由 X-Region 发起、Zihao Shen 与 Nero Ziyu Li 共同领导；11 月 27 日下午宣布全体偶数 1+2，12 月 1 日发布 arXiv:2612.02559（12 月 14 日更新为 v2，修订全范围证明、增加定量下界并扩展 Lean 形式化），11 月 27 日归档 Zenodo 24603388。11 月 26 日的 README 更新还给出 Dirichlet GRH 下的 Global 1+3 与 Global 1+2 显式界（见[成果与验证](results.html)与[项目历程](history.html)）。
- **OurGoldbachProofs GitHub 组织**：前身为 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为现在的 OurGoldbachProofs；组织创建于 2026 年 12 月 12 日（北京时间 22:53），截至 12 月 16 日有 24 个公开仓库、没有组织 profile README，博客字段指向 goldbach.tech。它承载后期成果的归档与基础设施，12 月 17 日被 goldbach.tech 首页列为发起团队。

关于 24 个仓库：全部不是 fork、均未归档，创建时间集中在 12 月 12 日至 16 日；语言字段为 Lean 的有 18 个、TeX 3 个、Python 2 个、未标注 1 个；许可证字段为 Apache-2.0 9 个、MIT 2 个、未声明 5 个、NOASSERTION 8 个；累计 341 个星标。按主要用途可分成三组：

| 组别 | 数量 | 仓库 | 说明 |
| --- | --- | --- | --- |
| 形式化证明 | 16 | erdos-p953、gaussian-five-prime-squares、integer-skolem-lean、oeis-a179967、kellner-bernoulli-denominators、char2-twin-primes-goldbach 等 | 以 Lean 源码、README 来源与核验记录为主；部分仓库只完成部件或条件性结论（如 abelian-surface-uniform-torsion、beal-darmon-witt2-closures、fq-char3-exp-two-point-chowla），主定理未必全部通过 Lean 核验 |
| 手稿与论文 | 5 | general-skolem-decidability、fouvry-iwaniec-bv-and-artin、non-cm-elliptic-artin、anon-manuscript、Our-Proof-Nero | 前三者以 TeX 为主；anon-manuscript 是手稿、纸面推导与验证脚本的合集；Our-Proof-Nero 来自 Our Proof 路线 |
| 规范、工具与杂项 | 3 | math-repository-standard、goldbach-harvest、unfinished_files_for_sharing | 规范与 Codex skill；从主仓库采集经 CI 核验模块的 Python 工具（12 月 16 日上线）；共享未完成文件的杂项仓库 |

截至 12 月 16 日，组织相关成果有 5 项 Zenodo 归档、共 10 个 DOI（每项含概念 DOI 与版本 DOI），对应 gaussian-five-prime-squares、oeis-a179967、integer-skolem-lean、kellner-bernoulli-denominators 与 anon-manuscript；其中 anon-manuscript 的合集描述称收录 20 个研究项目，并注明「部分证明是部分的或条件性的」。逐项核验状态、许可差异与表注见[档案](archive.html)。

**外部审计与复现。** 开放数学协作网站 Shoal 的 goldbach-spectral-bridge 项目曾对 Our Proof 早期 1+2 代码（提交 e4aa0464）的 Section 4 数值与 Lean 补充材料开展公开审计（[issue #228](https://shoal.club/shoal/goldbach-spectral-bridge/issues/228)）：材料包含 16 个 .lean 文件（Lean 4.30.0）、certificates.json、cells-2019.csv（2,019 个 cell，43≤log N≤4600，最小余量 11896/10^9）及 SHA256SUMS。补充材料的 README 自述不证明表格数字界住真实筛和，因此它不是 Proposition 4.1 或 Theorem 4.2 的完整证明；这项审计属于开放社区的复现讨论，不是同行评审。

## 未竟的 1+1

- **强哥德巴赫猜想仍开放。** 1+4 与 1+3 在 Dirichlet GRH 条件下成立，平台队的 1+2 在 GRH 下覆盖大偶数并与 4×10^18 以下的数值验证衔接，Our Proof 的全范围 1+2 走显式筛法与数值证书；1+1.70、1+1.745928 与 1+1.69 是 1+1.x 的阶段性界；Linnik–Goldbach 结果在广义黎曼假设与所提高的区间矩界下条件成立。这些都不等于「1+1」。平台的积分与「会师」是协作的刻度，1+1 本身仍在远方。
- **形式化核验有边界。** 通过 Lean 核验的是给定形式化陈述与公理前提下的证明；若陈述不完整、依赖未形式化的解析输入，或证明只是相对公认结果，就需按论文与 README 的具体表述理解。静态守卫能拦下常见捷径，部分仓库的主定理也仍在补全。
- **核验与优先权靠公开记录。** 平台的提交记录、核验结果与排行榜都公开可查；arXiv 预印本、Zenodo 归档与 GitHub README 也由作者自行发布。1+2 的两条路线先后完成、最终会师，过程本身已记录在时间线与档案中。
- **资源与运营的可持续性。** 平台依赖参与者个人 GitHub 账号、API Token 与模型订阅额度，也依赖志愿者维护服务器与核验系统。我们正在探索长期资金、治理与数据留存方案，让这套众包协作能持续运转。
- **数字随统计时点变化。** 媒体数字各有截止时间（6.5 万用户与 6.5 万人次、3000 人与 3000 多个账号等），因此我们按来源分别记录。
- **本站是我们的记录。** 本站由 OurGoldbachProofs 维护，用于记录活动、呈现成果与索引公开材料；对学术结论的完整判断，请回到论文、Lean 代码与独立评审。

:::story 我们对未竟问题的思考
目前还没有人知道如何走到 1+1。11 月 29 日晚，中科院自动化所的满天星探索了 8 条可能路线，结果都撞上「奇偶性障碍」——筛法难以区分一个整数是奇数个还是偶数个素因子的乘积；他选择把失败记录公开出来，让后来者少走弯路。我们把这场活动看作一场「开始」而不是「终局」：我们的故事才刚刚开始；我们在活动介绍中写道，深切缅怀华罗庚先生和陈景润先生，并希望「从『为百万人的数学』走向『百万人一起做数学』」。
:::

## 相关公开来源

- [goldbach.tech：活动主页（2026-12-17 读取）](https://www.goldbach.tech/)
- [goldbach.tech：中文参与指南 join-zh.txt](https://www.goldbach.tech/join-zh.txt)
- [主仓库 CONTRIBUTING.md：Open Conjecture Platform](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md)
- [ProofMesh：分布式 AI 协作工具](https://proofmesh.goldbach.tech/)
- [知乎 AI Works：项目页 210995](https://www.zhihu.com/project/detail/210995)
- [中国科学报/科学网：报道与平台数据（2026-12-10）](https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm)
- [四川在线：两支青年团队借助 AI 推进哥德巴赫猜想研究（2026-12-16）](https://sichuan.scol.com.cn/ggxw/202612/83375565.html)
- [文汇报/上观新闻：报道（2026-12-10）](https://www.shobserver.cn/news/detail?id=1228006)
- [Goldbach-Proofs/goldbach-ci：自动化核验系统](https://github.com/Goldbach-Proofs/goldbach-ci)
- [Goldbach-Proofs/goldbach-proofs-cli：命令行客户端](https://github.com/Goldbach-Proofs/goldbach-proofs-cli)
- [Proofs and Prompts：We Need a Platform for AI-Assisted Mathematical Collaboration（2026-12-14）](https://proofsandprompts.com/2026/12/14/we-need-a-platform-for-ai-assisted-mathematical-collaboration/)
- [MiniMax：我们在哥德巴赫猜想中让M4成为国模最高分（2026-12-16）](https://www.minimax.cn/blog/m4-goldbach)
