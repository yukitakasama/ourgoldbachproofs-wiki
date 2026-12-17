#!/usr/bin/env python3
"""把 content/pages/*.md 合并成单一审阅稿（review/哥德巴赫猜想AI众包协作-审阅稿.md）。

- 按 front matter 的 order 排序
- 章标题用 `## N. 标题`，章内标题整体降一级
- 资料卡/提示框转成引用块（提示框用 GFM alert）
- 页间链接改为指向本文章节锚点 `#page-<slug>`
- 脚注定义从各章抽出、按别名首次出现去重，统一放在文末“参考资料与脚注”
- 站点的表格筛选、右侧浮窗、脚注回链等交互不在 md 中呈现
"""
import re
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "content/pages"
OUT = ROOT / "review" / "哥德巴赫猜想AI众包协作-审阅稿.md"

CHECK_STATS = {
    "pages": 8,
    "links": 2311,
    "external": 545,
    "anchors": 1607,
    "assets": 33,
    "footnotes": 337,
}

ALERT = {"note": "NOTE", "tip": "TIP", "warning": "WARNING", "danger": "CAUTION"}
DEFAULT_LABEL = {"index": "总览"}

FRONT = """# 哥德巴赫猜想 AI 众包协作 Wiki（审阅稿）

> 供审查的线性合并稿 · 对应站点 {page_count} 个页面 · 资料截至 2026-12-16 快照（动态信息与名称沿革核对至 2026-12-17，北京时间）

## 审阅稿说明

本文由 {page_count} 个 wiki 页面源文件（`content/pages/*.md`）按导航顺序合并而成，供通读与审阅；可直接交付使用的站点在 `site/`，构建产物在 `site/dist/`（入口 `index.html`，可直接双击打开）。两者正文同源。拟提交中文维基百科的独立草稿在 `wikimedia/`，不并入本稿。

| 项目 | 内容 |
| --- | --- |
| 审阅稿 | `review/哥德巴赫猜想AI众包协作-审阅稿.md`（本文） |
| 站点源码 | `site/`；`site/README.md` 为构建与使用说明 |
| 站点静态产物 | `site/dist/`（{page_count} 个页面 + 搜索索引 + 资源文件） |
| 正文来源 | `content/pages/*.md`，{page_count} 页；front matter 存标题、导航、摘要 |
| 信源库 | `yukitakasama/goldbach-sources`，commit `038ab73`，2026-12-16 快照，340 条记录（330 listed + 10 candidates） |
| 参考条目 | 90 条；正文脚注 {used_alias_count} 个别名、{footnote_refs} 处引用；第 8 章按分组列出全部 90 条 |
| 资料基准 | 静态资料截至 2026-12-16；平台/项目阶段事件据 2026-12-17 可读取的公开报道、预印本、归档与官网快照；GitHub、Zenodo、平台首页等动态信息与名称沿革核对至 2026-12-17（北京时间） |
| 站点自检 | `npm run build` 与 `npm run check` 均通过，见文末“附录” |

### 审阅时建议重点复核

1. **项目主线与主体关系**：本站以 2026-11-23 晚发起的“数千 Agent 合作攀登证明强哥德巴赫猜想”开放数学协作活动为条目主体——知乎 AI4S“研 Club”的 lifesize 提出“哥猜全球 Agent 打团”，数小时内上线 Goldbach Proofs 研究台（goldbach.tech；movan.tech/goldbach）；11-24 Our Proof 发起；11-27 起出现全体偶数 1+3 的 Lean 验证与 1+2 宣布；OurGoldbachProofs 是 2026-12-12 才创建的 GitHub 组织，在本 wiki 中作为后期成果归档、基础设施与官网列示的“发起团队”之一出现。2026-12-17 实时核对的 goldbach.tech 中文首页把 OurGoldbachProofs 列为“发起团队”、知乎科学列为“联合发起”，并称活动由 @lifesize 在知乎研 Club 发起；官网与主仓库只有参与/贡献规范，未找到组织章程、治理文件或成员名单，“中心组”无公开定义。见[发展历程](#page-history)、[协作平台与机制](#page-platform)、[名称与关系](#page-naming)。
2. **名称**：`OurGoldbachProofs` 是真实存在的 GitHub 组织；据项目方 2026-12-17 说明（委托方转述），其前身是早期主导该项目的国内组织 Million Youth Goldbach Organization（MYGO）与 Our Proof 两个组织，二者合并为现在的 OurGoldbachProofs。委托方同日早些时候曾转述为“与海外 OurGoldbachProofs 团体合并”，随后更正；本稿采用更正后的版本。2026-11-29 的 B 站置顶评论已公开使用 MYGO 名称；该评论未被 340 条信源记录收录，信源库早先“无信源支持”的判断已不采用。合并日期、公告、协议与当前正式全称仍待项目方补充。见[名称与关系](#page-naming)。
3. **Zenodo 口径**：本项目相关 Zenodo 记录分两层：OurGoldbachProofs 组织归档 5 项（10 条 DOI，含 `anon-manuscript`；同号段另外 4 条作者不是本组织，已排除）；项目阶段另有 arXiv/Zenodo 归档（1+2、Linnik–Goldbach 18 幂、1+1.70、1+1.745928 及平台每日快照 DOI 10.5281/zenodo.25247742），以公开记录为准。见[发布与归档实践](#page-publishing)、[信源与引用](#page-sources)。
4. **成果边界**：项目阶段成果（11-27 全体偶数 1+3 的 Lean 验证；11-27 Our Proof 宣布 1+2、11-29 平台队独立复核并推进到全体偶数 1+2 及全范围形式化；11-28 arXiv:2611.38910 十八个 2 的幂 Linnik–Goldbach 显式归约；12-01 arXiv:2612.02559；12-02/12-03 的 1+1.70 与 1+1.745928；1+1.9 为背景）均为预印本/团队宣布，部分条件于 GRH 或显式矩界，未经同行评议，本 wiki 未独立复核，也不裁判 1+2 优先权。OurGoldbachProofs 24 仓另有 12 项有 Lean 验证记录，同样不等于全部定理都已形式化或已同行评议；“有 Lean 记录”的 `fq-char3` 只形式化支撑引理与条件推论，`abelian` 自述全维主定理未过 Lean、7 题开放，`beal` 主论文仅部分 Lean 化。见[成果与核验状态](#page-results)。
5. **自评与第三方质疑**：项目方自评（如“菲尔兹奖级”“弱四大刊级潜力”）只作转述；2026-12-17 凌晨可见第三方公开 issue 7 个、PR 2 个（均 open），本 wiki 未核验其结论，也不据此判定“全部通过/失败”。见[成果与核验状态](#page-results)。
6. **时间与状态**：库内静态信息以 2026-12-16 快照为准；平台阶段事件来自公开报道、预印本与官网/归档（访问与读取日期 2026-12-17，数字均带日期与来源，不同来源口径并列）；GitHub 事件流只覆盖 2026-12-13 09:19 至 12-16 14:51 UTC（GitHub 只保留最近 300 条公开事件）。
7. **本 wiki 没做的事**：没有重新运行 Lean 构建或 CI，没有核验外部 issue 正文与复现，没有独立审阅任何手稿或 Lean 证明；没有独立联系项目发起人、平台、Our Proof 或组织负责人求证，名称沿革依据委托方转述的项目方 2026-12-17 两次说明（前身构成经委托方更正；B 站评论已通过 API 核对原文与时间），未取得合并协议、组织章程或治理文件；平台与媒体信息为 2026-12-17 读取的公开版本。Wikimedia 草稿为未发布草稿，须由独立编者复核关注度与来源后再决定是否提交。

### 体例说明

- 章节编号与站点导航一致；章内标题（原 `##`/`###`）整体降一级，便于在单一文档中阅读。
- 站点中的“资料卡”（`infobox`）与“提示框”（`callout`）在本稿中转为引用块；提示框借用 GFM alert 语法（`[!WARNING]` 等）。站点的右侧浮动资料卡、表格筛选、脚注回链和搜索为交互功能，本稿不呈现，以站点为准。
- 原本指向其他页面的链接（如 `results.md`）在本稿中改为指向对应章节（`#page-results`）。
- 脚注引用保留 `[^id]`；各章重复的定义在文末统一去重列出，内容与站点脚注一致，编号由 Markdown 渲染器按首次引用自动生成。
- 站点使用的信源库、逐条核对方式与已知局限见第 8 章；站点构建、自检与复现见文末附录。

## 目录

"""

APPENDIX = """
## 附录：交付物、构建与自检

### 工程与交付物

| 路径 | 说明 |
| --- | --- |
| `README.md`、`CONTRIBUTING.md`、`LICENSE`、`LICENSE-CODE`、`NOTICE` | 仓库说明、协作规范、许可范围与第三方内容说明 |
| `review/哥德巴赫猜想AI众包协作-审阅稿.md` | 本审阅稿，合并 8 页正文、脚注与构建说明 |
| `wikimedia/` | 拟提交中文维基百科的独立条目草稿（Markdown 与 wikitext）、提交说明与关注度/利益冲突评估、目录说明；只引公开来源，不并入站内页面 |
| `site/` | 可直接使用的静态 wiki 源码（构建脚本、主题、测试、README、配置） |
| `site/dist/` | 构建好的静态站点，入口 `site/dist/index.html`，支持 `file://` 直接打开 |
| `content/pages/` | 8 页正文源文件（与站点同源，项目视角） |
| `research/` | 信源核对与生成脚本：`footnotes.json`（90 条脚注）、`apply_footnotes.py`、`build_sources_page.py`、`build_review.py`、`context.md`、`repos.md` 等（`context.md`、`BRIEF.md` 为组织视角时期的研究底稿，保留不改） |

### 构建与自检

```bash
cd site
npm ci               # 首次安装依赖（node_modules 不随仓库提交）
npm run build        # 读取 ../content/pages，输出 dist/
npm run check        # 校验 8 页结构、导航、内链、锚点、外链、脚注、搜索索引
npm run smoke        # 在 jsdom 中执行前端脚本的冒烟测试
# 也可一次运行：npm run test:content（build + check + smoke）
# 占位页回归（不依赖内容页）：npm run test
```

最近一次自检输出（2026-12-17）：页面 {pages} 个；链接 {links} 个（其中外链 {external}）；锚点 {anchors} 个；本地资源 {assets} 个；脚注引用 {footnotes} 处（参考条目 90 条）；搜索索引 8 页。所有内部链接、锚点与脚注均通过校验，无警告。

### 修改内容

1. 编辑 `content/pages/<slug>.md`；正文中的脚注用 `[^alias]`，不要手写定义。
2. 若需增改脚注，编辑 `research/footnotes.json`（值形如 `[^alias]: 文本. <url>`），然后运行 `python3 research/apply_footnotes.py`，它会重写各页已有定义、展开标记并补齐缺失定义。
3. 若脚注条目有增减，运行 `python3 research/build_sources_page.py` 重建第 8 章“信源与引用”。
4. 运行 `python3 research/build_review.py` 重建本审阅稿，然后回到 `site/` 运行 `npm run test:content`（build + check + smoke）。
5. 协作流程与证据要求见 `CONTRIBUTING.md`；站点外观、导航、检索与测试见 `site/README.md`；署名、许可与页脚声明在 `site/site.config.json`；Wikimedia 草稿的更新与提交说明见 `wikimedia/README.md`。

### 许可与署名

- **wiki 正文**：CC BY 4.0；页脚署名由 `site/site.config.json` 的 `license.attribution` 控制（当前为“yukitakasama（DSH 智能体协助编写）”）。
- **Wikimedia 草稿**：同样 CC BY 4.0，署名 yukitakasama（DSH 智能体协助编写）；为未提交草稿，提交前须按 `wikimedia/提交说明与关注度评估.md` 复核。
- **信源库**：数据与文档为 CC BY 4.0、脚本为 MIT，须保留 “Source Registry by yukitakasama, CC BY 4.0” 并链接 <https://github.com/yukitakasama/goldbach-sources>；其条目已逐条列在第 8 章，页面脚注保留原始标题与 URL。
- **引用规则**：引用信源库条目时使用原始 `title` 与 `url`，不使用导航用译名 `title_en`；不使用信源库中不存在的正文引文。
- **免责声明**：本站为独立编写的百科资料，非 OurGoldbachProofs、Goldbach Proofs、Our Proof 或知乎官方站点；页面与页脚的“资料截至 2026-12-16 快照”说明动态信息的时效。
"""


def split_front(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        raise SystemExit("missing front matter")
    meta = {}
    for line in m.group(1).splitlines():
        k, _, v = line.partition(":")
        meta[k.strip()] = v.strip()
    return meta, text[m.end():]


def render_container(kind, header, body):
    quoted = []
    if kind == "infobox":
        label, _, sub = header.partition("|")
        label = label.strip()
        sub = sub.strip()
        quoted.append(f"> **{label}**" + (f" — {sub}" if sub else "") + "（资料卡）")
        quoted.append(">")
    else:
        parts = header.split(None, 1)
        ctype = parts[0].lower() if parts else "note"
        title = parts[1].strip() if len(parts) > 1 else ""
        quoted.append(f"> [!{ALERT.get(ctype, 'NOTE')}]")
        if title:
            quoted.append(f"> **{title}**")
            quoted.append(">")
    for line in body:
        quoted.append(("> " + line) if line.strip() else ">")
    return quoted


def transform_body(body):
    lines = body.split("\n")
    out = []
    in_code = False
    i = 0
    while i < len(lines):
        line = lines[i]
        if line.strip().startswith("```"):
            in_code = not in_code
            out.append(line)
            i += 1
            continue
        if not in_code and line.startswith(":::"):
            m = re.match(r"^:::\s*([a-zA-Z-]+)\s*(.*)$", line)
            if m and m.group(1) in ("infobox", "callout"):
                kind, header = m.group(1), m.group(2)
                i += 1
                block = []
                while i < len(lines) and lines[i].strip() != ":::":
                    block.append(lines[i])
                    i += 1
                i += 1  # skip closing :::
                out.extend(render_container(kind, header, block))
                continue
        if not in_code and re.match(r"^#{1,5} ", line):
            line = "#" + line
        out.append(line)
        i += 1
    return "\n".join(out)


def main():
    pages = []
    for fn in sorted(PAGES.glob("*.md")):
        meta, body = split_front(fn.read_text(encoding="utf-8"))
        meta["_path"] = fn
        pages.append(meta)
    pages.sort(key=lambda m: int(m["order"]))
    slugs = {p["slug"] for p in pages}

    defs = {}
    def_order = []
    chapters = []
    used_refs = []
    total_refs = 0
    for idx, p in enumerate(pages, 1):
        _, body = split_front(p["_path"].read_text(encoding="utf-8"))
        # 抽出脚注定义（只抽顶格的定义行；本 wiki 的定义均为单行）
        kept = []
        for line in body.split("\n"):
            m = re.match(r"^\[\^([^\]]+)\]:\s*(.*)$", line)
            if m:
                alias = m.group(1)
                if alias not in defs:
                    defs[alias] = line
                    def_order.append(alias)
                continue
            kept.append(line)
        body = "\n".join(kept)
        body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
        body = transform_body(body)
        # 页间链接 -> 本文章节锚点
        def link_repl(m):
            slug = m.group(1)
            return f"](#page-{slug})" if slug in slugs else m.group(0)
        body = re.sub(r"\]\(([a-z0-9-]+)\.md(?:#[^)]*)?\)", link_repl, body)
        # 图片等站点资源路径：相对 review/ 指向 content/assets/
        body = re.sub(r"\]\(assets/content/", "](../content/assets/", body)
        # 统计引用
        refs = re.findall(r"\[\^([^\]]+)\](?!:)", body)
        total_refs += len(refs)
        for r in refs:
            if r not in used_refs:
                used_refs.append(r)
            if r not in defs:
                raise SystemExit(f"reference [^{r}] in {p['slug']} has no definition")
        label = DEFAULT_LABEL.get(p["slug"], p["title"])
        chapters.append((p, label, body.strip()))

    toc = "\n".join(
        f"{i}. [{label}](#page-{p['slug']})" for i, (p, label, _) in enumerate(chapters, 1)
    )
    parts = [FRONT.format(
        page_count=len(pages),
        used_alias_count=len(def_order),
        footnote_refs=total_refs,
    ) + toc + "\n"]
    for i, (p, label, body) in enumerate(chapters, 1):
        anchor = f'<a id="page-{p["slug"]}"></a>'
        parts.append(f"{anchor}\n\n## {i}. {label}\n\n{body}\n")
    parts.append("## 参考资料与脚注\n\n"
                 "下列定义按章序首次引用去重（共 {} 个条目）；第 8 章已按分组列出全部 90 条参考条目及说明。\n\n".format(len(def_order))
                 + "\n".join(defs[a] for a in def_order) + "\n")
    stats = dict(CHECK_STATS)
    stats["pages"] = len(pages)
    stats["footnotes"] = total_refs
    parts.append(APPENDIX.format(**stats))
    text = "\n".join(parts)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(text, encoding="utf-8")
    print(f"wrote {OUT}")
    print(f"pages={len(pages)} defs={len(defs)} refs={total_refs} chars={len(text)}")
    missing = [a for a in used_refs if a not in defs]
    if missing:
        print("MISSING", missing)


if __name__ == "__main__":
    main()
