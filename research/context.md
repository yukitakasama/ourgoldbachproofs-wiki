# OurGoldbachProofs 语境与关系证据档案

**编制**：context-dossier（teammate，共享任务 task-2）  
**完成时间**：2026-12-17（北京时间 UTC+8）  
**引用基准**：sources.json compiled 2026-12-16；所有 registry 引用均为该快照。标注“实时”的 GitHub / DataCite / 页面抓取发生在 2026-12-16 UTC 至 2026-12-17 凌晨（CST）。  
**输出位置**：research/context.md（本文件不改动 goldbach-sources 或其他 teammate 的产物）

## 2026-12-17 第二次修订（前身构成更正）

同日稍后，委托方更正此前转述：**OurGoldbachProofs 的前身是 Our Proof 与 MYGO 两个组织，二者合并为现在的 OurGoldbachProofs 组织**；此前“MYGO 与海外的 OurGoldbachProofs 团体合并”的表述不再采用。Our Proof 以 our-proof.com/goldbach 为平台，其仓库 README 称由 X-Region 发起，由 Zihao Shen（牛津大学）与 Nero Ziyu Li（帝国理工学院）共同领导。合并日期、公告、协议与成员名单仍未公开。

- 本文件 §0、§2.2、§5 及其他旧段落中“与海外的 OurGoldbachProofs 团体合并”“Our Proof 是独立平台、与本组织仅有仓库级联系”等判断，均以本更正为准；正文保留原研究记录，具体表述以 `content/pages/` 修订版与 `origin-1217` 脚注为准。
- 该说明仍为项目方说明（由委托方转述的口述材料）；Our Proof 的平台页面与 README 未提及合并，本 wiki 不据此判断现组织对平台当前的运营或控制关系。

## 2026-12-17 修订说明（名称沿革）

本档案完成于 2026-12-17 凌晨。同日，委托方转述项目方说明：**Million Youth Goldbach Organization（MYGO）** 是最初发起并主导“数千 Agent 合作攀登证明强哥德巴赫猜想”项目的国内组织，后与海外的 OurGoldbachProofs 团体合并为现在的 OurGoldbachProofs 组织；合并日期、公告、协议未公开。公开可核对的早期材料是视频 BV1Qp1TzzE6f 的 UP 主 NappuHidda 于 **2026-11-29 23:20:22（北京时间）** 发布的置顶评论（rpid 325539465248，139 赞），原文自称“这里是Million Youth Goldbach Organization（MYGO）项目组！（没错，我们现在真的叫这个名字了）”；该评论未被 2026-12-16 的 340 条信源记录收录，属于语料缺口。另，**2026-12-17** 抓取的 goldbach.tech 中文首页把 OurGoldbachProofs 列为“发起团队”、知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起、与知乎科学共同推动。因此：

- 本文件 §0 第 2 条、§5 中“MYGO 无信源支持 / 不能当组织名”的旧判断**不再采用**；请以 `content/pages/naming.md`、`organization.md`、`history.md` 的修订版及其脚注（`mygo-comment`、`origin-1217`、`gb-home-1217`）为准。
- 本文件保留原文作为 2026-12-17 凌晨的研究记录；下面对旧段落加注，不重写历史记录。
- 项目方说明为委托方转述的口述材料；B 站评论已通过评论 API 核对原文与时间；合并事实仍缺公告、协议、日期、成员名单等文件。

## 方法与引用约定

1. 全量扫描 **/root/workspace/goldbach-sources/data/sources.json**（330 items + 10 candidates，共 340 条）。含字符串 "OurGoldbachProofs" 的记录 33 条：组织 1 + 仓库 24 + Zenodo 8；candidates 0 条。
2. GitHub REST 实时抓取（2026-12-16 UTC）：org、repos（24）、public_members、events（3 页，共 300 条）、.github 仓库（404）、相关用户/组织、anon-manuscript 与 gaussian 等 repo 的 releases，以及 Goldbach-Proofs / ProofMesh-org / goldbach-proofs-resources 的 public_members。
3. DataCite API 实时查询 creators.name=OurGoldbachProofs（10 条），并读取各对 relatedIdentifiers（HasVersion / IsVersionOf）。**zenodo.org API 在本环境不可达**，Zenodo 侧的元数据以 DataCite 为准。
4. 网页：实时抓取 goldbach.tech、movan.tech/goldbach、hexagonmath.org/2612.02006v1 等；比对本地已有抓取（sources/raw、sources/academic_english/raw、sources/social_video）。
5. 读取本地克隆 README：erdos-p953、Our-Proof-Nero、anon-manuscript 等；读取 bili_views.json 原始视频简介与 eng_search.log。
6. **不编造**：每条事实附 URL 或 registry id / 本地文件路径；推断一律标注“推断”，无证据写“未知”。时间除特别说明均为 UTC。

**必须遵守的引用规则（来自 goldbach-sources/AGENTS.md 与 README）**
- 只引用原始标题与原始 URL；title_en / note_en 是整理者的导航翻译，不得当作原始标题引用。
- tier 描述来源性质，不是真实性分数；verification 描述整理者看到了什么（api/page/search-only/unverified），两者都要报告；本档案中的“实时 api”是本次复核看到的，不等于内容正确。
- 核实基准是 2026-12-16 快照；动态数字写“截至 2026-12-16 快照”，不要说成永远成立。
- candidates（10 条）与 tier D 全部未核实，只能作线索，不能当事实；本档案未使用 candidates。
- 数据/文档 CC BY 4.0（署名 yukitakasama），脚本 MIT；转引时保留署名。

## 0. 速览

- **OurGoldbachProofs 是真实存在的 GitHub 组织**：2026-12-12T14:53:26Z 创建，截至 2026-12-16 有 24 个公开仓库，登记 blog 为 https://www.goldbach.tech，location 为 China；组织 description 为空、无公司字段、无公开成员（public_members 为空）、24 个仓库中没有 .github profile 仓库；实时抓取其 .github 仓库返回 404 → **未发现组织 profile README**。
- **它不是**“Million Youth Goldbach Organization / MYGO”（340 条记录无信源支持）【**2026-12-17 修订**：据项目方说明，MYGO 是本组织前身，两者为先后沿革关系；旧判断系 340 条语料未收录 2026-11-29 评论所致，见顶部修订说明】，也不是 Goldbach-Proofs、ProofMesh-org、goldbach-proofs-resources 或账号 Our-Proof；这些都是 **不同的 GitHub 实体**。公开资料也不足以把它定为已核实的法人实体或“官方机构”。
- **与 Goldbach Proofs 平台**：组织 blog 指向 goldbach.tech；2026-12-17 凌晨实时抓取 goldbach.tech 首页，页面把 github.com/OurGoldbachProofs 放在 “Founding team:” 的链接位置；若干仓库 homepage/README 指向 goldbach.tech、Goldbach-Proofs 仓库或主仓验收 PR；goldbach-harvest 从 CGandGameEngineLearner/goldbach-proofs 导入 CI 验证模块。**但截至快照没有来源明确写“OurGoldbachProofs 是平台官方组织/运营方”**；“Founding team” 是页面措辞，未见进一步解释。
- **与 Our Proof**：组织仓库 Our-Proof-Nero 的说明为 “Papers and Lean proofs by Ziyu Neroli · Our Proof”，README 署名 “Ziyu Neroli / Our Proof & Department of Mathematics, Imperial College London”；Our Proof 平台由 X-Region 发起、由 Zihao Shen（牛津）与 Nero Ziyu Li（帝国理工）联合主导。**据项目方 2026-12-17 第二次说明，Our Proof 是 OurGoldbachProofs 的前身组织之一；但平台页面/README 未提及合并，合并文件未公开；这是仓库级直接联系，也没有来源说 OurGoldbachProofs 是 Our Proof 的官方 GitHub 组织**。
- **与 ProofMesh**：erdos-p953 README 明确 “ProofMesh participants developed the proof collaboratively. OurGoldbachProofs maintains this repository.”；ProofMesh-org 是另一个组织（2026-12-09 创建；proofmesh.goldbach.tech）。**这是项目级协作证据；两个组织之间的组织关系未说明**。
- **信源统计**：registry 当前直接相关 33 条（组织 1 + 仓库 24 + Zenodo 8；A 1 / B 32；全部 verification=api）。DataCite 实时查到 **10 条 Zenodo（5 组概念/版本 DOI 对）**，比 registry 多出 25158371/25158372（“Number Theory Tools and Formal Reductions”，对应 anon-manuscript release v1.0.0）。因此“1 + 24 + 10 = 35”与 **DataCite 口径**吻合；registry 文件本身只有 33 条。“10 条 Zenodo”是 10 个 DOI 记录（5 项成果各 2 条），不是 10 项成果。
- **时间线**：12-12 组织成立并出现首批 4 个仓库（其中 erdos-p953 创建早于组织约 1h34m）；12-13 建 8 个仓库、发布 gaussian 与 anon-manuscript 的 v1.0.0，产生 2 组 Zenodo；12-14 建 10 个仓库、产生 3 组 Zenodo；12-15 建 fq-char3；12-16 发布 goldbach-harvest（v0.1.0→v0.2.0）。
- **媒体**：未发现任何主流媒体报道 OurGoldbachProofs 或其仓库成果。registry 中含该字符串的记录只有上述 33 条（无媒体/社媒条目）；前轮 Bing 检索 "OurGoldbachProofs" 只返回企查查等无关结果。可用的是平台自身页面、GitHub 事件流、以及一条未入 registry 的 Hexagon 页面（提到 char2 仓库，需复核，见第 6 节）。**不得写“被媒体广泛报道”**。
- **归因纪律**：公开成员为 0；事件流中的 Visio-Vanitas、CGandGameEngineLearner、Nero-17、lXiaoSel1 等只能称为“公开事件操作者”，不能称“组织成员/创始人”。仓库中存在第三方 issue 记录的审计失败与条件性结论；不能把 24 个仓库整体写成“全部已验证”。

## 1. 是什么、不是什么

### 1.1 组织公开资料（截至 2026-12-16；GitHub API 实时）

| 字段 | 值 | 证据 |
| --- | --- | --- |
| login / URL | OurGoldbachProofs；https://github.com/OurGoldbachProofs | GitHub org API；org-ourgoldbachproofs（A/api，date 2026-12-12） |
| 组织 id | 368257618 | GitHub org API 实时 |
| created_at | 2026-12-12T14:53:26Z | org API；README:171 记“2026-12-12 创建” |
| updated_at | 2026-12-14T11:50:42Z | org API 实时（字段值；之后新建仓库不一定改它，勿据此判断活动停止） |
| description | 空字符串 | org API 实时 |
| company / email / twitter | null / null / null | org API 实时 |
| blog | https://www.goldbach.tech | org API 实时；见第 2 节 |
| location | China | org API 实时 |
| is_verified | false | org API 实时（未获 GitHub 组织验证标记） |
| followers | 14 | org API 实时 |
| public_repos | 24（截至 2026-12-16） | 最新抓取；本地旧抓取 org_OurGoldbachProofs.json 记为 23；差 1 与 12-16 新建的 goldbach-harvest 相符（推断，不排除抓取时点差异） |
| has_organization_projects | true | org API 实时（公开项目列表未在本档案枚举） |
| public_members | []（0） | org 公开成员 API；org_public_members.json 与 org_members.json 均为 []。注意：公开成员列表为空只说明“没有公开成员”，不等于内部没有成员 |
| profile README | 未发现：24 个仓库无 .github，且 GET /repos/OurGoldbachProofs/.github → 404 | GitHub API 实时（2026-12-16 UTC） |
| 组织简介 / 官网关于页 | 除上述 blog 字段外，无 description、无 profile README、无组织自述页被找到 | 上述 API；goldbach.tech 首页只给出链接，不提供本组织的说明文字 |

**公开成员为 0 的边界**：公开成员 API 返回 []；我们另查了 4 个主要公开操作者的 /users/{u}/orgs，均为 []。相关组织公开成员：Goldbach-Proofs 为 2（Artist-MOBAI、puzi12138），ProofMesh-org 为 0，goldbach-proofs-resources 为 0；这 4 位主要操作者不在任何已查的公开成员名单中。但成员可以设为不公开，因此**“公开成员 0”不能推出“没有成员”，更不能推出谁属于该组织**。

### 1.2 “是 / 不是 / 未证实”清单

**可以是事实的**
- 一个真实存在的 GitHub 组织（见 1.1）；截至 2026-12-16 有 24 个公开仓库。
- 其公开仓库的 README/描述显示：它**维护/归档**若干由不同署名者贡献的证明与论文（详见 1.4）；erdos-p953 README 明确 “OurGoldbachProofs maintains this repository”。
- goldbach.tech 首页在 2026-12-17 凌晨的实时抓取中链接到它，并置于 “Founding team:” 之后（见 2.1）。
- 2026-12-16 事件流中，本组织下有 4 个公开 Release（均在 goldbach-harvest）。

**不能写成事实的**
- **不是 MYGO / Million Youth Goldbach Organization**；340 条记录无任何来源把它当组织名使用（详见第 5 节）。
- **不是 Goldbach-Proofs、ProofMesh-org、goldbach-proofs-resources 或 Our-Proof**；URL、创建时间、仓库数均不同，是不同实体；不得合并叙述。
- 不是已核实的法人/公司/运营主体：GitHub 组织字段无公司信息，无关于页，无注册地（只有 location=China 这一自填地理位置）；公开资料未说明谁运营、由谁出资。
- 不能仅凭名称或链接称其为“Goldbach Proofs 官方 GitHub 组织”或“Our Proof 官方 GitHub 组织”：前者只有首页 “Founding team” 链接与仓库互链，后者只有仓库级署名；都没有 “official” 的明确表述（详见第 2 节）。
- 不能把 24 个仓库的证明全部概括为“已通过 Lean 验证/已获数学界认可”：Zenodo 25158371 自述 “Some proofs are partial or conditional”；仓库公开 issue 记录过审计失败；部分结果是条件性的（见 3.3、4.3）。
- 不能把 2026-12-12 之前创建的 erdos-p953 写成“组织于 12-12 13:19:43 创建”；该仓库创建时间早于组织创建（见 1.3）。
- 不能推断任何具体个人是该组织成员/创始人；不能把 UP 主/视频里的“千早爱音”等昵称当作成员身份或组织名。

### 1.3 公开事件流能核实什么（不能核实什么）

GitHub 组织公开事件 API 抓取结果（实时，2026-12-16 UTC）：
- 3 页 × 100 = **300 条**，时间范围 **2026-12-13T09:19:53Z 至 2026-12-16T14:51:54Z**。
- 类型统计：WatchEvent 227、PushEvent 44、CreateEvent 9、IssuesEvent 7、ForkEvent 6、ReleaseEvent 4、PullRequestEvent 2、IssueCommentEvent 1。
- 操作者（全部事件）：CGandGameEngineLearner 32、Visio-Vanitas 13、Nero-17 6、lXiaoSel1 5、429349613 1；其余是外部围观/互动账号（G-tech702、XiaoFeng7418、leidekun、wangyekai871242120-ai、Cyarcaea、yazhanzhong、Allylether、ambersigh7、AKAK0、StrockLee、GWDx、WowQAQ、ElixirTradingSystem、SanDiegoPolis、zhibuzhibu、qianshan-stel-dev 等）。
- **边界**：300 条上限使 12-13T09:19:53Z 之前的事件不可见（不是“没有事件”）；因此 12-12 与 12-13 早上更早的建仓/推送动作无法从事件流看到。actor 是公开动作的账号，不等于组织成员（公开成员为 0）。

| 账号 | 事件流中可核实的公开动作 | 公开资料（GitHub 用户 API / 实时） | 不能推出 |
| --- | --- | --- | --- |
| CGandGameEngineLearner | 32 次事件；27 次 Push；CreateEvent 5 个（erdos-811、liouville、fi-prime、oeis、integer-skolem） | name=lifesize；blog=https://mono.cards/lifesize；创建 2022-04-17；38 个公开仓库；/users/{u}/orgs=[]；同时是 CGandGameEngineLearner/goldbach-proofs 主仓所有者 | 不是公开成员；不能因为主仓归其所有就称其为组织创始人 |
| Visio-Vanitas | 13 次事件；CreateEvent 2 个（abelian、goldbach-harvest）；7 次 Push；4 个 ReleaseEvent | name=Chihaya Anon；company 字段为 “It's MyGO!!!!!”；bio 为日文；创建 2026-04-14；46 个公开仓库；orgs=[] | 个人资料里的动画梗公司字段不是组织名证据；不是公开成员，也不能确认与视频 UP 主为同一人 |
| Nero-17 | 6 次 Push（全部指向 Our-Proof-Nero：12-13 11:09/15:29，12-14 09:12/09:16/09:24/19:36） | name=null；创建 2025-06-02；22 个公开仓库；orgs=[] | 无公开资料确认其为 “Nero Ziyu Li / Ziyu Neroli” 本人；不能据此认定成员 |
| lXiaoSel1 | 5 次事件；3 次 Push（unfinished_files_for_sharing）；CreateEvent 2 个（adjacent、moving-shift） | name=XD；bio=AI4Math AI4APP；创建 2026-02-20；15 个公开仓库；orgs=[] | 不是公开成员 |
| 429349613 | 1 次 Push（char2-twin-primes-goldbach，12-14 09:42Z） | name=xiaodu121；创建 2020-08-09；6 个公开仓库；char2 homepage 指向其 429349613/fq-char2-superpoly-chowla release | 不是公开成员；是外部 release 的账号 |

**erdos-p953 早于组织**：仓库 created_at 2026-12-12T13:19:43Z，组织 created_at 2026-12-12T14:53:26Z，相差约 1 小时 34 分；README 引用 archive-2026-12-12 分支与 commit 34249b7。GitHub 的 created_at 在仓库转移后通常保留，但本档案没有找到转移记录。**结论：事实是“早于组织创建”；是否由个人/其他账号创建后转入——未知，勿写成组织创建。** 首条可见事件已是 12-13 09:19:53Z。

**星标解释**：每个仓库 15–17 星；事件流显示 227/300 是 WatchEvent，约 12 个账号各自连续给 22–24 个仓库点星。这能解释星标数的来源结构，但不能推出组织影响力大小，也不构成质量判断。用 “★” 时建议注明“截至 2026-12-16 实时抓取”。

### 1.4 仓库内容与署名：它是“维护/归档”角色，不是“所有成果的作者”

按仓库说明/README 的公开署名（均有出处的短引；括号内为出处类型）：
- **erdos-p953**：README “ProofMesh participants developed the proof collaboratively. OurGoldbachProofs maintains this repository.”；并设 “ProofMesh contributors” 一节，写 “ProofMesh participants split the proof into closed subgoals, verified them and assembled a single Lean file. The Goldbach submission account represents the collective effort.” 仓库自述在 Lean 4 证明 Erdős #953 的下界（与 Chojecki 上界合并得阶 Θ(√R)），并与 goldbach-proofs 的验收 PR 关联；未由本档案独立重建验证。
- **gaussian-five-prime-squares**：Zenodo 25156354 描述称 “the proof contributed by nnzphy … The 89 proof modules were rebuilt on Linux”。
- **oeis-a179967**：Zenodo 25181630 描述称包含 “the upstream proof by kingsznhone”。
- **integer-skolem-lean**：Zenodo 25181671 描述称 “The upstream proofs are by quietsmile and a-cold-bird with community dependencies”；且 “The archive does not cover the complexity or positivity results in the companion manuscript”。
- **kellner-bernoulli-denominators**：Zenodo 25181723 描述称含 “the upstream proof by zhupengshao-star, the Schoenfeld estimate and the Lean GRH dependency”；并说 “An earlier paper reports the same solution set (Hexagon 2612.00232v1)”。
- **char2-twin-primes-goldbach**：repo homepage 指向 429349613/fq-char2-superpoly-chowla 的 v1.0.0 release；Hexagon 页面（未入 registry，见第 6 节）称本组织仓库为 “minimal transitive extraction”。（外部 release → 本组织仓库的搬运/抽取关系，细节未在 registry 中登记。）
- **Our-Proof-Nero**：README 开头 “Ziyu Neroli / Our Proof & Department of Mathematics, Imperial College London, United Kingdom”；仓库说明 “Papers and Lean proofs by Ziyu Neroli · Our Proof”；含论文 PDF 与 Lean 源码目录（Erdős 问题 6 项 + 若干猜想）。
- **anon-manuscript（及其 Zenodo 25158371/72）**：Zenodo 描述称 “OurGoldbachProofs archives 20 research projects in number theory and arithmetic geometry … Each project documents its assumptions, attribution and formalization status. Some proofs are partial or conditional.”
- **其余仓库**：本档案未逐一核对 README 的贡献者署名；“归档/维护者”不等于每个结果的原始证明者。
- **数量提醒**：“20 research projects” 是 Zenodo 25158371 对 anon-manuscript 归档的描述，不是组织公开仓库总数（24）；也不能把 24 个仓库等同于 24 个已解决数学问题。基于仓库名/说明的粗略观察是：以数论/算术几何问题仓库为主，另有说明仓库（math-repository-standard）、归档（anon-manuscript）、harvest 工具（goldbach-harvest）与个人文集（Our-Proof-Nero）——这是编辑观察，非官方分类。

## 2. 与三个生态的关系

### 2.1 Goldbach Proofs / goldbach.tech

**有直接证据的**
1. 组织 blog 字段为 https://www.goldbach.tech（GitHub org API；org-ourgoldbachproofs）。这是组织自己登记的外部链接。
2. **2026-12-17 凌晨（CST）实时抓取** https://www.goldbach.tech/：页面出现 “Founding team:” 后接指向 https://github.com/OurGoldbachProofs 的链接（链接文本为空，显示为图标），随后是 “Co-initiator:” 与知乎科学（Zhihu Science）标识。抓到的仍是英文首页（题名 “Goldbach's Conjecture”），页面同时含 join/CLI 说明。**该文本不在 registry 的 12-16 快照记录中**（site-goldbach-zh 的 note 说明页面是 SPA 壳、正文由 JS 渲染；本地快照的 site_bundle.js 中 “OurGoldbachProofs” 出现 0 次）——所以引用时必须标“2026-12-17 实时抓取/12-16 UTC”，不能写成“12-16 快照记录显示”。
3. 仓库层面的互链（GitHub API 实时，2026-12-16）：
   - vilenkin-dirichlet-pairing 的 homepage 指向 goldbach.tech 的 lemma L-goldbach-vdp-digit-pairing-master；
   - thomas-fermi-choquard-uniqueness 的 homepage 指向 goldbach.tech/problems/tfc/ 的 lemma L-tfc-universal-uniqueness；
   - adjacent-divisor-ratio、moving-shift-erdos-kac 的 homepage 指向 Goldbach-Proofs/two-point-local-limit-notes 的两个中文页；
   - char2-twin-primes-goldbach 的 homepage 指向 429349613 的 release（非 goldbach.tech）；
   - erdos-p953 的 README 链接验收 PR https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/10137；
   - goldbach-harvest 的 README 说明从 CGandGameEngineLearner/goldbach-proofs 导入 CI-verified 模块，示例命令 onboard inventory --org OurGoldbachProofs；MIT 许可。
4. 环境里保存的 **repo_list.json** 列出 24 个 OurGoldbachProofs 仓库、11 个 Goldbach-Proofs 仓库、4 个 ProofMesh-org 仓库与 CGandGameEngineLearner/goldbach-proofs（本地：sources/academic_english/raw/repo_list.json）。**该文件的抓取 URL/生成者未在现有脚本中找到**，因此只能作“平台相关清单”的旁证，不能单独当官方声明。
5. 主仓与组织：主仓为 CGandGameEngineLearner/goldbach-proofs（registry A/api，date 2026-11-23）。goldbach.tech 快照的前端 bundle 链接了它和 Goldbach-Proofs/goldbach-proofs-cli（movan 页文本称后者为官方 CLI）；这证明平台与该仓库/组织有公开链接，但不证明 OurGoldbachProofs 与 Goldbach-Proofs 是同一实体。
6. 搜索摘要显示 goldbach.tech 有页面文字 “The OurGoldbachProofs community reports on twin primes and strong binary Goldbach for polynomials over finite fields of characteristic two …” ——**我直接抓取首页 HTML 未能复现该句**（可能在其他页面/缓存）；在复核前只能作为“检索摘要线索”，不要写进事实段。

**仅为合理关联 / 公开资料未说明的**
- “OurGoldbachProofs 是 Goldbach Proofs 的官方 GitHub 组织/运营方”：无明确来源。更稳的写法是：“goldbach.tech 首页把 OurGoldbachProofs 链接为 Founding team；该组织 blog 指向 goldbach.tech，多个仓库与平台页面/主仓验收流程相连。”
- “同一批人运营这两个平台/组织”：公开事件显示 CGandGameEngineLearner 同时是主仓所有者并在本组织建仓/推送，Visio-Vanitas 也在本组织建仓/发布；但没有公开成员或来源说明其角色。**只能写公开动作，不能写成员/创始人。**
- “所有 24 个仓库都是平台的官方产出”：没有来源说明；仓库中有个人文集（Our-Proof-Nero）、外部 proof 的归档、社区仓库等，不可一概而论。
- “Goldbach-Proofs 组织 = OurGoldbachProofs”：不是。Goldbach-Proofs 2026-12-01T15:37:17Z 创建、11 个公开仓库、6 followers、description 为空；OurGoldbachProofs 2026-12-12 创建、24 个公开仓库、14 followers。两者是独立组织。Goldbach-Proofs 的仓库（goldbach-ci/web/cli/frontend 等）与平台组件同名，且平台页面称之为官方 CLI 所在组织；但这不使其与本组织合一。
- “goldbach-proofs-resources = 本组织的资源仓库”：无证据。该组织 2026-12-03 创建，description 为 “Gold Proofs Third-Party Resources”，公开成员 0；没有任何来源把它与 OurGoldbachProofs 联系起来。它是独立的第三方资源组织。

### 2.2 Our Proof / X-Region / Our-Proof-Nero

**有直接证据的**
- OurGoldbachProofs/Our-Proof-Nero（创建 2026-12-13T10:06:17Z）是组织内仓库；description 为 “Papers and Lean proofs by Ziyu Neroli · Our Proof”；README 首行署名 “Ziyu Neroli · Our Proof & Department of Mathematics, Imperial College London, United Kingdom”。内容为论文 PDF 与 Lean 源码，含 Erdős 问题与若干猜想。
- 公开事件：Nero-17 在 2026-12-13 与 12-14 共 6 次向该仓库 Push（12-13 11:09/15:29Z；12-14 09:12/09:16/09:24/19:36Z）。这是动作证据；Nero-17 与署名 “Nero Ziyu Li / Ziyu Neroli” 的身份对应**未经公开资料确认**（其 GitHub name 为空）。
- Our Proof 的公开身份与自述：
  - GitHub 账号 Our-Proof（org-our-proof，A/api，date 2026-11-27）创建于 2026-11-27T01:51:02Z，仓库含 Our-Proof/The-global-1-plus-2-Goldbach-conjecture 与 Our-Proof/1-plus-3-representations-of-even-integers。
  - our-proof.com/goldbach/about 原文：“我们是来自牛津大学/帝国理工的数学博士，因为失业了很闲（bushi），所以发起了这个项目。我们希望人人都可以成为数学家。”并给联系邮箱 contact@xregion.ai。
  - 仓库 README（raw/ourproof_readme.md）：“Our Proof is a research initiative launched by X-Region. The project is jointly led by Zihao Shen (University of Oxford) and Nero Ziyu Li (Imperial College London)”。
  - registry 有 paper-2612-02559（“The global 1+2 Goldbach conjecture（arXiv:2612.02559）”；见附录 B）。
- **本档案可核实的 OurGoldbachProofs 与 Our Proof 交叉点，主要是 Our-Proof-Nero 这个仓库与其中的署名**；Our Proof 平台页面（本地抓取的 5 个页面：首页、/goldbach、about、英文页、submissions）中 “OurGoldbachProofs” 出现 0 次，Our Proof 的 README 也未出现它或 ProofMesh。因此**Our Proof 方并未公开声明 OurGoldbachProofs 是其组织**。
- 名称关系：OurGoldbachProofs 与 Our Proof 是不同字符串/实体；项目方 2026-12-17 第二次说明将 Our Proof 与 MYGO 并列为前身，二者合并为现组织，但没有公开合并公告、协议或日期；Our Proof 的页面与 README 未提及合并。没有来源说明二者是同一组织或改名关系，不能仅凭名称与时间把两者混同。本组织 12-12 才创建，晚于 bi-005（11-28 发布）所讨论的 11-26/27 的 1+4、1+3 阶段性成果。bi-005 的原 bio 与视频简介还提到 1+2 由牛津学者完成、并同时链接两个项目站点——这属于视频作者的叙述，不是本组织的发布。

**仅为合理关联的**
- “OurGoldbachProofs 托管了 Our Proof 成员的论文集”“OurGoldbachProofs 是 Our Proof 的成果归档地”——可描述为**仓库级关联**，但“官方归档地”没有来源说明。
- 不能将 Nero-17、Visio-Vanitas 等账号归为 Our Proof 的成员或 OurGoldbachProofs 的成员；同样不能将 “Our Proof & Imperial College London” 的署名扩展成整个组织的人事关系。

### 2.3 ProofMesh / ProofMesh-org / proofmesh.goldbach.tech

**有直接证据的**
- erdos-p953 README（本地克隆 sources/academic_english/raw/clones/OurGoldbachProofs__erdos-p953/README.md 第 9 行及 ProofMesh contributors 节）：第 9 行 “ProofMesh participants developed the proof collaboratively. OurGoldbachProofs maintains this repository.”；第 105–121 行有 “ProofMesh contributors / 协作贡献”，并说明 ProofMesh 参与者把证明拆成封闭子目标、验证并合并为单个 Lean 文件，Goldbach submission account 代表集体工作；末尾的引用条目写 “Maintained by OurGoldbachProofs”。仓库 topics 含 proofmesh，main homepage 为 erdosproblems.com/953。
- ProofMesh-org（org-proofmesh-org，A/api，date 2026-12-09）：GitHub 创建于 2026-12-09T14:49:46Z；blog 为 https://proofmesh.goldbach.tech/；location China；4 个公开仓库；5 followers；公开成员 0。仓库 ProofMesh 的 MIT 描述为 “Microservice-style Logical Agent Cluster for collaborative Lean 4 theorem proving (MCP + Closed Sub-lemma DAG)”；另有 proofmesh-web（12-09）、proofmesh-client（12-09）、proofmesh-daemon（12-10）。
- site-proofmesh（A/page，2026-12-16）标题为 “ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）”。这是 goldbach.tech 的子域，证明 ProofMesh 站点与 Goldbach Proofs 在域名/基础设施上有直接联系；movan 的哥德巴赫研究台页面也出现 ProofMesh 参与说明（site_movan.html 本地抓取含 ProofMesh 文本与邀请码 pmi_ 字样）。
- repo_list.json 同时列有 4 个 ProofMesh-org 仓库和 24 个本组织仓库（来源未注明，见 2.1）。

**仅为合理关联 / 未说明的**
- “ProofMesh 是 Goldbach Proofs 的基础设施”“OurGoldbachProofs 是 ProofMesh 的成果汇总组织”：**未找到直接来源**。能说明的是：ProofMesh 用 goldbach.tech 子域；ProofMesh 的站点/参与说明出现在 Goldbach 研究台页面；erdos-p953 由 ProofMesh 参与者协作证明、由 OurGoldbachProofs 维护；但不清楚组织之间的所有权/隶属/成员重叠。前轮笔记 our_proof_platform.json 中 “ProofMesh/OurGoldbachProofs 为其基础设施与成果汇总” 属**研究笔记推测**，本档案未找到原始证据支持，不能当事实。
- “erdos-p953 由 ProofMesh 贡献者完成” 准确表述应为：“仓库 README 自述其证明由 ProofMesh 参与者协作完成（developed the proof collaboratively），并列出 ProofMesh contributors；OurGoldbachProofs 维护该仓库。” 不写 “OurGoldbachProofs 完成”；“完成”也无法由本档案独立验证（未重建）。
- ProofMesh-org 与 OurGoldbachProofs 是两个独立 GitHub 组织；ProofMesh-org 创建更早（12-09），两者不能互换。

### 2.4 其他相关实体（避免混用）

- **Goldbach-Proofs（GitHub 组织）**：2026-12-01T15:37:17Z 创建，11 个公开仓库（goldbach-ci、goldbach-web、leck、GBPF-DepRebuild、goldbach-proofs-cli、binary-goldbach-chowla、linnik-goldbach-k3-grh-eh、goldbach-workbench、granville-smooth-intervals、two-point-local-limit-notes、goldbach-frontend），6 followers，公开成员 2（Artist-MOBAI、puzi12138），description 空。与本组织独立。其 two-point-local-limit-notes 被本组织两个仓库 homepage 指向；平台页面称其 CLI 为官方 CLI。
- **goldbach-proofs-resources**：2026-12-03 创建，description “Gold Proofs Third-Party Resources”，公开成员 0。与本组织无来源支持的关系。
- **CGandGameEngineLearner/goldbach-proofs**：用户仓库（非组织仓库），2026-11-23 创建；主仓；erdos-p953 的验收 PR、harvest 的导入来源。其所有者 CGandGameEngineLearner 的公开 profile 显示 38 个仓库、orgs=[]；该仓库不属于 Goldbach-Proofs 组织。
- **Our-Proof**：GitHub 用户（registry 记为“GitHub 用户：Our-Proof（Our Proof 官方账号）”），2026-11-27T01:51:02Z 创建；与 OurGoldbachProofs 不同。不要写成 “Our-Proof 组织”。

## 3. 时间线

**口径**：除特别说明外，时间均为 UTC（GitHub API 的 created_at / pushed_at 与 events 的 created_at）。仓库创建/推送时间来自 2026-12-16 的 GitHub API 实时抓取（repos_live.json）；事件来自组织公开事件 3 页共 300 条（最早 2026-12-13T09:19:53Z）。CST = UTC+8（history.md 用 CST，本表用 UTC，换算差 8 小时，比较时注意）。README 自述的上游合入/验收时间属于项目方自述，本档案未独立复核，若要写入 wiki 须标“README 自述”。

### 3.1 可直接用于 wiki 的时间线表

| 时间（UTC） | 事件 | 证据 |
| --- | --- | --- |
| 2026-11-23 | 主仓 CGandGameEngineLearner/goldbach-proofs 创建（背景，非本组织） | registry repo-cgandgameenginelearner-goldbach-proofs（A · api · 2026-11-23）；GitHub API |
| 2026-11-27 | GitHub 用户 Our-Proof 与两个 Our-Proof 仓库创建（背景） | org-our-proof（A · api）；repo-our-proof-* |
| 2026-12-01 15:37:17 | Goldbach-Proofs 组织创建（背景） | org-goldbach-proofs（A · api）；GitHub API |
| 2026-12-09 14:49:46 | ProofMesh-org 组织创建（背景） | org-proofmesh-org（A · api）；GitHub API |
| 2026-12-12 13:19:43 | erdos-p953 仓库创建（早于组织约 1 小时 34 分；归因未知） | GitHub repos API 实时 |
| 2026-12-12 14:53:26 | OurGoldbachProofs 组织创建 | GitHub org API；org-ourgoldbachproofs（A · api · 2026-12-12） |
| 2026-12-12 16:25:03 | vilenkin-dirichlet-pairing 创建 | GitHub repos API 实时 |
| 2026-12-12 16:28:48 | math-repository-standard 创建 | 同上 |
| 2026-12-12 16:30:47 | anon-manuscript 创建 | 同上 |
| 2026-12-13 09:05:44 / 09:06:25 / 09:07:04 | general-skolem-decidability、fouvry-iwaniec-bv-and-artin、non-cm-elliptic-artin 创建 | GitHub repos API 实时 |
| 2026-12-13 09:19:46 / 09:19:56 | abelian-surface-uniform-torsion、beal-darmon-witt2-closures 创建；09:19:53 有 abelian 的 CreateEvent（Visio-Vanitas） | repos API；events |
| 2026-12-13 10:06:17 | Our-Proof-Nero 创建；11:09 起 Nero-17 多次 Push | repos API；events |
| 2026-12-13 12:28:55 | gaussian-five-prime-squares 创建；12:52:53 其 v1.0.0 release 创建、13:51:46 发布；Zenodo 25156354/25156355 于 14:08:56/52 创建 | repos API；releases API；DataCite |
| 2026-12-13 13:52:05 | anon-manuscript v1.0.0 release 创建、15:16:48 发布；Zenodo 25158371/25158372 于 15:37:12 创建 | releases API；DataCite |
| 2026-12-13 19:56:18 | unfinished_files_for_sharing 创建；20:25:52 lXiaoSel1 Push | repos API；events |
| 2026-12-14 01:58:50–01:59:14 | erdos-811-rainbow-cycle、liouville-uniform-shifts、fi-prime-plus-p6 创建；01:59:02/12/14 三个 CreateEvent（CGandGameEngineLearner） | repos API；events |
| 2026-12-14 04:31:13 / 04:31:26 | adjacent-divisor-ratio、moving-shift-erdos-kac 创建；04:31:21/34 两个 CreateEvent（lXiaoSel1） | repos API；events |
| 2026-12-14 04:42:14 | thomas-fermi-choquard-uniqueness 创建 | repos API |
| 2026-12-14 07:18:47 / 07:18:49 | integer-skolem-lean、oeis-a179967（07:18:47）、kellner-bernoulli-denominators（07:18:49）创建；07:18:54/58 两个 CreateEvent（CGandGameEngineLearner） | repos API；events |
| 2026-12-14 07:43:30–07:51:17 | Zenodo：integer Skolem（07:43:30/31）、A179967（07:45:17）、Kellner（07:51:17）三对 DOI 创建 | DataCite |
| 2026-12-14 09:25:24 | char2-twin-primes-goldbach 创建；429349613 当日有 PushEvent | repos API；events |
| 2026-12-14 13:24:15 | Goldbach-Proofs/goldbach-frontend 创建（平台侧，非本组织） | GitHub repos API 实时 |
| 2026-12-14 13:48–16:40 | 公开 issue：abelian #2、beal #4、integer-skolem #3、Our-Proof-Nero #2、anon-manuscript #3；同段有两个 PR（beal #5、Our-Proof-Nero #3） | issues API 实时；详见 3.4 |
| 2026-12-15 10:46:08 | fq-char3-exp-two-point-chowla 创建；12:42:22 最近推送；事件流中无其 CreateEvent | repos API；events |
| 2026-12-16 04:51:57 / 04:55:06 / 06:42:25 | SanDiegoPolis 评论 integer-skolem #3；SanDiegoPolis、zhibuzhibu 分别开设 fq-char3 #1、#2 | events；详见 3.4 |
| 2026-12-16 12:42:59 | goldbach-harvest 创建；12:43:05 CreateEvent（Visio-Vanitas）；12:43:44 / 13:59:29 / 14:23:57 / 14:51:54 依次发布 v0.1.0 / v0.1.1 / v0.1.2 / v0.2.0 | repos API；events；releases |
| 2026-12-16（快照日） | 24 个公开仓库、14 followers；registry 33 条直接相关；DataCite 10 条 Zenodo；组织公开事件可见 300 条 | 2026-12-16 快照 / 实时 API |

**使用时间线的提醒**：
- 12-12 与 12-13 09:19:53Z 之前的创建/推送动作，本档案只能从仓库元数据确认“存在”，看不到动作者；事件流 300 条是 API 上限，不代表那天没有活动。
- 12-13 09:19:53Z 之后创建的仓库中，只有 9 个有可见 CreateEvent；其余（如 gaussian、unfinished、tfc、kellner、char2、fq-char3）没有 CreateEvent 记录，原因未说明。不要写成“由某人创建”。
- 事件流与 issue API 的 created_at 对个别 issue 不一致：anon-manuscript #3 的 IssuesEvent 时间为 2026-12-14T18:49:44Z，而 issue 本身 created_at 为 2026-12-14T16:40:23Z；本表与 3.4 采用 issue API 时间，并在引用时注明来源。
- 组织 created_at 在 12-12T14:53:26Z，但 erdos-p953 创建于 13:19:43Z 之前；GitHub 仓库转移通常保留 created_at，但本档案没有找到转移记录，**只陈述先后，不推断原因**。
- 12-13 的 gaussian release 创建与发布、anon release 创建与发布分别早于/晚于相应 Zenodo 记录；DataCite created 是元数据时间，不是证明完成时间。

### 3.2 24 个公开仓库一览（截至 2026-12-16 GitHub API 实时）

全部 24 个仓库的 fork 均为 false；仓库名链接到 GitHub。★ 为 API 的 stargazers_count；227/300 个组织事件是 WatchEvent，其中约 12 个账号连续给 22–24 个仓库点星（见 3.3），**星标不是质量或影响力证据**。许可列照 API 返回；NOASSERTION 表示 GitHub 未能识别为标准 SPDX 许可，“无”表示 API 未返回 license 字段（不等于作者声明无版权）。

| 仓库 | 创建（UTC） | 最近推送（UTC） | 许可 | ★ | 主页 |
| --- | --- | --- | --- | --- | --- |
| [erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) | 12-12 13:19:43 | 12-13 09:17:46 | Apache-2.0 | 17 | [主页](https://www.erdosproblems.com/953) |
| [vilenkin-dirichlet-pairing](https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing) | 12-12 16:25:03 | 12-13 05:24:20 | NOASSERTION | 15 | [主页](https://www.goldbach.tech/?lang=zh&lemma=L-goldbach-vdp-digit-pairing-master) |
| [math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard) | 12-12 16:28:48 | 12-12 16:30:46 | 无（API 未返回） | 15 | — |
| [anon-manuscript](https://github.com/OurGoldbachProofs/anon-manuscript) | 12-12 16:30:47 | 12-15 21:42:29 | NOASSERTION | 16 | — |
| [general-skolem-decidability](https://github.com/OurGoldbachProofs/general-skolem-decidability) | 12-13 09:05:44 | 12-14 08:44:57 | NOASSERTION | 15 | — |
| [fouvry-iwaniec-bv-and-artin](https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin) | 12-13 09:06:25 | 12-13 12:13:31 | NOASSERTION | 15 | — |
| [non-cm-elliptic-artin](https://github.com/OurGoldbachProofs/non-cm-elliptic-artin) | 12-13 09:07:04 | 12-13 12:13:37 | NOASSERTION | 15 | — |
| [abelian-surface-uniform-torsion](https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion) | 12-13 09:19:46 | 12-14 08:13:55 | NOASSERTION | 15 | — |
| [beal-darmon-witt2-closures](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures) | 12-13 09:19:56 | 12-13 12:13:28 | NOASSERTION | 15 | — |
| [Our-Proof-Nero](https://github.com/OurGoldbachProofs/Our-Proof-Nero) | 12-13 10:06:17 | 12-14 19:36:27 | 无（API 未返回） | 17 | — |
| [gaussian-five-prime-squares](https://github.com/OurGoldbachProofs/gaussian-five-prime-squares) | 12-13 12:28:55 | 12-13 14:09:42 | Apache-2.0 | 15 | [主页](https://zenodo.org/records/25156355) |
| [unfinished_files_for_sharing](https://github.com/OurGoldbachProofs/unfinished_files_for_sharing) | 12-13 19:56:18 | 12-14 07:50:36 | 无（API 未返回） | 15 | — |
| [erdos-811-rainbow-cycle](https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle) | 12-14 01:58:50 | 12-14 02:03:08 | Apache-2.0 | 15 | [主页](https://www.erdosproblems.com/811) |
| [liouville-uniform-shifts](https://github.com/OurGoldbachProofs/liouville-uniform-shifts) | 12-14 01:58:54 | 12-14 08:45:02 | Apache-2.0 | 15 | [主页](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/de916b56f3f918f45982ef25b9b99208d664fdeb) |
| [fi-prime-plus-p6](https://github.com/OurGoldbachProofs/fi-prime-plus-p6) | 12-14 01:58:55 | 12-14 08:44:58 | Apache-2.0 | 15 | [主页](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/2637106943ffb5c36ed5cc8916e14cd7566d6487) |
| [adjacent-divisor-ratio](https://github.com/OurGoldbachProofs/adjacent-divisor-ratio) | 12-14 04:31:13 | 12-14 04:31:20 | 无（API 未返回） | 15 | [主页](https://github.com/Goldbach-Proofs/two-point-local-limit-notes/blob/da4a4ce6d9eb74be5c6d1ab08d2b23403bc42d86/papers/adjacent-divisor-ratio.zh.md) |
| [moving-shift-erdos-kac](https://github.com/OurGoldbachProofs/moving-shift-erdos-kac) | 12-14 04:31:26 | 12-14 04:31:34 | 无（API 未返回） | 15 | [主页](https://github.com/Goldbach-Proofs/two-point-local-limit-notes/blob/da4a4ce6d9eb74be5c6d1ab08d2b23403bc42d86/papers/moving-shift-joint-erdos-kac.zh.md) |
| [thomas-fermi-choquard-uniqueness](https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness) | 12-14 04:42:14 | 12-14 04:42:20 | Apache-2.0 | 15 | [主页](https://www.goldbach.tech/problems/tfc/?lang=zh&lemma=L-tfc-universal-uniqueness) |
| [integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) | 12-14 07:18:47 | 12-14 08:45:01 | Apache-2.0 | 15 | [主页](https://github.com/OurGoldbachProofs/general-skolem-decidability) |
| [oeis-a179967](https://github.com/OurGoldbachProofs/oeis-a179967) | 12-14 07:18:47 | 12-14 08:45:02 | Apache-2.0 | 15 | [主页](https://oeis.org/A179967) |
| [kellner-bernoulli-denominators](https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators) | 12-14 07:18:49 | 12-14 07:51:48 | Apache-2.0 | 15 | [主页](https://oeis.org/A195441) |
| [char2-twin-primes-goldbach](https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach) | 12-14 09:25:24 | 12-14 10:35:32 | NOASSERTION | 16 | [主页](https://github.com/429349613/fq-char2-superpoly-chowla/releases/tag/v1.0.0) |
| [fq-char3-exp-two-point-chowla](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla) | 12-15 10:46:08 | 12-15 12:42:22 | MIT | 3 | — |
| [goldbach-harvest](https://github.com/OurGoldbachProofs/goldbach-harvest) | 12-16 12:42:59 | 12-16 14:51:52 | MIT | 2 | — |

补充：math-repository-standard 的 description 自称 “OurGoldbachProofs standard and Codex skill …”；Our-Proof-Nero 的 description 为 “Papers and Lean proofs by Ziyu Neroli · Our Proof”；goldbach-harvest 的 description 为 “Harvest CI-verified Goldbach proof modules into your repository”，topics 含 github-actions、goldbach、lean4、proof-harvesting。erdos-p953 的 description 称证明 Erdős Problem #953 的 matching square-root area lower bound，homepage 为 erdosproblems.com/953，topics 含 proofmesh；char2-twin-primes-goldbach 的 homepage 指向 429349613/fq-char2-superpoly-chowla 的 v1.0.0 release。

### 3.3 组织公开事件流能核实什么

2026-12-16 抓取的 3 页共 300 条事件（2026-12-13T09:19:53Z 至 2026-12-16T14:51:54Z）分类：

| 类型 | 数量 | 可核实的动作 |
| --- | --- | --- |
| WatchEvent | 227 | 约 12 个账号加星；G-tech702、XiaoFeng7418 各 24 次，leidekun 23 次，wangyekai871242120-ai、Cyarcaea、yazhanzhong、Allylether、ambersigh7、AKAK0、StrockLee 等各约 22 次。只说明围观，不说明成员关系 |
| PushEvent | 44 | CGandGameEngineLearner 27、Visio-Vanitas 7、Nero-17 6、lXiaoSel1 3、429349613 1；按仓库见下 |
| CreateEvent | 9 | abelian（Visio-Vanitas，12-13 09:19:53Z）、erdos-811 / liouville / fi-prime / oeis / integer-skolem（CGandGameEngineLearner，12-14 01:59–07:18Z）、adjacent / moving-shift（lXiaoSel1，12-14 04:31Z）、goldbach-harvest（Visio-Vanitas，12-16 12:43:05Z） |
| IssuesEvent | 7 | 5 个公开 issue（12-14，见 3.4）+ fq-char3 #1/#2（12-16） |
| ForkEvent | 6 | ElixirTradingSystem 分叉 anon、integer-skolem、beal、abelian；WowQAQ 分叉 Our-Proof-Nero；qianshan-stel-dev 分叉 tfc |
| ReleaseEvent | 4 | 全部是 goldbach-harvest，Visio-Vanitas：v0.1.0、v0.1.1、v0.1.2、v0.2.0（12-16） |
| PullRequestEvent | 2 | WowQAQ → Our-Proof-Nero（12-14T14:48:22Z）；ElixirTradingSystem → beal（12-14T14:26:42Z）；均 open |
| IssueCommentEvent | 1 | SanDiegoPolis 在 integer-skolem #3（12-16T04:51:57Z） |

Push 的仓库分布（事件流）：CGandGameEngineLearner 27 次 = anon-manuscript 4、integer-skolem 5、oeis 4、kellner 3、general-skolem 2、fi-prime 3、abelian 1、liouville 2、erdos-811 2、char2 1；Visio-Vanitas 7 次 = anon-manuscript 4、abelian 2、goldbach-harvest 1；Nero-17 6 次全部 Our-Proof-Nero；lXiaoSel1 3 次全部 unfinished_files_for_sharing；429349613 1 次 char2-twin-primes-goldbach。

**不能从事件流推出的**：账号是组织成员（公开成员为 0）、账号是创始人、事件时间等于 issue 创建时间（见 3.1）、12-13 09:19:53Z 之前没有活动。事件里的 actor 只能作为“公开动作的执行账号”引用。

### 3.4 公开 issue / PR（2026-12-17 凌晨经 GitHub issues API 读取；状态均为 open）

| 仓库 / 编号 | 原始标题 | 作者 | created_at（UTC） |
| --- | --- | --- | --- |
| [abelian-surface-uniform-torsion #2](https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion/issues/2) | Verified 验收失败：两个 Family.lean 定义同名 MerelProjNorm.Transfer.Bin，导致 Audit.lean 导入冲突与 check.py/CI 失败 | ElixirTradingSystem | 2026-12-14T13:48:32Z |
| [beal-darmon-witt2-closures #4](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures/issues/4) | README claims a 29-page PDF, but paper/main.pdf has 56 pages | ElixirTradingSystem | 2026-12-14T14:26:36Z |
| [integer-skolem-lean #3](https://github.com/OurGoldbachProofs/integer-skolem-lean/issues/3) | Audit.lean fails at ba1757ac due to two global name collisions; 47 isolated audits pass | WowQAQ | 2026-12-14T14:33:56Z |
| [Our-Proof-Nero #2](https://github.com/OurGoldbachProofs/Our-Proof-Nero/issues/2) | Czipszer Lean subproject has no Lake library target or lake-manifest.json | WowQAQ | 2026-12-14T14:33:58Z |
| [anon-manuscript #3](https://github.com/OurGoldbachProofs/anon-manuscript/issues/3) | CommunityTasks check.py fails: Audit.lean import collision (CI run 49242188396) | ElixirTradingSystem | 2026-12-14T16:40:23Z |
| [fq-char3-exp-two-point-chowla #1](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla/issues/1) | 独立 Lean 4.36 复现：F₃[T] 两点 Chowla，12 个模块、172 条内核回放及七项假设边界 | SanDiegoPolis | 2026-12-16T04:55:06Z |
| [fq-char3-exp-two-point-chowla #2](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla/issues/2) | Independent Reproduction & Audit: fq-char3-exp-two-point-chowla (commit 8038551b81de) — PASS (Conditional Hybrid P+L, 33/33 --trust=0) | zhibuzhibu | 2026-12-16T06:42:25Z |

另有两个 PR（均 open）：[beal-darmon-witt2-closures #5](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures/pull/5)，标题 “docs: fix README PDF page count (29 -> 56)”（ElixirTradingSystem，14:26:42Z）；[Our-Proof-Nero #3](https://github.com/OurGoldbachProofs/Our-Proof-Nero/pull/3)，标题 “Fix Czipszer Lean build target and pin dependencies”（WowQAQ，14:48:22Z）。

**解读边界**：以上是第三方 issue/PR 的公开标题与状态，本档案没有逐条复核正文、未验证 CI 日志、未判定这些审计失败/复现结论是否成立；它们说明仓库曾收到公开的质量质疑与“独立复现”声明，不能据此写成“仓库证明全部通过验证”，也不能写成“证明失败”。引用时写“公开 issue 标题声称/记录…”。另：Our-Proof-Nero #2/#3 与 anon #3 是 12-14 的外部互动，未见到维护方公开回复；状态截至 2026-12-17 凌晨仍为 open。

## 4. 信源统计与 Zenodo 关系

### 4.1 直接相关记录：registry 33 条，DataCite 口径 35 条

对 sources.json 做全量字符串扫描（含 id、title、url、note 等所有字段，不区分大小写）得到 “ourgoldbachproofs” 命中 33 条，全部 status=listed；candidates 中 0 条。逐项统计：

| 维度 | 数量 | 明细 |
| --- | --- | --- |
| 记录类型 / 类别 | 33 | GitHub 组织 1（github-orgs）；GitHub 仓库 24（github-repos）；Zenodo 8（zenodo） |
| tier | 33 | A 级 1（仅组织记录 org-ourgoldbachproofs）；B 级 32（24 个仓库 + 8 条 Zenodo） |
| verification | 33 | 全部 api（≤2026-12-16 快照中整理者通过 API 看到）；无 page/search-only/unverified |
| 记录日期 | 33 | 2026-12-12：5（组织 + 4 仓库）；12-13：10（8 仓库 + 2 Zenodo）；12-14：16（10 仓库 + 6 Zenodo）；12-15：1（仓库）；12-16：1（仓库） |

**DataCite 实时补充**：用 DataCite API 查询 creators.name=OurGoldbachProofs 得到 10 个 DOI 记录（5 项成果 × 2 条 DOI），其中 8 条与 registry 的 8 条 Zenodo 对应，另有 2 条 registry 未收录：10.5281/zenodo.25158371、10.5281/zenodo.25158372（Number Theory Tools and Formal Reductions）。因此：
- **registry 口径**：1 + 24 + 8 = **33 条直接相关记录**（A 1 / B 32，verification 全部 api）。
- **DataCite 口径**：1 + 24 + 10 = **35 条**（若把两条未入 registry 的 Zenodo 也按 B 级归档计，则 A 1 / B 34）。
- 任务书里的“10 条 Zenodo / 35 条”与 DataCite 口径吻合；registry 文件本身没有 10 条 Zenodo。**两种口径都对，但不可混用**：写“信源登记库 33 条（组织 1 + 仓库 24 + Zenodo 8）”或“GitHub + Zenodo 直接材料共 35 条（DataCite 10 条 Zenodo）”，并说明差 2 条的原因。若 wiki 需要引用 5 对 DOI，则须注明第 5 对来自 DataCite 实时查询、未入 registry。
- A 级只有 1 条直接相关记录（组织）。A 级表示“一手/项目方原始材料”的来源性质，不代表数学正确；B 级也不代表质量低。相关的 A 级平台记录（site-goldbach-*、site-ourproof-*、bi-005 等）不计入 33/35 条直接相关，另见附录 B。
- 2 条 DataCite 补充记录未在 registry 中定级；本档案不改 sources.json，只在此说明。B 级判断是按 registry 对 Zenodo 记录的既定口径。

### 4.2 Zenodo 五对 DOI（DataCite 2026-12-16/17 实时）

DataCite 响应显示：10 条均由 publisher=Zenodo 发布，types.resourceTypeGeneral=Software，creators 为 nameType=Organizational、name=OurGoldbachProofs，rightsList 为 Apache License 2.0，version 均为 1.0.0（registry 题名加了“（v1.0.0）”，DataCite 原始题名没有后缀）。以下“→”仅表示字段 relatedIdentifiers 的原样关系，不自行解释为“哪个是正式版本”：

| 成果（DataCite 原始标题） | 版本 | DOI 对及 relatedIdentifiers（原样） | created（UTC） | 源码 / 归档对应（DataCite 描述） |
| --- | --- | --- | --- | --- |
| Five squares of odd Gaussian primes: a Lean 4 formalization（5 条中的第 1 条） | 1.0.0 | 10.5281/zenodo.25156354：HasVersion → 25156355；10.5281/zenodo.25156355：IsVersionOf → 25156354 | 25156354＝14:08:56；25156355＝14:08:52（12-13） | release gaussian-five-prime-squares v1.0.0，commit cf47cad5fa51a046c84d883e28696fd6eafe9271；“proof contributed by nnzphy”；89 个 proof modules 在 Linux 重建 |
| Permutations with large adjacent differences (OEIS A179967) in Lean 4 | 1.0.0 | 10.5281/zenodo.25181630：HasVersion → 25181631；10.5281/zenodo.25181631：IsVersionOf → 25181630 | 均 2026-12-14T07:45:17 | oeis-a179967/tree/v1.0.0；“the upstream proof by kingsznhone” |
| The integer Skolem problem and effective zero sets of linear recurrences in Lean 4 | 1.0.0 | 10.5281/zenodo.25181671：HasVersion → 25181672；10.5281/zenodo.25181672：IsVersionOf → 25181671 | 25181671＝07:43:31；25181672＝07:43:30 | integer-skolem-lean/tree/v1.0.0；“upstream proofs by quietsmile and a-cold-bird”；描述注明不覆盖 companion manuscript 的 complexity/positivity 结果 |
| Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4 | 1.0.0 | 10.5281/zenodo.25181723：HasVersion → 25181724；10.5281/zenodo.25181724：IsVersionOf → 25181723 | 均 2026-12-14T07:51:17 | kellner-bernoulli-denominators/tree/v1.0.0；“upstream proof by zhupengshao-star”；含 Schoenfeld estimate 与 Lean GRH dependency；另提到 “An earlier paper reports the same solution set (Hexagon 2612.00232v1)” |
| Number Theory Tools and Formal Reductions | 1.0.0 | 10.5281/zenodo.25158371：HasVersion → 25158372；10.5281/zenodo.25158372：IsVersionOf → 25158371 | 均 2026-12-13T15:37:12 | release anon-manuscript v1.0.0，commit 66d7489e5d813a3902999a437c9fa6b7950aa173；描述称归档 20 个 number theory / arithmetic geometry 研究项目，含 manuscripts、derivation notes、Lean 4 sources、verification scripts，“Some proofs are partial or conditional” |

**关系解读边界**：
- 这 5 对在 DataCite 里都是“两个独立 DOI，互相 HasVersion / IsVersionOf”（关系方向见上表）；DataCite 响应中没有独立的 conceptdoi 字段。把较小的 DOI 称为概念 DOI、较大的称为版本 DOI，是按 DataCite/Zenodo 惯例的解读，而不是本档案从 API 字段直接读到的官方命名；写 wiki 建议用“成对 DOI，DataCite 以 HasVersion/IsVersionOf 互指”，需要简称时再说明依据。history.md 的“概念 DOI 与版本 DOI 成对记录”意思可保留，但建议加这一句限定。
- 每对两 DOI 的 created 时间常在同秒或数秒内（例如 integer Skolem 的两条相差 1 秒，gaussian 的两条相差 4 秒），不要用 created 先后判断“先有概念后有版本”或“先有版本后有概念”。
- registry 的 8 条分别对应第 1–4 对；第 5 对（25158371/72）只在 DataCite 与 anon-manuscript release 描述中出现；registry 中没有说明为何未收录这两条（未解决，需 Lead 决定是否在 wiki 提及并标注来源差异）。
- Zenodo 记录是 Software 归档，不等于期刊发表或同行评审。五对合计 10 个 DOI 记录 = 5 项成果 × 2；不是 10 项成果。另：registry 还有 26 条其他 Zenodo 记录与本组织无关（34 条 zenodo 总数中 8 条直接相关）。
- 除 5 对与 OurGoldbachProofs 相关的 DOI 外，DataCite 返回的 10 条中没有其他 OurGoldbachProofs 记录（查询结果总数 total=10）；zenodo.org 的网页 API 在本环境不可达，未独立核对 Zenodo 站内“versions”页。

## 5. 名称问题：六个名称与 MYGO

> **2026-12-17 修订**：MYGO 部分已被改写；同日稍后前身构成再次更正为“Our Proof 与 MYGO 合并为 OurGoldbachProofs”。本节表格与建议中凡与顶部两次修订说明冲突者，以后者及 `content/pages/naming.md` 为准。

### 5.1 名称对照（以 2026-12-16 快照和 2026-12-17 凌晨实时抓取为准）

| 名称 | 是什么（可核实） | 与 OurGoldbachProofs 的关系 | 主要证据 |
| --- | --- | --- | --- |
| **OurGoldbachProofs** | GitHub 组织，2026-12-12T14:53:26Z 创建；截至 2026-12-16 有 24 个公开仓库、14 followers、blog 指向 goldbach.tech、location 为 China；description 空；公开成员 0；无 profile README | 本档案主体 | org-ourgoldbachproofs（A/api）；GitHub org/repos API 实时 |
| **Our Proof** | 项目平台 our-proof.com/goldbach；README 称由 X-Region 发起，Zihao Shen（University of Oxford）与 Nero Ziyu Li（Imperial College London）联合主导；about 页自述“来自牛津大学/帝国理工的数学博士”；联系邮箱 contact@xregion.ai。GitHub 用户 Our-Proof 创建于 2026-11-27T01:51:02Z | 据项目方 2026-12-17 第二次说明，为 OurGoldbachProofs 的前身组织之一，与 MYGO 合并为现组织；合并文件未公开。本组织内有 Our-Proof-Nero（README/说明署名 Our Proof、Ziyu Neroli）；但 Our Proof 的页面、README 中未出现 OurGoldbachProofs | site-ourproof-zh/en/about、org-our-proof（A）；repo-ourgoldbachproofs-our-proof-nero（B）；raw/ourproof_readme.md；顶部第二次修订说明 |
| **Goldbach Proofs** | 以 goldbach.tech 为入口的公开协作项目/平台（registry 标题称“数千 Agent 合作攀登证明强哥德巴赫猜想”）；主仓为 CGandGameEngineLearner/goldbach-proofs（2026-11-23 创建） | 本组织 blog 指向 goldbach.tech；多个仓库 homepage/README 指向平台页面、平台验收 PR；goldbach-harvest 从主仓导入 CI 验证模块；2026-12-17 实时首页在 Founding team 链接本组织。**没有来源把它写成“本组织的官方平台”或“同属一个机构”** | site-goldbach-zh/en（A/page）；repo-cgandgameenginelearner-goldbach-proofs（A/api）；repos_live.json；goldbach.tech 实时抓取 |
| **Goldbach-Proofs** | 另一 GitHub 组织，2026-12-01T15:37:17Z 创建；11 个公开仓库；description 空；public members 2（Artist-MOBAI、puzi12138） | 与 OurGoldbachProofs 是不同账号；其 two-point-local-limit-notes 被本组织两个仓库 homepage 指向；goldbach-proofs-cli 被平台页面称为官方 CLI | org-goldbach-proofs（A/api）；GitHub API 实时 |
| **ProofMesh** | 协作证明项目/网络，站点 proofmesh.goldbach.tech（goldbach.tech 子域）；GitHub 组织 ProofMesh-org（2026-12-09T14:49:46Z 创建；4 个公开仓库；公开成员 0） | erdos-p953 README 明确 “ProofMesh participants developed the proof collaboratively. OurGoldbachProofs maintains this repository.”；ProofMesh 贡献者名单在该 README；公开资料未说明两个组织之间的隶属/所有权关系 | site-proofmesh（A/page）；org-proofmesh-org（A/api）；repo-ourgoldbachproofs-erdos-p953（B/api）；README 克隆 |
| **goldbach-proofs-resources** | 另一 GitHub 组织，2026-12-03 创建，description “Gold Proofs Third-Party Resources”，公开成员 0 | 除名称相似外，未发现与本组织的来源支持关系 | org-goldbach-proofs-resources（A/api） |
| **Our-Proof** | GitHub 用户账号，2026-11-27T01:51:02Z 创建；有 The-global-1-plus-2-Goldbach-conjecture、1-plus-3-representations-of-even-integers 两个仓库 | 是账号而非组织；registry 称其为 “Our Proof 官方账号”；与本组织不同 | org-our-proof（A/api）；repo-our-proof-*（B/api） |
| **MYGO / Million Youth Goldbach Organization** | 2026-11-29 B 站项目组置顶评论已使用该名称；据项目方 2026-12-17 说明，为最初发起并主导该项目的国内组织，后与 Our Proof 合并为现组织 | 本组织前身组织之一/早期名称（据项目方说明）；合并细节未公开；不是当前 GitHub 账号名 | 顶部两次修订说明；B 站评论 API（rpid 325539465248）；340 条记录未收录该评论 |
| **爱祥科技 mygo 区 / mygonsyc** | B 站 UP 主 NappuHidda 简介中的自我描述 | 个人自述；不是组织名、不是本组织的别称 | bi-005；sources/social_video/bili_views.json |
| **千早爱音 / Chihaya Anon** | bi-005 视频标题中的名字；GitHub 账号 Visio-Vanitas 的 name 字段；Visio-Vanitas 的 company 字段 “It's MyGO!!!!!” | 视频标题/个人资料中的昵称与动画梗；不构成组织名，也不构成“Visio-Vanitas = 视频 UP 主”或“Visio-Vanitas = 组织成员”的证据 | bi-005；GitHub 用户 API（user_Visio-Vanitas.json） |

**合理解释 vs 推测**：
- 可说：本组织的 blog 指向 goldbach.tech；某些仓库指向平台页面；goldbach.tech 首页把本组织链接为 Founding team（实时抓取）；仓库 README 与事件显示若干账号交叉活动。
- 不可说：OurGoldbachProofs 是 Goldbach Proofs 或 Our Proof 的“官方组织”；这些账号是“创始团队/成员”；OurGoldbachProofs 与 Goldbach-Proofs 是同一实体；ProofMesh 是“本组织的基础设施”；MYGO 是当前 GitHub 账号的正式全称，或合并日期、合并协议已有公开文件。

### 5.2 README / AGENTS 的硬性规则（准确转述）

> **2026-12-17 修订**：以下为 2026-12-16 信源库的规则原文，保留作史料；其中“MYGO 无信源支持”“不要写成组织名”的判断已被本 wiki 的新版名称沿革取代。

来源：goldbach-sources/README.md〈名称说明〉（2026-12-16 版；标题在第 169 行，正文 171–175 行）与 goldbach-sources/AGENTS.md 第 31 行 “Naming rules”。以下为原文摘录（Markdown 反引号等格式从略，文字不变）：

> **OurGoldbachProofs 确实存在**：GitHub 上有一个名为 OurGoldbachProofs 的组织（2026-12-12 创建；截至 2026-12-16 快照有 24 个公开仓库，登记 blog 指向 goldbach.tech；仓库含 Our-Proof-Nero、goldbach-harvest 等）……它是真实存在的 GitHub 组织，**不是**“Million Youth Goldbach Organization”。
>
> **MYGO / Million Youth Goldbach Organization 无信源支持**：在已收录的 340 条记录中，没有任何来源把它作为组织名使用；本次检索中唯一相关处是 B 站 UP 主 NappuHidda 的个人自称（“爱祥科技 mygo 区 UP 主”，动画梗，见 bi-005 的原始简介），不能当组织名。
>
> **可核实的公开名称**：主项目 **Goldbach Proofs**（goldbach.tech）；独立第二平台 **Our Proof**（our-proof.com/goldbach，由 X-Region 发起）。
>
> 编写 Wiki 时请区分 OurGoldbachProofs（真实 GitHub 组织）与 MYGO（传闻名称，无信源支持），不要把两者混为一谈，也不要把 MYGO 写成官方组织名。

AGENTS.md 第 31 行（英文，同义）：

> Naming rules: OurGoldbachProofs is a real GitHub organization (https://github.com/OurGoldbachProofs, created 2026-12-12, 24 public repositories as of the 2026-12-16 snapshot) — never deny its existence. "Million Youth Goldbach Organization (MYGO)" has no source support in the 340 records; the only related mention is a Bilibili uploader's self-description (anime reference). Do not present MYGO as an official name and do not conflate it with OurGoldbachProofs. Public names: Goldbach Proofs / goldbach.tech and Our Proof / our-proof.com.

其他适用规则（README〈覆盖范围与已知限制〉、〈许可〉与 AGENTS.md〈Hard rules for using the data〉）：
- 候选（10 条）与 tier D 全部未核实，不得当事实；本档案未使用 candidates。
- 引用原始标题与原始 URL；title_en、source_en、note_en 是非官方导航翻译，不作为原始标题。
- tier 是来源性质，不是真实性评分；verification 描述整理者看到的方式（api / page / search-only / unverified），两者都要报告。本档案中“实时 api”只表示本次通过 API 看到，不代表内容正确，也不等于独立数学验证。
- 核实基准是 2026-12-16 快照；动态数字必须写“截至 2026-12-16 快照”，不宣称永恒成立。
- id 稳定，不改号；数据/文档 CC BY 4.0（署名 yukitakasama），脚本 MIT。
- 数据修改只改 sources.json 并跑 build/validate；本档案是研究产物，不修改 goldbach-sources。

### 5.3 bi-005 的登记表述核对

registry 中 bi-005 的字段（原文）：title = "【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26"；author = NappuHidda；date = 2026-11-28；url = https://www.bilibili.com/video/BV1Qp1TzzE6f/；tier = A；verification = page；note 包含“项目关联视频，非官方机构账号；简介同时链接两个项目站点”“层级冲突：academic_english 标 C、social_video 标 A；按‘项目关联 UP 主’口径取 A”“…pubdate 1795858580（2026-11-26）…与主站 2026-11-27 1+3 checkpoint 对应；视频标题把 1+3 归为‘千早爱音’成果”等。

核对结果：
1. **可核实**：标题、UP 主 NappuHidda、URL、日期 2026-11-28 与 B 站原始数据一致。原始 bili_views.json 的 title 与 registry 相同；pubdate = ctime = 1795858580，按 UTC 换算为 **2026-11-28 09:36:20Z**（CST 17:36:20）；所以 date=2026-11-28 正确。**note 里的“（2026-11-26）”是错误换算**（可能把视频标题中的成果日期 2026.11.26 当成了发布日期）；标题里的“2026.11.26”是成果日期，不是发布日期。
2. **原始简介确实有“mygonsyc”，不是“mygo 区”**：原文为“我是 nap，一名偶尔研究数学的爱祥科技mygonsyc区up主。” README 转写为“爱祥科技 mygo 区 UP 主”是规范化描述；如果 wiki 要引用原文，应写 mygonsyc，或说明“mygonsyc”是 UP 主自我描述中的写法。它仍是动画梗式的个人自称，不是组织名。
3. **原始简介还写了**“目前相关形式化证明及其依赖的 Dirichlet GRH 证明仍有待数学界进一步复核……”（这句是视频作者对成果状态的说明，不是本组织的声明），并同时链接两个项目站点。registry note 的“简介同时链接两个项目站点”有原始数据支持。
4. **“与主站 2026-11-27 1+3 checkpoint 对应”**是整理者（registry note）的关联判断；本档案没有独立抓取/核对该 checkpoint 页面，引用时应标“registry note 称/据 registry”。视频简介本身给出的时间线是：26 日 1+4、27 日 1+3 形式化检验、视频发布时“1+2 已由牛津大学学者完成”——这是视频作者的叙述。
5. **“非官方机构账号”**：registry 的判断；从 NappuHidda 为个人 UP 主、视频非机构发布看，可以引用为“registry 标注非官方机构账号”，不要写成“本组织官方视频”。
6. **tier A 的层级冲突**：academic_english 标 C、social_video 标 A；registry 按“项目关联 UP 主”口径取 A。这个 A 是对“项目关联 UP 主来源”的分级，不是“经过同行评审”或“官方发布”。引用时带上“A 级 · page 核验（层级冲突 C→A 取 A）”。
7. **该视频与 OurGoldbachProofs 没有直接关系**：标题/简介中没有 OurGoldbachProofs；本组织 12-12 才创建。bi-005 是 registry 中唯一与“mygo”字样相关的记录，也是 README 名称说明所指的“唯一相关处”。naming.md 引用它澄清 MYGO 是合适的，但不能把它写成“本组织的宣传视频”。

### 5.4 建议的 wiki 用语（供 Lead 参考）

- 首次出现：写“OurGoldbachProofs（GitHub 组织，2026-12-12 创建）”，再给版本/日期；涉及前身时写“据项目方 2026-12-17 说明，前身为早期主导该项目的国内组织 MYGO 与 Our Proof，二者合并为现在的 OurGoldbachProofs”（当日早些时候“与海外 OurGoldbachProofs 团体合并”的转述已更正），并注明合并日期、公告与协议未公开。
- 与平台关系：写“本组织登记的 blog 为 goldbach.tech；goldbach.tech 首页在 Founding team 处链接了本组织（2026-12-17 凌晨实时抓取）；多个仓库 homepage/README 指向平台页面或主仓验收流程”。避免“官方组织/官方仓库”。
- 与 Our Proof：写“据项目方 2026-12-17 第二次说明，Our Proof 为前身组织之一；仓库级联系为 Our-Proof-Nero 的 README/说明署名 Our Proof 与 Ziyu Neroli；Our Proof 页面/README 未出现 OurGoldbachProofs，合并文件未公开”。避免“Our Proof 官方成果汇总”，也不把平台直接等同于现组织。
- 与 ProofMesh：写“erdos-p953 README 自述证明由 ProofMesh 参与者协作完成、由 OurGoldbachProofs 维护”。避免“ProofMesh 属于本组织”。
- 人员：写公开账号和动作，例如“公开事件显示 Visio-Vanitas 创建了 goldbach-harvest”“Nero-17 多次推送 Our-Proof-Nero”；不写“成员/创始人 A、B、C”。公开成员 0。
- 成果状态：只写明来源的声称，并注明未独立验证；引用 issues 时写明是第三方公开 issue 标题。
- 名称对照表若不收“爱祥科技/千早爱音/Visio-Vanitas”，可在脚注说明；不要把这些当组织名称。

## 6. 媒体报道与平台叙事

### 6.1 结论

**在本档案的检索范围（2026-12-16 快照 + 2026-12-17 凌晨的公开网页/搜索）内，没有发现任何媒体报道 OurGoldbachProofs、goldbach-harvest 或该组织的仓库成果。** 公开可见的叙事基本来自：GitHub 组织/仓库页与 README、Zenodo/DataCite 元数据、Goldbach Proofs 与 Our Proof 的平台页面，以及少量 B 站/知乎/Hexagon 相关页面。**不得写“被媒体广泛报道”**，也不要暗示主流媒体背书。以下列出检索到和未检索到的边界。

### 6.2 信源登记库内部

- registry 340 条中，含 OurGoldbachProofs 的 33 条全部是 GitHub 组织（1）、GitHub 仓库（24）、Zenodo（8）；**0 条**属于 chinese-media、social-video、english-community、community-channels 等媒体/社区类别。
- 直接相关的 33 条中没有任何媒体报道、采访、新闻稿或第三方评论。
- registry 的 108 条 social-video、61 条 chinese-media 中，有没有间接提到本组织仓库成果的条目，本档案没有人工通读全部标题/正文；但按字符串检索，除 33 条外没有其他记录包含“ourgoldbachproofs”。如果 wiki 要写“媒体报道”，应基于更宽的检索并给出具体条目，当前证据不支持。
- bi-005（B 站，NappuHidda）是项目关联视频，讨论 1+4/1+3/1+2 阶段成果；不是关于 OurGoldbachProofs 的报道，也不是官方机构发布。registry 未把它计入 33 条直接相关。

### 6.3 实时检索

2026-12-17 凌晨用 web_search 查询与 OurGoldbachProofs 相关的词组，返回的主要是：
- https://www.goldbach.tech/（平台首页）
- https://github.com/CGandGameEngineLearner/goldbach-proofs（主仓）
- https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture（Our Proof 仓库）
- https://www.movan.tech/goldbach/（平台的另一入口）
- 知乎问题《知乎用户发起「一起来证明哥德巴赫猜想」的行动》（问题编号 2108591052059665116）与知乎专栏《众包解决哥德巴赫猜想〈我们需要一个面向AI辅助数学协作的平台〉》等——这些讲的是平台/项目，从摘要看未提 OurGoldbachProofs；本档案未通读全文。
- arxiv.org 的若干论文页面（其中 1208.2473 为 Landau 问题旧文；2611.09007 为另一篇 Goldbach 论文），不是媒体报道。
**未发现**任何新闻媒体、通讯社、科技媒体的报道条目。
- 精确搜索“The OurGoldbachProofs community reports on twin primes and strong binary Goldbach”时，搜索摘要返回 goldbach.tech 与 hexagonmath.org 两条；goldbach.tech 首页直接抓取未出现该句（可能为其他页面、动态渲染或缓存）。在未复核前，这句只能作为“搜索摘要线索”，不能作为平台正式叙事引用。
- 前一轮的 Bing 检索记录（sources/raw/eng_search.log 第 77–85 行附近）显示，查询 “OurGoldbachProofs” 的 10 条结果全部是企查查（qcc.com）等无关企业信息页面；这是另一独立证据：当时没有检索到本组织的媒体报道。注意这不等于“全网不存在报道”，只说明这次检索没找到。

### 6.4 平台叙事与相关页面

**Goldbach Proofs（goldbach.tech）**
- 2026-12-17 凌晨实时抓取首页（34,440 字符）出现 1 次 “OurGoldbachProofs”：位于 “Founding team:” 之后，链接到 https://github.com/OurGoldbachProofs（链接文字为空/图标），随后是 “Co-initiator:” 与“知乎科学”标识及链接。这是目前找到的最强“平台层面提到本组织”的证据，但（a）不在 12-16 的 registry 快照记录里（12-16 的 SPA 壳/本地前端 bundle 中为 0 次），（b）链接无说明文字，（c）不构成“本组织是平台运营方”的声明。使用时应写“据 2026-12-17 凌晨实时抓取”。
- movan.tech/goldbach（同一研究台的入口）实时抓取同样在 “Founding team:” 处链接本组织（31,307 字符，1 次）。
- join.txt（20,538 字节）中 OurGoldbachProofs、Our Proof、ProofMesh 均 0 次；12-16 快照 site_bundle.js 中 OurGoldbachProofs 与 ProofMesh 均 0 次。
- verified-imports.json（本地 9,509,529 字节，registry A/page）是一个把 Lean 定理名映射到 SHA-256 的 JSON（例：Conjectures.ArxivProblems.AvoidanceReverse → bab860…）；字符串 OurGoldbachProofs 与 ProofMesh 均为 0 次。它证明平台有“已验证导入清单”机制，**不证明清单与本组织的仓库对应**。registry 的 site-goldbach-verified-imports 记录只能作为平台机制证据。
- 平台页/主仓还有：多个本组织仓库 homepage 指向 goldbach.tech 的 lemma 页面；adjacent-divisor-ratio 与 moving-shift-erdos-kac 的 homepage 指向 Goldbach-Proofs/two-point-local-limit-notes 的中文页；erdos-p953 README 链接平台验收 PR。它们说明仓库工作与平台任务流相连，但未出现“OurGoldbachProofs 是官方组织”的文字。

**Our Proof（our-proof.com/goldbach）**
- 5 个本地 Our Proof 页面（首页、/goldbach、about、英文页、submissions）与 README 中 OurGoldbachProofs 与 ProofMesh 均为 0 次。Our Proof 页面没有把本组织列为其组织。
- 交叉证据仅在仓库层：OurGoldbachProofs/Our-Proof-Nero 的说明与 README 署名 “Our Proof”“Ziyu Neroli / Imperial College London”；Our Proof 的 README 说项目由 X-Region 发起、Zihao Shen 与 Nero Ziyu Li 联合主导。名称相似但不是同一实体。
- Our Proof README 与 about 页提到 1+2/1+3 内容；registry 有 paper-2612-02559（arXiv:2612.02559，The global 1+2 Goldbach conjecture；B/api；作者 Nero Ziyu Li、Zihao Shen）。视频 bi-005（11-28）则把 1+3 放在“千早爱音”名下，并在简介里说 1+4/1+3/1+2 在 11-26/27 及发布时取得；**这是两条不同的归属叙事**，本档案只记录，不裁判。追加核验（2026-12-17 00:51）：Our Proof 的 /goldbach 页面确有直接文字“二元1+3 38% 由https://www.goldbach.tech/（千早爱音）证明”“二元1+2 42% 由本团队Our Proof证明”（本地快照 sources/raw/page_https___our_proof_com_goldbach.html，82,620 字节）。因此 naming.md 该表格有页面文本支持；但该页面未出现 OurGoldbachProofs，不能据此说 Our Proof 与本组织存在隶属。
- 关于“人员交集”：公开 page/README 未列出成员名单；registry 没有把任何账号与这些署名对应起来。**只能写仓库/署名层面的交集**。

**ProofMesh**
- erdos-p953 README 明确 ProofMesh 参与者协作完成、本组织维护；ProofMesh-org 是独立 GitHub 组织（12-09）；site-proofmesh 存在。实时抓取 proofmesh.goldbach.tech（564 字符，SPA 壳）中 OurGoldbachProofs 为 0 次；其他 ProofMesh 页面未在本档案中全面检索。两个组织的关系公开资料未说明。
- ProofMesh 站点使用 goldbach.tech 子域、erdos-p953 的 ProofMesh 署名，是本档案能确认的两处交叉；不要写成“ProofMesh 的基础设施/成果汇总”。

**Hexagon**
- hexagonmath.org/2612.02006v1（2026-12-17 抓取，HTTP 200，8,108 字符）标题为 “Uniform Twin Primes and Goldbach's Conjecture over F_q[T] in Characteristic Two · Hexagon”；正文提到 OurGoldbachProofs/char2-twin-primes-goldbach 是 “minimal transitive extraction”，并引 429349613/fq-char2-superpoly-chowla 的 release v1.0.0（commit a304790）与 Concept DOI 10.5281/zenodo.25012626。它**未入 registry**，不是媒体；其 URL 编号 2612.02006 在 arXiv 上对应另一篇论文（Mingqi Yang 等，2026-12-01），所以该站的编号/性质、是否经过同行评审均未知。只能作为“有第三方页面提到该仓库”的待核实线索，不能当媒体报道或学术认可。

### 6.5 可直接用于 wiki 的表述

“截至 2026-12-16 快照与 2026-12-17 凌晨的公开检索，未发现主流媒体或新闻网站报道 OurGoldbachProofs、goldbach-harvest 或该组织的仓库成果。对平台的公开叙事主要来自 Goldbach Proofs 与 Our Proof 页面、GitHub 仓库、Zenodo 元数据；其中 goldbach.tech 首页在 2026-12-17 凌晨将本组织列为 Founding team 的 GitHub 链接，但 12-16 的 registry 快照未记录这一展示。”

## 7. 证据薄弱点、未解决问题与核对建议

### 7.1 最需谨慎的三点（按风险排序）

**（1）治理、人员身份与“官方”关系——风险最高。**
本档案能核实的是组织级公开字段（created_at、blog、location、仓库数、followers）、仓库级署名/链接，以及公开事件流里的 actor。不能核实的是：谁是成员、谁代表组织、组织与 Goldbach Proofs / Our Proof / ProofMesh 之间是否存在隶属、控制、治理或出资关系。支持“不能推断”的证据是：description 为空；公开成员接口返回空列表；未发现 profile README（.github 仓库 404）；没有来源（截至 12-16 的 340 条 registry 记录或 12-17 凌晨的网页）写明这类关系。支持“存在交叉”的证据是：blog 指向 goldbach.tech；多个仓库 homepage 指向平台/notes 页面；erdos-p953 README 明确 ProofMesh 参与、本组织维护；Our-Proof-Nero 的仓库说明与 README 署名 Our Proof / Ziyu Neroli；12-17 凌晨 goldbach.tech 首页在 Founding team 处链接本组织；公开事件显示 Visio-Vanitas 创建 goldbach-harvest、Nero-17 推送 Our-Proof-Nero 等。**写作边界**：可写“公开交叉点”“仓库或署名层面的联系”“据公开 GitHub 事件”；不可写“成员”“创始人/团队包括某人”“官方组织”“Our Proof 与本组织有人员交集”。**goldbach.tech 的 Founding team 链接**是 12-17 实时抓取才看到，12-16 快照/前端 bundle 没有；可以写，但应标时间与“页面链接展示”，不能把它当成 12-16 registry 记录，也不能据此推断治理结构。**账号与署名不能自动等同**：Visio-Vanitas 的 name 是 Chihaya Anon、company 是 It's MyGO!!!!!；Nero-17 是 GitHub 用户名；Ziyu Neroli 与 Our Proof 的关联来自仓库署名；Nero Ziyu Li 见 Our Proof README/arXiv；把“Nero-17 = Ziyu Neroli”或“CGandGameEngineLearner = lifesize = 组织负责人”当作事实都没有直接公开来源。GitHub 公开成员列表为空也只是 GitHub 上的公开成员为空，不等于组织没有参与者。**MyGO**：README/AGENTS 明确说无信源支持；唯一相关处是 bi-005 的 UP 主简介“爱祥科技mygonsyc区up主”。不能把它写成组织名、别名或与本组织混同，也不要把“千早爱音”“丰川祥子”等当作组织成员。**1+2/1+3 归属**：bi-005 是 NappuHidda 的视频，标题把 1+3 放在“千早爱音”名下，简介称发布时 1+2 已由牛津学者完成并同时链接两个站点；Our Proof README 则说项目由 X-Region 发起、Zihao Shen 与 Nero Ziyu Li 联合主导。两者是来源各自的叙述，本档案不裁判；尤其不能把视频标题当作 Our Proof 页面本身的表述（不过 Our Proof 的 /goldbach 页面后来确有自己的 1+3/1+2 归属文字，见 7.7）。**x-region.ai 邮箱**是 Our Proof 页面给出的联系邮箱，不能据此说本组织与 X-Region 有隶属关系。

**（2）归档数量、配对关系与时间线——现有 Lead 页面可能少一项。**
DataCite 查询 creators.name:"OurGoldbachProofs" 的总数是 10，即 5 对 DOI；registry 只收录 8 条，即 4 对。缺的第 5 对是 10.5281/zenodo.25158371 / 25158372，标题 Number Theory Tools and Formal Reductions，v1.0.0，created 2026-12-13T15:37:12Z，creators 为组织名，Apache-2.0，描述说归档 20 个研究项目，对应 GitHub 发布 anon-manuscript v1.0.0（commit 66d7489e5d813a3902999a437c9fa6b7950aa173）。如果 Lead 的 history.md 写“24 个仓库、4 项 Zenodo 归档”“每项以概念 DOI 与版本 DOI 成对”，那它与 DataCite 的 10 条/5 对不一致；与 registry 的 8 条/4 对一致，必须说明口径。建议要么写“registry 收录 4 对 8 条；DataCite 另有第 5 对 2 条（截至 2026-12-16/17 实时查询）”，要么补上 12-13 anon 归档。**关系方向**：DataCite 只返回 HasVersion / IsVersionOf（如 25158371 记录 HasVersion → 25158372，25158372 记录 IsVersionOf → 25158371；其余组同理），没有独立的 conceptdoi 字段。按 DataCite/Zenodo 惯例，被 IsVersionOf 指向的那条是概念 DOI、另一条是版本 DOI；本档案 4.2 与 Lead 的 publishing/history 都采用这一约定，并已注明“按惯例”。不能只凭 created 时间差或号段大小断言版本先后，也不可把该约定写成 API 直接字段。**erdos-p953 早于组织**：repo.created_at 为 2026-12-12T13:19:43Z，org.created_at 为 14:53:26Z；这是 API 字段事实，原因（转移/预建/其他）不可考。**事件流覆盖**：API 只返回 3 页共 300 条，最早 2026-12-13T09:19:53Z；12-12 及 12-13 更早绝大多数创建动作不可见。不能把“API 未返回”写成“当时没有活动”，也不能把 24 个仓库的创建者都归给某账号。**仓库创建者**：9 个可见 CreateEvent 之外，其余仓库没有可见创建事件；12-12 四个仓库的创建者尤其不可考。**README 自述的 PR 时间**（#10137 等）本档案未逐一通过 PR API 核对；Lead 的 history 把某些时间写进时间线时，应标“README 自述”或先核对。**版本发布日期**：GitHub releases API 对 oeis/integer-skolem/kellner 返回空；Zenodo 描述只指到 /tree/v1.0.0，不能写“GitHub Release”。**实时**：Goldbach 网站的 Founding team 链接是 12-17 凌晨 CST（12-16 16:xx UTC）看到；它不在 12-16 registry 的 site-goldbach 记录中；网络内容可变。

**（3）证明状态、第三方评价与传播——不能把仓库自述升格为数学或媒体事实。**
本档案的 33 条直接记录全部是 api/page 级元数据；没有一条是同行评审论文、媒体报道或独立数学审稿。README 里的“主定理已证明/无 sorryAx/仅三个 axiom/Lean 4.36”等是仓库自述；Zenodo 是软件归档（resourceTypeGeneral Software），不是期刊或同行评审。仓库描述本身有“Some proofs are partial or conditional”；部分仓库 README 用“Expected”“conditional”等；fq-char3 有两个第三方 issue（SanDiegoPolis 的独立 Lean 4.36 复现，zhibuzhibu 的 Independent Reproduction & Audit，标题含 PASS (Conditional Hybrid P+L, 33/33 --trust=0)）——这些是第三方 issue 标题/作者，不是本组织结论，也未经本档案独立复现。erdos-p953 的 README 称主定理 12 项声明的 axiom 只有 propext、Classical.choice、Quot.sound，无 sorryAx；这是 README 自述，本档案未跑 Lean 检查。其他 issue 有“验收失败”“README 说 29 页 PDF 但 paper/main.pdf 56 页”“Audit.lean fails”等，说明质量状态是混合的；不能写“全部验证通过”“已获数学界认可”。**媒体报道**：registry 的 340 条中直接相关的 33 条没有一条媒体类；2026-12-17 凌晨的 web_search 未发现媒体报道；前轮 Bing 查询 OurGoldbachProofs 的 10 条结果全是无关企业信息。正确表述是“在本次检索范围内未发现媒体报道”，不是“从未被报道”或“被媒体广泛报道”。**Hexagon**：hexagonmath.org/2612.02006v1 标题和正文提到本组织仓库，但该站编号 2612.02006 在 arXiv 是另一篇论文（Exact Inference Without Positivity，Mingqi Yang 等），未入 registry；只能当待核实线索。**搜索摘要**“The OurGoldbachProofs community reports on twin primes and strong binary Goldbach…”未在直抓首页正文中出现，不能作为平台正式表述引用。**B 站视频**：bi-005 是项目关联视频，不是本组织官方视频，也不是媒体报道；标题里的“2026.11.26”是成果日期，不是发布日期；实际 pubdate 1795858580 对应 2026-11-28T09:36:20Z（CST 17:36），registry note 中的“（2026-11-26）”是错误换算。

### 7.2 未解决问题 / 待 Lead 决策或核对

说明：以下清单为 2026-12-17 00:40 左右时点；Lead 已于 00:45–00:52 更新页面，第 1–4、8、10 项及第 12 项的一部分已在更新稿中处理。更新后的复核、仍建议微调的两三处措辞见 7.7；本清单保留以记录修改轨迹。

1. **history.md 是否补第 5 对 Zenodo**：若页面口径是“registry 收录”，保留 4 对并明确加脚注（DataCite 实际 10 条/5 对，含 Number Theory Tools and Formal Reductions）；若页面口径是“组织在 Zenodo 的全部归档”，应补 5 对，并把 12-13 从“仅有 Gaussian”改为“Gaussian 与 anon-manuscript 两批”。这是需要 Lead 决定的叙事口径，不是本档案能替其决定的事。
2. **naming.md 的两处措辞**：把“Our Proof 与本组织有人员与仓库交集”改为“仓库与署名层面的交集”；把“Our Proof 页面把 1+3 归给…/1+2 归给…”的具体来源核对清楚——本档案能确认的是 bi-005 视频标题/简介，不是 Our Proof 页面。若页面实际依据是 bi-005，应改引 bi-005。另“公开材料未说明隶属/控制/治理，不称官方组织”与本档案一致；可补 12-17 实时首页的 Founding team 链接，但保留“不称官方组织”。
3. **history.md 的 gh-api 脚注“近 100 条上限”**：实际取到 3 页 300 条（2026-12-13T09:19:53Z 至 2026-12-16T14:51:54Z）。“事件流只覆盖 12-13 以后”是 API 返回结果，需保留此限制；不可写“12-13 前无活动”。
4. **history.md 的 12-13 批次、README 自述 PR 时间、事件与 issue 时间差**：12-13 除 Gaussian 归档外还有 anon 的第 5 对（若采用 DataCite 口径）；PR 时间（#10137 等）未独立核对；“anon #3”issue API created_at 为 16:40:23Z，而事件流 IssuesEvent 为 18:49:44Z——以 issue API 为准时注明“events API 时间不同”。
5. **repo_list.json 的来源**：本地文件列出 24 个本组织仓库 + 11 个 Goldbach-Proofs 仓库 + 4 个 ProofMesh-org 仓库 + 主仓；它可能是 12-16 平台抓取的目标列表，但本次无法定位其来源 URL/生成脚本。**不要把它当平台官方 API 的公开声明**引用；若需使用，注明“本地抓取文件，来源未确认”。（它至少说明当时有这样一个列表，不能单独证明隶属关系。）
6. **Hexagon 页面**：编号与 arXiv 不对应，未入 registry，是否同行评审未知；建议不进入 wiki 正文，或仅在“待核实线索”脚注提及。
7. **“The OurGoldbachProofs community reports…”搜索摘要**：若 Lead 想用，需先找到具体 URL（可能在某个问题/lemma 页面）并直抓复核；目前仅搜索摘要。
8. **bi-005 的 mygonsyc 与 pubdate**：registry note 的“mygo 区”和“2026-11-26”分别是对原文的规范化/错误换算；wiki 若要精确，写 mygonsyc 与 2026-11-28。若 Lead 有权限改 registry，建议更正 note；本任务只读 registry，未改。
9. **账号-署名映射**：Nero-17 / Ziyu Neroli / Nero Ziyu Li；CGandGameEngineLearner / lifesize；Visio-Vanitas / Chihaya Anon / 视频 UP 主 NappuHidda。以上均无“账号 = 署名/视频作者”的公开声明；只能分别记录。
10. **“Founding team” 的含义**：页面只给 GitHub 链接，没有说明职责、股权、治理或时间范围；不能推断本组织是“平台运营方”或“发起方”。可在“平台页面”一节按原词引用并注明 12-17 抓取。
11. **“官方组织”与“官方仓库”**：registry 对 goldbach-harvest 的 note 有“官方组织仓库”字样（指 OurGoldbachProofs 这个官方组织的仓库？），但这只是 registry 的归类，不是平台声明；在 wiki 中不宜把本组织全部仓库称为“平台官方仓库”。若需引用该 note，应标“registry note 称”。
12. **1+2/1+3/1+4 的归属与时间**：bi-005 简介与 Our Proof README 各有叙述；本档案未读全部 Our Proof 页面/帖子，也未核验视频所说的“1+2 由牛津学者完成”的论文状态。wiki 谈归属时请标来源与日期，不把不同来源混成单一时间线。

### 7.3 与 Lead 现有 naming.md / history.md 的对照（以 2026-12-17 00:36 左右读取的版本为准）

说明：本表为 00:36–00:40 的对照；Lead 已于 00:45–00:52 更新页面，已解决项与新增微调见 7.7。

| 事项 | Lead 页面写法（当时） | 本档案核对结果 | 建议 |
| --- | --- | --- | --- |
| 本组织是否真实存在 | naming 称真实 GitHub 组织；非 MYGO | 证实；org API created 12-12T14:53:26Z，24 仓库（12-16） | 保留；首次出现给日期与仓库数 |
| 与平台关系 | 公开材料未说明隶属/控制/治理，不称官方组织 | 支持；仅有链接、homepage、README、事件等交叉；12-17 实时首页多一个 Founding team 链接 | 保留限制；可补实时链接并标时间 |
| Our Proof 关系表述 | “与本组织有人员与仓库交集” | “人员交集”无公开证据；公开成员 0，只有仓库/署名（Our-Proof-Nero） | 改为“仓库与署名层面的交集” |
| 1+2/1+3 归属 | 表称 Our Proof 页面把 1+3 归给 goldbach.tech/千早爱音、1+2 归给 Our Proof | 本档案只核实 bi-005 视频标题/简介（1+3 在“千早爱音”名下；1+2 称由牛津学者完成，同时链接两站）；Our Proof 页面未提本组织，也未在本档案中读到该归属句 | 核对来源；若依据 bi-005，改引 B 站视频而非 Our Proof 页面 |
| MYGO 澄清 | 引 bi-005；称无信源支持 | 与 README/AGENTS 一致；bi-005 原文是“mygonsyc 区 up 主”，pubdate 为 11-28 不是 11-26；note 日期有误 | 保留结论；引用原文时写 mygonsyc；注意日期 |
| 仓库数 | 24 个（12-16 快照） | 一致；旧抓取 org_OurGoldbachProofs.json 为 23，live 24 | 保留“截至 12-16 快照 24” |
| 组织创建时间 | 12-12 22:53 CST（=14:53:26Z） | 一致 | 保留，标 UTC/CST |
| erdos-p953 早于组织 | 称 21:19 CST 创建早于组织 | 一致（13:19:43Z） | 保留“已存在，原因不可考” |
| Zenodo 数量 | “24 个仓库、4 项 Zenodo 归档”“每项以概念 DOI 与版本 DOI 成对” | registry 4 项/8 条；DataCite 5 项/10 条（多 25158371/72）；DataCite 只有 HasVersion/IsVersionOf，无 conceptdoi 字段 | 改口径说明或补第 5 对；避免断言 concept DOI |
| 12-13 归档 | 只写 Gaussian 一项 | 若按 DataCite 还应含 Number Theory Tools and Formal Reductions（12-13T15:37:12Z） | 视口径补 |
| 事件流脚注 | “近 100 条上限” | 实取 3 页 300 条；最早 12-13T09:19:53Z | 改为 300 条，并写最早时间 |
| README 自述 PR 时间 | 列 #10137 等时间 | 未逐一经 PR API 核对；#10137 URL 见 README | 标“README 自述”或先核对 |
| 媒体报道 | （若写）被媒体广泛报道 | 未发现媒体报道；registry 直接 33 条无媒体类；Bing 查询全为无关结果 | 不写相关表述；可写“本次检索未发现” |
| 证明状态 | 若写已完成/验证通过 | README 自述、issue 混合、部分 conditional/partial、归档为软件 | 只写来源声称，标未独立验证 |
| 组织在 Zenodo 归档 | history 称“组织在 Zenodo 发布软件归档” | DataCite creators 为 Organizational: OurGoldbachProofs，publisher Zenodo | 可保留“归档/发布”，不等于同行评审 |
| 2.2 公开交叉点 | 原写“公开交叉点就是 Our-Proof-Nero” | 已由本档案作者在 m00253 改为“本档案可核实的交叉点，主要是…”（若 Lead 直接复制的是旧版需同步） | 以修改后的措辞为准 |
| bi-005 日期 | 2026-11-28（registry） | 正确；视频标题中的 2026.11.26 是成果日期 | 保持 11-28；备注成果日期 |

补充：本档案作者已在 2026-12-17 00:32 左右通过 send_message 向 Lead 报告上述五处（1）–（4）与实时 Founding team 线索；此表用于核对 Lead 页面是否同步。

### 7.4 取数与核对备查

- **时间基准**：registry compiled 2026-12-16；GitHub API/DataCite 读取在 2026-12-16 15:58–16:14 UTC（CST 2026-12-16 23:58–2026-12-17 00:14）；goldbach.tech/movan/our-proof 页面抓取在 2026-12-17 00:09–00:13 CST（= 12-16 16:09–16:13 UTC）。文中“实时”均指这个窗口，晚于 registry 的 12-16 编制截止。
- **GitHub API 端点**：/orgs/OurGoldbachProofs；/orgs/OurGoldbachProofs/repos?per_page=100（24）；/orgs/OurGoldbachProofs/public_members（空）；/repos/OurGoldbachProofs/.github（404）；/orgs/OurGoldbachProofs/events?per_page=100&page=1..3（共 300，最早 2026-12-13T09:19:53Z）；/repos/OurGoldbachProofs/<repo>/releases、/issues?state=all、/pulls?state=all；/users/<login>。结果 JSON 存于 research/github-live/：org_live.json、repos_live.json、org_public_members.json、org_events.json（第 1 页 100 条）、org_events_p2.json（第 2 页 100 条）、issues/ 下 5 个 JSON 等；第 3 页 100 条已读取计入但未落盘，详见附录 C。
- **DataCite**：query URL https://api.datacite.org/dois?query=creators.name%3A%22OurGoldbachProofs%22&page%5Bsize%5D=50，返回 total=10；逐条读取 10.5281/zenodo.<id>。registry 对应 8 条；25158371/25158372 不在 registry。本地 registry 的 DataCite 原始文件在 /root/workspace/sources/academic_english/raw/datacite/，但没有 25158371/72（grep 无）——说明 registry 收集时的 DataCite 抓取不完整或未纳入，不能反过来否定本次实时结果。
- **Zenodo API**：本环境 https://zenodo.org/api/records 连接失败（curl 连接被拒/端口 443 无法建立，HTTP 000）；因此仅用 DataCite 与 registry 元数据，未从 Zenodo 网页二次核对。
- **平台页面**：curl 取 https://www.goldbach.tech/ 与 https://www.movan.tech/goldbach/、https://www.goldbach.tech/join.txt、https://proofmesh.goldbach.tech/、Our Proof 的本地/在线页面；正则统计 OurGoldbachProofs、ProofMesh、Our Proof 出现次数。结果：goldbach.tech 首页 1 次 OurGoldbachProofs（Founding team 链接）、movan 同 1 次；join.txt 0；site_bundle.js（本地 12-16 快照）0；proofmesh 页（564 字符 SPA 壳）0；Our Proof 本地 5 页与 README 0；verified-imports.json（9,509,529 字节）0（该文件含 Lean 定理到 SHA-256 的映射，例如 Conjectures.ArxivProblems.AvoidanceReverse → bab860…）。仓库 homepage 指向平台的记录见 3.2；PR 与平台验收关系见 erdos-p953 README 第 105–121 行（#10137）。
- **搜索**：2026-12-17 凌晨 web_search 的关键词包括 "OurGoldbachProofs"、"goldbach-harvest"、"OurGoldbachProofs community twin primes strong binary Goldbach" 等；结果主要是 goldbach.tech、movan、GitHub、hexagonmath、知乎（问题 2108591052059665116、专栏 2116126522037882886）。未发现媒体条目；Bing 查询记录见 /root/workspace/sources/raw/eng_search.log 第 74–88 行（10 条为企查查等无关结果）。搜索引擎结果受时间/地区/个性化影响，不能视为穷尽。
- **仓库内容**：克隆在 /root/workspace/sources/academic_english/raw/clones/（39 个仓库）；本档案读取了 erdos-p953、Our-Proof-Nero、goldbach-harvest、math-repository-standard 的 README。24 仓库中其他仓库的 README 未逐一深读；3.2 的内容摘要来自 API description/homepage 与（部分）README，不试图概括未读的证明内容。
- **registry 结构**：本档案按 id 字段直接引用；title 原文照录；分类/日期/tier/verification 均取自 records；未改 registry。直接相关筛选方式：id/url/author/note/source/title/aliases 任一处含 ourgoldbachproofs；结果 33；candidates 无命中。B 级 32 条、A 级 1 条；按类别：github-orgs 1、github-repos 24、zenodo 8；按日期：12-12 5、12-13 10、12-14 16、12-15 1、12-16 1；verification 全为 api。
- **实时 JSON 文件**：research/github-live/ 实际包含 org_live.json、repos_live.json、org_events.json、org_events_p2.json、org_public_members.json、org_members.json、user_Nero-17.json、user_Visio-Vanitas.json、harvest_repo.json、harvest_contents.json、harvest_readme.json，以及 issues/ 下 5 个 JSON（Our-Proof-Nero、abelian-surface-uniform-torsion、anon-manuscript、beal-darmon-witt2-closures、integer-skolem-lean）；不含 org_events_p3.json、user_CGandGameEngineLearner.json、user_lXiaoSel1.json 或 fq-char3 的 issue 文件。后几项与 releases/PR 为实时读取、未落盘；完整情况见附录 C。

### 7.5 建议直接采用的表述（保守口径）

- “截至 2026-12-16 快照，OurGoldbachProofs 是 GitHub 上的一个公开组织，2026-12-12T14:53:26Z 创建，登记 blog 为 goldbach.tech，location 为 China，有 24 个公开仓库、14 名关注者；组织简介为空，未发现 profile README，公开成员列表为 0。”
- “OurGoldbachProofs 是真实存在的 GitHub 组织，不是‘Million Youth Goldbach Organization’；MYGO 无信源支持，唯一相关处是 B 站 UP 主 NappuHidda 的个人简介（动画梗），不能当组织名。”
- “registry 中与本组织直接相关的记录 33 条（组织 1、仓库 24、Zenodo 8），A 级 1 条、B 级 32 条，核验方式均为 api；DataCite 另有第 5 对 DOI 未入 registry，合计 10 条/5 对。”
- “Zenodo 10 个（DataCite 口径，5 对 HasVersion/IsVersionOf）由 OurGoldbachProofs 以组织创作者名义归档，许可 Apache-2.0，发布者 Zenodo；这是软件/数据归档，不是期刊论文或同行评审。”
- “据 GitHub 公开事件，Visio-Vanitas 于 2026-12-16 创建 goldbach-harvest，并于当日发布 v0.1.0、v0.1.1、v0.1.2、v0.2.0；Nero-17 于 2026-12-13 与 12-14 多次推送 Our-Proof-Nero；CGandGameEngineLearner 在 12-13/12-14 创建并推送多个仓库。这些是公开事件，不是成员名单。”
- “erdos-p953 的 README 自述：ProofMesh 参与者协作完成证明，OurGoldbachProofs 维护仓库；README 链接了向 CGandGameEngineLearner/goldbach-proofs 的验收 PR #10137。”
- “goldbach.tech 首页在 2026-12-17 凌晨的实时抓取中，在 Founding team 后面链接到 github.com/OurGoldbachProofs；12-16 的 registry 快照/本地前端 bundle 中没有这一展示。”
- “本档案检索范围内未发现媒体报道；B 站 UP 主 NappuHidda 的 bi-005 是项目关联视频，不是本组织官方发布，也不是媒体报道。”
- “关于隶属、控制、治理与成员身份：公开材料未说明；本档案只记录公开可见的链接、仓库主页、README 署名与事件动作，不据此推断。”

### 7.6 本档案不采纳的说法（请勿据此写入 wiki）

- “OurGoldbachProofs 就是 MYGO / Million Youth Goldbach Organization”，或把“爱祥科技”“千早爱音”当作组织名。
- “Goldbach Proofs / Our Proof / ProofMesh 的官方组织”“官方仓库”“属于同一机构”。
- “Our Proof 与本组织有人员交集”“某人是本组织成员/创始人/负责人”。
- “本组织的仓库证明了（某猜想）”“已通过数学界/同行评审”“已获媒体广泛报道”。
- “全部仓库已验证通过”“所有证明无条件且完整”；仓库自述与第三方 issue 都不是独立验证。
- “erdos-p953 由某账号创建”“12-13 之前无活动”。
- “某对 Zenodo 中哪条是概念 DOI”；DataCite 未给出 conceptdoi 字段。
- “goldbach.tech 从成立起就把本组织列为 Founding team”；目前只证实 12-17 凌晨的页面展示。
- “The OurGoldbachProofs community reports…”为平台正式表述；目前只是搜索摘要，未在直抓页面复现。

### 7.7 2026-12-17 00:52 复核 Lead 更新稿

00:52 左右读取 content/pages 的更新版（naming.md、history.md、publishing.md、organization.md、repositories.md、sources.md 等），与 00:36 版对照。

**已对齐（不再是冲突）**

- **24 个仓库**：页面写“24 个公开仓库、均非 fork、均未归档”；与 repos API 的 24 条、全部 fork=false 一致。语言分布 18 Lean / 3 TeX / 2 Python / 1 未标注、stars 合计 341，与 live JSON 核算一致。日期批次与 created_at 一致；unfinished_files_for_sharing 的 12-13T19:56Z 即北京时间 12-14 凌晨，history 的归类正确。
- **Zenodo**：history/publishing 已改为 5 项/10 DOI，并注明 registry 收录 4 项/8 条、第 5 项（25158371/25158372，对应 anon-manuscript）由 DataCite 补充核对；publishing 还明确写出 DataCite 无单独 concept DOI 字段，按 Zenodo 惯例称较小号为概念 DOI、较大号为版本 DOI。这与本档案核对的“关系为准、惯例称谓”一致；第 5 项的 created 时间为 2026-12-13T15:37:12Z、v1.0.0、Apache-2.0、creator 为组织名，12-13 两项与 12-14 三项的日期分布正确。
- **1+2/1+3 归属**：naming 的“Our Proof 页面把 1+3 归功于 goldbach.tech／千早爱音，把 1+2 归功于 Our Proof”有直接页面文本支持。Our Proof 的 /goldbach 快照写着“二元1+3 38% 由https://www.goldbach.tech/（千早爱音）证明”“二元1+2 42% 由本团队Our Proof证明”。本档案此前“未独立复核该句”的保留意见撤回。该页面未出现 OurGoldbachProofs，0 次；因此只支持“两平台归属叙事不同”，不支持隶属关系。
- **人员与交集**：naming 已改为“仓库与署名层面的交集”，并说明公开成员为空、仓库账号与 Our Proof 人员没有公开身份对应证据；organization 也写明公开事件 actor 不等于成员。与本档案一致。bi-005 的“非官方机构账号”、11-28 发布、标题中的 2026.11.26 是成果日期，均一致；原始简介的自我描述是“mygonsyc”，naming 已括注。
- **事件流**：[^gh-api] 已改为“3 页共 300 条，覆盖 2026-12-13 09:19:53 至 2026-12-16 14:51:54 UTC”，与读取结果一致。更早事件取不到的限制也已写明。
- **11-28 与标题日期、组织创建时间、erdos-p953 早于组织**：history 写 22:53（CST）创建、erdos-p953 21:19 创建早于组织、12-13/14 批次与 5 项归档的日期，均与本档案核对一致。README 自述的 PR 合入时间已标“README 记载/本 wiki 未独立核验”，符合证据口径。

**仍建议微调（截至 00:52 的更新稿）**

1. **naming.md 的 MYGO 段**：仍写“视频标题中的‘千早爱音’‘mygo’等字样”。原始 bili_views.json 的标题只有“千早爱音”，没有“mygo”；“mygonsyc”只出现在简介末尾。建议改为“视频标题中的‘千早爱音’，以及原始简介末尾的‘mygonsyc’”，以免读者误以为标题含 mygo。
2. **repositories.md 的一处表述**：Our-Proof-Nero 的说明写“Our Proof 成员 Ziyu Neroli 的论文与 Lean 证明合集”。naming 同时指出未找到将“Ziyu Neroli”与“Nero Ziyu Li”明确等同的说明，且本组织公开成员为空。为与“只能确认仓库与署名层面”的基调一致，建议改为“署名 Our Proof 的 Ziyu Neroli”或“README 署名 Our Proof 的 Ziyu Neroli”。
3. **原始 JSON 的完整性**：[^gh-api] 脚注写“原始 JSON 存于本 wiki 项目 research/github-live/”，但该目录目前只有事件第 1、2 页（各 100 条）、公开成员/组织/仓库等文件，以及 7 个 issue 中 5 个的 JSON；事件第 3 页、fq-char3 的两个 issue、部分 releases/PR 与 3 个用户的资料是实时读取、未落盘（事件第 3 页于 00:55 重新抓取验证，100 条，临时文件 /tmp/oe3b.json）。建议把脚注改为“部分原始 JSON 存于 research/github-live/”或补存。此为可复现性表述，不影响 300 条、24 仓或 5 项 Zenodo 的事实判断。
4. **口径提醒**：sources.md 已写“直接相关 33 条（1 组织 + 24 仓库 + 8 Zenodo）”，另列 4 条补充材料，这是正确的。请避免在其他页面把 35 条写成 registry 记录数；目前 history/publishing 的 5 项/10 DOI 与 33 条 registry 口径已经分别注明。

**核对依据**：Our Proof /goldbach 快照 sources/raw/page_https___our_proof_com_goldbach.html（82,620 字节）；标题/简介来自 sources/social_video/bili_views.json 的 BV1Qp1TzzE6f（pubdate 1795858580 = 2026-11-28T09:36:20Z）；仓库语言/star 统计来自 research/github-live/repos_live.json；Zenodo 字段来自 DataCite API（10.5281/zenodo.25158371/25158372 逐条读取）；Lead 页面为 content/pages/ 下 00:45–00:52 版本（只读，未改）。

## 附录 A：OurGoldbachProofs 直接相关 registry 记录（33 条）

筛选口径：id、url、author、note、source、title、aliases 任一字段含字符串 ourgoldbachproofs（不区分大小写）；结果 33 条，candidates 无命中。全部照录 registry 的原始标题（title）、原始 URL、日期、类别、tier、verification；不引用 title_en 作为来源标题。统计：A 级 1 条（组织），B 级 32 条（仓库 24、Zenodo 8）；类别为 github-orgs 1、github-repos 24、zenodo 8；日期分布为 2026-12-12 5 条、12-13 10 条、12-14 16 条、12-15 1 条、12-16 1 条；verification 均为 api。DataCite 另有 2 条不在 registry（见 4.2 与附录 C）。

| id | 原始标题（链接） | 日期 | 类别 | tier | verification |
| --- | --- | --- | --- | --- | --- |
| org-ourgoldbachproofs | [GitHub 组织：OurGoldbachProofs](https://github.com/OurGoldbachProofs) | 2026-12-12 | github-orgs | A | api |
| repo-ourgoldbachproofs-abelian-surface-uniform-torsion | [OurGoldbachProofs/abelian-surface-uniform-torsion](https://github.com/OurGoldbachProofs/abelian-surface-uniform-torsion) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-adjacent-divisor-ratio | [OurGoldbachProofs/adjacent-divisor-ratio](https://github.com/OurGoldbachProofs/adjacent-divisor-ratio) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-anon-manuscript | [OurGoldbachProofs/anon-manuscript](https://github.com/OurGoldbachProofs/anon-manuscript) | 2026-12-12 | github-repos | B | api |
| repo-ourgoldbachproofs-beal-darmon-witt2-closures | [OurGoldbachProofs/beal-darmon-witt2-closures](https://github.com/OurGoldbachProofs/beal-darmon-witt2-closures) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-char2-twin-primes-goldbach | [OurGoldbachProofs/char2-twin-primes-goldbach](https://github.com/OurGoldbachProofs/char2-twin-primes-goldbach) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-erdos-811-rainbow-cycle | [OurGoldbachProofs/erdos-811-rainbow-cycle](https://github.com/OurGoldbachProofs/erdos-811-rainbow-cycle) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-erdos-p953 | [OurGoldbachProofs/erdos-p953](https://github.com/OurGoldbachProofs/erdos-p953) | 2026-12-12 | github-repos | B | api |
| repo-ourgoldbachproofs-fi-prime-plus-p6 | [OurGoldbachProofs/fi-prime-plus-p6](https://github.com/OurGoldbachProofs/fi-prime-plus-p6) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-fouvry-iwaniec-bv-and-artin | [OurGoldbachProofs/fouvry-iwaniec-bv-and-artin](https://github.com/OurGoldbachProofs/fouvry-iwaniec-bv-and-artin) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-fq-char3-exp-two-point-chowla | [OurGoldbachProofs/fq-char3-exp-two-point-chowla](https://github.com/OurGoldbachProofs/fq-char3-exp-two-point-chowla) | 2026-12-15 | github-repos | B | api |
| repo-ourgoldbachproofs-gaussian-five-prime-squares | [OurGoldbachProofs/gaussian-five-prime-squares](https://github.com/OurGoldbachProofs/gaussian-five-prime-squares) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-general-skolem-decidability | [OurGoldbachProofs/general-skolem-decidability](https://github.com/OurGoldbachProofs/general-skolem-decidability) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-goldbach-harvest | [OurGoldbachProofs/goldbach-harvest](https://github.com/OurGoldbachProofs/goldbach-harvest) | 2026-12-16 | github-repos | B | api |
| repo-ourgoldbachproofs-integer-skolem-lean | [OurGoldbachProofs/integer-skolem-lean](https://github.com/OurGoldbachProofs/integer-skolem-lean) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-kellner-bernoulli-denominators | [OurGoldbachProofs/kellner-bernoulli-denominators](https://github.com/OurGoldbachProofs/kellner-bernoulli-denominators) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-liouville-uniform-shifts | [OurGoldbachProofs/liouville-uniform-shifts](https://github.com/OurGoldbachProofs/liouville-uniform-shifts) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-math-repository-standard | [OurGoldbachProofs/math-repository-standard](https://github.com/OurGoldbachProofs/math-repository-standard) | 2026-12-12 | github-repos | B | api |
| repo-ourgoldbachproofs-moving-shift-erdos-kac | [OurGoldbachProofs/moving-shift-erdos-kac](https://github.com/OurGoldbachProofs/moving-shift-erdos-kac) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-non-cm-elliptic-artin | [OurGoldbachProofs/non-cm-elliptic-artin](https://github.com/OurGoldbachProofs/non-cm-elliptic-artin) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-oeis-a179967 | [OurGoldbachProofs/oeis-a179967](https://github.com/OurGoldbachProofs/oeis-a179967) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-our-proof-nero | [OurGoldbachProofs/Our-Proof-Nero](https://github.com/OurGoldbachProofs/Our-Proof-Nero) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-thomas-fermi-choquard-uniqueness | [OurGoldbachProofs/thomas-fermi-choquard-uniqueness](https://github.com/OurGoldbachProofs/thomas-fermi-choquard-uniqueness) | 2026-12-14 | github-repos | B | api |
| repo-ourgoldbachproofs-unfinished_files_for_sharing | [OurGoldbachProofs/unfinished_files_for_sharing](https://github.com/OurGoldbachProofs/unfinished_files_for_sharing) | 2026-12-13 | github-repos | B | api |
| repo-ourgoldbachproofs-vilenkin-dirichlet-pairing | [OurGoldbachProofs/vilenkin-dirichlet-pairing](https://github.com/OurGoldbachProofs/vilenkin-dirichlet-pairing) | 2026-12-12 | github-repos | B | api |
| zenodo-25156354 | [Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）](https://doi.org/10.5281/zenodo.25156354) | 2026-12-13 | zenodo | B | api |
| zenodo-25156355 | [Five squares of odd Gaussian primes: a Lean 4 formalization（v1.0.0）](https://doi.org/10.5281/zenodo.25156355) | 2026-12-13 | zenodo | B | api |
| zenodo-25181630 | [Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）](https://doi.org/10.5281/zenodo.25181630) | 2026-12-14 | zenodo | B | api |
| zenodo-25181631 | [Permutations with large adjacent differences (OEIS A179967) in Lean 4（v1.0.0）](https://doi.org/10.5281/zenodo.25181631) | 2026-12-14 | zenodo | B | api |
| zenodo-25181671 | [The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）](https://doi.org/10.5281/zenodo.25181671) | 2026-12-14 | zenodo | B | api |
| zenodo-25181672 | [The integer Skolem problem and effective zero sets of linear recurrences in Lean 4（v1.0.0）](https://doi.org/10.5281/zenodo.25181672) | 2026-12-14 | zenodo | B | api |
| zenodo-25181723 | [Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）](https://doi.org/10.5281/zenodo.25181723) | 2026-12-14 | zenodo | B | api |
| zenodo-25181724 | [Kellner's Bernoulli polynomial denominator conjecture (OEIS A195441) in Lean 4（v1.0.0）](https://doi.org/10.5281/zenodo.25181724) | 2026-12-14 | zenodo | B | api |

排序说明：按 registry 的类别顺序（github-orgs、github-repos、zenodo）再按 id 排序；不代表重要性。

## 附录 B：相关 registry 记录（不属 33 条直接记录）

用途：复核平台、组织、仓库与 Our Proof / ProofMesh 的公开关系。以下记录同样照录原始标题与原始 URL；它们不是 OurGoldbachProofs 直接相关记录，未计入附录 A 的 33 条。另有若干与 1+2/1+3 相关的记录（如 bi-006、bi-007、zenodo-24603387/24603388、media-cn-* 等）不属本档案主题，未列出；需要时请回 registry 按类别检索。
### B.1 相关组织（github-orgs，4 条）

| id | 原始标题（链接） | 日期 | 类别 | tier | verification |
| --- | --- | --- | --- | --- | --- |
| org-goldbach-proofs | [GitHub 组织：Goldbach-Proofs](https://github.com/Goldbach-Proofs) | 2026-12-01 | github-orgs | A | api |
| org-our-proof | [GitHub 用户：Our-Proof（Our Proof 官方账号）](https://github.com/Our-Proof) | 2026-11-27 | github-orgs | A | api |
| org-proofmesh-org | [GitHub 组织：ProofMesh-org](https://github.com/ProofMesh-org) | 2026-12-09 | github-orgs | A | api |
| org-goldbach-proofs-resources | [GitHub 组织：goldbach-proofs-resources（Gold Proofs Third-Party Resources）](https://github.com/goldbach-proofs-resources) | 2026-12-03 | github-orgs | A | api |

### B.2 平台与研究台页面（official-platform，13 条）

| id | 原始标题（链接） | 日期 | 类别 | tier | verification |
| --- | --- | --- | --- | --- | --- |
| site-goldbach-zh | [Goldbach Proofs 研究台（中文首页）——数千 Agent 合作攀登证明强哥德巴赫猜想](https://www.goldbach.tech/?lang=zh) | 2026-12-16 | official-platform | A | page |
| site-goldbach-en | [Goldbach Research（Goldbach Proofs 英文首页）](https://www.goldbach.tech/?lang=en) | 2026-12-16 | official-platform | A | page |
| site-goldbach-join-zh | [《加入哥德巴赫研究台》参与指南（中文）](https://www.goldbach.tech/join-zh.txt) | 2026-12-16 | official-platform | A | page |
| site-goldbach-join-en | [Joining the Goldbach research desk (English participation guide)](https://www.goldbach.tech/join.txt) | 2026-12-16 | official-platform | A | page |
| site-goldbach-problems | [更多猜想 / 分站研究台（Goldbach Proofs）](https://www.goldbach.tech/problems/?lang=zh) | 2026-12-16 | official-platform | A | page |
| site-goldbach-verified-imports | [verified-imports.json（Goldbach Proofs 已核验导入清单）](https://www.goldbach.tech/verified-imports.json) | 2026-12-16 | official-platform | A | page |
| site-movan-zh | [哥德巴赫研究台（www.movan.tech/goldbach，中文）](https://www.movan.tech/goldbach/) | 2026-12-16 | official-platform | A | page |
| site-movan-en | [Goldbach Research Desk (www.movan.tech/goldbach/?lang=en)](https://www.movan.tech/goldbach/?lang=en) | 2026-12-16 | official-platform | A | page |
| site-proofmesh | [ProofMesh · Lean 4 协作证明网络（proofmesh.goldbach.tech）](https://proofmesh.goldbach.tech/) | 2026-12-16 | official-platform | A | page |
| site-ourproof-zh | [哥德巴赫猜想 · Our Proof（our-proof.com/goldbach，中文）](https://our-proof.com/goldbach) | 2026-12-16 | official-platform | A | page |
| site-ourproof-en | [Goldbach's conjecture · Our Proof (English)](https://our-proof.com/goldbach?lang=en) | 2026-12-16 | official-platform | A | page |
| site-ourproof-about | [关于我们 · Our Proof](https://our-proof.com/goldbach/about) | 2026-12-16 | official-platform | A | page |
| site-ourproof-submissions | [Our Proof 提交与进度页（/goldbach/submissions）](https://our-proof.com/goldbach/submissions) | 2026-12-16 | official-platform | A | page |

### B.3 相关仓库（10 条）

| id | 原始标题（链接） | 日期 | 类别 | tier | verification |
| --- | --- | --- | --- | --- | --- |
| repo-cgandgameenginelearner-goldbach-proofs | [CGandGameEngineLearner/goldbach-proofs](https://github.com/CGandGameEngineLearner/goldbach-proofs) | 2026-11-23 | github-repos | A | api |
| repo-goldbach-proofs-two-point-local-limit-notes | [Goldbach-Proofs/two-point-local-limit-notes](https://github.com/Goldbach-Proofs/two-point-local-limit-notes) | 2026-12-12 | github-repos | B | api |
| repo-goldbach-proofs-goldbach-proofs-cli | [Goldbach-Proofs/goldbach-proofs-cli](https://github.com/Goldbach-Proofs/goldbach-proofs-cli) | 2026-12-06 | github-repos | B | api |
| repo-our-proof-1-plus-3-representations-of-even-integers | [Our-Proof/1-plus-3-representations-of-even-integers](https://github.com/Our-Proof/1-plus-3-representations-of-even-integers) | 2026-11-27 | github-repos | B | api |
| repo-our-proof-the-global-1-plus-2-goldbach-conjecture | [Our-Proof/The-global-1-plus-2-Goldbach-conjecture](https://github.com/Our-Proof/The-global-1-plus-2-Goldbach-conjecture) | 2026-11-27 | github-repos | B | api |
| repo-proofmesh-org-proofmesh | [ProofMesh-org/ProofMesh](https://github.com/ProofMesh-org/ProofMesh) | 2026-12-01 | github-repos | B | api |
| repo-proofmesh-org-proofmesh-web | [ProofMesh-org/proofmesh-web](https://github.com/ProofMesh-org/proofmesh-web) | 2026-12-09 | github-repos | B | api |
| repo-proofmesh-org-proofmesh-client | [ProofMesh-org/proofmesh-client](https://github.com/ProofMesh-org/proofmesh-client) | 2026-12-09 | github-repos | B | api |
| repo-proofmesh-org-proofmesh-daemon | [ProofMesh-org/proofmesh-daemon](https://github.com/ProofMesh-org/proofmesh-daemon) | 2026-12-10 | github-repos | B | api |
| repo-goldbach-proofs-resources-goldbach-grh-circle-toolkit | [goldbach-proofs-resources/goldbach-grh-circle-toolkit](https://github.com/goldbach-proofs-resources/goldbach-grh-circle-toolkit) | 2026-11-30 | ecosystem-repos | B | api |

### B.4 其他（2 条）

| id | 原始标题（链接） | 日期 | 类别 | tier | verification |
| --- | --- | --- | --- | --- | --- |
| bi-005 | [【数学】千早爱音攻克哥德巴赫【1+3】阶段性成果 2026.11.26](https://www.bilibili.com/video/BV1Qp1TzzE6f/) | 2026-11-28 | social-video | A | page |
| paper-2612-02559 | [The global 1+2 Goldbach conjecture（arXiv:2612.02559）](https://arxiv.org/abs/2612.02559) | 2026-12-01 | papers | B | api |


## 附录 C：非 registry 的实时证据与取数备忘

时间基准：GitHub/DataCite 读取发生于 2026-12-16 15:56–16:15 UTC（CST 2026-12-16 23:56–2026-12-17 00:15）；网页抓取与搜索为 2026-12-17 00:09–00:13 CST（= 2026-12-16 16:09–16:13 UTC）。以下证据晚于 registry 的 12-16 编制基准（部分仅差数小时），不得混作 registry 已收录记录。除特别标明外，仓库路径相对 /root/workspace/ourgoldbachproofs-wiki/。

| 证据 | 时间/方式 | 结果 | 存档或复现方式 |
| --- | --- | --- | --- |
| GitHub 组织 / 仓库 / 公开成员 API | 2026-12-16 15:56 UTC 左右 | org id 368257618；created 2026-12-12T14:53:26Z；24 repos；public_members=[]；.github 仓库 404 | research/github-live/org_live.json、repos_live.json、org_public_members.json、org_members.json |
| GitHub 用户 API | 同窗口 | Visio-Vanitas（name=Chihaya Anon, company=It's MyGO!!!!!, created 2026-04-14）、Nero-17（name=null, created 2025-06-02）、CGandGameEngineLearner（name=lifesize, created 2022-04-17）、lXiaoSel1（name=XD, created 2026-02-20）、429349613（name=xiaodu121, created 2020-08-09）；各 orgs=[] | 仅存 user_Nero-17.json、user_Visio-Vanitas.json；其余为实时读取，未落盘 |
| GitHub 组织事件 API | 2026-12-16 15:56–16:15 UTC | 读 3 页共 300 条：Watch 227、Push 44、Create 9、Issues 7、Fork 6、Release 4、PullRequest 2、IssueComment 1；最早 2026-12-13T09:19:53Z | org_events.json（100 条，12-15T04:18:21Z 至 12-16T14:51:54Z）、org_events_p2.json（100 条，12-14T18:05:58Z 至 12-15T04:18:19Z）；第 3 页 100 条当时已读取并计入统计，未单独落盘；2026-12-16 16:49 UTC 重取时未认证配额为 0（HTTP 403），16:55 UTC 配额重置后重取成功（100 条，最早 2026-12-13T09:19:53Z），确认总计 300 条，仍未落盘（临时文件 /tmp/oe3b.json，可补存） |
| GitHub releases API | 同窗口 | gaussian-five-prime-squares v1.0.0：created 12-13T12:52:53Z、published 13:51:46Z；anon-manuscript v1.0.0：created 12-13T13:52:05Z、published 15:16:48Z；goldbach-harvest 由事件流给出 v0.1.0 12:43:44Z、v0.1.1 13:59:29Z、v0.1.2 14:23:57Z、v0.2.0 14:51:54Z（12-16）；oeis-a179967、integer-skolem-lean、kellner-bernoulli-denominators 的 releases API 为空 | harvest_repo.json、harvest_contents.json、harvest_readme.json；其余读取未落盘 |
| GitHub issues / pulls API | 2026-12-17 00:30–00:35 CST | 7 个 open issue、2 个 open PR（标题、作者、URL 见 3.4）；fq-char3 两个 issue 是 12-16 当日新建 | research/github-live/issues/ 下 5 个 JSON（Our-Proof-Nero、abelian-surface-uniform-torsion、anon-manuscript、beal-darmon-witt2-closures、integer-skolem-lean）；fq-char3 两条与 PR 为实时读取，未落盘 |
| DataCite API | 2026-12-17 00:09–00:11 CST | query creators.name:"OurGoldbachProofs" → total 10 / 5 对；发现 registry 未收的第 5 对 25158371/25158372；逐条 10.5281/zenodo.<id> 可读 | 本次原始响应仅在 /tmp（未入库）；命令见下；registry 的本地 DataCite 目录无 25158371/72 文件 |
| Zenodo API | 2026-12-17 00:10 CST | https://zenodo.org/api/records 连接失败（curl 无法建立 443 连接，HTTP 000） | 因此只用 DataCite + registry，不从 Zenodo 网页二次核对 |
| goldbach.tech 首页 | 2026-12-17 00:10 CST（curl） | 34,440 字符；OurGoldbachProofs 出现 1 次，在 “Founding team:” 后指向 https://github.com/OurGoldbachProofs；页面另有 Co-initiator 知乎科学 | 未落盘原文；本地 12-16 快照 site_bundle.js 与 site_goldbach 页面中 OurGoldbachProofs/ProofMesh 均 0 次 |
| movan.tech/goldbach | 2026-12-17 00:10 CST | 31,307 字符；同 1 次 Founding team 链接 | 未落盘原文 |
| goldbach.tech/join.txt | 2026-12-17 00:11 CST | 20,538 字节；OurGoldbachProofs、Our Proof、ProofMesh 均 0 次 | 未落盘 |
| Our Proof 页面与 README | registry 12-16 的 page 快照 + 本地 README | 5 个页面（首页、/goldbach、about、英文页、submissions）与 README 中 OurGoldbachProofs、ProofMesh 均 0 次；about 自述“来自牛津大学/帝国理工的数学博士”；联系 contact@xregion.ai | registry 记录 site-ourproof-*；sources/raw/ourproof_readme.md |
| verified-imports 文件 | 本地 12-16 快照 | 9,509,529 字节；OurGoldbachProofs、ProofMesh 均 0 次；内容是 Lean 定理名到 SHA-256 的映射（例：Conjectures.ArxivProblems.AvoidanceReverse → bab860…） | sources/academic_english/raw/site_verified_imports.json |
| proofmesh.goldbach.tech | 2026-12-17 00:12 CST | 564 字符 SPA 壳；OurGoldbachProofs 0 次 | 未落盘 |
| web_search | 2026-12-17 00:09–00:13 CST | 未发现媒体报道；精确查询 OurGoldbachProofs 命中 goldbach.tech、movan、GitHub、hexagonmath；还命中知乎问题 2108591052059665116 与专栏 2116126522037882886（只读摘要，未通读）；“The OurGoldbachProofs community reports…”仅在搜索摘要出现，直抓首页未复现 | 查询词与摘要见 6.3；搜索本身不可归档 |
| 前轮 Bing 检索 | registry 编制前 | 查询 OurGoldbachProofs 的 10 条结果全为企查查（qcc.com）等无关企业信息页 | sources/raw/eng_search.log 第 74–88 行附近 |
| hexagonmath.org/2612.02006v1 | 2026-12-17 00:12 CST | HTTP 200，8,108 字符；提到 OurGoldbachProofs/char2-twin-primes-goldbach、429349613/fq-char2-superpoly-chowla release v1.0.0、Concept DOI 10.5281/zenodo.25012626；但 arXiv 2612.02006 是另一篇论文（Exact Inference Without Positivity，Mingqi Yang 等），且该站未入 registry | 未落盘；仅作待核实线索 |
| README 克隆 | 2026-12-16 | 39 个仓库；本档案读取 erdos-p953、Our-Proof-Nero、goldbach-harvest、math-repository-standard 的 README；erdos-p953 README 第 9 行、ProofMesh contributors 节、第 105–121 行被引用 | sources/academic_english/raw/clones/；具体仓库目录名以克隆目录为准 |
| repo_list.json | 本地抓取文件 | 2,011 字节；24 个 OurGoldbachProofs 仓库 + 11 个 Goldbach-Proofs 仓库 + 4 个 ProofMesh-org 仓库 + CGandGameEngineLearner/goldbach-proofs；来源/生成脚本未定位 | sources/academic_english/raw/repo_list.json；引用时标“来源未确认” |
| bili_views.json（bi-005 原始数据） | registry 抓取 | title 与 registry 相同；pubdate=1795858580=2026-11-28T09:36:20Z；desc 提到 1+4（26 日）、1+3（27 日形式化）、发布时 1+2 已由牛津学者完成；同时链接两站点；自我描述“爱祥科技mygonsyc区up主”；无 OurGoldbachProofs 字样 | sources/social_video/bili_views.json；registry bi-005 note 的 2026-11-26 为错误换算 |

**可复现命令（文字版）**：

~~~bash
# 组织、仓库、成员（未认证 API 配额 60/小时）
curl -s https://api.github.com/orgs/OurGoldbachProofs
curl -s "https://api.github.com/orgs/OurGoldbachProofs/repos?per_page=100"
curl -s https://api.github.com/orgs/OurGoldbachProofs/public_members
# 事件：实际取到 3 页共 300 条（最早 2026-12-13T09:19:53Z）；第 3 页需按 page=3 再取
curl -s "https://api.github.com/orgs/OurGoldbachProofs/events?per_page=100&page=1"
# DataCite：返回 total=10；逐条查 10.5281/zenodo.<id>
curl -s "https://api.datacite.org/dois?query=creators.name%3A%22OurGoldbachProofs%22&page%5Bsize%5D=50"
# 平台页面（Founding team 链接只在 2026-12-17 凌晨的实时抓取中出现）
curl -sL https://www.goldbach.tech/ | grep -o "OurGoldbachProofs" | wc -l
curl -sL https://www.movan.tech/goldbach/ | grep -o "OurGoldbachProofs" | wc -l
# 本地快照计数（0 次）
grep -c "OurGoldbachProofs" research/../site_bundle.js 2>/dev/null
~~~

说明：最后一条路径示意，实际文件在 /root/workspace/sources/academic_english/raw/site_bundle.js；本地快照与实时页的差异正是 7.1（2）所述的 12-16 快照 vs 12-17 实时。搜索与网页抓取结果可能随时间/地区变化；GitHub 未认证 API 配额在本次查询后耗尽（2026-12-16 16:49 UTC 时 remaining=0，reset 16:53:45 UTC）。





