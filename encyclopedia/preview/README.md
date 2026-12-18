# ourgoldbachproofs百科 · 预览截图与 QA

本目录是 **ourgoldbachproofs百科**（`encyclopedia/`）的静态预览截图、可复现脚本与 QA 记录。截图拍摄自 2026-12-18 11:56 的最终构建产物 `encyclopedia/dist/`（8 页），对应 12-17 去防御化改版与 12-18 与 L_TruthSon 草稿同步后的第一视角版本：页面以 **OurGoldbachProofs 自建百科** 的身份讲述这场从 2026-11-23 晚「研 Club」一句「开团」开始的开放协作，容器统一使用 `:::story`（侧记），不再出现旧版提示卡/标签。截图来自真实 Chromium 浏览器，不是示意图。

## 一、截图清单

拍摄与重跑时间：2026-12-18 07:20–07:22、11:56–11:57（Asia/Shanghai）；重跑两次，7 张 PNG 的 SHA-256 与首次逐字节一致。构建快照：`encyclopedia/dist/`，12-18 11:56。

| 文件 | 尺寸（px） | 对应页面与场景 | 体积（字节） | SHA-256 |
| --- | --- | --- | ---: | --- |
| `home-desktop.png` | 1440×1000 | `index.html` 桌面首屏，`scrollY=0`：顶栏（导航 首页/历程/成果/群像/平台/时间线/档案/关于 + 搜索 + 主题切换）、深色 hero（eyebrow「OurGoldbachProofs 自建百科 · 项目历程、成果与群像」、主标题「ourgoldbachproofs百科 / 一场奔向「1+1」的开放协作」、导语、两个按钮、快照说明）与统计卡网格；统计卡共 9 张，首屏完整显示前两行并露出第三行顶部 | 686,858 | `823dae580487f13ff62c85ff6fe2d0b628245c0b5c28d66ed6e83789e03e149b` |
| `home-desktop-dark.png` | 1440×1000 | `index.html` 同视口深色主题：点击 `#theme-toggle` 后 `html[data-theme=dark]`、`localStorage.enc-theme=dark`、`aria-pressed=true`；按钮文案变为「浅色」 | 676,768 | `3cb8f59a41259e3431924e49dd210e63772c99d78ec75eb0fa6fb6f451c18e9a` |
| `history-desktop.png` | 1440×1000 | `history.html`「项目历程」正文前部，`scrollY=0`：页头（kicker「从一句「开团」到双路线会师」、标题、描述，65–295）、右侧目录 TOC（329–786，8 个条目）、导语（329–466）、首个 h2「一、序幕：11 月 20 日的圈外震动」（520–570）、首个侧记 `callout-story`「11-20 的圈外震动与叙事框架」（739–1077，视口内显示至 1000）与正文；本页共 7 个侧记，无 `.callout-warn` / `.callout-note` / `span.tag` | 494,156 | `f97cde011cf0b40bf58b0aa66e1619fabf61d1530037cf6a0e8d0defd5606dc5` |
| `home-mobile.png` | 390×844 | `index.html` 移动端首屏（`isMobile/hasTouch`）：移动顶栏（品牌、搜索、主题、`#menu-toggle`）+ hero + 首行两张统计卡（70+、3000+）入镜；桌面 `.site-nav` 隐藏，文档总高 9287px | 300,512 | `6f1463bcb4da16c2b0991a77700d3fd627e561fd9635e17675a3561db89f6045` |
| `home-mobile-full.png` | 390×9287 | `index.html` 移动端整页（`fullPage: true`，文档总高 9287px）：hero、9 张统计卡、8 张栏目卡、「最新进展速览」「三大主体：平台、Our Proof 与 OurGoldbachProofs」「我们是谁」「我们如何记录」「关于这个站点」「阅读路径」「许可与署名」「相关公开来源」与页脚 | 1,611,463 | `1293301800d52b3e2b0bb7022e268e9124de23a35e4e92bb377dbfcab7d5fbc9` |
| `mobile-menu.png` | 390×844 | 移动端点击 `#menu-toggle` 打开导航抽屉：`#mobile-drawer` 显示 8 个链接（首页、历程、成果、群像、平台、时间线、档案、关于），`aria-expanded=true`；抽屉覆盖层下方可见 hero | 218,536 | `8f798b0a603d12fd649bec251c3dd9effe739367d69dba8476e4286b404749ba` |
| `mobile-search.png` | 390×844 | 移动端 `results.html` 打开搜索浮层并输入 `Lean`：8 条结果、10 个 `<mark>` 高亮，首条指向 `results.html`（成果 · 成果与验证）；浮层 `scrollWidth − clientWidth = 0`，无横向溢出 | 116,581 | `deb67e38be898f3545e78c09cad8d676905ef96076485afe6a56d75fd3df4861` |

说明：`mobile-search.png` 为补充截图；核心 6 张为 `home-desktop.png`、`home-desktop-dark.png`、`history-desktop.png`、`home-mobile.png`、`home-mobile-full.png`、`mobile-menu.png`。

## 二、环境与复现命令

- 捕获环境：Node.js v24.22.1；Playwright 1.55.0；Chromium headless shell 1187（`chromium_headless_shell-1187`，启动参数 `--no-sandbox --disable-dev-shm-usage --force-color-profile=srgb`）；`deviceScaleFactor: 1`；桌面视口 1440×1000，移动视口 390×844（`isMobile: true, hasTouch: true`）。Playwright 与浏览器安装在仓库外：
  - 工具目录：`/tmp/enc-preview-tools`（含 `node_modules/playwright`、`package.json`）
  - 浏览器缓存：`~/.cache/ms-playwright`（`chromium_headless_shell-1187`）
- 复现脚本：`encyclopedia/preview/capture.cjs`（本目录内，CommonJS；只读访问站点页面、只写预览 PNG 与 QA JSON，不参与站点构建/校验，站点零新增依赖）。

```bash
# 1) 在仓库根启动仅本机可访问的静态服务（只读 dist）
cd '/storage/emulated/0/我的文件/ourgoldbachproofs-wiki'
python3 -m http.server 8091 --bind 127.0.0.1 --directory encyclopedia/dist

# 2) 另开一个 shell，在仓库根执行截图与 QA（约 20–30 秒）
#    NODE_PATH 指向仓库外的 Playwright 安装；ENC_BASE 默认 http://127.0.0.1:8091
NODE_PATH=/tmp/enc-preview-tools/node_modules node encyclopedia/preview/capture.cjs
```

可选环境变量：`ENC_BASE`（默认 `http://127.0.0.1:8091`）、`ENC_PREVIEW_OUT`（默认本目录）、`ENC_QA_JSON`（默认 `/tmp/enc-preview-tools/final-qa.json`）。脚本依赖：Node.js、`playwright`、Chromium headless shell、本机 `python3 -m http.server`（也可换任意只读本地静态服务）。若 `/tmp/enc-preview-tools` 已不存在，重新安装 Playwright 1.55.0 与 `chromium_headless_shell-1187`，并把 `NODE_PATH` 指向其 `node_modules`；页面只依赖 `dist/` 内静态资源，无需外网。脚本使用 `document.fonts.ready` 与固定等待，重跑后 7 张 PNG 的 SHA-256 与上表一致（已实测两次）。

## 三、QA 结果摘要

采集时间 2026-12-18 11:56–11:57；全量 JSON 位于 `/tmp/enc-preview-tools/final-qa.json`（脚本默认输出；`issues`、`pageQA`、`samples`、`externalRequests` 等字段）。

### 1) 八页 × 双视口

| 项目 | 结果 |
| --- | --- |
| 页面加载 | 8 页（`index/history/results/people/platform/timeline/archive/sources.html`）× 2 视口 = 16 次加载，全部到达 `load` |
| 横向溢出 | 16/16 次 `documentElement.scrollWidth − clientWidth = 0`、`body.scrollWidth − clientWidth = 0` |
| 元素越界 | 16/16 次越界元素 0（不依赖 `overflow` 裁切判断） |
| 控制台/异常 | `console.error` 0、`pageerror` 0、`requestfailed` 0、HTTP ≥ 400 响应 0；脚本汇总 `issues=[]` |
| 外部资源 | 资源计时条目与本机请求监听中，外部（非 `127.0.0.1:8091`、非 `data:`）请求 0 |
| 全流程请求总数 | 96 个请求，全部指向 `http://127.0.0.1:8091/` 或内联 `data:` |
| 导航一致性 | 16/16 次 `.site-nav` 的 8 个链接文本为 `首页｜历程｜成果｜群像｜平台｜时间线｜档案｜关于`；每页 `h1` 均为 1 |
| 去防御化词表 | 以 `check.mjs` 的 22 个词对 `main` 可见文本扫描，16/16 次 0 命中 |
| 旧标记残留 | 16/16 次 `.callout-warn`、`.callout-project`、`span.tag` 均为 0；容器全部为 `.callout-story` |

每页结构计数（桌面/移动各一遍；`tables`、`stories` 为 DOM 数）：

| 页面 | 标题 | 桌面文档高 | 移动文档高 | 表格 | 侧记 | 备注 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| index | ourgoldbachproofs百科 · OurGoldbachProofs 自建百科 | 5224 | 9287 | 0 | 0 | 统计卡 9 张；含「我们是谁」「我们如何记录」「关于这个站点」 |
| history | 项目历程 · ourgoldbachproofs百科 | 9713 | 16835 | 0 | 7 | TOC 8 条；首个侧记「11-20 的圈外震动与叙事框架」 |
| results | 成果与验证 · ourgoldbachproofs百科 | 9534 | 14616 | 1 | 0 | TOC 11 条；含 1+4/1+3/1+2 两条路线与 Shoal 审计 |
| people | 参与者群像 · ourgoldbachproofs百科 | 6667 | 10712 | 0 | 5 | TOC 8 条；按角色分组 |
| platform | 平台与工具 · ourgoldbachproofs百科 | 8700 | 13683 | 2 | 5 | TOC 10 条 |
| timeline | 时间线 · ourgoldbachproofs百科 | 6382 | 7771 | 2 | 1 | TOC 6 条；逐日表覆盖 11-20 至 12-17 |
| archive | 档案 · ourgoldbachproofs百科 | 10928 | 14905 | 5 | 1 | TOC 11 条；新增项目生态其他仓库/预印本/归档表 |
| sources | 关于本站 · ourgoldbachproofs百科 | 4939 | 6401 | 1 | 0 | 标题「关于本站」、导航「关于」；36 条资料来源；含「我们是谁 / 本站是什么 / 资料来源 / 隐私与署名 / 许可与联系」 |

桌面合计表格 11、侧记 19，与 `check.mjs` 的统计一致。

### 2) 交互验证（Playwright 实测）

| 交互 | 断言与实测 |
| --- | --- |
| 主题切换（桌面） | 初始 `light` → 点 `#theme-toggle` 后 `data-theme=dark`、`localStorage.enc-theme=dark`、`aria-pressed=true` → 重载后仍为 `dark`（`localStorage` 仍为 `dark`）→ 再点恢复 `light`。通过 |
| 搜索：打开与初始态 | 点 `#search-open` 打开 `#search-overlay`；输入 `1+1.745928` 得 8 条结果、9 个 `<mark>`，首条 `results.html`；初始 0 个 `.active`（内部 activeIndex=-1，不默认高亮；**不是缺陷**） |
| 搜索：键盘 | `ArrowDown` 后恰好 1 个 `.active`；`Esc` 关闭浮层；按 `/` 可重新打开；输入 `时间线` 得 6 条结果、首条 `timeline.html`，`Enter` 跳转到 `timeline.html`；`Lean` 得 8 条结果、10 个 `<mark>`（桌面在 `timeline.html` 上验证） |
| 搜索：空结果 | 输入 `zzzzqqqqxxxx` 显示空态文案「没有找到与「zzzzqqqqxxxx」匹配的内容。」 |
| TOC 滚动高亮（history） | 滚动到正文第 4 个 `h2`（`#四-11-月-28-29-日-传播-宕机-复核与-会师`，标题「四、11 月 28–29 日：传播、宕机、复核与「会师」」，`scrollY=3493`）后，目录中 1 个 `.active`，其 `href` 与目标 `h2#id` 完全一致。通过 |
| 移动导航 | 390×844：`#menu-toggle` 可见（`display:flex`）、桌面 `.site-nav` 隐藏（`display:none`）；打开抽屉后 8 个链接（与桌面导航一致）、`aria-expanded=true`；点「成果」跳 `results.html` 后抽屉自动关闭（`hidden=true`、`aria-expanded=false`） |
| 移动目录 | `results.html` 的 `.toc-mobile` 可见（`display:block`）且含 11 个链接 |
| 移动搜索 | 在 `results.html` 输入 `Lean` 得 8 条结果、10 个 `<mark>`，首条 `results.html`；浮层 `scrollWidth − clientWidth = 0`，无横向溢出；截图见 `mobile-search.png` |
| 深色截图一致性 | `home-desktop-dark.png` 拍摄前已确认 `data-theme=dark` 且持久化；dark/light 使用同一 1440×1000 视口与 `index.html` 初始滚动位置 |

约束说明：搜索初始不默认高亮是设计行为；TOC 高亮需滚动并等待平滑滚动稳定（脚本等待 800ms）；页面 `scroll-behavior:smooth`，截图脚本用 `behavior:'instant'` 并等待 350ms 固定滚动位置。

### 3) 构建校验（`check.mjs`，2026-12-18 11:56 复跑）

```text
[check] 通过：8 页；链接 328 个（外链 296 个）；锚点 128 个；id 156 个；本地资源 4 个；表格 11 个；提示容器 19 个（其中侧记 19 个）；标签 0 个；正文字符 69506；搜索索引 8 页
[check] 隔离检查：无 wikimedia/content/research/site 路径引用；无外部脚本/样式/字体；全部外链 https + target=_blank + rel=noopener。
[check] 去防御化检查：无防御性表述/行内 tag/:::project/:::warn 残留；每页含第一视角，首页与关于页含「我们」。
```

## 四、隔离检查与工程边界

站点以 OurGoldbachProofs 第一视角写作，页面正文只陈述「OurGoldbachProofs 自建百科」的定位，不包含面向其他站点的防御性声明；隔离要求由构建期 `encyclopedia/scripts/check.mjs` 在路径与资源层强制：

- 页面 front matter / 正文 / HTML `href` / CSS 不得引用 `wikimedia/`、`site/`、`content/`、`research/` 路径；
- 不加载外部脚本、样式、字体与图片；全部外链为 https + `target=_blank` + `rel=noopener`；
- 页面文案不得出现去防御化词表中的旧表述，也不得使用 `:::project` / `:::warn` / `span.tag`。

本次额外核对：`grep` `dist/**/*.html` 的 `href/src/action`，无 `wikimedia/`、`../site/`、`../content/`、`../research/`、`research/`、`site/`、`content/` 路径；`encyclopedia/src`、`scripts` 搜索跨目录路径 0 命中；本次浏览器渲染的 96 个请求全部为 `http://127.0.0.1:8091/` 本地资源或 `data:`，外部请求 0。

本目录是 `encyclopedia/` 的工程预览与 QA 文档，不读取、不链接 `wikimedia/`、`site/`、`content/`、`research/` 路径；`wikimedia/` 中的中文维基百科条目整理与本站互不引用。预览目录不参与站点构建，也不由站点页面链接。

## 五、文件与 Git 状态

- 预览目录共 9 个文件：7 张 PNG、`README.md`、`capture.cjs`。截图任务只写入 `encyclopedia/preview/`，不改 `dist/`、`wikimedia/`、`site/`、`content/`、`research/` 或根文档。
- `git status --porcelain -- encyclopedia/preview`：7 张 PNG 与 `README.md` 有更新（`capture.cjs` 沿用 12-18 07:20 的改版同步版本），无新增未跟踪文件。
- 同一时刻工作区另有条目同步与改版任务的既有改动（`dist/`、`src/`、`scripts/`、`wikimedia/`、根文档等）；截图读取的是 11:56 重建后的 `dist/`。
- 静态服务器仅以只读方式服务 `encyclopedia/dist`；`capture.cjs` 不调用构建脚本、不写 `dist/`。7 张截图、`capture.cjs` 与本 README 随自建百科站一并提交到本仓库。

## 六、许可、署名与使用边界

1. **页面定位**：截图内容是 OurGoldbachProofs 自建百科（`ourgoldbachproofs百科`）的本地预览，页面本身以「OurGoldbachProofs 自建百科」定位，不面向其他站点。
2. **许可与署名**：按 `encyclopedia/README.md` 与仓库根 `NOTICE`，自建站页面正文与数据整理为 CC BY 4.0，署名 **yukitakasama（DSH 智能体协助编写）**，内容以 OurGoldbachProofs 第一视角编写，相关材料与内容权利归 OurGoldbachProofs / 项目方；`scripts/` 与 `src/assets/` 代码为 MIT。**截图所呈现的页面内容与站点内容同许可（CC BY 4.0）**；`capture.cjs` 按仓库代码许可 MIT 使用。引用请保留署名、许可链接与来源，并注明是否修改。
3. **引用边界**：页面中的数学结果随附条件与范围（如预印本作者、日期、GRH 等条件）；1+1 仍是开放问题。引用截图时请保留上下文与原始报道/预印本出处，不得脱离语境用于宣称「哥德巴赫猜想已被证明」，或作为关注度/可靠来源证据使用。
4. **发布与预览**：`encyclopedia/dist/` 为纯静态自建站构建产物，可离线直接打开；本目录的 7 张截图与说明随仓库提交，便于在 GitHub 上直接查看站点效果，也可按第二节复现。

---

维护：若 `encyclopedia/dist/` 重建后页面有改动，按第二节命令重启/复用静态服务并重跑 `capture.cjs`，再更新本 README 的尺寸、SHA-256、QA 数字与拍摄时间；若页面结构或 DOM 钩子变动（`#theme-toggle`、`#search-open`、`#search-input`、`#search-overlay`、`#mobile-drawer`、`#menu-toggle`、`.toc-panel`、`.toc-mobile`、`.callout-story`、`.site-nav`），同步更新 `capture.cjs` 的断言与取样。截图应保持日期可追溯，禁止用旧图冒充新构建。
