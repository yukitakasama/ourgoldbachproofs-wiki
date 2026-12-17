# 哥德巴赫猜想 AI 众包协作 Wiki — 静态站点构建与使用说明

本站是一部独立编写的中文百科的静态站点，记录 2026 年 11–12 月“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动及其成果、协作平台、基础设施与后期组织 OurGoldbachProofs，不是 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点。站点完全离线可用：纯静态 HTML / CSS / JS，无前端框架、无外部 CDN、无外部字体、无 `fetch`。构建读取 `../content/pages/*.md`，输出到 `site/dist/`；双击 `dist/index.html` 即可使用（`file://`），也可以放到任意静态托管。

---

## 1. 目录结构

```
site/
├── site.config.json     站点配置：站名、快照日期、署名、许可、页面清单
├── package.json         构建 / 校验 / 测试 / 预览脚本
├── assets/              引擎源资源（原样复制到 dist/assets/）
│   ├── style.css        浅色/深色主题、三栏响应式布局、全部组件样式
│   ├── app.js           本地搜索、落地高亮、主题切换、抽屉、TOC、表格筛选、返回顶部
│   └── favicon.svg
├── scripts/
│   ├── build.mjs        构建入口（读 Markdown + front matter，输出 HTML 与搜索索引）
│   ├── check.mjs        对生成的 dist/ 做 HTML 结构、链接、锚点、资源、索引校验
│   ├── smoke.mjs        用 jsdom 执行 app.js 的交互冒烟测试
│   └── lib/
│       ├── markdown.mjs Markdown 渲染、infobox/callout、脚注、标题锚点与目录、链接改写
│       ├── template.mjs 页面骨架与 <head>/导航/目录/页脚/上下页
│       └── util.mjs     slug、实体解码、纯文本抽取、字数统计
├── placeholder-pages/   8 个语法自测占位页（无 content/pages 时的回退内容，非正式资料）
├── dist/                构建产物（交付物；含全部 HTML、assets/ 与搜索索引）
└── node_modules/        本地依赖（不随仓库交付；npm install 可重建）
```

正式内容位于仓库的 `../content/pages/`（8 个 Markdown 文件）。本目录不存放正式内容；`placeholder-pages/` 只用于演示语法和离线自测。

---

## 2. 快速开始

```
cd site
npm install            # 首次构建前执行；node_modules 已存在可跳过
npm run build          # 构建到 dist/：有 content/pages/*.md 用正式内容，否则回退占位页
npm run check          # 校验 dist/（结构、链接、锚点、资源、脚注、搜索索引）
npm run smoke          # 在 dist/ 上跑交互冒烟测试（先 build）
npm run test:content   # 一步完成：build + check + smoke（正式内容）
npm run test           # 隔离测试：占位页构建到 dist-test/ 后 check + smoke，不动 dist/
npm run serve          # 本地预览：http://localhost:8080/（python3 http.server）
```

构建脚本参数（`node scripts/build.mjs [--placeholder] [--out <dir>]`）：

- `--placeholder`：强制用 `placeholder-pages/` 构建（即使 `content/pages/` 存在）。
- `--out <dir>`：输出到别的目录（必须位于 `site/` 内，用于测试隔离，例如 `dist-test`）。
- 终止条件：缺少入口 `index.md` 会直接失败；front matter 的 `slug` 与文件名不一致会告警并以文件名为准；链接指向未知页面会告警，并被 `check` 判为失败。
- 构建结束打印每页字数、目录项数、脚注数与搜索索引大小。

---

## 3. 修改内容

### 3.1 文件与 front matter

每个页面是一个文件：`content/pages/<slug>.md`。YAML front matter 字段：

```
---
title: 发展历程        # 页面标题（同时用于 <title> 与搜索）
slug: history          # 页面 slug；与文件名一致（不一致以文件名为准并告警）
nav: 历史              # 左侧导航与移动抽屉里的短标签
order: 2               # 导航顺序；index 固定第一，其后按 order 升序，再按 slug
summary: 一句话摘要     # 可选：用于搜索摘要与 <meta name="description">
---
```

- 站内页面集合由 `site.config.json` 的 `expectedPages` 约束：`index, history, platform, results, repositories, publishing, naming, sources`（正好 8 页，顺序即导航与上下页顺序）。新增或删除页面时同步更新该数组。
- 页面顺序：`index`（总览，1）→ `history`（发展历程，2）→ `platform`（协作平台与机制，3）→ `results`（成果与核验状态，4）→ `repositories`（仓库与基础设施，5）→ `publishing`（发布与归档实践，6）→ `naming`（名称与关系，7）→ `sources`（信源与引用，8）。
- **正文不要再写一级标题 `#`**：若文件开头有 `#` 标题，会被当作标题回退并从正文中移除；正文从 `##` 开始。
- 全站正式内容共 90 条参考条目，正文脚注定义由 `research/apply_footnotes.py` 从 `../research/footnotes.json` 写入页面；站点构建直接读取写好的 Markdown，不读取 `footnotes.json`。
- 改完内容后重新 `npm run build` 并 `npm run check` 即可；不需要改引擎。

### 3.2 占位页

`placeholder-pages/` 里是 8 个自述为“占位”的示例页，演示 infobox、callout、表格、脚注、任务列表、原始 HTML、互链与锚点；它们**不是**任何事实来源。文件名与 slug 必须与正式页面一致：`index.md`、`history.md`、`platform.md`、`results.md`、`repositories.md`、`publishing.md`、`naming.md`、`sources.md`；其中 `platform.md` 提供 `aside.infobox` 与 `.callout` 示例，`repositories.md` 提供 24 行大表，`sources.md` 提供信源页目录，供 `smoke.mjs` 做语法测试。`npm run test` 用它们做回归；正式构建始终优先读取 `content/pages/`。

---

### 3.3 品牌与文案约束

- 站名（`siteTitle`）固定为“哥德巴赫猜想 AI 众包协作 Wiki”，顶部品牌、`<title>` 后缀、`meta generator`（`<siteTitle> static builder`）、搜索索引 `siteTitle` 与页面 kicker 由模板统一生成；`check` 会逐页校验品牌文案、generator 与 kicker。
- 品牌标记 `GB`、`ogp-*` 技术标识、`localStorage` 键 `ogp-theme` 与 `window.__OGP_SEARCH__` 为技术标识，不随站名更改。
- 页脚免责声明（`footerDisclaimer`）为“本站为独立编写的百科资料，非 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点。”；快照文案统一为“资料截至 2026-12-16 快照”。

---

## 4. 支持的内容语法

### 4.1 标题、锚点与自动目录

- `##` 与 `###` 自动生成锚点：中文标题保留为中文 id（空白转 `-`，重名自动加 `-2`、`-3` …）；标题右侧出现 `#` 链接，悬停可见。
- 自动目录（桌面右侧栏；窄屏折叠为正文上方的 `details`）只收 `##` 与 `###`。页面有被引用的脚注时，目录自动追加“参考资料”。
- 锚点写法：与标题文本一致，例如 `[协作平台与机制](platform.md#协作平台与机制)`；同页可直接写 `[回到概要](#概要)`。跨页锚点可写 `x.md#锚点` 或 `x.html#锚点`；`check` 会校验目标 id 是否存在。

### 4.2 页面互链与外链

- 互链：`[发展历程](history.md)`、`[仓库与基础设施](repositories.md#全部仓库)`、`[同页](#概要)`。也支持 `./history.md`、`history.html`、裸 slug（`[历史](history)`）以及原始 HTML `<a href="history.md">`；构建时统一改写为 `<slug>.html` 并保留 `#锚点`。
- 外链：`[文字](https://example.com)`、自动链接 `<https://example.com>`；构建时自动加 `target="_blank" rel="noopener noreferrer"`（Markdown 链接与原始 HTML `<a href="https://…">` 都会处理）。
- 裸 URL（如 `our-proof.com/goldbach`、`https://www.goldbach.tech/`）会自动转成链接；紧跟其后的全角/中文标点与正文不会被吞进链接（如 `our-proof.com/goldbach）是两个…` 只链接到 `our-proof.com/goldbach`）。含中文路径的合法 URL（如中文维基条目）保留路径，仅切掉标点。
- 指向未知页面或未知锚点会让 `npm run check` 失败；未知页面在构建时先告警。

### 4.3 脚注（渲染为页末“参考资料”）

正文中用 `[^id]` 引用，在页末（任意位置；建议页面结尾）定义 `[^id]: 文字与链接`。id 每页独立。

```
据仓库元数据，该仓库创建于 2026 年[^src1]；CIE 记录亦见同一来源[^src2]。

[^src1]: 仓库元数据，见 <https://example.com/repo>。
[^src2]: 同上。
```

- 渲染为页末编号列表（`[1]`、`[2]` …），每条带 `↩︎` 返回正文对应引用处；同一脚注被多次引用时只有第一个引用处有回链。
- “参考资料”会自动加进本页目录；指向它的锚点是 `#references`。
- 未被引用的脚注定义不会显示（markdown-it-footnote 的行为）；漏定义引用会在 `check` 中报错。
- 正式内容中脚注的单一数据源是 `../research/footnotes.json`（90 条）；页面末尾的 `<!-- FOOTNOTES: ... -->` 标记由 `research/apply_footnotes.py` 替换为定义。站点本身不解析该标记，也不读取 `footnotes.json`。

### 4.4 infobox 信息框

用容器语法，内部可写普通 Markdown（通常是两列表格）：

```
::: infobox 哥德巴赫猜想 AI 众包协作 Wiki | 中文百科资料（示例）
| 字段 | 值 |
| --- | --- |
| 类型 | 中文百科资料 |
| 快照 | 截至 2026-12-16 |
| 条目数 | 8 篇 |
:::
```

- `::: infobox` 后写“标题 | 副标题”（副标题可省）；标题与副标题支持行内 Markdown。开闭两行都写 `:::`。
- **表头行会被隐藏**：GFM 表格必须有表头行，容器内第一行（如 `| 字段 | 值 |`）只作为占位表头，不显示；其余行按两列显示，左列加粗、占 34% 宽。
- 版式：桌面右浮动约 304px 宽，正文绕排；视口 ≤640px 自动取消浮动、占满宽度。建议每页最多一个，放在正文开头附近（在第一个 `##` 之前或之后均可）。
- 若表格需要更多列，建议改用普通表格或原始 HTML 版 infobox。

也可直接用原始 HTML 写 infobox（不经过容器规则；首行不会被隐藏）：

```
<aside class="infobox">
<div class="infobox-head"><div class="infobox-title">标题</div><div class="infobox-subtitle">副标题</div></div>
<div class="infobox-body">
<table>
<tr><th>字段</th><th>值</th></tr>
<tr><th>类型</th><td>中文百科资料</td></tr>
</table>
</div>
</aside>
```

### 4.5 callout 提示框

```
::: callout warning 先看结论
这里是 Markdown 正文，可含列表、链接、脚注[^note1]。
:::
```

- 类型：`note`（蓝，默认标题“说明”）、`tip`（绿，“提示”）、`warning`（琥珀，“注意”）、`danger`（红，“警示”）、`quote`（“引述”）；别名 `info→note`、`warn→warning`、`caution→danger`。
- 写法：`::: callout <类型> [标题]`。标题省略时用默认标签；写 `::: callout note 自定义标题` 可改标题；只写 `::: callout 自定义标题`（不带类型）按 `note` 处理。
- `::: callout` 单独成行，开闭两行都写 `:::`；不要嵌套 `:::`；代码块（围栏）里的 `:::` 不会被识别。
- 原始 HTML 版本（无空行）：

```
<div class="callout callout-tip">
<div class="callout-title">提示标题</div>
<p>正文段落，可用 <code>&lt;code&gt;</code> 等 HTML。</p>
</div>
```

### 4.6 原始 HTML

渲染器开启 `html: true`，允许直接写 HTML（infobox、callout、`<kbd>`、`<details>` 等）。

- 原始 HTML 块内**不要留空行**：空行会切断 HTML 块，后续行会按 Markdown 重新解析。
- 仅写入可信 HTML。页面会执行其中的 `<script>`（无 CSP 限制；本站为离线本地文件，不加载远程脚本）。
- 原始 HTML 中的 `<a href>` 与 Markdown 链接一样：`.md` 目标会改写、外链自动新窗口。

### 4.7 表格、筛选与任务列表

- 所有 GFM 表格自动包一层 `.table-wrap`：窄屏可横向滚动，表头吸顶，表体最高 `min(72vh, 680px)` 并独立滚动；带斑马纹。
- **表内筛选**：数据行（`tbody` 的 `tr`）≥ 6 行时，脚本自动在表格前插入“筛选本表”输入框，按整行文本实时过滤（大小写不敏感），并显示“显示 x / N 行”；无匹配时显示“（无匹配）”。仓库页的 24 行大表即自动获得此筛选；少于 6 行不出现筛选框。
- 任务列表：`- [ ] 待办` 与 `- [x] 已完成`，渲染为只读复选框（`disabled`），可在手机与桌面正常显示。
- 有序/无序列表、引用、围栏代码块、行内代码、分隔线等标准 Markdown 特性均可用。

### 4.8 不支持

- **不渲染 LaTeX**：`$...$`、`$$...$$` 会原样显示为文本；请用行内代码、普通文本或 Unicode 数学符号（如 `∑`、`≡`）。若后续需要公式渲染，可在 `markdown.mjs` 接入 KaTeX 插件。
- 不提供 Mermaid、图表或脚注跨页引用。
- 表格筛选阈值（6 行）为硬编码，见 `assets/app.js` 的 table filter 部分（约 342 行起，`rows.length < 6` 即跳过）。

---

## 5. 站点功能

- **本地搜索**：顶部搜索框实时过滤本地索引 `assets/search-index.js`（构建时生成，覆盖全部页面：标题、nav、摘要、目录标题、纯文本正文）。多关键词为“且”关系；结果按 标题 12 / 目录 5 / 摘要 3 / 正文 1 加权，正文命中次数另加少量权重；空查询列出全部条目；带片段与 `<mark>` 高亮。键盘：`/` 或 `Ctrl+K` 聚焦，`↑↓` 选择，`Enter` 打开，`Esc` 关闭；点击外部关闭。
- **落地高亮**：结果链接形如 `history.html?q=关键词`；目标页加载后给正文命中包 `<mark class="search-hit">`，顶部显示“当前页高亮搜索词 …：N 处”及“清除高亮”按钮；无命中时提示“未找到搜索词 …”并展示完整正文。跳过代码块、脚注编号、标题 `#` 链接与表格筛选框。
- **主题**：浅色/深色切换，写入 `localStorage` 的 `ogp-theme`；首次访问跟随系统 `prefers-color-scheme`。`<head>` 内联脚本在首帧前应用主题，避免闪烁。`file://` 下若浏览器禁用 `localStorage`，会静默退回浅色且不报错。
- **响应式布局**：≥1180px 三栏（左导航 / 正文 / 右目录）；900–1179px 两栏（右目录折叠到正文上方）；<900px 单栏，左侧导航变成抽屉（顶部菜单按钮、遮罩、`Esc` 关闭）；<760px 顶栏两行，搜索框占满第二行，输入字号 16px 防止手机聚焦时缩放。新站名较长，品牌字号在桌面、≤760px 与 ≤380px 三档依次缩小，保证 320px 宽度下顶栏不溢出。
- **目录**：右侧目录随滚动高亮当前小节（scroll spy）；窄屏目录为正文上方 `<details>`，点击目录项自动收起。末页/首页的“上一篇/下一篇”按导航顺序给出（首页无上一篇，末页无下一篇）。
- **返回顶部**：滚动超过约 700px 后浮现。
- **页脚**：CC BY 4.0 许可与署名、信源仓库与许可、非官方声明、快照日期；正文末尾固定显示“资料截至 2026-12-16 快照；动态信息（如活动进展、协作平台、仓库与组织状态）均以该日期为准。”。
- **完全离线**：无 `fetch`、无 `XMLHttpRequest`、无外链脚本/样式/字体/图片；HTML 引用 `assets/style.css`、`assets/app.js`、`assets/search-index.js`、`assets/favicon.svg`，均为相对路径。

---

## 6. 配置 `site.config.json`

| 字段 | 作用 |
| --- | --- |
| `siteTitle` | 顶部站名“哥德巴赫猜想 AI 众包协作 Wiki”，同时用于 `<title>` 后缀、`meta generator`、搜索索引与 `check` 的品牌断言。 |
| `lang` | `<html lang>`，当前 `zh-CN`。 |
| `snapshotDate` | 快照日期（当前 `2026-12-16`），用于校验与元信息。 |
| `snapshotLabel` | 站内“资料截至 2026-12-16 快照”文案。 |
| `pageNote` | 每页正文末尾的说明文字（含快照口径）：动态信息（如活动进展、协作平台、仓库与组织状态）以该日期为准。 |
| `pagesDir` | 正式内容目录，相对 `site/`：`../content/pages`。 |
| `placeholderDir` | 占位页目录：`placeholder-pages`。 |
| `contentAssetsDir` | 可选的内容图片/附件目录：`../content/assets`；存在时复制到 `dist/assets/content/`，页面里用 `assets/content/xxx.png` 引用。 |
| `staticDir` | 可选的额外静态文件目录（如 `static/`）；存在时原样覆盖复制到 `dist/` 根。 |
| `outDir` | 输出目录，默认 `dist`。 |
| `expectedPages` | 必有的 8 个 slug，当前为 `index, history, platform, results, repositories, publishing, naming, sources`；缺页 `check` 失败，多页告警。 |
| `license.name / url` | 内容许可名称与链接（页脚展示）。 |
| `license.attribution` | **页脚署名（wiki 自身）**。当前为 `yukitakasama（DSH 智能体协助编写）`（2026-12-17 公开发布时确定）；信源仓库署名独立保存在 `source.name`（`yukitakasama`）。改动后只改此字段并重新构建即可；`_attributionNote` 仅为说明，不渲染。 |
| `source.name / work / url / license` | 信源仓库信息：署名 `yukitakasama`、条目名、仓库链接、CC BY 4.0。 |
| `footerDisclaimer` | 页脚免责声明：“本站为独立编写的百科资料，非 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点。” |

修改快照日期时，请同时更新 `snapshotDate`、`snapshotLabel` 与 `pageNote` 中的日期，并重新 `npm run build`。

---

## 7. 部署

1. **直接打开（file://）**：双击 `site/dist/index.html`。所有页面、样式、脚本、搜索索引与 favicon 都使用相对路径；页面互链是 `x.html` 形式；搜索索引是内联 `<script>` 而非 `fetch`；因此本地文件协议可用。若浏览器对 `file://` 禁用 `localStorage`，仅主题记忆失效，其余功能正常。
2. **本地预览**：`cd site && npm run serve`，然后访问 `http://localhost:8080/`；等价命令 `python3 -m http.server 8080 --directory site/dist`。
3. **静态托管**：把 `dist/` 整个目录上传到 GitHub Pages、Cloudflare Pages、Netlify、对象存储或任意 Web 服务器。站内无服务端路由（全部是真实 `.html` 文件），所以不需要重写规则；放在子路径（如 `https://example.org/wiki/`）下也能正常工作，因为资源全部相对引用。
4. **更新**：内容变更后执行 `npm run test:content`（或至少 `npm run build && npm run check`），再用新的 `dist/` 覆盖部署目录。

---

## 8. 自检与测试

### 8.1 `npm run check`（`scripts/check.mjs`，jsdom 解析 `dist/`）

- 8 个页面齐全（与 `expectedPages` 对照，缺页报错会带上要求的页数）；多余页告警；产物目录内无 `.md` / `node_modules`。
- 页面骨架：doctype、`lang`、`<title>`、meta description、`meta generator`（须等于 `<siteTitle> static builder`）、内联主题脚本、标题、kicker（首页“百科条目 · 首页”，其余“百科条目 · 第 N 篇 / 共 8 篇”）、品牌文案（须含 `siteTitle`）、搜索控件、主题按钮、导航顺序与当前页高亮唯一、面包屑、自动目录成对/不重复、页脚（许可、署名、信源仓库、非官方声明、快照文案）、上一篇/下一篇顺序、正文长度。
- 链接与锚点：遍历全部 `a[href]`。外链必须 `target="_blank"` 且 `rel` 同时含 `noopener` 与 `noreferrer`；可见文字形如 URL 的外链，其 `href` 解码后须与文字一致（防止自动链接吞入标点或正文）；内部链接目标文件必须存在，不得残留 `.md` 或绝对路径；页内 `#hash` 与跨页 `x.html#hash` 的目标 id 必须存在（含 `#references`、标题锚点）。
- 资源：HTML 引用的本地 `href/src` 必须存在，且不得出现外链样式/脚本/字体/图片。
- 脚注：每条引用指向存在的脚注、每个脚注项有 id 与 `↩︎` 回链，页面有 `#references` 与“参考资料”目录项。
- 搜索索引：覆盖全部页面、字段齐全、`headings` 与该页目录一致（除 `#top` 与 `#references`）、`siteTitle` 与 `snapshotLabel` 与配置一致。
- 残留语法告警：正文（去代码后）残留 `:::` 或 `{{` 会提示。

### 8.2 `npm run smoke`（`scripts/smoke.mjs`，jsdom 中执行 `app.js`）

数据驱动，对正式内容与占位页都适用。覆盖：

- 搜索：空查询列出全部条目、关键词命中仓库页且带 `?q=`、多关键词“且”、无结果、片段高亮、`↑↓` 选择、`Esc`、`/` 与 `Ctrl+K` 聚焦。
- 主题：切换、`localStorage` 持久化、按钮 `aria-label`；移动抽屉：打开、遮罩关闭、`Esc` 关闭；全程无脚本异常。
- 仓库页：24 行主表、筛选框位于表格前、按首行关键词过滤、计数一致、无匹配提示、清空恢复。
- `?q=` 落地页：`<mark class="search-hit">`、提示条与命中数、清除高亮后正文文字不丢；无命中提示。
- 语法：`platform.html` 的 infobox（`aside.infobox` 与表格）、`platform.html`/`naming.html` 的 callout、`sources.html` 的信源页目录；三页脚本无异常。
- `file://` 模式：脚本无异常、搜索可用、主题切换不报错。

### 8.3 当前基线

- 页面固定为 8 页：`index`、`history`、`platform`、`results`、`repositories`、`publishing`、`naming`、`sources`；搜索索引覆盖 8 页。
- 占位页回归（`npm run test`，2026-12-17 实测）：构建 8 页无警告；`check` 通过（链接、锚点、本地资源、脚注与搜索索引均正常）；`smoke` 54/54 通过。
- 正式内容基线：以最近一次 `npm run test:content` 的输出为准（链接数、锚点数、脚注引用数与搜索索引大小随内容修订变化，本文不固化具体数字）；`smoke` 固定为 54 项全部通过。正文脚注条目共 90 条（由 `research/footnotes.json` 维护）。
- 浏览器像素级视觉回归未做成截图对比自动化；`jsdom` 只验证 DOM 结构与交互逻辑，不验证真实渲染像素。建议在手机与桌面浏览器各人工检查一次首页、仓库页与信源页。

---

## 9. 已知限制与待办

- **署名**：`license.attribution` 现为 `yukitakasama（DSH 智能体协助编写）`（wiki 自身署名，2026-12-17 公开发布时确定）；信源仓库署名仍为 `yukitakasama`（`source.name`），不随此字段变化。如项目方要求调整，只需改 `license.attribution` 后重建。
- **无 LaTeX 渲染**：见 `4.8`；如确需公式，可再加 KaTeX（会引入额外资源，仍需离线）。
- **搜索索引全量内联**：当前 8 页正文规模尚可接受；页面或正文大幅增加时首屏会变大，可改为按页拆分或压缩索引。
- **搜索高亮粒度**：按文本节点匹配，词被行内标签（如 `<a>`、`<code>`）拆开时不会命中；代码块与脚注编号不参与高亮（有意跳过）。
- **锚点自动生成**：不支持手工指定标题 id；标题文字改动会改变锚点，站内旧链接会被 `check` 发现。
- **表格筛选阈值**：仅 `tbody tr ≥ 6` 的表格启用；不提供列级筛选或多条件组合。
- **目录范围**：仅 `##` / `###`；`####` 及以下进入正文但不进目录与搜索 `headings`。
- **无服务端**：不提供评论、访问统计、动态更新；快照之外的变化需手工更新内容后重建。
- **Wikimedia 草稿不在本站构建内**：`../wikimedia/` 是拟提交中文维基百科的独立草稿，不参与站点构建与 `expectedPages` 校验。

---

## 10. 许可与署名

- **wiki 内容**：CC BY 4.0（`license.url`：<https://creativecommons.org/licenses/by/4.0/>），页脚署名由 `license.attribution` 控制（当前 `yukitakasama（DSH 智能体协助编写）`，2026-12-17 公开发布时确定）；引用信源仓库时仍须保留其署名 `yukitakasama`。`../wikimedia/` 草稿与 `../review/` 审阅稿同此许可与署名。
- **信源仓库**：引用“Goldbach Conjecture AI Crowdsourcing / Our Proof — Source Registry”须保留 “Source Registry by yukitakasama, CC BY 4.0” 并链接 <https://github.com/yukitakasama/goldbach-sources>；本站页脚 `source` 字段已包含署名、作品名、仓库链接与许可。
- **构建依赖**：`markdown-it`、`markdown-it-footnote`、`markdown-it-container`、`markdown-it-task-lists`、`js-yaml`、`jsdom`（仅测试用）；具体许可证见各包，`package-lock.json` 锁定版本。
