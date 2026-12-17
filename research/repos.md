# OurGoldbachProofs 24 个仓库事实档案

> **用途**：供 Wiki「仓库列表」「主要成果」「发布与归档」等页面取材。
> **时间限定**：除特别说明外，元数据（创建/推送时间、语言、许可、星标、topics、About）取自 2026-12-16 的 GitHub API 实时抓取（research/github-live/repos_live.json）；README 取自 2026-12-16 快照的克隆（sources/academic_english/raw/clones/OurGoldbachProofs__*），goldbach-harvest 使用实时抓取的 research/github-live/harvest_readme.json（不在克隆集内）；注册表信息取自 /root/workspace/goldbach-sources/data/sources.json（核验日期 2026-12-16）。**所有动态数字（星标、fork、推送时间）均为“截至 2026-12-16 快照”。**
> **日期口径**：创建日按 GitHub API created_at 的 UTC 日期。注册表 date 字段与创建的 UTC 日期一致（均为 2026-12-12 至 2026-12-16）。
> **事实与自评**：README 中“数学影响力自评”“国际竞争力重大成果”“菲尔兹奖级/四大刊级潜力”“首次”等均属项目方表述或自评，本文单独以 **【项目方自评】** 标注；其余为 README 事实性陈述并注明出处。任何“已完成/已证明”的表述均按 README 原文的限定范围复述，不代表本档案或 wiki 的独立认证。
> **注册表状态**：24 个 repo-ourgoldbachproofs-* 记录均为 listed、B 级、verification=api；这是“来源性质/核验方式”标签，不是真实性评分。

## 一、24 仓库总表

| # | 仓库 | 创建日（UTC） | 主题分类 | 语言 | 许可（API；README 另注） | 一句话定位 | Lean／验证状态（按 README） |
|---:|---|---|---|---|---|---|---|
| 1 | [math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard) | 2026-12-12 | 规范与工具 | 无 | 无 | 组织数学成果仓库规范与 Codex skill | 非数学成果；规范文档 |
| 2 | [goldbach-harvest](https://github.com/OurGoldbachProofs/goldbach-harvest) | 2026-12-16 | 规范与工具 | Python | MIT | 将 CI 验证的 Goldbach 证明模块自动收割进用户仓库 | 工具（非 Lean 证明）；不在克隆集 |
| 3 | [unfinished_files_for_sharing](https://github.com/OurGoldbachProofs/unfinished_files_for_sharing) | 2026-12-13 | 草稿/分享 | Python | 无 | README 仅有 “for sharing unfinished proofs or ideas” | 未声明；README 为占位说明 |
| 4 | [erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) | 2026-12-12 | Erdős 问题 | Lean | Apache-2.0 | Erdős #953：平面整距回避集的 √R 面积下界 | Lean 4.36.0 通过；**仅下界**，上界为外部论文 |
| 5 | [erdos-811-rainbow-cycle](https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle) | 2026-12-14 | Erdős 问题 | Lean | Apache-2.0 | K_{6n+1} 平衡六色染色中的彩虹 C6（充分大 n） | Lean 4.36.0 通过 |
| 6 | [fi-prime-plus-p6](https://github.com/OurGoldbachProofs/fi-prime-plus-p6) | 2026-12-14 | 哥德巴赫/筛法 | Lean | Apache-2.0 | 充分大偶数 = Fouvry–Iwaniec 形素数 + 六殆素数 | Lean 通过；**未推出强哥德巴赫** |
| 7 | [fouvry-iwaniec-bv-and-artin](https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin) | 2026-12-13 | 解析数论/筛法 | TeX | NOASSERTION（README：Apache-2.0） | FI 素数与对角二元二次型的 Bombieri–Vinogradov、单底 Artin 等 | **仅手稿 + 有限数值核验，无 Lean** |
| 8 | [char2-twin-primes-goldbach](https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach) | 2026-12-14 | 函数域素数 | Lean | NOASSERTION（README：MIT） | 特征二 F_q[T] 上一致孪生素数与强二元哥德巴赫 | Lean 通过；固定特征二，阈值非有效 |
| 9 | [fq-char3-exp-two-point-chowla](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla) | 2026-12-15 | 函数域 Chowla | Lean | MIT | F_3[T] 逐目标指数级两点 Möbius/Liouville 相关 | 论文给出解析证明；**Lean 仅支撑引理与条件推论（7 项假设）** |
| 10 | [gaussian-five-prime-squares](https://github.com/OurGoldbachProofs/gaussian-five-prime-squares) | 2026-12-13 | Waring–Goldbach | Lean | Apache-2.0 | 高斯整数为五个奇高斯素元平方和的充要条件 | Lean 通过；Zenodo v1.0.0 |
| 11 | [Our-Proof-Nero](https://github.com/OurGoldbachProofs/Our-Proof-Nero) | 2026-12-13 | 论文与 Lean 合集 | Lean | 无 | Ziyu Neroli 的 Erdős 问题与猜想论文/Lean 目录 | README 仅目录；无统一公理审计说明；1 项仅 PDF |
| 12 | [adjacent-divisor-ratio](https://github.com/OurGoldbachProofs/adjacent-divisor-ratio) | 2026-12-14 | 乘性函数/局部极限 | Lean | 无 | 相邻两数约数比值的定量局部极限定理 | Lean 通过；四项解析输入已证 |
| 13 | [moving-shift-erdos-kac](https://github.com/OurGoldbachProofs/moving-shift-erdos-kac) | 2026-12-14 | 乘性函数/局部极限 | Lean | 无 | 移动位移二维 Erdős–Kac 局部极限定理 | Lean 通过；四项解析输入已证 |
| 14 | [liouville-uniform-shifts](https://github.com/OurGoldbachProofs/liouville-uniform-shifts) | 2026-12-14 | Chowla/Liouville | Lean | Apache-2.0 | 全移位一致二点 Liouville 相关 o(N) | Lean 通过；仅二点、无对数速率 |
| 15 | [anon-manuscript](https://github.com/OurGoldbachProofs/anon-manuscript) | 2026-12-12 | 综合手稿与形式化 | Lean | NOASSERTION（README：Apache-2.0） | 20 项数论工具/手稿合集（00、12–19、01–07、08–11） | **混合**：00 全量 Lean；15/16/19 含核心 Lean；12–14/17–18/01–07 仅手稿 P |
| 16 | [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) | 2026-12-14 | Skolem/线性递推 | Lean | Apache-2.0 | 整数线性递推 Skolem 判定与有效零集 | Lean 通过（47 声明）；Zenodo v1.0.0 只含整数版 |
| 17 | [general-skolem-decidability](https://github.com/OurGoldbachProofs/general-skolem-decidability) | 2026-12-13 | Skolem/线性递推 | TeX | NOASSERTION（README：Apache-2.0） | 一般 Skolem 判定、固定阶 P、主单根正性 | **仅手稿 + 有限核验；无 Lean**；固定阶 P 未入 Lean |
| 18 | [abelian-surface-uniform-torsion](https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion) | 2026-12-13 | 算术几何 | Lean | NOASSERTION（README：Apache-2.0） | 全维数 g≥1 广义 Merel 一致扭点界与循环子群分类 | **50 项部件已验收；全维主目标未验证（7 题开放）** |
| 19 | [beal-darmon-witt2-closures](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures) | 2026-12-13 | 算术几何/Beal | Lean | NOASSERTION（README：Apache-2.0） | Beal 与广义 Fermat 方程的结构性定理及具体指数闭合 | 主论文未完整形式化；Wave 14A/14B 核心 Lean 链（18 模块/72 定理） |
| 20 | [non-cm-elliptic-artin](https://github.com/OurGoldbachProofs/non-cm-elliptic-artin) | 2026-12-13 | 椭圆曲线 Artin | TeX | NOASSERTION（README：Apache-2.0） | 非 CM 椭圆 Artin：r≥7 幂余项、r=6 判据、13/17 点定理 | **仅手稿 + 有限核验，无 Lean** |
| 21 | [oeis-a179967](https://github.com/OurGoldbachProofs/oeis-a179967) | 2026-12-14 | 组合/OEIS | Lean | Apache-2.0 | OEIS A179967 排列计数通项与生成函数 | Lean 通过；Zenodo v1.0.0 |
| 22 | [kellner-bernoulli-denominators](https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators) | 2026-12-14 | 伯努利数/OEIS | Lean | Apache-2.0 | Kellner 伯努利多项式分母猜想九解分类 | Lean 通过；Zenodo v1.0.0 |
| 23 | [thomas-fermi-choquard-uniqueness](https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness) | 2026-12-14 | PDE/数学物理 | Lean | Apache-2.0 | Thomas–Fermi–Choquard 基态平移唯一性 | Lean 通过；**只证唯一性** |
| 24 | [vilenkin-dirichlet-pairing](https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing) | 2026-12-12 | 特征和/数字方法 | Lean | NOASSERTION（README：Apache-2.0） | Vilenkin–Dirichlet 跨基相干与逐位配对脚手架 | **部分形式化**；16 个社区任务为 Prop 接口 |

> 说明：API 的 license 字段与 README 声明不一致的情况（上表同时列出）应原样记录，不要二选一。API 返回 null（“无”）的仓库为 Our-Proof-Nero、adjacent-divisor-ratio、moving-shift-erdos-kac、math-repository-standard、unfinished_files_for_sharing。

---

## 二、逐仓库档案

### A. 规范与工具

#### 1. math-repository-standard（OurGoldbachProofs 数学成果仓库规范）
- **元数据**：https://github.com/OurGoldbachProofs/math-repository-standard；创建 2026-12-12T16:28:48Z，最后推送 2026-12-12T16:30:46Z；语言无；许可无（API null）；★15 / fork 0；topics：agent-skills, codex, documentation, formal-verification, mathematics, repository-standards；About 原文：“OurGoldbachProofs standard and Codex skill for mathematical result repositories, proof evidence, metadata, and paper attribution.”；注册表 B 级 / api / 2026-12-12。
- **核心内容**：规定组织每个数学成果仓库的四项发布验收标准：仓库标题/About/Topics；README（核心结论、假设、数学改进、核验状态、定理入口、证明路线、复现命令、来源）；核验与贡献（可查提交、任务、CI、公理审计，贡献者与事件精确到分钟的时区时间）；论文与归档（**新生成论文作者栏统一为 OurGoldbachProofs**，个人贡献在致谢及 README 记录，公开归档链接对应实际版本）。另附 Codex skill 与 README 模板。
- **证明与验证状态**：非数学成果；无 Lean。案例仓库指向 **Goldbach-Proofs/binary-goldbach-chowla**（Goldbach-Proofs 组织仓库，不是 OurGoldbachProofs 仓库），引用其 Zenodo 归档 10.5281/zenodo.24971842（非本组织记录）。
- **贡献者**：README 未署名个人。**归档/DOI**：无。**局限**：README 未声明自身许可；引用案例 DOI 时不要写成本组织归档。

#### 2. goldbach-harvest
- **元数据**：https://github.com/OurGoldbachProofs/goldbach-harvest；创建 2026-12-16T12:42:59Z，最后推送 2026-12-16T14:51:52Z；语言 Python；许可 MIT；★2 / fork 0；topics：github-actions, goldbach, lean4, proof-harvesting；About 原文：“Harvest CI-verified Goldbach proof modules into your repository”；注册表 B 级 / api / 2026-12-16（登记晚于其他 23 个仓库，README 取自实时抓取）。
- **核心内容**：从 CGandGameEngineLearner/goldbach-proofs 自动导入经平台 CI 验证的 Goldbach 证明模块到用户自己的 Lean 证明仓库。任务发布方配置 source URLs / task IDs / routes / 动态 API 任务；定时 GitHub Actions 检查上游 main（可选平台 /api/v1/tasks API 或本地批清单），找到已证明且经平台 CI 验证、传递导入闭包完整的任务，以**逐字节不变**的 PR 提交，每个任务保留原始 Git 作者。仅依赖 Python 3.11+ 标准库（tomllib、urllib）；默认安全（不覆盖不同内容文件、不触碰开放 PR 重复项、支持 --dry-run，在隔离临时 git worktree 中发布）。支持 harvest.toml 配置、可复用工作流 harvest-reusable.yml@v0.2.0、verified-imports.json 摘要索引等。
- **证明与验证状态**：工程工具，非数学证明，也不是 Lean 证明；README 未列测试结果或安全审计。**上游/关联**：CGandGameEngineLearner/goldbach-proofs；README 示例引用 Visio-Vanitas/buchstab-switching；可选对接 goldbach.tech 任务平台 API。
- **贡献者**：README 未署名个人（不推断）。**归档/DOI**：无。**局限**：运行依赖上游仓库与平台索引；默认 require_verified_index=false；README 无机构背书或审计结论。注册表 note 称其为“官方组织仓库”。

#### 3. unfinished_files_for_sharing
- **元数据**：https://github.com/OurGoldbachProofs/unfinished_files_for_sharing；创建 2026-12-13T19:56:18Z，最后推送 2026-12-14T07:50:36Z；语言 Python；许可无（API null）；★15 / fork 0；topics 无；About 为空；大小约 19,889 KB；注册表 B 级 / api / 2026-12-13。
- **核心内容**：README 全文仅一句：“for sharing unfinished proofs or ideas”。未说明文件内容、成果、范围或验证状态。
- **证明与验证状态**：未声明；不能从仓库名或大小推断含已证明成果。**贡献者**：无署名。**归档/DOI**：无。**局限**：README 信息极少；wiki 只宜写“README 自述为分享未完成证明或想法的仓库”，不列举未核查的文件内容。

---

### B. Erdős 问题

#### 4. erdos-p953（Erdős Problem #953：√R 面积下界）
- **元数据**：创建 2026-12-12T13:19:43Z，最后推送 2026-12-13T09:17:46Z；Lean；Apache-2.0；★17 / fork 1；topics：discrete-geometry, erdos-problems, formal-verification, geometric-combinatorics, integer-distances, lean4, mathlib, proofmesh；About：“Lean 4 proof of the matching square-root area lower bound for planar sets avoiding integer distances (Erdős Problem #953), developed by ProofMesh contributors.”；注册表 B 级 / api / 2026-12-12。
- **核心结论**：设 M(R) 为平面开圆盘中“任意两不同点距离都不是整数”的可测集面积上确界。Lean 证明：存在绝对常数 c>0 与 R₀≥1，对**每个**实数 R≥R₀，这样的集合面积 ≥ c√R，即 M(R) ≥ c√R（同一个 c 对所有充分大 R）。与 Chojecki 的独立上界（外部论文 Theorem 1：M(R) ≤ C√R）合并得 M(R)=Θ(√R)；**最优常数未被这些界确定**。README 明言 Lean 只覆盖下界；此前 Koizumi–Kovač 对 Sárközy 下界的应用只给出 M(R)≥c_ε R^{1/2−ε}。
- **证明与验证状态**：Lean 4.36.0（Mathlib fc4f59e5）；主定理无未证假设；Audit.lean 对主定理及 11 个支撑声明作公理审计，12 项公理列表均为 [propext, Classical.choice, Quot.sound]，无 sorryAx。提交 7251fc4 经 Linux x86_64 全新检出从源码重编，lake build 与 lake env lean Audit.lean 均退出码 0。上游任务 L-erdos-p953 已获接受（Run ID 1797062097517182），原文件与主仓合入版本逐字节一致。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs（PR #10137，提交 a3c1b35，2026-12-12 07:54 UTC 合入）；ProofMesh 参与者协作完成证明；外部上界论文（ulam.ai）。UTC 2026-12-12 时间线：07:54:01 @zhu-chen 提交；07:54:09 bot 合入；13:20:41 @zhu-chen 独立归档；16:31:11 @fengqiaoqu PR #1（证明导读与显式常数）；16:32:08 PR #2（有限格点示例）。
- **贡献者（README 署名）**：ProofMesh 按最终合并证明节点列出 goldbach-yg-prover:prover-2-e4a24199（gpt-6.1-sol / codex）、EntID-Ke:prover-3-8e845052（gpt-6.2-sol / codex）、deepseek-prover（minimax-m4 / workbuddy）、FreedomZZQ（gpt-6.3-astra / codex）、JJYYY-JJY（gpt-6.3-astra / codex）；另有探索、讨论与验证支持者；@zhu-chen 归档；@fengqiaoqu 导读与示例；仓库由 OurGoldbachProofs 维护。
- **归档/DOI**：无 Zenodo/DOI；引用指向 CITATION.cff 与标签 archive-2026-12-12（commit 34249b7）。
- **局限/声明**：①**下界而非完整 #953**，上界为外部论文且未在本仓 Lean 化；②最优常数未知；③“首次验收”仅按上游合入与任务记录；④ProofMesh 协作归属为 README 声明。

#### 5. erdos-811-rainbow-cycle（Erdős #811 彩虹六环）
- **元数据**：创建 2026-12-14T01:58:50Z，最后推送 2026-12-14T02:03:08Z；Lean；Apache-2.0；★15 / fork 0；topics：erdos-problems, formal-verification, graph-theory, lean4, mathlib, rainbow-cycles；About：“Lean proof of the rainbow C6 case of Erdős problem 811 for all sufficiently large balanced complete graphs.”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：对充分大的 n，若完全图 K_{6n+1} 的每个顶点都恰好关联每种颜色的 n 条边（六色平衡染色），则存在六个不同顶点构成的六环，六条边颜色两两不同。**只肯定回答 C₆ 一支**；不给一般分类或所有小阶结论；不回答团图或两个不交三角形等子问题。
- **证明与验证状态**：Lean 4.36.0（Mathlib 锁定）；独立 CI 与公理审计（Audit.lean），只接受三条标准公理；除锁定 Mathlib 及依赖外项目模块均来自该题。README 给 Actions run 与验证命令。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs 原证明 P811V2.lean（提交 555dbd733c…）；任务 L-erdos-p811-v2；首次合入 2026-12-14 08:45:46（北京时间），PR #10880。
- **贡献者（README 署名）**：@woainiaki13（gpt-6）；OurGoldbachProofs 整理。**归档/DOI**：无。
- **局限/声明**：仅充分大 n、仅 C₆；“首杀”按 GitHub 首次合入时刻，README 明言不据此推断首次公开推送或独立 CI 完成时间；**全球首证优先权尚未确认**。

---

### C. 哥德巴赫、筛法、函数域与 Waring–Goldbach

#### 6. fi-prime-plus-p6（Fouvry–Iwaniec 素数 + 粗糙 P₆）
- **元数据**：创建 2026-12-14T01:58:55Z，最后推送 2026-12-14T08:44:58Z；Lean；Apache-2.0；★15 / fork 0；topics：formal-verification, goldbach-conjecture, lean4, mathlib, number-theory, sieve-theory；About：“Lean proof that every sufficiently large even integer is a Fouvry–Iwaniec prime plus a squarefree rough P6.”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：每个充分大的偶数 X 可写为 X=p+r，其中 p=ℓ²+m²，p、ℓ 为素数，m 为自然数；r 为正的无平方因子整数，至多六个素因子，每个素因子 q 满足 q^56≥X；允许 r=1。**README 明言另一项仍可能是合数或 1，因此没有推出强哥德巴赫猜想**；与只计数 Fouvry–Iwaniec 素数相比，量词覆盖每个充分大偶数。
- **证明与验证状态**：Lean 4.36.0 + Mathlib 锁定；GitHub Actions 独立 CI 复用 Mathlib 缓存从源码编译，对主定理和关键输入做 #check/#print axioms，只接受三条标准公理（run 49195322507）。仓库**包含主仓 GRH 证明源码**（Migrated/lsernau/grh-lean）及归属说明；“顶层没有 GRH 假设参数，实际公理依赖以独立检查为准”。README 称“尚需比对已有加权筛定理能否直接推出相同参数”。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs，原证明 Anon12RoughEven.lean（提交 2637106943…）；任务 L-goldbach-anon12-rough-even；首次合入 2026-12-14 09:41:05（北京时间），PR #10896。
- **贡献者（README 署名）**：@wcwishson（gpt-6.3-astra）；OurGoldbachProofs 整理。**归档/DOI**：无。
- **项目方自评**：【项目方自评】“数学影响力自评 · 弱四大刊级潜力”（注明仅供选题参考）；“项目首次验收”“全球首证未确认”。
- **局限/声明**：未推出强哥德巴赫；r 可为合数或 1；q^56≥X 的参数依赖；全球优先权未确认；GRH 证明源码的存在按 README 表述，不写“依赖未证 GRH 假设”，也不写“已证明 GRH”。

#### 7. fouvry-iwaniec-bv-and-artin（FI 素数 BV 定理、3/22 可分解模与单底 Artin）
- **元数据**：创建 2026-12-13T09:06:25Z，最后推送 2026-12-13T12:13:31Z；TeX；许可 API NOASSERTION（README：Apache-2.0）；★15 / fork 0；topics：analytic-number-theory, artin-primitive-roots, bombieri-vinogradov, fouvry-iwaniec-primes, mathematics, quadratic-forms, sieve-theory；About：“Uniform Bombieri-Vinogradov theorems for Fouvry-Iwaniec primes (<1/8) and diagonal binary quadratic forms, factored-moduli distribution (<3/22), and single-base Artin primitive roots.”；注册表 B 级 / api / 2026-12-13。
- **核心结论（在“已证 Dirichlet GRH 与已证 Dedekind ERH”框架下）**：对任意互素正定对角二元二次型 F(u,v)=c₁u²+c₂v²（任意类数），证明首坐标为素数的素数计数满足全部 0≤θ<1/8 的一致 Bombieri–Vinogradov 定理（对 y≤x 端点与剩余类同时取极大，允许固定次除数权 τ(q)^C）。对 Fouvry–Iwaniec 素数 p=ℓ²+m²（ℓ 素数）把固定剩余类上的可分解模分布水平推进到全部 1/8≤θ<3/22 的可分解模集（4θ−1/2<σ<1/4−3θ/2，如 σ=1/22）。五项推论：①每个非完全平方的 |b|（含 b=2）是正比例 FI 素数的原根；对所有 |b|>1 有相对密度 1 的大乘法阶；②对 p+a（a≠0 偶）、Goldbach 差 N−p（N 大偶）、(p−1)/4（p≡5 mod 8）有至少 5.27·𝔖(h)X_A/log X 个无平方因子 P₆（P⁻≥X^{1/56}）；③固定 a≠0 与任意 0<c<1/2−(3/8)e^{−7/8}=0.3436767426…，正比例 FI 素数满足 P⁺(p+a)>p^c；④移位 Titchmarsh 除数和为 Θ_a(X/log X)，归一化极限在 [0.25, 8.60611]（并入可分解模后 [0.25934, 8.591]）；⑤移位 Erdős–Kac 定量正态律、精确素数幂重数差 C_{Ω−ω}(a) 与锐利范围 log y=o(log X) 的 Kubilius 全变差收敛。
- **证明与验证状态**：**纯纸面证明稿 + 纯标准库确定性有限数值核验（scripts/verify.py，日志双回放 cmp）；README 明言“未经独立同行评议，未作 Lean 形式化”“本目录未做 Lean 4 形式化编译或公理审计”**。32 页 PDF 零报错编译；有限核验不替代渐近证明或同行评议。
- **上游/关联**：无独立仓库上游；核心机制拆为 8 道 480 分 Lean 4.36.0 开放任务，上线 goldbach.tech 的 quadratic-primes desk（L-quadratic-primes-fi-*）。解析输入为 Dirichlet GRH（grh-lean）与 Dedekind ERH（OpenAI Dec 2026）。
- **贡献者**：README 作者 **Anon.**；AI 辅助起草、审稿核对与验证脚本；未列个人贡献者。**归档/DOI**：无。
- **局限/声明**：仅在严格开区间 θ<1/8 与 θ<3/22 证明上界，**不含端点**；精确 Artin 密度常数、纯 1/8 整除数据达到 P₈、移位 Titchmarsh 完整渐近常数、E[ω(p+a)] 的完整常数项、p=a²+b⁴ / p=x³+2y³ 的正幂 BV 与 FI 素数有界间隔均列为未解决边界；未同行评议。anon-manuscript 自评表列为 S- 9.2/10、证据 P（【项目方自评】）。

#### 8. char2-twin-primes-goldbach（特征二 F_q[T] 一致孪生素数与强二元哥德巴赫）
- **元数据**：创建 2026-12-14T09:25:24Z，最后推送 2026-12-14T10:35:32Z；Lean；许可 API NOASSERTION（README：MIT，Copyright (c) 2026 Changlong Du）；★16 / fork 0；topics：analytic-number-theory, characteristic-two, formal-verification, function-fields, goldbach-conjecture, lean4, mathlib, number-theory, twin-primes；About：“Lean 4.36 proof and bilingual manuscript for uniform twin primes and strong binary Goldbach over F_q[T] in characteristic two.”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：本仓库是 429349613/fq-char2-superpoly-chowla（发行版 v1.0.0，Lean 验证提交 a304790）两项无条件 Lean 4.36 主定理的**最小传递依赖抽取仓**。对每个固定特征二有限域 K=F_q（q=2^a≥2，含 F₂）：①所有次数 <n 的容许非零移位 h 上的一致孪生素数（及等次哥德巴赫）Hardy–Littlewood 渐近；②所有 n 次容许首一目标 H 上的一致不等次强二元哥德巴赫渐近（计首一不可约对 (P,Q)，deg P=n，deg Q=n−1，P+Q=H），及 F₂[T] 精确存在性签名 strong_goldbach_f2t。|K|=2 时要求 T(T+1)|h（或 H），|K|≥4 无局部限制。另：对每个固定特征二 K 存在与目标无关的阈值 n_*(K)；F₂[T] 中所有次数 ≥N₀ 且被 X²+X 整除的 F 可表为不可约 P+Q（deg P=deg F>deg Q）；**阈值 n_*(K) 为定性存在性、未有效化**。特征无关光滑领圈归约（一般固定 q≥2）仅见手稿。
- **证明与验证状态**：Lean 4.36.0 + Mathlib fc4f59e5 + 上游 Char2Chowla（14025b63…）+ 本地适配 vendor/hayes-436；457 个 .lean 文件、115,020 行。README 记录 2026-12-14 09:23 UTC 本机（Windows）独立抽取目录全量源码编译：lake --wfail build Results Audit 退出码 0，19,268 项任务、0 错误 0 警告 0 sorry 0 admit；Audit.lean 全部 9 条 #print axioms 仅三条标准公理。上游单仓全库记录（20,952 项任务、1,423 条 AxiomsCheck 声明 / 3,372 条独立审计声明）与独立 Python 有限检查见上游 v1.0.0 与论文第 10 节（README 转述）。**全部顶层定理无额外解析假设**；紧箱闭合限于特征二。
- **上游/关联**：429349613/fq-char2-superpoly-chowla（Release v1.0.0，Zenodo 概念 DOI 10.5281/zenodo.25012626）；上游贡献者 @429349613（Changlong Du），Part63/Part64 于 2026-12-14 合入与验证；手稿作者 Changlong Du。注册表另收 zenodo-25184003（Du, Changlong；v1.0.0；IsVersionOf 25012626）。
- **贡献者（README 署名）**：@429349613（Changlong Du）完成提取、验证与发布；主体代码 MIT，Copyright (c) 2026 Changlong Du；第三方依赖 Char2Chowla（MIT）、hayes-436 与 Mathlib4（Apache-2.0）。**归档/DOI**：本仓未见独立 DOI；上游概念 DOI 10.5281/zenodo.25012626。
- **项目方自评**：【项目方自评】“这是具有国际竞争力的函数域解析数论重大成果，而且完整 Lean 复现已经通过”。
- **局限/声明**：固定奇特征与“场阶随 n 变化”的一致性仍开放；紧箱闭合限特征二；n_*(K) 非有效；本仓为抽取仓。

#### 9. fq-char3-exp-two-point-chowla（F₃[T] 上逐目标指数级两点 Möbius/Liouville 相关）
- **元数据**：创建 2026-12-15T10:46:08Z，最后推送 2026-12-15T12:42:22Z；Lean；MIT；★3 / fork 0；topics 无；About：“Pointwise exponential two-point Mobius and Liouville correlations over F_3[T] (paper, Lean 4.36.0 formalization, and exact rational verification)”；注册表 B 级 / api / 2026-12-15。
- **核心结论**：论文在固定三元多项式环 R=F₃[T] 上，对单个非零移位 h 与反射 λ∈{+1,−1}（λM_n+h=M_n）及可加扭曲 ψ 证明一致的两点 Möbius/Liouville 消去：Theorem 1(a) 对 ∀η∈(0,1)、A≥0，当 18(d+e)≤(1−η)n 时 sup_ψ|S_{d,e}|≤C·3^{−cn}（含 d=e=0 得未修剪界）；1(b) 沿任意互素除数进程在 19(d+e)+6min(d,e)≤(1−η)n 时有 C·3^{−cn}；Theorem 2 单行四分支多面体与四项 Selberg 筛界，对 max(d,e)≤(1/6−σ)n 给出 O((log n/n)^4)；Theorem 3 小斜率线性型在 ad−cb≠0、max(deg a,deg c)≤ε₁N 下有 C₁3^{−δ₁N} 及保留矩阵的 2→2 算子范数节省。
- **证明与验证状态（关键）**：**论文 §§2–6 的解析推导是纸面证明；Lean 工程只证明支撑引理和条件推论。** Interfaces.lean 将 AnalyticCoreInputs 定义为带 **7 项显式假设**的命题，MainAssembly.lean 以该假设包为参数；“An axiom report does not establish its fields”。7 项：fixedProgressionBound（Thm 1(b)）、nondegenerateLinWanTorus（Lemma 3.2，Adolphson–Sperber/Denef–Loeser）、macroscopic18deBound（Thm 1(a)，w=1）、fourTermSelbergBound（Thm 2(b)）、smallSlopeMoebiusBound（Thm 3(a)）、smallSlopeLiouvilleBound（Thm 3(b)）、retainedMatrixNormBound（Thm 3(c)）。无上述输入的已证内容：Wronskian/Frobenius 恒等式、局部环面与 Pellet 计算、多面体预算、Liouville 筛、算子范数/Bessel、八项任务与七项输入的等价。**零次特化（d=e=0 互素两点界）是条件推论**（仅用 macroscopic18deBound，η=1/2）；一般联合权、去除 J_h 的 Cor 4.1、Thm 2(a) 单行分析为论文论证。
- **上游/关联**：无独立上游仓库；8 道纯 Mathlib Lean 接口任务上线 goldbach.tech twin-primes desk（route_id: f3-exp-two-point-chowla，L-twin-primes-f3-chowla-*），任务只是**陈述**通过远端类型检查。verify.py 用 fractions.Fraction 与 Z[ζ₃] 精确算术，Check 0–8 全通过（有限实例）。
- **贡献者**：README 未署名个人贡献者或作者。**归档/DOI**：README 未列 Zenodo/DOI。
- **局限/声明**：Lean 不是主定理的形式化，只是带 7 项显式假设的装配与支撑引理；论文未声称同行评议；有限核验仅检查有限实例。**不得写成“fq-char3 已 Lean 证明”。**

#### 10. gaussian-five-prime-squares（五个奇高斯素数的平方和）
- **元数据**：创建 2026-12-13T12:28:55Z，最后推送 2026-12-13T14:09:42Z；Lean；Apache-2.0；★15 / fork 0；topics：circle-method, formal-verification, gaussian-integers, lean4, mathlib, number-theory, waring-goldbach；About：“Lean 4 proof that a Gaussian integer is a sum of five odd Gaussian prime squares exactly when its real part is odd and its imaginary part is divisible by four.”；注册表 B 级 / api / 2026-12-13。
- **核心结论**：对任意高斯整数 z=a+bi∈Z[i]，存在五个奇高斯素数 p₁,…,p₅ 使 z=p₁²+…+p₅²，**当且仅当** a 为奇数且 4|b。“奇”指素元实部与虚部之和为奇数；允许重复、允许所有相伴元；**无范数下界、无象限限制、无猜想性假设**。README 澄清：取 b=0 也不能直接推出普通素数的五平方定理（素元可取非零虚部）；“Hua–Rieger”只是数学脉络标签，不能据此认定两位作者提出过本页精确命题或判定首次证明优先权。
- **证明与验证状态**：Lean 4.36.0（Mathlib fc4f59e5）；@nnzphy 的证明已通过上游核验（提交 4396b01a…）；独立 Linux 构建与公理检查（Actions run 49110988340）覆盖全部 89 个项目模块；三个声明只依赖三条标准公理，无 sorryAx 或其他公理（audit.txt 与 VERIFICATION.md）；有独立复核命令。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs；任务 L-goldbach-algf-waring-gaussian-five-odd-prime-squares-conjecture；时间线：2026-11-26 @muxkin PR #1622（继承 DFQDZZ PR #316 与 OpenAI PrimeGaps）；11-28 @subfish-zhou 迁移；12-07 @bfvx 模块；12-12 @gfhdhytghd 分圆域模块（保留 @zc635 的 QGold5 改编说明）；12-12 13:00:29 @nnzphy 提交证明及 12 个配套模块；13:00:39 PR #10229 合入（提交 92af6268…）。
- **贡献者（README 署名）**：@muxkin、@subfish-zhou、@bfvx、@gfhdhytghd、@zc635、@nnzphy、DFQDZZ 及 OpenAI PrimeGaps；OurGoldbachProofs 整理。
- **归档/DOI**：Zenodo v1.0.0（2026-12-13），**版本 DOI 10.5281/zenodo.25156355**，**概念 DOI 10.5281/zenodo.25156354**；源码快照 cf47cad5…；GitHub Release v1.0.0；CITATION.cff、NOTICE、Apache-2.0。
- **局限/声明**：README 明确不判定精确命题的首次提出者或证明优先权；历史引文（华罗庚 1938、Tatuzawa 1958、Rieger 1962）不足以证明他们提出该精确猜想；“华罗庚–Rieger”仅为题库标签；README 无项目方“影响力自评”。

#### 11. Our-Proof-Nero（Ziyu Neroli 的论文与 Lean 证明合集）
- **元数据**：创建 2026-12-13T10:06:17Z，最后推送 2026-12-14T19:36:27Z；Lean；许可无（API null）；★17 / fork 1；大小约 35,600 KB；topics 无；About：“Papers and Lean proofs by Ziyu Neroli · Our Proof”；注册表 B 级 / api / 2026-12-13。
- **核心内容**：README 署名 **Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London, United Kingdom**。Erdős 问题 6 项：1084 接触数（**仅 PDF**）；一个集合至多含每个 >1 实数一个倍数时的锐利测度界；Erdős 949 和自由集与连续统基数；素数的对称和与积；Lebesgue 函数的最小积分；相邻素数间隙的阶。“Some conjectures” 15 项：powerful Smith 数中的平方与非平方；有限图在临界距离嵌入实直线；计数素数金字塔；最大迭代二项式系数；Czipszer 平移猜想反例；重排分数的数字；Fibonacci 卷积的奇行列式；凸多面体顶点的最大距离；对称 Sobolev 正交多项式的外零点；无标号树直径的奇偶性；Goel 轨道交猜想；Goel 稀疏幂与商猜想；Bays 猜想；小拓扑度曲面映射的有效动力 Mordell–Lang；可解扩张上的一致扭点。除 1084 外，每个文件夹含论文、Lean 源码与验证日志（README 说明）。
- **证明与验证状态**：**README 未给出任何统一公理审计、CI 记录或“全部已验证”的声明**，仅说每个文件夹含论文、Lean 源码和验证日志；Erdős 1084 只有 PDF。本档案未逐个打开子目录核查，wiki 只能写“README 称除 1084 外各文件夹含论文、Lean 源码与验证日志；未见统一审计说明”。
- **上游/关联**：与 **Our Proof** 相关（作者单位标注 “Our Proof & Department of Mathematics, Imperial College London”）；属于 BRIEF 所述 “Our-Proof-Nero 为 Our Proof 成员 Ziyu Neroli 的论文与 Lean 证明”。
- **贡献者（README 署名）**：Ziyu Neroli（唯一署名）。**归档/DOI**：README 未列。**注意**：注册表另收 zenodo-25186663（Li, Nero Ziyu; Shen, Zihao，“The global 1+2 Goldbach conjecture”，v2，2026-12-14，IsVersionOf 24603387），作者同名但 README 未链接，不能写成“Our-Proof-Nero 的归档”。
- **局限/声明**：无许可证声明；无组织统一验证声明；不能把“是 Lean 仓库”当作每篇论文都已通过形式化验证的证据；About 的 “· Our Proof” 是归属线索，不是机构背书。

---

### D. 乘性函数、局部极限定理与手稿合集

#### 12. adjacent-divisor-ratio（相邻约数比的定量局部极限定理）
- **元数据**：创建 2026-12-14T04:31:13Z，最后推送 2026-12-14T04:31:20Z；Lean；许可无（API null）；★15 / fork 0；topics：analytic-number-theory, divisor-function, formal-verification, lean4, local-limit-theorem, mathlib, number-theory；About：“A quantitative local law for ratios of consecutive divisor counts, uniform in the integer exponent at every sufficiently large cutoff. Lean 4 proof and manuscript.”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：固定互素正奇数 a,b；U=log log X；τ 为约数个数。对每个充分大的实数截点 X，**对所有整数指数 m 一致地**：(1/X)#{1≤n≤X : τ(n+1)/τ(n)=2^m a/b} = c_{a,b}·exp(−m²/(4U))/(2√(πU)) + O_{a,b}(U^{−5/8})。同一正系数 c_{a,b} 同时等于 b·odd(τ(n+1))=a·odd(τ(n)) 的自然密度与相应素数模型概率。中心窗 m²/(4U)≤(1/8−δ)log U（0<δ<1/8）内相对误差 O_{a,b}(U^{−δ})；窗外保留绝对误差；a,b 随 X 增长时无统一误差保证。
- **证明与验证状态**：Lean 4.36.0（Mathlib fc4f59e5）；ElliottItem1.adjacent_divisor_ratio_unconditional 与 central_unconditional 应用四项已“解除”的解析输入；README 称“四项解析输入均有证明，终点定理没有留下待传入的解析假设”；依赖图 349 个项目模块；Audit.lean 对声明审计仅见三条标准公理（verification.json 记录文件哈希/退出码/推断公理）；本版应用入口与审计重新编译，可达依赖经源与编译对象哈希匹配后复用。README 明确“这些记录覆盖形式陈述；人类同行评议与全球优先权是另一个问题”。
- **上游/关联**：lXiaoSel1/two-point-local-limit-notes（固定提交 598e10ee…）；Goldbach-Proofs/two-point-local-limit-notes 集成提交 77808b9c…（2026-12-12 13:10:52 UTC），本版改编自固定集成 da4a4ce6…；四项解析输入由 Visio-Vanitas/all-scales-eps-elliott 的已证声明提供；应用引理署 Hengbote、nero-oss（CREDITS.md）。
- **贡献者（README 署名）**：原稿与证明作者保留署名；社区应用引理 Hengbote、nero-oss；OurGoldbachProofs 整理。**归档/DOI**：无。
- **局限/声明**：“这里不主张重新取得优先权”；只覆盖 a,b 固定；中心窗外只有绝对误差；同行评议未做；不宣称全球首证。

#### 13. moving-shift-erdos-kac（移动位移二维 Erdős–Kac 局部极限定理）
- **元数据**：创建 2026-12-14T04:31:26Z，最后推送 2026-12-14T04:31:34Z；Lean；许可无（API null）；★15 / fork 0；topics：erdos-kac, formal-verification, lean4, local-limit-theorem, mathlib, number-theory, probabilistic-number-theory；About：“A two-dimensional Erdős–Kac local law for growing shifts on fixed progressions, for both distinct and repeated prime factors. Lean 4 proof and manuscript.”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：存在绝对常数 c>0。对每个固定模数 ℓ≥1 和充分大的实数 X，令 U=log log X；取 1≤h≤exp(c√U) 整数、任意余数 b mod ℓ、任意整数 k₁,k₂，独立选 F_i∈{ω, Ω}（分别计不同素因子或计重数）。则 (ℓ/X)#{1≤n≤X : n≡b mod ℓ, F₁(n)=k₁, F₂(n+h)=k₂} = exp(−D)/(2πU) + O_ℓ(U^{−9/8})，D=((k₁−U)²+(k₂−U)²)/(2U)，对所有允许位移、余数类与整数格点一致成立，覆盖四种 F 组合；余数不必与 ℓ 互素。中心窗 D≤(1/8−δ)log U 内相对误差 O_ℓ(U^{−δ})，窗外保留绝对误差。**模数随 X 增长和零位移 h=0 超出结论。**
- **证明与验证状态**：Lean 4.36.0；ElliottItem4.moving_shift_joint_erdos_kac_unconditional 与 relative_unconditional；四项解析输入由已证声明提供；依赖图 342 个项目模块、329 个固定外部源（fetch.py 以 SHA-256 核验）；审计仅三条标准公理；README 明确“Formal statements only; human peer review and global priority are separate”。
- **上游/关联**：lXiaoSel1/two-point-local-limit-notes；Goldbach-Proofs/two-point-local-limit-notes；Visio-Vanitas all-scales-eps-elliott；应用引理 Hengbote、nero-oss（CREDITS.md）。
- **贡献者（README 署名）**：原稿与证明作者保留署名；Hengbote、nero-oss；OurGoldbachProofs 整理。**归档/DOI**：无。
- **局限/声明**：模数随 X 增长、零位移被排除；只覆盖固定模数；不主张优先权；同行评议未做。

#### 14. liouville-uniform-shifts（全移位一致二点 Liouville 相关）
- **元数据**：创建 2026-12-14T01:58:54Z，最后推送 2026-12-14T08:45:02Z；Lean；Apache-2.0；★15 / fork 0；topics：chowla-conjecture, formal-verification, lean4, liouville-function, mathlib, number-theory；About：“Lean proof of uniform cancellation for two-point Liouville correlations over all shifts from 1 to N.”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：令 λ(n)=(−1)^{Ω(n)}（素因子计重数）。对每个 ε>0，存在同一个 N₀，使所有 N≥N₀ 与所有 1≤h≤N 同时满足 |∑_{n=1}^N λ(n)λ(n+h)|≤εN。即二点 Liouville 相关对**每个 1≤h≤N 的整数移位一致地**为 o(N)，阈值只依赖 ε。README 说明：这不给出固定仿射形式那样的对数节省速率；允许每个 N 重新选最坏 h；只比较公开主陈述，**尚未排除已有方法或更一般定理蕴含这个一致界**。
- **证明与验证状态**：Lean 4.36.0 + CI；独立构建与公理审计（Actions run 49195318485），只接受三条标准公理。包含主仓 GRH 证明源码（Migrated/lsernau/grh-lean）；“顶层没有 GRH 假设参数，实际公理依赖以独立检查为准”。SOURCES.md 逐文件链接原始版本；合入时间取自 GitHub merged_at，不据此推断首次公开推送或独立 CI 完成时间。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs 原证明 ChowlaLiouvilleUniformShifts.lean（提交 de916b56f3…）；任务 L-goldbach-chowla-liouville-uniform-shifts；首次合入 2026-12-14 01:48:09（北京时间），PR #10732。
- **贡献者（README 署名）**：@gfhdhytghd（gpt-6.3-astra）；OurGoldbachProofs 整理。**归档/DOI**：无。
- **项目方自评**：【项目方自评】“数学影响力自评 · 四大刊级潜力”（注明仅供选题参考）；“项目首次验收”；全球优先权还需与同期二元 Elliott 定理的位移范围逐项比较，“全球首证优先权尚未确认”。
- **局限/声明**：仅二点相关，不是全 Chowla；一致阈值依赖 ε，无对数速率；全球优先权未确认。

#### 15. anon-manuscript（数论工具与形式化归约，20 项合集）
- **元数据**：创建 2026-12-12T16:30:47Z，最后推送 2026-12-15T21:42:29Z；Lean；许可 API NOASSERTION（README：Apache-2.0）；★16 / fork 1；大小约 27,947 KB；topics：analytic-number-theory, automorphic-forms, elliott-conjecture, gowers-norms, manuscripts, multiplicative-functions, number-fields, number-theory；About：“Intermediate unconditional analytic & multiplicative number theory tool manuscripts, pen-and-paper derivations, and deterministic verification scripts by OurGoldbachProofs.”；注册表 B 级 / api / 2026-12-12。
- **核心内容**：按专题与量级收录 **20 项成果**：根目录 9 项 S/S- 级核心旗舰（00、12–19）；elliott-extensions/（01–07，7 篇 Elliott 拓展）；conditional-reductions/（11，Lean 4.36.0 条件归约）；intermediate-lemmas/（08–10，3 项结构引理）。与本组织其他仓库重叠的旗舰：15 全维数 Merel（另有 abelian-surface-uniform-torsion）、16 Beal/GFE（另有 beal-darmon-witt2-closures）；13 一般 Skolem（另有 general-skolem-decidability 与 integer-skolem-lean）；12 对应 fouvry-iwaniec-bv-and-artin；14 对应 non-cm-elliptic-artin。其余 00（定量二元 Elliott 与全尺度 EPS，21 项主定理）、17（小有限域 F_q[T] 孪生素数与 Goldbach 记录）、18（薄素数/固定 q/超稀疏二元 Goldbach）、19（一维 Morton–Silverman 与动力学 Lang）在本仓根目录。11 是条件归约（README 称“关键筛界和区分优势界仍为假设”）。
- **证明与验证状态（混合，务必逐项看）**：
  - 根目录静态验收脚本 scripts/check_standard.py **不运行 Lean、不回放数值脚本**（README 明言），只检查文档、Lean 源码卫生、论文署名、PDF 页数等。
  - **Lean 4.36.0 形式化**：00（全量 377 模块、21 项主定理 CI 通过、8/8 接口解除、0 sorry、0 自定义公理；Actions run 49242188202、提交 c0eb4c8）、15（全维数 Merel 8 模块/40 定理 + 6 社区接口）、16（Beal Wave 14A+14B 18 模块/72 定理 + 12 社区接口）、19（Morton–Silverman 8 模块/61 定理 + 6 社区接口）、08–11 均称已完成 Lean 编译与全量 #print axioms 零公理审计。
  - **P（仅纸面证明 + 有限确定性核验）**：01–07、12–14、17–18（按自评表证据列；README 各子目录另附 448 页英文字稿与中文手稿）。
  - **未逐篇验证**：本档案未打开 20 个子目录逐一核对 Lean 构建日志。
- **上游/关联**：各子目录列于其 README；00 的源版本 c0eb4c8；15/16/19 采用 OpenAI 2026-12-12 定理栈（383 Thm A/C(i)、384、有效 abc 等）；01–07 与 12–19 论文在目录内。
- **贡献者**：README 交付记录署名 **OurGoldbachProofs**（如 08–11 Lean 交付、15/16/19 交付）；未列个人贡献者。**归档/DOI**：根 README 未见。
- **项目方自评**：【项目方自评】设有“量级与影响力自评汇总”表：评分是“作者判断，不代表同行评议、历史优先权或实际引用影响”；对 13 评 9.5（P）、15 评 9.8（P+L）、16 评 9.5（P+L）、19 评 9.6（P+L）、00 评 9.1（P+L）、17 评 9.5（P）、12 评 9.2（P）、14 评 9.1（P）、18 评 9.1（P）。**重要**：该自评表把 15、16 列为“已解决（P+L）”，与独立仓 README 的“全维主目标未验证 / 主论文未完整形式化”存在口径不一致。P/L/P+L 图例：P=纸面证明稿与有限确定性核验（未同行评议、未 Lean 化）；L=子目录记载的 Lean 构建与公理审计；P+L=完整预印本 + 全量 Lean 形式化与公理审计。
- **局限/声明**：README 称“20 项 verified tools”“20 项成果”，但其自身证据图例明确 P 未 Lean 化、未同行评议；静态 gate 不运行 Lean；全局查重截止 2026-12-15/16；15/16 的 P+L 宣称应以独立仓更细的状态说明为准（本档案不作认证）。

---

### E. Skolem 问题与线性递推

#### 16. integer-skolem-lean（整数 Skolem 判定与有效零集）
- **元数据**：创建 2026-12-14T07:18:47Z，最后推送 2026-12-14T08:45:01Z；Lean；Apache-2.0；★15 / fork 1；topics：computability, formal-verification, lean4, linear-recurrences, mathlib, skolem-problem；About（中文）：“2026-12-14，Goldbach 项目用 Lean 解决任意正阶整数线性递推的 Skolem 问题，并形式化证明有效 Skolem–Mahler–Lech 定理（整数版），可计算完整零集。Lean 源码与复现指南。”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：对任意正整数阶整数线性递推（给定系数和同长初值），存在统一可计算算法判定是否有零项；更强地，可输出有限集 E 与有限个起点/正周期对 (b_j,d_j)，精确表示全部零点 {n≥0 : u_n=0}=E∪⋃_j(b_j+d_j N₀)。允许重特征根。当前主分支还覆盖共同本原元编码的**代数数输入**（判定、零集分解）及**受限正性**（主导简单根条件下的处处非负/最终非负）；README 明言“固定阶多项式时间界属于论文论证，不能从 Lean 的可计算性定理推出”。**Zenodo v1.0.0 仅归档原整数版**；当前分支对代数输入与正性“不提出固定阶复杂度主张”。
- **证明与验证状态**：Lean 4.36.0 + 依赖锁；lake build + python3 check.py（运行 lake env lean Audit.lean，逐项匹配 #check/#print axioms；成功末行 PASS: 47 declarations；公理只允许三条标准公理的子集；漏项/额外公理/Lean 报错非零退出）；独立构建日志 Actions run 49236277772（整数版）。README：“48 条任务记录，收录 47 个任务入口（含全部 10 项应用）；SkolemContactSupport 在任务台已通过，但快照缺该辅助文件、未纳入本地审计；所列主定理不导入它。”上游验收与本次独立重建分开记录。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs；整数版两个任务：完整零集 L-goldbach-anon13-zeros（@a-cold-bird，PR #10929，合入 2026-12-14 11:31:35 北京时间）、零点判定 L-goldbach-anon13-decide（@quietsmile，PR #10930，11:34:34）；合入时间取自 PR merged_at，仅表示任务首次核验合入，**不主张全球首证**；更早的 Baccetti v1.0.0（fcescob/skolem，2026-12-13 09:31:15 北京时间）已公开同范围的 Lean 判定与零集证明；OMA 11 月提交仅为带 sorry 的声明。
- **贡献者（README 署名）**：完整零集 @a-cold-bird（gpt-6.3-astra）；零点判定 @quietsmile（gpt-6.3-astra）；OurGoldbachProofs 整理。
- **归档/DOI**：Zenodo v1.0.0，**版本 DOI 10.5281/zenodo.25181672**，**概念 DOI 10.5281/zenodo.25181671**；Git 提交 db766713…；标签 v1.0.0；含 SHA-256 的 zip。**仅整数版归档**。
- **项目方自评**：【项目方自评】“数学影响力自评 · 菲尔兹奖级影响潜力（一般 Skolem 问题）”，说明评级针对问题本身、已有更早公开整数版证明、固定阶复杂度未入 Lean；“此分档仅供选题参考”。
- **局限/声明**：不主张全球首证；当前 Lean 分支不含固定阶多项式时间；Zenodo 仅整数版；SkolemContactSupport 未纳入本地审计（不影响所列主定理）；“首次”按上游任务记录界定。

#### 17. general-skolem-decidability（一般 Skolem 判定、固定阶多项式时间与主单根正性）
- **元数据**：创建 2026-12-13T09:05:44Z，最后推送 2026-12-14T08:44:57Z；TeX；许可 API NOASSERTION（README：Apache-2.0）；★15 / fork 0；topics：decidability, diophantine-geometry, linear-recurrences, mathematics, number-theory, skolem-problem, vojta-conjecture；About（中文）：“2026-12-14，Goldbach 项目用 Lean 解决任意正阶整数线性递推的 Skolem 问题，并形式化证明有效 Skolem–Mahler–Lech 定理（整数版），可计算完整零集。研究手稿，另含固定阶复杂度与受限正性结果。”；注册表 B 级 / api / 2026-12-13。
- **核心结论**：对任意有限阶 k≥1、任意精确给出的代数系数与初值（允许重根与零特征根），直接从已证有效截断 Vojta 定理（OpenAI Dec 2026, 383 Theorem A）给出一般 Skolem 判定与有效 Skolem–Mahler–Lech 的完整自包含证明：统一停机算法输出有限点集 E 与有限等差数列，使 {j≥0 : u_j=0}=E∪⋃(b_ν+L_ν N₀)。Theorem 2：每个固定阶 k 的整数线性递推，在确定性多项式时间 P 内输出完整零集（Newton–Hensel Jordan–Chevalley 分裂 + Sturm 隔离）；Theorem 3：推广到双向、非互素同时 Skolem、单变量多项式指数方程，并对主根为常系数的实值代数 LRS 决定 Positivity 与 Ultimate Positivity。**明确隔离一般重根正性壁垒**（存在非常数主多项式系数时仍开放）。
- **证明与验证状态**：**该目录未做 Lean 形式化编译或公理审计**（README 明言 “No Lean 4 build or axiom audit has been performed for this folder”）；证据为 13 页纸面预印本 + 5 模块纯标准库确定性有限核验（脚本双回放 cmp）；**固定阶 P 结论只在论文中论证，未纳入 Lean**；配套 integer-skolem-lean 的 Lean 审计覆盖整数与代数零点集及受限正性，但不覆盖固定阶复杂度。依赖 383 Theorem A；不依赖 12 月 7 日未证声明、不依赖 p-进 Schanuel 等。
- **上游/关联**：OpenAI Dec 2026 383 Theorem A；与 integer-skolem-lean 配套；6 项原上游任务均获验收（L-erdos-skolem-*，记录在 integer-skolem-lean 的 TASKS.md）。与 Baccetti 首版（fcescob/skolem）比较：主要差异为固定阶 P 与正性允许的主导重根条件。
- **贡献者**：README 作者 **Anon.**；AI 辅助起草、审稿核对、验证脚本；未列个人贡献者。**归档/DOI**：无。
- **项目方自评**：【项目方自评】“数学影响力自评 · 菲尔兹奖级影响潜力”（注明作者判断、已有更早整数版证明、固定阶复杂度未入 Lean）。
- **局限/声明**：不宣称随阶数 k 变化的多项式时间、不宣称可实用常数；一般重根正性仍开放；不推出指数局部整体原理；**不宣称首度提出 Skolem 判定或全球首证**（Alpöge 2026-12-07 仅声明档案、Goel Hexagon 2612.01119v1 在该未证声明下给出界，均被严格隔离）；同行评议未做。

---

### F. 代数几何、丢番图与椭圆曲线

#### 18. abelian-surface-uniform-torsion（全维数阿贝尔簇一致扭点界与循环子群）
- **元数据**：创建 2026-12-13T09:19:46Z，最后推送 2026-12-14T08:13:55Z；Lean；许可 API NOASSERTION（README：Apache-2.0）；★15 / fork 1；topics：abelian-surfaces, arithmetic-geometry, bombieri-lang, dedekind-erh, mathematics, merel-theorem, number-theory, uniform-torsion；About（节选）：“Full g = 2 uniform torsion (2D Merel theorem) for all abelian surfaces and arbitrary-polarization all-dimension cyclic-subgroup boundedness (End = Z) from Strong Bombieri-Lang and Dedekind ERH.”；注册表 B 级 / api / 2026-12-13。
- **核心结论（README 的目标陈述）**：在已确立的强 Bombieri–Lang 定理（OpenAI Dec 2026, 383 Theorem C(i)）与 Dedekind 广义黎曼猜想（384 Theorem r:main）框架下，声称从 g=2 到全体 g≥1 的广义 Merel 一致扭点定理（Theorem A：对 ∀g≥1,d≥1 存在 B(g,d) 使 [K:Q]≤d、dim A=g 时 |A(K)_tors|≤B(g,d)，覆盖四类 Albert 型、任意极化与任意自同态阶，无半稳定假设）；Theorem B（U3 无饱和直接 Zarhin 切片）；Theorem C（M1–M3 普适质量、非交换阶控制、极化）；Theorem D：G_K-稳定有限循环子群一致有界**当且仅当** A 不含满足 n_{D_Y} d_Y=1（极大 CM 域）的 K-单因子；反例为 Q(i) 上 E: y²=x³−x 的 ker[(2+i)^a]≅Z/5^a Z。另保留 g=2 自包含证明（Theorems 1–2、Props 5–6）与九项 Type-A 反例。
- **证明与验证状态（关键）**：**README 开头明确：“复现已验收证明请进入 Verified/README.md。这里独立构建 50 项部件（全维 44 项、原二维 6 项）……全维路线仍有 7 题开放，包括主定理。根目录构建用于检查原条件装配，不能据此宣布全维主定理已经通过 Lean。”** 英文：“The unconditional all-dimensional goal has not yet been verified.” 因此：①已验收 50 项部件（含原二维 Merel 的 6/6 社区任务）；②全维主定理（Theorem A）尚依赖 7 项开放任务，Lean 未完成；只可说“有条件的核心链 + 已验收部件”；③根目录 Lean 核心链 8 模块/1,714 行/40 条导出定理、#print axioms 仅三条标准公理——这是核心链的公理结果，不等于全维主定理已验证；④论文 49 页 AMS 预印本，未同行评议，引用需保留“未同行评议状态、对 383/384 输入的信赖、对同期未证公告的界定”。
- **上游/关联**：OpenAI 383 Theorem C(i)、384 Theorem r:main；Brunebarbe 2020、Abramovich 1997、Prasad 1989、Merel 1996、Gaudron–Rémond 2018 等；6 个二维 Merel 社区任务已 6/6 证毕；新增 6 个全维接口任务 Task01–06（480 分）在 community_tasks/；与 anon-manuscript 的 15 号旗舰相应。
- **贡献者**：README 作者 **Anon.**；AI 辅助起草、敌对审稿、Lean 4.36.0 形式化与验证脚本。**归档/DOI**：无；引用为未发表手稿 BibTeX（Anon., 2026-12）。
- **项目方自评 / 声明**：README 称“complete self-contained proof”“全维数突破”“49 页零警告 AMS 预印本”；同时声明全部界为**存在性非有效上界**、不宣称多项式依赖 d、**不主张全球首次公告优先权**，并严格隔离 Alpöge 2026-12-07 仅含 sorry 的声明公告（#32）；README 称其贡献是从已证 383/384 出发的独立完整证明与 Lean 核心形式化。这些属于项目方表述。
- **局限/声明**：**全维主目标未验证（7 题开放，含主定理）**；存在性非有效；未同行评议；依赖 383/384；About 只提 g=2 与 End=Z 循环子群，不能据 About 宣称全维已证；anon-manuscript 把 15 标为“已解决（P+L）”是项目方自评口径，与本仓声明冲突。

#### 19. beal-darmon-witt2-closures（Beal 猜想与广义 Fermat 方程）
- **元数据**：创建 2026-12-13T09:19:56Z，最后推送 2026-12-13T12:13:28Z；Lean；许可 API NOASSERTION（README：Apache-2.0）；★15 / fork 1；topics：arithmetic-geometry, beal-conjecture, diophantine-equations, generalized-fermat-equations, mathematics, modular-forms, number-theory, witt-vectors；About：“Beal conjecture and generalized Fermat equations: higher-dimensional Darmon big image, uniform Frey-Mazur, length-2 Witt tower collapse, and concrete closures of (3,4,17), Stoll Conj. 8.6 / (5,5,7..59), and (3r,4m,pk).”；注册表 B 级 / api / 2026-12-13。
- **核心结论**：在强 Bombieri–Lang（383 Theorem C(i)）、有效截断 Vojta（383 Theorem A）、有效 abc（382）与 Dedekind ERH（384 Theorem r:main）之上，给出 Beal/GFE 八项主定理与 Wave14A/14B 增补：Theorem I 高维 Darmon 大像；II 一致 Frey–Mazur（含非半单共同次商、绕过 PVT 2512.17845 的 (5,p,3) 异常）；III Witt 长度二纯幂塔高压缩（由 tow₆ 到 tow₄(500,000,007)，Wave14A 进一步到 tow₄(331)/tow₄(320) 与大指数 tow₃(556)）；IV (P¹)^n 系数一致 GFE 计数与三族 {(2,3,r),(2,4,r),(3,3,r)} 分类；V 修复版 x⁴+y⁵=z^p 模方法渐近；VI 闭合 x³+y⁴=z^17 及全部 (3r,4m,17k)；VII 证明 Stoll 猜想 8.6 二分公式并闭合全部 (5,5,p)（7≤p≤59）及 (7,7,11)；VIII 以 F_{17^{156}}、F_{29^{39}} mod-13 Weil 配对证书闭合全部 (3r,4m,pk)（r≥2，p≡13 mod 24）。Wave14B 另含 (3,q,p)、(2,q,p)/(4,q,p)、Q(√5) 四尖点 (2,5,p)、(r,q,p) 余有限模性、Thue–Morse 无限族 (5,5,p) 等。
- **证明与验证状态（关键，分层）**：
  - 主论文八项定理：**“证据为…纸面证明稿与 Python/SymPy/PARI-GP 确定性证书重放，未经独立同行评议，未作完整 Lean 4 形式化。”** 确定性 verify.py（NumPy/SymPy/PARI-GP）双回放 cmp，检查有限证书，不替代渐近证明或同行评议。
  - **Lean 4.36.0 核心库**：Wave 14A（lean/BealWave14A/，9 文件、7 核心模块 + 入口 + 审计，37 项导出定理，全部 #print axioms ⊆ {propext, Classical.choice, Quot.sound}）与 Wave 14B（35 条主定理，同样三条标准公理）；README 总述“18 模块，72 导出定理，72/72 公理审计”，0 sorry/admit/native_decide/axiom/Float、0 警告；每个 wave 另 6 个纯 Mathlib 480 分社区任务接口（合计 12）。
  - 正确表述：**主论文的八项定理尚未完整 Lean 化；Wave14A/B 的核心机制有 Lean 4.36.0 形式化并通过标准公理审计**；不能把整个 Beal 闭合说成“Lean 已证明”。
- **上游/关联**：OpenAI 382/383/384（2026-12-12 定理栈）；已同行评议文献（Stoll 2018、DS 2014、BPR 2013、BDMTV 2023 Thm 1.2、Breuil–Diamond 等）；6 道开放 Lean 任务上线 goldbach.tech（desk=erdos，L-erdos-beal-*），Wave14A/14B 各 6 项接口；与 anon-manuscript 的 16 号旗舰及 CONJECTURES_AND_DEDUP.md 的同期归属审计（截至 2026-12-15）对应。
- **贡献者**：README 作者 **Anon.**；AI 辅助起草、敌对审稿核对、验证脚本；各阶段均署 Anon.。**归档/DOI**：无；BibTeX 为未发表手稿。
- **局限/声明**：开放边界：①(3,4,13) 在 r=1 仍留两条正辛分支（MT 864c1 d=2、NT 864b1 d=−6）；②(3,4,p)（p∈{19,31,41,43,79,89}）依赖尚未同行评议的 X_ns^+(p)(Q) 分类，已同行评议的最大素数仍为 p=17；③(3,5,p)（含 p=17）仍开放；④x³+y⁴=z^17 与未评议预印本（Eriksson、Jaswal）结论重合，本文称独立推导并公开证书；⑤明确隔离未同行评议 2026 预印本（Jaswal、Eriksson、Chocian、Zheng、Best–Dahmen–Freitas）；⑥Wave14A 的 Escape E5 短核基与 CM 雅可比 4 维同型类群分量低代价上界标为 Type B 开放；单靠 n_i|e_p 的“第二算术腿”被 A5 反例 Type-A 排除。README 中论文页数表述不一致（一处“29 页”，另一处“56 页”；宣称扩展预印本 56 页、零警告）。
- **项目方自评 / 声明**：Wave 14A/14B 大量“原创突破”“砸穿”“重大”措辞属项目方表述；anon-manuscript 自评 9.5/10 S。不能写“全部 Beal 定理已 Lean 形式化”。

#### 20. non-cm-elliptic-artin（非 CM 椭圆曲线 Artin 猜想）
- **元数据**：创建 2026-12-13T09:07:04Z，最后推送 2026-12-13T12:13:37Z；TeX；许可 API NOASSERTION（README：Apache-2.0）；★15 / fork 0；topics：chebotarev-density, cohn-elkies, dedekind-erh, elliptic-artin-conjecture, elliptic-curves, mathematics, number-theory；About：“Non-CM Elliptic Artin conjecture: full power-saving asymptotic for rank >= 7, optimal 6D Cohn-Elkies variational criterion for rank 6, and explicit 13-point / sharp 17-point generation theorems.”；注册表 B 级 / api / 2026-12-13。
- **核心结论**：在已证 Dedekind 广义黎曼猜想（OpenAI Dec 2026, 384，ERH/main.tex cor:short 一致短区间 Chebotarev）下，对 Q 上非 CM 椭圆曲线 E 与自由子群 Γ⊂E(Q) 的约化满射问题得四组结果：A 秩 r≥7 完整幂余项渐近 π_{E,Γ}(X)=D_Γ Li(X)+O(X^{1−κ_r+ε})，κ_r=(r−6)/(6r+4)，κ₇=1/46，无需一般 Artin 全纯性（AHC）；B r=6 精确变分极值与 Cohn–Elkies 判据（六维 Epstein 能量 m₆ 满足 15.016910<m₆<15.293571，C_cert≈0.881774 C(R)，收紧 11.82%；A_*=1/(4√3)）；C 两显式曲线 E、E′₆ 上的 13 点单点生成定理（13 点并集正自然下密度、至少一点正自然上密度）；D E 上任意 17 个互异整数参数（至多 16 个例外），并以 16 点配置证 17 为锐利。
- **证明与验证状态**：**仅手稿 + 确定性有限证书/普查，无 Lean**。5 模块 verify.py：精确有理证书（群恒等式、15 次 Laguerre Sturm 实根计数、E₆ 壳枚举、饱和度与区间调节子、精确有理逆向 DP）与内嵌 C++20 的 p≤2×10⁶ 素数普查（E：148,931 好素数；E′：148,930；ℓ>p^{1/4} 失败 0 例）；双回放 cmp 一致；21 页 PDF 零报错。“精确有理证书严格验证有限维常数、饱和性与调节子界，百万素数普查提供经验交叉检验；两者均不替代渐近解析证明或独立同行评议。本目录未做 Lean 4 形式化编译或公理审计。”
- **上游/关联**：Dedekind ERH（384 cor:short；另 383 Theorem A 仅用于辅助阶界 (10.1)）；Serre 开像、Fontaine 有限平坦判别式界、Weil–Poitou 等；6 道 480 分 Lean 社区任务上线 goldbach.tech（desk=erdos，L-erdos-elliptic-artin-*）；对应 anon-manuscript 14 号旗舰。
- **贡献者**：README 作者 **Anon.**；AI 辅助、审稿核对、验证脚本；未列个人贡献者。**归档/DOI**：无。
- **局限/声明**：对给定秩 1≤r≤5 的可容子群、一般秩 6 完整渐近（临界倍数窗 (11.1)）明确列为未解决 Type-B 边界；13/17 点定理只给并集正下密度、至少一个固定点正上密度，不能预先指认哪个点，也不自动升级为单点正自然下密度；不声称六维 Epstein 能量极小格有闭式解；未同行评议。
- **项目方自评**：anon-manuscript 把 14 列为 S- 9.1/10、证据 P（【项目方自评】）；README 无单独“影响力自评”段。

---

### G. 组合、OEIS 与数论

#### 21. oeis-a179967（OEIS A179967 排列计数猜想）
- **元数据**：创建 2026-12-14T07:18:47Z，最后推送 2026-12-14T08:45:02Z；Lean；Apache-2.0；★15 / fork 0；topics：enumerative-combinatorics, formal-verification, lean4, mathlib, oeis, permutations；About：“Goldbach 主仓首次用 Lean 形式化证明 Manyama 关于 OEIS A179967 的两个排列计数猜想，给出 n > 5 的通项和从 n = 0 开始的普通生成函数。”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：OEIS A179967 统计 2n+9 个元素的排列，要求相邻项的差的绝对值都严格大于 n。Seiichi Manyama 的两项猜想对 n>5 通项 a(n) 及从 n=0 开始的普通生成函数成立；Lean 证明给出通项和生成函数精确刻画（分母 (1−8x)(1−14x)(1−18x)(1−20x)²，完整十次分子多项式列于顶层定理；前六项由生成函数覆盖）。证明用从零开始的有限类型编码排列，并平移所有值保持相邻差不变。
- **证明与验证状态**：Lean 4.36.0（Mathlib 锁定）；独立 CI（Actions run 49236295762 / 49234156250）复用 Mathlib 缓存、从源码构建，对主定理和关键输入做 #check/#print axioms，仅三条标准公理；主文件组合小规模计数、初值证书与递推证书。README 说“截至 12 月 14 日，本次公开检索未找到更早的完整证明，全球优先权仍待核实”。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs 原证明 A179967.lean（提交 bbe873b9…）；任务 L-oeis-a179967；贡献者 @kingsznhone（gemini-4-neon）；首次合入 2026-12-14 11:43:22（北京时间），PR #10933；Left to Solve 题面与 OMA 提交供对照。
- **贡献者（README 署名）**：@kingsznhone；OurGoldbachProofs 整理。
- **归档/DOI**：Zenodo v1.0.0，**版本 DOI 10.5281/zenodo.25181631**，**概念 DOI 10.5281/zenodo.25181630**；Git 提交 5caaba33…；标签 v1.0.0；含 SHA-256 的 zip。
- **项目方自评**：【项目方自评】“首次性候选”（列为候选而非确认）与“数学影响力自评 · 一般级”；“此分档仅供选题参考”。
- **局限/声明**：全球优先权待核实；“首次”按上游任务主仓验收记录界定，不主张全球首证；结论限于该排列族（自评亦说方法对其他排列族的适用性待研究）。

#### 22. kellner-bernoulli-denominators（Kellner 伯努利多项式分母猜想）
- **元数据**：创建 2026-12-14T07:18:49Z，最后推送 2026-12-14T07:51:48Z；Lean；Apache-2.0；★15 / fork 0；topics：bernoulli-numbers, formal-verification, lean4, mathlib, number-theory, oeis；About：“Goldbach 主仓首次用 Lean 形式化证明 Kellner 的伯努利多项式分母猜想（OEIS A195441），确定方程 Dₙ = rad(n+1) 的全部九个正整数解。”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：设 D_n 为使 D_n(B_n(x)−B_n) 的所有系数均为整数的最小正整数，rad(m) 为 m 的不同素因子之积。Kellner 在 OEIS A195441 的猜想给出 {n≥1 : D_n=rad(n+1)}={3,5,8,9,11,27,29,35,59}；README 声称主仓首次用 Lean 形式化证明该等式，确定全部九个正整数解。证明用各非恒定项系数分母的最小公倍数定义 D_n，通过单项分母排除候选，Oe195.characterize 使用显式 Chebyshev 函数估计，顶层经 Schoenfeld 估计与 **GRH 源码**（Migrated/lsernau/grh-lean）提供输入。
- **证明与验证状态**：Lean 4.36.0（依赖锁定）；独立 CI 复用 Mathlib 缓存、从源码构建，#check/#print axioms，仅接受三条标准公理；上游验收与独立复核分开记录。**证明确实通过 Lean 空公理审计，但数学上依赖 GRH 输入**（README 未称其为未证假设；仓库含 GRH 源码；Zenodo 描述明确写 “the Lean GRH dependency”）。引用时应写“在 GRH/Schoenfeld 估计输入的 Lean 证明链下”，不要写成无条件定理。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs；原证明 A195441.lean（提交 828f86b6…）；任务 L-oeis-a195441；@zhupengshao-star；首次合入 2026-12-14 14:59:35（北京时间），PR #10979。
- **贡献者（README 署名）**：@zhupengshao-star；OurGoldbachProofs 整理。
- **归档/DOI**：Zenodo v1.0.0（2026-12-14），**版本 DOI 10.5281/zenodo.25181724**，**概念 DOI 10.5281/zenodo.25181723**；Git 98aca836…；标签 v1.0.0；含 SHA-256 的 zip。
- **局限/声明**：**不主张数学首证或首次完整形式化**：Sai Smaran S B 的早期预印本 Hexagon 2612.00232v1 已给出同一解集（部分 Lean 形式化 + 外部有限计算）；README 只称 Goldbach 主仓首次用 Lean 形式化证明；优先权限于上游任务（“Priority is scoped to the upstream tasks”）；不据此主张全球首证。

#### 23. thomas-fermi-choquard-uniqueness（Thomas–Fermi–Choquard 基态唯一性）
- **元数据**：创建 2026-12-14T04:42:14Z，最后推送 2026-12-14T04:42:20Z；Lean；Apache-2.0；★15 / fork 1；topics：choquard, formal-verification, ground-states, lean4, mathematical-physics, mathlib, partial-differential-equations, uniqueness；About：“Thomas–Fermi–Choquard ground states: uniqueness up to translation for all admissible parameters, with the complete Lean 4 project proof.”；注册表 B 级 / api / 2026-12-14。
- **核心结论**：对 Greco–Huang–Liu–Moroz (§6.1) 的原 Thomas–Fermi–Choquard 模型，固定允许参数 N∈N（N>0）、0<α<N、p>1+α/N、q>2Np/(N+α)，任意两个非负全局基态在平移后几乎处处相等。形式定理 Conjectures.Tfc.UniversalUniqueness；存在性由 GHLM Theorem 1.2 另行提供；Lean 唯一性证明**不以存在性为前提**；结论仅限基态（不是所有驻解），未断言动力学稳定性；结论是“至多一个平移类”。
- **证明与验证状态**：Lean 4.36.0（Mathlib fc4f59e5）；保留上游 178 个 Lean 源文件（逐字节）；lake build + lake env lean --trust=0 -s65536 Audit.lean；verification.json 记录测试文件、源码哈希、退出码、推断公理，每条仅三条标准公理；178 个项目模块均从源码直接 Lean 调用构建；20 条上游提交记录在 provenance map 中单独列出。最终证明由 zhilizeng6648 提交；lXiaoSel1 参与问题组织与拆题（proposal #9144，未合入）；平台 2026-12-13 10:36:49 UTC 接受（job job_4bbe242a…），PR #10597 合入 10:48:00 UTC（证明提交 01d3910d…，merge 7694b443…）。
- **上游/关联**：CGandGameEngineLearner/goldbach-proofs；上游任务与提交记录见 README 公开证据；与 goldbach.tech 的 TFC research desk 相关（README 说明该 desk 跟踪更广问题）。
- **贡献者（README 署名）**：zhilizeng6648（最终证明提交者）；lXiaoSel1（问题组织与拆题）；社区贡献见 CREDITS.md（README 未列全名）。
- **归档/DOI**：无。
- **局限/声明**：只证唯一性（至多一个平移类），存在性引用 GHLM；不覆盖全部驻解；无动力学稳定性；README 未声明同行评议状态；无 DOI。

---

### H. 数论工具与预测（部分形式化）

#### 24. vilenkin-dirichlet-pairing（任意底数 Vilenkin–Dirichlet 跨基相干与逐位配对）
- **元数据**：创建 2026-12-12T16:25:03Z，最后推送 2026-12-13T05:24:20Z；Lean；许可 API NOASSERTION（README：Apache-2.0）；★15 / fork 0；topics：digit-expansions, dirichlet-characters, formalization-scaffold, lean4, mathlib, number-theory, vilenkin-analysis；About：“Lean 4 scaffold for arbitrary-base Vilenkin–Dirichlet cross-basis coherence and digit pairing, with ten Goldbach.tech proof tasks.”；注册表 B 级 / api / 2026-12-12。
- **核心内容**：为模 b^k 的本原 Dirichlet 特征与 Vilenkin–Chrestenson 数字基提供 **Lean 4.36.0 部分形式化和社区证明框架**。目标结论：①跨基精确分块与满导子非消失（任意 b≥3；满足 a·r_{h−1}≢c mod b 的块恒零，满导子允许块恒非零）；②两步转移算子与顶行 L(1,χ) 恒等式（D_b(1/2)≤(2/π)(2+log b)，γ_b→1/2）；③逐位镜像配对主定理 Eq. (8)（中点 b-进线性化、b-进逆元 Hensel 展开、5 行 Frobenius 子式无需 SVD 的收缩）；④两大推论：任意 b≥3 的缺一数字/超稀疏字母表幂节省（突破 √H 密度墙与 b≥9 门槛，例：十进制仅 {0,1}，|E|=2^{k−1}≈H^{0.301}≪√H），任意 b≥2 内部固定数字和层的幂节省（突破 b≥28 门槛）。另列 V2 升级 6 题（L² 双线性主定理等）。
- **证明与验证状态（关键）**：**“部分形式化”**：源码给出跨基支撑不确定性（cross_basis_support_uncertainty，纯 Mathlib、不依赖外部输入）的证明，以及带显式社区输入的装配定理；**“逐位配对给出的指数收缩及稀疏数字集合、固定数字和层的幂节省，属于该框架的目标结论。当前版本把所需的十项社区证明表示为 Prop 接口”**（V1 的 Interfaces.lean；V2 又 6 个接口），获取并引入具体证明后仍需 #print axioms 核验最终结论。10 项 V1 任务 + 6 项 V2 任务的命题仅经 goldbach.tech 远端 Lean 4.36.0 类型检查（批次 job_ada2c13… / job_b9d106b…），**陈述通过类型检查不等于证明完成**；verify_vdp_statements.py / verify_vdp2_upgrades.py 只是有限数值复验（10/10、6/6 PASS）。
- **上游/关联**：goldbach.tech 任务（V1：L-goldbach-vdp-*；V2：L-goldbach-vdp2-*）；与 anon-manuscript 17/18 的小域结果不同，是独立方法框架；仓库规范链接 math-repository-standard。
- **贡献者（README 署名）**：Visio Vanitas 提交初版 Lean 框架、使用例与十项社区任务；初版 Git 作者时间 2026-12-13 00:24:15（UTC+8），提交 e51fdaf。
- **归档/DOI**：无。
- **局限/声明**：目标结论（指数收缩与幂节省）尚未由本仓证明；10+6 项输入为 Prop 接口；手稿为简短自包含纸笔证明（未称同行评议）；README 的“突破 √H 密度墙”等是目标/框架陈述，必须与“当前 Lean 已证范围”区分。**不得写成“vilenkin-dirichlet-pairing 已证明逐位配对主定理”**。

---

## 三、汇总核对与待核实事项

### 3.1 归档（Zenodo）与本组织仓库的对应
- 注册表（2026-12-16）中 zenodo-2515* 与 zenodo-2518* 共 **12 条**，其中 creators 为 **OurGoldbachProofs** 的有 **8 条**（4 组 concept/version）：
  - 10.5281/zenodo.25156354（概念）/ 25156355（版本）— gaussian-five-prime-squares（v1.0.0，2026-12-13）
  - 10.5281/zenodo.25181630 / 25181631 — oeis-a179967（v1.0.0，2026-12-14）
  - 10.5281/zenodo.25181671 / 25181672 — integer-skolem-lean（v1.0.0，2026-12-14；**仅整数版**）
  - 10.5281/zenodo.25181723 / 25181724 — kellner-bernoulli-denominators（v1.0.0，2026-12-14）
- 同号段其余 **4 条** creators 不是 OurGoldbachProofs，**不要归入本组织归档系列**：
  - 25154771 / 25154772 — lXiaoSel1，Granville’s Challenge Problem 2000（与 Goldbach-Proofs 的 granville-smooth-intervals 相关，非本组织仓库）
  - 25184003 — Du, Changlong，特征二孪生素数/强 Goldbach 等（v1.0.0，IsVersionOf 25012626；与 char2-twin-primes-goldbach 主题相关，但 creator 是个人）
  - 25186663 — Li, Nero Ziyu; Shen, Zihao，The global 1+2 Goldbach conjecture（v2；与 Our-Proof-Nero 作者同名，但 README 未链接）
- 因此 BRIEF 中“10 条 Zenodo 记录（作者 OurGoldbachProofs）”的表述与源数据不符：源数据为 **12 条同号段记录、其中 8 条作者为 OurGoldbachProofs**。请 Lead 在 wiki 中采用按源数据核实的写法。

### 3.2 验证状态分层（避免“一刀切”）
1. **Lean 通过且独立 CI/公理审计可查（标准三公理）**：erdos-p953（下界）、erdos-811-rainbow-cycle（C6、充分大 n）、fi-prime-plus-p6（未推出强 Goldbach）、char2-twin-primes-goldbach（固定特征二、阈值非有效）、gaussian-five-prime-squares、adjacent-divisor-ratio、moving-shift-erdos-kac、liouville-uniform-shifts（仅二点、无对数速率）、integer-skolem-lean（整数/代数零点集与受限正性；不含固定阶 P）、oeis-a179967、kellner-bernoulli-denominators（含 GRH 输入）、thomas-fermi-choquard-uniqueness（仅唯一性）。
2. **部分形式化 / 条件性**：fq-char3-exp-two-point-chowla（Lean 只证支撑引理与 7 项假设下的条件推论）；vilenkin-dirichlet-pairing（目标结论为 Prop 接口）；abelian-surface-uniform-torsion（50 部件已验收，全维主目标 7 题开放）；beal-darmon-witt2-closures（主论文八定理未完整形式化；Wave14A/B 核心链 Lean）。
3. **仅手稿 + 有限确定性数值核验（无 Lean）**：fouvry-iwaniec-bv-and-artin、non-cm-elliptic-artin、general-skolem-decidability、unfinished_files_for_sharing（仅 README）。
4. **工具/规范**：math-repository-standard、goldbach-harvest。
5. **混合合集**：anon-manuscript（00/15/16/19/08–11 有 Lean 记录；01–07、12–14、17–18 为 P；静态 gate 不运行 Lean）；Our-Proof-Nero（README 仅目录，未见统一审计）。

### 3.3 贡献者署名说明
只写 README 明确署名的个人/角色：Anon.（abelian、beal、fouvry、non-cm、general-skolem）、Ziyu Neroli（Our-Proof-Nero）、Changlong Du / @429349613（char2）、Visio Vanitas（vilenkin）、@zhu-chen、@fengqiaoqu、ProofMesh 参与者（erdos-p953）、@wcwishson（fi）、@woainiaki13（erdos-811）、@gfhdhytghd（liouville，及 gaussian 贡献表）、@zhupengshao-star（kellner）、@kingsznhone（oeis）、@a-cold-bird 与 @quietsmile（integer-skolem）、@nnzphy 及 @muxkin/@subfish-zhou/@bfvx/@zc635/DFQDZZ（gaussian）、zhilizeng6648 与 lXiaoSel1（tfc）、lXiaoSel1、Hengbote、nero-oss（adjacent、moving-shift）。其余仓库（math-repository-standard、goldbach-harvest、unfinished_files_for_sharing、fq-char3、anon-manuscript 根 README 等）README 未署个人名或仅署组织名，**不要补写**。GitHub 的 org public_members=0（成员未公开），不能据组织成员页推断贡献者。

### 3.4 供 Lead 优先阅读的准确性风险
1. **Zenodo 数量与归属**：源数据是 12 条同号段记录、其中仅 8 条 creator=OurGoldbachProofs，而非“10 条作者为 OurGoldbachProofs”；Granville（lXiaoSel1）、char2（Du Changlong）、global 1+2（Li/Shen）不属于本组织归档，不能混算。
2. **自评表与独立仓状态冲突**：anon-manuscript 自评表把 15（Merel）和 16（Beal）标为 P+L、“已解决”，但 abelian-surface-uniform-torsion README 明言“全维主目标未验证，7 题开放，根构建只是条件装配”，beal-darmon-witt2-closures README 明言主论文“未作完整 Lean 4 形式化”。wiki 若引用 anon 自评表，必须同时给出独立仓的边界，不能写成“已形式化证明”。
3. **“首次/影响力/重大成果”措辞与依赖**：fi、liouville、oeis、kellner、erdos-953 等仅主张“上游任务首次”或“项目首次”，多处明确“全球优先权未确认/不主张全球首证”；“数学影响力自评”“国际竞争力重大成果”等均为项目方自评。另多个成果依赖 README 称为“已确立”的 2026-12-12 OpenAI 定理栈（382/383/384：有效 abc、有效截断 Vojta、Dedekind ERH）及 GRH 源码；wiki 应写成“据 README，依赖……”，不要把这些依赖默认为无需说明的前提。
4. **许可与元数据**：API license 与 README 声明在 char2（API NOASSERTION/README MIT）、fouvry/non-cm/general-skolem/abelian/beal/vilenkin/anon（API NOASSERTION/README Apache-2.0）等处不一致；5 个仓库 API 许可为 null；Our-Proof-Nero 无任何验证说明与许可。引用许可时按“API 元数据 + README 声明”并列，或注明以 LICENSE 文件为准（本档案未逐一核查 LICENSE 文件）。
5. **README 内部不一致**：beal README 一处写 29 页、一处写 56 页；abelian 的 GitHub About 只写 g=2 与 End=Z，弱于 README 的全维主目标宣称；Our-Proof-Nero 无统一审计。遇到此类情况以“README 正文 + 已验收范围”为准，并在 wiki 标出不确定性。



