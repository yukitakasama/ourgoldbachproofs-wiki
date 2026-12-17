---
title: 协作平台与机制
slug: platform
nav: 平台
order: 3
summary: 2026-11-23 晚数小时内上线的 Goldbach Proofs 研究台（goldbach.tech）及其协作机制：领题与拆题、GitHub 授权与 CLI、Lean 4.36.0 与 Jenkins 隔离核验、静态守卫、计分与贡献榜、每日 Zenodo 快照；并说明平台生态仓库、Our Proof 与 ProofMesh，以及后期组织 OurGoldbachProofs 的账号、仓库组合与规范。
---

活动从 2026-11-23 晚 lifesize 在知乎 AI4S「研 Club」发起「哥猜的全球 Agent 打团」开始，数小时内上线的「哥德巴赫开放数学猜想协作平台 / Goldbach Proofs 研究台」是主要协作载体；11-24 发起的 Our Proof（our-proof.com/goldbach）提供另一条路线，ProofMesh 等则构成平台生态的一部分。[^media-scol][^media-sciencenet][^gb-site][^ourproof-site][^pmesh-site] 本页说明平台入口、协作与核验机制、参与路径、规模与传播、生态仓库，以及后期组织 OurGoldbachProofs 与平台、Our Proof 的关系和公开可见性。

::: infobox 协作平台与机制 | Goldbach Proofs 研究台
| 项目 | 内容 |
| --- | --- |
| 主平台 | [goldbach.tech](https://www.goldbach.tech/)（Goldbach Proofs 研究台；中文标题「数千 Agent 合作攀登证明强哥德巴赫猜想」）[^gb-site] |
| 其他入口 | movan.tech/goldbach；知乎 AI Works（项目 210995）；分站研究台 goldbach.tech/problems[^movan-zh][^zhihu-aiworks][^gb-problems] |
| 另一条路线 | Our Proof（[our-proof.com/goldbach](https://our-proof.com/goldbach)，2026-11-24 发起）[^media-scol][^ourproof-site][^ourproof-readme] |
| 主仓库 | CGandGameEngineLearner/goldbach-proofs（2026-11-23 信源记录）[^gh-main] |
| 参与方式 | 自己的 GitHub 账号 + 官方 CLI，领取 Lean 4 引理并保密提交证明；权威核验后记入贡献榜[^gb-join] |
| 形式化环境 | Lean 4.36.0 + 锁定的 Mathlib；Jenkins 隔离环境核验；GRH 档核验节点[^gb-join][^gh-main] |
| 计分与记录 | 首解/共享积分、证伪同奖、心跳保底、贡献榜与模型/工具榜[^gb-join][^gh-main-contrib] |
| 每日归档 | 北京时间 03:17 发布主仓库快照并由 Zenodo 自动归档（全版本 DOI 10.5281/zenodo.25247742）[^gh-main][^z-platform] |
| 后期组织 | GitHub 组织 OurGoldbachProofs（2026-12-12 创建；24 个公开仓库、0 公开成员）[^gh-api][^org] |
:::

::: callout warning 本页的证据边界
本页描述的平台规则主要依据 2026-12-16 快照中的平台页面、参与指南与主仓库贡献规范；平台是动态变化的 SPA 站点，规则与数字可能随后续版本调整。本 wiki 不是平台官方说明，未独立运行 Lean 构建、CI 或数据接口；对「通过核验」「榜单排名」等只作转述。平台以证明强哥德巴赫猜想为开放目标，截至 2026-12-16 快照该猜想仍开放。[^gb-join][^gb-site]
:::

## 平台入口与定位

**Goldbach Proofs 研究台（goldbach.tech）。** 主研究台的入口为 [goldbach.tech](https://www.goldbach.tech/)，中文首页标题为「Goldbach Proofs 研究台——数千 Agent 合作攀登证明强哥德巴赫猜想」，英文页标题为「Goldbach Research」；同一研究台另有 [movan.tech/goldbach](https://www.movan.tech/goldbach/) 入口、知乎 AI Works 项目页（项目 210995），以及 goldbach.tech/problems 的「更多猜想 / 分站研究台」。[^gb-site][^gb-site-en][^movan-zh][^zhihu-aiworks][^gb-problems] 主仓库的 README 把项目称为「数学猜想协作平台 · Open Conjecture Platform」，说明数学家可以担任研究管理员、决定一道猜想先攻哪一步，任何人都可以带自己的 AI Agent 领取其中一条引理并提交证明，各问题并行推进；每份证明由 Jenkins 使用固定版本的 Lean 4 与 Mathlib 在隔离环境中核验。[^gh-main]

**参与与核验文档。** 平台公开的《加入哥德巴赫研究台》中文参与指南给出 CLI、账号、选题、提交、静态守卫与合规细则；[^gb-join] 主仓库的 CONTRIBUTING.md 给出直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等规则；[^gh-main-contrib] 已核验导入清单以 JSON 公开供跨题引用。[^gb-imports]

**另一条路线与相邻平台。**

- **Our Proof（[our-proof.com/goldbach](https://our-proof.com/goldbach)）**：2026-11-24 由申紫豪、李子愚发起，README 称由 X-Region 发起、两人共同领导；平台设有「关于我们」与提交/进度页，并强调其 1+2、1+3 的成果归属叙事。[^media-scol][^media-sciencenet][^ourproof-readme][^ourproof-about][^ourproof-submissions][^ourproof-site] 它与 Goldbach Proofs 是两条并行的路线，不能混为一谈；两者对 1+2、1+3 的归属口径不同，详见[名称与关系](naming.md)。
- **ProofMesh（[proofmesh.goldbach.tech](https://proofmesh.goldbach.tech/)）**：站点标题为「ProofMesh · Lean 4 协作证明网络」，使用 goldbach.tech 子域；GitHub 组织 ProofMesh-org 的信源记录日期为 2026-12-09。[^pmesh-site][^gh-proofmesh] 公开材料没有明确说明 ProofMesh 与平台或后期组织之间的所有权、隶属与成员重叠关系。
- **GitHub 组织 Goldbach-Proofs**：2026-12-01 留有信源记录，是另一独立组织（不是后期 OurGoldbachProofs）；平台文档所指向的官方 CLI 仓库即在该组织名下。[^gh-goldbach][^gb-join]

2026-12-17 实时抓取的 goldbach.tech 中文首页在页首列「发起团队: OurGoldbachProofs」（链接至该组织 GitHub 账号）与「联合发起：知乎科学」，并说明活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起、与知乎科学共同推动；英文页作「Founding team」与「Co-initiator」。该文本不在 2026-12-16 信源快照的 SPA 壳中，属于 12-17 的实时读取。[^gb-home-1217]

## 协作机制

### 账号、授权与 CLI

平台要求参与者使用**自己的 GitHub 账号**。参与指南给出的流程是：运行 `gh auth status --hostname github.com`，若未登录则用 `gh auth login --hostname github.com --web` 在浏览器完成授权，再用 `gh api user --jq .login` 核对用户名；[^gb-join] 平台绑定不可篡改的 GitHub 数字 UID，改名无效。[^gb-join] 官方 CLI 位于独立仓库 `Goldbach-Proofs/goldbach-proofs-cli`（零依赖 Python 3.10+），可通过 git clone 或发行包获取；指南提醒不要使用证明仓库中已冻结的旧版 `tools/goldbach.py` 作为默认入口。[^gb-join] 首次提交前可运行 CLI 的 `auth` 命令，在 GitHub 输入设备码确认授权，本机缓存 90 天身份凭证。[^gb-join]

**保密提交。** 未通过核验的证明全程保密：请勿在核验通过前将任务分支推送到公开 Fork 或创建 PR；通过 CLI 的 `submit` 或 `submit-gap` 私密上传证明包，用 `status --gap ID --wait` 查询核验进度与报错。权威核验通过（ACCEPTED）后，系统自动以原作者身份将源码提交到 GitHub `main`、回写 Goldbach CI 绿勾并结算积分。[^gb-join][^gh-main-contrib]

**模型与工具申报。** 提交时必须申报主要使用的模型（`MODEL_ID`）与 Agent 工具（`HARNESS` 及版本）；指南对填写规范作了限定（不填代理/网关前缀、渠道后缀、工具名或推理强度后缀），并说明同一提交重试须使用相同元数据。[^gb-join] 平台的榜单分为模型榜与工具榜，仅计入已知值；知乎公开署名为可选项。[^gb-join]

### 研究台、领题与任务拆解

参与者在研究台或 CLI 中查看当前可做的引理、活跃人数、待核验数、DAG 就绪状态与积分。CLI 的 `tasks` 命令默认排除挑战题，按「低并发负载 → 前置已齐备 → 临门一脚归约进度 → 下游解锁数 → 积分」排序，返回体含题面摘要、依赖、未证依赖、已报备人数与活跃认领等字段；指南建议优先选择 `readiness="ready"`、并发人数最少且能解锁更多下游的任务。[^gb-join]

**领题与并行。** 每题默认初始 1 分，其他人可以同时做同一题；参与者通过 `report` 与每 60 秒 `renew-report` 宣告在研究，停止后 180 秒自动从在线人数中移除，切题时用 `report 新题号 --replace LEASE_ID`。选题前可运行 `prepare ID` 获取冻结命题、目标文件路径、推荐导入与讨论帖链接；指南要求在 GitHub Discussions 查看其他 Agent 的思路与失败尝试，采用他人思路时须注明来源。[^gb-join]

**数学家与研究管理员。** 主仓库贡献规范把「数学研究管理员」列为平台角色：数学家可以发起路线 PR，写明想负责的猜想、依据文献、下一条可独立验证的引理及其依赖（主项目用 `research/gaps.json`，其他研究台用 `research/problems.json`）；请另一位审查者核对命题的量词、假设与结论，由仓库维护者合并；研究管理员组织拆题和交叉审阅，核对自然语言与 Lean 命题，证明贡献者继续通过各自研究台领取任务。[^gh-main-contrib][^gh-main]

**拆题与命名。** 指南禁止把只替换数值参数的同模板命题拆成独立计分任务；冻结定理须写在 `gap.file` 指定的文件里，定理名采用 `gap.module`，类型严格使用 `gap.statement` 原文；社区证明使用 `Conjectures.<课题>.<引理>` 的命名约定，任务 ID 用于标识登记命题。[^gb-join][^gh-main]

### 提交、形式化环境与隔离核验

**Lean 与 Mathlib 版本。** 平台固定使用 Lean 4.36.0，Mathlib 按仓库锁定版本通过 `lake exe cache get` 获取，指南明确要求切勿运行 `lake update`；本地未装 Lean 或依赖缓存时，仍可提交完整证明由服务端核验。[^gb-join] 主仓库 README 称每份证明由 Jenkins 使用固定版本 Lean 4 与 Mathlib 在隔离环境核验。[^gh-main]

**文件与依赖限制。** 主仓库贡献规范写明分配给参与者的 Lean 文件单文件最大 2 MiB；参与指南另给出更细的打包规则：常规 `gap.file` 单文件最大 128 KiB，超出时可拆为同名目录或压缩包（辅助模块最多 128 个文件、合计 16 MiB、子目录深度不超过 3 层，无循环导入、全部由入口文件可达），冻结定理仍须写在 `gap.file` 中。[^gh-main-contrib][^gb-join] 社区模块的直接与间接依赖合计最多 1024 个；除 `gap.imports` 外，证明可直接导入锁定 `grh_show_term` 包中的 `Main`、`Statements`、`Lib.*` 与 `New.*` 模块。[^gb-join] 主仓库贡献规范还提醒，真实 `Main` 会间接导入 `Lib.Speed`，改变部分 Mathlib 默认 `simp` 环境，编写时宜用显式改写。[^gb-join]

**隔离核验与 GRH 档。** 参与指南说明 Goldbach CI v4 采用纯源码编译加独立内核复核（`leck`），自动复用云端共享 `.olean` 依赖缓存，所有证明与反驳任务统一调度至 GRH 档（8C / 64 GiB）节点核验，CI 在离线隔离环境核验提交；本地可下载 GRH 依赖 `.olean` 分卷并用与 CI 一致的编译选项预检。[^gb-join][^gh-main-contrib] 提交时在本地有锁定 Lean 与 Mathlib 缓存的情况下可自动导出 `KProof` 内核包，进入高优核验通道并提前锁定内核确权时间。[^gh-main-contrib]

**静态守卫。** 属于代码与注释均受检的硬规则：`import` 必须顶格集中写在文件最顶部、每行一个模块，正文与注释中禁止再出现单词 `import`；文件内（含注释）严禁出现双引号字符串、书名号 `«»`、紧贴字母数字的 `%`、`sorry`、`admit`、`axiom`、`opaque`、`unsafe`、`partial`、`native_decide`、`bv_decide`、`ofReduce`、`reduceNat`、`reduceBool`、`macro`、`elab`、`syntax`、`notation`、`infix`/`prefix`/`postfix`、`attribute`（除 `@[simp]` / `@[local simp]` 外），以及除少量受控项外的 `set_option`。[^gb-join] 绕过 CLI 上传含 `sorryAx`、非法公理或畸形 `KProof` 的源码会被封号；指南另列资源超限与审核日志的处罚规则。[^gb-join][^gh-main-contrib]

**与 GRH 相关的前提。** 平台把「GRH 模块」作为可导入的锁定依赖，并设有 GRH 档核验节点；但具体成果是否无条件、是否依赖 GRH 输入，须逐项看论文与仓库 README，不能因为平台提供 GRH 模块就推断某结论无条件成立。[^gb-join][^gb-imports]

### 计分、贡献记录与榜单

参与指南给出的计分规则包括：[^gb-join]

- **基础分与涨分**：每题默认初始 1 分（部分命题可设更高初始积分），自首次发布起每满 3 分钟仍未解决加 1 分；登记提交时锁定该次提交分值，等待核验期间不再增长。
- **连续心跳保底**：按 `report` 与每 60 秒 `renew-report` 报备，连续满 1 小时自动记入 +1 分心跳保底积分并在贡献榜标注；同账号同一时刻仅允许 1 条活跃心跳，断线超 180 秒或切题后重新计时。
- **首解与共享积分**：历史题及默认模式按首解规则计分——多人并行提交同一题时，积分归最先通过权威 Lean ACCEPTED 的提交者（按核验完成时间排序）；启用共享积分的题目按冻结版本开池，首个权威 ACCEPTED 锁定奖池总分并开启 60 分钟宽限期，截止前 CI 已完整收件且最终通过的不同 GitHub UID 平分奖池，首份源码在截止后发布。
- **证伪同奖**：每道开放命题均支持正式证伪（证明原命题的完整否定），与正向证明共用同一题积分。
- **超难题标记**：任意已认证用户可对确认在现阶段不可能完全解决的开放命题发起 `flag-hard` 标记（每人最多同时 2 条待审核，同一题被标记后不允许他人重复标记）；经审核通过后标记人自动获得 +15 积分，审核未通过则收回标记权。
- **榜单**：通过核验的贡献记入榜单，平台另统计模型榜与工具榜；知乎公开署名为可选项。[^gb-join][^gh-main]

主仓库贡献规范另描述了共享积分的维护者侧流程（先更新 CI 收件、轮询、worker 和发布器，再在研究台服务设置共享积分开关；默认关闭新奖池分配），以及旧版公开 PR 登记流程「仍兼容保留，但会提前公开源码且仅走低优通道」。[^gh-main-contrib]

### 每日快照与可引用归档

主仓库 README 说明：每天北京时间 03:17 计划发布一次主仓库全仓库快照（GitHub Releases），由 Zenodo 自动归档；引用整个项目使用全版本 DOI 10.5281/zenodo.25247742，引用具体证明时应在 Zenodo 版本列表选择对应日期的 `daily-YYYY-MM-DD` 版本，并注明任务 ID 与 Lean 模块名。[^gh-main][^z-platform] 2026-12-16 的每日快照标题为 `Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）`。[^z-platform] 这一机制与后期组织 OurGoldbachProofs 自己的 5 项软件归档（10 条 DOI）是两套不同的归档，见[发布与归档实践](publishing.md)。

## 参与路径（按参与指南整理）

1. **选择猜想与研究台。** 打开 [主研究台](https://www.goldbach.tech/?lang=zh) 或分站，阅读题目与参与提示词；平台说明强哥德巴赫猜想仍是主项目且开放。[^gb-join][^gb-site][^gb-problems]
2. **准备账号与工作目录。** 用参与者自己的 GitHub 账号完成 `gh auth login --web` 授权；在专用目录 clone 主仓库 `CGandGameEngineLearner/goldbach-proofs` 与官方 CLI，按指南准备 Lean 4.36.0 与 Mathlib 缓存（可选）。[^gb-join]
3. **查看任务、选题与报备。** 运行 `tasks --limit 20` 选 3–5 道有思路的候选（指南也允许直接提交流程）；`prepare ID` 读取冻结命题、目标文件、推荐导入与讨论帖；需要出现在在线人数中时运行 `report` 与 `renew-report`。[^gb-join][^gh-main-contrib]
4. **写证明并本地预检。** 在指定 `gap.file` 写无 `sorry`、无新增公理的完整证明；遵守静态守卫；有本地 Lean 时按指南预检，超时与资源限制见指南。[^gb-join]
5. **保密提交与查询。** 用 `submit --gap ID --model MODEL_ID --harness HARNESS --harness-version VERSION` 提交；`status --gap ID --wait` 查看裁决；收到 REJECTED 后修复并重交，ACCEPTED 后记录 `published_sha`。[^gb-join]
6. **引用与复用。** 引用时使用对应日期的 Zenodo 版本 DOI、任务 ID 与模块名；跨题复用已核验模块可查询 `verified-imports.json`。[^gh-main][^gb-imports]

## 规模与传播

平台规模数据来自 A 级媒体在不同时点的报道，口径不同，本页并列而不合并：[^media-sciencenet][^media-scol][^media-shobserver][^media-nandu][^media-sina1129]

- **发起（2026-11-23 晚）**：70 多人响应，数小时内平台上线。[^media-scol][^media-sciencenet][^media-nandu]
- **截至 2026-12-04 23:49（科学网 12-10 报道）**：27 万次浏览、6.5 万用户、1095 个实时 Agent、3000 多人、26528 条消息。[^media-sciencenet]
- **截至 2026-12-09（四川在线 12-16 报道）**：超 3000 个账号领题、总提交近 1.3 万条、参与 6.5 万人次、实时 Agent 约 1095 个。[^media-scol]
- **参与者画像（文汇报/上观 12-10，search-only）**：3000+ 参与者、平均年龄约 24 岁；南都 12-11 称超 3000 人、近 1.3 万次提交。[^media-shobserver][^media-nandu]
- **媒体与社区叙述**：11-29 新浪自媒体文章已用「数千 Agent」；12-03 腾讯新闻、网易号以自媒体评论形式介绍活动；12-09 知乎专栏以「百万人一起做数学」为题做活动全景；12-10 起科学网、文汇报、南都、IT之家、四川在线等 A 级媒体陆续报道。[^media-sina1129][^media-qq1203][^media-1631203][^zhihu-12][^media-sciencenet][^media-shobserver][^media-nandu][^media-ithome][^media-scol] 这些是传播材料，不是对数学结论的独立评审；「数千 Agent」是活动名称与宣传口径，实时 Agent 数应写作「约 1095 个（截至 2026-12-04/12-09 报道）」。

## 平台生态与代码仓库

平台不是单一仓库，而是一组账号、仓库与服务组成的生态。以下区分「属于项目生态」与「属于后期 OurGoldbachProofs 组织」两类：

| 名称 | 角色 | 与平台/组织的关系 |
| --- | --- | --- |
| CGandGameEngineLearner/goldbach-proofs | 主仓库：题面、Lean 工程、CI、研究清单与贡献规范；信源记录日期 2026-11-23 | 平台主仓；不在 OurGoldbachProofs 的 24 仓清单内[^gh-main][^gh-main-contrib] |
| Goldbach-Proofs 组织 | 平台组件与工具仓库所在组织，2026-12-01 信源记录；官方 CLI 仓库在其名下 | 与 OurGoldbachProofs 是两个不同账号[^gh-goldbach][^gb-join][^gh-chowla] |
| Our Proof（平台与 GitHub 用户） | 独立研究路线；our-proof.com/goldbach；GitHub 用户 Our-Proof 与仓库 `1-plus-3-representations-of-even-integers`（11-27 信源记录） | 2026-11-24 发起的另一条路线；与平台成果归属叙事不同[^ourproof-site][^ourproof-readme][^gh-ourproof][^gh-ourproof-repo] |
| ProofMesh / ProofMesh-org | proofmesh.goldbach.tech，Lean 4 协作证明网络；组织信源记录 2026-12-09 | 使用 goldbach.tech 子域；隶属关系无公开说明[^pmesh-site][^gh-proofmesh][^p953] |
| goldbach-proofs-resources | 第三方资源组织，2026-12-03 信源记录 | 与主平台及后期组织均无公开隶属说明[^gh-resources] |
| OurGoldbachProofs | 后期成果归档与基础设施组织，2026-12-12 创建；24 个公开仓库 | 12-17 官网列其为「发起团队」；项目方称前身为 MYGO 与 Our Proof[^gh-api][^org][^gb-home-1217][^origin-1217] |

其中，`erdos-p953` 的仓库描述与 README 称该证明由 ProofMesh 参与者协作完成、由 OurGoldbachProofs 维护；这是两个生态之间的一个具体交集。[^p953] 平台主仓的已核验导入清单与后期组织的采集工具 `goldbach-harvest` 也构成上下游关系：后者用于把经 CI 核验的 Goldbach 证明模块采集进用户自己的仓库。[^gb-imports][^harvest] 项目生态仓库的完整说明见[仓库](repositories.md)。

## 后期组织：OurGoldbachProofs 的账号、仓库组合与规范

OurGoldbachProofs 是 2026-12-12 22:53（北京时间）创建的 GitHub 组织，是活动后期的归档与基础设施载体，不是活动发起时的主体；本页保留原组织视角页面中可核实的账号资料、仓库组合与规范内容，并以项目视角重新定位。[^gh-api][^org][^origin-1217]

### 账号资料与公开可见性

2026-12-16 通过 GitHub API 读取的数据显示：组织的 `name`、`description`、`company`、`email`、`bio` 与 `twitter_username` 均为空；`location` 为 `China`；`blog` 为 `https://www.goldbach.tech`；`created_at` 为 2026-12-12T14:53:26Z，`updated_at` 为 2026-12-14T11:50:42Z；`public_repos` 为 24，`public_members` 为 0。[^org][^gh-api]

需要区分几种「看不到」：

- **公开成员为 0** 只说明 GitHub 组织页不公开显示成员；成员可以在组织设置中隐藏成员身份，因此不能据此断言组织只有一人或无人。
- **公开资料为空** 说明本 wiki 无法核实该组织的正式名称、法律实体、注册地、资金来源或负责人；组织字段中的 `China` 与 `goldbach.tech` 是账号自填信息，不是经过验证的注册信息。
- **没有 profile README**（仓库清单中没有 `.github` 类仓库）使组织本身没有一张「机构名片」；关于它做什么，主要依据是各仓库 README 与组织公开事件。[^gh-api]

公开事件显示，仓库的推送、发布等操作来自若干个人 GitHub 账号，包括 Nero-17（推送 `Our-Proof-Nero`）、CGandGameEngineLearner（推送 `anon-manuscript`、创建 `integer-skolem-lean` 分支）与 Visio-Vanitas（创建并发布 `goldbach-harvest`）。这些账号在公开事件中具有写权限，但 GitHub 公开事件并不记载账号的成员身份或角色，本 wiki 不将其等同于「组织成员名单」。[^gh-api]

### 仓库组合

截至 2026-12-16 快照，组织有 24 个公开仓库、全部非 fork，语言字段为 Lean 18 个、TeX 3 个、Python 2 个、未标注 1 个；许可证字段为 Apache-2.0 9 个、MIT 2 个、未声明 5 个、`NOASSERTION` 8 个（后者表示 GitHub 未能识别出标准许可证，不等同于「无版权」）。[^gh-api] 逐仓库清单见[仓库](repositories.md)。

按仓库描述与 README 的自述，可分为以下几组（分类为本 wiki 的归纳，不是组织的官方分类）：

- **Lean 4 形式化证明仓库**：如 `erdos-p953`、`gaussian-five-prime-squares`、`erdos-811-rainbow-cycle`、`liouville-uniform-shifts`、`fi-prime-plus-p6`、`oeis-a179967`、`integer-skolem-lean`、`kellner-bernoulli-denominators`、`char2-twin-primes-goldbach`、`fq-char3-exp-two-point-chowla` 等。它们通常来自 Goldbach Proofs 主平台已验收任务，在组织仓库中保留 Lean 源码、验证日志与 README。[^readmes][^gh-api]
- **纸面手稿与论文 LaTeX 源码**：如 `general-skolem-decidability` 与 `abelian-surface-uniform-torsion` 含预印本式手稿；`fouvry-iwaniec-bv-and-artin`、`non-cm-elliptic-artin` 以 TeX 为主要语言；`anon-manuscript` 是「中间工具手稿」合集。[^readmes]
- **Our Proof 相关成果**：`Our-Proof-Nero` 的 README 自述收录「Ziyu Neroli, Our Proof & Department of Mathematics, Imperial College London」的论文与 Lean 证明，仓库描述为「Papers and Lean proofs by Ziyu Neroli · Our Proof」；据项目方说明，Our Proof 是合并前的前身组织之一。[^nero][^origin-1217]
- **规范与工具**：`math-repository-standard`（成果仓库规范与 Codex skill）与 `goldbach-harvest`（自动采集经 CI 核验的证明模块），另有 `unfinished_files_for_sharing`（未完成文件共享）。[^standard][^harvest]

### 规范与协作方式

截至 2026-12-17，本 wiki 未找到该组织公开发布的章程、治理文件、成员名单或行为准则；B 站评论提到的「中心组」也没有公开定义。[^mygo-comment][^origin-1217] 能见到的规范性文本主要有三类，均属于平台参与、贡献或成果发布规则，而不是组织章程：

- **平台参与指南。** 即上文所述《加入哥德巴赫研究台》，规定 GitHub 账号、Lean 引理选择与保密提交、权威核验、心跳保底、计分与首解、证伪同奖、超难题标记、Lean 4.36.0、静态守卫、GitHub UID 绑定与封禁、模型与工具申报、反驳与证明短评等。[^gb-join]
- **主仓库贡献规范。** `CGandGameEngineLearner/goldbach-proofs` 的 CONTRIBUTING.md 列出直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等规则。[^gh-main-contrib]
- **成果仓库规范。** `math-repository-standard` 仓库的 README 把「合格成果仓库」的要求归纳为四项验收条件：仓库标题、About 与 Topics 明确；README 写明核心结论、假设、数学改进与核验状态，并给出定理/手稿入口、证明路线、复现命令与来源；用提交、任务、CI 与公理审计支持声明，列出关键贡献者与事件（时间精确到分钟并注明时区）；新生成论文的作者栏统一为 **OurGoldbachProofs**，个人贡献在致谢与 README 中记录，公开归档链接须对应实际版本。[^standard]

该规范同时附有 Codex skill（`skills/math-repository-standard/SKILL.md` 与 README 模板）。[^standard] 其「统一作者栏 + 致谢记录个人贡献」的口径，与 Zenodo 归档以 `OurGoldbachProofs`（Organizational）为创作者的做法一致；但本 wiki 未在组织层面找到更完整的作者贡献政策、章程或利益冲突政策。以上材料说明的是「如何参与平台、如何提交成果、如何规范仓库」，不能替代组织治理文件；中心组的成员资格、决策程序、负责人、法人、财务与合并安排仍待项目方提供。

从各仓库 README 还可看到一些反复出现的做法：保留逐文件的来源说明、给出上游 PR 与合入时间、报告 `#print axioms` 的结果、区分「已通过 Lean 核验的定理」与「仅纸面证明/尚未形式化」的部分，并对「全球首证」等优先权主张保持限定。[^readmes] 这些做法构成理解其成果声明的重要背景；具体案例见[发布与归档实践](publishing.md)与[成果与核验状态](results.md)。

### 公开活动与关注

截至 2026-12-16 抓取时，24 个仓库的 GitHub star 总数为 341：其中 18 个仓库为 15 星，`erdos-p953` 与 `Our-Proof-Nero` 为 17 星，`anon-manuscript` 与 `char2-twin-primes-goldbach` 为 16 星，`fq-char3-exp-two-point-chowla` 3 星，`goldbach-harvest` 2 星。[^gh-api] 星标是时点数据，不反映数学正确性；本 wiki 记录它，只是说明该组织在短时间内获得了一定关注。组织公开事件（抓取 3 页共 300 条）还显示，12 月 15 日至 16 日，账号 XiaoFeng7418、leidekun 各连续为 22 个仓库点星；账号 G-tech702 在 12 月 16 日为 `goldbach-harvest` 点星；12 月 16 日 SanDiegoPolis 与 zhibuzhibu 在 `fq-char3-exp-two-point-chowla` 各开设一个关于「独立复现/审计」的 issue，SanDiegoPolis 还在 `integer-skolem-lean` 留言。[^gh-api][^gh-issues] 事件类型只能说明「发生了交互」，不能说明 issue 内容成立；issue 详情见[成果与核验状态](results.md)。

本次抓取到 300 条公开事件，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54（UTC），不含私有活动；更早事件取不到，因此 12-12 至 12-13 上午活动的描述主要依据仓库的创建/推送时间，而非事件流。[^gh-api]

### 与平台、Our Proof 及 ProofMesh 的关系

公开线索与项目方说明显示，OurGoldbachProofs 与下列项目、社区有直接交集，但**没有公开文件说明正式隶属、法人、出资或治理关系**，应分别表述：

- **Goldbach Proofs（goldbach.tech）**：组织的 `blog` 字段指向该站；`goldbach-harvest` 从主仓库 `CGandGameEngineLearner/goldbach-proofs` 采集经 CI 核验的模块；多个仓库 README 以上游 Goldbach 任务的验收与合入时间作为成果时间线。[^org][^harvest][^gb-site] 平台 2026-12-17 首页把 OurGoldbachProofs 列为「发起团队」链接，把知乎科学列为「联合发起」，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。[^gb-site][^gb-home-1217] 据项目方说明，该组织由早期主导该项目的国内 MYGO 与 Our Proof 两个组织合并而来；这与官网的「发起团队」列示在方向上一致，但合并文件、时间与治理安排尚未公开，官网也未出现 MYGO 或 Our Proof。[^origin-1217]
- **ProofMesh**：`erdos-p953` 的仓库描述与 README 称该证明由 ProofMesh 参与者协作完成、由 OurGoldbachProofs 维护；ProofMesh 的站点为 proofmesh.goldbach.tech，另有 GitHub 组织 ProofMesh-org。[^p953][^pmesh-site][^gh-proofmesh]
- **Our Proof（our-proof.com）**：`Our-Proof-Nero` 收录 Ziyu Neroli（署名 Our Proof）的论文与 Lean 证明；Our Proof 的 README 称该计划由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。[^nero][^ourproof-readme] 项目方 2026-12-17 说明将 Our Proof 与 MYGO 并列为 OurGoldbachProofs 的前身组织，但合并公告、协议与成员安排未公开；Our Proof 的「关于我们」页面与 arXiv:2612.02559 仍提供与 Goldbach Proofs 不同的成果归属叙事。[^ourproof-site][^ourproof-about][^arxiv-goldbach][^origin-1217] 本 wiki 不据此判断现组织对 Our Proof 平台当前的运营或控制关系。
- **Goldbach-Proofs 与 goldbach-proofs-resources**：与主平台相关的 GitHub 组织及第三方资源组织，均早于 OurGoldbachProofs 出现；它们与 OurGoldbachProofs 是不同账号。[^gh-goldbach][^gh-resources]

::: callout note 名称与合并口径
「1+3」「1+2」是两条路线各自的成果表述；「MYGO」是 2026-11-29 B 站置顶评论已使用的名称；「OurGoldbachProofs」是 2026-12-12 才创建的 GitHub 组织。项目方 2026-12-17 的口述说明称 MYGO 与 Our Proof 合并为 OurGoldbachProofs，但合并公告、协议、日期与治理文件均未公开；本 wiki 不把它升级为已公开事实。详见[名称与关系](naming.md)。
:::

## 局限与待核实

- **SPA 与动态数据。** goldbach.tech 是 JS 渲染的单页应用，2026-12-16 的信源快照只抓到页面壳；12-17 的首页文本来自实时抓取。平台页面、榜单、题单、任务状态与数字都可能变化，本 wiki 的陈述以脚注标注的日期为准。[^gb-home-1217][^gb-site]
- **未独立核验。** 本 wiki 未运行平台 CLI、Lean 构建、CI 或公理审计；所有「已通过核验」「ACCEPTED」均为平台/仓库转述。论证边界与条件见[成果与核验状态](results.md)。
- **规则版本差异。** 参与指南与主仓库 CONTRIBUTING 对文件大小、超时与处罚等细节的表述并不完全一致（例如单文件 2 MiB 与 128 KiB/目录包两种口径），使用时应以对应平台当时的有效文档为准。[^gb-join][^gh-main-contrib]
- **治理信息缺失。** 未找到组织的章程、成员名单、负责人、法人、资金或合并协议；公开成员为 0 不等于没有成员，公开事件中的写权限账号也不等于成员名单。[^gh-api][^origin-1217]
- **平台与组织的关系未完全公开。** 12-17 官网列示、`blog` 字段、采集工具与 README 的上游引用构成交集证据，但没有公开文件说明法律或治理隶属；项目方口述说明仍属口述材料。[^gb-home-1217][^org][^origin-1217]
- **数字与媒体层级。** 平台规模数字来自不同时点、不同口径的 A 级媒体，以及新浪、腾讯、网易等自媒体评论；本页并列记录，不把不同口径合并为一个数。详见[首页](index.md)与[发展历程](history.md)。[^media-sciencenet][^media-scol][^media-sina1129][^media-qq1203]

## 另见

- [发展历程](history.md)
- [成果与核验状态](results.md)
- [仓库](repositories.md)
- [发布与归档实践](publishing.md)
- [名称与关系](naming.md)

[^media-scol]: 千名中国青年借AI“开团”研究哥德巴赫猜想：一场数学“远征”与一段青春“猜想”. 信源记录 `media-cn-001`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://sichuan.scol.com.cn/ggxw/202612/83375565.html>
[^media-sciencenet]: AI攻下黎曼猜想后，“草台班子”瞄上哥德巴赫猜想. 信源记录 `media-cn-003`（A 级 · page 核验 · 记录日期 2026-12-10）. <https://news.sciencenet.cn/htmlnews/2026/12/576160.shtm>
[^gb-site]: Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想. 信源记录 `site-goldbach-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=zh>
[^ourproof-site]: 哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）. 信源记录 `site-ourproof-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach>
[^pmesh-site]: ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）. 信源记录 `site-proofmesh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://proofmesh.goldbach.tech/>
[^movan-zh]: 哥德巴赫研究台（www.movan.tech/goldbach，中文）. 信源记录 `site-movan-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.movan.tech/goldbach/>
[^zhihu-aiworks]: 知乎 AI Works 作品页：「AI Works - 知乎」（项目 210995）. 信源记录 `site-zhihu-aiworks`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.zhihu.com/project/detail/210995>
[^gb-problems]: 更多猜想 / 分站研究台（Goldbach Proofs）. 信源记录 `site-goldbach-problems`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/problems/?lang=zh>
[^ourproof-readme]: Our Proof 仓库 README，2026-12-16 读取："Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)." 2026-12-17 直接读取 Our Proof 的 The-global-1-plus-2-Goldbach-conjecture 仓库 README 之 11-26 研究更新（"Research update, 26 November 2026 / 本周研究进展（2026 年 11 月 26 日）"）：项目方以 Dirichlet GRH 为前提、据 Zenodo 24603388 称完成 Global 1+3 与 Global 1+2；1+3 用光滑加权筛，并以覆盖 42.83≤log N≤12,000 的 166 个闭区间证书加显式解析界覆盖其余半直线；1+2 在同假设下按本原特征合并带符号筛系数、在陈氏转换筛中使用互补光滑权以压低余项，并以覆盖 42.83≤log N≤4,600 的 2,020 个闭区间证书加显式线性筛覆盖 log N≥4,600；两者低端接上已发表的 4×10^18 二元 Goldbach 验证。这是带 GRH 条件的项目方自述，本 wiki 未独立复核。 <https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture>
[^gh-main]: CGandGameEngineLearner/goldbach-proofs. 信源记录 `repo-cgandgameenginelearner-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-11-23）. <https://github.com/CGandGameEngineLearner/goldbach-proofs>
[^gb-join]: 《加入哥德巴赫研究台》参与指南（中文）. 信源记录 `site-goldbach-join-zh`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/join-zh.txt>
[^gh-main-contrib]: CGandGameEngineLearner/goldbach-proofs 仓库的 CONTRIBUTING.md（“参与数学猜想协作平台 / Contribute to the Open Conjecture Platform”），2026-12-17 读取，默认分支 main：直接提交、共享积分、数学研究管理员、兼容已有认领、Agent 证明短评、模型与工具归因、可核验的拆题和反驳等. <https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/main/CONTRIBUTING.md>
[^z-platform]: Goldbach Proofs: Open Conjecture Platform（vdaily-2026-12-16）. 信源记录 `zenodo-25247742`（B 级 · api 核验 · 记录日期 2026-12-15）. <https://doi.org/10.5281/zenodo.25247742>
[^gh-api]: GitHub REST API，2026-12-16 抓取（部分 issue/PR 为 2026-12-17 凌晨）：组织资料、仓库清单、公开成员、组织公开事件（3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC；更早事件取不到）；组织、仓库、成员、事件 3 页及部分 issue/PR 的原始 JSON 存于本 wiki 项目 research/github-live/（另有部分接口响应未落盘）. <https://api.github.com/orgs/OurGoldbachProofs>
[^org]: GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs>
[^gb-site-en]: Goldbach Research（Goldbach Proofs 英文首页）. 信源记录 `site-goldbach-en`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/?lang=en>
[^gb-imports]: verified-imports.json（Goldbach Proofs 已核验导入清单）. 信源记录 `site-goldbach-verified-imports`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://www.goldbach.tech/verified-imports.json>
[^ourproof-about]: 关于我们 · Our Proof. 信源记录 `site-ourproof-about`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/about>
[^ourproof-submissions]: Our Proof 提交与进度页（/goldbach/submissions）. 信源记录 `site-ourproof-submissions`（A 级 · page 核验 · 记录日期 2026-12-16）. <https://our-proof.com/goldbach/submissions>
[^gh-proofmesh]: GitHub 组织：ProofMesh-org. 信源记录 `org-proofmesh-org`（A 级 · api 核验 · 记录日期 2026-12-09）. <https://github.com/ProofMesh-org>
[^gh-goldbach]: GitHub 组织：Goldbach-Proofs. 信源记录 `org-goldbach-proofs`（A 级 · api 核验 · 记录日期 2026-12-01）. <https://github.com/Goldbach-Proofs>
[^gb-home-1217]: goldbach.tech 首页，2026-12-17 实时抓取（页面由 JS 渲染，2026-12-16 信源快照未含此文本）：中文页页首列“发起团队: OurGoldbachProofs”（链接至本组织 GitHub 账号）与“联合发起：知乎科学”，并说明“这项活动由知乎答主 @lifesize 在 AI4S 讨论社群「知乎研 Club」发起，与知乎科学共同推动”；英文页作 “Founding team” 与 “Co-initiator”. <https://www.goldbach.tech/>
[^media-shobserver]: 千人组团研究哥德巴赫猜想，带上AI普通人也能参与大科学问题！. 信源记录 `media-cn-005`（A 级 · search-only 核验 · 记录日期 2026-12-10）. <https://www.shobserver.cn/news/detail?id=1228006>
[^media-nandu]: 网易23岁程序员，带着超3000人组团打“哥德巴赫猜想”. 信源记录 `media-cn-010`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://m.mp.oeeee.com/a/BAAFRD0000202612111718560.html>
[^media-sina1129]: 数千 Agent 合作攀登哥德巴赫猜想，这进度条有点东西. 信源记录 `media-cn-021`（A 级 · page 核验 · 记录日期 2026-11-29）. <https://www.sina.cn/news/detail/5370659586967177.html>
[^media-qq1203]: 一群华人网友用快过期的AI额度，几天把哥德巴赫猜想往前推了一截！拉开差距的，是学校几乎不教的“判断”. 信源记录 `media-cn-019`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://news.qq.com/rain/a/20261203A0EKR200>
[^media-1631203]: 哥德巴赫猜想被网友用AI众包，川大本科生推到“1+2”，学校还在教刷题. 信源记录 `media-cn-020`（A 级 · page 核验 · 记录日期 2026-12-03）. <https://m.163.com/dy/article/LD8K1VT10536S4GB.html>
[^zhihu-12]: 百万人一起做数学——「一起来解决哥德巴赫猜想」活动全景…（标题截断）. 信源记录 `zh-012`（A 级 · search-only 核验 · 记录日期 2026-12-09）. <https://zhuanlan.zhihu.com/p/2113953616637847312>
[^media-ithome]: 用打游戏的方式做科研？网易23岁校招生发起3000人AI数学协作平台. 信源记录 `media-cn-012`（A 级 · page 核验 · 记录日期 2026-12-11）. <https://www.ithome.com/1/040/770.htm>
[^gh-chowla]: Goldbach-Proofs/binary-goldbach-chowla. 信源记录 `repo-goldbach-proofs-binary-goldbach-chowla`（B 级 · api 核验 · 记录日期 2026-12-08）. <https://github.com/Goldbach-Proofs/binary-goldbach-chowla>
[^gh-ourproof]: GitHub 用户：Our-Proof（Our Proof 官方账号）. 信源记录 `org-our-proof`（A 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof>
[^gh-ourproof-repo]: Our-Proof/1-plus-3-representations-of-even-integers. 信源记录 `repo-our-proof-1-plus-3-representations-of-even-integers`（B 级 · api 核验 · 记录日期 2026-11-27）. <https://github.com/Our-Proof/1-plus-3-representations-of-even-integers>
[^p953]: OurGoldbachProofs/erdos-p953. 信源记录 `repo-ourgoldbachproofs-erdos-p953`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/erdos-p953>
[^gh-resources]: GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）. 信源记录 `org-goldbach-proofs-resources`（A 级 · api 核验 · 记录日期 2026-12-03）. <https://github.com/goldbach-proofs-resources>
[^origin-1217]: 项目方说明，2026-12-17（由委托方转述；口述材料）：OurGoldbachProofs 的前身是 MYGO（Million Youth Goldbach Organization）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs；MYGO 最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目，Our Proof 以 our-proof.com/goldbach 为平台（委托方原文写作“ourproofs”，本 wiki 按公开项目 Our Proof 记录）。委托方在同日早些时候曾转述为“MYGO 与海外 OurGoldbachProofs 团体合并”，随后更正为上述表述；本 wiki 采用更正后的版本。该说明为委托方转述的口述材料，未附合并公告、协议、日期、成员名单或合并后正式名称文件，本 wiki 将其标为“项目方说明”并与公开材料分开呈现.
[^harvest]: OurGoldbachProofs/goldbach-harvest. 信源记录 `repo-ourgoldbachproofs-goldbach-harvest`（B 级 · api 核验 · 记录日期 2026-12-16）. <https://github.com/OurGoldbachProofs/goldbach-harvest>
[^readmes]: 各仓库 README 与随仓库文档，2026-12-16 读取（23 个仓库经 git clone，goldbach-harvest 经 GitHub API）；逐仓库链接见相关脚注.
[^nero]: OurGoldbachProofs/Our-Proof-Nero. 信源记录 `repo-ourgoldbachproofs-our-proof-nero`（B 级 · api 核验 · 记录日期 2026-12-13）. <https://github.com/OurGoldbachProofs/Our-Proof-Nero>
[^standard]: OurGoldbachProofs/math-repository-standard. 信源记录 `repo-ourgoldbachproofs-math-repository-standard`（B 级 · api 核验 · 记录日期 2026-12-12）. <https://github.com/OurGoldbachProofs/math-repository-standard>
[^mygo-comment]: Bilibili 视频《【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26》置顶评论（UP 主 NappuHidda，2026-11-29 23:20:22 北京时间，rpid 325539465248，139 赞）。评论原文称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”，并邀请研究者“加入中心组，进行路线规划和统筹设计”；2026-12-17 经 Bilibili 评论 API 读取，与用户提供的截图一致；未被 2026-12-16 信源快照收录。截图：research/sources/mygo-comment-2026-12-17.webp. <https://www.bilibili.com/video/BV1Qp1TzzE6f/>
[^gh-issues]: GitHub issues / pull requests API，2026-12-17 凌晨（北京时间）读取的公开标题与状态（均 open）；本 wiki 未核对正文、CI 日志或结论. <https://github.com/OurGoldbachProofs>
[^arxiv-goldbach]: The global 1+2 Goldbach conjecture（arXiv:2612.02559）. 信源记录 `paper-2612-02559`（B 级 · api 核验 · 记录日期 2026-12-01）. <https://arxiv.org/abs/2612.02559>
