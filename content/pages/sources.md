---
title: 信源与引用
slug: sources
nav: 信源
order: 8
summary: 说明本 wiki 使用的信源库、分级与核验口径、引用格式、编写方法、已知局限，并给出全部 63 条参考条目。
---

本 wiki 的事实基础是 yukitakasama 编制的信源登记库 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources)（2026-12-16 快照），以及编写时抓取的 GitHub、Zenodo（DataCite）公开元数据与各仓库 README。本页说明这些材料的口径、引用方式与局限，并在末尾列出全部参考条目。

## 信源库概览

| 项目 | 说明 |
| --- | --- |
| 仓库 | [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources)，快照日期 2026-12-16 |
| 规模 | 340 条记录：330 条 listed（已登记）与 10 条 candidates（未核实线索） |
| 内容 | **仅元数据**：标题、URL、来源、作者、日期、类型、语言、分级与核验备注；不含文章正文、摘要或分析 |
| 涵盖 | 2026 年 11–12 月的 Goldbach Proofs（goldbach.tech）与 Our Proof（our-proof.com）相关材料，含官方平台与仓库、Zenodo 归档、论文、社区与媒体内容 |
| 分级 | A、B、C、D 四级；核验方式分 api、page、search-only、unverified 四种 |
| 许可 | 数据与文档 CC BY 4.0，脚本 MIT；署名 yukitakasama |
| 关联性 | 信源库自述不与任何项目关联，是独立的资料汇编 |

与本条目直接相关的信源记录共 **33 条**（1 条组织、24 条仓库、8 条 Zenodo），全部为 listed、tier B 或 A、api 核验；另外使用了 `anon-manuscript` 的 2 条 Zenodo 记录、21 条平台与背景材料、2 条名称沿革材料（2026-11-29 B 站置顶评论与 2026-12-17 项目方说明，均不在信源库 340 条内）、5 条数据接口与说明，以及 2 条编制时补充核对的材料（goldbach.tech 首页实时抓取、Our Proof 仓库 README）。因此页面末尾共有 **63 条**参考条目。

需要强调的是：信源库只登记“有什么、在哪里、何时可见”，**不判断这些材料中的数学主张是否成立**。本 wiki 对具体定理、证明与优先权的转述，均来自仓库 README、论文页面或平台自述，并会在正文标明其性质。

## 分级与核验口径

### tier（信源层级）

| 级别 | 含义 | 本 wiki 中的例子 |
| --- | --- | --- |
| **A** | 一手官方材料：项目官网、官方账号与仓库、官方发布 | 本组织 GitHub 账号与仓库、goldbach.tech、Our Proof 页面 |
| **B** | 可核验的归档或项目材料：Zenodo、arXiv、仓库中的 README／手稿 | Zenodo 条目、arXiv:2612.02559、`Our-Proof-Nero` |
| **C** | 二手转述：媒体报道、他人整理 | 本 wiki 使用较少，主要用于时间线背景 |
| **D** | 未核实线索 | 本 wiki **未**把任何 D 级或 candidate 记录当作事实依据 |

### verification（编译者实际见到什么）

| 值 | 含义 | 注意 |
| --- | --- | --- |
| **api** | 通过平台 API 读取元数据 | 信源库中与本组织相关的 33 条记录均属此类；补充核对的 DataCite 记录亦为 api 读取 |
| **page** | 编译者访问了页面 | 页面正文所见，不等同于独立复核 |
| **search-only** | 仅通过搜索结果见到 | 正文未核验；例如知乎文章、微博帖文、部分媒体转述 |
| **unverified** | 未能核验 | 本 wiki 未作事实依据 |

**tier 不是真假评分，verification 也不是质量评分。** 一条 A 级、page 核验的记录，可能只是项目自己的页面；一条 C 级记录也可能转述准确。本 wiki 对每条关键陈述同时交代信源性质与具体证据（例如“据 README”“据上游合入记录”“据项目方自评”）。

### 快照与动态信息

除特别注明外，本 wiki 的仓库数量、成员、星标、Release、组织资料等均指 **2026-12-16 的快照**，不表示写作日或阅读日的状态。信源库本身也声明“核验截至 2026-12-16，链接和平台计数可能已变化”。因此本 wiki 使用“截至 2026-12-16 快照”“信源登记时”等限定语，而不写“目前”“现在”。

## 本 wiki 的引用格式与写法

### 页面脚注

正文引用以脚注呈现。各页脚注条目格式为：

> 标题. 信源记录 `id`（T 级 · verification 核验 · 记录日期 YYYY-MM-DD）. URL

例如：“GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）.”

- 标题与 URL 一律使用信源库的 **原始 title 与 URL**，不使用供导航用的 `title_en` 译名。
- 记录 `id` 是稳定标识，可用于与信源库逐条对照。
- 对 GitHub API、仓库 README、Zenodo API 等编写时直接读取的材料，脚注说明抓取日期与读取方式，不虚构信源记录编号。
- 同一事实有多个来源时并列引用；互相矛盾时在正文并列呈现，不替读者挑选“正确版本”。

### 对主张的措辞分级

本 wiki 尽量用不同措辞区分证据强度：

- **Lean 中已核验的部件**：注明核验范围、假设与边界，例如“证下界”“在 GRH 假设下”“仅唯一性”“在特征二情形下”；不说“完整证明哥德巴赫”。
- **项目方自述**：写“README 称”“项目方自评”“仓库描述称”。例如“菲尔兹奖级”“四大刊级潜力”“国际竞争力重大成果”都是项目方自评，本 wiki 原样引述并标明性质。
- **上游合入或 CI 记录**：写“据 README 记录的 PR 编号与合入时间”“据 README 引用的独立 CI 运行”；本 wiki 未重新运行这些 CI。
- **优先权**：只写“上游任务首次”“项目内首次”“README 不主张全球首证”等原文口径；全球首证、首创权均不作判断。
- **手稿结论**：注明“尚未形式化”“未经同行评议”“依赖 README 称为已确立的外部定理”。本 wiki 也未逐篇核对手稿数学内容。

### 本 wiki 未做的事

- 未独立复核任何 Lean 证明、公理审计或 CI 运行，未重新提交 `#print axioms` 检查；
- 未逐篇阅读或核对论文、手稿的全部数学内容与证明；
- 未独立联系组织负责人或成员求证，未取得合并协议、组织章程或治理文件；名称沿革中的“项目方说明”系委托方转述（委托方先转述后更正前身构成），B 站置顶评论已通过评论 API 核对原文与时间；
- 未把信源库的元数据当作正文引文；正文中的引文只来自实际读取的 README、论文摘要或平台页面；
- 未对 1+2、1+3、强哥德巴赫等成果的归属作裁判。

## 已知局限

- **公开信息有限。** 组织公开成员列表为空，本次抓取到 3 页共 300 条公开事件，覆盖 2026-12-13 09:19 至 12-16 14:51（UTC），更早事件取不到；本 wiki 无法据此还原成员名单、内部决策或早期事件全貌。
- **站点渲染方式。** goldbach.tech 为 SPA 壳，信源库的相关事实来自公开 API、加入指南与前端 bundle，而非渲染截图；知乎文章在抓取时返回 403，只能按 search-only 记录；B 站视频与微博帖文未能核验全部正文。
- **README 的自述性质。** 各仓库 README、手稿、自评表均由项目方撰写；本 wiki 转述其内容时不代表认可其结论。个别仓库的 README 与 About 或不同章节之间表述不一致（例如 `anon-manuscript` 的自评表与独立仓库对全维 Merel 目标的说明、`abelian-surface-uniform-torsion` 顶部声明与正文措辞），本 wiki 以独立仓库、可核验的 Lean 范围为准，并在[成果与核验状态](results.md)并列说明。
- **许可信息的差异。** GitHub API 的 `license` 字段与 README 声明在若干仓库不一致（如 API 返回 NOASSERTION 或空值，README 声明 Apache-2.0／MIT）；本 wiki 在[仓库](repositories.md)表中同时给出 API 值与 README 声明，不以其中之一覆盖另一者。
- **信源库的语料缺口。** 信源库 2026-12-16 快照未收录 2026-11-29 的 B 站置顶评论，其命名规则据此判断“MYGO 无信源支持”；本 wiki 依据公开评论与项目方说明（含委托方对前身构成的更正）更正了名称沿革，并建议信源库补录该评论与 Our Proof 前身说明。
- **时间敏感。** 组织、仓库、Release、星标与平台页面均在变化；本 wiki 的静态描述可能迅速过时。
- **编写方式。** 本条目是依据上述公开材料编写的独立审阅稿，由 AI 辅助整理，经用户审阅后使用；它不是 OurGoldbachProofs 或任何平台的官方出版物，也不替任何一方背书。如发现事实错误或遗漏，欢迎以信源为准提出更正。

## 更正与讨论

信源库的维护方式是在 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 提交 Issue 或 Pull Request，并附原始 URL 与日期。建议信源库在下次更新时补录 2026-11-29 B 站置顶评论，并修订 README/AGENTS 中关于 MYGO 的“无信源支持”判断；本 wiki 的名称沿革依据 2026-12-17 项目方说明（前身构成经委托方同日更正为 Our Proof 与 MYGO），待合并公告、章程等文件公开后应再次核对。本 wiki 如公开托管，也可按同样方式更正；本 wiki 中每条陈述的脚注 id 都可回到信源库对应记录，便于逐条核对。

## 完整参考条目

以下 63 条与各页脚注同源，按“本组织与仓库—Zenodo—平台与背景—名称沿革与项目方说明—数据接口与说明”分组，组内按正文使用顺序排列。每条给出脚注别名、条目内容与链接（部分材料经 API 读取，无单一公开链接，已在条目中注明）。

### 一、本组织与公开仓库（25 条）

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

### 二、Zenodo 归档（10 条）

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

### 三、平台、项目与背景材料（21 条）

- **`gb-site`** — Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
- **`gb-site-en`** — Goldbach Research（Goldbach Proofs 英文首页）. 信源记录 `site-goldbach-en`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=en>
- **`gb-join`** — 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
- **`gb-imports`** — verified-imports.json（Goldbach Proofs 已核验导入清单）. 信源记录 `site-goldbach-verified-imports`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/verified-imports.json>
- **`gb-home-1217`** — goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
- **`pmesh-site`** — ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
- **`ourproof-site`** — 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
- **`ourproof-about`** — 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
- **`ourproof-readme`** — Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." <https://github.com/Our-Proof>
- **`arxiv-goldbach`** — The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
- **`gh-goldbach`** — GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
- **`gh-resources`** — GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>
- **`gh-proofmesh`** — GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
- **`gh-ourproof`** — GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
- **`gh-main`** — CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
- **`gh-chowla`** — Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
- **`gh-ourproof-repo`** — Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
- **`bili-005`** — 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
- **`zhihu-9`** — 来，一起来解决哥德巴赫猜想！. 信源记录 `zh-009`（A 级 · search-only 核验 · 记录日期 2026-11-24）. <https://zhuanlan.zhihu.com/p/2108525700000866954>
- **`weibo-3`** — 这也太有意思了哈…@lifesize发起了“一起来证明哥德巴赫猜想”的行动. 信源记录 `we-003`（B 级 · search-only 核验 · 记录日期 2026-12-01）. <https://weibo.com/1405444722/RtTNTCUuo>
- **`gh-main-contrib`** — CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>

### 四、名称沿革与项目方说明（2 条）

- **`mygo-comment`** — Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
- **`origin-1217`** — 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.

### 五、数据接口、仓库文档与信源库说明（5 条）

- **`goldbach-snapshot`** — goldbach-sources：Goldbach 猜想相关信源登记库（yukitakasama 编，2026-12-16 快照；数据与文档 CC BY 4.0，脚本 MIT）. <https://github.com/yukitakasama/goldbach-sources>
- **`gh-api`** — GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
- **`gh-issues`** — GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
- **`zenodo-api`** — Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
- **`readmes`** — 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.

