#!/usr/bin/env python3
"""Generate content/pages/sources.md from research/footnotes.json.

The full reference list uses the same bibliographic entries as the per-page
footnotes, grouped by role, so the two stay in sync.
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
FN = json.loads((ROOT / "research/footnotes.json").read_text(encoding="utf-8"))

GROUPS = [
    ("一、本组织与公开仓库", [
        "org", "p953", "vilenkin", "standard", "anon", "skolem-paper", "fouvry",
        "noncm", "abelian", "beal", "nero", "gaussian", "unfinished", "e811",
        "liouville", "fi", "adjacent", "moving", "tfc", "a179967", "skolem-lean",
        "kellner", "char2", "char3", "harvest",
    ]),
    ("二、Zenodo 归档", [
        "z-gauss-c", "z-gauss-v", "z-a179967-c", "z-a179967-v",
        "z-skolem-c", "z-skolem-v", "z-kellner-c", "z-kellner-v",
        "z-anon-c", "z-anon-v",
    ]),
    ("三、平台、项目与背景材料", [
        "gb-site", "gb-site-en", "gb-join", "gb-imports", "gb-home-1217", "pmesh-site",
        "ourproof-site", "ourproof-about", "ourproof-readme", "arxiv-goldbach", "gh-goldbach",
        "gh-resources", "gh-proofmesh", "gh-ourproof", "gh-main", "gh-chowla",
        "gh-ourproof-repo", "bili-005", "zhihu-9", "weibo-3", "gh-main-contrib",
    ]),
    ("四、名称沿革与项目方说明", [
        "mygo-comment", "origin-1217",
    ]),
    ("五、数据接口、仓库文档与信源库说明", [
        "goldbach-snapshot", "gh-api", "gh-issues", "zenodo-api", "readmes",
    ]),
]

HEAD = """---
title: 信源与引用
slug: sources
nav: 信源
order: 8
summary: 说明本 wiki 使用的信源库、分级与核验口径、引用格式、编写方法、已知局限，并给出全部 63 条参考条目。
---

本 wiki 的事实基础是 yukitakasama 编制的信源登记库 [goldbach-sources](https://github.com/yukitakasama/goldbach-sources)（2026-12-16 快照），以及编写时抓取的 GitHub、Zenodo（DataCite）公开元数据与各仓库 README。本页说明这些材料的口径、引用方式与局限，并在末尾列出全部参考条目。

## 信源库概览

| 项目 | 说明 |
| --- | --- |
| 仓库 | [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources)，快照日期 2026-12-16 |
| 规模 | 340 条记录：330 条 listed（已登记）与 10 条 candidates（未核实线索） |
| 内容 | **仅元数据**：标题、URL、来源、作者、日期、类型、语言、分级与核验备注；不含文章正文、摘要或分析 |
| 涵盖 | 2026 年 11–12 月的 Goldbach Proofs（goldbach.tech）与 Our Proof（our-proof.com）相关材料，含官方平台与仓库、Zenodo 归档、论文、社区与媒体内容 |
| 分级 | A、B、C、D 四级；核验方式分 api、page、search-only、unverified 四种 |
| 许可 | 数据与文档 CC BY 4.0，脚本 MIT；署名 yukitakasama |
| 关联性 | 信源库自述不与任何项目关联，是独立的资料汇编 |

与本条目直接相关的信源记录共 **33 条**（1 条组织、24 条仓库、8 条 Zenodo），全部为 listed、tier B 或 A、api 核验；另外使用了 `anon-manuscript` 的 2 条 Zenodo 记录、21 条平台与背景材料、2 条名称沿革材料（2026-11-29 B 站置顶评论与 2026-12-17 项目方说明，均不在信源库 340 条内）、5 条数据接口与说明，以及 2 条编制时补充核对的材料（goldbach.tech 首页实时抓取、Our Proof 仓库 README）。因此页面末尾共有 **63 条**参考条目。

需要强调的是：信源库只登记“有什么、在哪里、何时可见”，**不判断这些材料中的数学主张是否成立**。本 wiki 对具体定理、证明与优先权的转述，均来自仓库 README、论文页面或平台自述，并会在正文标明其性质。

## 分级与核验口径

### tier（信源层级）

| 级别 | 含义 | 本 wiki 中的例子 |
| --- | --- | --- |
| **A** | 一手官方材料：项目官网、官方账号与仓库、官方发布 | 本组织 GitHub 账号与仓库、goldbach.tech、Our Proof 页面 |
| **B** | 可核验的归档或项目材料：Zenodo、arXiv、仓库中的 README／手稿 | Zenodo 条目、arXiv:2612.02559、`Our-Proof-Nero` |
| **C** | 二手转述：媒体报道、他人整理 | 本 wiki 使用较少，主要用于时间线背景 |
| **D** | 未核实线索 | 本 wiki **未**把任何 D 级或 candidate 记录当作事实依据 |

### verification（编译者实际见到什么）

| 值 | 含义 | 注意 |
| --- | --- | --- |
| **api** | 通过平台 API 读取元数据 | 信源库中与本组织相关的 33 条记录均属此类；补充核对的 DataCite 记录亦为 api 读取 |
| **page** | 编译者访问了页面 | 页面正文所见，不等同于独立复核 |
| **search-only** | 仅通过搜索结果见到 | 正文未核验；例如知乎文章、微博帖文、部分媒体转述 |
| **unverified** | 未能核验 | 本 wiki 未作事实依据 |

**tier 不是真假评分，verification 也不是质量评分。** 一条 A 级、page 核验的记录，可能只是项目自己的页面；一条 C 级记录也可能转述准确。本 wiki 对每条关键陈述同时交代信源性质与具体证据（例如“据 README”“据上游合入记录”“据项目方自评”）。

### 快照与动态信息

除特别注明外，本 wiki 的仓库数量、成员、星标、Release、组织资料等均指 **2026-12-16 的快照**，不表示写作日或阅读日的状态。信源库本身也声明“核验截至 2026-12-16，链接和平台计数可能已变化”。因此本 wiki 使用“截至 2026-12-16 快照”“信源登记时”等限定语，而不写“目前”“现在”。

## 本 wiki 的引用格式与写法

### 页面脚注

正文引用以脚注呈现。各页脚注条目格式为：

> 标题. 信源记录 `id`（T 级 · verification 核验 · 记录日期 YYYY-MM-DD）. URL

例如：“GitHub 组织：OurGoldbachProofs. 信源记录 `org-ourgoldbachproofs`（A 级 · api 核验 · 记录日期 2026-12-12）.”

- 标题与 URL 一律使用信源库的 **原始 title 与 URL**，不使用供导航用的 `title_en` 译名。
- 记录 `id` 是稳定标识，可用于与信源库逐条对照。
- 对 GitHub API、仓库 README、Zenodo API 等编写时直接读取的材料，脚注说明抓取日期与读取方式，不虚构信源记录编号。
- 同一事实有多个来源时并列引用；互相矛盾时在正文并列呈现，不替读者挑选“正确版本”。

### 对主张的措辞分级

本 wiki 尽量用不同措辞区分证据强度：

- **Lean 中已核验的部件**：注明核验范围、假设与边界，例如“证下界”“在 GRH 假设下”“仅唯一性”“在特征二情形下”；不说“完整证明哥德巴赫”。
- **项目方自述**：写“README 称”“项目方自评”“仓库描述称”。例如“菲尔兹奖级”“四大刊级潜力”“国际竞争力重大成果”都是项目方自评，本 wiki 原样引述并标明性质。
- **上游合入或 CI 记录**：写“据 README 记录的 PR 编号与合入时间”“据 README 引用的独立 CI 运行”；本 wiki 未重新运行这些 CI。
- **优先权**：只写“上游任务首次”“项目内首次”“README 不主张全球首证”等原文口径；全球首证、首创权均不作判断。
- **手稿结论**：注明“尚未形式化”“未经同行评议”“依赖 README 称为已确立的外部定理”。本 wiki 也未逐篇核对手稿数学内容。

### 本 wiki 未做的事

- 未独立复核任何 Lean 证明、公理审计或 CI 运行，未重新提交 `#print axioms` 检查；
- 未逐篇阅读或核对论文、手稿的全部数学内容与证明；
- 未独立联系组织负责人或成员求证，未取得合并协议、组织章程或治理文件；名称沿革中的“项目方说明”系委托方转述（委托方先转述后更正前身构成），B 站置顶评论已通过评论 API 核对原文与时间；
- 未把信源库的元数据当作正文引文；正文中的引文只来自实际读取的 README、论文摘要或平台页面；
- 未对 1+2、1+3、强哥德巴赫等成果的归属作裁判。

## 已知局限

- **公开信息有限。** 组织公开成员列表为空，本次抓取到 3 页共 300 条公开事件，覆盖 2026-12-13 09:19 至 12-16 14:51（UTC），更早事件取不到；本 wiki 无法据此还原成员名单、内部决策或早期事件全貌。
- **站点渲染方式。** goldbach.tech 为 SPA 壳，信源库的相关事实来自公开 API、加入指南与前端 bundle，而非渲染截图；知乎文章在抓取时返回 403，只能按 search-only 记录；B 站视频与微博帖文未能核验全部正文。
- **README 的自述性质。** 各仓库 README、手稿、自评表均由项目方撰写；本 wiki 转述其内容时不代表认可其结论。个别仓库的 README 与 About 或不同章节之间表述不一致（例如 `anon-manuscript` 的自评表与独立仓库对全维 Merel 目标的说明、`abelian-surface-uniform-torsion` 顶部声明与正文措辞），本 wiki 以独立仓库、可核验的 Lean 范围为准，并在[成果与核验状态](results.md)并列说明。
- **许可信息的差异。** GitHub API 的 `license` 字段与 README 声明在若干仓库不一致（如 API 返回 NOASSERTION 或空值，README 声明 Apache-2.0／MIT）；本 wiki 在[仓库](repositories.md)表中同时给出 API 值与 README 声明，不以其中之一覆盖另一者。
- **信源库的语料缺口。** 信源库 2026-12-16 快照未收录 2026-11-29 的 B 站置顶评论，其命名规则据此判断“MYGO 无信源支持”；本 wiki 依据公开评论与项目方说明（含委托方对前身构成的更正）更正了名称沿革，并建议信源库补录该评论与 Our Proof 前身说明。
- **时间敏感。** 组织、仓库、Release、星标与平台页面均在变化；本 wiki 的静态描述可能迅速过时。
- **编写方式。** 本条目是依据上述公开材料编写的独立审阅稿，由 AI 辅助整理，经用户审阅后使用；它不是 OurGoldbachProofs 或任何平台的官方出版物，也不替任何一方背书。如发现事实错误或遗漏，欢迎以信源为准提出更正。

## 更正与讨论

信源库的维护方式是在 [yukitakasama/goldbach-sources](https://github.com/yukitakasama/goldbach-sources) 提交 Issue 或 Pull Request，并附原始 URL 与日期。建议信源库在下次更新时补录 2026-11-29 B 站置顶评论，并修订 README/AGENTS 中关于 MYGO 的“无信源支持”判断；本 wiki 的名称沿革依据 2026-12-17 项目方说明（前身构成经委托方同日更正为 Our Proof 与 MYGO），待合并公告、章程等文件公开后应再次核对。本 wiki 如公开托管，也可按同样方式更正；本 wiki 中每条陈述的脚注 id 都可回到信源库对应记录，便于逐条核对。

## 完整参考条目

以下 63 条与各页脚注同源，按“本组织与仓库—Zenodo—平台与背景—名称沿革与项目方说明—数据接口与说明”分组，组内按正文使用顺序排列。每条给出脚注别名、条目内容与链接（部分材料经 API 读取，无单一公开链接，已在条目中注明）。

"""

def clean(alias: str) -> str:
    v = FN[alias]
    v = re.sub(r"^\[\^[^\]]+\]:\s*", "", v).strip()
    return v

parts = [HEAD]
seen = set()
for title, aliases in GROUPS:
    parts.append(f"### {title}（{len(aliases)} 条）\n\n")
    for a in aliases:
        if a not in FN:
            raise SystemExit(f"missing alias: {a}")
        seen.add(a)
        parts.append(f"- **`{a}`** — {clean(a)}\n")
    parts.append("\n")

missing = sorted(set(FN) - seen)
if missing:
    raise SystemExit(f"aliases not grouped: {missing}")

out = ROOT / "content/pages/sources.md"
out.write_text("".join(parts), encoding="utf-8")
print("wrote", out, "aliases:", len(seen))
