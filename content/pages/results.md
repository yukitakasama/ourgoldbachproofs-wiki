---
title: 成果与核验状态
slug: results
nav: 成果
order: 5
summary: 按核验强度分层汇总 OurGoldbachProofs 仓库中的数学成果：哪些通过了 Lean 证明与公理审计，哪些只是手稿或部分形式化，以及各自的适用边界。
---

本页按“证据强度”而非按宣传措辞来组织 24 个仓库的数学内容。阅读时请记住三点：

1. **Lean 通过 ≠ 同行评议。** 通过 Lean 编译和公理审计说明形式化证明在给定公理下成立，不等于数学界已经评审或接受，也不等于“全球首证”。
2. **每个结果都有适用范围。** 多数成果是“充分大”“固定参数”“某个特殊情形”或“唯一性”的定理；把这些限定去掉就会变成错误陈述。
3. **项目方自评不是独立评价。** 本组织多个 README 含有“数学影响力自评”“菲尔兹奖级潜力”“四大刊级潜力”等表述，本 wiki 只把它们作为项目方自述，不作背书。[^readmes]

> **与强哥德巴赫猜想的关系：** 截至 2026-12-16 的仓库文档，本 wiki 没有发现任何仓库声称完整证明了整数上的强哥德巴赫猜想。与哥德巴赫最直接相关的是 `fi-prime-plus-p6`（明确没有推出强哥德巴赫）、`liouville-uniform-shifts`（二点 Liouville 相关）、`fouvry-iwaniec-bv-and-artin`（手稿）以及特征二函数域上的 `char2-twin-primes-goldbach`（函数域上的类比，不是整数猜想本身）。[^fi][^liouville][^fouvry][^char2]

## 核验分层

| 层级 | 含义 | 仓库 |
| --- | --- | --- |
| Lean 通过 + 独立 CI + 公理审计 | 主结果有 Lean 4.36.0 证明，独立构建与 `#print axioms` 记录可查，仅三条标准公理（部分仓库另有限定） | `erdos-p953`、`erdos-811-rainbow-cycle`、`fi-prime-plus-p6`、`liouville-uniform-shifts`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`gaussian-five-prime-squares`、`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`、`thomas-fermi-choquard-uniqueness`、`char2-twin-primes-goldbach` |
| 部分形式化或条件性 | Lean 只覆盖支撑引理、接口或部分模块；主结论仍依赖假设、开放任务或纸面论证 | `fq-char3-exp-two-point-chowla`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript`（混合）、`Our-Proof-Nero`（未见统一审计） |
| 仅手稿 + 有限数值核验 | 纸面预印本与确定性脚本，无 Lean 形式化 | `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability` |
| 规范、工具与其他 | 仓库规范、采集工具、内容不明的共享目录 | `math-repository-standard`、`goldbach-harvest`、`unfinished_files_for_sharing` |

## 有 Lean 验证记录的 12 项

| 成果 | 结论（按仓库 README 的限定） | 核验记录 |
| --- | --- | --- |
| Erdős 问题 953[^p953] | 设 M(R) 为平面开圆盘中两两距离不为整数的可测集面积上确界。对充分大的 R 有 M(R) ≥ c√R，且同一个常数 c 对所有充分大 R 成立。**只证下界**；与外部 Chojecki 的独立上界合得 M(R)=Θ(√R)，最优常数未知。 | Lean 4.36.0；Audit 对主定理与 11 个支撑声明审计，12 项公理列表均为三条标准公理，无 `sorryAx`；上游 PR #10137，2026-12-12 15:54（北京时间）合入。 |
| Erdős 问题 811 彩虹 C6[^e811] | 对充分大的 n，若完全图 K_{6n+1} 的每个顶点都恰好关联每种颜色的 n 条边（六色平衡染色），则存在彩虹六环。**仅 C6 一支、仅充分大 n**；不回答其他子问题。 | Lean 4.36.0；独立 CI 与 Audit，只接受三条标准公理；上游 PR #10880，2026-12-14 08:45:46（北京时间）首次合入。 |
| 充分大偶数 = FI 素数 + 粗糙 P6[^fi] | 每个充分大的偶数 X 可写为 X=p+r，其中 p=ℓ²+m² 为 Fouvry–Iwaniec 素数（ℓ 素数），r 为正的无平方因子整数、至多六个素因子且 q^56≥X，允许 r=1。**README 明言未推出强哥德巴赫猜想。** | Lean 4.36.0；独立 CI run 49195322507，主定理与关键输入仅三条标准公理；上游 PR #10896，2026-12-14 09:41:05（北京时间）首次合入；仓库含 GRH 证明源码（见下文“依赖与前提”）。 |
| 全移位二点 Liouville 相关[^liouville] | 对每个 ε>0，存在 N0，使所有 N≥N0 与所有 1≤h≤N 同时满足 \|∑_{n=1}^N λ(n)λ(n+h)\|≤εN。**不给对数节省速率，不是全 Chowla 猜想**；全球优先权尚待与同期 Elliott 定理的位移范围比较。 | Lean 4.36.0；独立构建与公理审计（run 49195318485），仅三条标准公理；上游 PR #10732，2026-12-14 01:48:09（北京时间）首次合入；含 GRH 证明源码。 |
| 相邻除数比的定量局部极限定理[^adjacent] | 固定互素正奇数 a,b，τ 为除数函数。对充分大截点 X，对所有整数指数 m 一致地有 (1/X)#{n≤X: τ(n+1)/τ(n)=2^m a/b} = c_{a,b}·exp(−m²/(4U))/(2√(πU)) + O_{a,b}(U^{−5/8})，U=log log X。**a,b 固定**；中心窗外只有绝对误差；不主张优先权。 | Lean 4.36.0；Audit 仅三条标准公理；README 称四项解析输入均有证明、终点定理无待传入假设；未经同行评议。 |
| 移动位移二维 Erdős–Kac 局部律[^moving] | 固定模数 ℓ、充分大 X、U=log log X，取 1≤h≤exp(c√U)。对 n 与 n+h 的 ω/Ω 四种组合，在固定同余类上给出一致的二维局部极限定理。**模数随 X 增长与零位移 h=0 除外**；不主张优先权。 | Lean 4.36.0；Audit 仅三条标准公理；依赖四项按 README 已证的解析输入；未经同行评议。 |
| 五个奇高斯素数的平方和[^gaussian] | 对任意高斯整数 z=a+bi，z 可表为五个奇高斯素数平方之和，**当且仅当** a 为奇数且 4\|b。允许重复与相伴元；无范数下界、无象限限制；**不能直接推出普通素数的五平方定理**；不判定优先权。 | Lean 4.36.0；独立 Linux 构建与公理检查（run 49110988340）覆盖 89 个模块；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25156355）。[^z-gauss-v] |
| 整数 Skolem 问题与有效零集[^skolem-lean] | 对任意正阶整数线性递推，存在统一可计算算法判定零项是否存在，并输出有限集与有限个起点/周期对，精确表示全部零点；当前分支还覆盖代数数输入与受限正性。**固定阶多项式时间界只在论文中论证，未纳入 Lean 审计**；Zenodo 仅归档整数版；不主张全球首证（Baccetti v1.0.0 更早）。 | Lean 4.36.0；`lake build` + `check.py` 输出 PASS，47 项声明仅三条标准公理；独立构建日志 run 49236277772；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181672）。[^z-skolem-v] |
| OEIS A179967 两个排列计数猜想[^a179967] | OEIS A179967 统计 2n+9 个元素、相邻项差的绝对值均严格大于 n 的排列数。Lean 证明 Manyama 的两个猜想：n>5 的通项公式，以及从 n=0 开始的普通生成函数。**全球优先权待核实**。 | Lean 4.36.0；独立 CI（run 49236295762），仅三条标准公理；上游 PR #10933，2026-12-14 11:43:22（北京时间）首次合入；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181631）。[^z-a179967-v] |
| Kellner 伯努利多项式分母猜想[^kellner] | 设 D_n 为使 D_n(B_n(x)−B_n) 的所有系数为整数的最小正整数。确定 {n≥1 : D_n=rad(n+1)}={3,5,8,9,11,27,29,35,59}。**不主张数学首证**：仓库 README 与 Zenodo 描述称 Sai Smaran S B 的 Hexagon 2612.00232v1 已给出同一解集（外部材料，本 wiki 未核验）。 | Lean 4.36.0；独立 CI 与空公理审计，仅三条标准公理；**证明链依赖 GRH/Schoenfeld 估计输入**；上游 PR #10979，2026-12-14 14:59:35（北京时间）首次合入；Zenodo v1.0.0（版本 DOI 10.5281/zenodo.25181724）。[^z-kellner-v] |
| Thomas–Fermi–Choquard 基态唯一性[^tfc] | 对允许参数 N>0、0<α<N、p>1+α/N、q>2Np/(N+α)，任意两个非负全局基态在平移后几乎处处相等。**只证唯一性**：存在性引 GHLM Theorem 1.2；不覆盖全部驻解，不断言动力学稳定性。 | Lean 4.36.0；保留上游 178 个 Lean 源文件，逐字节审计仅三条标准公理；最终证明提交者 zhilizeng6648；平台 2026-12-13 接受，PR #10597 合入。 |
| 特征二函数域上的孪生素数与强二元 Goldbach[^char2] | 对每个固定特征二有限域 K=F_q（q=2^a≥2，含 F2）：①次数 <n 的容许非零移位上一致的孪生素数（及等次 Goldbach）Hardy–Littlewood 渐近；②次数 n 的容许首一目标上一致的不等次强二元 Goldbach 渐近。**固定特征二、阈值 n_*(K) 仅定性存在而未有效化**；本仓是 429349613/fq-char2-superpoly-chowla v1.0.0 的最小传递依赖抽取仓。 | Lean 4.36.0；457 个 `.lean` 文件、115,020 行；记录显示 19,268 项任务、0 错误 0 警告 0 sorry 0 admit；Audit 9 项声明仅三条标准公理；主体 MIT（代码作者 Changlong Du / @429349613）。 |

上表“核验记录”依据各仓库 README、独立 CI 日志编号与审计文件；本 wiki 没有重新运行 Lean 构建。

## 部分形式化与条件性成果

- **`fq-char3-exp-two-point-chowla`（F3[T] 上两点 Möbius/Liouville 相关）**：论文 §2–§6 是纸面证明；**Lean 工程只证明支撑引理和条件推论**。`Interfaces.lean` 把主结论所需的解析输入写成带 **7 项显式假设**的命题包（固定的除数进程界、非退化环面、宏观界、四项 Selberg 筛界、小斜率 Möbius/Liouville 界、保留矩阵范数界），主装配定理以该假设包为参数。有限核验脚本 `verify.py` 用精确有理数与 Z[ζ3] 算术检查有限实例，不替代渐近证明。**不能写成“fq-char3 已由 Lean 证明”。** 2026-12-16 有外部用户在仓库提出“独立复现/审计”议题，截至 2026-12-17 凌晨仍为 open；本 wiki 未核验其结论，见下文“外部关注与待核实事项”。[^char3][^gh-issues]
- **`abelian-surface-uniform-torsion`（全维阿贝尔簇一致扭点）**：README 开头明确说明“全维主定理尚未通过 Lean 验证、仍有 7 题开放”，根目录构建只是条件装配；已验收的是 50 项部件（全维 44 项、原二维 6 项），其中二维 Merel 的 6 个社区任务 6/6 完成。README 同时称有完整自包含证明、8 模块 1,714 行 40 定理——这是项目方表述，与本仓自身的“未验证”声明并列，**不得写成“全维主定理已通过 Lean”**。相关结果依赖强 Bombieri–Lang 与 Dedekind ERH（README 称为 2026-12-12 已确立的 383/384 输入）。[^abelian]
- **`beal-darmon-witt2-closures`（Beal 猜想与广义 Fermat 方程）**：主论文八项主定理**未作完整 Lean 形式化**，证据是纸面证明与 Python/SymPy/PARI-GP 确定性证书重放；Wave 14A/14B 的核心机制有 Lean 4.36.0 形式化（18 模块、72 项导出定理，仅三条标准公理）。应写成“主论文论证 + 部分 Lean 形式化”，不能写成“Beal 猜想已整体 Lean 证明”。(3,4,p) 的若干小素数、(3,5,p) 等情形仍开放。[^beal]
- **`vilenkin-dirichlet-pairing`（任意底 Vilenkin–Dirichlet 配对）**：自述为“Lean 4 部分形式化与社区证明框架”。已证的是跨基支撑不确定性等支撑引理；目标结论（逐位配对指数收缩与稀疏字母表幂节省）当前表示成 10 个（V2 另 6 个）`Prop` 接口，任务台只对陈述做了类型检查。**不能写成“已证明逐位配对主定理”。** [^vilenkin]
- **`anon-manuscript`（20 项手稿合集）**：混合状态。根目录静态验收脚本不运行 Lean、不回放数值脚本；20 项中 00、15、16、19 等有 Lean 记录，01–07、12–14、17–18 在自评表中为“纸面 + 有限核验”。其自评表把 15（Merel）与 16（Beal）标为 P+L“已解决”，但独立仓 README 分别写“全维主目标未验证、7 题开放”和“主论文未完整 Lean 化”——**本 wiki 以独立仓边界为准**。[^anon]
- **`Our-Proof-Nero`（Ziyu Neroli 论文与 Lean 证明合集）**：README 署名 “Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London”。收录 6 个 Erdős 问题（其中 1084 仅 PDF）与 15 项猜想/论文，多数条目带 Lean 链接；但 README **未给出统一公理审计、CI 记录或“全部已验证”声明**，也无许可证。不能把“是 Lean 仓库”当作每篇论文均已形式化的证据。[^nero]

## 仅手稿与有限数值核验

- **`fouvry-iwaniec-bv-and-artin`**：32 页手稿，README 作者 Anon.；在“已证 Dirichlet GRH 与 Dedekind ERH”框架下证明 Fouvry–Iwaniec 素数（<1/8）与对角二元二次型的一致 Bombieri–Vinogradov 定理、可分解模分布（<3/22）与单底 Artin 原根结果。**未经同行评议、未作 Lean 形式化**；`verify.py` 只是有限数值核验。[^fouvry]
- **`non-cm-elliptic-artin`**：21 页手稿；在 Dedekind ERH 下给出 rank≥7 的幂节省渐近、rank=6 的 Cohn–Elkies 判据、13 点生成与 17 点锐利性定理。仅有确定性证书与至 2×10⁶ 的素数普查，无 Lean，未经同行评议。[^noncm]
- **`general-skolem-decidability`**：13 页预印本；对一般 Skolem 判定与有效 Skolem–Mahler–Lech 的证明、固定阶确定性多项式时间（Theorem 2）与主根正性结果**只在该手稿中论证**，仓库未做 Lean 编译或公理审计；配套 Lean 在 `integer-skolem-lean`，但不覆盖固定阶复杂度。README 承认 Baccetti v1.0.0（2026-12-13）已更早公开同范围的整数版判定与零集证明，**不主张全球首证**。[^skolem-paper]

## 依赖与前提

一些成果的证明链并非只依赖 Mathlib 与三条标准公理，本 wiki 按 README 的表述标出如下（不替项目方下“已确立”的结论）：

- **GRH 源码。** `fi-prime-plus-p6`、`liouville-uniform-shifts` 包含主仓的 GRH 证明源码（`Migrated/lsernau/grh-lean`），README 称顶层定理没有 GRH 假设参数、实际公理依赖以独立检查为准；`kellner-bernoulli-denominators` 的 README 与 Zenodo 描述则明确提到证明链使用 GRH/Schoenfeld 估计输入。因此本 wiki 对 kellner 写“在 GRH 输入的 Lean 证明链下”，对 fi、liouville 标注“含 GRH 源码，公理边界以仓库审计为准”。
- **2026-12-12 定理栈。** `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures` 与 `anon-manuscript` 的部分旗舰，均以 README 称为“已确立”的 OpenAI 2026-12-12 定理声明（有效 abc、有效截断 Vojta、Dedekind ERH 等；仓库中简称 382/383/384）为前提。这些前提不在本组织仓库内重建，其“已确立”地位是项目方表述，本 wiki 不将其视为独立社区已确认的事实。
- **上游任务与“首次”。** 各仓库多把优先权限定为“上游任务首次验收”或“项目首次”，多处明确“全球首证优先权尚未确认”“不主张全球首证”。上表所列 PR 合入时间是 GitHub 记录，不等于数学结果首次公开的时间。

## 外部关注与待核实事项

截至 2026-12-17 凌晨，本组织仓库上可见第三方公开 issue 7 个、PR 2 个，均为 open；其中 5 个 issue 与 2 个 PR 集中在 2026-12-14。这些标题分别提出验收失败、审计失败或文档/构建问题，也有外部复现声明；本 wiki 只记录标题与状态，未核对正文、CI 日志或复现结论，不据此判定“全部通过”或“全部失败”。[^gh-issues]

| 仓库 | 公开 issue / PR 标题所述 | 作者 · 日期（UTC） |
| --- | --- | --- |
| `abelian-surface-uniform-torsion` #2 | 验收失败：两个 `Family.lean` 定义同名 `MerelProjNorm.Transfer.Bin`，导致 `Audit.lean` 导入冲突与 `check.py`/CI 失败 | ElixirTradingSystem · 12-14 |
| `beal-darmon-witt2-closures` #4 / PR #5 | README 称 29 页 PDF，但 `paper/main.pdf` 有 56 页；PR 标题为修正 README 页数 | ElixirTradingSystem · 12-14 |
| `integer-skolem-lean` #3 | 在 `ba1757ac` 上 `Audit.lean` 因两处全局重名失败；47 项单独审计通过 | WowQAQ · 12-14 |
| `Our-Proof-Nero` #2 / PR #3 | Czipszer Lean 子项目缺 Lake library 目标与 `lake-manifest.json`；PR 标题为修正构建目标并固定依赖 | WowQAQ · 12-14 |
| `anon-manuscript` #3 | `CommunityTasks check.py` 失败：`Audit.lean` 导入冲突（CI run 49242188396） | ElixirTradingSystem · 12-14 |
| `fq-char3-exp-two-point-chowla` #1 | 独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界 | SanDiegoPolis · 12-16 |
| `fq-char3-exp-two-point-chowla` #2 | Independent Reproduction & Audit：标题称 PASS（Conditional Hybrid P+L，33/33 `--trust=0`） | zhibuzhibu · 12-16 |

- 上述 issue 中，`fq-char3-exp-two-point-chowla` 的两条属于“独立复现/审计”声明，其余五条属于对验收/审计/构建或文档的质疑；两组结论都未经本 wiki 复核。SanDiegoPolis 还在 `integer-skolem-lean` 留言。[^gh-api][^gh-issues]
- 优先权对照（均由各仓库 README 自己提及）：Kellner 解集与 Sai Smaran S B 的 Hexagon 2612.00232v1 重合；整数 Skolem 与 Baccetti v1.0.0（2026-12-13）重合；erdos-811 与 a179967 的全球优先权在 README 中自认未确认。
- 本页未逐篇复核 24 个仓库的全部证明细节，也未检查项目方自评的合理性；具体到某项成果的引用，应以仓库内的 README、Lean 源码、Audit 文件与 CI 日志为准。[^readmes]

[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^e811]: OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^liouville]: OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
[^adjacent]: OurGoldbachProofs/adjacent-divisor-ratio. 信源记录 `repo-ourgoldbachproofs-adjacent-divisor-ratio`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/adjacent-divisor-ratio>
[^moving]: OurGoldbachProofs/moving-shift-erdos-kac. 信源记录 `repo-ourgoldbachproofs-moving-shift-erdos-kac`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/moving-shift-erdos-kac>
[^gaussian]: OurGoldbachProofs/gaussian-five-prime-squares. 信源记录 `repo-ourgoldbachproofs-gaussian-five-prime-squares`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/gaussian-five-prime-squares>
[^skolem-lean]: OurGoldbachProofs/integer-skolem-lean. 信源记录 `repo-ourgoldbachproofs-integer-skolem-lean`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/integer-skolem-lean>
[^a179967]: OurGoldbachProofs/oeis-a179967. 信源记录 `repo-ourgoldbachproofs-oeis-a179967`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/oeis-a179967>
[^kellner]: OurGoldbachProofs/kellner-bernoulli-denominators. 信源记录 `repo-ourgoldbachproofs-kellner-bernoulli-denominators`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators>
[^tfc]: OurGoldbachProofs/thomas-fermi-choquard-uniqueness. 信源记录 `repo-ourgoldbachproofs-thomas-fermi-choquard-uniqueness`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness>
[^char2]: OurGoldbachProofs/char2-twin-primes-goldbach. 信源记录 `repo-ourgoldbachproofs-char2-twin-primes-goldbach`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach>
[^char3]: OurGoldbachProofs/fq-char3-exp-two-point-chowla. 信源记录 `repo-ourgoldbachproofs-fq-char3-exp-two-point-chowla`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla>
[^abelian]: OurGoldbachProofs/abelian-surface-uniform-torsion. 信源记录 `repo-ourgoldbachproofs-abelian-surface-uniform-torsion`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion>
[^beal]: OurGoldbachProofs/beal-darmon-witt2-closures. 信源记录 `repo-ourgoldbachproofs-beal-darmon-witt2-closures`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures>
[^vilenkin]: OurGoldbachProofs/vilenkin-dirichlet-pairing. 信源记录 `repo-ourgoldbachproofs-vilenkin-dirichlet-pairing`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing>
[^anon]: OurGoldbachProofs/anon-manuscript. 信源记录 `repo-ourgoldbachproofs-anon-manuscript`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/anon-manuscript>
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^fouvry]: OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
[^noncm]: OurGoldbachProofs/non-cm-elliptic-artin. 信源记录 `repo-ourgoldbachproofs-non-cm-elliptic-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/non-cm-elliptic-artin>
[^skolem-paper]: OurGoldbachProofs/general-skolem-decidability. 信源记录 `repo-ourgoldbachproofs-general-skolem-decidability`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/general-skolem-decidability>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^z-gauss-v]: Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）. 信源记录 `zenodo-25156355`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://doi.org/10.5281/zenodo.25156355>
[^z-skolem-v]: The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）. 信源记录 `zenodo-25181672`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181672>
[^z-a179967-v]: Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181631`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181631>
[^z-kellner-v]: Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）. 信源记录 `zenodo-25181724`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://doi.org/10.5281/zenodo.25181724>

[^gh-issues]: GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
