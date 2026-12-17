---
title: 仓库
slug: repositories
nav: 仓库
order: 4
summary: OurGoldbachProofs 全部 24 个公开仓库的清单、创建日期、语言与许可证，以及按主题的简要说明。
---

截至 2026-12-16 快照，OurGoldbachProofs 有 **24 个公开仓库**，全部不是 fork、均未归档，创建时间集中在 2026-12-12 至 2026-12-16。[^gh-api] 本页给出完整清单与按主题的说明；各仓库的数学内容与核验边界见[成果与核验状态](results.md)。

> 表内“创建日期”为 GitHub API 的 `created_at` 换算为北京时间（UTC+8）后的日期；“主要内容”是对仓库 description 与 README 的摘译或归纳，不是原文引用；“语言”和“许可证”取自 GitHub API 字段。`NOASSERTION` 表示 GitHub 未能识别出标准许可证，不等于没有版权声明；空白表示 API 未返回许可证或语言信息。

## 全部仓库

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
- `Our-Proof-Nero` 以 Lean 为主，收录 Ziyu Neroli（署名 Our Proof）的多篇论文与证明（含若干 Erdős 问题与猜想条目）；与上述 Goldbach 任务谱系不同，它来自 Our Proof。据项目方 2026-12-17 说明，Our Proof 是 OurGoldbachProofs 的前身组织之一，但合并文件未公开。[^origin-1217]

## 规范、工具与杂项

- `math-repository-standard`：成果仓库规范与 Codex skill，是整个组织最接近“制度文本”的公开材料。详见[发布与归档实践](publishing.md)。
- `goldbach-harvest`：2026-12-16 新上线的证明模块采集工具，从 `CGandGameEngineLearner/goldbach-proofs` 拉取经 CI 核验的模块；当日连续发布 v0.1.0 至 v0.2.0 四个版本。[^harvest][^gh-api]
- `unfinished_files_for_sharing`：无描述、无许可证，语言字段为 Python；本 wiki 无法从公开元数据判断其具体内容与用途。

## 表注与局限

- **仓库总数 24。** 该数字是 2026-12-16 的 API 返回值；若之后新增、删除或转为私有，数字会变化。本 wiki 未发现已归档仓库，也未发现 fork。
- **许可证字段。** 有 5 个仓库在 API 中未声明许可证（`math-repository-standard`、`Our-Proof-Nero`、`unfinished_files_for_sharing`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`），8 个为 `NOASSERTION`。本 wiki 还发现 API 许可证字段与 README 声明在多处不一致：`char2-twin-primes-goldbach` 的 API 为 `NOASSERTION`、README 写 MIT；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript` 的 API 为 `NOASSERTION`、README 写 Apache-2.0。表中按 API 字段列出，复用前应以仓库内 LICENSE 文件与 README 的最新声明为准。未声明许可证不意味着可以自由使用；需要复用代码或文本时应查看仓库内 LICENSE 文件或联系维护者。
- **“主要语言”只是 GitHub 的统计字段。** 例如 `anon-manuscript`、`abelian-surface-uniform-torsion` 同时包含手稿与 Lean 代码，单一语言字段无法反映全貌。
- **内容描述为自述归纳。** 表中“主要内容”依据仓库 description 与 README 编写；数学上的正确性和优先权未由本 wiki 验证。

[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^vilenkin]: OurGoldbachProofs/vilenkin-dirichlet-pairing. 信源记录 `repo-ourgoldbachproofs-vilenkin-dirichlet-pairing`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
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
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.

[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
