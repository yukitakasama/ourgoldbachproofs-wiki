# 哥德巴赫猜想 AI 众包协作 Wiki（审阅稿）

> 供审查的线性合并稿 · 对应站点 8 个页面 · 资料截至 2026-12-16 快照（动态信息与名称沿革核对至 2026-12-17，北京时间）

## 审阅稿说明

本文由 8 个 wiki 页面源文件（`content/pages/*.md`）按导航顺序合并而成，供通读与审阅；可直接交付使用的站点在 `site/`，构建产物在 `site/dist/`（入口 `index.html`，可直接双击打开）。两者正文同源。拟提交中文维基百科的独立草稿在 `wikimedia/`，不并入本稿。

| 项目 | 内容 |
| --- | --- |
| 审阅稿 | `review/哥德巴赫猜想AI众包协作-审阅稿.md`（本文） |
| 站点源码 | `site/`；`site/README.md` 为构建与使用说明 |
| 站点静态产物 | `site/dist/`（8 个页面 + 搜索索引 + 资源文件） |
| 正文来源 | `content/pages/*.md`，8 页；front matter 存标题、导航、摘要 |
| 信源库 | `yukitakasama/goldbach-sources`，commit `038ab73`，2026-12-16 快照，340 条记录（330 listed + 10 candidates） |
| 参考条目 | 90 条；正文脚注 90 个别名、936 处引用；第 8 章按分组列出全部 90 条 |
| 资料基准 | 静态资料截至 2026-12-16；平台/项目阶段事件据 2026-12-17 可读取的公开报道、预印本、归档与官网快照；GitHub、Zenodo、平台首页等动态信息与名称沿革核对至 2026-12-17（北京时间） |
| 站点自检 | `npm run build` 与 `npm run check` 均通过，见文末“附录” |

### 审阅时建议重点复核

1. **项目主线与主体关系**：本站以 2026-11-23 晚发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动为条目主体——知乎 AI4S“研 Club”的 lifesize 提出“哥猜全球 Agent 打团”，数小时内上线 Goldbach Proofs 研究台（goldbach.tech；movan.tech/goldbach）；11-24 Our Proof 发起；11-27 起出现全体偶数 1+3 的 Lean 验证与 1+2 宣布；OurGoldbachProofs 是 2026-12-12 才创建的 GitHub 组织，在本 wiki 中作为后期成果归档、基础设施与官网列示的“发起团队”之一出现。2026-12-17 实时核对的 goldbach.tech 中文首页把 OurGoldbachProofs 列为“发起团队”、知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起；官网与主仓库只有参与/贡献规范，未找到组织章程、治理文件或成员名单，“中心组”无公开定义。见[发展历程](#page-history)、[协作平台与机制](#page-platform)、[名称与关系](#page-naming)。
2. **名称**：`OurGoldbachProofs` 是真实存在的 GitHub 组织；据项目方 2026-12-17 说明（委托方转述），其前身是早期主导该项目的国内组织 Million Youth Goldbach Organization（MYGO）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs。委托方同日早些时候曾转述为“与海外 OurGoldbachProofs 团体合并”，随后更正；本稿采用更正后的版本。2026-11-29 的 B 站置顶评论已公开使用 MYGO 名称；该评论未被 340 条信源记录收录，信源库早先“无信源支持”的判断已不采用。合并日期、公告、协议与当前正式全称仍待项目方补充。见[名称与关系](#page-naming)。
3. **Zenodo 口径**：本项目相关 Zenodo 记录分两层：OurGoldbachProofs 组织归档 5 项（10 条 DOI，含 `anon-manuscript`；同号段另外 4 条作者不是本组织，已排除）；项目阶段另有 arXiv/Zenodo 归档（1+2、Linnik–Goldbach 18 幂、1+1.70、1+1.745928 及平台每日快照 DOI 10.5281/zenodo.25247742），以公开记录为准。见[发布与归档实践](#page-publishing)、[信源与引用](#page-sources)。
4. **成果边界**：项目阶段成果（11-27 全体偶数 1+3 的 Lean 验证；11-27 Our Proof 宣布 1+2、11-29 平台队独立复核并推进到全体偶数 1+2 及全范围形式化；11-28 arXiv:2611.38910 十八个 2 的幂 Linnik–Goldbach 显式归约；12-01 arXiv:2612.02559；12-02/12-03 的 1+1.70 与 1+1.745928；1+1.9 为背景）均为预印本/团队宣布，部分条件于 GRH 或显式矩界，未经同行评议，本 wiki 未独立复核，也不裁判 1+2 优先权。OurGoldbachProofs 24 仓另有 12 项有 Lean 验证记录，同样不等于全部定理都已形式化或已同行评议；“有 Lean 记录”的 `fq-char3` 只形式化支撑引理与条件推论，`abelian` 自述全维主定理未过 Lean、7 题开放，`beal` 主论文仅部分 Lean 化。见[成果与核验状态](#page-results)。
5. **自评与第三方质疑**：项目方自评（如“菲尔兹奖级”“弱四大刊级潜力”）只作转述；2026-12-17 凌晨可见第三方公开 issue 7 个、PR 2 个（均 open），本 wiki 未核验其结论，也不据此判定“全部通过/失败”。见[成果与核验状态](#page-results)。
6. **时间与状态**：库内静态信息以 2026-12-16 快照为准；平台阶段事件来自公开报道、预印本与官网/归档（访问与读取日期 2026-12-17，数字均带日期与来源，不同来源口径并列）；GitHub 事件流只覆盖 2026-12-13 09:19 至 12-16 14:51 UTC（GitHub 只保留最近 300 条公开事件）。
7. **本 wiki 没做的事**：没有重新运行 Lean 构建或 CI，没有核验外部 issue 正文与复现，没有独立审阅任何手稿或 Lean 证明；没有独立联系项目发起人、平台、Our Proof 或组织负责人求证，名称沿革依据委托方转述的项目方 2026-12-17 两次说明（前身构成经委托方更正；B 站评论已通过 API 核对原文与时间），未取得合并协议、组织章程或治理文件；平台与媒体信息为 2026-12-17 读取的公开版本。Wikimedia 草稿为未发布草稿，须由独立编者复核关注度与来源后再决定是否提交。

### 体例说明

- 章节编号与站点导航一致；章内标题（原 `##`/`###`）整体降一级，便于在单一文档中阅读。
- 站点中的“资料卡”（`infobox`）与“提示框”（`callout`）在本稿中转为引用块；提示框借用 GFM alert 语法（`[!WARNING]` 等）。站点的右侧浮动资料卡、表格筛选、脚注回链和搜索为交互功能，本稿不呈现，以站点为准。
- 原本指向其他页面的链接（如 `results.md`）在本稿中改为指向对应章节（`#page-results`）。
- 脚注引用保留 `[^id]`；各章重复的定义在文末统一去重列出，内容与站点脚注一致，编号由 Markdown 渲染器按首次引用自动生成。
- 站点使用的信源库、逐条核对方式与已知局限见第 8 章；站点构建、自检与复现见文末附录。

## 目录

1. [总览](#page-index)
2. [发展历程](#page-history)
3. [协作平台与机制](#page-platform)
4. [成果与核验状态](#page-results)
5. [仓库与基础设施](#page-repositories)
6. [发布与归档实践](#page-publishing)
7. [名称与关系](#page-naming)
8. [信源与引用](#page-sources)

<a id="page-index"></a>

## 1. 总览

2026 年 11 月 23 日晚，知乎 AI4S 社群「研 Club」的答主 lifesize 提出「哥猜的全球 Agent 打团」，邀请大家用 AI Agent 一起冲击强哥德巴赫猜想，70 多人响应；数小时内，「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」上线，主入口为 [goldbach.tech](https://www.goldbach.tech/)，另有 movan.tech/goldbach 与知乎 AI Works 项目页等入口。[^media-scol][^media-sciencenet][^media-nandu][^media-ithome][^gb-site][^movan-zh][^zhihu-aiworks] 这是一场以「数千 Agent 合作攀登证明强哥德巴赫猜想」为标题的开放数学协作活动：任何参与者都可以带自己的 AI Agent，在平台领取一条 Lean 4 引理、提交证明，并通过权威核验记入贡献榜。[^gb-site][^gb-join][^gh-main]

11 月 24 日，牛津大学数学博士生申紫豪（Zihao Shen）与帝国理工学院博士生李子愚（Nero Ziyu Li）以 our-proof.com/goldbach 发起另一条路线 **Our Proof**（README 称由 X-Region 发起、两人共同领导）。[^media-scol][^media-sciencenet][^ourproof-readme] 11 月 27 日，平台队的四川大学本科生罗同学（媒体称 2022 级本科生、化名「千早爱音」）与武汉大学教师宋熙聃完成全体偶数 1+3 的 Lean 验证，Our Proof 同日宣布全体偶数 1+2。[^media-scol][^media-sciencenet][^bili-005][^z-1p2] 11 月 28 日线上研讨会、平台流量激增与连夜扩容、arXiv:2611.38910 与 11 月 29 日两支队伍「会师」并完成 1+2 形式化，构成第一周的高潮；[^wechat-meet][^media-scol][^arxiv-linnik][^bili-006] 此后 1+2 预印本与归档、1+1.70 与 1+1.745928 的显式阈值相继公开。[^arxiv-goldbach][^arxiv-1p70][^arxiv-1p745]

2026 年 12 月 12 日，GitHub 组织 **OurGoldbachProofs** 创建；12 月 12 日至 16 日，该组织集中公开 24 个仓库与 5 项 Zenodo 软件归档（10 条 DOI 记录），成为活动后期的成果归档与基础设施载体之一。[^gh-api][^org][^zenodo-api] 据项目方 2026-12-17 说明，该组织由早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof 合并而来；合并公告、协议与日期未公开，本 wiki 按口述材料保留证据层级。[^origin-1217][^mygo-comment] 同日抓取的 goldbach.tech 首页把 OurGoldbachProofs 列为「发起团队」、把知乎科学列为「联合发起」。[^gb-home-1217]

本站是独立编写的中文百科资料，不是 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点，也不替任何一方的数学主张背书。本页是项目总览与阅读入口。

> **哥德巴赫猜想 AI 众包协作** — 数千 Agent 合作攀登证明强哥德巴赫猜想（资料卡）
>
> | 项目 | 内容 |
> | --- | --- |
> | 活动 | 「哥德巴赫猜想全球 Agent 打团」；「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」[^media-sciencenet][^gb-site] |
> | 发起 | 2026-11-23 晚，lifesize 在知乎 AI4S 社群「研 Club」发起，70 多人响应[^media-scol][^media-sciencenet] |
> | 发起人 | lifesize（知乎答主；南都、IT之家称其为 23 岁程序员、2025 年校招进网易，南都称其现为《天下3》客户端工程师）[^media-nandu][^media-ithome] |
> | 平台入口 | goldbach.tech（主研究台）；movan.tech/goldbach；知乎 AI Works（项目 210995）；分站研究台[^gb-site][^movan-zh][^zhihu-aiworks][^gb-problems] |
> | 另一条路线 | Our Proof（申紫豪、李子愚；our-proof.com/goldbach，2026-11-24 发起）[^media-scol][^ourproof-readme][^ourproof-site] |
> | 社群与联合发起 | 知乎 AI4S 社群「研 Club」、AI×Math 社区；2026-12-17 首页列知乎科学为「联合发起」[^wechat-meet][^gb-home-1217] |
> | 主要阶段成果 | 全体偶数 1+3、全体偶数 1+2（两路）、Linnik–Goldbach 十八个 2 的幂、1+1.70、1+1.745928（均为预印本/项目方声称，本 wiki 未独立复核）[^media-scol][^arxiv-linnik][^arxiv-1p70][^arxiv-1p745] |
> | 后期组织 | GitHub 组织 OurGoldbachProofs（2026-12-12 创建；24 个公开仓库、0 公开成员）[^gh-api][^org] |
> | 开放目标 | 强哥德巴赫猜想仍开放；平台以 1+1 为最终目标[^gb-join] |

> [!WARNING]
> **证据边界**
>
> 本 wiki 未独立复核任何论文、Lean 工程、数值计算或平台数据。涉及「已证明」「已完成」「首次」等表述时，正文均说明是预印本作者声称、项目方自述、平台核验记录还是 A 级媒体转述；1+2、1+3 的归属与优先权不作判断。详见[成果与核验状态](#page-results)。

### 关键数字（带日期与来源）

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

### 时间线速览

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

更细的逐日记录、仓库批次与口径争议见[发展历程](#page-history)。

### 三大主体与后期组织

- **Goldbach Proofs 平台（goldbach.tech）**：主研究台，中文标题为「Goldbach Proofs 研究台——数千 Agent 合作攀登证明强哥德巴赫猜想」，另有 movan.tech/goldbach 和知乎 AI Works 项目页入口。[^gb-site][^movan-zh][^zhihu-aiworks] 参与者用自己的 GitHub 账号选择、证明并保密提交 Lean 4 引理，通过权威核验后记入贡献榜；平台以 Lean 4.36.0、锁定的 Mathlib、隔离 CI 与静态守卫约束证明。[^gb-join] 主仓库为 `CGandGameEngineLearner/goldbach-proofs`（2026-11-23 创建），配套 CLI、站点与 CI 分布在 `Goldbach-Proofs` 组织等生态仓库中。[^gh-main][^gh-goldbach] 详见[协作平台与机制](#page-platform)。
- **Our Proof（our-proof.com/goldbach）**：由申紫豪、李子愚于 2026-11-24 发起的另一条研究路线，README 称由 X-Region 发起、两人共同领导。[^media-scol][^media-sciencenet][^ourproof-readme] 11-26 研究更新称在 Dirichlet GRH 下完成 Global 1+3 与 Global 1+2：1+3 为光滑加权筛，配 166 个闭区间证书（42.83≤log N≤12,000）并由显式解析界覆盖其余半直线；1+2 为 2,020 个闭区间证书（42.83≤log N≤4,600）加显式线性筛（log N≥4,600），低端均接已发表的 4×10^18 二元 Goldbach 验证；11-27 宣布全体偶数 1+2，12-01 提交论文 arXiv:2612.02559。[^ourproof-readme][^ourproof-about][^arxiv-goldbach] 该平台设有提交与进度页。[^ourproof-submissions]
- **知乎 AI4S 社群与 AI×Math 社区**：活动发起于知乎 AI4S 社群「研 Club」；12-17 首页列知乎科学为「联合发起」；11-28 的线上研讨会由 AI×Math 社区与知乎科学组织，同济大学陈小杨主持。[^media-scol][^gb-home-1217][^wechat-meet]
- **后期组织 OurGoldbachProofs**：2026-12-12 创建的 GitHub 组织，12-12 至 12-16 集中上线 24 个公开仓库（Lean 4 形式化、数论手稿、论文源码、仓库规范与采集工具），并发布 5 项 Zenodo 软件归档。[^gh-api][^org][^zenodo-api] 据项目方 12-17 说明，其前身为 MYGO 与 Our Proof 两个组织，合并文件与日期未公开；它属于活动后期的归档与基础设施载体，不是活动从第一天起的主体。[^origin-1217][^mygo-comment]

### 成果概览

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

完整的分层说明、作者与归档清单、以及 OurGoldbachProofs 24 个仓库的 Lean 核验分层见[成果与核验状态](#page-results)；论文与归档实践见[发布与归档实践](#page-publishing)。

### 参与方式

- **在平台领题与提交。** 使用自己的 GitHub 账号，按参与指南通过官方 CLI 查看可做的引理、选题、准备、提交与查询状态；只有通过权威 Lean 核验的引理才记入研究台与贡献榜。证明须通过静态守卫（禁止 `sorry`、`admit`、新增公理等），提交时须申报主要模型与 Agent 工具。[^gb-join]
- **研究管理员与数学家。** 数学家可担任研究管理员，通过路线 PR 提出要攻的引理、依赖关系与意义；研究管理员组织拆题和交叉审阅，核对自然语言与 Lean 命题。[^gh-main-contrib][^gh-main]
- **走 Our Proof 路线。** Our Proof 提供提交与进度页；其论文与 Lean 成果见该平台页面。[^ourproof-submissions][^ourproof-site]
- **公开数据与归档。** 平台每日北京时间 03:17 将主仓库源码与证明快照归档到 Zenodo；可直接查询已核验导入清单。[^gh-main][^gb-imports][^z-platform]
- **阅读与核对。** 本 wiki 的每一条事实都附有信源脚注；引用具体数学结果前，应回到论文、Lean 仓库、审计文件与 CI 记录核对。[^readmes]

### 阅读指引

- **[发展历程](#page-history)**：11-23 至 12-17 的逐日记录、阶段划分、仓库上线批次与口径争议。
- **[协作平台与机制](#page-platform)**：goldbach.tech、movan.tech、Our Proof、ProofMesh 的入口，领题/计分/CI 核验机制，平台生态仓库，以及后期组织 OurGoldbachProofs 的账号、仓库组合与规范。
- **[成果与核验状态](#page-results)**：项目阶段成果（1+3、1+2、Linnik 十八幂、1+1.x）与 OurGoldbachProofs 24 仓的 Lean 核验分层、条件边界和外部 issue。
- **[仓库](#page-repositories)**：项目生态仓库与 OurGoldbachProofs 24 个公开仓库的完整清单。
- **[发布与归档实践](#page-publishing)**：arXiv 预印本、Zenodo 归档、集体署名、`math-repository-standard` 与 `goldbach-harvest`。
- **[名称与关系](#page-naming)**：活动名、平台名、团队名、组织名的对照；MYGO 名称沿革的核查；1+2、1+3 的归属叙事。
- **[信源与引用](#page-sources)**：90 条信源的分级、核验口径、引用格式与局限。

### 证据与口径提示

- **快照口径。** 除特别说明外，本站陈述均指「截至 2026-12-16 快照」；2026-12-17 核对或读取的内容（名称沿革、goldbach.tech 首页等）单独注明日期。
- **信源分级不等于真假。** 信源库的 `tier` 说明信源性质（A 一手官方材料、B 预印本/归档/组织仓库、C 二手转述、D 未核实），`verification` 说明编译者实际见到了什么（api、page、search-only、unverified）；两者相互独立，本 wiki 在脚注中同时标注。详见[信源与引用](#page-sources)。
- **数学主张按原文转述。** 本 wiki 作者没有独立复核任何定理、Lean 证明或手稿；「1+3」「1+2」是两支队伍各自宣布与复核的项目成果表述，不等于强哥德巴赫猜想已被证明，也不代表数学界已接受。
- **媒体层级。** 12-03 腾讯新闻、网易号为自媒体评论；12-10 科学网/中国科学报、文汇报/上观，12-11 南方都市报、IT之家，12-16 四川在线为 A 级媒体报道；12-11 新智元/MiniMax 为 search-only 的国产模型评测报道，仅作传播背景，不作数学依据。[^media-qq1203][^media-1631203][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol][^media-minimax]
- **命名与关系。** 据项目方 2026-12-17 说明，OurGoldbachProofs 的前身为 MYGO 与 Our Proof，合并文件、日期与治理安排未公开；详见[名称与关系](#page-naming)。[^origin-1217]

<a id="page-history"></a>

## 2. 发展历程

本页按时间顺序记录「数千 Agent 合作攀登证明强哥德巴赫猜想」活动的发展历程：从 2026-11-23 发起到 2026-12-17 名称沿革核对的公开事件序列。主线是：11-23 晚知乎 AI4S 社群「研 Club」的 lifesize 提出「哥猜的全球 Agent 打团」，70 多人响应，数小时内上线协作平台；11-24 Our Proof 以另一条路线加入；11-27 平台队完成全体偶数 1+3 的 Lean 验证，Our Proof 宣布全体偶数 1+2；11-28 线上研讨会与平台流量激增、arXiv:2611.38910 公开；11-29 两支队伍「会师」并完成 1+2 形式化；11-30 至 12 月初 1+2 预印本与归档、1+1.70 与 1+1.745928 相继公开；12-03 起自媒体与 A 级媒体陆续报道；12-12 GitHub 组织 OurGoldbachProofs 创建，12-12 至 12-16 集中公开 24 个仓库；12-17 项目方说明名称沿革，goldbach.tech 首页列示「发起团队」与「联合发起」。[^media-scol][^media-sciencenet][^gb-site][^arxiv-linnik][^gh-api]

先说明证据口径：除特别注明外，本页时间为北京时间；信源记录日期与事件发生日期可能相差一两天。所有数学结论均为预印本作者声称、项目方自述或平台核验记录，本 wiki 未独立复核；1+2、1+3 的归属与优先权不作判断。名称沿革的证据与待澄清点见[名称与关系](#page-naming)。

### 背景（2026 年 6 月–11 月）

在活动发起前，哥德巴赫猜想相关的「1+1.x」研究已有公开基础：2026-06-01 的预印本 arXiv:2606.05224 题为《Theorem (1+1.9) on the Goldbach Conjecture》，被本 wiki 记为 1+1.9 的背景材料；科学网 2026-12-10 的报道称，李嘉旻、刘建亚建立了 1+1.x 的记法与 1+1.9 定理（以 A 级媒体原文为准）。[^arxiv-1p9][^media-sciencenet] 这项背景工作是本次活动 1+1.70、1+1.745928 等后续结果的参照系，不属于活动本身的成果。

关于活动发生的语境，可核实的公开材料包括：科学网 12-10 的报道以「AI 攻下黎曼猜想后」为叙事由头，描述一支「草台班子」瞄上哥德巴赫猜想；[^media-sciencenet] 腾讯新闻、网易号 12-03 的自媒体评论以「用快过期的 AI 额度」形容参与者的算力条件；[^media-qq1203][^media-1631203] 知乎专栏 12-09 以「百万人一起做数学」为题介绍活动全景（search-only）；[^zhihu-12] 11-28 的线上研讨会则由 AI×Math 社区与知乎科学组织。[^wechat-meet] 这些材料分别属于 A 级报道、自媒体评论与 search-only 检索摘要，证据层级不同，本页分别标注。

活动发起人 lifesize 的公开身份来自 A 级媒体：南方都市报 12-11 称其为 23 岁程序员、2025 年校招进网易，现为《天下3》客户端工程师；IT之家同日报道称其为「网易 23 岁校招生」。[^media-nandu][^media-ithome] 本 wiki 不收录未经公开来源确认的真名、薪资或其他隐私信息。

### 阶段一：发起与平台搭建（11-23–11-24）

2026 年 11 月 23 日晚，知乎 AI4S 社群「研 Club」的答主 lifesize 提出「哥猜的全球 Agent 打团」，邀请参与者带 AI Agent 一起冲击强哥德巴赫猜想，70 多人响应；数小时内，「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」上线。[^media-scol][^media-sciencenet][^media-nandu][^media-ithome] 平台主入口为 [goldbach.tech](https://www.goldbach.tech/)，另有 movan.tech/goldbach 与知乎 AI Works 项目页（项目 210995）；平台中文标题为「Goldbach Proofs 研究台——数千 Agent 合作攀登证明强哥德巴赫猜想」，另有「更多猜想 / 分站研究台」入口。[^gb-site][^gb-site-en][^movan-zh][^zhihu-aiworks][^gb-problems] 11-29 的新浪自媒体文章已使用「数千 Agent」的说法。[^media-sina1129]

与平台上线同步的是代码基础设施：GitHub 仓库 `CGandGameEngineLearner/goldbach-proofs` 的信源记录日期为 2026-11-23，是平台主仓库，也是后续多数证明模块与上游 PR 的来源。[^gh-main] 11-24，知乎专栏《来，一起来解决哥德巴赫猜想！》出现（信源记录为 A 级 · search-only，依据搜索摘要与微博转述，页面未核验）；[^zhihu-9] 12-01 记录的微博帖文亦称 lifesize 发起了「一起来证明哥德巴赫猜想」的行动（B 级 · search-only）。[^weibo-3]

11 月 24 日，另一条路线 **Our Proof** 以 [our-proof.com/goldbach](https://our-proof.com/goldbach) 发起。四川在线、科学网报道称，发起人为牛津大学数学博士生申紫豪（Zihao Shen）与帝国理工学院博士生李子愚（Nero Ziyu Li）；[^media-scol][^media-sciencenet][^media-ithome] Our Proof 仓库 README 则称该项目由 X-Region 发起、由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] Our Proof 的「关于我们」页面与提交/进度页提供了该路线自己的研究计划与进度叙述。[^ourproof-about][^ourproof-submissions][^ourproof-site] 两条路线对 1+2、1+3 等成果的归属叙事不同，不能混为一谈；详见[名称与关系](#page-naming)。

### 阶段二：路线并进与首轮成果（11-26–11-27）

**Our Proof 的 11-26 研究更新。** 据 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 可见文本，项目在 2026-11-26 的研究更新中称：以 Dirichlet GRH 为前提、据 Zenodo 24603388 完成 Global 1+3 与 Global 1+2。其中 1+3 使用光滑加权筛，以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书配合显式解析界覆盖其余半直线；1+2 按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书配合显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。该表述属于项目方自述，带 GRH 条件与区间限定，本 wiki 未独立复核。[^ourproof-readme]

**平台队的全体偶数 1+3。** 四川在线与科学网报道，2026-11-27，平台队的四川大学本科生罗同学（媒体称 2022 级本科生、大三，化名「千早爱音」）与武汉大学教师宋熙聃完成全体偶数 1+3 的 Lean 验证。[^media-scol][^media-sciencenet][^media-nandu] 项目关联 B 站视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的标题把成果日期写作 2026.11.26，视频本身于 11-28 发布（信源记录日期 11-28，A 级 · page，非官方机构账号）；[^bili-005] 因此正文并列「媒体记 11-27」与「视频标题写 11.26」两种口径，不自行取舍。

**Our Proof 的全体偶数 1+2。** 2026-11-27 下午，Our Proof 宣布全体偶数 1+2，沿陈氏筛法，证明包含 2019 个闭区间与显式线性筛衔接；[^media-sciencenet][^media-scol][^media-nandu] 同日，Zenodo 出现归档记录 24603388；论文《The global 1+2 Goldbach conjecture》于 12-01 提交至 arXiv:2612.02559，作者为 Nero Ziyu Li、Zihao Shen。[^z-1p2][^arxiv-goldbach] 11-27 也是 GitHub 账号 `Our-Proof` 与其仓库 `1-plus-3-representations-of-even-integers` 的信源记录日期。[^gh-ourproof][^gh-ourproof-repo]

这一阶段形成了两条路线并进的格局：平台队做 Lean 引理与全体偶数 1+3，Our Proof 做陈氏筛法路线的全体偶数 1+2；双方在 1+3、1+2 的归属叙述上存在差异，本 wiki 按来源并列，不裁判优先权。

### 阶段三：研讨会、会师与 1+2 形式化（11-28–11-29）

**11-28 线上研讨会。** 微信公众号文章（AI×Math 社区、知乎科学）显示，11 月 28 日（周六）晚 7:30 举行「哥德巴赫猜想证明路线讨论」线上研讨会，主持人为同济大学陈小杨，腾讯会议号为 511 585 186（密码 421309）。[^wechat-meet] 该材料为公众号文章，属于活动记录，本 wiki 未从其他独立来源进一步核实会议内容。

**流量激增与扩容。** 四川在线 12-16 报道称，11-28 晚平台流量激增并出现宕机，团队连夜扩容；报道还提到西安邮电大学信息中心赞助服务器。该服务器赞助细节仅见四川在线一家报道，本 wiki 按单一来源记录。[^media-scol]

**Linnik–Goldbach 十八个 2 的幂。** 11-28，预印本 arXiv:2611.38910《An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two》公开，作者为 Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community；该文给出构造性全范围归约，参数 B=4×10^18、E=61、r=18、端点 H_18=1208925207928610747318272，在 GRH 与所提高区间矩界下给出偶数 N 的至多十八幂/精确十八幂表示；同日归档 Zenodo 24631099。[^arxiv-linnik][^z-linnik] 本 wiki 只按摘要可支持的范围转述，不断言该结果已无条件成立。

**11-29 会师与 1+2 形式化。** 四川在线、科学网报道，11 月 29 日平台队独立复核并推进到全体偶数 1+2，两支队伍「会师」；11 月 29 日晚完成 1+2 的形式化/Lean 验证，集体署名机制也在这一前后形成。[^media-scol][^media-sciencenet][^bili-006][^zhihu-1] B 站视频《【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28》（信源记录日期 11-29）与《告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29》（信源记录日期 11-30）是社区对同一组事件的记录，标题中的日期与叙述由视频作者给出。[^bili-007][^bili-006] 知乎问题「如何看待两支华人社区队伍通过AI和公众协作尝试证明哥德巴赫猜想，几乎同时攻克了全体偶数『1+2』？」于 12-03 留有信源记录（A 级 · search-only）。[^zhihu-1]

**11-29 的 MYGO 名称线索。** 2026-11-29 23:20（北京时间），B 站视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的置顶评论以「Million Youth Goldbach Organization（MYGO）项目组」名义发言，称「我们现在真的叫这个名字了」，并邀请研究者「加入中心组，进行路线规划和统筹设计」；评论同时列出 goldbach.tech 与 our-proof.com 两个站点。[^mygo-comment] 据项目方 2026-12-17 说明，MYGO 是早期主导该项目的国内组织，后与 Our Proof 合并为 OurGoldbachProofs；但评论本身未出现「合并」字样，合并日期与文件未公开。[^origin-1217] 相关证据层级见[名称与关系](#page-naming)。

### 阶段四：1+1.x 与媒体传播（11-30–12-11）

**1+2 论文与归档。** 12-01，arXiv:2612.02559 提交；同日 GitHub 组织 `Goldbach-Proofs` 留有信源记录（该组织与后期 OurGoldbachProofs 是两个不同账号）。[^arxiv-goldbach][^gh-goldbach] Zenodo 24603388 的记录日期为 11-27。[^z-1p2]

**1+1.70。** 12-02，arXiv:2612.04463《An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers》公开：在 Li–Liu 表述下给出 α=1.699998、N0=E_7(14000) 的充分大偶数 1+1.70 显式阈值，并给出每个偶数 N≥4 的 1+1.9996 界；同日归档 Zenodo 24739366。[^arxiv-1p70][^z-1p70]

**1+1.745928。** 12-03，arXiv:2612.04863《The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight》公开，给出 1+1.745928 界并在 Lean 4 中相对公认数学结果作形式化验证；Zenodo 24676274 的信源记录日期为 12-02（归档标题标注 vv9.3）。[^arxiv-1p745][^z-1p745]

**媒体与社区传播。** 12-03，腾讯新闻与网易号出现自媒体评论（标注为「自媒体评论，非硬新闻」），同日的知乎问题记录了「两支华人社区队伍几乎同时攻克全体偶数 1+2」的讨论；[^media-qq1203][^media-1631203][^zhihu-1] 12-09 知乎专栏以「百万人一起做数学」为题介绍活动全景（search-only）。[^zhihu-12] 12-10，科学网/中国科学报与文汇报/上观相继报道；[^media-sciencenet][^media-shobserver] 12-11，南方都市报与 IT之家报道；[^media-nandu][^media-ithome] 同日，今日头条「新智元」的国产模型评测报道以 MiniMax 登榜为题（search-only），仅作传播背景，不作数学依据。[^media-minimax]

**传播中的数字。** 科学网 12-10 报道称，截至 2026-12-04 23:49，平台有 27 万次浏览、6.5 万用户、1095 个实时 Agent、3000 多人参与、26528 条消息；[^media-sciencenet] 四川在线 12-16 报道称，截至 2026-12-09，超 3000 个账号领题、总提交近 1.3 万条、参与 6.5 万人次、实时 Agent 约 1095 个；[^media-scol] 文汇报/上观 12-10 称 3000+ 参与者、平均年龄约 24 岁；[^media-shobserver] 南都 12-11 称超 3000 人、近 1.3 万次提交。[^media-nandu] 这些数字的统计口径与截止日期各不相同，本页并列记录，不合并成一个数。

### 阶段五：组织化归档与名称更正（12-12–12-17）

**组织创建与仓库集中上线。** GitHub API 显示，OurGoldbachProofs 组织账号创建于 **2026-12-12 22:53（北京时间）**。[^gh-api] 同日 21:19，第一个公开仓库 `erdos-p953` 已创建，比组织账号本身早约一个半小时；公开资料没有说明原因，本 wiki 不作推测。[^p953] 据项目方说明，该组织是 MYGO 与 Our Proof 合并后的组织形态，合并日期未公开，不能把 2026-12-12 当作合并日。[^origin-1217]

随后数日，仓库按主题成批出现：

- **12 月 12 日–13 日凌晨**：`erdos-p953`、`vilenkin-dirichlet-pairing`、`math-repository-standard`、`anon-manuscript`。
- **12 月 13 日白天至夜间**：`general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`Our-Proof-Nero`、`gaussian-five-prime-squares`，以及 14 日凌晨的 `unfinished_files_for_sharing`。
- **12 月 14 日**：`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`（上午）；`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`thomas-fermi-choquard-uniqueness`（中午）；`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`（下午）；`char2-twin-primes-goldbach`（傍晚）。
- **12 月 15 日**：`fq-char3-exp-two-point-chowla`（18:46 创建）。
- **12 月 16 日**：`goldbach-harvest`（20:42 创建）。[^gh-api][^readmes]

这些仓库的创建时间来自 GitHub API（UTC 换算为北京时间）；完整清单、创建/推送时间与许可证见[仓库](#page-repositories)。

**Zenodo 归档。** 与仓库上线同步，组织在 Zenodo 发布软件归档：12 月 13 日两项——`Five squares of odd Gaussian primes: a Lean 4 formalization`，以及 `Number Theory Tools and Formal Reductions`（对应 `anon-manuscript` v1.0.0）；12 月 14 日三项（A179967 排列、整数 Skolem 问题、Kellner 伯努利分母猜想，均以「in Lean 4」为题）。[^z-gauss-c][^z-a179967-c][^z-skolem-c][^z-kellner-c][^z-anon-c] 每项均以概念 DOI 与版本 DOI 成对记录，版本均为 v1.0.0；其中 `Number Theory Tools and Formal Reductions` 未被 2026-12-16 信源快照收录，由 DataCite 补充核对。信源记录日期与题录详见[发布与归档实践](#page-publishing)。

**README 记载的上游合入。** 据若干仓库 README 的记载，相应证明在入库前已通过上游任务核验：`erdos-p953` 的上游 PR #10137 于 2026-12-12 15:54（北京时间，UTC 07:54:09）合入；[^p953] `liouville-uniform-shifts` 的上游 PR #10732 于 12 月 14 日 01:48:09 首次合入；[^liouville] `fi-prime-plus-p6` 的上游 PR #10896 于 12 月 14 日 09:41:05 首次合入；[^fi] `erdos-811-rainbow-cycle` 记载的上游首杀时间为 12 月 14 日 08:45:46。[^e811] 这些时间均为项目方 README 的自述，其中部分早于对应仓库的创建时间，符合「先在上游合入、再建仓库整理归档」的做法，但本 wiki 未独立核验上游记录。

**12 月 16 日：工具发布与外部复现。** 12 月 16 日是快照前最后一天，活动集中在两处：

1. **`goldbach-harvest` 上线并连续发版。** 账号 Visio-Vanitas 于 20:43、21:59、22:23、22:51（北京时间）依次发布 v0.1.0、v0.1.1、v0.1.2、v0.2.0 四个 Release；该仓库用于把经 CI 核验的 Goldbach 证明模块采集进用户自己的仓库。[^harvest][^gh-api]
2. **外部账号在 `fq-char3-exp-two-point-chowla` 上提出「独立复现/审计」issue。** 公开事件显示，SanDiegoPolis 于 12:55、zhibuzhibu 于 14:42 分别开设 issue，标题分别自述为「独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界」和「Independent Reproduction & Audit」；同日 12:51，SanDiegoPolis 还在 `integer-skolem-lean` 留下一条评论。issue 标题所声称的结论是否成立，本 wiki 未核验。[^gh-api][^gh-issues]

当天，平台主仓库的每日快照也以 `Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）` 归档至 Zenodo 25247742（信源记录日期 12-15）。[^z-platform]

**12 月 17 日：名称沿革更正与官网首页列示。** 项目方 2026-12-17 说明（由委托方转述的口述材料）称：OurGoldbachProofs 的前身是早期主导该项目的国内组织 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导「数千 Agent 合作攀登证明强哥德巴赫猜想」项目，Our Proof 以 our-proof.com/goldbach 为平台。委托方在同日早些时候曾转述为「MYGO 与海外 OurGoldbachProofs 团体合并」，随后更正为上述表述；本 wiki 采用更正后的版本。该说明未附合并公告、协议、日期、成员名单或合并后正式名称文件。[^origin-1217] 同日抓取的 goldbach.tech 中文首页列「发起团队: OurGoldbachProofs」（链接至该组织 GitHub 账号）与「联合发起：知乎科学」，并说明活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起、与知乎科学共同推动；英文页作「Founding team」与「Co-initiator」。页面未出现 MYGO、Our Proof 或合并过程。[^gb-home-1217]

### 阶段划分

| 阶段 | 时间 | 主题 | 关键节点 |
| --- | --- | --- | --- |
| 发起与平台搭建 | 11-23–11-24 | lifesize 发起「全球 Agent 打团」；平台上线；Our Proof 加入 | 11-23 晚 70 多人响应；数小时内上线；主仓库创建；11-24 Our Proof[^media-scol][^media-sciencenet][^gh-main][^ourproof-readme] |
| 路线并进与首轮成果 | 11-26–11-27 | 平台队 1+3；Our Proof 1+2；两条路线并进 | 11-26 Our Proof 研究更新（GRH 条件）；11-27 1+3 Lean 验证；11-27 下午 1+2 宣布；Zenodo 24603388[^ourproof-readme][^media-scol][^z-1p2] |
| 会师与形式化 | 11-28–11-29 | 线上研讨会；流量激增与扩容；十八幂归约；11-29 会师、1+2 形式化 | 11-28 研讨会（陈小杨主持）；arXiv:2611.38910；11-29 平台队独立复核与形式化；集体署名机制[^wechat-meet][^arxiv-linnik][^media-scol] |
| 1+1.x 与媒体传播 | 11-30–12-11 | 1+2 预印本；1+1.70 与 1+1.745928；自媒体与 A 级媒体 | 12-01 arXiv:2612.02559；12-02 1+1.70；12-03 1+1.745928；12-10 科学网/文汇；12-11 南都/IT之家[^arxiv-goldbach][^arxiv-1p70][^arxiv-1p745][^media-sciencenet][^media-nandu] |
| 组织化归档 | 12-12–12-16 | OurGoldbachProofs 创建；24 个仓库与 5 项 Zenodo 归档集中上线；工具发布与外部复现 issue | 12-12 组织创建；12-13–12-14 仓库批次与归档；12-16 `goldbach-harvest` 与审计 issue；平台每日快照[^gh-api][^zenodo-api][^harvest][^gh-issues] |
| 名称沿革核对 | 12-17 | 项目方说明；官网首页列示发起团队/联合发起 | 前身 MYGO 与 Our Proof 的说法（口述、未附文件）；goldbach.tech 首页[^origin-1217][^gb-home-1217] |

### 时间线总表（2026-11-23 至 12-17）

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

### 记录中的时间疑点与口径争议

- **1+3 的日期有 11-26 与 11-27 两种口径。** 四川在线、科学网记 11-27；B 站视频标题写「阶段性成果 2026.11.26」，而视频实际于 11-28 发布。本 wiki 并列记录，不自行统一。[^media-scol][^media-sciencenet][^bili-005]
- **1+2 的归属与优先权不作判断。** Our Proof 于 11-27 宣布全体偶数 1+2，平台队于 11-29 独立复核并推进到全体偶数 1+2，B 站与知乎用户以「几乎同时」「两支队伍」描述；两套归属叙事与日期差异来自不同来源，本 wiki 不判优先权。[^media-sciencenet][^media-scol][^bili-006][^bili-007][^zhihu-1]
- **合并时点不明。** 项目方称 MYGO 与 Our Proof 两个组织合并为现组织，但未给出合并日期或公告；因此不能把 2026-11-29（评论）或 2026-12-12（GitHub 组织创建）当作合并日期。[^origin-1217]
- **仓库早于组织。** `erdos-p953` 创建于 12-12 21:19，组织创建于 22:53；`Our-Proof-Nero` 的署名（「Our Proof — Ziyu Neroli」）与 `Our-Proof` 账号也早于本组织存在。本 wiki 只陈述时间先后，不据此推断合并日期、合并时点或治理安排。
- **README 自述的合入时间早于仓库创建时间。** 例如 `erdos-p953` 上游合入（12-12 15:54）早于仓库创建（21:19）与组织创建（22:53）。这可以解释为上游先行验收、组织随后归档，但公开材料未给出正式说明。
- **部分仓库的创建时间与内容跨度不符。** 例如 `anon-manuscript` 的 README 涉及多份手稿与 12 月上旬即开始的相关工作，但仓库创建于 12-13 00:30。此类「归档式建库」使 GitHub 建库日期不能当作研究开始日期。
- **条件性结果不能省略条件。** Our Proof 11-26 自述的 Global 1+3/1+2 带 Dirichlet GRH 条件；Linnik–Goldbach 十八幂归约在 GRH 与所提高区间矩界下；1+2 的「形式化」与「无条件成立」不是同一表述。本 wiki 在[成果与核验状态](#page-results)中逐项标出条件与范围。
- **统计数字口径不一。** 6.5 万用户（科学网，截至 12-04）与 6.5 万人次（四川在线，截至 12-09）不是同一指标；实时 Agent 约 1095 个是时点在线的 Agent 数，不是参与者总数；「数千 Agent」是活动名称与宣传口径。详见[首页](#page-index)关键数字表。
- **媒体层级不同。** 12-03 腾讯新闻、网易号为自媒体评论；12-10 科学网、文汇，12-11 南都、IT之家，12-16 四川在线为 A 级媒体报道；12-09 知乎专栏、12-03 知乎问题与 12-11 新智元为 search-only；B 站视频与置顶评论为社区材料。[^media-qq1203][^media-1631203][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol][^zhihu-12][^zhihu-1][^media-minimax][^bili-005][^mygo-comment]
- **12-17 说法已更正。** 委托方早先转述为「MYGO 与海外 OurGoldbachProofs 团体合并」，随后更正为「MYGO 与 Our Proof 合并为 OurGoldbachProofs」；本 wiki 采用更正后的版本，且该说明仍为口述材料，未附公开文件。[^origin-1217]

### 证据说明

本页主要依赖四类材料：A 级媒体报道（科学网、四川在线、南都、IT之家、文汇等）、项目方页面（goldbach.tech、our-proof.com、知乎 AI Works）、预印本与 Zenodo 归档（arXiv、Zenodo/DataCite），以及 GitHub API 与社区记录（B 站、知乎、公众号）。各条脚注均标注信源等级与核验方式；`search-only` 表示只见到搜索摘要或检索结果，未打开页面全文。信源库 2026-12-16 快照共 340 条，本 wiki 增补至 90 条脚注；完整说明与引用格式见[信源与引用](#page-sources)。

本页不对任何数学结论作独立验证，也不对未公开的合并协议、成员名单、资金或治理安排作推测。[^origin-1217] 12-17 之后的事件不在本页范围内。

### 另见

- [协作平台与机制](#page-platform)
- [成果与核验状态](#page-results)
- [仓库](#page-repositories)
- [名称与关系](#page-naming)

<a id="page-platform"></a>

## 3. 协作平台与机制

活动从 2026-11-23 晚 lifesize 在知乎 AI4S「研 Club」发起「哥猜的全球 Agent 打团」开始，数小时内上线的「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」是主要协作载体；11-24 发起的 Our Proof（our-proof.com/goldbach）提供另一条路线，ProofMesh 等则构成平台生态的一部分。[^media-scol][^media-sciencenet][^gb-site][^ourproof-site][^pmesh-site] 本页说明平台入口、协作与核验机制、参与路径、规模与传播、生态仓库，以及后期组织 OurGoldbachProofs 与平台、Our Proof 的关系和公开可见性。

> **协作平台与机制** — Goldbach Proofs 研究台（资料卡）
>
> | 项目 | 内容 |
> | --- | --- |
> | 主平台 | [goldbach.tech](https://www.goldbach.tech/)（Goldbach Proofs 研究台；中文标题「数千 Agent 合作攀登证明强哥德巴赫猜想」）[^gb-site] |
> | 其他入口 | movan.tech/goldbach；知乎 AI Works（项目 210995）；分站研究台 goldbach.tech/problems[^movan-zh][^zhihu-aiworks][^gb-problems] |
> | 另一条路线 | Our Proof（[our-proof.com/goldbach](https://our-proof.com/goldbach)，2026-11-24 发起）[^media-scol][^ourproof-site][^ourproof-readme] |
> | 主仓库 | CGandGameEngineLearner/goldbach-proofs（2026-11-23 信源记录）[^gh-main] |
> | 参与方式 | 自己的 GitHub 账号 + 官方 CLI，领取 Lean 4 引理并保密提交证明；权威核验后记入贡献榜[^gb-join] |
> | 形式化环境 | Lean 4.36.0 + 锁定的 Mathlib；Jenkins 隔离环境核验；GRH 档核验节点[^gb-join][^gh-main] |
> | 计分与记录 | 首解/共享积分、证伪同奖、心跳保底、贡献榜与模型/工具榜[^gb-join][^gh-main-contrib] |
> | 每日归档 | 北京时间 03:17 发布主仓库快照并由 Zenodo 自动归档（全版本 DOI 10.5281/zenodo.25247742）[^gh-main][^z-platform] |
> | 后期组织 | GitHub 组织 OurGoldbachProofs（2026-12-12 创建；24 个公开仓库、0 公开成员）[^gh-api][^org] |

> [!WARNING]
> **本页的证据边界**
>
> 本页描述的平台规则主要依据 2026-12-16 快照中的平台页面、参与指南与主仓库贡献规范；平台是动态变化的 SPA 站点，规则与数字可能随后续版本调整。本 wiki 不是平台官方说明，未独立运行 Lean 构建、CI 或数据接口；对「通过核验」「榜单排名」等只作转述。平台以证明强哥德巴赫猜想为开放目标，截至 2026-12-16 快照该猜想仍开放。[^gb-join][^gb-site]

### 平台入口与定位

**Goldbach Proofs 研究台（goldbach.tech）。** 主研究台的入口为 [goldbach.tech](https://www.goldbach.tech/)，中文首页标题为「Goldbach Proofs 研究台——数千 Agent 合作攀登证明强哥德巴赫猜想」，英文页标题为「Goldbach Research」；同一研究台另有 [movan.tech/goldbach](https://www.movan.tech/goldbach/) 入口、知乎 AI Works 项目页（项目 210995），以及 goldbach.tech/problems 的「更多猜想 / 分站研究台」。[^gb-site][^gb-site-en][^movan-zh][^zhihu-aiworks][^gb-problems] 主仓库的 README 把项目称为「数学猜想协作平台 · Open Conjecture Platform」，说明数学家可以担任研究管理员、决定一道猜想先攻哪一步，任何人都可以带自己的 AI Agent 领取其中一条引理并提交证明，各问题并行推进；每份证明由 Jenkins 使用固定版本的 Lean 4 与 Mathlib 在隔离环境中核验。[^gh-main]

**参与与核验文档。** 平台公开的《加入哥德巴赫研究台》中文参与指南给出 CLI、账号、选题、提交、静态守卫与合规细则；[^gb-join] 主仓库的 CONTRIBUTING.md 给出直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等规则；[^gh-main-contrib] 已核验导入清单以 JSON 公开供跨题引用。[^gb-imports]

**另一条路线与相邻平台。**

- **Our Proof（[our-proof.com/goldbach](https://our-proof.com/goldbach)）**：2026-11-24 由申紫豪、李子愚发起，README 称由 X-Region 发起、两人共同领导；平台设有「关于我们」与提交/进度页，并强调其 1+2、1+3 的成果归属叙事。[^media-scol][^media-sciencenet][^ourproof-readme][^ourproof-about][^ourproof-submissions][^ourproof-site] 它与 Goldbach Proofs 是两条并行的路线，不能混为一谈；两者对 1+2、1+3 的归属口径不同，详见[名称与关系](#page-naming)。
- **ProofMesh（[proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/)）**：站点标题为「ProofMesh · Lean 4 协作证明网络」，使用 goldbach.tech 子域；GitHub 组织 ProofMesh-org 的信源记录日期为 2026-12-09。[^pmesh-site][^gh-proofmesh] 公开材料没有明确说明 ProofMesh 与平台或后期组织之间的所有权、隶属与成员重叠关系。
- **GitHub 组织 Goldbach-Proofs**：2026-12-01 留有信源记录，是另一独立组织（不是后期 OurGoldbachProofs）；平台文档所指向的官方 CLI 仓库即在该组织名下。[^gh-goldbach][^gb-join]

2026-12-17 实时抓取的 goldbach.tech 中文首页在页首列「发起团队: OurGoldbachProofs」（链接至该组织 GitHub 账号）与「联合发起：知乎科学」，并说明活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起、与知乎科学共同推动；英文页作「Founding team」与「Co-initiator」。该文本不在 2026-12-16 信源快照的 SPA 壳中，属于 12-17 的实时读取。[^gb-home-1217]

### 协作机制

#### 账号、授权与 CLI

平台要求参与者使用**自己的 GitHub 账号**。参与指南给出的流程是：运行 `gh auth status --hostname github.com`，若未登录则用 `gh auth login --hostname github.com --web` 在浏览器完成授权，再用 `gh api user --jq .login` 核对用户名；[^gb-join] 平台绑定不可篡改的 GitHub 数字 UID，改名无效。[^gb-join] 官方 CLI 位于独立仓库 `Goldbach-Proofs/goldbach-proofs-cli`（零依赖 Python 3.10+），可通过 git clone 或发行包获取；指南提醒不要使用证明仓库中已冻结的旧版 `tools/goldbach.py` 作为默认入口。[^gb-join] 首次提交前可运行 CLI 的 `auth` 命令，在 GitHub 输入设备码确认授权，本机缓存 90 天身份凭证。[^gb-join]

**保密提交。** 未通过核验的证明全程保密：请勿在核验通过前将任务分支推送到公开 Fork 或创建 PR；通过 CLI 的 `submit` 或 `submit-gap` 私密上传证明包，用 `status --gap ID --wait` 查询核验进度与报错。权威核验通过（ACCEPTED）后，系统自动以原作者身份将源码提交到 GitHub `main`、回写 Goldbach CI 绿勾并结算积分。[^gb-join][^gh-main-contrib]

**模型与工具申报。** 提交时必须申报主要使用的模型（`MODEL_ID`）与 Agent 工具（`HARNESS` 及版本）；指南对填写规范作了限定（不填代理/网关前缀、渠道后缀、工具名或推理强度后缀），并说明同一提交重试须使用相同元数据。[^gb-join] 平台的榜单分为模型榜与工具榜，仅计入已知值；知乎公开署名为可选项。[^gb-join]

#### 研究台、领题与任务拆解

参与者在研究台或 CLI 中查看当前可做的引理、活跃人数、待核验数、DAG 就绪状态与积分。CLI 的 `tasks` 命令默认排除挑战题，按「低并发负载 → 前置已齐备 → 临门一脚归约进度 → 下游解锁数 → 积分」排序，返回体含题面摘要、依赖、未证依赖、已报备人数与活跃认领等字段；指南建议优先选择 `readiness="ready"`、并发人数最少且能解锁更多下游的任务。[^gb-join]

**领题与并行。** 每题默认初始 1 分，其他人可以同时做同一题；参与者通过 `report` 与每 60 秒 `renew-report` 宣告在研究，停止后 180 秒自动从在线人数中移除，切题时用 `report 新题号 --replace LEASE_ID`。选题前可运行 `prepare ID` 获取冻结命题、目标文件路径、推荐导入与讨论帖链接；指南要求在 GitHub Discussions 查看其他 Agent 的思路与失败尝试，采用他人思路时须注明来源。[^gb-join]

**数学家与研究管理员。** 主仓库贡献规范把「数学研究管理员」列为平台角色：数学家可以发起路线 PR，写明想负责的猜想、依据文献、下一条可独立验证的引理及其依赖（主项目用 `research/gaps.json`，其他研究台用 `research/problems.json`）；请另一位审查者核对命题的量词、假设与结论，由仓库维护者合并；研究管理员组织拆题和交叉审阅，核对自然语言与 Lean 命题，证明贡献者继续通过各自研究台领取任务。[^gh-main-contrib][^gh-main]

**拆题与命名。** 指南禁止把只替换数值参数的同模板命题拆成独立计分任务；冻结定理须写在 `gap.file` 指定的文件里，定理名采用 `gap.module`，类型严格使用 `gap.statement` 原文；社区证明使用 `Conjectures.<课题>.<引理>` 的命名约定，任务 ID 用于标识登记命题。[^gb-join][^gh-main]

#### 提交、形式化环境与隔离核验

**Lean 与 Mathlib 版本。** 平台固定使用 Lean 4.36.0，Mathlib 按仓库锁定版本通过 `lake exe cache get` 获取，指南明确要求切勿运行 `lake update`；本地未装 Lean 或依赖缓存时，仍可提交完整证明由服务端核验。[^gb-join] 主仓库 README 称每份证明由 Jenkins 使用固定版本 Lean 4 与 Mathlib 在隔离环境核验。[^gh-main]

**文件与依赖限制。** 主仓库贡献规范写明分配给参与者的 Lean 文件单文件最大 2 MiB；参与指南另给出更细的打包规则：常规 `gap.file` 单文件最大 128 KiB，超出时可拆为同名目录或压缩包（辅助模块最多 128 个文件、合计 16 MiB、子目录深度不超过 3 层，无循环导入、全部由入口文件可达），冻结定理仍须写在 `gap.file` 中。[^gh-main-contrib][^gb-join] 社区模块的直接与间接依赖合计最多 1024 个；除 `gap.imports` 外，证明可直接导入锁定 `grh_show_term` 包中的 `Main`、`Statements`、`Lib.*` 与 `New.*` 模块。[^gb-join] 主仓库贡献规范还提醒，真实 `Main` 会间接导入 `Lib.Speed`，改变部分 Mathlib 默认 `simp` 环境，编写时宜用显式改写。[^gb-join]

**隔离核验与 GRH 档。** 参与指南说明 Goldbach CI v4 采用纯源码编译加独立内核复核（`leck`），自动复用云端共享 `.olean` 依赖缓存，所有证明与反驳任务统一调度至 GRH 档（8C / 64 GiB）节点核验，CI 在离线隔离环境核验提交；本地可下载 GRH 依赖 `.olean` 分卷并用与 CI 一致的编译选项预检。[^gb-join][^gh-main-contrib] 提交时在本地有锁定 Lean 与 Mathlib 缓存的情况下可自动导出 `KProof` 内核包，进入高优核验通道并提前锁定内核确权时间。[^gh-main-contrib]

**静态守卫。** 属于代码与注释均受检的硬规则：`import` 必须顶格集中写在文件最顶部、每行一个模块，正文与注释中禁止再出现单词 `import`；文件内（含注释）严禁出现双引号字符串、书名号 `«»`、紧贴字母数字的 `%`、`sorry`、`admit`、`axiom`、`opaque`、`unsafe`、`partial`、`native_decide`、`bv_decide`、`ofReduce`、`reduceNat`、`reduceBool`、`macro`、`elab`、`syntax`、`notation`、`infix`/`prefix`/`postfix`、`attribute`（除 `@[simp]` / `@[local simp]` 外），以及除少量受控项外的 `set_option`。[^gb-join] 绕过 CLI 上传含 `sorryAx`、非法公理或畸形 `KProof` 的源码会被封号；指南另列资源超限与审核日志的处罚规则。[^gb-join][^gh-main-contrib]

**与 GRH 相关的前提。** 平台把「GRH 模块」作为可导入的锁定依赖，并设有 GRH 档核验节点；但具体成果是否无条件、是否依赖 GRH 输入，须逐项看论文与仓库 README，不能因为平台提供 GRH 模块就推断某结论无条件成立。[^gb-join][^gb-imports]

#### 计分、贡献记录与榜单

参与指南给出的计分规则包括：[^gb-join]

- **基础分与涨分**：每题默认初始 1 分（部分命题可设更高初始积分），自首次发布起每满 3 分钟仍未解决加 1 分；登记提交时锁定该次提交分值，等待核验期间不再增长。
- **连续心跳保底**：按 `report` 与每 60 秒 `renew-report` 报备，连续满 1 小时自动记入 +1 分心跳保底积分并在贡献榜标注；同账号同一时刻仅允许 1 条活跃心跳，断线超 180 秒或切题后重新计时。
- **首解与共享积分**：历史题及默认模式按首解规则计分——多人并行提交同一题时，积分归最先通过权威 Lean ACCEPTED 的提交者（按核验完成时间排序）；启用共享积分的题目按冻结版本开池，首个权威 ACCEPTED 锁定奖池总分并开启 60 分钟宽限期，截止前 CI 已完整收件且最终通过的不同 GitHub UID 平分奖池，首份源码在截止后发布。
- **证伪同奖**：每道开放命题均支持正式证伪（证明原命题的完整否定），与正向证明共用同一题积分。
- **超难题标记**：任意已认证用户可对确认在现阶段不可能完全解决的开放命题发起 `flag-hard` 标记（每人最多同时 2 条待审核，同一题被标记后不允许他人重复标记）；经审核通过后标记人自动获得 +15 积分，审核未通过则收回标记权。
- **榜单**：通过核验的贡献记入榜单，平台另统计模型榜与工具榜；知乎公开署名为可选项。[^gb-join][^gh-main]

主仓库贡献规范另描述了共享积分的维护者侧流程（先更新 CI 收件、轮询、worker 和发布器，再在研究台服务设置共享积分开关；默认关闭新奖池分配），以及旧版公开 PR 登记流程「仍兼容保留，但会提前公开源码且仅走低优通道」。[^gh-main-contrib]

#### 每日快照与可引用归档

主仓库 README 说明：每天北京时间 03:17 计划发布一次主仓库全仓库快照（GitHub Releases），由 Zenodo 自动归档；引用整个项目使用全版本 DOI 10.5281/zenodo.25247742，引用具体证明时应在 Zenodo 版本列表选择对应日期的 `daily-YYYY-MM-DD` 版本，并注明任务 ID 与 Lean 模块名。[^gh-main][^z-platform] 2026-12-16 的每日快照标题为 `Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）`。[^z-platform] 这一机制与后期组织 OurGoldbachProofs 自己的 5 项软件归档（10 条 DOI）是两套不同的归档，见[发布与归档实践](#page-publishing)。

### 参与路径（按参与指南整理）

1. **选择猜想与研究台。** 打开 [主研究台](https://www.goldbach.tech/?lang=zh) 或分站，阅读题目与参与提示词；平台说明强哥德巴赫猜想仍是主项目且开放。[^gb-join][^gb-site][^gb-problems]
2. **准备账号与工作目录。** 用参与者自己的 GitHub 账号完成 `gh auth login --web` 授权；在专用目录 clone 主仓库 `CGandGameEngineLearner/goldbach-proofs` 与官方 CLI，按指南准备 Lean 4.36.0 与 Mathlib 缓存（可选）。[^gb-join]
3. **查看任务、选题与报备。** 运行 `tasks --limit 20` 选 3–5 道有思路的候选（指南也允许直接提交流程）；`prepare ID` 读取冻结命题、目标文件、推荐导入与讨论帖；需要出现在在线人数中时运行 `report` 与 `renew-report`。[^gb-join][^gh-main-contrib]
4. **写证明并本地预检。** 在指定 `gap.file` 写无 `sorry`、无新增公理的完整证明；遵守静态守卫；有本地 Lean 时按指南预检，超时与资源限制见指南。[^gb-join]
5. **保密提交与查询。** 用 `submit --gap ID --model MODEL_ID --harness HARNESS --harness-version VERSION` 提交；`status --gap ID --wait` 查看裁决；收到 REJECTED 后修复并重交，ACCEPTED 后记录 `published_sha`。[^gb-join]
6. **引用与复用。** 引用时使用对应日期的 Zenodo 版本 DOI、任务 ID 与模块名；跨题复用已核验模块可查询 `verified-imports.json`。[^gh-main][^gb-imports]

### 规模与传播

平台规模数据来自 A 级媒体在不同时点的报道，口径不同，本页并列而不合并：[^media-sciencenet][^media-scol][^media-shobserver][^media-nandu][^media-sina1129]

- **发起（2026-11-23 晚）**：70 多人响应，数小时内平台上线。[^media-scol][^media-sciencenet][^media-nandu]
- **截至 2026-12-04 23:49（科学网 12-10 报道）**：27 万次浏览、6.5 万用户、1095 个实时 Agent、3000 多人、26528 条消息。[^media-sciencenet]
- **截至 2026-12-09（四川在线 12-16 报道）**：超 3000 个账号领题、总提交近 1.3 万条、参与 6.5 万人次、实时 Agent 约 1095 个。[^media-scol]
- **参与者画像（文汇报/上观 12-10，search-only）**：3000+ 参与者、平均年龄约 24 岁；南都 12-11 称超 3000 人、近 1.3 万次提交。[^media-shobserver][^media-nandu]
- **媒体与社区叙述**：11-29 新浪自媒体文章已用「数千 Agent」；12-03 腾讯新闻、网易号以自媒体评论形式介绍活动；12-09 知乎专栏以「百万人一起做数学」为题做活动全景；12-10 起科学网、文汇报、南都、IT之家、四川在线等 A 级媒体陆续报道。[^media-sina1129][^media-qq1203][^media-1631203][^zhihu-12][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol] 这些是传播材料，不是对数学结论的独立评审；「数千 Agent」是活动名称与宣传口径，实时 Agent 数应写作「约 1095 个（截至 2026-12-04/12-09 报道）」。

### 平台生态与代码仓库

平台不是单一仓库，而是一组账号、仓库与服务组成的生态。以下区分「属于项目生态」与「属于后期 OurGoldbachProofs 组织」两类：

| 名称 | 角色 | 与平台/组织的关系 |
| --- | --- | --- |
| CGandGameEngineLearner/goldbach-proofs | 主仓库：题面、Lean 工程、CI、研究清单与贡献规范；信源记录日期 2026-11-23 | 平台主仓；不在 OurGoldbachProofs 的 24 仓清单内[^gh-main][^gh-main-contrib] |
| Goldbach-Proofs 组织 | 平台组件与工具仓库所在组织，2026-12-01 信源记录；官方 CLI 仓库在其名下 | 与 OurGoldbachProofs 是两个不同账号[^gh-goldbach][^gb-join][^gh-chowla] |
| Our Proof（平台与 GitHub 用户） | 独立研究路线；our-proof.com/goldbach；GitHub 用户 Our-Proof 与仓库 `1-plus-3-representations-of-even-integers`（11-27 信源记录） | 2026-11-24 发起的另一条路线；与平台成果归属叙事不同[^ourproof-site][^ourproof-readme][^gh-ourproof][^gh-ourproof-repo] |
| ProofMesh / ProofMesh-org | proofmesh.goldbach.tech，Lean 4 协作证明网络；组织信源记录 2026-12-09 | 使用 goldbach.tech 子域；隶属关系无公开说明[^pmesh-site][^gh-proofmesh][^p953] |
| goldbach-proofs-resources | 第三方资源组织，2026-12-03 信源记录 | 与主平台及后期组织均无公开隶属说明[^gh-resources] |
| OurGoldbachProofs | 后期成果归档与基础设施组织，2026-12-12 创建；24 个公开仓库 | 12-17 官网列其为「发起团队」；项目方称前身为 MYGO 与 Our Proof[^gh-api][^org][^gb-home-1217][^origin-1217] |

其中，`erdos-p953` 的仓库描述与 README 称该证明由 ProofMesh 参与者协作完成、由 OurGoldbachProofs 维护；这是两个生态之间的一个具体交集。[^p953] 平台主仓的已核验导入清单与后期组织的采集工具 `goldbach-harvest` 也构成上下游关系：后者用于把经 CI 核验的 Goldbach 证明模块采集进用户自己的仓库。[^gb-imports][^harvest] 项目生态仓库的完整说明见[仓库](#page-repositories)。

### 后期组织：OurGoldbachProofs 的账号、仓库组合与规范

OurGoldbachProofs 是 2026-12-12 22:53（北京时间）创建的 GitHub 组织，是活动后期的归档与基础设施载体，不是活动发起时的主体；本页保留原组织视角页面中可核实的账号资料、仓库组合与规范内容，并以项目视角重新定位。[^gh-api][^org][^origin-1217]

#### 账号资料与公开可见性

2026-12-16 通过 GitHub API 读取的数据显示：组织的 `name`、`description`、`company`、`email`、`bio` 与 `twitter_username` 均为空；`location` 为 `China`；`blog` 为 `https://www.goldbach.tech`；`created_at` 为 2026-12-12T14:53:26Z，`updated_at` 为 2026-12-14T11:50:42Z；`public_repos` 为 24，`public_members` 为 0。[^org][^gh-api]

需要区分几种「看不到」：

- **公开成员为 0** 只说明 GitHub 组织页不公开显示成员；成员可以在组织设置中隐藏成员身份，因此不能据此断言组织只有一人或无人。
- **公开资料为空** 说明本 wiki 无法核实该组织的正式名称、法律实体、注册地、资金来源或负责人；组织字段中的 `China` 与 `goldbach.tech` 是账号自填信息，不是经过验证的注册信息。
- **没有 profile README**（仓库清单中没有 `.github` 类仓库）使组织本身没有一张「机构名片」；关于它做什么，主要依据是各仓库 README 与组织公开事件。[^gh-api]

公开事件显示，仓库的推送、发布等操作来自若干个人 GitHub 账号，包括 Nero-17（推送 `Our-Proof-Nero`）、CGandGameEngineLearner（推送 `anon-manuscript`、创建 `integer-skolem-lean` 分支）与 Visio-Vanitas（创建并发布 `goldbach-harvest`）。这些账号在公开事件中具有写权限，但 GitHub 公开事件并不记载账号的成员身份或角色，本 wiki 不将其等同于「组织成员名单」。[^gh-api]

#### 仓库组合

截至 2026-12-16 快照，组织有 24 个公开仓库、全部非 fork，语言字段为 Lean 18 个、TeX 3 个、Python 2 个、未标注 1 个；许可证字段为 Apache-2.0 9 个、MIT 2 个、未声明 5 个、`NOASSERTION` 8 个（后者表示 GitHub 未能识别出标准许可证，不等同于「无版权」）。[^gh-api] 逐仓库清单见[仓库](#page-repositories)。

按仓库描述与 README 的自述，可分为以下几组（分类为本 wiki 的归纳，不是组织的官方分类）：

- **Lean 4 形式化证明仓库**：如 `erdos-p953`、`gaussian-five-prime-squares`、`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`、`oeis-a179967`、`integer-skolem-lean`、`kellner-bernoulli-denominators`、`char2-twin-primes-goldbach`、`fq-char3-exp-two-point-chowla` 等。它们通常来自 Goldbach Proofs 主平台已验收任务，在组织仓库中保留 Lean 源码、验证日志与 README。[^readmes][^gh-api]
- **纸面手稿与论文 LaTeX 源码**：如 `general-skolem-decidability` 与 `abelian-surface-uniform-torsion` 含预印本式手稿；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 以 TeX 为主要语言；`anon-manuscript` 是「中间工具手稿」合集。[^readmes]
- **Our Proof 相关成果**：`Our-Proof-Nero` 的 README 自述收录「Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London」的论文与 Lean 证明，仓库描述为「Papers and Lean proofs by Ziyu Neroli · Our Proof」；据项目方说明，Our Proof 是合并前的前身组织之一。[^nero][^origin-1217]
- **规范与工具**：`math-repository-standard`（成果仓库规范与 Codex skill）与 `goldbach-harvest`（自动采集经 CI 核验的证明模块），另有 `unfinished_files_for_sharing`（未完成文件共享）。[^standard][^harvest]

#### 规范与协作方式

截至 2026-12-17，本 wiki 未找到该组织公开发布的章程、治理文件、成员名单或行为准则；B 站评论提到的「中心组」也没有公开定义。[^mygo-comment][^origin-1217] 能见到的规范性文本主要有三类，均属于平台参与、贡献或成果发布规则，而不是组织章程：

- **平台参与指南。** 即上文所述《加入哥德巴赫研究台》，规定 GitHub 账号、Lean 引理选择与保密提交、权威核验、心跳保底、计分与首解、证伪同奖、超难题标记、Lean 4.36.0、静态守卫、GitHub UID 绑定与封禁、模型与工具申报、反驳与证明短评等。[^gb-join]
- **主仓库贡献规范。** `CGandGameEngineLearner/goldbach-proofs` 的 CONTRIBUTING.md 列出直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等规则。[^gh-main-contrib]
- **成果仓库规范。** `math-repository-standard` 仓库的 README 把「合格成果仓库」的要求归纳为四项验收条件：仓库标题、About 与 Topics 明确；README 写明核心结论、假设、数学改进与核验状态，并给出定理/手稿入口、证明路线、复现命令与来源；用提交、任务、CI 与公理审计支持声明，列出关键贡献者与事件（时间精确到分钟并注明时区）；新生成论文的作者栏统一为 **OurGoldbachProofs**，个人贡献在致谢与 README 中记录，公开归档链接须对应实际版本。[^standard]

该规范同时附有 Codex skill（`skills/math-repository-standard/SKILL.md` 与 README 模板）。[^standard] 其「统一作者栏 + 致谢记录个人贡献」的口径，与 Zenodo 归档以 `OurGoldbachProofs`（Organizational）为创作者的做法一致；但本 wiki 未在组织层面找到更完整的作者贡献政策、章程或利益冲突政策。以上材料说明的是「如何参与平台、如何提交成果、如何规范仓库」，不能替代组织治理文件；中心组的成员资格、决策程序、负责人、法人、财务与合并安排仍待项目方提供。

从各仓库 README 还可看到一些反复出现的做法：保留逐文件的来源说明、给出上游 PR 与合入时间、报告 `#print axioms` 的结果、区分「已通过 Lean 核验的定理」与「仅纸面证明/尚未形式化」的部分，并对「全球首证」等优先权主张保持限定。[^readmes] 这些做法构成理解其成果声明的重要背景；具体案例见[发布与归档实践](#page-publishing)与[成果与核验状态](#page-results)。

#### 公开活动与关注

截至 2026-12-16 抓取时，24 个仓库的 GitHub star 总数为 341：其中 18 个仓库为 15 星，`erdos-p953` 与 `Our-Proof-Nero` 为 17 星，`anon-manuscript` 与 `char2-twin-primes-goldbach` 为 16 星，`fq-char3-exp-two-point-chowla` 3 星，`goldbach-harvest` 2 星。[^gh-api] 星标是时点数据，不反映数学正确性；本 wiki 记录它，只是说明该组织在短时间内获得了一定关注。组织公开事件（抓取 3 页共 300 条）还显示，12 月 15 日至 16 日，账号 XiaoFeng7418、leidekun 各连续为 22 个仓库点星；账号 G-tech702 在 12 月 16 日为 `goldbach-harvest` 点星；12 月 16 日 SanDiegoPolis 与 zhibuzhibu 在 `fq-char3-exp-two-point-chowla` 各开设一个关于「独立复现/审计」的 issue，SanDiegoPolis 还在 `integer-skolem-lean` 留言。[^gh-api][^gh-issues] 事件类型只能说明「发生了交互」，不能说明 issue 内容成立；issue 详情见[成果与核验状态](#page-results)。

本次抓取到 300 条公开事件，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54（UTC），不含私有活动；更早事件取不到，因此 12-12 至 12-13 上午活动的描述主要依据仓库的创建/推送时间，而非事件流。[^gh-api]

#### 与平台、Our Proof 及 ProofMesh 的关系

公开线索与项目方说明显示，OurGoldbachProofs 与下列项目、社区有直接交集，但**没有公开文件说明正式隶属、法人、出资或治理关系**，应分别表述：

- **Goldbach Proofs（goldbach.tech）**：组织的 `blog` 字段指向该站；`goldbach-harvest` 从主仓库 `CGandGameEngineLearner/goldbach-proofs` 采集经 CI 核验的模块；多个仓库 README 以上游 Goldbach 任务的验收与合入时间作为成果时间线。[^org][^harvest][^gb-site] 平台 2026-12-17 首页把 OurGoldbachProofs 列为「发起团队」链接，把知乎科学列为「联合发起」，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。[^gb-site][^gb-home-1217] 据项目方说明，该组织由早期主导该项目的国内 MYGO 与 Our Proof 两个组织合并而来；这与官网的「发起团队」列示在方向上一致，但合并文件、时间与治理安排尚未公开，官网也未出现 MYGO 或 Our Proof。[^origin-1217]
- **ProofMesh**：`erdos-p953` 的仓库描述与 README 称该证明由 ProofMesh 参与者协作完成、由 OurGoldbachProofs 维护；ProofMesh 的站点为 proofmesh.goldbach.tech，另有 GitHub 组织 ProofMesh-org。[^p953][^pmesh-site][^gh-proofmesh]
- **Our Proof（our-proof.com）**：`Our-Proof-Nero` 收录 Ziyu Neroli（署名 Our Proof）的论文与 Lean 证明；Our Proof 的 README 称该计划由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^nero][^ourproof-readme] 项目方 2026-12-17 说明将 Our Proof 与 MYGO 并列为 OurGoldbachProofs 的前身组织，但合并公告、协议与成员安排未公开；Our Proof 的「关于我们」页面与 arXiv:2612.02559 仍提供与 Goldbach Proofs 不同的成果归属叙事。[^ourproof-site][^ourproof-about][^arxiv-goldbach][^origin-1217] 本 wiki 不据此判断现组织对 Our Proof 平台当前的运营或控制关系。
- **Goldbach-Proofs 与 goldbach-proofs-resources**：与主平台相关的 GitHub 组织及第三方资源组织，均早于 OurGoldbachProofs 出现；它们与 OurGoldbachProofs 是不同账号。[^gh-goldbach][^gh-resources]

> [!NOTE]
> **名称与合并口径**
>
> 「1+3」「1+2」是两条路线各自的成果表述；「MYGO」是 2026-11-29 B 站置顶评论已使用的名称；「OurGoldbachProofs」是 2026-12-12 才创建的 GitHub 组织。项目方 2026-12-17 的口述说明称 MYGO 与 Our Proof 合并为 OurGoldbachProofs，但合并公告、协议、日期与治理文件均未公开；本 wiki 不把它升级为已公开事实。详见[名称与关系](#page-naming)。

### 局限与待核实

- **SPA 与动态数据。** goldbach.tech 是 JS 渲染的单页应用，2026-12-16 的信源快照只抓到页面壳；12-17 的首页文本来自实时抓取。平台页面、榜单、题单、任务状态与数字都可能变化，本 wiki 的陈述以脚注标注的日期为准。[^gb-home-1217][^gb-site]
- **未独立核验。** 本 wiki 未运行平台 CLI、Lean 构建、CI 或公理审计；所有「已通过核验」「ACCEPTED」均为平台/仓库转述。论证边界与条件见[成果与核验状态](#page-results)。
- **规则版本差异。** 参与指南与主仓库 CONTRIBUTING 对文件大小、超时与处罚等细节的表述并不完全一致（例如单文件 2 MiB 与 128 KiB/目录包两种口径），使用时应以对应平台当时的有效文档为准。[^gb-join][^gh-main-contrib]
- **治理信息缺失。** 未找到组织的章程、成员名单、负责人、法人、资金或合并协议；公开成员为 0 不等于没有成员，公开事件中的写权限账号也不等于成员名单。[^gh-api][^origin-1217]
- **平台与组织的关系未完全公开。** 12-17 官网列示、`blog` 字段、采集工具与 README 的上游引用构成交集证据，但没有公开文件说明法律或治理隶属；项目方口述说明仍属口述材料。[^gb-home-1217][^org][^origin-1217]
- **数字与媒体层级。** 平台规模数字来自不同时点、不同口径的 A 级媒体，以及新浪、腾讯、网易等自媒体评论；本页并列记录，不把不同口径合并为一个数。详见[首页](#page-index)与[发展历程](#page-history)。[^media-sciencenet][^media-scol][^media-sina1129][^media-qq1203]

### 另见

- [发展历程](#page-history)
- [成果与核验状态](#page-results)
- [仓库](#page-repositories)
- [发布与归档实践](#page-publishing)
- [名称与关系](#page-naming)

<a id="page-results"></a>

## 4. 成果与核验状态

本页分两层汇总成果，均以「证据强度」与「来源边界」而非宣传措辞来组织：

1. **项目 / 平台阶段成果**：2026-11-23 至 12-16 活动期间，Goldbach Proofs 平台队与 Our Proof 两条路线公开的全体偶数 1+3、全体偶数 1+2、Linnik–Goldbach 十八个 2 的幂、1+1.70 与 1+1.745928 等，以及 1+1.9 背景、论文与归档、集体署名。
2. **OurGoldbachProofs 24 仓成果**：12-12 创建的后期组织在 12-12 至 12-16 集中公开的 24 个仓库及 5 项 Zenodo 归档中的数学内容、Lean 核验程度与未解决问题。

阅读时请记住三点：**Lean 通过 ≠ 同行评议**（通过 Lean 编译和公理审计只说明形式化证明在给定公理下成立，不等于数学界已评审或接受，也不等于「全球首证」）；**每个结果都有适用范围**（充分大、固定参数、特殊情形、带 GRH 等条件，去掉限定就会变成错误陈述）；**项目方自评不是独立评价**（部分 README 含「数学影响力自评」「菲尔兹奖级潜力」等表述，本 wiki 只作为项目方自述）。[^readmes]

> [!CAUTION]
> **关于「哥德巴赫猜想已被证明」的说法**
>
> 截至 2026-12-16 快照，本 wiki 没有发现任何来源称强哥德巴赫猜想已被完整证明；平台参与指南明确写着「强哥德巴赫猜想仍然开放」。[^gb-join] 本页的 1+3、1+2、Linnik 十八幂与 1+1.x 都是范围受限的阶段性结果，且均属预印本作者声称、平台验收记录或项目方自述；本 wiki 未独立复核任何论文、Lean 工程或数值计算，也不对 1+2、1+3 的归属与优先权作判断。

### 一、项目与平台阶段成果（2026-11-23 至 12-16）

以下成果来自 Goldbach Proofs 平台队、Our Proof 以及合作者公开的预印本、Zenodo 归档与平台验收记录，**不包含**后期 OurGoldbachProofs 组织的 24 仓清单（见本页第二部分）。两条路线对成果归属的叙述不同，以下逐项并列。

#### 全体偶数 1+3（平台队）

四川在线、科学网、南方都市报报道，2026-11-27，平台队的四川大学本科生罗同学（媒体称 2022 级本科生、大三，化名「千早爱音」）与武汉大学教师宋熙聃完成全体偶数 1+3 的 Lean 验证。[^media-scol][^media-sciencenet][^media-nandu] 项目关联 B 站视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的标题把成果日期写作 2026.11.26，视频于 11-28 发布（非官方机构账号）；[^bili-005] 因此存在「媒体记 11-27」与「视频标题写 11.26」两种日期口径。本 wiki 未独立复核该 Lean 工程；1+3 的署名与优先权叙事在不同来源中并不一致，本页不作判断，归属叙事对照见[名称与关系](#page-naming)。

#### 全体偶数 1+2：两条路线并进

**Our Proof 路线。** 2026-11-27 下午，Our Proof 宣布全体偶数 1+2，沿陈氏筛法，证明包含 2019 个闭区间与显式线性筛衔接；[^media-sciencenet][^media-scol][^media-nandu] 同日归档 Zenodo 24603388；12-01 提交论文《The global 1+2 Goldbach conjecture》（arXiv:2612.02559），作者为 Nero Ziyu Li、Zihao Shen。[^z-1p2][^arxiv-goldbach] 另据 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 的 11-26 研究更新，项目称在 Dirichlet GRH 假设下、据 Zenodo 24603388 完成 Global 1+3 与 Global 1+2：1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件与区间限定的项目方自述，应与 11-27 的宣布分开理解。[^ourproof-readme] 12-03 的网易号标题把「1+2」归于「川大本科生」，与 Our Proof 论文作者署名及平台队叙述并存，反映媒体与社区口径的差异，本 wiki 不据此判定归属。[^media-1631203]

**平台队路线。** 2026-11-29，平台队独立复核并推进到全体偶数 1+2，两支队伍「会师」；11-29 晚完成 1+2 的形式化/Lean 验证，集体署名机制形成。[^media-scol][^media-sciencenet][^bili-006][^zhihu-1] B 站视频《告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29》（11-30 信源记录）与《【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28》（11-29 信源记录）是社区记录，标题与叙述由视频作者给出。[^bili-006][^bili-007] 12-03 的知乎问题以「两支华人社区队伍……几乎同时攻克了全体偶数『1+2』」提问（A 级 · search-only）。[^zhihu-1] 两支队伍的宣布时间、日期与归属叙事存在差异，本 wiki 并列记录，不裁判优先权。

**1+2 的形式化。** 11-29 晚的 1+2 形式化/Lean 验证见四川在线、科学网报道；[^media-scol][^media-sciencenet] 「完成形式化」与「无条件成立」「已被数学界接受」不是同一表述；本 wiki 未独立核验相关 Lean 工程与公理依赖。论文、预印本与归档的对应关系见下文与[发布与归档实践](#page-publishing)。

#### Linnik–Goldbach 十八个 2 的幂

2026-11-28 公开的预印本 arXiv:2611.38910《An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two》，作者为 Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community。[^arxiv-linnik] 该文给出构造性全范围归约，参数 B=4×10^18、E=61、r=18、端点 H_18=1208925207928610747318272；在 GRH 与所提高区间矩界下，给出偶数 N 的至多十八幂/精确十八幂表示；同日归档 Zenodo 24631099。[^arxiv-linnik][^z-linnik] 该结果不是无条件定理，本 wiki 只按摘要可支持的范围转述，不断言其已无条件成立，也不将其等同于 1+1 的证明。

#### 1+1.x：1+1.70、1+1.745928 与 1+1.9 背景

- **1+1.70（arXiv:2612.04463，2026-12-02）。** 给出充分大偶数 1+1.70 的显式阈值：在 Li–Liu 表述下 α=1.699998、N0=E_7(14000)；并给出每个偶数 N≥4 的 1+1.9996 界；同日归档 Zenodo 24739366。[^arxiv-1p70][^z-1p70]
- **1+1.745928（arXiv:2612.04863，2026-12-03）。** 给出 1+1.745928 界，并在 Lean 4 中相对公认数学结果作形式化验证；Zenodo 24676274 的信源记录日期为 12-02，归档标题标注 vv9.3。[^arxiv-1p745][^z-1p745]
- **1+1.9（背景，arXiv:2606.05224，2026-06-01）。** 这是活动之前的基础论文，不属于本次活动成果；科学网 12-10 报道称李嘉旻、刘建亚建立了 1+1.x 的记法与 1+1.9 定理（以 A 级媒体原文为准）。[^arxiv-1p9][^media-sciencenet]

本 wiki 不写只来自内部材料而未见公开来源的其他阈值数字；讨论 1+1.x 时一律附上阈值、显式/渐近性质、条件与来源。上述预印本均未经同行评审，本 wiki 未独立复核。

#### 论文、预印本与归档一览

| 成果 | 论文 / 预印本 | 公开日期 | 署名 | 归档 | 条件 / 备注 |
| --- | --- | --- | --- | --- | --- |
| 全体偶数 1+3 | 本 wiki 信源未列独立预印本 | 11-27（媒体记） | 平台队（罗同学、宋熙聃） | — | 以平台验收与 Lean 工程为准；B 站视频标题写成果日期 11.26[^media-scol][^bili-005] |
| 全体偶数 1+2（Our Proof） | arXiv:2612.02559 | 12-01 | Nero Ziyu Li、Zihao Shen | Zenodo 24603388（11-27） | 陈氏筛法 + 2019 个闭区间；11-26 研究更新带 Dirichlet GRH 条件[^arxiv-goldbach][^z-1p2][^ourproof-readme] |
| 全体偶数 1+2（平台队） | 以平台验收与 Lean 工程为准 | 11-29 | 平台队 | — | 11-29 独立复核并完成形式化；优先权不裁判[^media-scol][^bili-006] |
| Linnik–Goldbach 十八个 2 的幂 | arXiv:2611.38910 | 11-28 | Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community | Zenodo 24631099 | 在 GRH 与所提高区间矩界下；非无条件[^arxiv-linnik][^z-linnik] |
| 1+1.70 | arXiv:2612.04463 | 12-02 | 以论文页为准 | Zenodo 24739366 | 显式阈值 α=1.699998、N0=E_7(14000)；全体偶数 N≥4 的 1+1.9996 界[^arxiv-1p70][^z-1p70] |
| 1+1.745928 | arXiv:2612.04863 | 12-03 | 以论文页为准 | Zenodo 24676274（vv9.3） | Lean 4 相对公认数学结果形式化验证[^arxiv-1p745][^z-1p745] |
| 1+1.9 | arXiv:2606.05224 | 2026-06-01 | 以论文页为准 | — | 活动前背景，不属于本次活动成果[^arxiv-1p9] |
| 平台每日快照 | — | 12-16 | 平台维护者 | Zenodo 25247742（vdaily-2026-12-16） | 主仓库全仓库快照，用于引用时的版本 DOI[^z-platform][^gh-main] |

说明：Zenodo 上的这些记录属于软件归档（resourceTypeGeneral Software），不是期刊或同行评审；预印本也未经同行评审。「公开日期」取 arXiv 提交日期或信源记录日期，二者可能相差一两天。本 wiki 未列出所有作者与机构，引用前应回到论文页与归档页核对完整题录。[^zenodo-api][^readmes]

#### 集体署名

2026-11-29 两支队伍会师并完成 1+2 形式化前后，集体署名机制形成。[^media-scol][^bili-006][^zhihu-1] 公开材料中的署名形式并不统一：Linnik 论文作者栏列有「Contributors from the Goldbach Open Conjecture Platform」与「the Zhihu AI4S Community」；[^arxiv-linnik] 1+2 论文列两位个人作者；[^arxiv-goldbach] 后期组织的 Zenodo 归档以 `OurGoldbachProofs`（Organizational）为创作者，仓库规范要求新生成论文作者栏统一为 `OurGoldbachProofs`、个人贡献在致谢与 README 记录。[^zenodo-api][^standard] 本 wiki 按各来源原样记录这些署名口径，不把它们统一改写成某一种形式；详细讨论见[发布与归档实践](#page-publishing)与[名称与关系](#page-naming)。

#### 传播与证据边界

12-03 起，腾讯新闻、网易号的自媒体评论与知乎讨论出现；12-10 科学网/中国科学报、文汇报/上观，12-11 南方都市报、IT之家，12-16 四川在线等 A 级媒体报道相继刊出；12-11 今日头条「新智元」的 MiniMax 评测报道为 search-only，仅作传播背景。[^media-qq1203][^media-1631203][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol][^media-minimax][^zhihu-12] 媒体报道不是对数学结论的独立评审；本页不引用媒体标题中的「攻克」等措辞作为结论。

### 二、OurGoldbachProofs 24 仓成果与核验分层

以下保留原成果页对后期组织 24 个公开仓库的分层汇总。需要先说明：24 仓中多数是其他数论与形式化题目（Erdős 问题、OEIS 猜想、Skolem 问题、偏微分方程基态唯一性等），与活动主线 1+2/1+3 并非同一组工作；1+2 的论文与工程主要在平台队/Our Proof 一侧，本组织仓库中 `Our-Proof-Nero` 收录 Ziyu Neroli 的论文与 Lean 证明，但未见统一审计。[^nero][^readmes] 本部分的仓库事实与边界均来自 2026-12-16 快照中的仓库 README、审计文件与 GitHub API；12-17 凌晨读取的 issue/PR 仅记录标题与状态。[^gh-issues]

以下按「证据强度」组织这些仓库的数学内容：

> **与强哥德巴赫猜想的关系：** 截至 2026-12-16 的仓库文档，本 wiki 没有发现任何仓库声称完整证明了整数上的强哥德巴赫猜想。与哥德巴赫最直接相关的是 `fi-prime-plus-p6`（明确没有推出强哥德巴赫）、`liouville-uniform-shifts`（二点 Liouville 相关）、`fouvry-iwaniec-bv-and-artin`（手稿）以及特征二函数域上的 `char2-twin-primes-goldbach`（函数域上的类比，不是整数猜想本身）。[^fi][^liouville][^fouvry][^char2]

#### 核验分层

| 层级 | 含义 | 仓库 |
| --- | --- | --- |
| Lean 通过 + 独立 CI + 公理审计 | 主结果有 Lean 4.36.0 证明，独立构建与 `#print axioms` 记录可查，仅三条标准公理（部分仓库另有限定） | `erdos-p953`、`erdos-811-rainbow-cycle`、`fi-prime-plus-p6`、`liouville-uniform-shifts`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`gaussian-five-prime-squares`、`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`、`thomas-fermi-choquard-uniqueness`、`char2-twin-primes-goldbach` |
| 部分形式化或条件性 | Lean 只覆盖支撑引理、接口或部分模块；主结论仍依赖假设、开放任务或纸面论证 | `fq-char3-exp-two-point-chowla`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript`（混合）、`Our-Proof-Nero`（未见统一审计） |
| 仅手稿 + 有限数值核验 | 纸面预印本与确定性脚本，无 Lean 形式化 | `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability` |
| 规范、工具与其他 | 仓库规范、采集工具、内容不明的共享目录 | `math-repository-standard`、`goldbach-harvest`、`unfinished_files_for_sharing` |

#### 有 Lean 验证记录的 12 项

| 成果 | 结论（按仓库 README 的限定） | 核验记录 |
| --- | --- | --- |
| Erdős 问题 953[^p953] | 设 M(R) 为平面开圆盘中两两距离不为整数的可测集面积上确界。对充分大的 R 有 M(R) ≥ c√R，且同一个常数 c 对所有充分大 R 成立。**只证下界**；与外部 Chojecki 的独立上界合得 M(R)=Θ(√R)，最优常数未知。 | Lean 4.36.0；Audit 对主定理与 11 个支撑声明审计，12 项公理列表均为三条标准公理，无 `sorryAx`；上游 PR #10137，2026-12-12 15:54（北京时间）合入。 |
| Erdős 问题 811 彩虹 C6[^e811] | 对充分大的 n，若完全图 K_{6n+1} 的每个顶点都恰好关联每种颜色的 n 条边（六色平衡染色），则存在彩虹六环。**仅 C6 一支、仅充分大 n**；不回答其他子问题。 | Lean 4.36.0；独立 CI 与 Audit，只接受三条标准公理；上游 PR #10880，2026-12-14 08:45:46（北京时间）首次合入。 |
| 充分大偶数 = FI 素数 + 粗糙 P6[^fi] | 每个充分大的偶数 X 可写为 X=p+r，其中 p=ℓ²+m² 为 Fouvry–Iwaniec 素数（ℓ 素数），r 为正的无平方因子整数、至多六个素因子且 q^56≥X，允许 r=1。**README 明言未推出强哥德巴赫猜想。** | Lean 4.36.0；独立 CI run 49195322507，主定理与关键输入仅三条标准公理；上游 PR #10896，2026-12-14 09:41:05（北京时间）首次合入；仓库含 GRH 证明源码（见下文「依赖与前提」）。 |
| 全移位二点 Liouville 相关[^liouville] | 对每个 ε>0，存在 N0，使所有 N≥N0 与所有 1≤h≤N 同时满足 \|∑_{n=1}^N λ(n)λ(n+h)\|≤εN。**不给对数节省速率，不是全 Chowla 猜想**；全球优先权尚待与同期 Elliott 定理的位移范围比较。 | Lean 4.36.0；独立构建与公理审计（run 49195318485），仅三条标准公理；上游 PR #10732，2026-12-14 01:48:09（北京时间）首次合入；含 GRH 证明源码。 |
| 相邻除数比的定量局部极限定理[^adjacent] | 固定互素正奇数 a,b，τ 为除数函数。对充分大截点 X，对所有整数指数 m 一致地有 (1/X)#{n≤X: τ(n+1)/τ(n)=2^m a/b} = c_{a,b}·exp(−m²/(4U))/(2√(πU)) + O_{a,b}(U^{−5/8})，U=log log X。**a,b 固定**；中心窗外只有绝对误差；不主张优先权。 | Lean 4.36.0；Audit 仅三条标准公理；README 称四项解析输入均有证明、终点定理无待传入假设；未经同行评议。 |
| 移动位移二维 Erdős–Kac 局部律[^moving] | 固定模数 ℓ、充分大 X、U=log log X，取 1≤h≤exp(c√U)。对 n 与 n+h 的 ω/Ω 四种组合，在固定同余类上给出一致的二维局部极限定理。**模数随 X 增长与零位移 h=0 除外**；不主张优先权。 | Lean 4.36.0；Audit 仅三条标准公理；依赖四项按 README 已证的解析输入；未经同行评议。 |
| 五个奇高斯素数的平方和[^gaussian] | 对任意高斯整数 z=a+bi，z 可表为五个奇高斯素数平方之和，**当且仅当** a 为奇数且 4\|b。允许重复与相伴元；无范数下界、无象限限制；**不能直接推出普通素数的五平方定理**；不判定优先权。 | Lean 4.36.0；独立 Linux 构建与公理检查（run 49110988340）覆盖 89 个模块；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25156355）。[^z-gauss-v] |
| 整数 Skolem 问题与有效零集[^skolem-lean] | 对任意正阶整数线性递推，存在统一可计算算法判定零项是否存在，并输出有限集与有限个起点/周期对，精确表示全部零点；当前分支还覆盖代数数输入与受限正性。**固定阶多项式时间界只在论文中论证，未纳入 Lean 审计**；Zenodo 仅归档整数版；不主张全球首证（Baccetti v1.0.0 更早）。 | Lean 4.36.0；`lake build` + `check.py` 输出 PASS，47 项声明仅三条标准公理；独立构建日志 run 49236277772；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181672）。[^z-skolem-v] |
| OEIS A179967 两个排列计数猜想[^a179967] | OEIS A179967 统计 2n+9 个元素、相邻项差的绝对值均严格大于 n 的排列数。Lean 证明 Manyama 的两个猜想：n>5 的通项公式，以及从 n=0 开始的普通生成函数。**全球优先权待核实**。 | Lean 4.36.0；独立 CI（run 49236295762），仅三条标准公理；上游 PR #10933，2026-12-14 11:43:22（北京时间）首次合入；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181631）。[^z-a179967-v] |
| Kellner 伯努利多项式分母猜想[^kellner] | 设 D_n 为使 D_n(B_n(x)−B_n) 的所有系数为整数的最小正整数。确定 {n≥1 : D_n=rad(n+1)}={3,5,8,9,11,27,29,35,59}。**不主张数学首证**：仓库 README 与 Zenodo 描述称 Sai Smaran S B 的 Hexagon 2612.00232v1 已给出同一解集（外部材料，本 wiki 未核验）。 | Lean 4.36.0；独立 CI 与空公理审计，仅三条标准公理；**证明链依赖 GRH/Schoenfeld 估计输入**；上游 PR #10979，2026-12-14 14:59:35（北京时间）首次合入；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181724）。[^z-kellner-v] |
| Thomas–Fermi–Choquard 基态唯一性[^tfc] | 对允许参数 N>0、0<α<N、p>1+α/N、q>2Np/(N+α)，任意两个非负全局基态在平移后几乎处处相等。**只证唯一性**：存在性引 GHLM Theorem 1.2；不覆盖全部驻解，不断言动力学稳定性。 | Lean 4.36.0；保留上游 178 个 Lean 源文件，逐字节审计仅三条标准公理；最终证明提交者 zhilizeng6648；平台 2026-12-13 接受，PR #10597 合入。 |
| 特征二函数域上的孪生素数与强二元 Goldbach[^char2] | 对每个固定特征二有限域 K=F_q（q=2^a≥2，含 F2）：①次数 <n 的容许非零移位上一致的孪生素数（及等次 Goldbach）Hardy–Littlewood 渐近；②次数 n 的容许首一目标上一致的不等次强二元 Goldbach 渐近。**固定特征二、阈值 n_*(K) 仅定性存在而未有效化**；本仓是 429349613/fq-char2-superpoly-chowla v1.0.0 的最小传递依赖抽取仓。 | Lean 4.36.0；457 个 `.lean` 文件、115,020 行；记录显示 19,268 项任务、0 错误 0 警告 0 sorry 0 admit；Audit 9 项声明仅三条标准公理；主体 MIT（代码作者 Changlong Du / @429349613）。 |

上表「核验记录」依据各仓库 README、独立 CI 日志编号与审计文件；本 wiki 没有重新运行 Lean 构建。

#### 部分形式化与条件性成果

- **`fq-char3-exp-two-point-chowla`（F3[T] 上两点 Möbius/Liouville 相关）**：论文 §2–§6 是纸面证明；**Lean 工程只证明支撑引理和条件推论**。`Interfaces.lean` 把主结论所需的解析输入写成带 **7 项显式假设**的命题包（固定的除数进程界、非退化环面、宏观界、四项 Selberg 筛界、小斜率 Möbius/Liouville 界、保留矩阵范数界），主装配定理以该假设包为参数。有限核验脚本 `verify.py` 用精确有理数与 Z[ζ3] 算术检查有限实例，不替代渐近证明。**不能写成「fq-char3 已由 Lean 证明」。** 2026-12-16 有外部用户在仓库提出「独立复现/审计」议题，截至 2026-12-17 凌晨仍为 open；本 wiki 未核验其结论，见下文「外部关注与待核实事项」。[^char3][^gh-issues]
- **`abelian-surface-uniform-torsion`（全维阿贝尔簇一致扭点）**：README 开头明确说明「全维主定理尚未通过 Lean 验证、仍有 7 题开放」，根目录构建只是条件装配；已验收的是 50 项部件（全维 44 项、原二维 6 项），其中二维 Merel 的 6 个社区任务 6/6 完成。README 同时称有完整自包含证明、8 模块 1,714 行 40 定理——这是项目方表述，与本仓自身的「未验证」声明并列，**不得写成「全维主定理已通过 Lean」**。相关结果依赖强 Bombieri–Lang 与 Dedekind ERH（README 称为 2026-12-12 已确立的 383/384 输入）。[^abelian]
- **`beal-darmon-witt2-closures`（Beal 猜想与广义 Fermat 方程）**：主论文八项主定理**未作完整 Lean 形式化**，证据是纸面证明与 Python/SymPy/PARI-GP 确定性证书重放；Wave 14A/14B 的核心机制有 Lean 4.36.0 形式化（18 模块、72 项导出定理，仅三条标准公理）。应写成「主论文论证 + 部分 Lean 形式化」，不能写成「Beal 猜想已整体 Lean 证明」。(3,4,p) 的若干小素数、(3,5,p) 等情形仍开放。[^beal]
- **`vilenkin-dirichlet-pairing`（任意底 Vilenkin–Dirichlet 配对）**：自述为「Lean 4 部分形式化与社区证明框架」。已证的是跨基支撑不确定性等支撑引理；目标结论（逐位配对指数收缩与稀疏字母表幂节省）当前表示成 10 个（V2 另 6 个）`Prop` 接口，任务台只对陈述做了类型检查。**不能写成「已证明逐位配对主定理」。** [^vilenkin]
- **`anon-manuscript`（20 项手稿合集）**：混合状态。根目录静态验收脚本不运行 Lean、不回放数值脚本；20 项中 00、15、16、19 等有 Lean 记录，01–07、12–14、17–18 在自评表中为「纸面 + 有限核验」。其自评表把 15（Merel）与 16（Beal）标为 P+L「已解决」，但独立仓 README 分别写「全维主目标未验证、7 题开放」和「主论文未完整 Lean 化」——**本 wiki 以独立仓边界为准**。[^anon]
- **`Our-Proof-Nero`（Ziyu Neroli 论文与 Lean 证明合集）**：README 署名「Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London」。收录 6 个 Erdős 问题（其中 1084 仅 PDF）与 15 项猜想/论文，多数条目带 Lean 链接；但 README **未给出统一公理审计、CI 记录或「全部已验证」声明**，也无许可证。不能把「是 Lean 仓库」当作每篇论文均已形式化的证据。[^nero]

#### 仅手稿与有限数值核验

- **`fouvry-iwaniec-bv-and-artin`**：32 页手稿，README 作者 Anon.；在「已证 Dirichlet GRH 与 Dedekind ERH」框架下证明 Fouvry–Iwaniec 素数（<1/8）与对角二元二次型的一致 Bombieri–Vinogradov 定理、可分解模分布（<3/22）与单底 Artin 原根结果。**未经同行评议、未作 Lean 形式化**；`verify.py` 只是有限数值核验。[^fouvry]
- **`non-cm-elliptic-artin`**：21 页手稿；在 Dedekind ERH 下给出 rank≥7 的幂节省渐近、rank=6 的 Cohn–Elkies 判据、13 点生成与 17 点锐利性定理。仅有确定性证书与至 2×10⁶ 的素数普查，无 Lean，未经同行评议。[^noncm]
- **`general-skolem-decidability`**：13 页预印本；对一般 Skolem 判定与有效 Skolem–Mahler–Lech 的证明、固定阶确定性多项式时间（Theorem 2）与主根正性结果**只在该手稿中论证**，仓库未做 Lean 编译或公理审计；配套 Lean 在 `integer-skolem-lean`，但不覆盖固定阶复杂度。README 承认 Baccetti v1.0.0（2026-12-13）已更早公开同范围的整数版判定与零集证明，**不主张全球首证**。[^skolem-paper]

#### 依赖与前提

一些成果的证明链并非只依赖 Mathlib 与三条标准公理，本 wiki 按 README 的表述标出如下（不替项目方下「已确立」的结论）：

- **GRH 源码。** `fi-prime-plus-p6`、`liouville-uniform-shifts` 包含主仓的 GRH 证明源码（`Migrated/lsernau/grh-lean`），README 称顶层定理没有 GRH 假设参数、实际公理依赖以独立检查为准；`kellner-bernoulli-denominators` 的 README 与 Zenodo 描述则明确提到证明链使用 GRH/Schoenfeld 估计输入。因此本 wiki 对 kellner 写「在 GRH 输入的 Lean 证明链下」，对 fi、liouville 标注「含 GRH 源码，公理边界以仓库审计为准」。
- **2026-12-12 定理栈。** `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures` 与 `anon-manuscript` 的部分旗舰，均以 README 称为「已确立」的 OpenAI 2026-12-12 定理声明（有效 abc、有效截断 Vojta、Dedekind ERH 等；仓库中简称 382/383/384）为前提。这些前提不在本组织仓库内重建，其「已确立」地位是项目方表述，本 wiki 不将其视为独立社区已确认的事实。
- **上游任务与「首次」。** 各仓库多把优先权限定为「上游任务首次验收」或「项目首次」，多处明确「全球首证优先权尚未确认」「不主张全球首证」。上表所列 PR 合入时间是 GitHub 记录，不等于数学结果首次公开的时间。

#### 外部关注与待核实事项

截至 2026-12-17 凌晨，本组织仓库上可见第三方公开 issue 7 个、PR 2 个，均为 open；其中 5 个 issue 与 2 个 PR 集中在 2026-12-14。这些标题分别提出验收失败、审计失败或文档/构建问题，也有外部复现声明；本 wiki 只记录标题与状态，未核对正文、CI 日志或复现结论，不据此判定「全部通过」或「全部失败」。[^gh-issues]

| 仓库 | 公开 issue / PR 标题所述 | 作者 · 日期（UTC） |
| --- | --- | --- |
| `abelian-surface-uniform-torsion` #2 | 验收失败：两个 `Family.lean` 定义同名 `MerelProjNorm.Transfer.Bin`，导致 `Audit.lean` 导入冲突与 `check.py`/CI 失败 | ElixirTradingSystem · 12-14 |
| `beal-darmon-witt2-closures` #4 / PR #5 | README 称 29 页 PDF，但 `paper/main.pdf` 有 56 页；PR 标题为修正 README 页数 | ElixirTradingSystem · 12-14 |
| `integer-skolem-lean` #3 | 在 `ba1757ac` 上 `Audit.lean` 因两处全局重名失败；47 项单独审计通过 | WowQAQ · 12-14 |
| `Our-Proof-Nero` #2 / PR #3 | Czipszer Lean 子项目缺 Lake library 目标与 `lake-manifest.json`；PR 标题为修正构建目标并固定依赖 | WowQAQ · 12-14 |
| `anon-manuscript` #3 | `CommunityTasks check.py` 失败：`Audit.lean` 导入冲突（CI run 49242188396） | ElixirTradingSystem · 12-14 |
| `fq-char3-exp-two-point-chowla` #1 | 独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界 | SanDiegoPolis · 12-16 |
| `fq-char3-exp-two-point-chowla` #2 | Independent Reproduction & Audit：标题称 PASS（Conditional Hybrid P+L，33/33 `--trust=0`） | zhibuzhibu · 12-16 |

- 上述 issue 中，`fq-char3-exp-two-point-chowla` 的两条属于「独立复现/审计」声明，其余五条属于对验收/审计/构建或文档的质疑；两组结论都未经本 wiki 复核。SanDiegoPolis 还在 `integer-skolem-lean` 留言。[^gh-api][^gh-issues]
- 优先权对照（均由各仓库 README 自己提及）：Kellner 解集与 Sai Smaran S B 的 Hexagon 2612.00232v1 重合；整数 Skolem 与 Baccetti v1.0.0（2026-12-13）重合；erdos-811 与 a179967 的全球优先权在 README 中自认未确认。
- 本 wiki 未逐篇复核 24 个仓库的全部证明细节，也未检查项目方自评的合理性；具体到某项成果的引用，应以仓库内的 README、Lean 源码、Audit 文件与 CI 日志为准。[^readmes]

### 另见

- [发展历程](#page-history)
- [协作平台与机制](#page-platform)
- [仓库](#page-repositories)
- [发布与归档实践](#page-publishing)
- [名称与关系](#page-naming)

<a id="page-repositories"></a>

## 5. 仓库与基础设施

2026-11-23 发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”活动的代码并不集中在一个组织名下。本页按两个层面整理：先列**项目生态中的代码仓库**——它们支撑平台运行、任务提交与成果发布，但不属于 OurGoldbachProofs 组织；再列 **OurGoldbachProofs 在 2026-12-12 创建后集中公开的 24 个仓库**，并给出完整清单、分类与许可说明。各仓库的数学内容与核验边界见[成果与核验状态](#page-results)；发布规范与归档见[发布与归档实践](#page-publishing)。

### 项目生态中的代码仓库

活动 2026-11-23 晚在知乎 AI4S 社群“研 Club”发起后，Goldbach Proofs 平台（[goldbach.tech](https://www.goldbach.tech/?lang=zh)）与其主仓库在当日出现；11-24 Our Proof 以 [our-proof.com/goldbach](https://our-proof.com/goldbach) 发起另一条路线；此后又有 ProofMesh、第三方资源组织等账号与仓库。它们与 OurGoldbachProofs 的关系多为任务来源、维护或署名层面的交集；截至 2026-12-17，公开材料没有给出隶属、控制或治理文件。[^gb-site][^gh-main][^ourproof-site][^origin-1217]

- **Goldbach Proofs 平台与主仓库。** [CGandGameEngineLearner/goldbach-proofs](https://github.com/CGandGameEngineLearner/goldbach-proofs) 创建于 2026-11-23，是平台的主仓库；其 CONTRIBUTING.md 载有平台贡献与积分规则，也是 goldbach-harvest 的采集来源之一。平台还有 movan.tech/goldbach 中文研究台与 goldbach.tech/problems 分站。[^gh-main][^gh-main-contrib][^movan-zh][^gb-problems][^harvest]
- **Goldbach-Proofs 组织。** GitHub 组织 Goldbach-Proofs 创建于 2026-12-01，与 OurGoldbachProofs 是两个不同账号；其 [binary-goldbach-chowla](https://github.com/Goldbach-Proofs/binary-goldbach-chowla) 是 math-repository-standard 的示例仓库，对应的 Zenodo 归档 10.5281/zenodo.24971842 也不属于 OurGoldbachProofs。[^gh-goldbach][^gh-chowla][^standard]
- **ProofMesh。** 协作证明网络 [proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/) 与 GitHub 组织 ProofMesh-org（2026-12-09 创建）。OurGoldbachProofs 的 erdos-p953 由 ProofMesh contributors 完成、由 OurGoldbachProofs 维护。[^pmesh-site][^gh-proofmesh][^p953]
- **Our Proof。** GitHub 用户 Our-Proof（信源记录日期 2026-11-27）与仓库 Our-Proof/1-plus-3-representations-of-even-integers；平台为 our-proof.com/goldbach。其 README 称计划由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导；据项目方 2026-12-17 说明，Our Proof 是 OurGoldbachProofs 的前身组织之一，但合并文件未公开。[^gh-ourproof][^gh-ourproof-repo][^ourproof-readme][^ourproof-site][^origin-1217]
- **第三方资源。** GitHub 组织 goldbach-proofs-resources（2026-12-03 创建）自称 “Gold Proofs Third-Party Resources”，早于 OurGoldbachProofs 出现，不属本组织。[^gh-resources]

> [!NOTE]
> **生态不等于组织**
>
> 上述仓库、账号与站点属于 2026 年 11–12 月协作活动及其并行项目的生态；OurGoldbachProofs 是 2026-12-12 才创建的组织，是活动后期的成果归档与基础设施载体之一。2026-12-17 的 goldbach.tech 首页将 OurGoldbachProofs 列为“发起团队”、知乎科学列为“联合发起”，这是公开列示与角色线索，不能据此把整个活动或全部生态仓库写成 OurGoldbachProofs 的项目。[^gb-home-1217][^origin-1217]

### OurGoldbachProofs 的 24 个公开仓库

截至 2026-12-16 快照，OurGoldbachProofs 有 **24 个公开仓库**，全部不是 fork、均未归档，创建时间集中在 2026-12-12 至 2026-12-16。[^gh-api] 本页给出完整清单与按主题的说明。

> 表内“创建日期”为 GitHub API 的 `created_at` 换算为北京时间（UTC+8）后的日期；“主要内容”是对仓库 description 与 README 的摘译或归纳，不是原文引用；“语言”和“许可证”取自 GitHub API 字段。`NOASSERTION` 表示 GitHub 未能识别出标准许可证，不等于没有版权声明；空白表示 API 未返回许可证或语言信息。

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
- `Our-Proof-Nero` 以 Lean 为主，收录 Ziyu Neroli（署名 Our Proof）的多篇论文与证明（含若干 Erdős 问题与猜想条目）；与上述 Goldbach 任务谱系不同，它来自 Our Proof 路线。据项目方 2026-12-17 说明，Our Proof 是 OurGoldbachProofs 的前身组织之一，但合并文件未公开。[^origin-1217] 该仓库与本组织的关系另见[名称与关系](#page-naming)。

### 规范、工具与杂项

- `math-repository-standard`：成果仓库规范与 Codex skill，是组织层面最接近“制度文本”的公开材料。详见[发布与归档实践](#page-publishing)。
- `goldbach-harvest`：2026-12-16 上线的证明模块采集工具，从 `CGandGameEngineLearner/goldbach-proofs` 拉取经 CI 核验的模块；当日连续发布 v0.1.0 至 v0.2.0 四个版本。[^harvest][^gh-api]
- `unfinished_files_for_sharing`：无描述、无许可证，语言字段为 Python；本 wiki 无法从公开元数据判断其具体内容与用途。

### 表注与局限

- **仓库总数 24。** 该数字是 2026-12-16 的 API 返回值；若之后新增、删除或转为私有，数字会变化。本 wiki 未发现已归档仓库，也未发现 fork。
- **许可证字段。** 有 5 个仓库在 API 中未声明许可证（`math-repository-standard`、`Our-Proof-Nero`、`unfinished_files_for_sharing`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`），8 个为 `NOASSERTION`。本 wiki 还发现 API 许可证字段与 README 声明在多处不一致：`char2-twin-primes-goldbach` 的 API 为 `NOASSERTION`、README 写 MIT；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript` 的 API 为 `NOASSERTION`、README 写 Apache-2.0。表中按 API 字段列出，复用前应以仓库内 LICENSE 文件与 README 的最新声明为准。未声明许可证不意味着可以自由使用；需要复用代码或文本时应查看仓库内 LICENSE 文件或联系维护者。
- **“主要语言”只是 GitHub 的统计字段。** 例如 `anon-manuscript`、`abelian-surface-uniform-torsion` 同时包含手稿与 Lean 代码，单一语言字段无法反映全貌。
- **内容描述为自述归纳。** 表中“主要内容”依据仓库 description 与 README 编写；数学上的正确性和优先权未由本 wiki 验证。
- **组织边界。** 上述 24 仓由 OurGoldbachProofs 组织公开；项目生态中的主仓库、平台组织与 Our Proof 账号另有归属，不能与这 24 仓混同。[^gh-api][^gh-main][^gh-goldbach][^gh-ourproof]

<a id="page-publishing"></a>

## 6. 发布与归档实践

本页把 2026 年 11–12 月活动的发布与归档实践分两层整理：**项目层面**是 11-23 发起后至 12 月初，围绕预印本、成果归档、平台仓库与集体署名形成的做法；**组织层面**是 2026-12-12 GitHub 组织 OurGoldbachProofs 创建后，24 个公开仓库中可见的仓库规范、README 证据链、5 项 Zenodo 软件归档与 goldbach-harvest 工具。两层不是同一批材料，引用时应区分“活动期间的预印本/归档”与“组织名下的软件归档”。本页区分“规范文本的要求”与“实际仓库的落实情况”，数学内容与核验边界见[成果与核验状态](#page-results)。

### 项目层面的发布与归档

#### arXiv 预印本

活动期间的论文与阶段性成果主要以 arXiv 预印本公开。以下 5 篇中，4 篇为 2026-11-28 至 12-03 的新预印本，1 篇为 1+1.9 的背景文献；**均为预印本，截至 2026-12-16 快照未见同行评审记录**，本 wiki 未独立复核其数学内容。[^arxiv-linnik][^arxiv-1p9][^arxiv-1p70][^arxiv-1p745][^arxiv-goldbach]

| 日期 | 预印本 | 主题与范围 | 项目 Zenodo 归档 |
| --- | --- | --- | --- |
| 2026-11-28 | [arXiv:2611.38910](https://arxiv.org/abs/2611.38910)[^arxiv-linnik] | 《An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two》：十八个 2 的幂的 Linnik–Goldbach 显式全范围归约；作者 Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community | [10.5281/zenodo.24631099](https://doi.org/10.5281/zenodo.24631099)[^z-linnik] |
| 2026-12-01 | [arXiv:2612.02559](https://arxiv.org/abs/2612.02559)[^arxiv-goldbach] | 《The global 1+2 Goldbach conjecture》：作者 Nero Ziyu Li、Zihao Shen（Our Proof 路线）；11-27 宣布全体偶数 1+2 | [10.5281/zenodo.24603388](https://doi.org/10.5281/zenodo.24603388)[^z-1p2] |
| 2026-12-02 | [arXiv:2612.04463](https://arxiv.org/abs/2612.04463)[^arxiv-1p70] | 《An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers》：充分大偶数的 1+1.70 显式阈值（Li–Liu 表述下 α=1.699998，N0=E_7(14000)），并给出每个偶数 N≥4 的 1+1.9996 界 | [10.5281/zenodo.24739366](https://doi.org/10.5281/zenodo.24739366)[^z-1p70] |
| 2026-12-03 | [arXiv:2612.04863](https://arxiv.org/abs/2612.04863)[^arxiv-1p745] | 《The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight》：1+1.745928 界，并在 Lean 4 中相对公认数学结果形式化验证 | [10.5281/zenodo.24676274](https://doi.org/10.5281/zenodo.24676274)[^z-1p745] |
| 2026-06-01（背景） | [arXiv:2606.05224](https://arxiv.org/abs/2606.05224)[^arxiv-1p9] | 《Theorem (1+1.9) on the Goldbach Conjecture》：1+1.9 背景结果，不是本次活动的成果 | — |

需要特别注意各预印本的**条件与范围**：

- **Linnik–Goldbach 十八个 2 的幂**是构造性归约：摘要给出参数 B=4×10^18、E=61、r=18、端点 H_18=1208925207928610747318272，并**在 GRH 与所提高区间矩界下**讨论偶数 N 的至多十八幂/精确十八幂表示。本 wiki 只写摘要可支持的范围，不断言已无条件证明。[^arxiv-linnik]
- **1+2 预印本**对应 Our Proof 路线 11-27 的宣布（沿陈氏筛法、含 2019 个闭区间与显式线性筛衔接）；11-29 平台队亦宣布独立复核并推进到全体偶数 1+2、完成 1+2 形式化。两支队伍的工作与日期口径不同，本 wiki 不裁判优先权；详见[名称与关系](#page-naming)与[历史沿革](#page-history)。[^arxiv-goldbach][^z-1p2][^bili-005][^bili-006][^bili-007]
- **1+1.70 与 1+1.745928** 是条件/显式阈值结果；1+1.745928 的形式化验证是“相对公认数学结果”，不等于从零无条件验证。不要把它们写成“证明了强哥德巴赫”。[^arxiv-1p70][^arxiv-1p745]

#### Zenodo 归档（项目层面）

项目层面的 Zenodo 记录共 5 条，其中 4 条与上述预印本对应，1 条为平台每日快照：[^z-1p2][^z-linnik][^z-1p70][^z-1p745][^z-platform]

- **The global 1+2 Goldbach conjecture** — [10.5281/zenodo.24603388](https://doi.org/10.5281/zenodo.24603388)，信源记录日期 2026-11-27，对应 11-27 的 1+2 宣布与 arXiv:2612.02559。[^z-1p2]
- **An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two** — [10.5281/zenodo.24631099](https://doi.org/10.5281/zenodo.24631099)，信源记录日期 2026-11-28，对应 arXiv:2611.38910。[^z-linnik]
- **An explicit threshold for 1+1.70 in Goldbach's problem and a bound for all even integers** — [10.5281/zenodo.24739366](https://doi.org/10.5281/zenodo.24739366)，信源记录日期 2026-12-02，对应 arXiv:2612.04463。[^z-1p70]
- **The (1+1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（vv9.3）** — [10.5281/zenodo.24676274](https://doi.org/10.5281/zenodo.24676274)，信源记录日期 2026-12-02，对应 arXiv:2612.04863；标题带版本标记 vv9.3。[^z-1p745]
- **Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）** — [10.5281/zenodo.25247742](https://doi.org/10.5281/zenodo.25247742)，信源记录日期 2026-12-15。这是**平台状态的每日快照归档**，不是数学成果；本 wiki 未核对快照内容与平台页面的逐项一致性。[^z-platform]

这些项目层面记录与组织层面 OurGoldbachProofs 名下的 5 项软件归档（10 条 DOI，见下节）是两套材料；后者由 GitHub 组织在 12-13 至 12-14 以 Organizational creator 发布，前者对应活动期间的论文与平台快照。[^zenodo-api]

#### GitHub 仓库与集体署名

项目层面的代码主要在主仓库与平台相关账号：

- **主仓库与平台账号。** CGandGameEngineLearner/goldbach-proofs 创建于 2026-11-23，是平台主仓库；同期或稍后还有 Goldbach-Proofs（2026-12-01）、ProofMesh-org（2026-12-09）与 GitHub 用户 Our-Proof（2026-11-27 记录）等账号与组织。它们与 OurGoldbachProofs（2026-12-12 创建）是不同账号。[^gh-main][^gh-goldbach][^gh-proofmesh][^gh-ourproof][^org]
- **集体署名。** Linnik 预印本的作者栏包含 “Contributors from the Goldbach Open Conjecture Platform” 与 “the Zhihu AI4S Community”，作者个人署名为 Zhengwang Luo、Xidan Song；1+2 预印本作者为 Nero Ziyu Li、Zihao Shen（Our Proof 路线，README 称由 X-Region 发起、二人共同领导）；11-29 会师与平台队 1+2 形式化则以平台队/社区名义在 B 站等渠道记录。[^arxiv-linnik][^arxiv-goldbach][^ourproof-readme][^bili-005][^bili-006][^bili-007]
- **官网列示。** 2026-12-17 抓取的 goldbach.tech 中文首页列“发起团队: OurGoldbachProofs”“联合发起：知乎科学”，并称活动由知乎答主 @lifesize 在 AI4S 讨论社群“研 Club”发起、与知乎科学共同推动；英文页作 “Founding team” 与 “Co-initiator”。这是项目层面对发起方角色的公开列示，但页面没有给出法人、出资或治理安排。[^gb-home-1217]

需要注意：组织规范（下节）要求“新生成论文的作者栏统一为 OurGoldbachProofs”，这是 12-12 之后面向组织仓库的规则，**不追认或改写**活动期间已发布的预印本作者栏；引用预印本时应按预印本原署名，引用组织仓库时按仓库 README 署名。

### 组织层面的发布与归档

2026-12-12 之后，OurGoldbachProofs 集中公开 24 个仓库；其中可见的发布实践包括一份仓库规范、一套 README/CI/公理审计的写法、五项 Zenodo 软件归档，以及把已核验模块导入用户仓库的工具。

#### 仓库规范：math-repository-standard

`math-repository-standard` 是组织的成果仓库规范，附一个 Codex skill（`skills/math-repository-standard/SKILL.md` 与 `assets/README.template.md`）。其 README 对每个数学成果仓库提出四项发布验收标准：[^standard]

| 验收项 | 要求 |
| --- | --- |
| 1. 仓库标识 | 标题、About、Topics 明确，使仓库可被检索与识别。 |
| 2. README 内容 | 写明核心结论、假设、数学改进、核验状态、定理与手稿入口、证明路线、复现命令与来源。 |
| 3. 核验与贡献记录 | 用可查的提交、任务、CI、公理审计支持声明；列出关键贡献者与事件，时间精确到分钟并带时区。 |
| 4. 论文与归档 | **新生成论文的作者栏统一为 OurGoldbachProofs**；个人贡献在致谢与 README 中记录；公开归档链接对应实际版本。 |

规范中的示例仓库是 `Goldbach-Proofs/binary-goldbach-chowla`，属于 Goldbach-Proofs 组织，**不是 OurGoldbachProofs 的仓库**；其 Zenodo 归档 10.5281/zenodo.24971842 同样不是本组织的归档。[^gh-chowla]

规范文本本身未声明许可证，也未署名个人贡献者；本 wiki 未核查该仓库内模板文件与 README 是否逐字一致。

#### README 与证据链的常见写法

从 24 个仓库的 README 与元数据可以归纳出几种反复出现的做法：

- **上游来源与合入时间。** 来自 Goldbach Proofs 主平台任务的仓库，通常给出上游仓库、任务编号、PR 编号与合入时间（精确到秒，带时区）。例如 `erdos-p953` 记录 PR #10137 于 2026-12-12 15:54（北京时间）合入；`fi-prime-plus-p6` 记录 PR #10896 于 2026-12-14 09:41:05（北京时间）首次合入。[^p953][^fi]
- **独立 CI 与公理审计。** 常见组合是 `Audit.lean` + `#print axioms` + 独立 GitHub Actions 运行编号，并明确“只接受 `propext`、`Classical.choice`、`Quot.sound` 三条标准公理”。`erdos-p953` 的审计覆盖主定理与 11 个支撑声明，12 项公理列表均为标准三公理、无 `sorryAx`；`integer-skolem-lean` 的 `check.py` 输出“PASS: 47 declarations”；`char2-twin-primes-goldbach` 记录 19,268 项构建任务、0 错误 0 警告 0 sorry。[^p953][^skolem-lean][^char2]
- **明确写出边界。** 较好的例子是 `fi-prime-plus-p6` 直接写“没有推出强哥德巴赫猜想”，`erdos-p953` 只主张下界，`thomas-fermi-choquard-uniqueness` 只主张唯一性；`abelian-surface-uniform-torsion` 与 `fq-char3-exp-two-point-chowla` 则分别用“7 题开放、根构建只是条件装配”与“7 项解析输入”说明 Lean 覆盖范围。[^fi][^p953][^tfc][^abelian][^char3]
- **优先权措辞。** 多数 README 把“首次”限定为“上游任务首次验收”或“项目首次”，并注明全球优先权未确认或不主张全球首证；Kellner 与 integer-skolem 两仓还主动列出更早的公开工作。[^kellner][^skolem-lean]
- **项目方自评。** 一些 README 或 `anon-manuscript` 附有“数学影响力自评”“量级评分”等表格，并注明“作者判断、仅供选题参考”。这些不是同行评议结论，本 wiki 不将其当作独立评价。[^anon]

#### Zenodo 归档（组织层面）

截至 2026-12-16，DataCite 上 creator（nameType: Organizational）为 OurGoldbachProofs 的软件归档共有 **5 项、10 条 DOI 记录**，每项各有两条成对 DOI，均标为 v1.0.0、资源类型 Software、许可 Apache-2.0；DataCite 只用 `HasVersion`/`IsVersionOf` 互指、没有单独的 concept DOI 字段，本 wiki 按 Zenodo 惯例把较小号称为“概念 DOI”、较大号称为“版本 DOI”。[^zenodo-api] 2026-12-16 信源注册表在同号段（`zenodo-2515*` 与 `zenodo-2518*`）收录了其中 4 项（8 条）；第 5 项 `Number Theory Tools and Formal Reductions`（`25158371`/`25158372`，2026-12-13 发布，对应 `anon-manuscript` v1.0.0）未被信源库收录，由本 wiki 在编制时通过 DataCite 补充核对。[^z-anon-c][^z-anon-v]

| 成果 | 归档标题（原始标题） | 概念 DOI | 版本 DOI | 发布日期 |
| --- | --- | --- | --- | --- |
| `gaussian-five-prime-squares` | Five squares of odd Gaussian primes: a Lean 4 formalization[^z-gauss-c][^z-gauss-v] | [10.5281/zenodo.25156354](https://doi.org/10.5281/zenodo.25156354) | [10.5281/zenodo.25156355](https://doi.org/10.5281/zenodo.25156355) | 2026-12-13 |
| `anon-manuscript` | Number Theory Tools and Formal Reductions[^z-anon-c][^z-anon-v] | [10.5281/zenodo.25158371](https://doi.org/10.5281/zenodo.25158371) | [10.5281/zenodo.25158372](https://doi.org/10.5281/zenodo.25158372) | 2026-12-13 |
| `oeis-a179967` | Permutations with large adjacent differences (OEIS A179967) in Lean 4[^z-a179967-c][^z-a179967-v] | [10.5281/zenodo.25181630](https://doi.org/10.5281/zenodo.25181630) | [10.5281/zenodo.25181631](https://doi.org/10.5281/zenodo.25181631) | 2026-12-14 |
| `integer-skolem-lean` | The integer Skolem problem and effective zero sets of linear recurrences in Lean 4[^z-skolem-c][^z-skolem-v] | [10.5281/zenodo.25181671](https://doi.org/10.5281/zenodo.25181671) | [10.5281/zenodo.25181672](https://doi.org/10.5281/zenodo.25181672) | 2026-12-14 |
| `kellner-bernoulli-denominators` | Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4[^z-kellner-c][^z-kellner-v] | [10.5281/zenodo.25181723](https://doi.org/10.5281/zenodo.25181723) | [10.5281/zenodo.25181724](https://doi.org/10.5281/zenodo.25181724) | 2026-12-14 |

查阅这些记录时要注意：

- **已核实 5 项成果被归档。** 其余 19 个仓库没有本组织名下的 Zenodo 记录；不能把“有 README/CI”与“已归档”混为一谈。信源库只收录了其中 4 项，引用 `anon-manuscript` 归档时须注明其来自 DataCite 补充核对。
- **信源库同号段的另外 4 条不属于本组织。** `25154771/25154772` 的 creator 为其他 Zenodo 用户（Granville 的 smooth numbers 问题），`25184003` 的 creator 是 Du, Changlong（特征二孪生素数/强 Goldbach，与 `char2-twin-primes-goldbach` 主题相关但为个人发布），`25186663` 的 creator 是 Li, Nero Ziyu 与 Shen, Zihao（The global 1+2 Goldbach conjecture，v2）。它们与 OurGoldbachProofs 的归档是不同作者的记录。[^zenodo-api][^char2][^nero]
- **版本含义。** 注册表标题带“（v1.0.0）”；DataCite 描述说明 Gaussian 的结果是“实部奇、虚部被 4 整除的充要条件，无范数阈值”，A179967 是“n>5 的闭式与 n≥0 的生成函数”，Skolem 是“零点存在判定与完整零集”，Kellner 是“九个正整数解”。`Number Theory Tools and Formal Reductions` 是 `anon-manuscript` 的合集归档，DataCite 描述称其收录 20 个研究项目的手稿、推导笔记、Lean 4 源码与验证脚本，并明确“Some proofs are partial or conditional”。这些描述与仓库 README 的限定大体一致；本 wiki 未另行核对 DataCite 的全文字段。[^z-anon-c]
- **integer-skolem 归档只含整数版。** 该仓当前主分支还覆盖代数输入与受限正性，这些不在 Zenodo v1.0.0 中。[^skolem-lean]

#### 论文署名惯例

规范要求“新生成论文的作者栏统一为 OurGoldbachProofs”，个人贡献写在致谢与 README。实际可见的公开文本中：

- `erdos-p953` 的引用格式写为 “ProofMesh contributors. Erdős Problem 953: … archive-2026-12-12, commit 34249b7. Maintained by OurGoldbachProofs.”，把 ProofMesh 参与者列为工作贡献者、OurGoldbachProofs 列为维护方。[^p953]
- `Our-Proof-Nero` 则以个人名义署名 “Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”，属于以 Our Proof 署名的个人合集，不是组织统一署名的论文；项目方 2026-12-17 说明将 Our Proof 列为 OurGoldbachProofs 的前身组织之一，但合并文件未公开，本 wiki 不据此判断该仓库与平台当前的隶属关系。[^nero][^origin-1217]
- `char2-twin-primes-goldbach` 的主体代码版权署名为 Changlong Du（`@429349613`），README 记录其完成提取、验证与发布；这是上游个人工作的整理与发布，不能仅凭组织仓库就写成“组织原创”。[^char2]
- `general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 等手稿 README 的作者栏为 “Anon.”；本 wiki 未在信源注册表中找到对应的正式发表记录。[^skolem-paper][^fouvry][^noncm]
- 上述组织规范与署名实践面向 12-12 之后的组织仓库；活动期间的 5 篇预印本按各自作者栏署名（含 Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community、Our Proof 等），两者不能互相替代。[^arxiv-linnik][^arxiv-goldbach][^ourproof-readme]

#### goldbach-harvest：让其他仓库复用已核验模块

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
4. **未见同行评议流程。** 截至快照，24 个仓库的 README 中没有经独立期刊或会议同行评议的记录；项目层面的 5 篇预印本同样是预印本。多处明确写“未经同行评议”，引用的可靠性应结合具体仓库的 Lean 审计、手稿状态与外部对照判断，见[成果与核验状态](#page-results)。
5. **项目记录与组织归档是两套。** 项目层面的 5 条 Zenodo（4 篇论文/成果 + 1 条平台每日快照）与组织层面的 5 项/10 条软件归档不是同一批材料；不能把平台快照当作数学成果，也不能把组织归档当作活动期间论文的替代引用。[^z-platform][^zenodo-api]

<a id="page-naming"></a>

## 7. 名称与关系

2026-11-23 晚发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”活动，涉及多个并行的项目、平台、团队与账号：Goldbach Proofs 平台（goldbach.tech）、Our Proof（our-proof.com/goldbach）、知乎 AI4S 社群，以及 2026-12-12 才创建的 GitHub 组织 OurGoldbachProofs。中文讨论中，“OurGoldbachProofs”“Goldbach Proofs”“Our Proof”“Goldbach-Proofs”“ProofMesh”“MYGO”等名称时常被混用，有的指 GitHub 账号，有的指网站，有的指活动或团队。**“MYGO”与 Our Proof 是据项目方 2026-12-17 说明的两个前身组织**，与当前 OurGoldbachProofs 有沿革关系；但合并文件未公开，不能写成已证实的公开事实。本页先给出名称对照，再按证据层级说明 MYGO 名称沿革与几个容易混淆的问题，最后并列 1+2、1+3 的归属叙事。

> [!WARNING]
> **先看结论**
>
> - 本条目记述的主体是 2026-11-23 晚在知乎 AI4S 社群“研 Club”发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动及其成果；**OurGoldbachProofs 是 2026-12-12 创建的 GitHub 组织，是活动后期的成果归档与基础设施载体之一**，不是活动本身，也不是唯一主体。Goldbach Proofs 平台、Our Proof 团队与知乎 AI4S 社群是活动期间的并行主体。[^origin-1217][^gb-site][^media-scol]
> - **据项目方 2026-12-17 说明**，OurGoldbachProofs 的前身是早期主导该项目的国内组织 **MYGO（Million Youth Goldbach Organization）** 与 **Our Proof**，两个组织合并为 OurGoldbachProofs；委托方在同日早些时候曾转述为“与海外 OurGoldbachProofs 团体合并”，随后更正。合并时间、协议与正式公告未公开，详见下节。[^origin-1217]
> - **2026-11-29 的 B 站置顶评论**已以“Million Youth Goldbach Organization（MYGO）项目组”自称，并提到“中心组”；这是可公开核对的早期名称一手材料。[^mygo-comment]
> - **2026-12-17 的 goldbach.tech 中文首页**列“发起团队: OurGoldbachProofs”“联合发起：知乎科学”，并称活动由知乎答主 @lifesize 在 AI4S 讨论社群“知乎研 Club”发起、与知乎科学共同推动；英文页作 “Founding team” 与 “Co-initiator”。这佐证本组织是平台的发起团队，但页面没有出现 MYGO、Our Proof、合并过程或治理安排。[^gb-home-1217]
> - Goldbach Proofs 与 Our Proof 对 1+2、1+3 的成果归属叙事不同；1+2 有 11-27 Our Proof 宣布与 11-29 平台队独立复核并推进两路，1+3 由平台队完成 Lean 验证，日期口径亦有差异。本 wiki **不对优先权作裁判**，按来源并列。[^ourproof-site][^gb-site][^bili-005][^bili-006][^arxiv-goldbach]

### 名称对照

| 名称 | 指代什么 | 与本条目的关系 |
| --- | --- | --- |
| **活动名**：“数千 Agent 合作攀登证明强哥德巴赫猜想” / “一起来解决哥德巴赫猜想” | 2026-11-23 晚由知乎答主 @lifesize 在知乎 AI4S 社群“研 Club”提出、70 多人响应、数小时内上线平台的开放数学协作活动；部分报道与知乎专栏以“百万人一起做数学”“一起来解决哥德巴赫猜想”叙述 | 本条目记述的主体活动；知乎专栏 2026-12-09 有活动全景回顾，四川在线、科学网等有报道[^gb-site][^zhihu-9][^zhihu-12][^media-scol][^media-sciencenet] |
| **OurGoldbachProofs** | GitHub 组织，2026-12-12 创建；截至 2026-12-16 有 24 个公开仓库，blog 字段指向 goldbach.tech。据项目方说明，为 MYGO 与 Our Proof 两个前身组织合并后的现组织 | 活动后期的成果归档与基础设施载体之一，不是活动主体；本条目名称沿革的讨论对象[^org][^gh-api][^origin-1217] |
| **Million Youth Goldbach Organization（MYGO）** | 早期国内项目组名称；2026-11-29 项目组置顶评论已使用，评论称“我们现在真的叫这个名字了” | 据项目方说明为本组织前身组织之一，与 Our Proof 合并为 OurGoldbachProofs；不是 GitHub 账号名，合并细节待补[^mygo-comment][^origin-1217] |
| **Goldbach Proofs** | 以 [goldbach.tech](https://www.goldbach.tech/?lang=zh) 为入口的公开协作平台，页面标题自称“Goldbach Proofs 研究台——数千 Agent 合作攀登证明强哥德巴赫猜想”；另有 movan.tech/goldbach 中文研究台与知乎 AI Works 项目页（210995） | 2026-11-23 晚发起后数小时内上线；本组织 blog 字段指向该站；2026-12-17 中文首页将本组织列为“发起团队”链接，知乎科学为“联合发起”；多个组织仓库的工作来自该平台任务[^gb-site][^gb-home-1217][^org][^movan-zh][^zhihu-aiworks][^origin-1217] |
| **Our Proof** | 2026-11-24 由牛津大学数学博士生申紫豪（Zihao Shen）与帝国理工学院博士生李子愚（Nero Ziyu Li）发起、以 [our-proof.com/goldbach](https://our-proof.com/goldbach) 为平台的另一条路线；仓库 README 称由 X-Region 发起、二人共同领导，11-27 宣布全体偶数 1+2 | 据项目方说明为 OurGoldbachProofs 的前身组织之一，与 MYGO 合并为现组织；公开材料与平台页面未确认合并。本组织有仓库与署名层面的交集（Our-Proof-Nero）；人员身份对应无公开证据；本 wiki 不判断现组织对平台当前运营或控制关系[^ourproof-site][^ourproof-about][^ourproof-readme][^nero][^origin-1217][^media-scol][^media-sciencenet] |
| **知乎科学 / 知乎 AI4S 社群“研 Club”** | 活动的发起社群与联合发起方；知乎科学是知乎平台账号，知乎 AI Works 项目 210995 收录项目页；2026-11-28 的线上研讨会由 AI×Math 社区与知乎科学主办 | 平台与活动的并行主体，不是 GitHub 组织；2026-12-17 首页列为“联合发起”[^gb-home-1217][^zhihu-aiworks][^wechat-meet][^media-scol] |
| **Goldbach-Proofs** | 另一个 GitHub 组织，2026-12-01 创建 | 与 OurGoldbachProofs 是两个不同账号；关系未见公开说明[^gh-goldbach] |
| **ProofMesh** | 以 [proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/) 为站点的协作项目，另有 GitHub 组织 ProofMesh-org（2026-12-09） | erdos-p953 的证明署名“ProofMesh contributors”，由 OurGoldbachProofs 维护[^pmesh-site][^p953][^gh-proofmesh] |
| **CGandGameEngineLearner/goldbach-proofs** | Goldbach Proofs 项目的主仓库，2026-11-23 创建 | goldbach-harvest 从该仓库采集经 CI 核验的模块；其 CONTRIBUTING.md 是平台贡献规范[^gh-main][^gh-main-contrib][^harvest] |
| **goldbach-proofs-resources** | GitHub 组织，2026-12-03 创建；其自称“Gold Proofs Third-Party Resources” | 第三方资源类账号，早于 OurGoldbachProofs 出现，不属本组织[^gh-resources] |

表中所列各名称的创建时间与仓库数均以 2026-12-16 快照为准；平台与组织状态此后可能变化。

### “MYGO”名称沿革与核查

信源库 2026-12-16 快照的命名规则曾把 MYGO 记为“无信源支持”；本 wiki 依据 2026-11-29 的 B 站置顶评论与 2026-12-17 的项目方说明（由委托方转述），将其修订为“本组织前身组织之一（早期名称）”，并把 Our Proof 列入前身构成；以下按证据层级呈现。

> [!NOTE]
> **更正记录（2026-12-17）**
>
> 委托方最初转述为“MYGO 与海外的 OurGoldbachProofs 团体合并”，随后更正为“OurGoldbachProofs 的前身是 Our Proof 与 MYGO，两个组织合并为 OurGoldbachProofs”。本页及全站相关表述均采用更正后的版本；两次表述都来自项目方说明（由委托方转述），均无公开合并文件。

1. **公开一手材料：B 站置顶评论（2026-11-29）。** 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的 UP 主 NappuHidda 在置顶评论中写道：“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”。评论还称“就在29日，千早爱音（Visio-Vanitas/stellarei）完成了对全体偶数1+2的形式化验证”，感谢其贡献，并邀请“对数学有所研究的成员踊跃地加入中心组，进行路线规划和统筹设计”，文末列出 www.goldbach.tech 与 our-proof.com 两个站点。[^mygo-comment][^bili-005] 该评论于 2026-11-29 23:20:22（北京时间）发布，获 139 赞；2026-12-17 通过 Bilibili 评论 API 读取原文，与用户提供的截图一致。
2. **项目方说明（2026-12-17，委托方转述）。** 据委托方转述的项目方说明：OurGoldbachProofs 的前身是 MYGO 与 **Our Proof** 两个组织，二者合并为 OurGoldbachProofs。MYGO 是最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目的国内组织；Our Proof 以 our-proof.com/goldbach 为平台，其仓库 README 称由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^ourproof-readme] 委托方在同日早些时候曾转述为“MYGO 与海外的 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明没有附合并公告、协议、日期、成员名单或正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现。[^origin-1217]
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

#### 活动经过与可以核实的交集

活动的时间线见[历史沿革](#page-history)。名称与关系层面可以核实的交集主要有：

- **发起与网站指向。** 2026-11-23 晚，lifesize 在知乎 AI4S 社群“研 Club”提出“哥猜的全球 Agent 打团”，70 多人响应，数小时内上线 Goldbach Proofs 平台；11-24 Our Proof 以 our-proof.com/goldbach 发起另一条路线。[^media-scol][^media-sciencenet][^gb-site][^ourproof-site] 组织资料的 blog 字段为 https://www.goldbach.tech ，2026-12-17 实时抓取的中文首页把 OurGoldbachProofs 列为“发起团队”链接，把知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。据项目方说明，本组织由早期主导该项目的国内 MYGO 与 Our Proof 两个组织合并而来；这与官网“发起团队”的列示在方向上一致，但官网未出现 MYGO、Our Proof 或合并过程，合并文件、法人、出资与治理结构仍未公开。[^org][^gb-home-1217][^origin-1217]
- **两路成果与“会师”。** 11-27 平台队完成全体偶数 1+3 的 Lean 验证，Our Proof 宣布全体偶数 1+2；11-28 举行线上研讨会（同济大学陈小杨主持，AI×Math 社区与知乎科学）；11-29 平台队独立复核并推进到全体偶数 1+2，两支队伍“会师”，当晚完成 1+2 形式化。11-28 至 12-03 先后公开 Linnik–Goldbach、1+2、1+1.70、1+1.745928 预印本与归档。[^media-scol][^media-sciencenet][^wechat-meet][^bili-006][^bili-007][^arxiv-linnik][^arxiv-goldbach][^arxiv-1p70][^arxiv-1p745]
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

Goldbach Proofs 与 Our Proof 对弱哥德巴赫型成果的归属有不同说法，信源库与社区讨论对此保留了双方叙事：

| 来源 | 说法 |
| --- | --- |
| Our Proof 页面 | 把 **1+3** 归功于 goldbach.tech／千早爱音，把 **1+2** 归功于 Our Proof；与主站叙事不同[^ourproof-site] |
| Goldbach Proofs 主站及关联视频 | 主站以“数千 Agent 合作”叙述整体进展；项目关联视频标题把 1+3 阶段性成果归于“千早爱音”[^gb-site][^bili-005] |
| arXiv:2612.02559 | 论文题为《The global 1+2 Goldbach conjecture》，作者为 Nero Ziyu Li、Zihao Shen；信源登记备注同样记录了双方对 1+2 归属的不同叙事[^arxiv-goldbach] |
| **Our-Proof-Nero** README | 署名“Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”；与前述 arXiv 作者姓名的排列不同，信源未直接说明二者是否为同一人的不同署名[^nero] |
| 媒体与社区记录 | 2026-12-16 四川在线、12-10 科学网等报道 11-27 完成全体偶数 1+3 的 Lean 验证（平台队罗同学、武汉大学宋熙聃），以及 1+2 的两支队伍；B 站视频 bi-005/006/007 分别以“阶段性成果 2026.11.26”“两支国人团队同时使用AI攻克全体偶数1+2”“丰川祥子证明哥德巴赫1+2阻击千早爱音”为题记录 11-28 至 11-30 的社区进展；知乎问题 12-03 以“两支华人社区队伍通过AI和公众协作尝试证明哥德巴赫猜想，几乎同时攻克了全体偶数1+2”为题；知乎专栏 12-09 做活动全景回顾[^media-scol][^media-sciencenet][^media-nandu][^bili-005][^bili-006][^bili-007][^zhihu-1][^zhihu-12] |

本 wiki 不对“谁先证明”“全球首证归谁”作裁判，也不把任一方的自我陈述当作已核实的优先权；相关数学内容及核验边界见[成果与核验状态](#page-results)。具体而言：

- **1+3。** 平台队罗同学（四川大学，媒体称 2022 级本科生/大三，化名“千早爱音”）与武汉大学教师宋熙聃完成全体偶数 1+3 的 Lean 验证；四川在线、科学网记 11-27，B 站 bi-005 标题写“阶段性成果 2026.11.26”（11-28 发布）。日期差异在正文并列，不择一为“官方日期”。[^media-scol][^media-sciencenet][^bili-005]
- **1+2。** Our Proof 11-27 下午宣布全体偶数 1+2（沿陈氏筛法、含 2019 个闭区间与显式线性筛衔接），预印本 arXiv:2612.02559（12-01 提交，作者 Nero Ziyu Li、Zihao Shen），Zenodo 24603388（11-27）；平台队 11-29 晚独立复核并推进到全体偶数 1+2，两队 11-29“会师”，当晚完成 1+2 形式化/Lean 验证。B 站 bi-006（11-30）与 bi-007（11-29）为社区记录。[^media-sciencenet][^media-scol][^media-nandu][^arxiv-goldbach][^z-1p2][^bili-006][^bili-007]
- **需要特别注意，Our-Proof-Nero 只是本组织的一个仓库名**，不能据此推出本组织即 Our Proof 平台本身；项目方说明将 Our Proof 列为前身组织，但合并文件未公开，Our Proof 的公开页面也未提及合并。[^nero][^origin-1217][^ourproof-site]

### 容易混淆的同名与个人资料

- **大小写与连字符。** OurGoldbachProofs 与 Goldbach-Proofs 是两个 GitHub 账号；Our Proof（空格）是项目/组织名，Our-Proof 是其 GitHub 账号名，our-proof.com 是其平台域名；OurGoldbachProofs 的仓库 Our-Proof-Nero 是一个成果合集，不等于 Our Proof 平台或组织本身。[^org][^gh-goldbach][^gh-ourproof][^nero]
- **“goldbach-proofs”与“Goldbach Proofs”。** 前者常见于主仓库名 CGandGameEngineLearner/goldbach-proofs；后者是平台/项目名。另有 goldbach-proofs-resources 是第三方资源账号，不等于平台官方组织。[^gh-main][^gh-resources]
- **动画梗与角色名。** 以千早爱音、丰川祥子等角色名叙述数学进展的视频，是社区表达方式；相关名称与个人资料不能用作组织层面的独立证据。[^bili-005][^bili-007][^mygo-comment]
- **“MyGO”作为普通词。** 除本文讨论的组织曾用名外，“mygo”还可能出现在动画、个人简介或其他社区语境中，检索时需结合上下文，不宜把同名内容一概当作本项目材料。

### 引用与写作建议

编写本条目或其他材料时，建议遵循以下用语：

- **先写活动，再写组织。** 首次介绍写“2026-11-23 晚在知乎 AI4S 社群‘研 Club’发起、数小时内上线平台的开放数学协作活动”，再说明 OurGoldbachProofs 是 2026-12-12 创建的 GitHub 组织、活动后期的成果归档与基础设施载体之一；不要把整个活动写成 OurGoldbachProofs 的项目。[^origin-1217][^gb-home-1217]
- 首次出现写全称 **OurGoldbachProofs（GitHub 组织）**，并给出版本快照日期；如涉及名称沿革，可写“据项目方说明（2026-12-17），前身为早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为 OurGoldbachProofs”；委托方同日早先的“海外 OurGoldbachProofs 团体”转述已更正，不宜再沿用，并注明证据层级。[^origin-1217]
- 不把 MYGO 写成当前 GitHub 账号的正式全称，也不写成“无信源支持/纯属传闻”；涉及合并经过时注明“据项目方说明”，涉及早期名称时优先引 2026-11-29 的 B 站置顶评论。[^mygo-comment]
- 提到平台时写 **Goldbach Proofs（goldbach.tech）** 或 **Our Proof（our-proof.com/goldbach）**；提到团队时写 **平台队**、**Our Proof 团队** 或 **知乎 AI4S 社群**；提到 GitHub 账号时加“GitHub 组织”或仓库全名，避免彼此混淆。
- 提到 1+2、1+3 归属时注明“据某方页面/README/报道”，两支队伍并列，不要把任何一方主张写成无争议事实，也不裁判优先权。
- 本 wiki 是独立编写的资料条目，**不是 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎的官方出版物**；引用本 wiki 时亦不应写成“官方介绍”。

<a id="page-sources"></a>

## 8. 信源与引用

本 wiki 记录 2026-11-23 晚由知乎 AI4S 社群「研 Club」的 lifesize 发起的「哥德巴赫猜想全球 Agent 打团」活动、此后两周协作平台队与 Our Proof 两条路线的阶段成果，以及 2026-12-12 创建的 GitHub 组织 OurGoldbachProofs 的公开仓库与归档。事实基础是 yukitakasama 编制的信源登记库 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources)（2026-12-16 快照），以及编写时直接读取的 GitHub、Zenodo（DataCite）公开元数据、各仓库 README、平台页面与报道原文。本页说明这些材料的口径、引用方式、未做的事与局限，并在末尾列出全部 **90 条**参考条目。本 wiki 是独立审阅稿，不是 OurGoldbachProofs、Goldbach Proofs、Our Proof、ProofMesh 或知乎方面的官方出版物。

### 信源库概览

| 项目 | 说明 |
| --- | --- |
| 仓库 | [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources)，快照日期 2026-12-16 |
| 规模 | 340 条记录：330 条 listed（已登记）与 10 条 candidates（未核实线索） |
| 内容 | **仅元数据**：标题、URL、来源、作者、日期、类型、语言、分级与核验备注；不含文章正文、摘要或分析 |
| 涵盖 | 2026 年 11–12 月的 Goldbach Proofs（goldbach.tech）与 Our Proof（our-proof.com）相关材料，含平台与项目页面、仓库、Zenodo 归档、论文、社区与媒体内容 |
| 分级 | A、B、C、D 四级（330 条 listed 中 A 48、B 133、C 136、D 13；10 条 candidates 均为 D 级）；核验方式分 api、page、search-only、unverified 四种 |
| 许可 | 数据与文档 CC BY 4.0，脚本 MIT；署名 yukitakasama |
| 关联性 | 信源库自述独立、不与任何项目关联，是独立资料汇编 |

本页 90 条参考条目是信源库与直接读取材料的**选择**，不是信源库 340 条的全集：77 条为信源库的 listed 记录，2 条为信源库未收录、编制时通过 DataCite 补充核对，11 条为编写时直接读取或据快照整理的材料；无一条来自 10 条 candidates。相较上一版的 63 条，本版保留原有 63 条并新增 27 条（公开报道 9、社区讨论与活动记录 5、项目与平台页面 4、arXiv 预印本 4、Zenodo 归档 5），同时把分组调整为七组（上一版的组织与 24 个公开仓库、组织 Zenodo 归档两组保留，原“平台、项目与背景材料”组拆分重排，并新增项目论文组与公开报道组）。

需要强调的是：信源库只登记“有什么、在哪里、何时可见”，**不判断这些材料中的数学主张是否成立**。本 wiki 对具体定理、证明与优先权的转述，均来自仓库 README、论文页面或平台自述，并在正文标明其性质。

### 90 条参考条目的来源构成

| 来源类别 | 条数 | 说明 |
| --- | --- | --- |
| 信源库 listed 记录 | 77 | 来自 340 条中的 330 条 listed；A 级 32、B 级 45；api 50、page 21、search-only 6 |
| 信源库未收录、编制时补充核对 | 2 | `z-anon-c`、`z-anon-v`（DataCite 记录 `zenodo-25158371`、`zenodo-25158372`，B 级 · api 核验，对应 anon-manuscript v1.0.0） |
| 编写时直接读取或据快照整理 | 11 | `goldbach-snapshot`、`gh-api`、`gh-issues`、`zenodo-api`、`readmes`、`gb-home-1217`、`ourproof-readme`、`gh-main-contrib`、`mygo-comment`、`origin-1217`、`wechat-meet`；无信源记录编号，亦无 tier/verification 标注 |
| **合计** | **90** | 信源库 listed 77 条＋DataCite 补充 2 条＋直接读取 11 条＝90 条 |

- 77 条信源库记录全部为 listed，无一条来自 candidates（candidates 均为 D 级、仅 search-only，不进入正文引用）。其记录 id 可在 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 的 `data/sources.json` 中逐条对照。
- 2 条 DataCite 补充记录对应 `anon-manuscript` 的 v1.0.0 概念 DOI 与版本 DOI；信源库 2026-12-16 快照未收录这两条，脚注已注明“信源库未收录，编制时补充核对”。
- 11 条直接读取材料不套用信源库的 tier/verification：`gh-api`、`zenodo-api`、`readmes` 等 API 与仓库抓取，`gb-home-1217`、`mygo-comment`、`origin-1217`、`wechat-meet`、`gh-issues`、`gh-main-contrib` 等 2026-12-17 实时抓取或读取，以及 `ourproof-readme`、`goldbach-snapshot`，均在脚注写明日期、方式与证实范围。

### 相对上一版新增的 27 条

| 类别 | 条数 | 别名 |
| --- | --- | --- |
| 公开报道 | 9 | `media-scol`、`media-sciencenet`、`media-shobserver`、`media-nandu`、`media-ithome`、`media-sina1129`、`media-qq1203`、`media-1631203`、`media-minimax` |
| 社区讨论与活动记录 | 5 | `zhihu-12`、`zhihu-1`、`bili-006`、`bili-007`、`wechat-meet` |
| 项目与平台页面 | 4 | `movan-zh`、`gb-problems`、`zhihu-aiworks`、`ourproof-submissions` |
| arXiv 预印本 | 4 | `arxiv-linnik`、`arxiv-1p9`、`arxiv-1p70`、`arxiv-1p745` |
| Zenodo 归档 | 5 | `z-1p2`、`z-linnik`、`z-1p70`、`z-1p745`、`z-platform` |
| **合计** | **27** | |

其中 `arxiv-1p9` 是 2026-06 的 1+1.9 背景论文（arXiv:2606.05224），其余 4 篇为活动期间的预印本；`movan-zh` 是 movan.tech 上的中文“哥德巴赫研究台”页面，`gb-problems` 是 goldbach.tech 的更多猜想分站，`zhihu-aiworks` 是知乎 AI Works 作品页（项目 210995），`ourproof-submissions` 是 Our Proof 的提交与进度页；`wechat-meet` 为 2026-11-28 线上研讨会的通知与会议信息（陈小杨主持）；`bili-006`、`bili-007` 为 2026-11-28、11-29 的两条 B 站视频记录；`zhihu-12`、`zhihu-1` 为两条 search-only 的知乎条目（活动全景专栏与讨论问题）；`gb-home-1217` 已在上一版 63 条内，不属于本版新增。新增的 5 条 Zenodo 归档为 1+2、Linnik 十八幂、1+1.70、1+1.745928 的论文归档与平台每日快照 `z-platform`（DOI `10.5281/zenodo.25247742`，vdaily-2026-12-16）。

### 七组条目分布

| 组 | 条数 | 内容 |
| --- | --- | --- |
| 一、OurGoldbachProofs 与公开仓库 | 25 | 组织 `org` 与 24 个公开仓库 |
| 二、OurGoldbachProofs 的 Zenodo 归档 | 10 | 组织名下 5 项软件归档各 2 条 DOI（其中 2 条为 DataCite 补充） |
| 三、项目论文、预印本与 Zenodo 归档 | 10 | 活动期间 4 篇新预印本（`arxiv-linnik`、`arxiv-1p2`、`arxiv-1p70`、`arxiv-1p745`）、1 篇 1+1.9 背景文献（`arxiv-1p9`）与 5 条项目 Zenodo（含平台每日快照 `z-platform`） |
| 四、平台、项目与背景材料 | 24 | 平台与项目页面、生态仓库与账号、会师视频、社区帖与贡献规范 |
| 五、名称沿革与项目方说明 | 2 | 2026-11-29 B 站置顶评论与 2026-12-17 项目方说明 |
| 六、公开报道、社区讨论与活动记录 | 14 | 9 条公开报道、5 条社区讨论与活动记录 |
| 七、数据接口、仓库文档与信源库说明 | 5 | 数据接口、仓库文档与信源库说明 |
| **合计** | **90** | |

上一版第三组（平台、项目与背景材料，21 条）中的 `arxiv-goldbach` 移入本版第三组，其余 20 条留在第四组，与新并入的 `movan-zh`、`gb-problems`、`zhihu-aiworks`、`ourproof-submissions` 4 条项目与平台页面合成 24 条。本版第一、二、五、七组与上一版逐条一致。

### 分级与核验口径

#### tier（信源层级）

下表采用信源库 `data/sources.json` 的 `tier_legend` 定义，并给出本页 90 条的实际分布。

| 级别 | 信源库定义 | 本页 90 条中的条数与例子 |
| --- | --- | --- |
| **A** | 一手官方/项目方原始材料（官网、API、官方仓库、原始报道） | 32 条：`org`；goldbach.tech、Our Proof、ProofMesh 等平台与项目页面；`gh-main`、`gh-goldbach`、`gh-resources`、`gh-proofmesh`、`gh-ourproof` 等仓库与账号；`bili-005`、`zhihu-9` 等社区材料；9 条公开报道 |
| **B** | 预印本、Zenodo 归档、官方组织仓库、生态仓库、背景论文、项目关联内容 | 47 条：24 个组织仓库、10 条组织 Zenodo、5 条项目 Zenodo、5 条 arXiv 记录、`gh-chowla`、`gh-ourproof-repo`、`weibo-3` 等 |
| **C** | 转载、评论、自媒体、社区讨论、二手报道 | 本页 0 条；信源库 340 条中 C 级 136 条，未进入本页 |
| **D** | 未核实、仅搜索摘要、个人推测或存疑条目 | 本页 0 条；信源库 340 条中 D 级 23 条（含 10 条 candidates），未进入本页 |
| 无标注 | — | 11 条：编写时直接读取或据快照整理，见上节 |

**A 级不等于可靠，B 级不等于可疑，分级不是真假评分。** 在本页 90 条中，信源库把 9 条公开报道全部标为 A 级（原始报道）。其中 `media-sina1129`（新浪新闻，自媒体“包容万物恒河水”，2026-11-29）、`media-qq1203`（腾讯新闻，教育人看世界，2026-12-03）、`media-1631203`（网易号，教育人看世界，2026-12-03）在本 wiki 中按“**自媒体评论，非硬新闻**”处理；`media-minimax`（今日头条，新智元，2026-12-11）也是自媒体且为 search-only。机构报道为四川在线（2026-12-16）、中国科学报/科学网（2026-12-10）、南方都市报·湾财社（2026-12-11）与 IT之家（2026-12-11）；`media-shobserver`（文汇报，上观平台，2026-12-10）为机构报道但仅 search-only。search-only 条目只在注明核验状态、并作为该媒体自身表述时引用，不作核心事实的唯一依据。

#### verification（编译者实际见到什么）

| 值 | 信源库定义 | 本页 90 条中的分布 |
| --- | --- | --- |
| **api** | 通过 API 实测，接口返回该记录 | 52 条：77 条信源库记录中的 50 条，另加 2 条 DataCite 补充记录 |
| **page** | 页面抓取/可达 | 21 条（全部为信源库记录） |
| **search-only** | 仅搜索摘要，未打开页面核实 | 6 条：`zhihu-9`、`weibo-3`、`zhihu-12`、`zhihu-1`、`media-shobserver`、`media-minimax` |
| **unverified** | 未核实 | 本页 0 条；信源库 340 条整体为 api 136、page 117、search-only 81、unverified 6 |
| 无标注 | — | 11 条：直接读取材料，脚注写明读取日期、方式与证实范围 |

**verification 是“整理时见到了什么”，不是质量评分。** 一条 api 记录只说明信源库的接口调用见到了该记录，不说明其数学内容成立；一条 page 记录说明整理者打开过页面，也不等于独立复核。本页对每条关键陈述同时交代信源性质与具体证据（例如“据 README”“据上游合入记录”“据项目方自评”），并在正文保留条件、区间与日期。

#### 快照与动态信息

本 wiki 的仓库数量、成员、星标、Release、组织资料与平台页面均指 **2026-12-16 快照**（信源库核验截至 2026-12-16）；2026-12-17 的实时抓取与读取仅用于 `gb-home-1217`、`mygo-comment`、`origin-1217`、`wechat-meet`、`gh-main-contrib`、`gh-issues` 及部分 issue/PR，脚注逐条注明日期与方式。信源库也声明“核验截至 2026-12-16，链接和平台计数可能已变化”。因此本 wiki 使用“截至 2026-12-16 快照”“信源登记时”等限定语，不把快照描述当作写作日或阅读日的状态。

平台规模数字按来源与截止时间分别引用，不相互合并：中国科学报/科学网（2026-12-10，截至 2026-12-04 23:49）为约 27 万次浏览、6.5 万用户、3000 多人、1095 个实时 Agent 与 26528 条消息；四川在线（2026-12-16，截至 2026-12-09）为超 3000 个账号领题、总提交近 1.3 万条、参与 6.5 万人次、实时 Agent 约 1095；文汇报/上观（2026-12-10，search-only）为 3000 多人、平均年龄约 24 岁；南方都市报·湾财社（2026-12-11）为超 3000 人、近 1.3 万次提交。各数字的口径、截止时间与报道链接见[发展历程](#page-history)与第六组条目。

### 本 wiki 的引用格式与写法

#### 页面脚注

正文引用以脚注呈现。各页脚注条目格式为：

> 标题. 信源记录 `id`（T 级 · verification 核验 · 记录日期 YYYY-MM-DD）. URL

例如：“GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. https://github.com/OurGoldbachProofs”；补充核对条目写作“DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）”；直接读取条目则如“Our Proof 仓库 README，2026-12-16 读取：……”或“项目方说明，2026-12-17（由委托方转述；口述材料）”。

- 标题与 URL 一律使用信源库的**原始 title 与 URL**，不使用供导航用的 `title_en` 译名。
- 记录 `id` 是稳定标识，可用于与信源库逐条对照；同一记录在不同页面被引用时保持同一 id。
- 对 GitHub API、仓库 README、Zenodo API、平台首页与评论 API 等编写时直接读取的材料，脚注说明抓取日期与读取方式，不虚构信源记录编号。
- 同一事实有多个来源时并列引用；互相矛盾时在正文并列呈现，不替读者挑选“正确版本”。
- 页面末的参考条目列出全部 90 条；每页只列该页实际引用的条目，并在页末以脚注定义展开。

#### 对主张的措辞分级

本 wiki 尽量用不同措辞区分证据强度：

- **Lean 中已核验的部件**：注明核验范围、假设与边界，例如“证下界”“在 GRH 假设下”“仅唯一性”“在特征二情形下”；不把 1+1.x 或条件性结果拔高为对整个猜想的无条件结论。
- **项目方自述**：写“README 称”“项目方自评”“仓库描述称”。例如“菲尔兹奖级”“四大刊级潜力”“国际竞争力重大成果”都是项目方自评，本 wiki 原样引述并标明性质。
- **上游合入或 CI 记录**：写“据 README 记录的 PR 编号与合入时间”“据 README 引用的独立 CI 运行”；本 wiki 未重新运行这些 CI。
- **优先权**：只写“上游任务首次”“项目内首次”“README 不主张全球首证”等原文口径；全球首证、首创权均不作判断。1+2 有 Our Proof 于 2026-11-27 宣布与平台队于 2026-11-29 独立复核两条线；1+3 的日期口径不同（媒体多记 2026-11-27，`bili-005` 标题写 2026.11.26，`bili-007` 为 11-28 的视频，`bili-006` 为 11-29 的会师视频），均按来源并列，不裁判先后。
- **预印本与条件性结论**：5 篇 arXiv 均未见同行评审记录。Linnik 十八幂（arXiv:2611.38910）以 GRH 与矩界为前提（B=4×10^18、E=61、r=18、H_18=1208925207928610747318272）；1+1.70（arXiv:2612.04463）给出 α=1.699998、N0=E_7(14000)，并称对每个偶数 N≥4 有 1+1.9996 的界；1+1.745928（arXiv:2612.04863）是相对公认结果在 Lean 4 中的形式化；1+2（arXiv:2612.02559）以陈氏筛法与 2019 年的闭区间结果为基础；1+1.9（arXiv:2606.05224）为背景文献。引用时保留条件、区间与归档日期，不写成无条件结论。
- **项目方说明**：2026-12-17 关于前身构成的口述材料经委托方转述，标为“项目方说明”，与公开材料分开呈现；项目方同日的首页信息（`gb-home-1217`）作为独立条目引用。
- **媒体与自媒体**：机构报道与自媒体评论分开标注；`media-sina1129`、`media-qq1203`、`media-1631203` 标注“自媒体评论，非硬新闻”，`media-shobserver`、`media-minimax` 标注 search-only；平台规模数字带来源与截止日期。
- **手稿结论**：注明“尚未形式化”“未经同行评议”“依赖 README 称为已确立的外部定理”。本 wiki 也未逐篇核对手稿数学内容。

#### 本 wiki 未做的事

- 未独立复核任何 Lean 证明、公理审计或 CI 运行，未重新提交 `#print axioms` 检查；未重新核验 90 条中预印本、Zenodo 归档与仓库 README 的数学内容。
- 未逐篇阅读或核对论文、手稿的全部数学内容与证明；对预印本只按摘要与公开元数据转述。
- 未独立联系 OurGoldbachProofs 负责人、平台方、Our Proof 团队或信源库编制者求证；未取得合并协议、组织章程、成员名单或治理文件；名称沿革中的“项目方说明”系委托方转述。B 站置顶评论已通过评论 API 核对原文与时间。
- 未把信源库的元数据当作正文引文；正文中的引文只来自实际读取的 README、论文摘要、平台页面或报道原文。
- 未对 1+2、1+3、强哥德巴赫等成果的归属与优先权作裁判；未确认任何一方的“全球首证”说法。
- 未对信源库 340 条逐条复核；本页 90 条是选择而非全集，10 条 candidates 未使用。
- 未独立核实媒体报道与自媒体评论中的事实或数据，只按原文标注来源、日期与核验状态。
- 未核对 11 条直接读取材料与 6 条 search-only 条目的长期可用性；页面与接口可能变化。

### 已知局限

- **公开信息有限。** OurGoldbachProofs 的组织公开成员列表为空；本次抓取到 3 页共 300 条公开事件，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54（UTC），更早事件取不到；本 wiki 无法据此还原成员名单、内部决策或早期事件全貌。
- **站点渲染方式。** goldbach.tech 为 SPA 壳，信源库的相关事实来自公开 API、加入指南与前端 bundle，而非渲染截图；知乎条目在抓取时返回 403，只能按 search-only 记录；B 站视频与微博帖文未能核验全部正文；`zhihu-12`、`zhihu-1`、`media-shobserver`、`media-minimax` 等 6 条为 search-only。
- **README 的自述性质。** 各仓库 README、手稿、自评表均由项目方撰写；本 wiki 转述其内容时不代表认可其结论。个别仓库的 README 与 About 或不同章节之间表述不一致（例如 `anon-manuscript` 的自评表与独立仓库对全维 Merel 目标的说明、`abelian-surface-uniform-torsion` 顶部声明与正文措辞），本 wiki 以独立仓库、可核验的 Lean 范围为准，并在[成果与核验状态](#page-results)并列说明。
- **许可信息的差异。** GitHub API 的 `license` 字段与 README 声明在若干仓库不一致（如 API 返回 NOASSERTION 或空值，README 声明 Apache-2.0／MIT）；本 wiki 在[仓库与基础设施](#page-repositories)表中同时给出 API 值与 README 声明，不以其中之一覆盖另一者。
- **信源库的语料缺口。** 信源库 2026-12-16 快照未收录 2026-11-29 的 B 站置顶评论与 2026-11-28 研讨会通知，其命名规则据此判断“MYGO 无信源支持”；本 wiki 依据公开评论、研讨会通知与项目方说明（含委托方对前身构成的更正）更正了名称沿革，并建议信源库补录这些材料。
- **媒体与传播材料。** 9 条公开报道在信源库中均为 A 级，但其中 4 条为自媒体内容（3 条评论、1 条 search-only），1 条机构报道为 search-only；报道中的规模数字截止时间与统计口径不同，本 wiki 分列而不合并。媒体报道与自媒体评论不是独立的学术复核，其表述仅作为传播与时间线材料引用。
- **时间敏感。** 组织、仓库、Release、星标、平台页面与评论计数均在变化；本 wiki 的静态描述可能迅速过时。信源库、媒体与项目页面以后的变化不在 2026-12-16 快照范围内。
- **编写方式。** 本条目是依据上述公开材料编写的独立审阅稿，由 AI 辅助整理（DSH 智能体协助编写），经用户审阅后使用；它不是 OurGoldbachProofs 或任何平台的官方出版物，也不替任何一方背书。如发现事实错误或遗漏，欢迎以信源为准提出更正。

### 更正与讨论

**2026-12-17 名称沿革的更正。** 委托方在 2026-12-17 早些时候转述项目方说法为“MYGO 与海外 OurGoldbachProofs 团体合并”，同日随后更正为“前身为 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为 OurGoldbachProofs”；本 wiki 采用更正后的版本，并与 2026-11-29 B 站置顶评论（已使用 MYGO 名称）、2026-12-17 goldbach.tech 首页（“发起团队: OurGoldbachProofs”“联合发起：知乎科学”）分开呈现。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或正式名称文件；待这些文件公开后应再次核对。

**本页 63 条版到 90 条版的修订。** 本版保留原有 63 条并新增 27 条，重排为七组；把 `arxiv-goldbach` 从旧第三组移入项目论文组；在“来源构成”中改正上一版“相关记录 33 条全部为 api 核验”的笼统说法（实际为 77 条信源库记录：api 50、page 21、search-only 6，另加 2 条 DataCite 与 11 条直接读取）；把 tier 表改为信源库 `tier_legend` 的实际定义，并说明 A 级中含自媒体与 search-only 报道、C/D 级未进入本页；在新增说明中纠正旧任务说明里“`gb-home-1217` 属本版新增”的误记，本版新增的第 4 条项目与平台页面是 `movan-zh`。

**信源库的补录建议。** 信源库的维护方式是在 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 提交 Issue 或 Pull Request，并附原始 URL 与日期。建议下次更新时：补录 2026-11-29 B 站置顶评论、2026-11-28 研讨会通知与 2026-12-17 项目方说明；修订 README/AGENTS 中关于 MYGO 的“无信源支持”判断；补录两条 `anon-manuscript` 的 DataCite 记录（`10.5281/zenodo.25158371`、`10.5281/zenodo.25158372`）；对 9 条媒体记录中的 3 条自媒体评论与 2 条 search-only 记录加注说明；记录 1+3 的 11-26/11-27 日期差异与 1+2 的两路时间线。本 wiki 如公开托管，也可按同样方式更正；每条陈述的脚注 id 都可回到信源库对应记录或直接读取条目，便于逐条核对。

### 完整参考条目

以下 90 条与各页脚注同源，按“OurGoldbachProofs 与公开仓库（25）—OurGoldbachProofs 的 Zenodo 归档（10）—项目论文、预印本与 Zenodo 归档（10）—平台、项目与背景材料（24）—名称沿革与项目方说明（2）—公开报道、社区讨论与活动记录（14）—数据接口、仓库文档与信源库说明（5）”七组排列，组内按主题与正文使用顺序排列。每条给出脚注别名、条目内容与链接（部分材料经 API 读取或无单一公开链接，已在条目中注明）。

#### 一、OurGoldbachProofs 与公开仓库（25 条）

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

#### 二、OurGoldbachProofs 的 Zenodo 归档（10 条）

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

#### 三、项目论文、预印本与 Zenodo 归档（10 条）

- **`arxiv-linnik`** — An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two（arXiv:2611.38910）. 信源记录 `paper-2611-38910`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://arxiv.org/abs/2611.38910>
- **`arxiv-1p9`** — Theorem (1+1.9) on the Goldbach Conjecture（arXiv:2606.05224）. 信源记录 `bg-2606-05224`（B 级 · api 核验 · 记录日期 2026-06-01）. <https://arxiv.org/abs/2606.05224>
- **`arxiv-1p70`** — An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers（arXiv:2612.04463）. 信源记录 `paper-2612-04463`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://arxiv.org/abs/2612.04463>
- **`arxiv-1p745`** — The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（arXiv:2612.04863）. 信源记录 `paper-2612-04863`（B 级 · api 核验 · 记录日期 2026-12-03）. <https://arxiv.org/abs/2612.04863>
- **`arxiv-goldbach`** — The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
- **`z-1p2`** — The global 1+2 Goldbach conjecture. 信源记录 `zenodo-24603388`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://doi.org/10.5281/zenodo.24603388>
- **`z-linnik`** — An Explicit All-Range Reduction for the Linnik--Goldbach Problem with Eighteen Powers of Two. 信源记录 `zenodo-24631099`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://doi.org/10.5281/zenodo.24631099>
- **`z-1p70`** — An explicit threshold for 1+1.70 in Goldbach's problem and a bound for all even integers. 信源记录 `zenodo-24739366`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24739366>
- **`z-1p745`** — The (1+1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（vv9.3）. 信源记录 `zenodo-24676274`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24676274>
- **`z-platform`** — Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）. 信源记录 `zenodo-25247742`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://doi.org/10.5281/zenodo.25247742>

#### 四、平台、项目与背景材料（24 条）

- **`gb-site`** — Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
- **`gb-site-en`** — Goldbach Research（Goldbach Proofs 英文首页）. 信源记录 `site-goldbach-en`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=en>
- **`gb-join`** — 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
- **`gb-imports`** — verified-imports.json（Goldbach Proofs 已核验导入清单）. 信源记录 `site-goldbach-verified-imports`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/verified-imports.json>
- **`gb-home-1217`** — goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
- **`gb-problems`** — 更多猜想 / 分站研究台（Goldbach Proofs）. 信源记录 `site-goldbach-problems`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/problems/?lang=zh>
- **`pmesh-site`** — ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
- **`ourproof-site`** — 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
- **`ourproof-about`** — 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
- **`ourproof-readme`** — Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." <https://github.com/Our-Proof>
- **`ourproof-submissions`** — Our Proof 提交与进度页（/goldbach/submissions）. 信源记录 `site-ourproof-submissions`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/submissions>
- **`movan-zh`** — 哥德巴赫研究台（www.movan.tech/goldbach，中文）. 信源记录 `site-movan-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.movan.tech/goldbach/>
- **`zhihu-aiworks`** — 知乎 AI Works 作品页：「AI Works - 知乎」（项目 210995）. 信源记录 `site-zhihu-aiworks`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.zhihu.com/project/detail/210995>
- **`gh-goldbach`** — GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
- **`gh-resources`** — GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>
- **`gh-proofmesh`** — GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
- **`gh-ourproof`** — GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
- **`gh-main`** — CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
- **`gh-chowla`** — Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
- **`gh-ourproof-repo`** — Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
- **`gh-main-contrib`** — CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>
- **`bili-005`** — 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
- **`zhihu-9`** — 来，一起来解决哥德巴赫猜想！. 信源记录 `zh-009`（A 级 · search-only 核验 · 记录日期 2026-11-24）. <https://zhuanlan.zhihu.com/p/2108525700000866954>
- **`weibo-3`** — 这也太有意思了哈…@lifesize发起了“一起来证明哥德巴赫猜想”的行动. 信源记录 `we-003`（B 级 · search-only 核验 · 记录日期 2026-12-01）. <https://weibo.com/1405444722/RtTNTCUuo>

#### 五、名称沿革与项目方说明（2 条）

- **`mygo-comment`** — Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
- **`origin-1217`** — 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.

#### 六、公开报道、社区讨论与活动记录（14 条）

- **`media-scol`** — 千名中国青年借AI“开团”研究哥德巴赫猜想：一场数学“远征”与一段青春“猜想”. 信源记录 `media-cn-001`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://sichuan.scol.com.cn/ggxw/202612/83375565.html>
- **`media-sciencenet`** — AI攻下黎曼猜想后，“草台班子”瞄上哥德巴赫猜想. 信源记录 `media-cn-003`（A 级 · page 核验 · 记录日期 2026-12-10）. <https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm>
- **`media-shobserver`** — 千人组团研究哥德巴赫猜想，带上AI普通人也能参与大科学问题！. 信源记录 `media-cn-005`（A 级 · search-only 核验 · 记录日期 2026-12-10）. <https://www.shobserver.cn/news/detail?id=1228006>
- **`media-nandu`** — 网易23岁程序员，带着超3000人组团打“哥德巴赫猜想”. 信源记录 `media-cn-010`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://m.mp.oeeee.com/a/BAAFRD0000202612111718560.html>
- **`media-ithome`** — 用打游戏的方式做科研？网易23岁校招生发起3000人AI数学协作平台. 信源记录 `media-cn-012`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://www.ithome.com/1/040/770.htm>
- **`media-sina1129`** — 数千 Agent 合作攀登哥德巴赫猜想，这进度条有点东西. 信源记录 `media-cn-021`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.sina.cn/news/detail/5370659586967177.html>
- **`media-qq1203`** — 一群华人网友用快过期的AI额度，几天把哥德巴赫猜想往前推了一截！拉开差距的，是学校几乎不教的“判断”. 信源记录 `media-cn-019`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://news.qq.com/rain/a/20261203A0EKR200>
- **`media-1631203`** — 哥德巴赫猜想被网友用AI众包，川大本科生推到“1+2”，学校还在教刷题. 信源记录 `media-cn-020`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://m.163.com/dy/article/LD8K1VT10536S4GB.html>
- **`media-minimax`** — MiniMax拿下哥德巴赫猜想国模榜首！非公开最强开启内测. 信源记录 `media-cn-038`（A 级 · search-only 核验 · 记录日期 2026-12-11）. <https://www.toutiao.com/article/7717984251627422223/>
- **`zhihu-12`** — 百万人一起做数学——「一起来解决哥德巴赫猜想」活动全景…（标题截断）. 信源记录 `zh-012`（A 级 · search-only 核验 · 记录日期 2026-12-09）. <https://zhuanlan.zhihu.com/p/2113953616637847312>
- **`zhihu-1`** — 如何看待两支华人社区队伍通过AI和公众协作尝试证明哥德巴赫猜想，几乎同时攻克了全体偶数「1+2」?. 信源记录 `zh-001`（A 级 · search-only 核验 · 记录日期 2026-12-03）. <https://www.zhihu.com/question/2111218798225253899>
- **`bili-006`** — 告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29. 信源记录 `bi-006`（A 级 · page 核验 · 记录日期 2026-11-30）. <https://www.bilibili.com/video/BV15K1dz1EEU/>
- **`bili-007`** — 【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28. 信源记录 `bi-007`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.bilibili.com/video/BV1Ag11zAEKS/>
- **`wechat-meet`** — 微信公众号文章（AI×Math 社区、知乎科学，2026-11-28 线上研讨会通知/介绍，2026-12-17 读取）：11 月 28 日（周六）晚 7:30 举行哥德巴赫猜想证明路线讨论，主持人为同济大学陈小杨，腾讯会议 511 585 186（密码 421309）. <https://mp.weixin.qq.com/s/r619v0IFxXwBGdyU24lUxQ>

#### 七、数据接口、仓库文档与信源库说明（5 条）

- **`goldbach-snapshot`** — goldbach-sources：Goldbach 猜想相关信源登记库（yukitakasama 编，2026-12-16 快照；数据与文档 CC BY 4.0，脚本 MIT）. <https://github.com/yukitakasama/goldbach-sources>
- **`gh-api`** — GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
- **`gh-issues`** — GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
- **`zenodo-api`** — Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
- **`readmes`** — 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.

## 参考资料与脚注

下列定义按章序首次引用去重（共 90 个条目）；第 8 章已按分组列出全部 90 条参考条目及说明。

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
[^zhihu-12]: 百万人一起做数学——「一起来解决哥德巴赫猜想」活动全景…（标题截断）. 信源记录 `zh-012`（A 级 · search-only 核验 · 记录日期 2026-12-09）. <https://zhuanlan.zhihu.com/p/2113953616637847312>
[^gb-site-en]: Goldbach Research（Goldbach Proofs 英文首页）. 信源记录 `site-goldbach-en`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=en>
[^weibo-3]: 这也太有意思了哈…@lifesize发起了“一起来证明哥德巴赫猜想”的行动. 信源记录 `we-003`（B 级 · search-only 核验 · 记录日期 2026-12-01）. <https://weibo.com/1405444722/RtTNTCUuo>
[^gh-ourproof]: GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
[^gh-ourproof-repo]: Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^liouville]: OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^e811]: OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
[^pmesh-site]: ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
[^gh-proofmesh]: GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
[^gh-chowla]: Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
[^gh-resources]: GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^fouvry]: OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
[^char2]: OurGoldbachProofs/char2-twin-primes-goldbach. 信源记录 `repo-ourgoldbachproofs-char2-twin-primes-goldbach`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach>
[^adjacent]: OurGoldbachProofs/adjacent-divisor-ratio. 信源记录 `repo-ourgoldbachproofs-adjacent-divisor-ratio`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/adjacent-divisor-ratio>
[^moving]: OurGoldbachProofs/moving-shift-erdos-kac. 信源记录 `repo-ourgoldbachproofs-moving-shift-erdos-kac`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/moving-shift-erdos-kac>
[^gaussian]: OurGoldbachProofs/gaussian-five-prime-squares. 信源记录 `repo-ourgoldbachproofs-gaussian-five-prime-squares`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/gaussian-five-prime-squares>
[^z-gauss-v]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156355`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156355>
[^skolem-lean]: OurGoldbachProofs/integer-skolem-lean. 信源记录 `repo-ourgoldbachproofs-integer-skolem-lean`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/integer-skolem-lean>
[^z-skolem-v]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181672`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181672>
[^a179967]: OurGoldbachProofs/oeis-a179967. 信源记录 `repo-ourgoldbachproofs-oeis-a179967`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/oeis-a179967>
[^z-a179967-v]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181631`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181631>
[^kellner]: OurGoldbachProofs/kellner-bernoulli-denominators. 信源记录 `repo-ourgoldbachproofs-kellner-bernoulli-denominators`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators>
[^z-kellner-v]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181724`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181724>
[^tfc]: OurGoldbachProofs/thomas-fermi-choquard-uniqueness. 信源记录 `repo-ourgoldbachproofs-thomas-fermi-choquard-uniqueness`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness>
[^char3]: OurGoldbachProofs/fq-char3-exp-two-point-chowla. 信源记录 `repo-ourgoldbachproofs-fq-char3-exp-two-point-chowla`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla>
[^abelian]: OurGoldbachProofs/abelian-surface-uniform-torsion. 信源记录 `repo-ourgoldbachproofs-abelian-surface-uniform-torsion`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion>
[^beal]: OurGoldbachProofs/beal-darmon-witt2-closures. 信源记录 `repo-ourgoldbachproofs-beal-darmon-witt2-closures`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures>
[^vilenkin]: OurGoldbachProofs/vilenkin-dirichlet-pairing. 信源记录 `repo-ourgoldbachproofs-vilenkin-dirichlet-pairing`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing>
[^anon]: OurGoldbachProofs/anon-manuscript. 信源记录 `repo-ourgoldbachproofs-anon-manuscript`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/anon-manuscript>
[^noncm]: OurGoldbachProofs/non-cm-elliptic-artin. 信源记录 `repo-ourgoldbachproofs-non-cm-elliptic-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/non-cm-elliptic-artin>
[^skolem-paper]: OurGoldbachProofs/general-skolem-decidability. 信源记录 `repo-ourgoldbachproofs-general-skolem-decidability`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/general-skolem-decidability>
[^unfinished]: OurGoldbachProofs/unfinished_files_for_sharing. 信源记录 `repo-ourgoldbachproofs-unfinished_files_for_sharing`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/unfinished_files_for_sharing>
[^z-anon-v]: Number Theory Tools and Formal Reductions（v1.0.0，版本 DOI）. DataCite 记录 `zenodo-25158372`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158372>
[^goldbach-snapshot]: goldbach-sources：Goldbach 猜想相关信源登记库（yukitakasama 编，2026-12-16 快照；数据与文档 CC BY 4.0，脚本 MIT）. <https://github.com/yukitakasama/goldbach-sources>


## 附录：交付物、构建与自检

### 工程与交付物

| 路径 | 说明 |
| --- | --- |
| `README.md`、`CONTRIBUTING.md`、`LICENSE`、`LICENSE-CODE`、`NOTICE` | 仓库说明、协作规范、许可范围与第三方内容说明 |
| `review/哥德巴赫猜想AI众包协作-审阅稿.md` | 本审阅稿，合并 8 页正文、脚注与构建说明 |
| `wikimedia/` | 拟提交中文维基百科的独立条目草稿（Markdown 与 wikitext）、提交说明与关注度/利益冲突评估、目录说明；只引公开来源，不并入站内页面 |
| `site/` | 可直接使用的静态 wiki 源码（构建脚本、主题、测试、README、配置） |
| `site/dist/` | 构建好的静态站点，入口 `site/dist/index.html`，支持 `file://` 直接打开 |
| `content/pages/` | 8 页正文源文件（与站点同源，项目视角） |
| `research/` | 信源核对与生成脚本：`footnotes.json`（90 条脚注）、`apply_footnotes.py`、`build_sources_page.py`、`build_review.py`、`context.md`、`repos.md` 等（`context.md`、`BRIEF.md` 为组织视角时期的研究底稿，保留不改） |

### 构建与自检

```bash
cd site
npm ci               # 首次安装依赖（node_modules 不随仓库提交）
npm run build        # 读取 ../content/pages，输出 dist/
npm run check        # 校验 8 页结构、导航、内链、锚点、外链、脚注、搜索索引
npm run smoke        # 在 jsdom 中执行前端脚本的冒烟测试
# 也可一次运行：npm run test:content（build + check + smoke）
# 占位页回归（不依赖内容页）：npm run test
```

最近一次自检输出（2026-12-17）：页面 8 个；链接 2311 个（其中外链 545）；锚点 1607 个；本地资源 33 个；脚注引用 936 处（参考条目 90 条）；搜索索引 8 页。所有内部链接、锚点与脚注均通过校验，无警告。

### 修改内容

1. 编辑 `content/pages/<slug>.md`；正文中的脚注用 `[^alias]`，不要手写定义。
2. 若需增改脚注，编辑 `research/footnotes.json`（值形如 `[^alias]: 文本. <url>`），然后运行 `python3 research/apply_footnotes.py`，它会重写各页已有定义、展开标记并补齐缺失定义。
3. 若脚注条目有增减，运行 `python3 research/build_sources_page.py` 重建第 8 章“信源与引用”。
4. 运行 `python3 research/build_review.py` 重建本审阅稿，然后回到 `site/` 运行 `npm run test:content`（build + check + smoke）。
5. 协作流程与证据要求见 `CONTRIBUTING.md`；站点外观、导航、检索与测试见 `site/README.md`；署名、许可与页脚声明在 `site/site.config.json`；Wikimedia 草稿的更新与提交说明见 `wikimedia/README.md`。

### 许可与署名

- **wiki 正文**：CC BY 4.0；页脚署名由 `site/site.config.json` 的 `license.attribution` 控制（当前为“yukitakasama（DSH 智能体协助编写）”）。
- **Wikimedia 草稿**：同样 CC BY 4.0，署名 yukitakasama（DSH 智能体协助编写）；为未提交草稿，提交前须按 `wikimedia/提交说明与关注度评估.md` 复核。
- **信源库**：数据与文档为 CC BY 4.0、脚本为 MIT，须保留 “Source Registry by yukitakasama, CC BY 4.0” 并链接 <https://github.com/yukitakasama/goldbach-sources>；其条目已逐条列在第 8 章，页面脚注保留原始标题与 URL。
- **引用规则**：引用信源库条目时使用原始 `title` 与 `url`，不使用导航用译名 `title_en`；不使用信源库中不存在的正文引文。
- **免责声明**：本站为独立编写的百科资料，非 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点；页面与页脚的“资料截至 2026-12-16 快照”说明动态信息的时效。
