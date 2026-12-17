# ourgoldbachproofs百科 · 预览截图与 QA

本目录是 **ourgoldbachproofs百科**（项目方自建资料站，`encyclopedia/`）的静态预览截图、复现脚本与验证记录，拍摄自 2026-12-18 的最终构建产物 `encyclopedia/dist/`（构建时间 2026-12-18 00:26，8 页）。截图来自真实 Chromium 浏览器，不是示意图。

> **隔离声明**：本目录只包含 `encyclopedia/`（项目方自建百科）的截图与 QA，不涉及 `wikimedia/` 草稿、`site/` 公开 Wiki、`content/` 或 `research/`。自建站不是中文维基百科条目，也不是独立第三方核验；页面中含明确标注的「项目方口径」内容。详见下方「隔离 QA 与许可」。

## 一、截图清单

截图时间：2026-12-18 00:30（Asia/Shanghai；08:00 UTC 前）。复现重跑于 00:32 完成，7 张 PNG 的 SHA-256 与首次完全一致（`sha256sum -c` 全部 OK）。

| 文件 | 尺寸（px） | 对应页面与场景 | 体积（字节） | SHA-256 |
| --- | --- | --- | ---: | --- |
| `home-desktop.png` | 1440×1000 | `index.html` 桌面首屏：导航 + hero 标题「ourgoldbachproofs百科 / 一场奔向「1+1」的开放协作」+ 前两行统计卡（hero 高 176–315，统计卡第 1 行 710–823、第 2 行 835–948 可见；第 3 行起需下滚） | 672,270 | `1fb2f3ff48cc267504c47faeb6e8d424262341cf10a874063797d38a2bbc4136` |
| `home-desktop-dark.png` | 1440×1000 | `index.html` 同视口深色主题：点击 `#theme-toggle` 后 `html[data-theme=dark]`，`localStorage.enc-theme=dark`、`aria-pressed=true` | 662,631 | `16cbbe3f7d352ed694dcd574564b0299a271c8f6ac571056ca5161aa6f43fbc3` |
| `history-desktop.png` | 1440×1000 | `history.html`「项目历程」正文前部：滚动至 `scrollY=30`，显示页头 kicker/标题/描述、右侧目录（TOC）、`callout-note`「口径说明」、`callout-warn`「日期与口径先读」及正文首段 | 444,015 | `450ae8a9c713e1f706f104100f325474cc806ca68ac6520201a67932a0329845` |
| `home-mobile.png` | 390×844 | `index.html` 移动端首屏（`isMobile/hasTouch`）：移动顶栏 + hero + 首行统计卡 2 张进入视口 | 287,379 | `9e98ce427ad7f96fb62098528274f43c64e3ff6af1264ffaf8a4f161d37ec3d9` |
| `home-mobile-full.png` | 390×8703 | `index.html` 移动端整页（`fullPage: true`，文档总高 8703px） | 1,469,697 | `aecf849553a15377665e0331f2dee4e5c03c8843a6ec5218685e7b5762ae3b56` |
| `mobile-menu.png` | 390×844 | 移动端点击 `#menu-toggle` 打开导航抽屉：`#mobile-drawer` 显示 8 个导航链接，`aria-expanded=true` | 206,761 | `257fb18dea1104540a5e8f2d813ffebc5c823b31117db349df876f7e62987ce0` |
| `mobile-search.png` | 390×844 | 移动端 `results.html` 打开搜索浮层、输入 `Lean`：8 条结果、命中词高亮、浮层宽度不溢出 | 123,345 | `23bfa5d5bbb2731f1490de332528a2921050922967caa16a1aaa4031803f6a20` |

说明：`mobile-search.png` 为可选的补充截图；核心 6 张为 `home-desktop.png`、`home-desktop-dark.png`、`history-desktop.png`、`home-mobile.png`、`home-mobile-full.png`、`mobile-menu.png`。

`history-desktop.png` 的滚动位置是按页面元素动态计算的：`scrollY = max(0, kicker.top − header.bottom − 10) = 30`。滚动后实测：sticky 头部占 0–65；kicker 75–98；h1 108–162；TOC 299–786；`callout-note` 466–644；`callout-warn` 669–848；正文首段 299–436，全部落在 1440×1000 视口内。

## 二、环境与复现命令

- 捕获环境：Node.js v24.22.1；Playwright 1.55.0；Chromium headless shell 1187（`chromium_headless_shell-1187`，`--no-sandbox --disable-dev-shm-usage --force-color-profile=srgb`）；`deviceScaleFactor: 1`；桌面视口 1440×1000，移动视口 390×844（`isMobile: true, hasTouch: true`）。Playwright 与浏览器安装在仓库外：
  - 工具目录：`/tmp/enc-preview-tools`（含 `node_modules/playwright`、`package.json`）
  - 浏览器缓存：`~/.cache/ms-playwright`（`chromium_headless_shell-1187`）
- 复现脚本：`encyclopedia/preview/capture.cjs`（本目录内，CommonJS；只读访问站点页面、只写预览 PNG 与 /tmp QA JSON，不参与站点构建/校验，站点零新增依赖）。同份逻辑的运行副本在 `/tmp/enc-preview-tools/final.js`，历史 QA 脚本在 `/tmp/enc-preview-tools/qa.js`。

```bash
# 1) 在仓库根启动仅本机可访问的静态服务（只读 dist）
cd '/storage/emulated/0/我的文件/ourgoldbachproofs-wiki'
python3 -m http.server 8091 --bind 127.0.0.1 --directory encyclopedia/dist

# 2) 另开一个 shell，在仓库根执行截图与 QA（约 25 秒）
#    NODE_PATH 指向仓库外的 Playwright 安装；ENC_BASE 默认 http://127.0.0.1:8091
NODE_PATH=/tmp/enc-preview-tools/node_modules node encyclopedia/preview/capture.cjs
```

可选环境变量：`ENC_BASE`（默认 `http://127.0.0.1:8091`）、`ENC_PREVIEW_OUT`（默认本目录）、`ENC_QA_JSON`（默认 `/tmp/enc-preview-tools/final-qa.json`）。脚本依赖：Node.js、`playwright`、Chromium headless shell、本机 `python3 -m http.server`（也可换任意只读本地静态服务）。若 `/tmp/enc-preview-tools` 已不存在，按原环境说明重装 Playwright 1.55.0 与 `chromium_headless_shell-1187`，并把 `NODE_PATH` 指向其 `node_modules`；页面只依赖 `dist/` 内静态资源，无需网络。脚本重跑后 7 张 PNG 与上表 SHA-256 逐字节一致（确定性截图：`document.fonts.ready` + 固定等待；无动画/随机因素进入画面）。

## 三、QA 结果摘要

采集时间 2026-12-18 00:30；QA 全量 JSON 位于 `/tmp/enc-preview-tools/final-qa.json`（脚本默认输出）。

### 1) 八页 × 双视口

| 项目 | 结果 |
| --- | --- |
| 页面加载 | 8 页（`index/history/results/people/platform/timeline/archive/sources.html`）× 2 视口 = 16 次加载，全部到达 `load` |
| 横向溢出 | 16/16 次 `documentElement.scrollWidth − clientWidth = 0`、`body.scrollWidth − clientWidth = 0` |
| 元素越界 | 16/16 次越界元素 0（不依赖 `overflow` 裁切判断） |
| 控制台/异常 | `console.error` 0、`pageerror` 0、`requestfailed` 0、HTTP ≥ 400 响应 0 |
| 外部资源 | 资源计时条目与本机请求监听中，外部（非 `127.0.0.1:8091`、非 `data:`）请求 0 |
| 全流程请求总数 | 92 个请求，全部指向 `http://127.0.0.1:8091/` 或内联 `data:` |

每页结构计数（桌面/移动各一遍；`tables`、`callouts`、`stats` 为 DOM 数）：`index` 表格 0 / 提示 0 / 统计卡 9；`history` 表格 1 / 提示 9；`results` 表格 1 / 提示 3；`people` 表格 0 / 提示 7；`platform` 表格 2 / 提示 6；`timeline` 表格 2 / 提示 2；`archive` 表格 5 / 提示 2；`sources` 表格 4 / 提示 1；桌面合计表格 15、提示 30；每页 `h1` 均为 1。

### 2) 交互验证（Playwright 实测）

| 交互 | 断言与实测 |
| --- | --- |
| 主题切换（桌面） | 初始 `light` → 点 `#theme-toggle` 后 `data-theme=dark`、`localStorage.enc-theme=dark`、`aria-pressed=true` → 重载后仍为 `dark` → 再点恢复 `light`。通过 |
| 搜索：打开与初始态 | 点 `#search-open` 打开 `#search-overlay`；输入 `1+1.745928` 得 8 条结果、8 个 `<mark>`；初始无 `.active` 项（内部 activeIndex=-1，不默认高亮；**不是缺陷**） |
| 搜索：键盘 | `ArrowDown` 后恰好 1 个 `.active`；`Esc` 关闭浮层；按 `/` 可重新打开；输入 `时间线` 后 `Enter` 跳转到 `timeline.html` |
| 搜索：空结果 | 输入 `zzzzqqqqxxxx` 显示空态文案「没有找到与「zzzzqqqqxxxx」匹配的内容。」 |
| TOC 滚动高亮（history） | 滚动到正文第 4 个 `h2` 后，目录中 1 个 `.active`，为 `#四-11-月-28-29-日-传播-宕机-复核与-会师` |
| 移动导航 | 390×844：`#menu-toggle` 可见（`display:flex`）、桌面 `.site-nav` 隐藏（`display:none`）；打开抽屉后 8 个链接、`aria-expanded=true`；点「成果」跳 `results.html` 后抽屉自动关闭（`hidden=true`、`aria-expanded=false`） |
| 移动目录 | `results.html` 的 `.toc-mobile` 可见（`display:block`）且含 10 个链接 |
| 移动搜索 | 输入 `Lean` 得 8 条结果，浮层 `scrollWidth − clientWidth = 0`，无横向溢出 |
| 深色截图一致性 | `home-desktop-dark.png` 拍摄前已确认 `data-theme=dark` 且持久化；dark/light 使用同一 1440×1000 视口与 `index.html` 初始滚动位置 |

约束说明（沿用 Lead 提示）：搜索「初始不默认高亮」是设计行为；TOC 高亮需滚动并等待平滑滚动稳定（实测等待 700ms）；页面 `scroll-behavior:smooth`，截图脚本用 `behavior:'instant'` 并等待 350ms 固定滚动位置。

## 四、隔离 QA 与仓库状态

### 1) 路径级隔离（`node scripts/check.mjs`）

在仓库根运行 `node encyclopedia/scripts/check.mjs`（只读校验，不写文件），退出码 0：

```text
[check] 通过：8 页；链接 343 个（外链 214 个）；锚点 134 个；id 159 个；本地资源 4 个；表格 15 个；提示容器 30 个；标签 103 个；正文字符 59691；搜索索引 8 页
[check] 隔离检查：无 wikimedia/content/research/site 路径引用；无外部脚本/样式/字体；全部外链 https + target=_blank + rel=noopener。
```

`check.mjs` 中的硬性检查包括：front matter `links`/`sources` 等值不得含 `(^|\/)(wikimedia|content|research|site)\/`（第 128 行）；正文不得出现 `(wikimedia|content|research|site)/….(md|html|js|json|css)`（第 131 行）；`style.css` 不得引用上述目录（第 167 行）；HTML `href` 不得跨版本路径（第 284 行）；并强制每页含 `Wikimedia` 隔离文字声明（第 220 行）。

补充独立检查（本次执行）：

- `grep` 全部 `encyclopedia/dist/**/*.html` 的 `href/src/action`：无 `wikimedia/`、`../site/`、`../content/`、`../research/`、`research/`、`site/`、`content/` 路径；`dist/` 内亦无 `../site`、`../content`、`../research`、`../wikimedia` 字符串。
- `encyclopedia/src`、`scripts`、`content` 搜索上述跨目录路径：0 命中。
- 允许并确认存在的「Wikimedia」仅作文本声明，位于页面提示/页脚，例如：「本站不是维基百科条目，不代表 Wikimedia 或任何维基媒体项目的立场」「与面向 Wikimedia 的独立条目草稿严格隔离」；不存在指向 `wikimedia/` 的链接。
- 渲染时网络：92 个请求全部为 `http://127.0.0.1:8091/` 本地资源或 `data:`，外部请求 0（无 CDN、无外部字体/脚本/图片）。

### 2) 文件与 Git 状态

- 本次任务（task-8）只写入 `encyclopedia/preview/`：7 张 PNG、`README.md`、`capture.cjs`，共 9 个文件；未改 `encyclopedia/` 下其他任何文件，未改 `dist/`，未重新构建或重新生成内容，未改 `wikimedia/`、`site/`、`content/`、`research/` 或根文档。
- `git diff --stat -- wikimedia/`：空（`wikimedia/` 已跟踪且本任务零改动）。
- `git status --porcelain` 输出（本任务写入后）：` M .github/workflows/ci.yml`、` M CONTRIBUTING.md`、` M NOTICE`、` M README.md`、`?? encyclopedia/`。其中 4 个根文件的修改是此前工作的既有改动，`encyclopedia/` 整目录为未跟踪状态（含 Lead 写的源码、`dist/` 与本目录 `preview/`）；本任务新增仅 `preview/` 下 9 个文件。`encyclopedia/` 内非 preview 文件最新 mtime 为 2026-12-18 00:26（dist），preview 为 00:30–00:33。
- 静态服务器仅以只读方式服务 `encyclopedia/dist`；`capture.cjs` 不调用构建脚本、不写 `dist/`。

## 五、免责声明与许可注记

1. **截图是项目方自建百科**：页面内容来自 `encyclopedia/`（`ourgoldbachproofs百科`），是项目方自建资料站，不是维基百科，也不代表 Wikimedia。页面中的「项目方口径」内容已由站点显式标注（提示卡/标签），不等同于独立第三方核验，也不应作为维基百科关注度或可靠来源证据使用。
2. **与 Wikimedia 草稿隔离**：本目录截图/QA 不读取、不引用 `wikimedia/` 的草稿与评估材料；`wikimedia/` 草稿在本次任务中零改动。
3. **许可**：按 `encyclopedia/README.md` 与仓库根 `NOTICE`，自建站页面正文为 CC BY 4.0；`scripts/` 与 `src/assets/` 代码为 MIT。**截图所呈现的页面内容与站点内容同许可（CC BY 4.0），其中项目方口径材料权利归项目方所有**；`capture.cjs` 为 QA 复现脚本，按仓库代码许可 MIT 使用。使用时请保留署名与来源，不得将截图脱离语境用于宣称「哥德巴赫猜想已被证明」或作为维基百科来源。
4. **未提交/非官方**：`encyclopedia/` 为项目方自建站，不并入中文维基百科；本目录仅作本地预览与 QA 记录，不构成对外发布或提交。
5. **截图内容边界**：页面中的数学结果均为「预印本作者称/团队宣布/条件性（如 GRH）/项目方口径」等口径标注，不表示「哥德巴赫猜想已证明」；完整来源与口径见站点内「口径与更正」「档案」页及根文档 `NOTICE`。

---

维护：若 `encyclopedia/dist/` 重建后页面有改动，重新执行第二节命令即可刷新截图与 QA；若页面结构/DOM 钩子变动（如 `#theme-toggle`、`#search-open`、`#mobile-drawer`、`.toc-panel`、`.callout-warn`），同步更新 `capture.cjs` 并更新本 README 中的尺寸、SHA-256 与数字。截图应保持日期可追溯，禁止用旧图冒充新构建。
