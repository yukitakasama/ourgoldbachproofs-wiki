---
title: 仓库与基础设施
slug: repositories
nav: 仓库
order: 5
summary: 项目生态中的代码仓库（Goldbach-Proofs 平台与主仓库、ProofMesh、Our Proof、第三方资源等，均不属于 OurGoldbachProofs 组织），以及 OurGoldbachProofs 截至 2026-12-16 的 24 个公开仓库完整清单、分类、许可差异与表注。
---

2026-11-23 发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”活动的代码并不集中在一个组织名下。本页按两个层面整理：先列**项目生态中的代码仓库**——它们支撑平台运行、任务提交与成果发布，但不属于 OurGoldbachProofs 组织；再列 **OurGoldbachProofs 在 2026-12-12 创建后集中公开的 24 个仓库**，并给出完整清单、分类与许可说明。各仓库的数学内容与核验边界见[成果与核验状态](results.md)；发布规范与归档见[发布与归档实践](publishing.md)。

## 项目生态中的代码仓库

活动 2026-11-23 晚在知乎 AI4S 社群“研 Club”发起后，Goldbach Proofs 平台（[goldbach.tech](https://www.goldbach.tech/?lang=zh)）与其主仓库在当日出现；11-24 Our Proof 以 [our-proof.com/goldbach](https://our-proof.com/goldbach) 发起另一条路线；此后又有 ProofMesh、第三方资源组织等账号与仓库。它们与 OurGoldbachProofs 的关系多为任务来源、维护或署名层面的交集；截至 2026-12-17，公开材料没有给出隶属、控制或治理文件。[^gb-site][^gh-main][^ourproof-site][^origin-1217]

- **Goldbach Proofs 平台与主仓库。** [CGandGameEngineLearner/goldbach-proofs](https://github.com/CGandGameEngineLearner/goldbach-proofs) 创建于 2026-11-23，是平台的主仓库；其 CONTRIBUTING.md 载有平台贡献与积分规则，也是 goldbach-harvest 的采集来源之一。平台还有 movan.tech/goldbach 中文研究台与 goldbach.tech/problems 分站。[^gh-main][^gh-main-contrib][^movan-zh][^gb-problems][^harvest]
- **Goldbach-Proofs 组织。** GitHub 组织 Goldbach-Proofs 创建于 2026-12-01，与 OurGoldbachProofs 是两个不同账号；其 [binary-goldbach-chowla](https://github.com/Goldbach-Proofs/binary-goldbach-chowla) 是 math-repository-standard 的示例仓库，对应的 Zenodo 归档 10.5281/zenodo.24971842 也不属于 OurGoldbachProofs。[^gh-goldbach][^gh-chowla][^standard]
- **ProofMesh。** 协作证明网络 [proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/) 与 GitHub 组织 ProofMesh-org（2026-12-09 创建）。OurGoldbachProofs 的 erdos-p953 由 ProofMesh contributors 完成、由 OurGoldbachProofs 维护。[^pmesh-site][^gh-proofmesh][^p953]
- **Our Proof。** GitHub 用户 Our-Proof（信源记录日期 2026-11-27）与仓库 Our-Proof/1-plus-3-representations-of-even-integers；平台为 our-proof.com/goldbach。其 README 称计划由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导；据项目方 2026-12-17 说明，Our Proof 是 OurGoldbachProofs 的前身组织之一，但合并文件未公开。[^gh-ourproof][^gh-ourproof-repo][^ourproof-readme][^ourproof-site][^origin-1217]
- **第三方资源。** GitHub 组织 goldbach-proofs-resources（2026-12-03 创建）自称 “Gold Proofs Third-Party Resources”，早于 OurGoldbachProofs 出现，不属本组织。[^gh-resources]

::: callout note 生态不等于组织
上述仓库、账号与站点属于 2026 年 11–12 月协作活动及其并行项目的生态；OurGoldbachProofs 是 2026-12-12 才创建的组织，是活动后期的成果归档与基础设施载体之一。2026-12-17 的 goldbach.tech 首页将 OurGoldbachProofs 列为“发起团队”、知乎科学列为“联合发起”，这是公开列示与角色线索，不能据此把整个活动或全部生态仓库写成 OurGoldbachProofs 的项目。[^gb-home-1217][^origin-1217]
:::

## OurGoldbachProofs 的 24 个公开仓库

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

## 形式化证明仓库

这类仓库占多数（语言字段为 Lean 的有 18 个）。公开可见的共同结构是：Lean 源码、README 中的来源与核验记录、以及（部分仓库）`Audit.lean`、CI 运行编号和 `#print axioms` 结果。它们的来源大致分为：

- **Goldbach Proofs 主平台任务验收后的归档**：如 `erdos-p953`、`liouville-uniform-shifts`、`fi-prime-plus-p6`、`erdos-811-rainbow-cycle`、`oeis-a179967`、`kellner-bernoulli-denominators`、`integer-skolem-lean` 等。README 通常给出上游 PR 编号、合入时间与独立 CI 运行。[^readmes]
- **对外部已有形式化的整理与 Lean 4 验证**：如 `gaussian-five-prime-squares` 的 README 说明其对既有 Lean 证明的整理与复现；`char2-twin-primes-goldbach` 源自 `429349613/fq-char2-superpoly-chowla` v1.0.0。[^gaussian][^char2]
- **脚手架或部分形式化**：`vilenkin-dirichlet-pairing` 自述是带 10 个证明任务的“scaffold”；`fq-char3-exp-two-point-chowla` 的 Lean 工程只覆盖支撑引理和条件推论，七项解析输入另行给出；`abelian-surface-uniform-torsion` 与 `beal-darmon-witt2-closures` 的 README 同时列出已形式化的部件与尚未完成的主目标。[^vilenkin][^char3][^abelian][^beal]

因此，“仓库是 Lean 仓库”不等于“仓库中的每个主定理都已通过 Lean 核验”。具体到每一项成果的状态，见[成果与核验状态](results.md)。

## 手稿与论文仓库

- `general-skolem-decidability`、`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 以 TeX 为主要语言，存放研究手稿或论文源码；其中 `general-skolem-decidability` 的 README 自述配套的 Lean 源码在 `integer-skolem-lean`，但固定阶多项式时间等结果“未纳入 Lean”。
- `anon-manuscript` 语言字段为 Lean，但实际是“中间无条件解析与乘法数论工具手稿、纸面推导与确定性验证脚本”的合集；其 README 目录含有大量项目方自评，本 wiki 仅将其作为“项目方自述”使用。
- `Our-Proof-Nero` 以 Lean 为主，收录 Ziyu Neroli（署名 Our Proof）的多篇论文与证明（含若干 Erdős 问题与猜想条目）；与上述 Goldbach 任务谱系不同，它来自 Our Proof 路线。据项目方 2026-12-17 说明，Our Proof 是 OurGoldbachProofs 的前身组织之一，但合并文件未公开。[^origin-1217] 该仓库与本组织的关系另见[名称与关系](naming.md)。

## 规范、工具与杂项

- `math-repository-standard`：成果仓库规范与 Codex skill，是组织层面最接近“制度文本”的公开材料。详见[发布与归档实践](publishing.md)。
- `goldbach-harvest`：2026-12-16 上线的证明模块采集工具，从 `CGandGameEngineLearner/goldbach-proofs` 拉取经 CI 核验的模块；当日连续发布 v0.1.0 至 v0.2.0 四个版本。[^harvest][^gh-api]
- `unfinished_files_for_sharing`：无描述、无许可证，语言字段为 Python；本 wiki 无法从公开元数据判断其具体内容与用途。

## 表注与局限

- **仓库总数 24。** 该数字是 2026-12-16 的 API 返回值；若之后新增、删除或转为私有，数字会变化。本 wiki 未发现已归档仓库，也未发现 fork。
- **许可证字段。** 有 5 个仓库在 API 中未声明许可证（`math-repository-standard`、`Our-Proof-Nero`、`unfinished_files_for_sharing`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`），8 个为 `NOASSERTION`。本 wiki 还发现 API 许可证字段与 README 声明在多处不一致：`char2-twin-primes-goldbach` 的 API 为 `NOASSERTION`、README 写 MIT；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript` 的 API 为 `NOASSERTION`、README 写 Apache-2.0。表中按 API 字段列出，复用前应以仓库内 LICENSE 文件与 README 的最新声明为准。未声明许可证不意味着可以自由使用；需要复用代码或文本时应查看仓库内 LICENSE 文件或联系维护者。
- **“主要语言”只是 GitHub 的统计字段。** 例如 `anon-manuscript`、`abelian-surface-uniform-torsion` 同时包含手稿与 Lean 代码，单一语言字段无法反映全貌。
- **内容描述为自述归纳。** 表中“主要内容”依据仓库 description 与 README 编写；数学上的正确性和优先权未由本 wiki 验证。
- **组织边界。** 上述 24 仓由 OurGoldbachProofs 组织公开；项目生态中的主仓库、平台组织与 Our Proof 账号另有归属，不能与这 24 仓混同。[^gh-api][^gh-main][^gh-goldbach][^gh-ourproof]

[^gb-site]: Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
[^gh-main]: CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
[^ourproof-site]: 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^gh-main-contrib]: CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>
[^movan-zh]: 哥德巴赫研究台（www.movan.tech/goldbach，中文）. 信源记录 `site-movan-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.movan.tech/goldbach/>
[^gb-problems]: 更多猜想 / 分站研究台（Goldbach Proofs）. 信源记录 `site-goldbach-problems`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/problems/?lang=zh>
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^gh-goldbach]: GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
[^gh-chowla]: Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^pmesh-site]: ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
[^gh-proofmesh]: GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^gh-ourproof]: GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
[^gh-ourproof-repo]: Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." 2026-12-17 直接读取 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 之 11-26 研究更新（"Research update, 26 November 2026 / 本周研究进展（2026 年 11 月 26 日）"）：项目方以 Dirichlet GRH 为前提、据 Zenodo 24603388 称完成 Global 1+3 与 Global 1+2；1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件的项目方自述，本 wiki 未独立复核。 <https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture>
[^gh-resources]: GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>
[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^vilenkin]: OurGoldbachProofs/vilenkin-dirichlet-pairing. 信源记录 `repo-ourgoldbachproofs-vilenkin-dirichlet-pairing`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing>
[^anon]: OurGoldbachProofs/anon-manuscript. 信源记录 `repo-ourgoldbachproofs-anon-manuscript`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/anon-manuscript>
[^skolem-paper]: OurGoldbachProofs/general-skolem-decidability. 信源记录 `repo-ourgoldbachproofs-general-skolem-decidability`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/general-skolem-decidability>
[^fouvry]: OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
[^noncm]: OurGoldbachProofs/non-cm-elliptic-artin. 信源记录 `repo-ourgoldbachproofs-non-cm-elliptic-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/non-cm-elliptic-artin>
[^abelian]: OurGoldbachProofs/abelian-surface-uniform-torsion. 信源记录 `repo-ourgoldbachproofs-abelian-surface-uniform-torsion`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion>
[^beal]: OurGoldbachProofs/beal-darmon-witt2-closures. 信源记录 `repo-ourgoldbachproofs-beal-darmon-witt2-closures`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures>
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^gaussian]: OurGoldbachProofs/gaussian-five-prime-squares. 信源记录 `repo-ourgoldbachproofs-gaussian-five-prime-squares`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/gaussian-five-prime-squares>
[^unfinished]: OurGoldbachProofs/unfinished_files_for_sharing. 信源记录 `repo-ourgoldbachproofs-unfinished_files_for_sharing`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/unfinished_files_for_sharing>
[^e811]: OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
[^liouville]: OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^adjacent]: OurGoldbachProofs/adjacent-divisor-ratio. 信源记录 `repo-ourgoldbachproofs-adjacent-divisor-ratio`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/adjacent-divisor-ratio>
[^moving]: OurGoldbachProofs/moving-shift-erdos-kac. 信源记录 `repo-ourgoldbachproofs-moving-shift-erdos-kac`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/moving-shift-erdos-kac>
[^tfc]: OurGoldbachProofs/thomas-fermi-choquard-uniqueness. 信源记录 `repo-ourgoldbachproofs-thomas-fermi-choquard-uniqueness`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness>
[^skolem-lean]: OurGoldbachProofs/integer-skolem-lean. 信源记录 `repo-ourgoldbachproofs-integer-skolem-lean`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/integer-skolem-lean>
[^a179967]: OurGoldbachProofs/oeis-a179967. 信源记录 `repo-ourgoldbachproofs-oeis-a179967`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/oeis-a179967>
[^kellner]: OurGoldbachProofs/kellner-bernoulli-denominators. 信源记录 `repo-ourgoldbachproofs-kellner-bernoulli-denominators`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators>
[^char2]: OurGoldbachProofs/char2-twin-primes-goldbach. 信源记录 `repo-ourgoldbachproofs-char2-twin-primes-goldbach`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach>
[^char3]: OurGoldbachProofs/fq-char3-exp-two-point-chowla. 信源记录 `repo-ourgoldbachproofs-fq-char3-exp-two-point-chowla`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
