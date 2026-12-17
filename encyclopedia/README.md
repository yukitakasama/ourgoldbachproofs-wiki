# ourgoldbachproofs百科（自建百科站）

项目方自建的静态百科站，用来记录「数千 Agent 协作攀登哥德巴赫猜想（1+1）」这场开放协作的更详细历程、阶段成果、参与者群像、协作平台、时间线与档案。它是**自建资料站**，不是维基百科条目、不是独立第三方核验，也**不**与仓内的 Wikimedia 草稿、公开 Wiki 站共用页面、样式或构建链。

- 线上预览对象：本目录生成的 `dist/`（静态站，可直接用浏览器打开，或起本地静态服务器）。
- 隔离声明：本站与 `../../wikimedia/`、`../../site/`、`../../content/`、`../../research/` 各自独立；只能通过普通网页链接互看，不共享 CSS/JS、页面、数据或构建脚本。
- 许可：页面正文 CC BY 4.0；`../../scripts` 与 `../../src/assets` 代码 MIT；项目方口径材料权利归项目方所有。详见仓库根 `NOTICE`、`CONTRIBUTING.md`。

## 快速开始

要求 Node.js ≥ 22（无 npm 依赖，零第三方包），预览脚本另需 python3。

~~~sh
cd encyclopedia
npm run build      # 或 node scripts/build.mjs：读取 src/，生成 dist/
npm run check      # 或 node scripts/check.mjs：结构、链接、隔离校验
npm test           # build + check
npm run preview    # build 后在 http://127.0.0.1:8090 提供 dist/
~~~

也可以不启动服务器，直接用浏览器打开 `dist/index.html`（所有页面、样式、脚本、搜索索引均为相对路径，支持 file://）。

## 目录结构

~~~text
encyclopedia/
├── package.json              # 仅脚本与元数据，无依赖
├── README.md
├── scripts/
│   ├── build.mjs             # 零依赖静态生成器：src/ → dist/
│   ├── check.mjs             # 结构 / 内链 / 锚点 / 隔离 / 搜索索引校验
│   └── lib/
│       ├── frontmatter.mjs   # 页面头部 7 标量字段解析
│       └── util.mjs          # 转义、slug、纯文本等工具
├── src/
│   ├── site.config.json      # 站点名、品牌、快照日期、页序、隔离声明、许可
│   ├── assets/
│   │   ├── style.css         # 研究档案视觉：墨蓝 / 纸白 / 青绿 / 朱红，明暗双主题
│   │   ├── app.js            # 主题切换、移动菜单、搜索、目录高亮（原生 JS）
│   │   └── favicon.svg
│   └── pages/                # 8 个 Markdown 页面，唯一内容来源
│       ├── index.md          # 首页：hero / 关键数字 / 8 张导航卡片
│       ├── history.md        # 项目历程（六段叙事 + 更正对照）
│       ├── results.md        # 成果与验证（项目阶段成果 + 原 24 仓成果）
│       ├── people.md         # 参与者群像（公开身份与项目方口径名单）
│       ├── platform.md       # 平台与工具（入口 / 积分 / Agent / 验收 / 资源）
│       ├── timeline.md       # 逐日时间线（11-20 至 12-17）
│       ├── archive.md        # 档案（24 仓总表、Zenodo DOI、论文与关键链接）
│       └── sources.md        # 口径与更正（两层信息规则、项目方口径、公开来源）
├── dist/                     # 生成产物（提交入库供直接预览）
├── preview/                  # 桌面 / 手机预览截图与 README（由预览任务生成）
└── README.md
~~~

## 页面模型与写作约定

每个页面文件以六字段 front matter 开头，字段顺序固定：

~~~yaml
---
title: 页面标题
nav: 顶栏导航短名（8 页唯一）
slug: 与文件名一致的英文标识
order: 排序（1–8，与 site.config.json 的 expectedPages 一致）
kicker: 页眉小标题
description: 页眉说明 / meta description
---
~~~

- 正文标题由构建器根据 front matter 生成：首页输出 hero，其余页输出 `.page-head`（kicker + h1 + description）；**正文不要写 Markdown H1**。
- 正文小节统一用 `##`（H2），构建器自动生成 id 与右侧目录（H2/H3），页面内可写 `[文字](#锚点)` 或 `[文字](history.html#锚点)`。
- 表格用标准 Markdown 表格，构建器包上 `.table-wrap` 以支持窄屏横向滚动。
- 允许容器（起止均独占一行）：

~~~md
:::project 标题
项目方口径内容……（仅见于项目方说明或未公开草稿的数据 / 名单 / 叙事）
:::

:::note 标题
补充说明……
:::

:::tip 标题
阅读提示……
:::

:::warn 标题
边界、风险或未核实提醒……
:::

:::quote 标题
引用正文……
—— 出处或说明
:::
~~~

  其中 `:::project` 渲染为琥珀色提示卡，并在页面中带 `项目方口径` 标记；其余三类分别渲染为灰蓝 / 青绿 / 朱红提示卡；`:::quote` 渲染为引文块，末行 `——` 开头的文字作为出处说明。
- 行内标签：`<span class="tag public">公开来源</span>`、`<span class="tag project">项目方口径</span>`、`<span class="tag verified">已核验</span>`、`<span class="tag warn">待核实</span>` 原样保留。
- 首页的 hero、数字卡（`.stats > .stat`）、导航卡（`.cards > a.card`）以原始 HTML 块写在 `index.md` 中，构建器原样透传。
- 所有外链使用 https，构建器自动加 `target="_blank" rel="noopener noreferrer"`；站点不使用任何外部脚本、样式、字体、图片或统计。
- 站内链接只用相对路径（如 `history.html`、`archive.html#锚点`），禁止 `../`、站点根绝对路径及指向 `wikimedia/`、`site/`、`content/`、`research/` 的路径。

## 信息分层与口径规则（硬性）

内置「项目方口径」内容是本自建站相对 Wikimedia 草稿的主要增量，但必须显式标注、可与公开来源区分：

1. **两层信息**：每个事实要么能落到「公开来源」（媒体、arXiv / Zenodo、平台公开页面、GitHub 公开仓库），要么明确归入「项目方口径」（项目方草稿、委托方转述、未公开材料），后者必须放进 `:::project` 块或带 `tag project`；禁止把项目方口径写成公开事实。
2. **项目方口径不是定论**：涉及优先权、数字、日期、名单、模型与算力资源等，注明「项目方口径」「待核实」或「未在公开来源核实」；GRH 等条件性结论必须保留条件、范围与预印本状态。
3. **隐私红线**：不写联系方式（手机、微信号、邮箱、住址等）、账号密钥、服务器 IP、未公开的模型型号或算力清单；项目方草稿里出现而公开来源没有的人名，只在 `:::project` 块内以项目方口径呈现，不给出个人身份推断；公开报道已使用的化名 / 公开署名按原样处理。
4. **不写「证明了哥德巴赫猜想」**：统一表述为「阶段成果」「在 GRH 等条件下的结果」「预印本，未经同行评审」，并保留「1+1 仍未解决」的边界。
5. **更正留痕**：日期、数字、名称等口径变化写入 `sources.md` 的更正对照，并在正文相应位置注明；不要悄悄覆盖旧说法。

## 隔离规则

- 本目录不读取也不写入 `wikimedia/`、`site/`、`content/`、`research/` 的任何文件；`check.mjs` 会校验渲染结果中不存在指向这些目录的链接、路径或资源引用（页面正文出现「Wikimedia」作为隔离声明文字是允许且必需的）。
- 不共享构建器、样式、脚本、搜索索引或部署配置；根目录 CI 单独运行本目录的 `node scripts/build.mjs && node scripts/check.mjs`。
- 任何来自公开 Wiki 或 Wikimedia 草稿的改动都必须先按本目录规则重新分层写作，不能直接复制页面。
- 搜索完全在本地进行：命中 `window.__ENC_SEARCH__`（由 `dist/search-index.js` 内联生成），不调用任何网络接口。

## 视觉与交互

- 设计语言：研究档案（深墨蓝 `#0a2034` / 纸白 `#f5f1e7` / 青绿 `#2dd4bf`、`#0f766e` / 朱红 `#b5461f`，项目方口径用琥珀色提示卡），与 `site/` 的奶油金公开 Wiki、`wikimedia/` 的纯维基语法相区分。
- 顶栏：品牌 `1+1` 标记 + `ourgoldbachproofs百科`、8 页导航、搜索、主题切换、移动菜单按钮。
- 页面：非首页为深墨蓝页眉 + 双栏（正文 + 右侧粘性目录）；≤960px 目录折叠进正文顶部；表格窄屏可横向滚动。
- 交互：明 / 暗主题（`localStorage["enc-theme"]`，首屏内联脚本避免闪烁）、`/` 唤起站内搜索（Esc 关闭、↑↓ 选择、Enter 跳转）、移动抽屉菜单、目录随滚动高亮；全部原生 JS，无依赖、无网络请求。
- 打印样式：隐藏顶栏 / 页脚 / 目录 / 分页，白底黑字。

## 校验（scripts/check.mjs）

- 源文件：恰好 8 页且在 `expectedPages` 内；front matter 六字段类型与唯一性；`slug` 与文件名一致；`order` 与页序一致；`:::` 容器配对且类型合法；正文无 H1；源中无上跳 / 跨版本路径。
- 生成物：`dist/` 8 个 HTML 齐全；首页有 hero、≥6 个数字卡、≥8 张导航卡且无 page-head；其他页各 1 个 page-head / 1 个 h1、≥3 个 H2、桌面与移动目录、分页导航；顶栏 8 个导航链接且 active 唯一正确；标题 / generator / 页脚隔离声明 / 品牌文本齐全；无残留 `:::` 或 front matter。
- 链接与资源：内链目标与锚点（含跨页锚点）全部存在；id 无重复；全部外链为 https 且带 `target="_blank"` 与 `rel=noopener`；脚本 / 样式 / 图标仅限 `search-index.js`、`assets/app.js`、`assets/style.css`、`assets/favicon.svg`；无外部脚本 / 字体 / 图片 / iframe；`style.css` 无 `import`、`font-face`、外部 URL 或跨版本路径；`dist/assets/` 与 `src/assets/` 一致。
- 搜索索引：`window.__ENC_SEARCH__` 可解析、8 页全覆盖、标题 / 导航 / 描述 / headings / 正文非空、`</script>` 已转义。
- 隔离：`href` / `src` 与源文件链接目标不出现 `wikimedia/`、`site/`、`content/`、`research/`、`../` 或根绝对路径；允许正文中的「Wikimedia」声明文字。

当前实测（2026-12-18，Node v24.22.1）：通过 8 页；链接 343 个（外链 214 个）；锚点 134 个；id 159 个；本地资源 4 个；表格 15 个；提示容器 30 个；标签 103 个；搜索索引 8 页。

## 预览与截图

- 预览图保存在 `preview/`（桌面 1440px 与手机 390px），并附说明与隔离 QA，由独立预览流程生成；不参与构建，不影响 `dist/`。
- 任何页面 / 样式 / 内容改动后，重新运行 `npm test`，并刷新预览截图。

## 维护清单

- 改内容：只编辑 `src/pages/*.md` 与 `src/site.config.json`；保持 front matter 完整、层级标注、公开链接为 https；随后 `npm test` 并提交生成的 `dist/`。
- 改样式 / 交互：只改 `src/assets/style.css`、`src/assets/app.js`；不要引入外部依赖或网络请求；`npm test` 后回归桌面 / 手机布局。
- 改构建 / 校验：`scripts/build.mjs`、`scripts/check.mjs` 保持零依赖 Node ESM；同步更新本 README 与 CI 说明。
- 不改动 `wikimedia/`、`site/`、`content/`、`research/` 来适配本站；跨版本同步只能手工按规则重写。
