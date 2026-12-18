# ourgoldbachproofs百科（OurGoldbachProofs 自建百科）

**OurGoldbachProofs 自建百科**，以「我们 / OurGoldbachProofs」的第一视角、正向而自信地记录「数千 Agent 协作攀登哥德巴赫猜想（1+1）」这场开放协作的历程、阶段成果、参与者群像、协作平台、时间线与档案。它既是一部百科，也是我们对外讲述这场协作的站点。

- **立场**：本站由 OurGoldbachProofs 自建并维护，以我们的视角讲述；我们不为第三方代言。内容依据我们的项目记录、论文、仓库与归档，并对照公开报道、公开页面与公开数据；数学条件（如 GRH）与结果范围照实呈现。哥德巴赫猜想（1+1）仍是开放问题，我们记录的是已经走过的路与取得的成果。
- **线上预览对象**：本目录生成的 `dist/`（静态站，可直接用浏览器打开，或起本地静态服务器）。
- **技术隔离**：本站与 `../../wikimedia/`（拟提交维基百科的草稿）、`../../site/`（公开 Wiki）、`../../content/`、`../../research/` 各自独立：目录、构建链、样式/脚本、页面与数据互不共享，链接互不引用。这是仓库的工程约束，不作为页面上的防御性声明。
- **许可**：页面正文与合作内容 CC BY 4.0；`scripts/` 与 `src/assets/` 代码 MIT；署名 yukitakasama（DSH 智能体协助编写）。详见仓库根 [NOTICE](../../NOTICE)、[CONTRIBUTING](../../CONTRIBUTING.md)。

## 快速开始

要求 Node.js ≥ 22（无 npm 依赖，零第三方包），预览脚本另需 python3。

```sh
cd encyclopedia
npm run build      # 或 node scripts/build.mjs：读取 src/，生成 dist/
npm run check      # 或 node scripts/check.mjs：结构、链接、去防御化、技术隔离校验
npm test           # build + check
npm run preview    # build 后在 http://127.0.0.1:8090 提供 dist/
```

也可以不启动服务器，直接用浏览器打开 `dist/index.html`（所有页面、样式、脚本、搜索索引均为相对路径，支持 file://）。

## 目录结构

```text
encyclopedia/
├── package.json              # 仅脚本与元数据，无依赖
├── README.md
├── scripts/
│   ├── build.mjs             # 零依赖静态生成器：src/ → dist/
│   ├── check.mjs             # 结构 / 内链 / 锚点 / 去防御化 / 技术隔离 / 搜索索引校验
│   └── lib/
│       ├── frontmatter.mjs   # 页面头部 6 个标量字段解析
│       └── util.mjs          # 转义、slug、纯文本等工具
├── src/
│   ├── site.config.json      # 站点名、品牌、快照日期、页序、页脚声明、许可
│   ├── assets/
│   │   ├── style.css         # 「Goldbach 星图 / 素数之弦」视觉：深墨蓝天文台 hero + 纸白阅读面 + 青绿 / 金 / 朱红，明暗双主题
│   │   ├── app.js            # Goldbach 星图 canvas、素数对跑马灯、揭示/数字滚动、阅读进度、回到顶部、主题、搜索、目录（原生 JS）
│   │   └── favicon.svg
│   └── pages/                # 8 个 Markdown 页面，唯一内容来源
│       ├── index.md          # 首页：hero / 关键数字 / 8 张导航卡片 / 最新进展 / 我们是谁
│       ├── history.md        # 项目历程（六段叙事）
│       ├── results.md        # 成果与验证（阶段成果、Lean 验证、条件与范围）
│       ├── people.md         # 参与者群像（公开署名与分工）
│       ├── platform.md       # 平台与工具（入口 / 积分 / Agent / 验收 / 资源）
│       ├── timeline.md       # 时间线（逐日记录）
│       ├── archive.md        # 档案（24 仓总表、Zenodo DOI、论文与关键链接）
│       └── sources.md        # 关于本站（我们是谁、资料来源、隐私原则与许可）
├── dist/                     # 生成产物（提交入库供直接预览）
├── preview/                  # 桌面 / 手机预览截图与 README（由预览任务生成）
└── README.md
```

## 页面模型与写作约定

每个页面文件以六字段 front matter 开头，字段顺序固定：

```yaml
---
title: 页面标题
nav: 顶栏导航短名（8 页唯一）
slug: 与文件名一致的英文标识
order: 排序（1–8，与 site.config.json 的 expectedPages 一致）
kicker: 页眉小标题
description: 页眉说明 / meta description
---
```

- 正文标题由构建器根据 front matter 生成：首页输出 hero，其余页输出 `.page-head`（kicker + h1 + description）；**正文不要写 Markdown H1**。
- 正文小节统一用 `##`（H2），构建器自动生成 id 与右侧目录（H2/H3），页面内可写 `[文字](#锚点)` 或 `[文字](history.html#锚点)`。
- 表格用标准 Markdown 表格，构建器包上 `.table-wrap` 以支持窄屏横向滚动。
- 允许容器（起止均独占一行）：

```md
:::story 标题
一段侧记：我们视角下的人、事或幕后片段。
:::

:::note 标题
补充说明……
:::

:::tip 标题
阅读提示……
:::

:::quote
引用正文……
—— 出处或说明
:::
```

  `:::story` 渲染为琥珀色侧记卡，徽标「侧记」；`:::note` 为灰蓝说明卡；`:::tip` 为青绿提示卡；`:::quote` 渲染为引文块，末行 `——` 开头的文字作为出处说明。构建器仍兼容 `:::project` 与 `:::warn` 的解析（`:::project` 徽标同为「侧记」），但页面不再使用，`check.mjs` 会把它们报为错误。
- 行内标签 `<span class="tag ...">` 已停用；`check.mjs` 将其报为错误。
- 首页的 hero、数字卡（`.stats > .stat`）、导航卡（`.cards > a.card`）以原始 HTML 块写在 `index.md` 中，构建器原样透传。
- 所有外链使用 https，构建器自动加 `target="_blank" rel="noopener noreferrer"`；站点不使用任何外部脚本、样式、字体、图片或统计。
- 站内链接只用相对路径（如 `history.html`、`archive.html#锚点`），禁止 `../`、站点根绝对路径及指向 `wikimedia/`、`site/`、`content/`、`research/` 的路径。

## 写作规则（第一视角与去防御化）

1. **我们是谁**：叙述主体是「我们 / OurGoldbachProofs」。首页、历程、群像、平台等用「我们」「我们的」；事实页也以我们自建百科的口吻写，可少量使用「本站」，但不把自己写成独立第三方、旁观者或审校者。OurGoldbachProofs 是 2026-12-12 创建的 GitHub 组织，承载 24 个公开仓库与 5 项 Zenodo 组织归档（10 条 DOI）；前身为 MYGO（Million Youth Goldbach Organization）与 Our Proof，二者合并为 OurGoldbachProofs。2026-12-17 核对的官网首页列发起团队 OurGoldbachProofs、联合发起知乎科学；goldbach.tech、Our Proof 与知乎 AI4S 研 Club 是并行的活动/平台主体。
2. **事实直述**：把材料中的内容作为事实直接写进正文。不写「项目方口径」「项目方自述」「待核实」「草稿」「笔误」「更正记录」「更正说明」「更正对照」「两层信息」「独立第三方」「不代表」「免责」「隔离声明」「口径」「Wikimedia」等防御性表述，不贴「公开来源 / 项目方口径 / 已核验 / 待核实」行内标签，不设更正记录表。改版前的更正、旧说法与内部草稿笔误不再出现在页面上；发现事实错误时直接更新页面。
3. **数学事实边界**：不写「证明了哥德巴赫猜想」「1+1 已被证明」。1+1 仍是开放问题；1+1.745928、1+1.70 等是 1+1.x 的阶段性界，1+3、1+2 是已完成的阶段结果；可以自信地写「我们完成了……」「已通过 Lean 验证」，但不要把阶段结果说成解决 1+1。GRH 等条件必须保留（如 11-26 README 的 Global 1+3 / 1+2 更新写明「在 Dirichlet GRH 下」；Gilbert–Linnik 相关结果按原文保留条件）；1+1.9（arXiv:2606.05224，2026-06）是背景工作，不当作本活动成果；预印本可称「预印本」「论文」，不称已正式发表或同行评审通过。两条 1+2 路线（Our Proof 与平台队）按时间与贡献自然叙述：11-27 Our Proof 宣布 1+2，11-29 两支队伍会师，平台队从另一条筛法路线独立复核推进并当晚完成形式化；不写「不裁判优先权」。
4. **隐私红线**：不写私人手机号、微信号、邮箱、住址、服务器 IP、密钥、私聊原文、会议密码；MiniMax 只写模型资源支持，不写未发布模型型号；不点名云平台工程师所在公司；不出现「罗郑旺」三字，罗同学用「罗同学（千早爱音）」；不新增材料中没有的人名；不写对个人的负面指控；公开署名/公开化名按材料原样处理。
5. **来源与日期**：每页末尾保留「相关公开来源」4–8 条 https 链接，外链与引文版权归各权利人；资料快照 2026-12-16，动态信息核对至 2026-12-17（页脚统一呈现）；引用公开报道/论文/仓库时保留原始标题与 URL。
6. **名称与主体**：名称沿革直接写：OurGoldbachProofs 前身为 MYGO 与 Our Proof，后合并为 OurGoldbachProofs；不提旧更正或旧转述；不把 OurGoldbachProofs 写成整场活动的主办方，也不把 goldbach.tech、Our Proof 说成该组织的附属平台。

## 技术隔离规则

- 本目录不读取也不写入 `wikimedia/`、`site/`、`content/`、`research/` 的任何文件；`check.mjs` 校验页面与资源中不存在指向这些目录的链接、路径或资源引用，并禁止页面文本出现 `Wikimedia`（技术隔离不写在页面文字里）。
- 不共享构建器、样式、脚本、搜索索引或部署配置；根目录 CI 单独运行本目录的 `node scripts/build.mjs && node scripts/check.mjs`。
- `wikimedia/` 草稿不得引用 `encyclopedia/` 或本仓库作为来源；任何来自公开 Wiki 或 Wikimedia 草稿的内容如需进入本站，必须先按本站第一视角与写作规则重写，不能直接复制页面。
- 搜索完全在本地进行：命中 `window.__ENC_SEARCH__`（由 `dist/search-index.js` 内联生成），不调用任何网络接口。

## 视觉与交互

设计主题是**「Goldbach 星图 / 素数之弦」**：把 1+1 写成一场在星空下发生的协作——每一根弦，都是一对素数的相遇；每一颗星点，都是一位参与者。

- **色彩与字体**：深墨蓝天文台（`#071624` / `#0b2338`）配青绿 `mint`（p 侧）、金色 `gold`（q 侧）与朱红 `coral`，阅读面为纸白 `#f4f0e4` 暖纸色；衬线标题用系统可用的 Noto Serif CJK SC / OPPO Serif SC 栈，等宽用于日期、编号与数据，全部本地字体栈，无外部字体请求。明 / 暗双主题均完整设计。
- **首页 Hero（Goldbach 星图）**：`index.md` 的 hero 内嵌 `<canvas id="goldbach-canvas">`。`app.js` 现场筛出 2026 的全部 32 组素数对（23+2003、29+1997、…、1013+1013），以弦的形式画在左右两个半圆之间：右侧 mint 为 p、左侧 gold 为 q；中心徽章写 `N = 2026` 与 `p + q`。运行时高亮弦每 1.15 秒轮换一次，两条标签显示当前素数对，下方 `#hero-eq` 同步为「2026 = 29 + 1997」这样的等式；入场时 32 根弦依次展开，星点微闪，鼠标移动时氛围柔光跟随指针。
- **素数对跑马灯**：Hero 下方一条无缝滚动的 `.prime-ribbon`，展示 4、6、8、10、20、30、48、100、2026 的第一组素数对与 2026 的两组代表分拆（23+2003、29+1997、1013+1013），由 `app.js` 用筛法实时生成，悬停暂停。
- **内页页头**：深墨蓝渐变 + `.page-head-net` 随机星图（24 颗星点、近邻连线与金色虚线弧，按页序固定种子）+ 右侧 `.chapter-no` 章节巨号（第 02 章…）；kicker 胶囊、h1、导语与 `.page-meta`（第 XX 章 · 共 08 章 / 约 N 分钟读完 / 资料快照 · 核对至）组成页眉信息带。
- **阅读页面**：H2 前有「p—q」双点与细线装饰；侧记 `:::story` 为琥珀色卡，带「侧记」徽标；`.quote` 为引文块；表格包 `.table-wrap` 窄屏可横滑；右侧粘性目录随滚动高亮，窄屏折叠为「本页目录」details。
- **动态细节**：顶部 `.read-progress` 阅读进度条；右下角回到顶部按钮带进度环（滚动超过 640px 出现，点击平滑回顶）；内容块滚动进入视口时轻微上浮揭示（`.reveal-pre → .in`）；统计数字进入视口时从 0 滚动到原值；卡片有幽灵编号、悬停上浮与指针光斑；主题切换带短暂过渡；页脚为三栏（品牌 + 8 页阅读导航 + 站点说明）与底栏（© 2026 OurGoldbachProofs · ✦ · 1 + 1，仍在继续）。
- **减少动态**：`prefers-reduced-motion: reduce` 时全部降级为静态：星图固定高亮第一组 23+2003 并画出完整弦、跑马灯静态居中去重、揭示与数字滚动不触发、过渡近零；预览截图在此模式下拍摄，逐字节可复现。
- **顶栏与页脚**：顶栏为品牌 `1+1` 标记 + `ourgoldbachproofs百科`、8 页导航、搜索、主题切换、移动菜单按钮；首页文档标题为「ourgoldbachproofs百科 · OurGoldbachProofs 自建百科」，内页为「页面标题 · ourgoldbachproofs百科」。页脚含站点声明、归属句「本站由 OurGoldbachProofs 维护，记录我们的历程、成果与参与者。」、开放问题的正向事实句「哥德巴赫猜想仍是开放问题，我们的协作仍在继续。」、8 页导航、资料快照、许可与署名。
- **交互与可访问性**：明 / 暗主题（`localStorage["enc-theme"]`，首屏内联脚本避免闪烁）；`/` 唤起站内搜索（Esc 关闭、↑↓ 选择、Enter 跳转、点击遮罩关闭）；移动抽屉（Esc / 点击外部关闭）；目录随滚动高亮；跳转主内容 skip-link；`aria-` 属性与焦点回退；全部原生 JS，无依赖、无网络请求，支持 `file://`。
- **打印样式**：隐藏顶栏 / 页脚 / 目录 / 分页 / 跑马灯 / 回到顶部 / 搜索与抽屉，白底黑字，星图与章节巨号隐去。

## 校验（scripts/check.mjs）

- 配置：`tagline` 与 `footerStatement` 非空、正向、含 `OurGoldbachProofs` 与「百科」，且不含防御性表述；8 页与 `expectedPages` 一致。
- 源文件：恰好 8 页且不在 `expectedPages` 之外的页面；front matter 六字段类型与唯一性；`slug` 与文件名一致；`order` 与页序一致；`:::` 容器配对且类型合法（`story` / `note` / `tip` / `quote`）；不得使用 `:::project` / `:::warn`；不得出现 `<span class="tag ...">`；源码（含 front matter）扫描防御性表述；正文无 H1；源中无上跳 / 跨版本路径。
- 生成物：`dist/` 8 个 HTML 齐全；首页有 hero、≥6 个数字卡、≥8 张导航卡且无 page-head；其他页各 1 个 page-head / 1 个 h1、≥3 个 H2、桌面与移动目录、分页导航；顶栏 8 个导航链接且 active 唯一正确；`<title>`（首页以「· OurGoldbachProofs 自建百科」结尾）、generator、品牌文本齐全；页脚含 `footerStatement`、归属句「本站由 OurGoldbachProofs 维护…」与「哥德巴赫猜想仍是开放问题，我们的协作仍在继续。」；每页含「我们」或 `OurGoldbachProofs`，首页与 `sources.html` 必须含「我们」；无残留 `:::`、front matter 分隔行、`span.tag`、`callout-project` / `callout-warn`；可见文本不含防御性表述。
- 链接与资源：内链目标与锚点（含跨页锚点）全部存在；id 无重复；全部外链为 https 且带 `target="_blank"` 与 `rel=noopener`；脚本 / 样式 / 图标仅限 `search-index.js`、`assets/app.js`、`assets/style.css`、`assets/favicon.svg`；无外部脚本 / 字体 / 图片 / iframe；`style.css` 无 `@import`、`@font-face`、外部 URL 或跨版本路径；`dist/assets/` 与 `src/assets/` 一致。
- 搜索索引：`window.__ENC_SEARCH__` 可解析、8 页全覆盖、标题 / 导航 / 描述 / headings / 正文非空、`</script>` 已转义。
- 技术隔离：`href` / `src` 与源文件链接目标不出现 `wikimedia/`、`site/`、`content/`、`research/`、`../` 或根绝对路径；页面文本不得出现 `Wikimedia`。

**实测数字**（2026-12-18 视觉改版后全量回归）：8 页；链接 392 个（外链 296 个；含每页页脚 8 个导航链接）；锚点 128 个；id 166 个；本地资源 4 个；表格 11 个；提示容器 19 个（全部为侧记）；行内标签 0 个；正文字符 70,460（去空白）；构建 HTML 约 300 KB（299,698 B；正文字符 85,202，去空白）；搜索索引 8 页。若后续再改页面，以最新一次 `cd encyclopedia && npm test` 输出为准，并同步 `preview/README.md`。此前版本（第一视角改版、防御化版本）的统计已不再适用。

## 预览与截图

- 预览图保存在 `preview/`（桌面 1440×1000 与手机 390×844，含全页长图、暗色首页、移动抽屉与搜索），并附 `capture.cjs`（Playwright 脚本，使用 `prefers-reduced-motion: reduce` 取确定性静帧）、`README.md`（尺寸、SHA-256、复现命令与 QA）——由预览任务生成，不参与构建，不影响 `dist/`。
- 任何页面 / 样式 / 内容改动后，重新运行 `npm test`，并刷新预览截图（见 `preview/README.md` 的复现命令）。

## 维护清单

- 改内容：只编辑 `src/pages/*.md` 与 `src/site.config.json`；保持 front matter 完整、第一视角、去防御化、公开链接为 https；随后 `npm test` 并提交生成的 `dist/`。
- 改样式 / 交互：只改 `src/assets/style.css`、`src/assets/app.js`；不要引入外部依赖或网络请求；保留 `prefers-reduced-motion` 降级与 `file://` 可用；`npm test` 后回归桌面 / 手机布局与预览截图。
- 改构建 / 校验：`scripts/build.mjs`、`scripts/check.mjs` 保持零依赖 Node ESM；同步更新本 README 与 CI 说明。
- 不改动 `wikimedia/`、`site/`、`content/`、`research/` 来适配本站；跨版本同步只能手工按规则重写。
