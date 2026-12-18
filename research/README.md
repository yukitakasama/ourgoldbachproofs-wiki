# research/ —— 研究底稿、原始快照与生成链

本目录是 wiki 的研究与生产材料，保留证据来源、工作过程与修订历史，供协作者核查和继续补充。**正式发布的内容以 `content/pages/` 为准**；`sources.md`、`review/` 与 `site/dist/` 由脚本或构建生成。条目主线是 2026 年 11–12 月“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动及其成果、协作平台、基础设施与后期组织 OurGoldbachProofs；拟提交中文维基百科的独立草稿在仓库根目录的 `wikimedia/`，不并入本目录的生成链。

## 文件地图

| 文件 | 内容 | 性质 |
| --- | --- | --- |
| [BRIEF.md](BRIEF.md) | 项目启动时的团队简报：目标、页面结构、写作规范、写入边界 | **历史文件**，组织视角时期的页面结构与命名口径已被取代；保留作过程记录，不随本次项目视角改写修改 |
| [context.md](context.md) | 背景、公开事件、账号资料、名称与治理研究、引用与修订建议的完整底稿 | **工作底稿**，组织视角时期的研究底稿，顶部有修订说明；正文保留旧判断与旧引文作史料，冲突时以顶部修订说明与 `content/pages/` 为准，不随本次项目视角改写修改 |
| [repos.md](repos.md) | 24 个公开仓库的逐仓档案（元数据、README 要点、验证分层、Zenodo 核对、风险） | 工作底稿，事实以原始仓库与 `content/pages/repositories.md` 为准 |
| [refs.json](refs.json) | 与本活动、平台及 OurGoldbachProofs 相关的信源库条目摘录 | 数据整理 |
| [org-records.json](org-records.json) | 组织、24 个仓库与 Zenodo 相关的原始记录摘录 | 数据整理 |
| [footnotes.json](footnotes.json) | 全部脚注的单一数据源（90 条，值为完整 `[^id]: ...` 行） | **生成源** |
| [apply_footnotes.py](apply_footnotes.py) | 展开页面 `<!-- FOOTNOTES: ... -->` 标记、重写已有定义、补齐缺失定义 | 生成脚本 |
| [build_sources_page.py](build_sources_page.py) | 由 `footnotes.json` 生成 `content/pages/sources.md`（分组参考条目） | 生成脚本 |
| [build_review.py](build_review.py) | 将 8 页合并为 `review/哥德巴赫猜想AI众包协作-审阅稿.md` | 生成脚本 |
| [github-live/](github-live/) | 2026-12-16/17 抓取的 GitHub REST API 原始 JSON：组织资料、24 个仓库、公开成员、组织公开事件 3 页共 300 条、部分用户、harvest 仓库/README/文件清单、部分 issue/PR 响应 | **原始快照**，仅公开数据；可能含会变化的字段 |
| [sources/](sources/) | B 站评论截图原图 `mygo-comment-2026-12-17.webp`（正文使用 `content/assets/` 的同名副本） | 一手材料留档 |

## 证据口径（与页面一致）

- **活动主线**：条目以 2026-11-23 晚发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动为条目主体——知乎 AI4S“研 Club”的 lifesize 提出“哥猜全球 Agent 打团”，数小时内上线 Goldbach Proofs 研究台（goldbach.tech）；11-24 Our Proof 发起；11-27 起出现全体偶数 1+3 的 Lean 验证与 1+2 宣布；OurGoldbachProofs 是 2026-12-12 才创建的 GitHub 组织，作为后期成果归档、基础设施与官网列示的“发起团队”之一出现。goldbach.tech、Our Proof、知乎 AI4S 研 Club 是并行主体；2026-12-17 核对的官网中文首页把 OurGoldbachProofs 列为“发起团队”、知乎科学列为“联合发起”。未找到组织章程、治理文件或成员名单。
- 信源库为 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 的 **2026-12-16 快照**（340 条 = 330 listed + 10 candidates；A/B/C/D 分级；api/page/search-only/unverified 核验）。tier 描述来源性质，不是真实性评分；两者需一起报告。
- 引用原始 `title` 与 `url`，不用导航译名 `title_en`；快照不含正文，具体引文须回原始 URL 核对。全部参考条目共 **90 条**，由 `footnotes.json` 统一维护。
- 动态信息以快照日为准；2026-12-17 核对的内容（官网首页、B 站评论 API、DataCite 的 `anon-manuscript` 归档、arXiv 预印本、GitHub issue/PR 等）在正文或脚注单独注明日期。
- 名称沿革：**2026-11-29 B 站项目组评论**是公开一手线索；**2026-12-17 项目方说明（由委托方转述，口述材料）**称前身为 **MYGO 与 Our Proof** 两个组织，二者合并为 OurGoldbachProofs。委托方同日早些时候的“与海外 OurGoldbachProofs 团体合并”转述已更正；合并公告、协议、日期、章程与治理文件未公开。`context.md` 中“MYGO 无信源支持”“Our Proof 为独立平台”等表述为修订前判断（顶部已加修订说明），不采用；旧版 BRIEF 的命名规则同样已被取代。
- 数学成果：项目阶段成果（1+3、1+2、Linnik–Goldbach、1+1.70、1+1.745928 等）均为预印本/团队宣布，部分条件于 GRH 或显式矩界，未经同行评议，本 wiki 未独立复核，也不裁判 1+2 优先权；OurGoldbachProofs 24 仓另有 12 项有 Lean 验证记录，不等于全部定理已形式化或已同行评议。未重新运行 Lean 构建或 CI，未独立审阅手稿，未独立核验外部 issue 正文与复现，未独立联系活动发起方、平台、组织负责人；数学成果按核验强度分层呈现。

## 修订历史

- **2026-12-17（第一次）**：按委托方转述的项目方说明，把 MYGO 记为早期名称；补充 B 站评论、官网“发起团队”列示、治理规范调查与 63 条参考条目。
- **2026-12-17（第二次）**：委托方更正前身构成为“MYGO 与 Our Proof 合并为 OurGoldbachProofs”；全站更新，脚注 `origin-1217` 替代 `mygo-origin`，页面加更正记录；`context.md` 顶部加第二次修订说明，旧引文保留。
- **2026-12-17（公开发布准备）**：补根目录 README、CONTRIBUTING、许可与 CI；站点署名改为“yukitakasama（DSH 智能体协助编写）”；重新生成 sources/review 与站点。
- **2026-12-17（项目视角改写）**：全站改为以 2026-11-23 发起的开放数学协作活动为主线，OurGoldbachProofs 改为活动后期创建的组织出现；参考条目由 63 条扩至 **90 条**（`footnotes.json`、`build_sources_page.py`、`sources.md` 重新生成）；审阅稿更名为 `review/哥德巴赫猜想AI众包协作-审阅稿.md`；新增 `wikimedia/` 维基百科草稿目录（独立草稿，不并入站点）；`context.md`、`BRIEF.md` 作为组织视角时期底稿保留不改。

## 生成链

```bash
python3 research/apply_footnotes.py      # 同步页面脚注定义
python3 research/build_sources_page.py   # 重新生成 content/pages/sources.md
python3 research/build_review.py         # 重新生成审阅稿（review/哥德巴赫猜想AI众包协作-审阅稿.md）
cd site && npm run test:content          # 重建 dist 并校验
```

上述命令应幂等；CI 会重跑并检查工作树是否干净。详细协作规则见 [CONTRIBUTING.md](../CONTRIBUTING.md)；Wikimedia 草稿的更新与提交说明见 [wikimedia/README.md](../wikimedia/README.md)。

## 说明

- 本目录文字与研究整理适用 CC BY 4.0；脚本适用 MIT；第三方截图与引文版权归原权利人。见 [NOTICE](../NOTICE)。
- `github-live/` 的原始 JSON 仅包含公开 API 数据，不含令牌、私有仓库或个人非公开信息；其中的临时字段可能随 GitHub 接口变化，不是长期稳定的接口文档。
- 拟提交中文维基百科的草稿独立放在 `wikimedia/`：`哥德巴赫开放数学猜想协作平台.md`、`哥德巴赫开放数学猜想协作平台.wikitext`、`提交说明与关注度评估.md`、`README.md`；以平台为主体，已与 L_TruthSon 的维基用户页草稿同步；只引公开来源，不引本仓库、信源库或内部文档，不并入 8 页站点。
