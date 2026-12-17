---
title: 成果与核验状态
slug: results
nav: 成果
order: 4
summary: 分两层汇总：一是 2026-11-23 至 12-16 活动期间平台队与 Our Proof 两条路线的阶段成果（1+3、1+2 两路、Linnik 十八幂、1+1.70/1+1.745928、1+1.9 背景、论文与归档、集体署名）；二是后期 OurGoldbachProofs 24 个公开仓库的 Lean 核验分层、条件边界与外部 issue。
---

本页分两层汇总成果，均以「证据强度」与「来源边界」而非宣传措辞来组织：

1. **项目 / 平台阶段成果**：2026-11-23 至 12-16 活动期间，Goldbach Proofs 平台队与 Our Proof 两条路线公开的全体偶数 1+3、全体偶数 1+2、Linnik–Goldbach 十八个 2 的幂、1+1.70 与 1+1.745928 等，以及 1+1.9 背景、论文与归档、集体署名。
2. **OurGoldbachProofs 24 仓成果**：12-12 创建的后期组织在 12-12 至 12-16 集中公开的 24 个仓库及 5 项 Zenodo 归档中的数学内容、Lean 核验程度与未解决问题。

阅读时请记住三点：**Lean 通过 ≠ 同行评议**（通过 Lean 编译和公理审计只说明形式化证明在给定公理下成立，不等于数学界已评审或接受，也不等于「全球首证」）；**每个结果都有适用范围**（充分大、固定参数、特殊情形、带 GRH 等条件，去掉限定就会变成错误陈述）；**项目方自评不是独立评价**（部分 README 含「数学影响力自评」「菲尔兹奖级潜力」等表述，本 wiki 只作为项目方自述）。[^readmes]

::: callout danger 关于「哥德巴赫猜想已被证明」的说法
截至 2026-12-16 快照，本 wiki 没有发现任何来源称强哥德巴赫猜想已被完整证明；平台参与指南明确写着「强哥德巴赫猜想仍然开放」。[^gb-join] 本页的 1+3、1+2、Linnik 十八幂与 1+1.x 都是范围受限的阶段性结果，且均属预印本作者声称、平台验收记录或项目方自述；本 wiki 未独立复核任何论文、Lean 工程或数值计算，也不对 1+2、1+3 的归属与优先权作判断。
:::

## 一、项目与平台阶段成果（2026-11-23 至 12-16）

以下成果来自 Goldbach Proofs 平台队、Our Proof 以及合作者公开的预印本、Zenodo 归档与平台验收记录，**不包含**后期 OurGoldbachProofs 组织的 24 仓清单（见本页第二部分）。两条路线对成果归属的叙述不同，以下逐项并列。

### 全体偶数 1+3（平台队）

四川在线、科学网、南方都市报报道，2026-11-27，平台队的四川大学本科生罗同学（媒体称 2022 级本科生、大三，化名「千早爱音」）与武汉大学教师宋熙聃完成全体偶数 1+3 的 Lean 验证。[^media-scol][^media-sciencenet][^media-nandu] 项目关联 B 站视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》的标题把成果日期写作 2026.11.26，视频于 11-28 发布（非官方机构账号）；[^bili-005] 因此存在「媒体记 11-27」与「视频标题写 11.26」两种日期口径。本 wiki 未独立复核该 Lean 工程；1+3 的署名与优先权叙事在不同来源中并不一致，本页不作判断，归属叙事对照见[名称与关系](naming.md)。

### 全体偶数 1+2：两条路线并进

**Our Proof 路线。** 2026-11-27 下午，Our Proof 宣布全体偶数 1+2，沿陈氏筛法，证明包含 2019 个闭区间与显式线性筛衔接；[^media-sciencenet][^media-scol][^media-nandu] 同日归档 Zenodo 24603388；12-01 提交论文《The global 1+2 Goldbach conjecture》（arXiv:2612.02559），作者为 Nero Ziyu Li、Zihao Shen。[^z-1p2][^arxiv-goldbach] 另据 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 的 11-26 研究更新，项目称在 Dirichlet GRH 假设下、据 Zenodo 24603388 完成 Global 1+3 与 Global 1+2：1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件与区间限定的项目方自述，应与 11-27 的宣布分开理解。[^ourproof-readme] 12-03 的网易号标题把「1+2」归于「川大本科生」，与 Our Proof 论文作者署名及平台队叙述并存，反映媒体与社区口径的差异，本 wiki 不据此判定归属。[^media-1631203]

**平台队路线。** 2026-11-29，平台队独立复核并推进到全体偶数 1+2，两支队伍「会师」；11-29 晚完成 1+2 的形式化/Lean 验证，集体署名机制形成。[^media-scol][^media-sciencenet][^bili-006][^zhihu-1] B 站视频《告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29》（11-30 信源记录）与《【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28》（11-29 信源记录）是社区记录，标题与叙述由视频作者给出。[^bili-006][^bili-007] 12-03 的知乎问题以「两支华人社区队伍……几乎同时攻克了全体偶数『1+2』」提问（A 级 · search-only）。[^zhihu-1] 两支队伍的宣布时间、日期与归属叙事存在差异，本 wiki 并列记录，不裁判优先权。

**1+2 的形式化。** 11-29 晚的 1+2 形式化/Lean 验证见四川在线、科学网报道；[^media-scol][^media-sciencenet] 「完成形式化」与「无条件成立」「已被数学界接受」不是同一表述；本 wiki 未独立核验相关 Lean 工程与公理依赖。论文、预印本与归档的对应关系见下文与[发布与归档实践](publishing.md)。

### Linnik–Goldbach 十八个 2 的幂

2026-11-28 公开的预印本 arXiv:2611.38910《An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two》，作者为 Zhengwang Luo、Xidan Song、Contributors from the Goldbach Open Conjecture Platform、the Zhihu AI4S Community。[^arxiv-linnik] 该文给出构造性全范围归约，参数 B=4×10^18、E=61、r=18、端点 H_18=1208925207928610747318272；在 GRH 与所提高区间矩界下，给出偶数 N 的至多十八幂/精确十八幂表示；同日归档 Zenodo 24631099。[^arxiv-linnik][^z-linnik] 该结果不是无条件定理，本 wiki 只按摘要可支持的范围转述，不断言其已无条件成立，也不将其等同于 1+1 的证明。

### 1+1.x：1+1.70、1+1.745928 与 1+1.9 背景

- **1+1.70（arXiv:2612.04463，2026-12-02）。** 给出充分大偶数 1+1.70 的显式阈值：在 Li–Liu 表述下 α=1.699998、N0=E_7(14000)；并给出每个偶数 N≥4 的 1+1.9996 界；同日归档 Zenodo 24739366。[^arxiv-1p70][^z-1p70]
- **1+1.745928（arXiv:2612.04863，2026-12-03）。** 给出 1+1.745928 界，并在 Lean 4 中相对公认数学结果作形式化验证；Zenodo 24676274 的信源记录日期为 12-02，归档标题标注 vv9.3。[^arxiv-1p745][^z-1p745]
- **1+1.9（背景，arXiv:2606.05224，2026-06-01）。** 这是活动之前的基础论文，不属于本次活动成果；科学网 12-10 报道称李嘉旻、刘建亚建立了 1+1.x 的记法与 1+1.9 定理（以 A 级媒体原文为准）。[^arxiv-1p9][^media-sciencenet]

本 wiki 不写只来自内部材料而未见公开来源的其他阈值数字；讨论 1+1.x 时一律附上阈值、显式/渐近性质、条件与来源。上述预印本均未经同行评审，本 wiki 未独立复核。

### 论文、预印本与归档一览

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

### 集体署名

2026-11-29 两支队伍会师并完成 1+2 形式化前后，集体署名机制形成。[^media-scol][^bili-006][^zhihu-1] 公开材料中的署名形式并不统一：Linnik 论文作者栏列有「Contributors from the Goldbach Open Conjecture Platform」与「the Zhihu AI4S Community」；[^arxiv-linnik] 1+2 论文列两位个人作者；[^arxiv-goldbach] 后期组织的 Zenodo 归档以 `OurGoldbachProofs`（Organizational）为创作者，仓库规范要求新生成论文作者栏统一为 `OurGoldbachProofs`、个人贡献在致谢与 README 记录。[^zenodo-api][^standard] 本 wiki 按各来源原样记录这些署名口径，不把它们统一改写成某一种形式；详细讨论见[发布与归档实践](publishing.md)与[名称与关系](naming.md)。

### 传播与证据边界

12-03 起，腾讯新闻、网易号的自媒体评论与知乎讨论出现；12-10 科学网/中国科学报、文汇报/上观，12-11 南方都市报、IT之家，12-16 四川在线等 A 级媒体报道相继刊出；12-11 今日头条「新智元」的 MiniMax 评测报道为 search-only，仅作传播背景。[^media-qq1203][^media-1631203][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol][^media-minimax][^zhihu-12] 媒体报道不是对数学结论的独立评审；本页不引用媒体标题中的「攻克」等措辞作为结论。

## 二、OurGoldbachProofs 24 仓成果与核验分层

以下保留原成果页对后期组织 24 个公开仓库的分层汇总。需要先说明：24 仓中多数是其他数论与形式化题目（Erdős 问题、OEIS 猜想、Skolem 问题、偏微分方程基态唯一性等），与活动主线 1+2/1+3 并非同一组工作；1+2 的论文与工程主要在平台队/Our Proof 一侧，本组织仓库中 `Our-Proof-Nero` 收录 Ziyu Neroli 的论文与 Lean 证明，但未见统一审计。[^nero][^readmes] 本部分的仓库事实与边界均来自 2026-12-16 快照中的仓库 README、审计文件与 GitHub API；12-17 凌晨读取的 issue/PR 仅记录标题与状态。[^gh-issues]

以下按「证据强度」组织这些仓库的数学内容：

> **与强哥德巴赫猜想的关系：** 截至 2026-12-16 的仓库文档，本 wiki 没有发现任何仓库声称完整证明了整数上的强哥德巴赫猜想。与哥德巴赫最直接相关的是 `fi-prime-plus-p6`（明确没有推出强哥德巴赫）、`liouville-uniform-shifts`（二点 Liouville 相关）、`fouvry-iwaniec-bv-and-artin`（手稿）以及特征二函数域上的 `char2-twin-primes-goldbach`（函数域上的类比，不是整数猜想本身）。[^fi][^liouville][^fouvry][^char2]

### 核验分层

| 层级 | 含义 | 仓库 |
| --- | --- | --- |
| Lean 通过 + 独立 CI + 公理审计 | 主结果有 Lean 4.36.0 证明，独立构建与 `#print axioms` 记录可查，仅三条标准公理（部分仓库另有限定） | `erdos-p953`、`erdos-811-rainbow-cycle`、`fi-prime-plus-p6`、`liouville-uniform-shifts`、`adjacent-divisor-ratio`、`moving-shift-erdos-kac`、`gaussian-five-prime-squares`、`integer-skolem-lean`、`oeis-a179967`、`kellner-bernoulli-denominators`、`thomas-fermi-choquard-uniqueness`、`char2-twin-primes-goldbach` |
| 部分形式化或条件性 | Lean 只覆盖支撑引理、接口或部分模块；主结论仍依赖假设、开放任务或纸面论证 | `fq-char3-exp-two-point-chowla`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures`、`vilenkin-dirichlet-pairing`、`anon-manuscript`（混合）、`Our-Proof-Nero`（未见统一审计） |
| 仅手稿 + 有限数值核验 | 纸面预印本与确定性脚本，无 Lean 形式化 | `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability` |
| 规范、工具与其他 | 仓库规范、采集工具、内容不明的共享目录 | `math-repository-standard`、`goldbach-harvest`、`unfinished_files_for_sharing` |

### 有 Lean 验证记录的 12 项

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

### 部分形式化与条件性成果

- **`fq-char3-exp-two-point-chowla`（F3[T] 上两点 Möbius/Liouville 相关）**：论文 §2–§6 是纸面证明；**Lean 工程只证明支撑引理和条件推论**。`Interfaces.lean` 把主结论所需的解析输入写成带 **7 项显式假设**的命题包（固定的除数进程界、非退化环面、宏观界、四项 Selberg 筛界、小斜率 Möbius/Liouville 界、保留矩阵范数界），主装配定理以该假设包为参数。有限核验脚本 `verify.py` 用精确有理数与 Z[ζ3] 算术检查有限实例，不替代渐近证明。**不能写成「fq-char3 已由 Lean 证明」。** 2026-12-16 有外部用户在仓库提出「独立复现/审计」议题，截至 2026-12-17 凌晨仍为 open；本 wiki 未核验其结论，见下文「外部关注与待核实事项」。[^char3][^gh-issues]
- **`abelian-surface-uniform-torsion`（全维阿贝尔簇一致扭点）**：README 开头明确说明「全维主定理尚未通过 Lean 验证、仍有 7 题开放」，根目录构建只是条件装配；已验收的是 50 项部件（全维 44 项、原二维 6 项），其中二维 Merel 的 6 个社区任务 6/6 完成。README 同时称有完整自包含证明、8 模块 1,714 行 40 定理——这是项目方表述，与本仓自身的「未验证」声明并列，**不得写成「全维主定理已通过 Lean」**。相关结果依赖强 Bombieri–Lang 与 Dedekind ERH（README 称为 2026-12-12 已确立的 383/384 输入）。[^abelian]
- **`beal-darmon-witt2-closures`（Beal 猜想与广义 Fermat 方程）**：主论文八项主定理**未作完整 Lean 形式化**，证据是纸面证明与 Python/SymPy/PARI-GP 确定性证书重放；Wave 14A/14B 的核心机制有 Lean 4.36.0 形式化（18 模块、72 项导出定理，仅三条标准公理）。应写成「主论文论证 + 部分 Lean 形式化」，不能写成「Beal 猜想已整体 Lean 证明」。(3,4,p) 的若干小素数、(3,5,p) 等情形仍开放。[^beal]
- **`vilenkin-dirichlet-pairing`（任意底 Vilenkin–Dirichlet 配对）**：自述为「Lean 4 部分形式化与社区证明框架」。已证的是跨基支撑不确定性等支撑引理；目标结论（逐位配对指数收缩与稀疏字母表幂节省）当前表示成 10 个（V2 另 6 个）`Prop` 接口，任务台只对陈述做了类型检查。**不能写成「已证明逐位配对主定理」。** [^vilenkin]
- **`anon-manuscript`（20 项手稿合集）**：混合状态。根目录静态验收脚本不运行 Lean、不回放数值脚本；20 项中 00、15、16、19 等有 Lean 记录，01–07、12–14、17–18 在自评表中为「纸面 + 有限核验」。其自评表把 15（Merel）与 16（Beal）标为 P+L「已解决」，但独立仓 README 分别写「全维主目标未验证、7 题开放」和「主论文未完整 Lean 化」——**本 wiki 以独立仓边界为准**。[^anon]
- **`Our-Proof-Nero`（Ziyu Neroli 论文与 Lean 证明合集）**：README 署名「Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London」。收录 6 个 Erdős 问题（其中 1084 仅 PDF）与 15 项猜想/论文，多数条目带 Lean 链接；但 README **未给出统一公理审计、CI 记录或「全部已验证」声明**，也无许可证。不能把「是 Lean 仓库」当作每篇论文均已形式化的证据。[^nero]

### 仅手稿与有限数值核验

- **`fouvry-iwaniec-bv-and-artin`**：32 页手稿，README 作者 Anon.；在「已证 Dirichlet GRH 与 Dedekind ERH」框架下证明 Fouvry–Iwaniec 素数（<1/8）与对角二元二次型的一致 Bombieri–Vinogradov 定理、可分解模分布（<3/22）与单底 Artin 原根结果。**未经同行评议、未作 Lean 形式化**；`verify.py` 只是有限数值核验。[^fouvry]
- **`non-cm-elliptic-artin`**：21 页手稿；在 Dedekind ERH 下给出 rank≥7 的幂节省渐近、rank=6 的 Cohn–Elkies 判据、13 点生成与 17 点锐利性定理。仅有确定性证书与至 2×10⁶ 的素数普查，无 Lean，未经同行评议。[^noncm]
- **`general-skolem-decidability`**：13 页预印本；对一般 Skolem 判定与有效 Skolem–Mahler–Lech 的证明、固定阶确定性多项式时间（Theorem 2）与主根正性结果**只在该手稿中论证**，仓库未做 Lean 编译或公理审计；配套 Lean 在 `integer-skolem-lean`，但不覆盖固定阶复杂度。README 承认 Baccetti v1.0.0（2026-12-13）已更早公开同范围的整数版判定与零集证明，**不主张全球首证**。[^skolem-paper]

### 依赖与前提

一些成果的证明链并非只依赖 Mathlib 与三条标准公理，本 wiki 按 README 的表述标出如下（不替项目方下「已确立」的结论）：

- **GRH 源码。** `fi-prime-plus-p6`、`liouville-uniform-shifts` 包含主仓的 GRH 证明源码（`Migrated/lsernau/grh-lean`），README 称顶层定理没有 GRH 假设参数、实际公理依赖以独立检查为准；`kellner-bernoulli-denominators` 的 README 与 Zenodo 描述则明确提到证明链使用 GRH/Schoenfeld 估计输入。因此本 wiki 对 kellner 写「在 GRH 输入的 Lean 证明链下」，对 fi、liouville 标注「含 GRH 源码，公理边界以仓库审计为准」。
- **2026-12-12 定理栈。** `fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin`、`general-skolem-decidability`、`abelian-surface-uniform-torsion`、`beal-darmon-witt2-closures` 与 `anon-manuscript` 的部分旗舰，均以 README 称为「已确立」的 OpenAI 2026-12-12 定理声明（有效 abc、有效截断 Vojta、Dedekind ERH 等；仓库中简称 382/383/384）为前提。这些前提不在本组织仓库内重建，其「已确立」地位是项目方表述，本 wiki 不将其视为独立社区已确认的事实。
- **上游任务与「首次」。** 各仓库多把优先权限定为「上游任务首次验收」或「项目首次」，多处明确「全球首证优先权尚未确认」「不主张全球首证」。上表所列 PR 合入时间是 GitHub 记录，不等于数学结果首次公开的时间。

### 外部关注与待核实事项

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

## 另见

- [发展历程](history.md)
- [协作平台与机制](platform.md)
- [仓库](repositories.md)
- [发布与归档实践](publishing.md)
- [名称与关系](naming.md)

[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^gb-join]: 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
[^media-scol]: 千名中国青年借AI“开团”研究哥德巴赫猜想：一场数学“远征”与一段青春“猜想”. 信源记录 `media-cn-001`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://sichuan.scol.com.cn/ggxw/202612/83375565.html>
[^media-sciencenet]: AI攻下黎曼猜想后，“草台班子”瞄上哥德巴赫猜想. 信源记录 `media-cn-003`（A 级 · page 核验 · 记录日期 2026-12-10）. <https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm>
[^media-nandu]: 网易23岁程序员，带着超3000人组团打“哥德巴赫猜想”. 信源记录 `media-cn-010`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://m.mp.oeeee.com/a/BAAFRD0000202612111718560.html>
[^bili-005]: 【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26. 信源记录 `bi-005`（A 级 · page 核验 · 记录日期 2026-11-28）. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^z-1p2]: The global 1+2 Goldbach conjecture. 信源记录 `zenodo-24603388`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://doi.org/10.5281/zenodo.24603388>
[^arxiv-goldbach]: The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." 2026-12-17 直接读取 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 之 11-26 研究更新（"Research update, 26 November 2026 / 本周研究进展（2026 年 11 月 26 日）"）：项目方以 Dirichlet GRH 为前提、据 Zenodo 24603388 称完成 Global 1+3 与 Global 1+2；1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件的项目方自述，本 wiki 未独立复核。 <https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture>
[^media-1631203]: 哥德巴赫猜想被网友用AI众包，川大本科生推到“1+2”，学校还在教刷题. 信源记录 `media-cn-020`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://m.163.com/dy/article/LD8K1VT10536S4GB.html>
[^bili-006]: 告慰陈景润 两支国人团队同时使用AI攻克全体偶数1+2哥德巴赫猜想 2026.11.29. 信源记录 `bi-006`（A 级 · page 核验 · 记录日期 2026-11-30）. <https://www.bilibili.com/video/BV15K1dz1EEU/>
[^zhihu-1]: 如何看待两支华人社区队伍通过AI和公众协作尝试证明哥德巴赫猜想，几乎同时攻克了全体偶数「1+2」?. 信源记录 `zh-001`（A 级 · search-only 核验 · 记录日期 2026-12-03）. <https://www.zhihu.com/question/2111218798225253899>
[^bili-007]: 【数学】丰川祥子证明哥德巴赫1+2阻击千早爱音 2026.11.28. 信源记录 `bi-007`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.bilibili.com/video/BV1Ag11zAEKS/>
[^arxiv-linnik]: An Explicit All-Range Reduction for the Linnik–Goldbach Problem with Eighteen Powers of Two（arXiv:2611.38910）. 信源记录 `paper-2611-38910`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://arxiv.org/abs/2611.38910>
[^z-linnik]: An Explicit All-Range Reduction for the Linnik--Goldbach Problem with Eighteen Powers of Two. 信源记录 `zenodo-24631099`（B 级 · api 核验 · 记录日期 2026-11-28）. <https://doi.org/10.5281/zenodo.24631099>
[^arxiv-1p70]: An explicit threshold for (1+1.70) in Goldbach's problem and a bound for all even integers（arXiv:2612.04463）. 信源记录 `paper-2612-04463`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://arxiv.org/abs/2612.04463>
[^z-1p70]: An explicit threshold for 1+1.70 in Goldbach's problem and a bound for all even integers. 信源记录 `zenodo-24739366`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24739366>
[^arxiv-1p745]: The (1 + 1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（arXiv:2612.04863）. 信源记录 `paper-2612-04863`（B 级 · api 核验 · 记录日期 2026-12-03）. <https://arxiv.org/abs/2612.04863>
[^z-1p745]: The (1+1.745928) Bound in Goldbach's Problem via a Quadratic Refinement of Chen's Weight（vv9.3）. 信源记录 `zenodo-24676274`（B 级 · api 核验 · 记录日期 2026-12-02）. <https://doi.org/10.5281/zenodo.24676274>
[^arxiv-1p9]: Theorem (1+1.9) on the Goldbach Conjecture（arXiv:2606.05224）. 信源记录 `bg-2606-05224`（B 级 · api 核验 · 记录日期 2026-06-01）. <https://arxiv.org/abs/2606.05224>
[^z-platform]: Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）. 信源记录 `zenodo-25247742`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://doi.org/10.5281/zenodo.25247742>
[^gh-main]: CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
[^zenodo-api]: Zenodo/DataCite API 记录，2026-12-16 抓取；DataCite 查到 creator 为 OurGoldbachProofs 的 5 项软件归档（10 条 DOI），registry 收录其中 4 项（8 条）；`25158371`/`25158372` 为编制时补充核对.
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^media-qq1203]: 一群华人网友用快过期的AI额度，几天把哥德巴赫猜想往前推了一截！拉开差距的，是学校几乎不教的“判断”. 信源记录 `media-cn-019`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://news.qq.com/rain/a/20261203A0EKR200>
[^media-shobserver]: 千人组团研究哥德巴赫猜想，带上AI普通人也能参与大科学问题！. 信源记录 `media-cn-005`（A 级 · search-only 核验 · 记录日期 2026-12-10）. <https://www.shobserver.cn/news/detail?id=1228006>
[^media-ithome]: 用打游戏的方式做科研？网易23岁校招生发起3000人AI数学协作平台. 信源记录 `media-cn-012`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://www.ithome.com/1/040/770.htm>
[^media-minimax]: MiniMax拿下哥德巴赫猜想国模榜首！非公开最强开启内测. 信源记录 `media-cn-038`（A 级 · search-only 核验 · 记录日期 2026-12-11）. <https://www.toutiao.com/article/7717984251627422223/>
[^zhihu-12]: 百万人一起做数学——「一起来解决哥德巴赫猜想」活动全景…（标题截断）. 信源记录 `zh-012`（A 级 · search-only 核验 · 记录日期 2026-12-09）. <https://zhuanlan.zhihu.com/p/2113953616637847312>
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^gh-issues]: GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
[^fi]: OurGoldbachProofs/fi-prime-plus-p6. 信源记录 `repo-ourgoldbachproofs-fi-prime-plus-p6`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/fi-prime-plus-p6>
[^liouville]: OurGoldbachProofs/liouville-uniform-shifts. 信源记录 `repo-ourgoldbachproofs-liouville-uniform-shifts`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/liouville-uniform-shifts>
[^fouvry]: OurGoldbachProofs/fouvry-iwaniec-bv-and-artin. 信源记录 `repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin>
[^char2]: OurGoldbachProofs/char2-twin-primes-goldbach. 信源记录 `repo-ourgoldbachproofs-char2-twin-primes-goldbach`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^e811]: OurGoldbachProofs/erdos-811-rainbow-cycle. 信源记录 `repo-ourgoldbachproofs-erdos-811-rainbow-cycle`（B 级 · api 核验 · 记录日期 2026-12-14）. <https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle>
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
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
