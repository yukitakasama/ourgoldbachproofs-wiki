# 哥德巴赫猜想 AI 众包协作 Wiki 与 ourgoldbachproofs百科

> 仓库包含三套严格隔离的产物：**独立编写**的公开 Wiki（非 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点；`content/` → `site/`，含可在 [site/dist/](site/dist/index.html) 离线阅读的公开站点与[审阅稿](review/哥德巴赫猜想AI众包协作-审阅稿.md)）、以 OurGoldbachProofs 第一视角记录项目历程、成果与群像的自建百科站 [ourgoldbachproofs百科](encyclopedia/dist/index.html)（`encyclopedia/`），以及拟提交维基百科的独立草稿（`wikimedia/`）。

本仓库围绕 **2026 年 11–12 月“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动**：公开 Wiki 以这场活动及其成果（1+3、1+2、Linnik–Goldbach 显式归约等）、协作平台与基础设施，以及活动后期创建、承担成果归档与基础设施角色的 GitHub 组织 **OurGoldbachProofs** 为主线；`encyclopedia/` 则是 OurGoldbachProofs 以我们的第一视角记录自身历程、成果、群像与档案的自建百科。资料截至 **2026-12-16 快照**，平台、预印本、归档与名称沿革等公开信息核对至 **2026-12-17**（北京时间）。

## 三个版本与隔离

| 版本 | 位置 | 定位与口径 | 边界 |
| --- | --- | --- | --- |
| 公开 Wiki（严格来源版） | `content/pages/`、`site/`、`research/`、`review/` | 项目视角的 8 页百科，90 条脚注，只采用可核查公开材料 | 不收录仅见项目方内部草稿的人名、内部数字或未公开细节 |
| 自建百科站 ourgoldbachproofs百科（OurGoldbachProofs 第一视角） | `encyclopedia/`（源码 + `dist/` + `preview/`） | 以「我们 / OurGoldbachProofs」的视角、正向而自信地记录项目历程、成果与验证、群像、平台、时间线、档案与关于本站；由 OurGoldbachProofs 自建并维护 | 独立目录、独立零依赖引擎；源码、样式脚本与构建产物不引用 `wikimedia/`、`site/`、`content/`、`research/` |
| Wikimedia 草稿 | `wikimedia/` | 以「哥德巴赫开放数学猜想协作平台」（Goldbach Research）为主体的条目草稿、提交说明与关注度/利益冲突评估；与 L_TruthSon 已起草的维基用户页草稿同步；只引公开二手可靠来源与公开一手材料 | 未提交；不得引用本仓库、自建百科站、信源库或项目方内部材料 |

三个版本的源码、构建链与产物互不共享；`encyclopedia/` 的构建不读取 `wikimedia/`、`site/`、`content/`、`research/`，对 `wikimedia/` 的修改不影响公开 Wiki 或自建百科站。公开 Wiki 与 Wikimedia 草稿是独立编写的资料，自建百科站则是 OurGoldbachProofs 以第一视角记录自身历程与成果的站点。

---

## 快速查看

- **审阅稿（单文件）**：[review/哥德巴赫猜想AI众包协作-审阅稿.md](review/哥德巴赫猜想AI众包协作-审阅稿.md) —— 8 页按序合并，含图片、脚注与附录，适合通读和审阅。
- **直接打开站点**：[site/dist/index.html](site/dist/index.html) —— 克隆或下载后双击即可离线使用（`file://`），无外部 CDN、字体或网络请求。
- **页面源码**：[content/pages/](content/pages/)。
- **信源清单**：[content/pages/sources.md](content/pages/sources.md)（90 条参考条目）。
- **自建百科站源码与产物**：[encyclopedia/](encyclopedia/) —— OurGoldbachProofs 第一视角的 8 页（首页、项目历程、成果与验证、参与者群像、平台与工具、时间线、档案、关于本站）。视觉主题为「Goldbach 星图 / 素数之弦」：首页用 canvas 绘出 2026 的全部 32 组素数对并轮播高亮，配素数对跑马灯；内页有随机星图页头、章节巨号、侧记卡、阅读进度条、回到顶部进度环与明暗主题。可直接打开 [encyclopedia/dist/index.html](encyclopedia/dist/index.html)；预览截图见 [encyclopedia/preview/](encyclopedia/preview/)。
- **Wikimedia 草稿**：[wikimedia/](wikimedia/) —— 以平台为主体的中文维基百科独立条目草稿（[哥德巴赫开放数学猜想协作平台.md](wikimedia/哥德巴赫开放数学猜想协作平台.md) / `.wikitext`）、提交说明与关注度/利益冲突评估；已与 L_TruthSon 的维基用户页草稿同步，只引公开来源，不并入站内页面，尚未提交。
- **完整压缩包**：[Releases](https://github.com/yukitakasama/ourgoldbachproofs-wiki/releases/latest)（含 `review/`、`content/`、`research/`、`wikimedia/`、`site/`、`encyclopedia/`，不含 `node_modules`）。

## 页面

| # | 页面 | 源码 | 构建产物 | 内容 |
| --- | --- | --- | --- | --- |
| 1 | 总览 | [index.md](content/pages/index.md) | [index.html](site/dist/index.html) | 活动主线、关键数字、主体关系与阅读指引 |
| 2 | 发展历程 | [history.md](content/pages/history.md) | [history.html](site/dist/history.html) | 2026-11-23 活动发起，到 12 月平台、成果、仓库与组织上线的时间线 |
| 3 | 协作平台与机制 | [platform.md](content/pages/platform.md) | [platform.html](site/dist/platform.html) | 活动平台（goldbach.tech、知乎 AI4S 研 Club、Our Proof 等）、协作机制，以及 OurGoldbachProofs 的后期角色与治理线索 |
| 4 | 成果与核验状态 | [results.md](content/pages/results.md) | [results.html](site/dist/results.html) | 1+3、1+2、Linnik–Goldbach、1+1.70 等成果的核验分层、条件与边界 |
| 5 | 仓库与基础设施 | [repositories.md](content/pages/repositories.md) | [repositories.html](site/dist/repositories.html) | 项目生态中的代码仓库，以及 OurGoldbachProofs 24 个公开仓库的总表、分类与表注 |
| 6 | 发布与归档实践 | [publishing.md](content/pages/publishing.md) | [publishing.html](site/dist/publishing.html) | 项目与组织层面的 arXiv 预印本、Zenodo 归档、仓库规范、证据链、署名与 `goldbach-harvest` |
| 7 | 名称与关系 | [naming.md](content/pages/naming.md) | [naming.html](site/dist/naming.html) | OurGoldbachProofs / Goldbach Proofs / Our Proof / MYGO 等名称辨析、证据层级与更正记录 |
| 8 | 信源与引用 | [sources.md](content/pages/sources.md) | [sources.html](site/dist/sources.html) | 信源库、分级口径、引用格式、方法与局限，以及全部 90 条参考条目 |

## 仓库结构

```text
.
├── README.md                    本文件
├── CONTRIBUTING.md              协作与提交流程
├── LICENSE                      内容许可（CC BY 4.0 全文）
├── LICENSE-CODE                 代码许可（MIT）
├── NOTICE                       许可范围与第三方内容说明
├── content/
│   ├── pages/                   8 个页面源文件（Markdown + front matter）
│   └── assets/                  正文图片（B 站评论截图等）
├── review/                      线性合并的审阅稿（由脚本生成）
├── encyclopedia/                OurGoldbachProofs 自建百科站 ourgoldbachproofs百科（与 Wikimedia / 公开 Wiki 技术隔离）
│   ├── src/                     页面源文件、配置与样式脚本
│   ├── scripts/                 零依赖 Node 构建与校验脚本
│   ├── dist/                    构建产物（提交在库内，可离线直接打开）
│   └── preview/                 预览截图与说明
├── wikimedia/                   拟提交中文维基百科的独立草稿、提交说明与关注度评估（尚未提交）
├── research/                    研究底稿、原始接口快照与内容生成脚本
│   ├── context.md               背景、平台/组织、名称与治理研究的完整底稿（组织视角时期底稿，含修订说明）
│   ├── BRIEF.md                 项目启动时的团队简报（历史文件，保留不改）
│   ├── repos.md                 24 个仓库的逐仓档案
│   ├── footnotes.json           全部 90 条脚注的单一数据源
│   ├── apply_footnotes.py       展开并同步页面脚注
│   ├── build_sources_page.py    生成 sources.md
│   ├── build_review.py          生成审阅稿
│   ├── github-live/             2026-12-16/17 抓取的 GitHub API 原始 JSON
│   └── sources/                 截图原图
└── site/                        静态 wiki 引擎与产物
    ├── site.config.json         站名、署名、许可、快照日期、页面清单
    ├── scripts/                 build.mjs / check.mjs / smoke.mjs 与渲染库
    ├── assets/                  样式、交互脚本、favicon
    ├── placeholder-pages/       语法自测占位页（非事实内容）
    ├── dist/                    已构建站点（提交在库内，可直接使用）
    └── README.md                引擎、语法、配置与测试说明
```

研究底稿的性质、口径与修订历史见 [research/README.md](research/README.md)；Wikimedia 草稿的提交说明与关注度/利益冲突评估见 [wikimedia/README.md](wikimedia/README.md)。

## 构建与自检

需要 Node.js 20+（CI 使用 Node 24）与 Python 3.8+（仅标准库）。依赖已锁定在 `site/package-lock.json`；`node_modules/` 不提交。

```bash
cd site
npm ci
npm run test:content    # 构建 → 结构/链接/锚点/资源/脚注校验 → jsdom 交互冒烟测试
npm run serve           # 可选：http://localhost:8080/ 本地预览
```

单个命令：

```bash
cd site
npm run build           # 读取 ../content/pages，输出 dist/
npm run check           # 校验 dist/ 的页面结构、内部链接、锚点、资源、脚注与搜索索引
npm run smoke           # 在 jsdom 中执行 assets/app.js 的交互测试
npm run test            # 用 placeholder-pages/ 构建到 dist-test/ 的隔离回归，不动 dist/
```

内容修改的推荐顺序（CI 会检查生成物是否与源文件一致）：

```bash
python3 research/apply_footnotes.py      # 展开标记并同步页面脚注定义
python3 research/build_sources_page.py   # 由 footnotes.json 重建 sources.md
python3 research/build_review.py         # 重建审阅稿
cd site && npm run test:content          # 重建 dist/ 并完成全部校验
```

### 自建百科站（encyclopedia/）

自建站不依赖 npm 包、无外部字体/CDN/网络请求，构建后可直接打开 `encyclopedia/dist/index.html`：

```bash
cd encyclopedia
npm run build      # 读取 src/，输出 dist/
npm run check      # 校验 8 页、frontmatter、内链/锚点、去防御化、技术隔离与 dist 完整性
npm test           # build + check
npm run preview    # 可选本地预览：http://127.0.0.1:8090/
```

自建站与 Wikimedia 版本、公开 Wiki 的技术隔离由 `encyclopedia/scripts/check.mjs` 与 CI 检查；「关于本站」的内容规范见 [encyclopedia/src/pages/sources.md](encyclopedia/src/pages/sources.md)，引擎、写作规则与去防御化约定见 [encyclopedia/README.md](encyclopedia/README.md)。自建站以第一视角写作、不设更正记录，发现错误直接更新页面。

## 事实与证据原则

以下原则适用于公开 Wiki（`content/` → `site/`）与 Wikimedia 草稿：它们只做**资料整理与可核查的说明**，不重新证明数学结果，也不代表任何组织、平台或活动参与方发言。`encyclopedia/` 自建百科站以 OurGoldbachProofs 第一视角编写，其写作规则、数学边界与隐私红线见 [encyclopedia/README.md](encyclopedia/README.md) 与 [CONTRIBUTING.md](CONTRIBUTING.md) 第 6 节。

- **以开放数学协作活动为主线**：条目主体是 2026-11-23 晚发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”活动（知乎 AI4S“研 Club”的 lifesize 提出“哥猜全球 Agent 打团”，数小时内上线研究台 goldbach.tech；11-24 Our Proof 发起）；OurGoldbachProofs 是 2026-12-12 才创建的 GitHub 组织，在条目中作为后期成果归档、基础设施与官网列示的“发起团队”之一出现，不是整场活动或本 wiki 的“官方主体”。2026-12-17 核对的中文首页另列知乎科学为“联合发起”。
- **信源库是基础**：以 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 的 2026-12-16 快照（340 条：330 条 listed + 10 条 candidates）为起点，并补充仓库 README、GitHub REST API、DataCite、arXiv、官网与 B 站 API 等公开材料。快照中没有正文；每条内容都要回到原始 URL 核对。
- **分级与核验方式分开报告**：tier 说明来源性质（A–D），`verification` 说明整理者看到了什么（api / page / search-only / unverified）。候选条目与 D 级条目只能作为待核实线索；tier 不是真实性评分。
- **引用原始标题和 URL**：不使用信源库中的导航译名 `title_en` 作为标题；不编造引文、数字、日期或摘要。
- **动态信息带日期**：平台、仓库、成员、事件与页面状态一律标注“截至 2026-12-16 快照”；之后核对的内容单独注明日期（如 2026-12-17 读取的官网、arXiv 与归档记录）。
- **名称沿革保留证据层级**：据项目方 2026-12-17 说明（由委托方转述，口述材料），OurGoldbachProofs 的前身是 **MYGO（Million Youth Goldbach Organization）与 Our Proof**，两个组织合并为现在的 OurGoldbachProofs；公开可核对的一手线索是 2026-11-29 的 B 站项目组评论。合并公告、协议、日期与治理文件尚未公开；委托方同日早些时候的“与海外 OurGoldbachProofs 团体合并”转述已被更正，本 wiki 保留更正记录。此前信源库“MYGO 无信源支持”的判断系语料缺口，已不再采用。
- **数学结论与核验分层**：项目阶段成果（全体偶数 1+3 的 Lean 验证、1+2 宣布与独立复核、Linnik–Goldbach 显式归约、1+1.70、1+1.745928 等）均来自预印本或团队宣布，部分条件于 GRH 或显式矩界，未经同行评议，本 wiki 未独立复核，也不裁判 1+2 优先权。OurGoldbachProofs 24 仓中 12 项有 Lean 验证记录，同样不等于全部定理已形式化或已同行评议。详见[成果与核验状态](content/pages/results.md)。
- **明确边界**：本 wiki 未重新运行 Lean 构建或 CI，未核验第三方 issue 正文与复现，未独立审阅任何手稿或 Lean 证明，未独立联系活动发起人、平台、Our Proof 或组织负责人求证，也未取得组织章程、治理文件、合并文件或账户凭据。项目方自评与 2026-12-17 可见的第三方 issue/PR 只作转述，不据此判定“全部通过/失败”。
- **欢迎更正**：发现事实错误、过时信息、措辞不当或缺失信源，请按 [CONTRIBUTING.md](CONTRIBUTING.md) 提交 Issue 或 PR；争议内容先讨论、后合并。

## 参与协作

- **事实更正 / 补充信源 / 站点问题**：使用 [Issues](https://github.com/yukitakasama/ourgoldbachproofs-wiki/issues/new/choose) 中的模板。
- **修改内容或引擎**：先读 [CONTRIBUTING.md](CONTRIBUTING.md)，一次 PR 聚焦一个主题，附信源 URL 与核对日期，并确保 `npm run test:content` 通过、生成物已重建。
- **不需要改代码**：站点使用说明、内容语法、配置项与已知限制见 [site/README.md](site/README.md)。
- **Wikimedia 草稿**：只使用公开二手可靠来源与公开一手材料，不引本仓库、信源库或内部文档；提交前须按 [wikimedia/提交说明与关注度评估.md](wikimedia/提交说明与关注度评估.md) 复核。
- **AI 协助**：公开 Wiki 与 Wikimedia 草稿由 yukitakasama 维护，`encyclopedia/` 由 OurGoldbachProofs 维护；两者均由 DSH 智能体协助编写与校验，AI 协助的贡献同样需要可核查的来源与人工复核。

## 许可与署名

- **wiki 内容与文档**（`content/`、`review/`、`research/`、`wikimedia/`、`encyclopedia/src/`、`encyclopedia/dist/`、`encyclopedia/preview/` 中的文字与数据整理）：[CC BY 4.0](LICENSE)，署名 **yukitakasama（DSH 智能体协助编写）**；引用时请保留署名、许可链接与来源链接，并注明是否修改。`encyclopedia/` 以 OurGoldbachProofs 第一视角编写，相关材料与内容权利归 OurGoldbachProofs / 项目方；引用时请注明来自 ourgoldbachproofs百科并保留署名与许可。
- **代码**（`site/scripts/`、`site/assets/`、`encyclopedia/scripts/`、`encyclopedia/src/assets/`、`research/*.py` 等）：[MIT](LICENSE-CODE)，© 2026 yukitakasama。
- **第三方内容**：`content/assets/mygo-comment-2026-12-17.webp` 为 B 站评论区截图，版权归原发布者，仅作引用与说明，不在 CC BY 4.0 授权范围内；引用的评论、README 与论文内容版权归原作者。详见 [NOTICE](NOTICE)。
- **信源仓库**：引用 *Goldbach Conjecture AI Crowdsourcing / Our Proof — Source Registry* 须保留 “Source Registry by yukitakasama, CC BY 4.0” 并链接 <https://github.com/yukitakasama/goldbach-sources>。该仓库数据与文档为 CC BY 4.0、脚本为 MIT。
- **构建依赖**：markdown-it、markdown-it-footnote、markdown-it-container、markdown-it-task-lists、js-yaml、jsdom；许可证见各包，版本由 `site/package-lock.json` 锁定。

## 免责声明

公开 Wiki（`content/` → `site/`）与 Wikimedia 草稿是**独立编写**的百科资料与草稿，非 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点，也与 GitHub、Zenodo、B 站或其他被提及的平台无隶属关系。`encyclopedia/` 是 **OurGoldbachProofs 自建百科**，以我们的第一视角编写，由 OurGoldbachProofs 维护，不是 Goldbach Proofs、Our Proof、知乎或任何平台的官方站点。所有内容按“尽力准确”原则整理，但可能存在遗漏、过时或解释差异；涉及事实、数学结论、活动或组织立场时，请以原始信源与相关方的正式说明为准。
