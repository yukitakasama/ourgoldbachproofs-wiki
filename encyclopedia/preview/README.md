# 预览截图与浏览器验收（encyclopedia/preview）

本目录存放 ourgoldbachproofs 百科改版后的真实浏览器截图、截图脚本与验收记录。截图取自 2026-12-18 13:58:06 构建完成的 `encyclopedia/dist/`，由无头 Chromium 以 1440×1000（桌面）与 390×844（移动）两个视口拍摄；全部 PNG 均由 `capture.cjs` 一次跑出，不含后期修图。

- **拍摄时间**：2026-12-18 14:10–14:11（Asia/Shanghai）
- **构建基准**：`encyclopedia/dist/`，各页 HTML 与 `assets/{style.css,app.js}` 的修改时间均为 13:58:06
- **截图脚本**：[`capture.cjs`](capture.cjs)（CommonJS，Playwright 1.55.0 + chromium headless shell）
- **浏览器验收记录**：16 次整页加载、100 个请求全部为本地 `dist/` 资源、0 个外部请求、`issues=[]`

## 截图清单

| 文件 | 尺寸 | 字节 | 页面与场景 | SHA-256 |
| --- | --- | --- | --- | --- |
| [home-desktop.png](home-desktop.png) | 1440×1000 | 838,764 | 首页首屏（浅色）：hero 星座盘、`2026 = 23 + 2003`、素数对跑马灯、首屏 3 张统计卡 | `7382fd8112992ae0f2fb1280eb6719f3e21e9d9056da13d46616078874ca4eb3` |
| [home-desktop-dark.png](home-desktop-dark.png) | 1440×1000 | 816,673 | 首页首屏（深色）：点击 `#theme-toggle` 后，`localStorage.enc-theme=dark` | `4a770940d67fbe8e5a703b1971f13d594cd415fb571aee11527c14c6fe723629` |
| [history-desktop.png](history-desktop.png) | 1440×1000 | 572,260 | 历程页正文前部：星图页头、章节巨号 02、`.page-meta` 三项、TOC 与首则侧记 | `4848a4f0b3521f529385ccb3083020bbef37db3fd916745e1a0a4e1a1151dcf3` |
| [home-mobile.png](home-mobile.png) | 390×844 | 317,118 | 首页移动首屏：页头与抽屉按钮、hero 文案、270×270 星座盘、跑马灯 | `964ff41f9468b2b7cd2d5355cecdf5bd92fe159efa6df0b53be2fce779f91d2b` |
| [home-mobile-full.png](home-mobile-full.png) | 390×9454 | 1,923,169 | 首页移动全页：hero、9 张统计卡、8 张章节卡、正文与页脚 | `7f860c36bd52bd2da224fc7be9a0c4533233db1ddf58476d962ce51c4a187f65` |
| [mobile-menu.png](mobile-menu.png) | 390×844 | 236,418 | 首页移动导航抽屉展开：8 个栏目链接 | `975ab6427a092fff0d14eda1b4b5cd027d9b76937d605fffaf4074ffa33be3a2` |
| [mobile-search.png](mobile-search.png) | 390×844 | 151,334 | 移动搜索结果页：关键词 `Lean`，8 条结果、10 处高亮 | `1db9c7f3e057a2d5e023b8ff01beb76b5cba4db1eb8efee8e34097905c394f12` |

> 全页图为 390×9454 的长截图，缩略显示时字迹很小；原图可直接打开，或在浏览器中缩放查看。桌面合计数：8 页共 11 个表格、19 则侧记；移动首页全页高 9454 px，与 `document.documentElement.scrollHeight` 一致。

## 这一版视觉与动效

页面视觉围绕「Goldbach 星图 / 素数之弦」展开：深墨蓝天文台 hero + 纸白阅读面，青绿 / 金 / 朱红三色点缀，明暗双主题。

- **Goldbach 星图（`#goldbach-canvas`）**：hero 内的 canvas 以 2026 的 32 组素数对（23 + 2003 等）排布星座；桌面 424×424，移动 270×270。在 `prefers-reduced-motion: reduce` 下只画一帧静帧（两次 `toDataURL()` 完全一致），不启动动画。
- **年份等式（`#hero-eq`）**：固定显示 `2026 = 23 + 2003`，对应 23 与 2003 均为素数的一组拆分；不随动画或主题变化。
- **素数对跑马灯（`.prime-ribbon > .prime-track`）**：首屏 hero 下方一条横向滚动带，列出若干脆数对；减动效时 `animation-name: none`、静止显示。
- **星图页头与章节巨号**：内页 `.page-head` 右上角有装饰性 `.page-head-net` 星网与 `.chapter-no` 大号章节编号（02–08），390 px 窄屏下星网隐藏、编号缩小显示。桌面下星网随页头可见，仅作氛围装饰，不参与阅读。
- **页头三项元信息（`.page-meta`）**：每章固定 3 项——章序（如「第 02 章 · 共 08 章」）、预计阅读分钟数、资料快照与核对日期。
- **卡片幽灵编号**：首页 8 张栏目卡的 `data-no` 依次为 `01`–`08`，编号以浅色大字叠在卡片上。
- **阅读进度条（`#read-progress-bar`）**：位于页头底边，随滚动更新 `transform: scaleX()`（滚动至 3482 px 时为 `scaleX(0.3764)`，回顶后为 `scaleX(0)`）。
- **回到顶部进度环（`#back-top`）**：滚动超过 640 px 后出现，按钮外圈以环形进度显示已读比例；点击回到页首，按钮隐藏。
- **入场揭示与数字滚动**：正文块与统计数字在进入视口时依次揭示、数字自 0 滚动至目标值；减动效时全部直接呈现（无 `.reveal-pre`、统计文本即为最终值）。普通动效下统计目标为：`70+`、`3000+`、`6.5 万`、`1095`、`27 万`、`1+3`、`1+2`、`1+1.745928`、`24 仓 · 10 DOI`。
- **主题切换**：`#theme-toggle` 在浅色 / 深色间切换并写入 `localStorage.enc-theme`；`html[data-theme]` 随之变化，刷新后保持。搜索、目录、移动抽屉沿用前版交互。

## 减动效与普通动效

截图使用 `reducedMotion: 'reduce'` 的浏览器上下文，因此所有图都是**无动画的稳定静帧**，不会出现揭示到一半、数字滚动中、跑马灯错位或 canvas 抖动的情况；这也是两次重跑逐字节一致的前提。

脚本另跑一遍普通动效（`reducedMotion: 'no-preference'`）的交互验收，结果记录如下（不截图）：

- **星图帧变化**：`#goldbach-canvas` 前后两次采样 `toDataURL()` 不同（`canvasChanged=true`），动画在运行。
- **跑马灯**：`.prime-track` 的 `getComputedStyle().transform` 随时间变化（`trackMoved=true`），`animation-name: ribbon`、`animation-play-state: running`。
- **数字滚动**：0.12 s 间隔连续采样，统计数字出现 7 种中间状态（如 `46+` → `70+`、`1990+` → `3000+`、`4.3 万` → `6.5 万`）；滚动结束后 9 项全部回到上列最终值（`countersSettled=true`）。
- **入场揭示**：滚动前 43 个待揭示块中 9 个已带 `.in`（首屏可见），滚至第 3 个 `h2` 后变为 15 个；无残留未触发的首屏块。
- **回顶**：滚动后 `#back-top` 带 `visible`、`#read-progress-bar` 为 `scaleX(0.6577)`；点击后 `scrollY=0`、进度归零、按钮隐藏。

## 浏览器验收摘要

同一套截图脚本同时充当验收：先对 8 页 × 2 视口做整页加载与结构检查，再在首页 / 历程页做交互检查，最后在移动视口检查抽屉、搜索结果与全页高度。本次两次运行（`ENC_QA_JSON` 分别写入 `final-qa.json` 与 `final-qa-run2.json`）均为：

```
ISSUES=[]
REQUESTS=100 EXTERNAL=[]
PNG_HASH_IDENTICAL=YES
```

- **加载与网络**：16 次页面加载共 100 个请求，全部指向本地 `http://127.0.0.1:8091/` 下的 `dist/` 资源；外部请求 0，失败请求 0，控制台错误 0，页面异常 0。
- **版面**：每页 `overflowX=0`、无横向溢出的越界元素；`h1` 恰 1 个；页面高度与内容相符（首页桌面 5947 px、历程页桌面 10250 px、首页移动 9454 px）。桌面合计表格 11、侧记 19；`.callout-warn` / `.callout-project` / 行内标签残留均为 0。
- **页头与页脚**：内页 `.chapter-no` 依次 02–08，`.page-meta` 均为 3 项；桌面 `.page-head-net` 可见且宽度 > 0，移动端在 DOM 中保留（窄屏样式将其隐藏）；页脚 `.footer-nav` 8 个链接、`.footer-base` 存在；`#back-top` 存在。
- **减动效**：`reveal-pre=0`；统计数字即最终值；`#goldbach-canvas` 两次帧相同；`.prime-track` 的 `animation-name=none`；`#hero-eq` 为 `2026 = 23 + 2003`；卡片 `data-no` 为 `01..08`。
- **搜索**：`1+1.745928` 得 8 条 / 9 处高亮，初始 `active=0`，按 ↓ 后 `active=1`；首条为 `results.html`。`时间线` 得 6 条，首条为 `timeline.html`，回车跳转至该页。`Lean` 得 8 条 / 10 处高亮。无结果词 `zzzzqqqqxxxx` 显示「没有找到与「zzzzqqqqxxxx」匹配的内容。」。
- **目录与回顶**：滚动至第 4 个 `h2` 时，TOC 唯一高亮项为 `#四-11-月-28-29-日-传播-宕机-复核与-会师`（`scrollY=3482`），阅读进度 `scaleX(0.3764)`；点击 `#back-top` 后 `scrollY=0`、进度归零、按钮隐藏。
- **主题**：浅色 → 深色（`data-theme=dark`、`enc-theme=dark`、按钮 `aria-pressed=true`、标签「浅色」）→ 刷新后仍为深色 → 切回浅色。
- **移动端**：390 px 下 `.site-nav` 隐藏、抽屉按钮可见；抽屉展开 8 个链接，点击「成果」跳转 `results.html` 并自动收起；移动目录（`.toc-mobile`）在成果页展开 11 个链接；移动搜索结果页宽无溢出（`scrollWidth - clientWidth = 0`）。

站点构建与链接校验（`npm test`）的当前结果：8 页；链接 392 个（其中外链 296 个）；锚点 128 个；`id` 166 个；本地资源 4 个；表格 11 个；提示容器 19 个（侧记 19 个）；标签 0 个；正文字符 70,460；搜索索引 8 页。8 页 HTML 合计 299,706 字节。

## 复现

前置：Node.js ≥ 22、Python 3、Playwright 1.55.0 与 chromium headless shell（本机装在 `/tmp/enc-preview-tools/node_modules` 与 `~/.cache/ms-playwright`）。截图基准为当前 `encyclopedia/dist/`；若要严格复现上表哈希，请先确认 `dist/` 与 13:58:06 的构建一致（`npm run build` 会重写 `dist/`）。

```sh
cd encyclopedia
node scripts/check.mjs                       # 可选：先过站点检查

# 起本地静态服务器（在另一个终端或后台运行）
python3 -m http.server 8091 --bind 127.0.0.1 --directory dist

# 截 7 张图 + 跑 QA
NODE_PATH=/tmp/enc-preview-tools/node_modules \
  ENC_BASE=http://127.0.0.1:8091 \
  node preview/capture.cjs

# 再跑一次比对哈希
sha256sum preview/*.png > /tmp/hash-run1.txt
NODE_PATH=/tmp/enc-preview-tools/node_modules \
  ENC_BASE=http://127.0.0.1:8091 \
  ENC_QA_JSON=/tmp/final-qa-run2.json \
  node preview/capture.cjs
sha256sum preview/*.png > /tmp/hash-run2.txt
diff /tmp/hash-run1.txt /tmp/hash-run2.txt && echo PNG_HASH_IDENTICAL=YES
```

可选环境变量：

- `ENC_BASE`：站点根地址，默认 `http://127.0.0.1:8091`。
- `ENC_PREVIEW_OUT`：PNG 输出目录，默认脚本同级的 `preview/`（见脚本顶部常量）。
- `ENC_QA_JSON`：QA 结果 JSON 路径，默认 `/tmp/enc-preview-tools/final-qa.json`。

脚本只读地加载站点并写 PNG 与 QA JSON，不修改 `dist/` 或任何源码。依赖装在仓库之外，故 `encyclopedia/` 仍保持零 npm 依赖。

## 工程边界

本目录的验收与站点构建相互独立：截图只访问本机服务器上的 `dist/`（100 个请求均为本地资源），不引用仓库其他目录的内容；`scripts/check.mjs` 另在路径层核对页面不出现 `wikimedia/`、`site/`、`content/`、`research/` 的路径或外链，也不加载外部脚本、样式、字体。脚本中保留的 22 项词表用于确认页面上没有旧版说明性用语，本次 16 次加载均 0 命中。

## 许可与署名

- 截图中的页面内容与站点一致，采用 **CC BY 4.0**，署名 **yukitakasama（DSH 智能体协助编写）**。
- `encyclopedia/scripts/` 与 `src/assets/` 代码为 MIT；详见仓库根 [NOTICE](../../NOTICE) 与 [CONTRIBUTING](../../CONTRIBUTING.md)。
- `capture.cjs` 随本目录一并提供，供复现与复核；引用截图时请保留署名与许可说明。

## 维护提示

- 页面文案、样式或脚本改动后，先重新构建 `dist/` 并跑 `npm test`，再重跑本脚本；哈希与页高会随视觉改动变化，README 中的数字需同步更新。
- 修改视觉系统时重点看三类断言：减动效是否稳定（帧一致、无 `reveal-pre`、数字不滚动）、普通动效是否真的在动（星图/跑马灯/数字/揭示）、以及 390 px 下是否无横向溢出。
- 截图失败时优先检查：本地服务器是否在 8091 端口运行、`dist/` 是否为最新构建、`NODE_PATH` 是否指向 Playwright 安装位置。
