---
title: 信源与引用
slug: sources
nav: 信源
order: 8
summary: 说明本 wiki 的记录对象、信源库与分级核验口径、90 条参考条目的来源构成与七组分布、引用格式与措辞、未做的事、已知局限与更正讨论，并在末尾列出全部参考条目。
---

本 wiki 记录 2026-11-23 晚由知乎 AI4S 社群「研 Club」的 lifesize 发起的「哥德巴赫猜想全球 Agent 打团」活动、此后两周协作平台队与 Our Proof 两条路线的阶段成果，以及 2026-12-12 创建的 GitHub 组织 OurGoldbachProofs 的公开仓库与归档。事实基础是 yukitakasama 编制的信源登记库 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources)（2026-12-16 快照），以及编写时直接读取的 GitHub、Zenodo（DataCite）公开元数据、各仓库 README、平台页面与报道原文。本页说明这些材料的口径、引用方式、未做的事与局限，并在末尾列出全部 **90 条**参考条目。本 wiki 是独立审阅稿，不是 OurGoldbachProofs、Goldbach Proofs、Our Proof、ProofMesh 或知乎方面的官方出版物。

## 信源库概览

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

## 90 条参考条目的来源构成

| 来源类别 | 条数 | 说明 |
| --- | --- | --- |
| 信源库 listed 记录 | 77 | 来自 340 条中的 330 条 listed；A 级 32、B 级 45；api 50、page 21、search-only 6 |
| 信源库未收录、编制时补充核对 | 2 | `z-anon-c`、`z-anon-v`（DataCite 记录 `zenodo-25158371`、`zenodo-25158372`，B 级 · api 核验，对应 anon-manuscript v1.0.0） |
| 编写时直接读取或据快照整理 | 11 | `goldbach-snapshot`、`gh-api`、`gh-issues`、`zenodo-api`、`readmes`、`gb-home-1217`、`ourproof-readme`、`gh-main-contrib`、`mygo-comment`、`origin-1217`、`wechat-meet`；无信源记录编号，亦无 tier/verification 标注 |
| **合计** | **90** | 信源库 listed 77 条＋DataCite 补充 2 条＋直接读取 11 条＝90 条 |

- 77 条信源库记录全部为 listed，无一条来自 candidates（candidates 均为 D 级、仅 search-only，不进入正文引用）。其记录 id 可在 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 的 `data/sources.json` 中逐条对照。
- 2 条 DataCite 补充记录对应 `anon-manuscript` 的 v1.0.0 概念 DOI 与版本 DOI；信源库 2026-12-16 快照未收录这两条，脚注已注明“信源库未收录，编制时补充核对”。
- 11 条直接读取材料不套用信源库的 tier/verification：`gh-api`、`zenodo-api`、`readmes` 等 API 与仓库抓取，`gb-home-1217`、`mygo-comment`、`origin-1217`、`wechat-meet`、`gh-issues`、`gh-main-contrib` 等 2026-12-17 实时抓取或读取，以及 `ourproof-readme`、`goldbach-snapshot`，均在脚注写明日期、方式与证实范围。

## 相对上一版新增的 27 条

| 类别 | 条数 | 别名 |
| --- | --- | --- |
| 公开报道 | 9 | `media-scol`、`media-sciencenet`、`media-shobserver`、`media-nandu`、`media-ithome`、`media-sina1129`、`media-qq1203`、`media-1631203`、`media-minimax` |
| 社区讨论与活动记录 | 5 | `zhihu-12`、`zhihu-1`、`bili-006`、`bili-007`、`wechat-meet` |
| 项目与平台页面 | 4 | `movan-zh`、`gb-problems`、`zhihu-aiworks`、`ourproof-submissions` |
| arXiv 预印本 | 4 | `arxiv-linnik`、`arxiv-1p9`、`arxiv-1p70`、`arxiv-1p745` |
| Zenodo 归档 | 5 | `z-1p2`、`z-linnik`、`z-1p70`、`z-1p745`、`z-platform` |
| **合计** | **27** | |

其中 `arxiv-1p9` 是 2026-06 的 1+1.9 背景论文（arXiv:2606.05224），其余 4 篇为活动期间的预印本；`movan-zh` 是 movan.tech 上的中文“哥德巴赫研究台”页面，`gb-problems` 是 goldbach.tech 的更多猜想分站，`zhihu-aiworks` 是知乎 AI Works 作品页（项目 210995），`ourproof-submissions` 是 Our Proof 的提交与进度页；`wechat-meet` 为 2026-11-28 线上研讨会的通知与会议信息（陈小杨主持）；`bili-006`、`bili-007` 为 2026-11-28、11-29 的两条 B 站视频记录；`zhihu-12`、`zhihu-1` 为两条 search-only 的知乎条目（活动全景专栏与讨论问题）；`gb-home-1217` 已在上一版 63 条内，不属于本版新增。新增的 5 条 Zenodo 归档为 1+2、Linnik 十八幂、1+1.70、1+1.745928 的论文归档与平台每日快照 `z-platform`（DOI `10.5281/zenodo.25247742`，vdaily-2026-12-16）。

## 七组条目分布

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

## 分级与核验口径

### tier（信源层级）

下表采用信源库 `data/sources.json` 的 `tier_legend` 定义，并给出本页 90 条的实际分布。

| 级别 | 信源库定义 | 本页 90 条中的条数与例子 |
| --- | --- | --- |
| **A** | 一手官方/项目方原始材料（官网、API、官方仓库、原始报道） | 32 条：`org`；goldbach.tech、Our Proof、ProofMesh 等平台与项目页面；`gh-main`、`gh-goldbach`、`gh-resources`、`gh-proofmesh`、`gh-ourproof` 等仓库与账号；`bili-005`、`zhihu-9` 等社区材料；9 条公开报道 |
| **B** | 预印本、Zenodo 归档、官方组织仓库、生态仓库、背景论文、项目关联内容 | 47 条：24 个组织仓库、10 条组织 Zenodo、5 条项目 Zenodo、5 条 arXiv 记录、`gh-chowla`、`gh-ourproof-repo`、`weibo-3` 等 |
| **C** | 转载、评论、自媒体、社区讨论、二手报道 | 本页 0 条；信源库 340 条中 C 级 136 条，未进入本页 |
| **D** | 未核实、仅搜索摘要、个人推测或存疑条目 | 本页 0 条；信源库 340 条中 D 级 23 条（含 10 条 candidates），未进入本页 |
| 无标注 | — | 11 条：编写时直接读取或据快照整理，见上节 |

**A 级不等于可靠，B 级不等于可疑，分级不是真假评分。** 在本页 90 条中，信源库把 9 条公开报道全部标为 A 级（原始报道）。其中 `media-sina1129`（新浪新闻，自媒体“包容万物恒河水”，2026-11-29）、`media-qq1203`（腾讯新闻，教育人看世界，2026-12-03）、`media-1631203`（网易号，教育人看世界，2026-12-03）在本 wiki 中按“**自媒体评论，非硬新闻**”处理；`media-minimax`（今日头条，新智元，2026-12-11）也是自媒体且为 search-only。机构报道为四川在线（2026-12-16）、中国科学报/科学网（2026-12-10）、南方都市报·湾财社（2026-12-11）与 IT之家（2026-12-11）；`media-shobserver`（文汇报，上观平台，2026-12-10）为机构报道但仅 search-only。search-only 条目只在注明核验状态、并作为该媒体自身表述时引用，不作核心事实的唯一依据。

### verification（编译者实际见到什么）

| 值 | 信源库定义 | 本页 90 条中的分布 |
| --- | --- | --- |
| **api** | 通过 API 实测，接口返回该记录 | 52 条：77 条信源库记录中的 50 条，另加 2 条 DataCite 补充记录 |
| **page** | 页面抓取/可达 | 21 条（全部为信源库记录） |
| **search-only** | 仅搜索摘要，未打开页面核实 | 6 条：`zhihu-9`、`weibo-3`、`zhihu-12`、`zhihu-1`、`media-shobserver`、`media-minimax` |
| **unverified** | 未核实 | 本页 0 条；信源库 340 条整体为 api 136、page 117、search-only 81、unverified 6 |
| 无标注 | — | 11 条：直接读取材料，脚注写明读取日期、方式与证实范围 |

**verification 是“整理时见到了什么”，不是质量评分。** 一条 api 记录只说明信源库的接口调用见到了该记录，不说明其数学内容成立；一条 page 记录说明整理者打开过页面，也不等于独立复核。本页对每条关键陈述同时交代信源性质与具体证据（例如“据 README”“据上游合入记录”“据项目方自评”），并在正文保留条件、区间与日期。

### 快照与动态信息

本 wiki 的仓库数量、成员、星标、Release、组织资料与平台页面均指 **2026-12-16 快照**（信源库核验截至 2026-12-16）；2026-12-17 的实时抓取与读取仅用于 `gb-home-1217`、`mygo-comment`、`origin-1217`、`wechat-meet`、`gh-main-contrib`、`gh-issues` 及部分 issue/PR，脚注逐条注明日期与方式。信源库也声明“核验截至 2026-12-16，链接和平台计数可能已变化”。因此本 wiki 使用“截至 2026-12-16 快照”“信源登记时”等限定语，不把快照描述当作写作日或阅读日的状态。

平台规模数字按来源与截止时间分别引用，不相互合并：中国科学报/科学网（2026-12-10，截至 2026-12-04 23:49）为约 27 万次浏览、6.5 万用户、3000 多人、1095 个实时 Agent 与 26528 条消息；四川在线（2026-12-16，截至 2026-12-09）为超 3000 个账号领题、总提交近 1.3 万条、参与 6.5 万人次、实时 Agent 约 1095；文汇报/上观（2026-12-10，search-only）为 3000 多人、平均年龄约 24 岁；南方都市报·湾财社（2026-12-11）为超 3000 人、近 1.3 万次提交。各数字的口径、截止时间与报道链接见[发展历程](history.md)与第六组条目。

## 本 wiki 的引用格式与写法

### 页面脚注

正文引用以脚注呈现。各页脚注条目格式为：

> 标题. 信源记录 `id`（T 级 · verification 核验 · 记录日期 YYYY-MM-DD）. URL

例如：“GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. https://github.com/OurGoldbachProofs”；补充核对条目写作“DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）”；直接读取条目则如“Our Proof 仓库 README，2026-12-16 读取：……”或“项目方说明，2026-12-17（由委托方转述；口述材料）”。

- 标题与 URL 一律使用信源库的**原始 title 与 URL**，不使用供导航用的 `title_en` 译名。
- 记录 `id` 是稳定标识，可用于与信源库逐条对照；同一记录在不同页面被引用时保持同一 id。
- 对 GitHub API、仓库 README、Zenodo API、平台首页与评论 API 等编写时直接读取的材料，脚注说明抓取日期与读取方式，不虚构信源记录编号。
- 同一事实有多个来源时并列引用；互相矛盾时在正文并列呈现，不替读者挑选“正确版本”。
- 页面末的参考条目列出全部 90 条；每页只列该页实际引用的条目，并在页末以脚注定义展开。

### 对主张的措辞分级

本 wiki 尽量用不同措辞区分证据强度：

- **Lean 中已核验的部件**：注明核验范围、假设与边界，例如“证下界”“在 GRH 假设下”“仅唯一性”“在特征二情形下”；不把 1+1.x 或条件性结果拔高为对整个猜想的无条件结论。
- **项目方自述**：写“README 称”“项目方自评”“仓库描述称”。例如“菲尔兹奖级”“四大刊级潜力”“国际竞争力重大成果”都是项目方自评，本 wiki 原样引述并标明性质。
- **上游合入或 CI 记录**：写“据 README 记录的 PR 编号与合入时间”“据 README 引用的独立 CI 运行”；本 wiki 未重新运行这些 CI。
- **优先权**：只写“上游任务首次”“项目内首次”“README 不主张全球首证”等原文口径；全球首证、首创权均不作判断。1+2 有 Our Proof 于 2026-11-27 宣布与平台队于 2026-11-29 独立复核两条线；1+3 的日期口径不同（媒体多记 2026-11-27，`bili-005` 标题写 2026.11.26，`bili-007` 为 11-28 的视频，`bili-006` 为 11-29 的会师视频），均按来源并列，不裁判先后。
- **预印本与条件性结论**：5 篇 arXiv 均未见同行评审记录。Linnik 十八幂（arXiv:2611.38910）以 GRH 与矩界为前提（B=4×10^18、E=61、r=18、H_18=1208925207928610747318272）；1+1.70（arXiv:2612.04463）给出 α=1.699998、N0=E_7(14000)，并称对每个偶数 N≥4 有 1+1.9996 的界；1+1.745928（arXiv:2612.04863）是相对公认结果在 Lean 4 中的形式化；1+2（arXiv:2612.02559）以陈氏筛法与 2019 年的闭区间结果为基础；1+1.9（arXiv:2606.05224）为背景文献。引用时保留条件、区间与归档日期，不写成无条件结论。
- **项目方说明**：2026-12-17 关于前身构成的口述材料经委托方转述，标为“项目方说明”，与公开材料分开呈现；项目方同日的首页信息（`gb-home-1217`）作为独立条目引用。
- **媒体与自媒体**：机构报道与自媒体评论分开标注；`media-sina1129`、`media-qq1203`、`media-1631203` 标注“自媒体评论，非硬新闻”，`media-shobserver`、`media-minimax` 标注 search-only；平台规模数字带来源与截止日期。
- **手稿结论**：注明“尚未形式化”“未经同行评议”“依赖 README 称为已确立的外部定理”。本 wiki 也未逐篇核对手稿数学内容。

### 本 wiki 未做的事

- 未独立复核任何 Lean 证明、公理审计或 CI 运行，未重新提交 `#print axioms` 检查；未重新核验 90 条中预印本、Zenodo 归档与仓库 README 的数学内容。
- 未逐篇阅读或核对论文、手稿的全部数学内容与证明；对预印本只按摘要与公开元数据转述。
- 未独立联系 OurGoldbachProofs 负责人、平台方、Our Proof 团队或信源库编制者求证；未取得合并协议、组织章程、成员名单或治理文件；名称沿革中的“项目方说明”系委托方转述。B 站置顶评论已通过评论 API 核对原文与时间。
- 未把信源库的元数据当作正文引文；正文中的引文只来自实际读取的 README、论文摘要、平台页面或报道原文。
- 未对 1+2、1+3、强哥德巴赫等成果的归属与优先权作裁判；未确认任何一方的“全球首证”说法。
- 未对信源库 340 条逐条复核；本页 90 条是选择而非全集，10 条 candidates 未使用。
- 未独立核实媒体报道与自媒体评论中的事实或数据，只按原文标注来源、日期与核验状态。
- 未核对 11 条直接读取材料与 6 条 search-only 条目的长期可用性；页面与接口可能变化。

## 已知局限

- **公开信息有限。** OurGoldbachProofs 的组织公开成员列表为空；本次抓取到 3 页共 300 条公开事件，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54（UTC），更早事件取不到；本 wiki 无法据此还原成员名单、内部决策或早期事件全貌。
- **站点渲染方式。** goldbach.tech 为 SPA 壳，信源库的相关事实来自公开 API、加入指南与前端 bundle，而非渲染截图；知乎条目在抓取时返回 403，只能按 search-only 记录；B 站视频与微博帖文未能核验全部正文；`zhihu-12`、`zhihu-1`、`media-shobserver`、`media-minimax` 等 6 条为 search-only。
- **README 的自述性质。** 各仓库 README、手稿、自评表均由项目方撰写；本 wiki 转述其内容时不代表认可其结论。个别仓库的 README 与 About 或不同章节之间表述不一致（例如 `anon-manuscript` 的自评表与独立仓库对全维 Merel 目标的说明、`abelian-surface-uniform-torsion` 顶部声明与正文措辞），本 wiki 以独立仓库、可核验的 Lean 范围为准，并在[成果与核验状态](results.md)并列说明。
- **许可信息的差异。** GitHub API 的 `license` 字段与 README 声明在若干仓库不一致（如 API 返回 NOASSERTION 或空值，README 声明 Apache-2.0／MIT）；本 wiki 在[仓库与基础设施](repositories.md)表中同时给出 API 值与 README 声明，不以其中之一覆盖另一者。
- **信源库的语料缺口。** 信源库 2026-12-16 快照未收录 2026-11-29 的 B 站置顶评论与 2026-11-28 研讨会通知，其命名规则据此判断“MYGO 无信源支持”；本 wiki 依据公开评论、研讨会通知与项目方说明（含委托方对前身构成的更正）更正了名称沿革，并建议信源库补录这些材料。
- **媒体与传播材料。** 9 条公开报道在信源库中均为 A 级，但其中 4 条为自媒体内容（3 条评论、1 条 search-only），1 条机构报道为 search-only；报道中的规模数字截止时间与统计口径不同，本 wiki 分列而不合并。媒体报道与自媒体评论不是独立的学术复核，其表述仅作为传播与时间线材料引用。
- **时间敏感。** 组织、仓库、Release、星标、平台页面与评论计数均在变化；本 wiki 的静态描述可能迅速过时。信源库、媒体与项目页面以后的变化不在 2026-12-16 快照范围内。
- **编写方式。** 本条目是依据上述公开材料编写的独立审阅稿，由 AI 辅助整理（DSH 智能体协助编写），经用户审阅后使用；它不是 OurGoldbachProofs 或任何平台的官方出版物，也不替任何一方背书。如发现事实错误或遗漏，欢迎以信源为准提出更正。

## 更正与讨论

**2026-12-17 名称沿革的更正。** 委托方在 2026-12-17 早些时候转述项目方说法为“MYGO 与海外 OurGoldbachProofs 团体合并”，同日随后更正为“前身为 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为 OurGoldbachProofs”；本 wiki 采用更正后的版本，并与 2026-11-29 B 站置顶评论（已使用 MYGO 名称）、2026-12-17 goldbach.tech 首页（“发起团队: OurGoldbachProofs”“联合发起：知乎科学”）分开呈现。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或正式名称文件；待这些文件公开后应再次核对。

**本页 63 条版到 90 条版的修订。** 本版保留原有 63 条并新增 27 条，重排为七组；把 `arxiv-goldbach` 从旧第三组移入项目论文组；在“来源构成”中改正上一版“相关记录 33 条全部为 api 核验”的笼统说法（实际为 77 条信源库记录：api 50、page 21、search-only 6，另加 2 条 DataCite 与 11 条直接读取）；把 tier 表改为信源库 `tier_legend` 的实际定义，并说明 A 级中含自媒体与 search-only 报道、C/D 级未进入本页；在新增说明中纠正旧任务说明里“`gb-home-1217` 属本版新增”的误记，本版新增的第 4 条项目与平台页面是 `movan-zh`。

**信源库的补录建议。** 信源库的维护方式是在 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 提交 Issue 或 Pull Request，并附原始 URL 与日期。建议下次更新时：补录 2026-11-29 B 站置顶评论、2026-11-28 研讨会通知与 2026-12-17 项目方说明；修订 README/AGENTS 中关于 MYGO 的“无信源支持”判断；补录两条 `anon-manuscript` 的 DataCite 记录（`10.5281/zenodo.25158371`、`10.5281/zenodo.25158372`）；对 9 条媒体记录中的 3 条自媒体评论与 2 条 search-only 记录加注说明；记录 1+3 的 11-26/11-27 日期差异与 1+2 的两路时间线。本 wiki 如公开托管，也可按同样方式更正；每条陈述的脚注 id 都可回到信源库对应记录或直接读取条目，便于逐条核对。

## 完整参考条目

以下 90 条与各页脚注同源，按“OurGoldbachProofs 与公开仓库（25）—OurGoldbachProofs 的 Zenodo 归档（10）—项目论文、预印本与 Zenodo 归档（10）—平台、项目与背景材料（24）—名称沿革与项目方说明（2）—公开报道、社区讨论与活动记录（14）—数据接口、仓库文档与信源库说明（5）”七组排列，组内按主题与正文使用顺序排列。每条给出脚注别名、条目内容与链接（部分材料经 API 读取或无单一公开链接，已在条目中注明）。

### 一、OurGoldbachProofs 与公开仓库（25 条）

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

### 二、OurGoldbachProofs 的 Zenodo 归档（10 条）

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

### 三、项目论文、预印本与 Zenodo 归档（10 条）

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

### 四、平台、项目与背景材料（24 条）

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

### 五、名称沿革与项目方说明（2 条）

- **`mygo-comment`** — Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
- **`origin-1217`** — 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.

### 六、公开报道、社区讨论与活动记录（14 条）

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

### 七、数据接口、仓库文档与信源库说明（5 条）

- **`goldbach-snapshot`** — goldbach-sources：Goldbach 猜想相关信源登记库（yukitakasama 编，2026-12-16 快照；数据与文档 CC BY 4.0，脚本 MIT）. <https://github.com/yukitakasama/goldbach-sources>
- **`gh-api`** — GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
- **`gh-issues`** — GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
- **`zenodo-api`** — Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
- **`readmes`** — 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.

