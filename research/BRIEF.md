# OurGoldbachProofs Wiki — 项目简报（给团队成员）

> **历史文件（2026-12-17 注）**：本文是项目启动时的内部工作简报，保留作过程记录。其中“MYGO 在 340 条记录中无信源支持”的命名规则已被 2026-11-29 的 B 站项目组评论与 2026-12-17 项目方说明（由委托方转述，并经委托方更正前身构成为 MYGO 与 Our Proof 合并）取代，对 Our Proof 的“独立平台”等旧判断也已被修订；当前口径见 [content/pages/naming.md](../content/pages/naming.md) 与 [research/README.md](README.md)。文中 `/root/workspace/...` 为本机路径，在公开仓库中不适用。

## 目标
编写一部关于 GitHub 组织 **OurGoldbachProofs** 的中文 wiki（百科体例），依据 `/root/workspace/goldbach-sources`（2026-12-16 快照信源总表）及其列出的原始信源。

最终交付：
1. `review/OurGoldbachProofs-wiki-审阅稿.md` —— 供用户审查的单一 Markdown 文档（全部页面合并，带参考资料）。
2. `site/` —— 可直接使用的静态 wiki（离线可开、无需服务器；含构建源码与使用说明）。

## 已确认的基础事实（必须遵守）
- 规范源：`/root/workspace/goldbach-sources/data/sources.json`（340 条：330 listed + 10 candidates；11 分类；A/B/C/D 分级；核验日期 2026-12-16）。
- 组织记录 `org-ourgoldbachproofs`：GitHub 组织 OurGoldbachProofs，A 级，api 核验，日期 2026-12-12。实时 API（2026-12-16 抓取）：创建于 2026-12-12T14:53:26Z，blog=https://www.goldbach.tech，location=China，无 name/description，public_repos=24，public_members=0（成员未公开），无 profile README。
- 24 个仓库记录（`repo-ourgoldbachproofs-*`），10 条 Zenodo 记录（作者 OurGoldbachProofs，`zenodo-25156354` 等）。
- 原始素材：`/root/workspace/sources/academic_english/raw/`（含 24 个仓库的 README 克隆 `clones/OurGoldbachProofs__*`、`gh/org_OurGoldbachProofs.json`、`gh/repos_OurGoldbachProofs.json`、`datacite/*.json`）；`/root/workspace/sources/raw/our_proof_platform.json`（平台背景笔记）。实时抓取在 `/root/workspace/ourgoldbachproofs-wiki/research/github-live/`。
- 相关平台/组织：Goldbach Proofs（goldbach.tech，lifesize 发起，主仓 CGandGameEngineLearner/goldbach-proofs）、Our Proof（our-proof.com/goldbach，X-Region/牛津帝国理工团队，GitHub 账号 Our-Proof）、ProofMesh（proofmesh.goldbach.tech；org ProofMesh-org）、Goldbach-Proofs（GitHub 组织，2026-12-01）、goldbach-proofs-resources（2026-12-03）。OurGoldbachProofs 的公开定位：为 goldbach.tech 生态做基础设施与成果汇总；erdos-p953 由 ProofMesh 贡献者完成；Our-Proof-Nero 为 Our Proof 成员 Ziyu Neroli 的论文与 Lean 证明。**这些定位每一条都要有可核查来源，查不到就写成“据……/未见公开说明”。**

## 硬性规范（来自信源仓库 AGENTS.md/README，必须遵守）
- 候选线索（candidates，10 条）和 D 级条目只能表述为“待核实线索”，不能当已核实事实；本组织相关条目均为 A/B 级（请核实每条分级）。
- 引用**原始标题与原始 URL**；`title_en` 是非官方导航翻译，不得当标题引用。
- 层级（tier）描述来源性质，核验方式（api/page/search-only/unverified）描述整理时看到了什么，二者不是真实性评分；涉及事实时应说明依据。
- 仓库只有元数据，没有正文；引用 README 内容必须打开原始链接核对（我们已有克隆/可实时抓取）。不得编造引文、数字、摘要、贡献者、日期。
- 动态信息一律加时间限定：“截至 2026-12-16 快照”。
- 命名：OurGoldbachProofs 是真实存在的 GitHub 组织，不得否认；**MYGO / Million Youth Goldbach Organization 在 340 条记录中无信源支持**，唯一相关是 B 站 UP 主 NappuHidda 的自称（动画梗，见 `bi-005`），不得写成官方名或与 OurGoldbachProofs 混同。
- 百科体例：中立、可查证、不作宣传；README 中的“数学影响力自评·菲尔兹奖级/四大刊级潜力”“国际竞争力重大成果”等属于项目方自评，**不得以 wiki 口吻当事实陈述**，可明确标注为自评（或不写）。未通过 Lean 验证、仍有开放目标、条件性结论必须如实标注（例如 abelian-surface-uniform-torsion 全维主定理尚未验证；部分结果依赖 Dedekind ERH / 强 Bombieri–Lang 等假设）。
- 许可：信源仓库数据/文档 CC BY 4.0（署名 yukitakasama，链接仓库），脚本 MIT；各 OurGoldbachProofs 仓库许可见元数据（Apache-2.0 / MIT / 无 / NOASSERTION），wiki 中按事实列出。

## 页面结构（content/pages/）
- `index.md` 首页/组织条目（导语、信息框、概要、关键数字、导航）
- `history.md` 历史沿革（时间线）
- `organization.md` 定位、治理与协作（与各平台/组织关系、仓库规范、证据标准）
- `repositories.md` 仓库列表（24 个全表 + 分类）
- `results.md` 主要成果（按主题分组，逐项写明结论、条件、验证状态）
- `publishing.md` 发布、归档与复现（规范、Zenodo、版本/DOI、goldbach-harvest、CI/公理审计）
- `naming.md` 名称辨析（OurGoldbachProofs / Our Proof / Goldbach Proofs / Goldbach-Proofs / ProofMesh / MYGO）
- `sources.md` 信源、核验与引用（方法论、统计、引用格式、许可、局限）
- 每页末尾“参考资料”脚注；全站统一引用。
- 导航顺序与 slug 见上。

## 工作区写入边界
- 研究 dossier 只能写 `research/` 下自己的文件。
- 站点引擎与构建产物写 `site/`（builder）。
- 最终内容与审阅稿由 Lead 写 `content/`、`review/`（Lead 可用各 dossier 素材）。
- 不改 `/root/workspace/goldbach-sources` 内任何文件。
