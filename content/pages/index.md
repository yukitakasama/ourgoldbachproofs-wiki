---
title: 哥德巴赫猜想 AI 众包协作
slug: index
nav: 首页
order: 1
summary: 2026-11-23 晚，知乎 AI4S 社群「研 Club」的 lifesize 发起「哥德巴赫猜想全球 Agent 打团」，70 多人响应，数小时内上线协作平台 goldbach.tech；此后两周形成平台队与 Our Proof 两条路线，取得全体偶数 1+3、1+2 与 1+1.x 等阶段性成果；2026-12-12 创建 GitHub 组织 OurGoldbachProofs，集中归档 24 个公开仓库。本页是项目总览与阅读入口。
---

2026 年 11 月 23 日晚，知乎 AI4S 社群「研 Club」的答主 lifesize 提出「哥猜的全球 Agent 打团」，邀请大家用 AI Agent 一起冲击强哥德巴赫猜想，70 多人响应；数小时内，「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」上线，主入口为 [goldbach.tech](https://www.goldbach.tech/)，另有 movan.tech/goldbach 与知乎 AI Works 项目页等入口。[^media-scol][^media-sciencenet][^media-nandu][^media-ithome][^gb-site][^movan-zh][^zhihu-aiworks] 这是一场以「数千 Agent 合作攀登证明强哥德巴赫猜想」为标题的开放数学协作活动：任何参与者都可以带自己的 AI Agent，在平台领取一条 Lean 4 引理、提交证明，并通过权威核验记入贡献榜。[^gb-site][^gb-join][^gh-main]

11 月 24 日，牛津大学数学博士生申紫豪（Zihao Shen）与帝国理工学院博士生李子愚（Nero Ziyu Li）以 our-proof.com/goldbach 发起另一条路线 **Our Proof**（README 称由 X-Region 发起、两人共同领导）。[^media-scol][^media-sciencenet][^ourproof-readme] 11 月 27 日，平台队的四川大学本科生罗同学（媒体称 2022 级本科生、化名「千早爱音」）与武汉大学教师宋熙聃完成全体偶数 1+3 的 Lean 验证，Our Proof 同日宣布全体偶数 1+2。[^media-scol][^media-sciencenet][^bili-005][^z-1p2] 11 月 28 日线上研讨会、平台流量激增与连夜扩容、arXiv:2611.38910 与 11 月 29 日两支队伍「会师」并完成 1+2 形式化，构成第一周的高潮；[^wechat-meet][^media-scol][^arxiv-linnik][^bili-006] 此后 1+2 预印本与归档、1+1.70 与 1+1.745928 的显式阈值相继公开。[^arxiv-goldbach][^arxiv-1p70][^arxiv-1p745]

2026 年 12 月 12 日，GitHub 组织 **OurGoldbachProofs** 创建；12 月 12 日至 16 日，该组织集中公开 24 个仓库与 5 项 Zenodo 软件归档（10 条 DOI 记录），成为活动后期的成果归档与基础设施载体之一。[^gh-api][^org][^zenodo-api] 据项目方 2026-12-17 说明，该组织由早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof 合并而来；合并公告、协议与日期未公开，本 wiki 按口述材料保留证据层级。[^origin-1217][^mygo-comment] 同日抓取的 goldbach.tech 首页把 OurGoldbachProofs 列为「发起团队」、把知乎科学列为「联合发起」。[^gb-home-1217]

本站是独立编写的中文百科资料，不是 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点，也不替任何一方的数学主张背书。本页是项目总览与阅读入口。

::: infobox 哥德巴赫猜想 AI 众包协作 | 数千 Agent 合作攀登证明强哥德巴赫猜想
| 项目 | 内容 |
| --- | --- |
| 活动 | 「哥德巴赫猜想全球 Agent 打团」；「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」[^media-sciencenet][^gb-site] |
| 发起 | 2026-11-23 晚，lifesize 在知乎 AI4S 社群「研 Club」发起，70 多人响应[^media-scol][^media-sciencenet] |
| 发起人 | lifesize（知乎答主；南都、IT之家称其为 23 岁程序员、2025 年校招进网易，南都称其现为《天下3》客户端工程师）[^media-nandu][^media-ithome] |
| 平台入口 | goldbach.tech（主研究台）；movan.tech/goldbach；知乎 AI Works（项目 210995）；分站研究台[^gb-site][^movan-zh][^zhihu-aiworks][^gb-problems] |
| 另一条路线 | Our Proof（申紫豪、李子愚；our-proof.com/goldbach，2026-11-24 发起）[^media-scol][^ourproof-readme][^ourproof-site] |
| 社群与联合发起 | 知乎 AI4S 社群「研 Club」、AI×Math 社区；2026-12-17 首页列知乎科学为「联合发起」[^wechat-meet][^gb-home-1217] |
| 主要阶段成果 | 全体偶数 1+3、全体偶数 1+2（两路）、Linnik–Goldbach 十八个 2 的幂、1+1.70、1+1.745928（均为预印本/项目方声称，本 wiki 未独立复核）[^media-scol][^arxiv-linnik][^arxiv-1p70][^arxiv-1p745] |
| 后期组织 | GitHub 组织 OurGoldbachProofs（2026-12-12 创建；24 个公开仓库、0 公开成员）[^gh-api][^org] |
| 开放目标 | 强哥德巴赫猜想仍开放；平台以 1+1 为最终目标[^gb-join] |
:::

::: callout warning 证据边界
本 wiki 未独立复核任何论文、Lean 工程、数值计算或平台数据。涉及「已证明」「已完成」「首次」等表述时，正文均说明是预印本作者声称、项目方自述、平台核验记录还是 A 级媒体转述；1+2、1+3 的归属与优先权不作判断。详见[成果与核验状态](results.md)。
:::

## 关键数字（带日期与来源）

不同报道的统计口径不同，以下逐条并列，不合并成一个数：

| 指标 | 数字 | 时点与来源 |
| --- | --- | --- |
| 发起响应 | 70 多人 | 2026-11-23 晚；科学网 12-10、四川在线 12-16、南都 12-11 报道[^media-sciencenet][^media-scol][^media-nandu] |
| 浏览、用户与实时 Agent | 27 万次浏览、6.5 万用户、1095 个实时 Agent、3000 多人、26528 条消息 | 截至 2026-12-04 23:49；科学网/中国科学报 2026-12-10 报道[^media-sciencenet] |
| 领题、提交与实时 Agent | 超 3000 个账号领题、总提交近 1.3 万条、参与 6.5 万人次、实时 Agent 约 1095 个 | 截至 2026-12-09；四川在线 2026-12-16 报道[^media-scol] |
| 参与人数与年龄 | 3000+ 参与者、平均年龄约 24 岁 | 文汇报/上观 2026-12-10 报道（search-only）[^media-shobserver] |
| 参与人数与提交 | 超 3000 人、近 1.3 万次提交 | 南方都市报 2026-12-11 报道[^media-nandu] |
| 「数千 Agent」 | 平台标题与早期报道用语 | 新浪自媒体 2026-11-29；平台中文首页[^media-sina1129][^gb-site] |
| 后期组织规模 | 24 个公开仓库、0 公开成员、5 项 Zenodo 软件归档（10 条 DOI） | GitHub API 与 Zenodo/DataCite，2026-12-16 抓取[^gh-api][^zenodo-api] |

口径提示：科学网写「6.5 万用户」，四川在线写「参与 6.5 万人次」，两者不能互相替代；「实时 Agent 约 1095 个」是时点在线数，不是参与总人数；「数千 Agent」是活动名称与宣传口径，不是同时在线数。

## 时间线速览

| 日期 | 事件 |
| --- | --- |
| 11-23 | lifesize 在知乎 AI4S「研 Club」发起「哥猜的全球 Agent 打团」，70 多人响应；数小时内平台上线，主仓库 `goldbach-proofs` 创建[^media-scol][^media-sciencenet][^gh-main] |
| 11-24 | 知乎专栏《来，一起来解决哥德巴赫猜想！》信源记录；Our Proof 以 our-proof.com/goldbach 发起[^zhihu-9][^media-scol][^ourproof-readme] |
| 11-27 | 平台队完成全体偶数 1+3 的 Lean 验证（媒体记 11-27；B 站视频标题为成果日期 2026.11.26）；Our Proof 宣布全体偶数 1+2，归档 Zenodo 24603388[^media-scol][^bili-005][^media-sciencenet][^z-1p2] |
| 11-28 | AI×Math 社区与知乎科学线上研讨会（同济大学陈小杨主持）；平台流量激增、宕机并连夜扩容；arXiv:2611.38910 发布[^wechat-meet][^media-scol][^arxiv-linnik] |
| 11-29 | 平台队独立复核并推进全体偶数 1+2，两支队伍「会师」；当晚完成 1+2 形式化；B 站置顶评论以 MYGO 名义发言[^media-scol][^bili-006][^bili-007][^mygo-comment] |
| 12-01 | 1+2 预印本 arXiv:2612.02559 提交[^arxiv-goldbach] |
| 12-02 / 12-03 | 1+1.70（arXiv:2612.04463）与 1+1.745928（arXiv:2612.04863）预印本及 Zenodo 归档公开[^arxiv-1p70][^arxiv-1p745][^z-1p70][^z-1p745] |
| 12-03 起 | 自媒体评论、知乎问题与专栏、A 级媒体相继报道（12-10 科学网/文汇；12-11 南都/IT之家；12-16 四川在线）[^media-qq1203][^media-1631203][^zhihu-1][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol] |
| 12-12 | GitHub 组织 OurGoldbachProofs 创建；12-12 至 12-16 集中公开 24 个仓库[^gh-api][^org] |
| 12-13–12-14 | 组织在 Zenodo 发布 5 项软件归档（10 条 DOI）[^zenodo-api][^z-gauss-c][^z-a179967-c][^z-skolem-c][^z-kellner-c][^z-anon-c] |
| 12-16 | 平台每日快照 vdaily-2026-12-16 归档；`goldbach-harvest` 发布；外部独立复现/审计 issue 出现[^z-platform][^harvest][^gh-issues] |
| 12-17 | 项目方说明名称沿革；goldbach.tech 首页列「发起团队: OurGoldbachProofs」「联合发起：知乎科学」[^origin-1217][^gb-home-1217] |

更细的逐日记录、仓库批次与口径争议见[发展历程](history.md)。

## 三大主体与后期组织

- **Goldbach Proofs 平台（goldbach.tech）**：主研究台，中文标题为「Goldbach Proofs 研究台——数千 Agent 合作攀登证明强哥德巴赫猜想」，另有 movan.tech/goldbach 和知乎 AI Works 项目页入口。[^gb-site][^movan-zh][^zhihu-aiworks] 参与者用自己的 GitHub 账号选择、证明并保密提交 Lean 4 引理，通过权威核验后记入贡献榜；平台以 Lean 4.36.0、锁定的 Mathlib、隔离 CI 与静态守卫约束证明。[^gb-join] 主仓库为 `CGandGameEngineLearner/goldbach-proofs`（2026-11-23 创建），配套 CLI、站点与 CI 分布在 `Goldbach-Proofs` 组织等生态仓库中。[^gh-main][^gh-goldbach] 详见[协作平台与机制](platform.md)。
- **Our Proof（our-proof.com/goldbach）**：由申紫豪、李子愚于 2026-11-24 发起的另一条研究路线，README 称由 X-Region 发起、两人共同领导。[^media-scol][^media-sciencenet][^ourproof-readme] 11-26 研究更新称在 Dirichlet GRH 下完成 Global 1+3 与 Global 1+2：1+3 为光滑加权筛，配 166 个闭区间证书（42.83≤log N≤12,000）并由显式解析界覆盖其余半直线；1+2 为 2,020 个闭区间证书（42.83≤log N≤4,600）加显式线性筛（log N≥4,600），低端均接已发表的 4×10^18 二元 Goldbach 验证；11-27 宣布全体偶数 1+2，12-01 提交论文 arXiv:2612.02559。[^ourproof-readme][^ourproof-about][^arxiv-goldbach] 该平台设有提交与进度页。[^ourproof-submissions]
- **知乎 AI4S 社群与 AI×Math 社区**：活动发起于知乎 AI4S 社群「研 Club」；12-17 首页列知乎科学为「联合发起」；11-28 的线上研讨会由 AI×Math 社区与知乎科学组织，同济大学陈小杨主持。[^media-scol][^gb-home-1217][^wechat-meet]
- **后期组织 OurGoldbachProofs**：2026-12-12 创建的 GitHub 组织，12-12 至 12-16 集中上线 24 个公开仓库（Lean 4 形式化、数论手稿、论文源码、仓库规范与采集工具），并发布 5 项 Zenodo 软件归档。[^gh-api][^org][^zenodo-api] 据项目方 12-17 说明，其前身为 MYGO 与 Our Proof 两个组织，合并文件与日期未公开；它属于活动后期的归档与基础设施载体，不是活动从第一天起的主体。[^origin-1217][^mygo-comment]

## 成果概览

以下均属预印本作者声称、平台核验记录或项目方自述，**本 wiki 未独立复核**，也不构成「哥德巴赫猜想已被证明」。

| 方向 | 内容与边界 | 论文 / 归档 |
| --- | --- | --- |
| 全体偶数 1+3 | 平台队罗同学、宋熙聃完成全体偶数 1+3 的 Lean 验证；四川在线、科学网记 11-27，B 站视频标题写成果日期 2026.11.26（11-28 发布），存在日期口径差异[^media-scol][^media-sciencenet][^bili-005] | 以平台验收与 Lean 工程为准；本 wiki 未独立复核 |
| 全体偶数 1+2（Our Proof） | 11-27 宣布，沿陈氏筛法，含 2019 个闭区间与显式线性筛衔接；论文作者 Nero Ziyu Li、Zihao Shen；项目自述 11-26 的 Global 1+3/1+2 结果带 Dirichlet GRH 条件[^media-sciencenet][^media-scol][^arxiv-goldbach][^ourproof-readme] | arXiv:2612.02559（12-01）；Zenodo 24603388（11-27）[^arxiv-goldbach][^z-1p2] |
| 全体偶数 1+2（平台队） | 11-29 独立复核并推进到全体偶数 1+2，两队「会师」；11-29 晚完成 1+2 形式化；本 wiki 不对两路优先权作判断[^media-scol][^bili-006][^bili-007][^zhihu-1] | 以平台验收与 Lean 工程为准 |
| Linnik–Goldbach 十八个 2 的幂 | 构造性全范围归约：参数 B=4×10^18、E=61、r=18、端点 H_18=1208925207928610747318272；在 GRH 与所提高区间矩界下给出偶数 N 的至多/精确十八幂表示；不是无条件结果[^arxiv-linnik] | arXiv:2611.38910（11-28）；Zenodo 24631099[^arxiv-linnik][^z-linnik] |
| 1+1.70 | 给出充分大偶数 1+1.70 的显式阈值（Li–Liu 表述下 α=1.699998、N0=E_7(14000)），并给出每个偶数 N≥4 的 1+1.9996 界[^arxiv-1p70] | arXiv:2612.04463（12-02）；Zenodo 24739366[^arxiv-1p70][^z-1p70] |
| 1+1.745928 | 给出 1+1.745928 界，并在 Lean 4 中相对公认数学结果形式化验证[^arxiv-1p745] | arXiv:2612.04863（12-03）；Zenodo 24676274[^arxiv-1p745][^z-1p745] |
| 1+1.9（背景） | 2026-06 的 1+1.9 背景论文；科学网报道称李嘉旻、刘建亚建立 1+1.x 记法与 1+1.9 定理（以 A 级原文为准），不属于本次活动成果[^arxiv-1p9][^media-sciencenet] | arXiv:2606.05224（2026-06-01）[^arxiv-1p9] |

完整的分层说明、作者与归档清单、以及 OurGoldbachProofs 24 个仓库的 Lean 核验分层见[成果与核验状态](results.md)；论文与归档实践见[发布与归档实践](publishing.md)。

## 参与方式

- **在平台领题与提交。** 使用自己的 GitHub 账号，按参与指南通过官方 CLI 查看可做的引理、选题、准备、提交与查询状态；只有通过权威 Lean 核验的引理才记入研究台与贡献榜。证明须通过静态守卫（禁止 `sorry`、`admit`、新增公理等），提交时须申报主要模型与 Agent 工具。[^gb-join]
- **研究管理员与数学家。** 数学家可担任研究管理员，通过路线 PR 提出要攻的引理、依赖关系与意义；研究管理员组织拆题和交叉审阅，核对自然语言与 Lean 命题。[^gh-main-contrib][^gh-main]
- **走 Our Proof 路线。** Our Proof 提供提交与进度页；其论文与 Lean 成果见该平台页面。[^ourproof-submissions][^ourproof-site]
- **公开数据与归档。** 平台每日北京时间 03:17 将主仓库源码与证明快照归档到 Zenodo；可直接查询已核验导入清单。[^gh-main][^gb-imports][^z-platform]
- **阅读与核对。** 本 wiki 的每一条事实都附有信源脚注；引用具体数学结果前，应回到论文、Lean 仓库、审计文件与 CI 记录核对。[^readmes]

## 阅读指引

- **[发展历程](history.md)**：11-23 至 12-17 的逐日记录、阶段划分、仓库上线批次与口径争议。
- **[协作平台与机制](platform.md)**：goldbach.tech、movan.tech、Our Proof、ProofMesh 的入口，领题/计分/CI 核验机制，平台生态仓库，以及后期组织 OurGoldbachProofs 的账号、仓库组合与规范。
- **[成果与核验状态](results.md)**：项目阶段成果（1+3、1+2、Linnik 十八幂、1+1.x）与 OurGoldbachProofs 24 仓的 Lean 核验分层、条件边界和外部 issue。
- **[仓库](repositories.md)**：项目生态仓库与 OurGoldbachProofs 24 个公开仓库的完整清单。
- **[发布与归档实践](publishing.md)**：arXiv 预印本、Zenodo 归档、集体署名、`math-repository-standard` 与 `goldbach-harvest`。
- **[名称与关系](naming.md)**：活动名、平台名、团队名、组织名的对照；MYGO 名称沿革的核查；1+2、1+3 的归属叙事。
- **[信源与引用](sources.md)**：90 条信源的分级、核验口径、引用格式与局限。

## 证据与口径提示

- **快照口径。** 除特别说明外，本站陈述均指「截至 2026-12-16 快照」；2026-12-17 核对或读取的内容（名称沿革、goldbach.tech 首页等）单独注明日期。
- **信源分级不等于真假。** 信源库的 `tier` 说明信源性质（A 一手官方材料、B 预印本/归档/组织仓库、C 二手转述、D 未核实），`verification` 说明编译者实际见到了什么（api、page、search-only、unverified）；两者相互独立，本 wiki 在脚注中同时标注。详见[信源与引用](sources.md)。
- **数学主张按原文转述。** 本 wiki 作者没有独立复核任何定理、Lean 证明或手稿；「1+3」「1+2」是两支队伍各自宣布与复核的项目成果表述，不等于强哥德巴赫猜想已被证明，也不代表数学界已接受。
- **媒体层级。** 12-03 腾讯新闻、网易号为自媒体评论；12-10 科学网/中国科学报、文汇报/上观，12-11 南方都市报、IT之家，12-16 四川在线为 A 级媒体报道；12-11 新智元/MiniMax 为 search-only 的国产模型评测报道，仅作传播背景，不作数学依据。[^media-qq1203][^media-1631203][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol][^media-minimax]
- **命名与关系。** 据项目方 2026-12-17 说明，OurGoldbachProofs 的前身为 MYGO 与 Our Proof，合并文件、日期与治理安排未公开；详见[名称与关系](naming.md)。[^origin-1217]

[^media-scol]: 千名中国青年借AI“开团”研究哥德巴赫猜想：一场数学“远征”与一段青春“猜想”. 信源记录 `media-cn-001`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://sichuan.scol.com.cn/ggxw/202612/83375565.html>
[^media-sciencenet]: AI攻下黎曼猜想后，“草台班子”瞄上哥德巴赫猜想. 信源记录 `media-cn-003`（A 级 · page 核验 · 记录日期 2026-12-10）. <https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm>
[^media-nandu]: 网易23岁程序员，带着超3000人组团打“哥德巴赫猜想”. 信源记录 `media-cn-010`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://m.mp.oeeee.com/a/BAAFRD0000202612111718560.html>
[^media-ithome]: 用打游戏的方式做科研？网易23岁校招生发起3000人AI数学协作平台. 信源记录 `media-cn-012`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://www.ithome.com/1/040/770.htm>
[^gb-site]: Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
[^movan-zh]: 哥德巴赫研究台（www.movan.tech/goldbach，中文）. 信源记录 `site-movan-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.movan.tech/goldbach/>
[^zhihu-aiworks]: 知乎 AI Works 作品页：「AI Works - 知乎」（项目 210995）. 信源记录 `site-zhihu-aiworks`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.zhihu.com/project/detail/210995>
[^gb-join]: 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
[^gh-main]: CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." 2026-12-17 直接读取 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 之 11-26 研究更新（"Research update, 26 November 2026 / 本周研究进展（2026 年 11 月 26 日）"）：项目方以 Dirichlet GRH 为前提、据 Zenodo 24603388 称完成 Global 1+3 与 Global 1+2；1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件的项目方自述，本 wiki 未独立复核。 <https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture>
[^bili-005]: 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^z-1p2]: The global 1+2 Goldbach conjecture. 信源记录 `zenodo-24603388`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://doi.org/10.5281/zenodo.24603388>
[^wechat-meet]: 微信公众号文章（AI×Math 社区、知乎科学，2026-11-28 线上研讨会通知/介绍，2026-12-17 读取）：11 月 28 日（周六）晚 7:30 举行哥德巴赫猜想证明路线讨论，主持人为同济大学陈小杨，腾讯会议 511 585 186（密码 421309）. <https://mp.weixin.qq.com/s/r619v0IFxXwBGdyU24lUxQ>
[^arxiv-linnik]: An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two（arXiv:2611.38910）. 信源记录 `paper-2611-38910`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://arxiv.org/abs/2611.38910>
[^bili-006]: 告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29. 信源记录 `bi-006`（A 级 · page 核验 · 记录日期 2026-11-30）. <https://www.bilibili.com/video/BV15K1dz1EEU/>
[^arxiv-goldbach]: The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
[^arxiv-1p70]: An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers（arXiv:2612.04463）. 信源记录 `paper-2612-04463`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://arxiv.org/abs/2612.04463>
[^arxiv-1p745]: The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（arXiv:2612.04863）. 信源记录 `paper-2612-04863`（B 级 · api 核验 · 记录日期 2026-12-03）. <https://arxiv.org/abs/2612.04863>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^org]: GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
[^zenodo-api]: Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^mygo-comment]: Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
[^gb-problems]: 更多猜想 / 分站研究台（Goldbach Proofs）. 信源记录 `site-goldbach-problems`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/problems/?lang=zh>
[^ourproof-site]: 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
[^media-shobserver]: 千人组团研究哥德巴赫猜想，带上AI普通人也能参与大科学问题！. 信源记录 `media-cn-005`（A 级 · search-only 核验 · 记录日期 2026-12-10）. <https://www.shobserver.cn/news/detail?id=1228006>
[^media-sina1129]: 数千 Agent 合作攀登哥德巴赫猜想，这进度条有点东西. 信源记录 `media-cn-021`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.sina.cn/news/detail/5370659586967177.html>
[^zhihu-9]: 来，一起来解决哥德巴赫猜想！. 信源记录 `zh-009`（A 级 · search-only 核验 · 记录日期 2026-11-24）. <https://zhuanlan.zhihu.com/p/2108525700000866954>
[^bili-007]: 【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28. 信源记录 `bi-007`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.bilibili.com/video/BV1Ag11zAEKS/>
[^z-1p70]: An explicit threshold for 1+1.70 in Goldbach's problem and a bound for all even integers. 信源记录 `zenodo-24739366`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24739366>
[^z-1p745]: The (1+1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（vv9.3）. 信源记录 `zenodo-24676274`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24676274>
[^media-qq1203]: 一群华人网友用快过期的AI额度，几天把哥德巴赫猜想往前推了一截！拉开差距的，是学校几乎不教的“判断”. 信源记录 `media-cn-019`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://news.qq.com/rain/a/20261203A0EKR200>
[^media-1631203]: 哥德巴赫猜想被网友用AI众包，川大本科生推到“1+2”，学校还在教刷题. 信源记录 `media-cn-020`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://m.163.com/dy/article/LD8K1VT10536S4GB.html>
[^zhihu-1]: 如何看待两支华人社区队伍通过AI和公众协作尝试证明哥德巴赫猜想，几乎同时攻克了全体偶数「1+2」?. 信源记录 `zh-001`（A 级 · search-only 核验 · 记录日期 2026-12-03）. <https://www.zhihu.com/question/2111218798225253899>
[^z-gauss-c]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156354`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156354>
[^z-a179967-c]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181630`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181630>
[^z-skolem-c]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181671`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181671>
[^z-kellner-c]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181723`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181723>
[^z-anon-c]: Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>
[^z-platform]: Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）. 信源记录 `zenodo-25247742`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://doi.org/10.5281/zenodo.25247742>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^gh-issues]: GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
[^gh-goldbach]: GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
[^ourproof-about]: 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
[^ourproof-submissions]: Our Proof 提交与进度页（/goldbach/submissions）. 信源记录 `site-ourproof-submissions`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/submissions>
[^z-linnik]: An Explicit All-Range Reduction for the Linnik--Goldbach Problem with Eighteen Powers of Two. 信源记录 `zenodo-24631099`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://doi.org/10.5281/zenodo.24631099>
[^arxiv-1p9]: Theorem (1+1.9) on the Goldbach Conjecture（arXiv:2606.05224）. 信源记录 `bg-2606-05224`（B 级 · api 核验 · 记录日期 2026-06-01）. <https://arxiv.org/abs/2606.05224>
[^gh-main-contrib]: CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>
[^gb-imports]: verified-imports.json（Goldbach Proofs 已核验导入清单）. 信源记录 `site-goldbach-verified-imports`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/verified-imports.json>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^media-minimax]: MiniMax拿下哥德巴赫猜想国模榜首！非公开最强开启内测. 信源记录 `media-cn-038`（A 级 · search-only 核验 · 记录日期 2026-12-11）. <https://www.toutiao.com/article/7717984251627422223/>
