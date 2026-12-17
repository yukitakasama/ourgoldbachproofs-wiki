# OurGoldbachProofs Wiki

> 这是一个**独立编写**的中文百科项目，不是 OurGoldbachProofs 官方站点。内容可在 [site/dist/](site/dist/index.html) 离线阅读，也可阅读线性合并的[审阅稿](review/OurGoldbachProofs-wiki-审阅稿.md)。

本仓库是关于 GitHub 组织 **OurGoldbachProofs** 的中文 wiki 及其完整工程：8 个页面、一个零外部依赖的静态站点引擎、可复现的内容生成脚本、研究底稿和审阅稿。资料截至 **2026-12-16 快照**，组织资料、公开事件、名称沿革与治理线索核对至 **2026-12-17**（北京时间）。

---

## 快速查看

- **审阅稿（单文件）**：[review/OurGoldbachProofs-wiki-审阅稿.md](review/OurGoldbachProofs-wiki-审阅稿.md) —— 8 页按序合并，含图片、脚注与附录，适合通读和审阅。
- **直接打开站点**：[site/dist/index.html](site/dist/index.html) —— 克隆或下载后双击即可离线使用（`file://`），无外部 CDN、字体或网络请求。
- **页面源码**：[content/pages/](content/pages/)。
- **信源清单**：[content/pages/sources.md](content/pages/sources.md)（63 条参考条目）。
- **完整压缩包**：[Releases](https://github.com/yukitakasama/ourgoldbachproofs-wiki/releases/latest)（含 `review/`、`content/`、`research/`、`site/`，不含 `node_modules`）。

## 页面

| # | 页面 | 源码 | 构建产物 | 内容 |
| --- | --- | --- | --- | --- |
| 1 | 总览 | [index.md](content/pages/index.md) | [index.html](site/dist/index.html) | 组织速览、关键数字、阅读指引 |
| 2 | 历史沿革 | [history.md](content/pages/history.md) | [history.html](site/dist/history.html) | 2026-11 背景至 12 月集中上线的时间线 |
| 3 | 组织概况 | [organization.md](content/pages/organization.md) | [organization.html](site/dist/organization.html) | 账号资料、名称沿革、仓库组合、规范与协作、与其他项目的关系 |
| 4 | 仓库 | [repositories.md](content/pages/repositories.md) | [repositories.html](site/dist/repositories.html) | 24 个公开仓库的总表与分类说明 |
| 5 | 成果与核验状态 | [results.md](content/pages/results.md) | [results.html](site/dist/results.html) | 按核验强度分层的数学成果、条件与边界 |
| 6 | 发布与归档实践 | [publishing.md](content/pages/publishing.md) | [publishing.html](site/dist/publishing.html) | 仓库规范、证据链、论文署名、Zenodo 与 `goldbach-harvest` |
| 7 | 名称与关系 | [naming.md](content/pages/naming.md) | [naming.html](site/dist/naming.html) | OurGoldbachProofs / Goldbach Proofs / Our Proof / MYGO 等名称辨析与更正记录 |
| 8 | 信源与引用 | [sources.md](content/pages/sources.md) | [sources.html](site/dist/sources.html) | 信源库、分级口径、引用格式、方法与局限，以及全部 63 条参考条目 |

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
│   └── assets/                  正文图片（B 站评论截图）
├── review/                      线性合并的审阅稿（由脚本生成）
├── research/                    研究底稿、原始接口快照与内容生成脚本
│   ├── context.md               背景/治理/名称研究的完整底稿（含修订说明）
│   ├── repos.md                 24 个仓库的逐仓档案
│   ├── footnotes.json           全部脚注的单一数据源
│   ├── apply_footnotes.py       展开并同步页面脚注
│   ├── build_sources_page.py    生成 sources.md
│   ├── build_review.py          生成审阅稿
│   ├── github-live/             2026-12-16/17 抓取的 GitHub API 原始 JSON
│   └── sources/                 截图原图
└── site/                        静态 wiki 引擎与产物
    ├── site.config.json         站名、署名、许可、快照日期
    ├── scripts/                 build.mjs / check.mjs / smoke.mjs 与渲染库
    ├── assets/                  样式、交互脚本、favicon
    ├── placeholder-pages/       语法自测占位页（非事实内容）
    ├── dist/                    已构建站点（提交在库内，可直接使用）
    └── README.md                引擎、语法、配置与测试说明
```

研究底稿的性质、口径与修订历史见 [research/README.md](research/README.md)。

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

## 事实与证据原则

本项目只做**资料整理与可核查的说明**，不重新证明数学结果，也不代表任何组织发言：

- **信源库是基础**：以 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 的 2026-12-16 快照（340 条：330 条 listed + 10 条 candidates）为起点，并补充仓库 README、GitHub REST API、DataCite、官网与 B 站 API 等公开材料。快照中没有正文；每条内容都要回到原始 URL 核对。
- **分级与核验方式分开报告**：tier 说明来源性质（A–D），`verification` 说明整理者看到了什么（api / page / search-only / unverified）。候选条目与 D 级条目只能作为待核实线索；tier 不是真实性评分。
- **引用原始标题和 URL**：不使用信源库中的导航译名 `title_en` 作为标题；不编造引文、数字、日期或摘要。
- **动态信息带日期**：组织、仓库、成员、事件与平台页面状态一律标注“截至 2026-12-16 快照”；之后核对的内容单独注明日期（如 2026-12-17 的官网抓取）。
- **名称沿革保留证据层级**：据项目方 2026-12-17 说明（由委托方转述，口述材料），OurGoldbachProofs 的前身是 **MYGO（Million Youth Goldbach Organization）与 Our Proof**，两个组织合并为现在的 OurGoldbachProofs。公开可核对的一手线索是 2026-11-29 的 B 站项目组评论；合并公告、协议、日期与治理文件尚未公开，Our Proof 的公开页面仍以研究计划自述。委托方同日早些时候的“与海外 OurGoldbachProofs 团体合并”转述已被更正，本 wiki 保留更正记录，不沿用旧说法。此前信源库“MYGO 无信源支持”的判断系语料缺口，已不再采用，并建议信源库补录。
- **成果与核验分层**：Lean 仓库不等于全部内容已形式化；手稿、条件性结论、开放目标与项目方自评都与已验证定理分开呈现。详见[成果与核验状态](content/pages/results.md)。
- **明确边界**：本 wiki 未重新运行 Lean 构建或 CI，未独立审阅手稿，未独立联系组织负责人或成员求证，也未取得组织章程、治理文件、合并文件或账户凭据。
- **欢迎更正**：发现事实错误、过时信息、措辞不当或缺失信源，请按 [CONTRIBUTING.md](CONTRIBUTING.md) 提交 Issue 或 PR；争议内容先讨论、后合并。

## 参与协作

- **事实更正 / 补充信源 / 站点问题**：使用 [Issues](https://github.com/yukitakasama/ourgoldbachproofs-wiki/issues/new/choose) 中的模板。
- **修改内容或引擎**：先读 [CONTRIBUTING.md](CONTRIBUTING.md)，一次 PR 聚焦一个主题，附信源 URL 与核对日期，并确保 `npm run test:content` 通过、生成物已重建。
- **不需要改代码**：站点使用说明、内容语法、配置项与已知限制见 [site/README.md](site/README.md)。
- **AI 协助**：本 wiki 由 yukitakasama 维护，DSH 智能体协助编写与校验；AI 协助的贡献同样需要可核查的来源与人工复核。

## 许可与署名

- **wiki 内容与文档**（`content/`、`review/`、`research/` 中的文字与数据整理）：[CC BY 4.0](LICENSE)，署名 **yukitakasama（DSH 智能体协助编写）**；引用时请保留署名、许可链接与来源链接，并注明是否修改。
- **代码**（`site/scripts/`、`site/assets/`、`research/*.py` 等）：[MIT](LICENSE-CODE)，© 2026 yukitakasama。
- **第三方内容**：`content/assets/mygo-comment-2026-12-17.webp` 为 B 站评论区截图，版权归原发布者，仅作引用与说明，不在 CC BY 4.0 授权范围内；引用的评论、README 与论文内容版权归原作者。详见 [NOTICE](NOTICE)。
- **信源仓库**：引用 *Goldbach Conjecture AI Crowdsourcing / Our Proof — Source Registry* 须保留 “Source Registry by yukitakasama, CC BY 4.0” 并链接 <https://github.com/yukitakasama/goldbach-sources>。该仓库数据与文档为 CC BY 4.0、脚本为 MIT。
- **构建依赖**：markdown-it、markdown-it-footnote、markdown-it-container、markdown-it-task-lists、js-yaml、jsdom；许可证见各包，版本由 `site/package-lock.json` 锁定。

## 免责声明

本站是独立编写的百科资料，非 OurGoldbachProofs 官方站点，也与 GitHub、Zenodo、B 站、知乎或其他被提及的平台无隶属关系。内容按“尽力准确”原则整理，但可能存在遗漏、过时或解释差异；涉及事实、数学结论或组织立场时，请以原始信源与相关组织的正式说明为准。
