---
title: 发布与归档实践
slug: publishing
nav: 发布与归档
order: 6
summary: OurGoldbachProofs 的仓库规范、README 证据链、论文署名惯例、Zenodo 归档与 goldbach-harvest 工具。
---

OurGoldbachProofs 的公开材料里，除数学成果外，还有一套围绕“如何发布可核查的成果”的做法：一份仓库规范、一套 README/CI/公理审计的写法、五个 Zenodo 软件归档（信源库收录其中四个），以及一个把已核验模块导入用户仓库的工具。本页把这些分散在各仓库中的规则与实践整理到一起，并区分“规范文本的要求”与“实际仓库的落实情况”。

## 仓库规范：math-repository-standard

`math-repository-standard` 是组织的成果仓库规范，附一个 Codex skill（`skills/math-repository-standard/SKILL.md` 与 `assets/README.template.md`）。其 README 对每个数学成果仓库提出四项发布验收标准：[^standard]

| 验收项 | 要求 |
| --- | --- |
| 1. 仓库标识 | 标题、About、Topics 明确，使仓库可被检索与识别。 |
| 2. README 内容 | 写明核心结论、假设、数学改进、核验状态、定理与手稿入口、证明路线、复现命令与来源。 |
| 3. 核验与贡献记录 | 用可查的提交、任务、CI、公理审计支持声明；列出关键贡献者与事件，时间精确到分钟并带时区。 |
| 4. 论文与归档 | **新生成论文的作者栏统一为 OurGoldbachProofs**；个人贡献在致谢与 README 中记录；公开归档链接对应实际版本。 |

规范中的示例仓库是 `Goldbach-Proofs/binary-goldbach-chowla`，属于 Goldbach-Proofs 组织，**不是 OurGoldbachProofs 的仓库**；其 Zenodo 归档 10.5281/zenodo.24971842 同样不是本组织的归档。[^gh-chowla]

规范文本本身未声明许可证，也未署名个人贡献者；本 wiki 未核查该仓库内模板文件与 README 是否逐字一致。

## README 与证据链的常见写法

从 24 个仓库的 README 与元数据可以归纳出几种反复出现的做法：

- **上游来源与合入时间。** 来自 Goldbach Proofs 主平台任务的仓库，通常给出上游仓库、任务编号、PR 编号与合入时间（精确到秒，带时区）。例如 `erdos-p953` 记录 PR #10137 于 2026-12-12 15:54（北京时间）合入；`fi-prime-plus-p6` 记录 PR #10896 于 2026-12-14 09:41:05（北京时间）首次合入。[^p953][^fi]
- **独立 CI 与公理审计。** 常见组合是 `Audit.lean` + `#print axioms` + 独立 GitHub Actions 运行编号，并明确“只接受 `propext`、`Classical.choice`、`Quot.sound` 三条标准公理”。`erdos-p953` 的审计覆盖主定理与 11 个支撑声明，12 项公理列表均为标准三公理、无 `sorryAx`；`integer-skolem-lean` 的 `check.py` 输出“PASS: 47 declarations”；`char2-twin-primes-goldbach` 记录 19,268 项构建任务、0 错误 0 警告 0 sorry。[^p953][^skolem-lean][^char2]
- **明确写出边界。** 较好的例子是 `fi-prime-plus-p6` 直接写“没有推出强哥德巴赫猜想”，`erdos-p953` 只主张下界，`thomas-fermi-choquard-uniqueness` 只主张唯一性；`abelian-surface-uniform-torsion` 与 `fq-char3-exp-two-point-chowla` 则分别用“7 题开放、根构建只是条件装配”与“7 项解析输入”说明 Lean 覆盖范围。[^fi][^p953][^tfc][^abelian][^char3]
- **优先权措辞。** 多数 README 把“首次”限定为“上游任务首次验收”或“项目首次”，并注明全球优先权未确认或不主张全球首证；Kellner 与 integer-skolem 两仓还主动列出更早的公开工作。[^kellner][^skolem-lean]
- **项目方自评。** 一些 README 或 `anon-manuscript` 附有“数学影响力自评”“量级评分”等表格，并注明“作者判断、仅供选题参考”。这些不是同行评议结论，本 wiki 不将其当作独立评价。[^anon]

## Zenodo 归档

截至 2026-12-16，DataCite 上 creator（nameType: Organizational）为 OurGoldbachProofs 的软件归档共有 **5 项、10 条 DOI 记录**，每项各有两条成对 DOI，均标为 v1.0.0、资源类型 Software、许可 Apache-2.0；DataCite 只用 `HasVersion`/`IsVersionOf` 互指、没有单独的 concept DOI 字段，本 wiki 按 Zenodo 惯例把较小号称为“概念 DOI”、较大号称为“版本 DOI”。[^zenodo-api] 2026-12-16 信源注册表在同号段（`zenodo-2515*` 与 `zenodo-2518*`）收录了其中 4 项（8 条）；第 5 项 `Number Theory Tools and Formal Reductions`（`25158371`/`25158372`，2026-12-13 发布，对应 `anon-manuscript` v1.0.0）未被信源库收录，由本 wiki 在编制时通过 DataCite 补充核对。[^z-anon-c][^z-anon-v]

| 成果 | 归档标题（原始标题） | 概念 DOI | 版本 DOI | 发布日期 |
| --- | --- | --- | --- | --- |
| `gaussian-five-prime-squares` | Five squares of odd Gaussian primes: a Lean 4 formalization | [10.5281/zenodo.25156354](https://doi.org/10.5281/zenodo.25156354) | [10.5281/zenodo.25156355](https://doi.org/10.5281/zenodo.25156355) | 2026-12-13 |
| `anon-manuscript` | Number Theory Tools and Formal Reductions | [10.5281/zenodo.25158371](https://doi.org/10.5281/zenodo.25158371) | [10.5281/zenodo.25158372](https://doi.org/10.5281/zenodo.25158372) | 2026-12-13 |
| `oeis-a179967` | Permutations with large adjacent differences (OEIS A179967) in Lean 4 | [10.5281/zenodo.25181630](https://doi.org/10.5281/zenodo.25181630) | [10.5281/zenodo.25181631](https://doi.org/10.5281/zenodo.25181631) | 2026-12-14 |
| `integer-skolem-lean` | The integer Skolem problem and effective zero sets of linear recurrences in Lean 4 | [10.5281/zenodo.25181671](https://doi.org/10.5281/zenodo.25181671) | [10.5281/zenodo.25181672](https://doi.org/10.5281/zenodo.25181672) | 2026-12-14 |
| `kellner-bernoulli-denominators` | Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4 | [10.5281/zenodo.25181723](https://doi.org/10.5281/zenodo.25181723) | [10.5281/zenodo.25181724](https://doi.org/10.5281/zenodo.25181724) | 2026-12-14 |

查阅这些记录时要注意：

- **已核实 5 项成果被归档。** 其余 19 个仓库没有本组织名下的 Zenodo 记录；不能把“有 README/CI”与“已归档”混为一谈。信源库只收录了其中 4 项，引用 `anon-manuscript` 归档时须注明其来自 DataCite 补充核对。
- **信源库同号段的另外 4 条不属于本组织。** `25154771/25154772` 的 creator 是 lXiaoSel1（Granville 的 smooth numbers 问题），`25184003` 的 creator 是 Du, Changlong（特征二孪生素数/强 Goldbach，与 `char2-twin-primes-goldbach` 主题相关但为个人发布），`25186663` 的 creator 是 Li, Nero Ziyu 与 Shen, Zihao（The global 1+2 Goldbach conjecture，v2）。它们与 OurGoldbachProofs 的归档是不同作者的记录。[^zenodo-api][^char2][^nero]
- **版本含义。** 注册表标题带“（v1.0.0）”；DataCite 描述说明 Gaussian 的结果是“实部奇、虚部被 4 整除的充要条件，无范数阈值”，A179967 是“n>5 的闭式与 n≥0 的生成函数”，Skolem 是“零点存在判定与完整零集”，Kellner 是“九个正整数解”。`Number Theory Tools and Formal Reductions` 是 `anon-manuscript` 的合集归档，DataCite 描述称其收录 20 个研究项目的手稿、推导笔记、Lean 4 源码与验证脚本，并明确“Some proofs are partial or conditional”。这些描述与仓库 README 的限定大体一致；本 wiki 未另行核对 DataCite 的全文字段。[^z-anon-c]
- **integer-skolem 归档只含整数版。** 该仓当前主分支还覆盖代数输入与受限正性，这些不在 Zenodo v1.0.0 中。[^skolem-lean]

## 论文署名惯例

规范要求“新生成论文的作者栏统一为 OurGoldbachProofs”，个人贡献写在致谢与 README。实际可见的公开文本中：

- `erdos-p953` 的引用格式写为 “ProofMesh contributors. Erdős Problem 953: … archive-2026-12-12, commit 34249b7. Maintained by OurGoldbachProofs.”，把 ProofMesh 参与者列为工作贡献者、OurGoldbachProofs 列为维护方。[^p953]
- `Our-Proof-Nero` 则以个人名义署名 “Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”，属于以 Our Proof 署名的个人合集，不是组织统一署名的论文；项目方 2026-12-17 说明将 Our Proof 列为 OurGoldbachProofs 的前身组织之一，但合并文件未公开，本 wiki 不据此判断该仓库与平台当前的隶属关系。[^nero][^origin-1217]
- `char2-twin-primes-goldbach` 的主体代码版权署名为 Changlong Du（@429349613），README 记录其完成提取、验证与发布；这是上游个人工作的整理与发布，不能仅凭组织仓库就写成“组织原创”。[^char2]
- `general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 等手稿 README 的作者栏为 “Anon.”；本 wiki 未在信源注册表中找到对应的正式发表记录。[^skolem-paper][^fouvry][^noncm]

## goldbach-harvest：让其他仓库复用已核验模块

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
4. **未见同行评议流程。** 截至快照，24 个仓库的 README 中没有经独立期刊或会议同行评议的记录；多处明确写“未经同行评议”。引用的可靠性应结合具体仓库的 Lean 审计、手稿状态与外部对照判断，见[成果与核验状态](results.md)。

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
[^zenodo-api]: Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^skolem-paper]: OurGoldbachProofs/general-skolem-decidability. 信源记录 `repo-ourgoldbachproofs-general-skolem-decidability`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/general-skolem-decidability>
[^fouvry]: OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
[^noncm]: OurGoldbachProofs/non-cm-elliptic-artin. 信源记录 `repo-ourgoldbachproofs-non-cm-elliptic-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/non-cm-elliptic-artin>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>

[^z-anon-c]: Number Theory Tools and Formal Reductions（v1.0.0，概念 DOI）. DataCite 记录 `zenodo-25158371`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158371>
[^z-anon-v]: Number Theory Tools and Formal Reductions（v1.0.0，版本 DOI）. DataCite 记录 `zenodo-25158372`（B 级 · api 核验 · 记录日期 2026-12-13；信源库未收录，编制时补充核对，对应 anon-manuscript v1.0.0）. <https://doi.org/10.5281/zenodo.25158372>

[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
