---
title: OurGoldbachProofs Wiki
slug: index
nav: 首页
order: 1
summary: OurGoldbachProofs 是一个 2026 年 12 月创建的 GitHub 组织，公开仓库以 Lean 4 形式化、数论手稿和证明协作工具为主；据项目方说明，它的前身是早期国内项目组 MYGO 与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs。本页是 wiki 的总览与阅读入口。
---

**OurGoldbachProofs** 是一个 GitHub 组织，账号创建于 2026 年 12 月 12 日。据项目方 2026-12-17 说明，它的前身是早期主导该项目的国内组织 **Million Youth Goldbach Organization（MYGO）** 与 **Our Proof**，两个组织合并为现在的 OurGoldbachProofs；2026-11-29 的 B 站项目组置顶评论已使用 MYGO 名称，但合并的具体日期与文件尚未公开。[^origin-1217][^mygo-comment] 截至 2026 年 12 月 16 日快照，该组织有 24 个公开仓库，内容涵盖 Lean 4 形式化证明、数论与分析手稿、论文 LaTeX 源码、仓库规范与证明模块采集工具，并在 Zenodo 存有 4 项软件归档（8 条 DOI 记录，概念 DOI 与版本 DOI 成对）；DataCite 上还可查到第 5 项 `anon-manuscript` 归档（2 条 DOI，信源快照未收录）。组织资料中登记的网站为 [goldbach.tech](https://www.goldbach.tech/)，即社区协作证明平台 **Goldbach Proofs** 的首页；该平台 2026-12-17 的中文首页把本组织列为“发起团队”链接、把知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起；页面没有进一步说明本组织与该平台的法律或治理关系。[^org][^gh-api][^gb-home-1217][^z-anon-c] 其公开成员列表为空，未公开显示名称、简介与 profile README。

本 wiki 是依据 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 信源登记库（2026-12-16 快照）和公开 GitHub、Zenodo 元数据编写的独立百科条目，**不是 OurGoldbachProofs 的官方出版物**，也不替任何一方的数学主张背书。

## 速览

| 项目 | 内容（截至 2026-12-16 快照） |
| --- | --- |
| 名称 | OurGoldbachProofs（GitHub 组织） |
| 名称沿革 | 据项目方说明（2026-12-17），前身为早期国内项目组 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为现组织；2026-11-29 项目组置顶评论已使用 MYGO 名称[^origin-1217][^mygo-comment] |
| 创建时间 | 2026-12-12 22:53（北京时间）[^gh-api] |
| 网站 | https://www.goldbach.tech （组织资料中的 blog 字段）[^org] |
| 所在地 | China（组织资料填写）[^org] |
| 公开仓库 | 24 个，均非 fork、均未归档[^gh-api] |
| 公开成员 | 0（公开成员列表不可见；不等于没有成员）[^gh-api] |
| 公开仓库主要语言 | Lean 18、TeX 3、Python 2、未标注 1（按 GitHub 语言字段）[^gh-api] |
| Zenodo 归档 | 信源库收录 4 项（8 条 DOI）；DataCite 另查到 1 项（`anon-manuscript`，2 条 DOI）。均为 v1.0.0，许可 Apache-2.0[^z-gauss-c][^z-a179967-c][^z-skolem-c][^z-kellner-c][^z-anon-c] |
| 仓库规范 | 维护 `math-repository-standard`，规定成果仓库的 README、核验与署名口径[^standard] |

## 条目

- **[历史](history.md)**：组织成立前后的时间线，从 Goldbach Proofs 平台的建立到 2026-12-16 的工具发布。
- **[组织概况](organization.md)**：账号资料、公开可见性、仓库组合、规范与协作关系。
- **[仓库](repositories.md)**：24 个公开仓库的完整清单与逐类说明。
- **[成果与核验状态](results.md)**：各项工作的数学内容、Lean 核验程度、已知边界与未解决问题。
- **[发布与归档实践](publishing.md)**：`math-repository-standard` 的规范内容、公理审计、CI 与 Zenodo 版本化归档。
- **[名称与关系](naming.md)**：OurGoldbachProofs 与 Goldbach Proofs、Our Proof、ProofMesh 等名称的关系，以及“MYGO”名称沿革、证据层级与待澄清问题。
- **[信源与引用](sources.md)**：信源分级与核验口径、本 wiki 的引用格式、完整参考列表与局限说明。

## 阅读须知

- **快照口径。** 仓库数量、成员、星标、Release 等都可能变化。除特别说明外，本 wiki 的陈述均指“截至 2026-12-16 快照”。
- **信源分级不等于真假。** goldbach-sources 的 `tier` 说明信源性质（A 一手官方材料、B 预印本/归档/组织仓库、C 二手转述、D 未核实），`verification` 说明编译者实际见到了什么（api、page、search-only、unverified）；两者相互独立，本 wiki 在脚注中同时标注。详见[信源与引用](sources.md)。
- **数学主张按原文转述。** 本 wiki 作者没有独立复核任何定理、Lean 证明或手稿；涉及“已证明”“已验收”“首次”等表述时，均说明是项目方自述、上游合入记录还是第三方材料。尤其地，[成果与核验状态](results.md) 会区分“Lean 中已通过核验的部件”与“尚未形式化的手稿结论”。
- **命名与名称沿革。** 据项目方 2026-12-17 说明，OurGoldbachProofs 的前身是早期国内项目组 **Million Youth Goldbach Organization（MYGO）** 与 **Our Proof**，两个组织合并为现在的 OurGoldbachProofs；2026-11-29 的项目组置顶评论已使用 MYGO 名称。[^origin-1217][^mygo-comment] 委托方在同日早些时候曾将合并方转述为“海外 OurGoldbachProofs 团体”，随后更正为上述表述，本 wiki 采用更正后的版本；该评论未被 340 条信源记录收录，因此信源库早先“无信源支持”的判断已不再采用。合并日期、公告与当前正式全称仍待项目方补充。详见[名称与关系](naming.md)。

[^org]: GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^z-gauss-c]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156354`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156354>
[^z-a179967-c]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181630`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181630>
[^z-skolem-c]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181671`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181671>
[^z-kellner-c]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181723`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181723>

[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
[^z-anon-c]: Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>

[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^mygo-comment]: Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
