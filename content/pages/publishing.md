---
title: 发布与归档实践
slug: publishing
nav: 发布与归档
order: 6
summary: 项目层面的 arXiv 预印本、Zenodo 归档、GitHub 仓库与集体署名，以及 OurGoldbachProofs 组织层面的仓库规范、README 证据链、5 项 Zenodo 归档表、署名与许可和 goldbach-harvest 工具。
---

本页把 2026 年 11–12 月活动的发布与归档实践分两层整理：**项目层面**是 11-23 发起后至 12 月初，围绕预印本、成果归档、平台仓库与集体署名形成的做法；**组织层面**是 2026-12-12 GitHub 组织 OurGoldbachProofs 创建后，24 个公开仓库中可见的仓库规范、README 证据链、5 项 Zenodo 软件归档与 goldbach-harvest 工具。两层不是同一批材料，引用时应区分“活动期间的预印本/归档”与“组织名下的软件归档”。本页区分“规范文本的要求”与“实际仓库的落实情况”，数学内容与核验边界见[成果与核验状态](results.md)。

## 项目层面的发布与归档

### arXiv 预印本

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
- **1+2 预印本**对应 Our Proof 路线 11-27 的宣布（沿陈氏筛法、含 2019 个闭区间与显式线性筛衔接）；11-29 平台队亦宣布独立复核并推进到全体偶数 1+2、完成 1+2 形式化。两支队伍的工作与日期口径不同，本 wiki 不裁判优先权；详见[名称与关系](naming.md)与[历史沿革](history.md)。[^arxiv-goldbach][^z-1p2][^bili-005][^bili-006][^bili-007]
- **1+1.70 与 1+1.745928** 是条件/显式阈值结果；1+1.745928 的形式化验证是“相对公认数学结果”，不等于从零无条件验证。不要把它们写成“证明了强哥德巴赫”。[^arxiv-1p70][^arxiv-1p745]

### Zenodo 归档（项目层面）

项目层面的 Zenodo 记录共 5 条，其中 4 条与上述预印本对应，1 条为平台每日快照：[^z-1p2][^z-linnik][^z-1p70][^z-1p745][^z-platform]

- **The global 1+2 Goldbach conjecture** — [10.5281/zenodo.24603388](https://doi.org/10.5281/zenodo.24603388)，信源记录日期 2026-11-27，对应 11-27 的 1+2 宣布与 arXiv:2612.02559。[^z-1p2]
- **An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two** — [10.5281/zenodo.24631099](https://doi.org/10.5281/zenodo.24631099)，信源记录日期 2026-11-28，对应 arXiv:2611.38910。[^z-linnik]
- **An explicit threshold for 1+1.70 in Goldbach's problem and a bound for all even integers** — [10.5281/zenodo.24739366](https://doi.org/10.5281/zenodo.24739366)，信源记录日期 2026-12-02，对应 arXiv:2612.04463。[^z-1p70]
- **The (1+1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（vv9.3）** — [10.5281/zenodo.24676274](https://doi.org/10.5281/zenodo.24676274)，信源记录日期 2026-12-02，对应 arXiv:2612.04863；标题带版本标记 vv9.3。[^z-1p745]
- **Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）** — [10.5281/zenodo.25247742](https://doi.org/10.5281/zenodo.25247742)，信源记录日期 2026-12-15。这是**平台状态的每日快照归档**，不是数学成果；本 wiki 未核对快照内容与平台页面的逐项一致性。[^z-platform]

这些项目层面记录与组织层面 OurGoldbachProofs 名下的 5 项软件归档（10 条 DOI，见下节）是两套材料；后者由 GitHub 组织在 12-13 至 12-14 以 Organizational creator 发布，前者对应活动期间的论文与平台快照。[^zenodo-api]

### GitHub 仓库与集体署名

项目层面的代码主要在主仓库与平台相关账号：

- **主仓库与平台账号。** CGandGameEngineLearner/goldbach-proofs 创建于 2026-11-23，是平台主仓库；同期或稍后还有 Goldbach-Proofs（2026-12-01）、ProofMesh-org（2026-12-09）与 GitHub 用户 Our-Proof（2026-11-27 记录）等账号与组织。它们与 OurGoldbachProofs（2026-12-12 创建）是不同账号。[^gh-main][^gh-goldbach][^gh-proofmesh][^gh-ourproof][^org]
- **集体署名。** Linnik 预印本的作者栏包含 “Contributors from the Goldbach Open Conjecture Platform” 与 “the Zhihu AI4S Community”，作者个人署名为 Zhengwang Luo、Xidan Song；1+2 预印本作者为 Nero Ziyu Li、Zihao Shen（Our Proof 路线，README 称由 X-Region 发起、二人共同领导）；11-29 会师与平台队 1+2 形式化则以平台队/社区名义在 B 站等渠道记录。[^arxiv-linnik][^arxiv-goldbach][^ourproof-readme][^bili-005][^bili-006][^bili-007]
- **官网列示。** 2026-12-17 抓取的 goldbach.tech 中文首页列“发起团队: OurGoldbachProofs”“联合发起：知乎科学”，并称活动由知乎答主 @lifesize 在 AI4S 讨论社群“研 Club”发起、与知乎科学共同推动；英文页作 “Founding team” 与 “Co-initiator”。这是项目层面对发起方角色的公开列示，但页面没有给出法人、出资或治理安排。[^gb-home-1217]

需要注意：组织规范（下节）要求“新生成论文的作者栏统一为 OurGoldbachProofs”，这是 12-12 之后面向组织仓库的规则，**不追认或改写**活动期间已发布的预印本作者栏；引用预印本时应按预印本原署名，引用组织仓库时按仓库 README 署名。

## 组织层面的发布与归档

2026-12-12 之后，OurGoldbachProofs 集中公开 24 个仓库；其中可见的发布实践包括一份仓库规范、一套 README/CI/公理审计的写法、五项 Zenodo 软件归档，以及把已核验模块导入用户仓库的工具。

### 仓库规范：math-repository-standard

`math-repository-standard` 是组织的成果仓库规范，附一个 Codex skill（`skills/math-repository-standard/SKILL.md` 与 `assets/README.template.md`）。其 README 对每个数学成果仓库提出四项发布验收标准：[^standard]

| 验收项 | 要求 |
| --- | --- |
| 1. 仓库标识 | 标题、About、Topics 明确，使仓库可被检索与识别。 |
| 2. README 内容 | 写明核心结论、假设、数学改进、核验状态、定理与手稿入口、证明路线、复现命令与来源。 |
| 3. 核验与贡献记录 | 用可查的提交、任务、CI、公理审计支持声明；列出关键贡献者与事件，时间精确到分钟并带时区。 |
| 4. 论文与归档 | **新生成论文的作者栏统一为 OurGoldbachProofs**；个人贡献在致谢与 README 中记录；公开归档链接对应实际版本。 |

规范中的示例仓库是 `Goldbach-Proofs/binary-goldbach-chowla`，属于 Goldbach-Proofs 组织，**不是 OurGoldbachProofs 的仓库**；其 Zenodo 归档 10.5281/zenodo.24971842 同样不是本组织的归档。[^gh-chowla]

规范文本本身未声明许可证，也未署名个人贡献者；本 wiki 未核查该仓库内模板文件与 README 是否逐字一致。

### README 与证据链的常见写法

从 24 个仓库的 README 与元数据可以归纳出几种反复出现的做法：

- **上游来源与合入时间。** 来自 Goldbach Proofs 主平台任务的仓库，通常给出上游仓库、任务编号、PR 编号与合入时间（精确到秒，带时区）。例如 `erdos-p953` 记录 PR #10137 于 2026-12-12 15:54（北京时间）合入；`fi-prime-plus-p6` 记录 PR #10896 于 2026-12-14 09:41:05（北京时间）首次合入。[^p953][^fi]
- **独立 CI 与公理审计。** 常见组合是 `Audit.lean` + `#print axioms` + 独立 GitHub Actions 运行编号，并明确“只接受 `propext`、`Classical.choice`、`Quot.sound` 三条标准公理”。`erdos-p953` 的审计覆盖主定理与 11 个支撑声明，12 项公理列表均为标准三公理、无 `sorryAx`；`integer-skolem-lean` 的 `check.py` 输出“PASS: 47 declarations”；`char2-twin-primes-goldbach` 记录 19,268 项构建任务、0 错误 0 警告 0 sorry。[^p953][^skolem-lean][^char2]
- **明确写出边界。** 较好的例子是 `fi-prime-plus-p6` 直接写“没有推出强哥德巴赫猜想”，`erdos-p953` 只主张下界，`thomas-fermi-choquard-uniqueness` 只主张唯一性；`abelian-surface-uniform-torsion` 与 `fq-char3-exp-two-point-chowla` 则分别用“7 题开放、根构建只是条件装配”与“7 项解析输入”说明 Lean 覆盖范围。[^fi][^p953][^tfc][^abelian][^char3]
- **优先权措辞。** 多数 README 把“首次”限定为“上游任务首次验收”或“项目首次”，并注明全球优先权未确认或不主张全球首证；Kellner 与 integer-skolem 两仓还主动列出更早的公开工作。[^kellner][^skolem-lean]
- **项目方自评。** 一些 README 或 `anon-manuscript` 附有“数学影响力自评”“量级评分”等表格，并注明“作者判断、仅供选题参考”。这些不是同行评议结论，本 wiki 不将其当作独立评价。[^anon]

### Zenodo 归档（组织层面）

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

### 论文署名惯例

规范要求“新生成论文的作者栏统一为 OurGoldbachProofs”，个人贡献写在致谢与 README。实际可见的公开文本中：

- `erdos-p953` 的引用格式写为 “ProofMesh contributors. Erdős Problem 953: … archive-2026-12-12, commit 34249b7. Maintained by OurGoldbachProofs.”，把 ProofMesh 参与者列为工作贡献者、OurGoldbachProofs 列为维护方。[^p953]
- `Our-Proof-Nero` 则以个人名义署名 “Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”，属于以 Our Proof 署名的个人合集，不是组织统一署名的论文；项目方 2026-12-17 说明将 Our Proof 列为 OurGoldbachProofs 的前身组织之一，但合并文件未公开，本 wiki 不据此判断该仓库与平台当前的隶属关系。[^nero][^origin-1217]
- `char2-twin-primes-goldbach` 的主体代码版权署名为 Changlong Du（`@429349613`），README 记录其完成提取、验证与发布；这是上游个人工作的整理与发布，不能仅凭组织仓库就写成“组织原创”。[^char2]
- `general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 等手稿 README 的作者栏为 “Anon.”；本 wiki 未在信源注册表中找到对应的正式发表记录。[^skolem-paper][^fouvry][^noncm]
- 上述组织规范与署名实践面向 12-12 之后的组织仓库；活动期间的 5 篇预印本按各自作者栏署名（含 Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community、Our Proof 等），两者不能互相替代。[^arxiv-linnik][^arxiv-goldbach][^ourproof-readme]

### goldbach-harvest：让其他仓库复用已核验模块

`goldbach-harvest` 是 2026-12-16 上线的工具仓库，About 为 “Harvest CI-verified Goldbach proof modules into your repository”。它面向外部任务发布方：[^harvest]

- **做什么。** 从 `CGandGameEngineLearner/goldbach-proofs` 自动导入经平台 CI 验证的 Goldbach 证明模块到用户自己的 Lean 仓库；来源可以是任务 URL、任务编号、route 或平台 API 的任务索引。
- **怎么做。** 配置 `harvest.toml`；用定时 GitHub Actions 检查上游 main；只挑选已证明、经平台 CI 验证、传递导入闭包完整的任务；以**逐字节不变**的 PR 提交，并保留每个任务原始 Git 作者。
- **安全性设计。** 默认不覆盖内容不同的文件、不重复打开已有 PR、支持 `--dry-run`，在隔离的临时 git worktree 中发布；仅依赖 Python 3.11+ 标准库；提供可复用工作流 `harvest-reusable.yml@v0.2.0`。
- **发布节奏。** 2026-12-16 晚间连续出现四个版本：v0.1.0（20:43）、v0.1.1（21:59）、v0.1.2（22:23）、v0.2.0（22:51），均为北京时间，见组织公开事件流。[^gh-api]
- **边界。** 它是工程工具，不是数学证明；README 未列测试结果、安全审计或机构背书。运行依赖上游仓库与平台索引；默认配置 `require_verified_index=false`。README 的示例来源之一是 `Visio-Vanitas/buchstab-switching`。

## 观察与局限

1. **规范是自我约束文本。** 四项验收标准没有对应的公开合规检查；本 wiki 只能确认多个仓库在 README 中采用了其中的写法（来源、CI、公理审计、边界声明），不能确认每个仓库都满足全部四项。
2. **归档范围有限。** 5 项成果有本组织 Zenodo 记录（其中 1 项由 DataCite 补充核对），其余 19 个仓库没有；且归档与仓库状态会随版本更新，引用时应写清版本与 DOI。
3. **许可与元数据不统一。** 仓库规范本身未声明许可证；多个仓库的 GitHub API 许可字段与 README 声明不一致（见[仓库](repositories.md)表注）。归档记录标注 Apache-2.0，并不意味着所有仓库代码都可按同一许可复用。
4. **未见同行评议流程。** 截至快照，24 个仓库的 README 中没有经独立期刊或会议同行评议的记录；项目层面的 5 篇预印本同样是预印本。多处明确写“未经同行评议”，引用的可靠性应结合具体仓库的 Lean 审计、手稿状态与外部对照判断，见[成果与核验状态](results.md)。
5. **项目记录与组织归档是两套。** 项目层面的 5 条 Zenodo（4 篇论文/成果 + 1 条平台每日快照）与组织层面的 5 项/10 条软件归档不是同一批材料；不能把平台快照当作数学成果，也不能把组织归档当作活动期间论文的替代引用。[^z-platform][^zenodo-api]

[^arxiv-linnik]: An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two（arXiv:2611.38910）. 信源记录 `paper-2611-38910`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://arxiv.org/abs/2611.38910>
[^arxiv-1p9]: Theorem (1+1.9) on the Goldbach Conjecture（arXiv:2606.05224）. 信源记录 `bg-2606-05224`（B 级 · api 核验 · 记录日期 2026-06-01）. <https://arxiv.org/abs/2606.05224>
[^arxiv-1p70]: An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers（arXiv:2612.04463）. 信源记录 `paper-2612-04463`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://arxiv.org/abs/2612.04463>
[^arxiv-1p745]: The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（arXiv:2612.04863）. 信源记录 `paper-2612-04863`（B 级 · api 核验 · 记录日期 2026-12-03）. <https://arxiv.org/abs/2612.04863>
[^arxiv-goldbach]: The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
[^z-linnik]: An Explicit All-Range Reduction for the Linnik--Goldbach Problem with Eighteen Powers of Two. 信源记录 `zenodo-24631099`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://doi.org/10.5281/zenodo.24631099>
[^z-1p2]: The global 1+2 Goldbach conjecture. 信源记录 `zenodo-24603388`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://doi.org/10.5281/zenodo.24603388>
[^z-1p70]: An explicit threshold for 1+1.70 in Goldbach's problem and a bound for all even integers. 信源记录 `zenodo-24739366`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24739366>
[^z-1p745]: The (1+1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（vv9.3）. 信源记录 `zenodo-24676274`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24676274>
[^bili-005]: 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^bili-006]: 告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29. 信源记录 `bi-006`（A 级 · page 核验 · 记录日期 2026-11-30）. <https://www.bilibili.com/video/BV15K1dz1EEU/>
[^bili-007]: 【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28. 信源记录 `bi-007`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.bilibili.com/video/BV1Ag11zAEKS/>
[^z-platform]: Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）. 信源记录 `zenodo-25247742`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://doi.org/10.5281/zenodo.25247742>
[^zenodo-api]: Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
[^gh-main]: CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
[^gh-goldbach]: GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
[^gh-proofmesh]: GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
[^gh-ourproof]: GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
[^org]: GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." 2026-12-17 直接读取 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 之 11-26 研究更新（"Research update, 26 November 2026 / 本周研究进展（2026 年 11 月 26 日）"）：项目方以 Dirichlet GRH 为前提、据 Zenodo 24603388 称完成 Global 1+3 与 Global 1+2；1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件的项目方自述，本 wiki 未独立复核。 <https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture>
[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^gh-chowla]: Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^skolem-lean]: OurGoldbachProofs/integer-skolem-lean. 信源记录 `repo-ourgoldbachproofs-integer-skolem-lean`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/integer-skolem-lean>
[^char2]: OurGoldbachProofs/char2-twin-primes-goldbach. 信源记录 `repo-ourgoldbachproofs-char2-twin-primes-goldbach`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach>
[^tfc]: OurGoldbachProofs/thomas-fermi-choquard-uniqueness. 信源记录 `repo-ourgoldbachproofs-thomas-fermi-choquard-uniqueness`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness>
[^abelian]: OurGoldbachProofs/abelian-surface-uniform-torsion. 信源记录 `repo-ourgoldbachproofs-abelian-surface-uniform-torsion`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion>
[^char3]: OurGoldbachProofs/fq-char3-exp-two-point-chowla. 信源记录 `repo-ourgoldbachproofs-fq-char3-exp-two-point-chowla`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla>
[^kellner]: OurGoldbachProofs/kellner-bernoulli-denominators. 信源记录 `repo-ourgoldbachproofs-kellner-bernoulli-denominators`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators>
[^anon]: OurGoldbachProofs/anon-manuscript. 信源记录 `repo-ourgoldbachproofs-anon-manuscript`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/anon-manuscript>
[^z-anon-c]: Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>
[^z-anon-v]: Number Theory Tools and Formal Reductions（v1.0.0，版本 DOI）. DataCite 记录 `zenodo-25158372`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158372>
[^z-gauss-c]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156354`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156354>
[^z-gauss-v]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156355`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156355>
[^z-a179967-c]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181630`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181630>
[^z-a179967-v]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181631`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181631>
[^z-skolem-c]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181671`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181671>
[^z-skolem-v]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181672`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181672>
[^z-kellner-c]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181723`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181723>
[^z-kellner-v]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181724`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181724>
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^skolem-paper]: OurGoldbachProofs/general-skolem-decidability. 信源记录 `repo-ourgoldbachproofs-general-skolem-decidability`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/general-skolem-decidability>
[^fouvry]: OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
[^noncm]: OurGoldbachProofs/non-cm-elliptic-artin. 信源记录 `repo-ourgoldbachproofs-non-cm-elliptic-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/non-cm-elliptic-artin>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
