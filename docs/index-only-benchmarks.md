# 只进索引、未做成榜单的基准（index-only）

> 这份清单只放在仓库里供维护者参考，**不接入网站**（`website/` 下的页面和数据都不读它），也**不改变 README 的计数口径**。

## 这是什么

下文的 486/192/294 为初始静态审查快照（并非当前站点计数）。新增条目和已上榜变更见文末以及主 README；目前站点有 231 个目录卡片 / 258 个成绩视图。

[README](../README.md) 的基准索引共 **486** 行，其中 **192** 行已有对应的交互榜单（`website/data.js` 里有 **192** 个榜，部分榜的显示名和索引名不同，已按别名对齐）。剩下 **294** 条只进了索引、没做成榜单，本文件逐条列出并给出原因。

未上榜集合的算法与 `scan.py` 一致：取 README 表格中每行的加粗基准名，去掉与 `data.js` 榜单名（含别名映射，例如 `STEMBench120` → `STEMBench`、`SPUR` → `Decoding Scientific Experimental Images`）相同的条目。另外按 arXiv 编号交叉核对过：剩下的条目里没有一条与已上榜的榜单同出一篇论文。

## 为什么只进索引、不上榜

榜单只收**自然科学 / 科学 LLM** 方向（农业、植物科学算在内），且每个分数、模型名、指标都必须能追溯到官方来源（论文 LaTeX 表、官方 leaderboard、官方成绩表）。所以以下情况只进索引：

- 超出自然科学范围：AI/ML 研究智能体、文献检索 / 综述 / 审稿、通用考试、通用安全、医疗临床、纯数学、机器人具身、非 LLM 蛋白 / 基因组 / DNA 基础模型等；
- 范围内但属于“灰区”：论文无成绩表或只有图、只测自家或极少模型、无统一主指标或总分、模型名不可追溯、榜被截断、混入非 LLM 基线不可比等。

## 本批新增 · 源突变效应数据集（无通用 LLM 可比总表）

下列资源是 MutaBench 等评测的上游数据 / 专项模型榜，本身不以「多通用 LLM + 统一主指标总表」为发布形态，故只进索引、不做本站榜单；通用 LLM 对照见 **MutaBench** 八个官方零样本榜。

| 名称 | 分类 | 原因 | 链接 | 依据 |
|---|---|---|---|---|
| ProteinGym | 源数据集 / 蛋白质适应性 | 官方榜以蛋白质专项模型为主，无本站口径下的通用 LLM 可比总表；LLM 对照见 MutaBench · Protein | https://proteingym.org/ | 官方站点 + MutaBench 论文引用 |
| RNAGym | 源数据集 / RNA 适应性 | 同上（RNA 专项）；LLM 对照见 MutaBench · RNA | https://rnagym.org/ | 官方站点 + MutaBench 论文引用 |
| BindingGYM | 源数据集 / 蛋白–蛋白相互作用突变 | PPI DMS 资源与专项基准，无通用 LLM 可比总表；LLM 对照见 MutaBench · Protein–Protein | https://www.biorxiv.org/content/10.1101/2024.12.03.626712v1 | 论文 + MutaBench 论文引用 |
| AbAgym | 源数据集 / 抗体–抗原突变 | 力场 / ML 结合预测基准，无通用 LLM 可比总表；LLM 对照见 MutaBench 相互作用榜 | https://github.com/3BioCompBio/Abagym | 论文 / 代码 + MutaBench 论文引用 |

## 免责声明

**分类为初步判断，部分未逐篇复核。** “依据”一栏说明每条分类的来源：“开过论文源码”（86 条）表示建榜过程中下载并检查过该论文的 arXiv LaTeX 源码，其中一部分由脚本统计源码表格得出（原因里注明“脚本”）；“索引描述”（208 条）表示只根据 README 索引里的标题、描述和链接做了合理归类，没有打开论文。拿不准的标为“待复核”，没有硬归类。

生成日期：2026-12-08（Asia/Shanghai）· 未上榜总数：**298** · 机读版：[index-only-benchmarks.csv](index-only-benchmarks.csv)（列：name, category, reason, url, basis）

## 分类计数

| 分类 | 条目数 |
|---|---:|
| 超出自然科学范围 · AI/ML 研究智能体 | 28 |
| 超出自然科学范围 · 跨学科通用科研智能体 / AI Scientist | 21 |
| 超出自然科学范围 · 科研创意 / 假设生成 / 科研判断（元科学） | 16 |
| 超出自然科学范围 · 文献检索 / 综述 / 审稿 / 引用 / 科学文档与图表理解 | 68 |
| 超出自然科学范围 · 通用考试 / 通识科学问答 / 通用推理 | 18 |
| 超出自然科学范围 · 通用 / 科学安全 | 10 |
| 超出自然科学范围 · 医疗临床 / 医学影像 | 1 |
| 超出自然科学范围 · 纯数学 | 0 |
| 超出自然科学范围 · 机器人具身 | 1 |
| 超出自然科学范围 · 非 LLM 基础模型 | 1 |
| 源突变效应数据集（无通用 LLM 可比总表） | 4 |
| 超出自然科学范围 · 社会 / 行为科学 | 2 |
| 论文无成绩表 / 结果只在图里 | 15 |
| 只测自家或极少模型 | 11 |
| 无统一主指标或总分 | 8 |
| 模型名不可追溯（宏 / 模糊简称） | 2 |
| 榜被截断 / 只列前几名 | 1 |
| 混入非 LLM 基线，不可比 | 8 |
| 其他（注明） | 9 |
| 待复核 | 74 |
| 其中：超出自然科学范围小计 | 166 |
| **合计** | **294** |

## 明细

### 超出自然科学范围 · AI/ML 研究智能体（28）

- **AbGen**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2507.13300v1) · 依据：索引描述
- **AI research outcome prediction benchmark**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2506.00794v1) · 依据：索引描述
- **AI4AI-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2608.20318v1) · 依据：索引描述
- **AutoExperiment**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2506.19724v1) · 依据：索引描述
- **Automating ML for Science**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2610.28763v1) · 依据：索引描述
- **CSR-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2502.06111v2) · 依据：索引描述
- **DeltaML-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2608.19653v1) · 依据：索引描述
- **DeployBench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2606.05238v2) · 依据：索引描述
- **EXP-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2505.24785v2) · 依据：索引描述
- **FIRE-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2602.02905v2) · 依据：索引描述
- **FML-bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2510.10472v2) · 依据：索引描述
- **InnovatorBench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2510.27598v2) · 依据：索引描述
- **LMR-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2506.17335v1) · 依据：索引描述
- **ML-Dev-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2502.00964v3) · 依据：索引描述
- **MLAgentBench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2310.03302v2) · 依据：索引描述
- **MLE-Dojo**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2505.07782v1) · 依据：索引描述
- **MLR-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2505.19955v3) · 依据：索引描述
- **MLRC-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2504.09702v3) · 依据：索引描述
- **MLS-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2605.08678v3) · 依据：索引描述
- **RE-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2411.15114v2) · 依据：索引描述
- **RecurSciBench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2611.32508v1) · 依据：索引描述
- **ResearchCodeBench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2506.02314v1) · 依据：索引描述
- **ResearchEnvBench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2603.06739v2) · 依据：索引描述
- **ResearchGym**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2602.15112v2) · 依据：索引描述
- **RExBench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2506.22598v3) · 依据：索引描述
- **SciReplicate-Bench**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2504.00255v2) · 依据：索引描述
- **SLDBench (scaling-law discovery)**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2507.21184v5) · 依据：索引描述
- **The Automated LLM Speedrunning Benchmark**：评测对象是 AI/ML 研究本身（ML 实验、复现、AI 研发代码） · [官方链接](https://arxiv.org/abs/2506.22419v2) · 依据：索引描述

### 超出自然科学范围 · 跨学科通用科研智能体 / AI Scientist（21）

- **AAAR-1.0**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2410.22394v4) · 依据：索引描述
- **AARRI-Bench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2606.07462v1) · 依据：索引描述
- **Auto-Discovery-Bench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2502.15224v2) · 依据：索引描述
- **Autonomous Science Bench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2610.18449v2) · 依据：索引描述
- **AutoSDT**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2506.08140v2) · 依据：索引描述
- **BLADE**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2408.09667v3) · 依据：索引描述
- **EpiBench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2604.05557v1) · 依据：索引描述
- **EurekaBench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2610.00492v1) · 依据：索引描述
- **HeurekaBench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2601.01678v2) · 依据：索引描述
- **InfiniteScienceGym**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2604.13201v2) · 依据：索引描述
- **Into the Unknown**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2610.19159v1) · 依据：索引描述
- **NatureBench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2606.24530v2) · 依据：索引描述
- **OpenFrontiers**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2610.37739v1) · 依据：索引描述
- **PersonaScienceBench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2610.32106v2) · 依据：索引描述
- **REE**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2611.34646v1) · 依据：索引描述
- **ResearcherBench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2507.16280v1) · 依据：索引描述
- **SciAgentArena**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2606.12736v1) · 依据：索引描述
- **SCICONVBENCH**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2605.18630v2) · 依据：索引描述
- **Scientist World**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2611.08478v1) · 依据：索引描述
- **SciValidityBench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2610.34767v1) · 依据：索引描述
- **SDABench**：跨学科通用科研智能体 / AI Scientist 流程评测，不针对单一自然科学学科能力 · [官方链接](https://arxiv.org/abs/2607.11079v1) · 依据：索引描述

### 超出自然科学范围 · 科研创意 / 假设生成 / 科研判断（元科学）（16）

- **AI Idea Bench 2025**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2504.14191v3) · 依据：索引描述
- **HypoBench**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2504.11524v2) · 依据：索引描述
- **HypoSpace**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2510.15614v3) · 依据：索引描述
- **IdeaBench**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2411.02429v1) · 依据：索引描述
- **IdeaGene-Bench (IG-Bench)**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2607.08758v1) · 依据：索引描述
- **Ideation Arena**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2608.29696v1) · 依据：索引描述
- **LiveIdeaBench**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2412.17596v4) · 依据：索引描述
- **PreScience**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2602.20459v2) · 依据：索引描述
- **Proof of Time**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2601.07606v1) · 依据：索引描述
- **RINoBench**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2603.10303v1) · 依据：索引描述
- **SciImpact**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2604.17141v2) · 依据：索引描述
- **SciResearch-Eval**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2611.21541v1) · 依据：索引描述
- **SciTaste-Bench**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2610.28653v1) · 依据：索引描述
- **SciΠvot**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2610.21082v1) · 依据：索引描述
- **THE-Tree**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2506.21763v2) · 依据：索引描述
- **TruthInsightBench**：科研创意 / 假设生成 / 新颖性与科研判断 / 科学预测（元科学任务） · [官方链接](https://arxiv.org/abs/2609.05079v2) · 依据：索引描述

### 超出自然科学范围 · 文献检索 / 综述 / 审稿 / 引用 / 科学文档与图表理解（68）

- **ADRA-Bank**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2512.00986v3) · 依据：索引描述
- **AgentHop**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2609.34428v2) · 依据：索引描述
- **arXiv2Table**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2504.10284v5) · 依据：索引描述
- **AutoResearchBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2604.25256v1) · 依据：索引描述
- **CCSBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2410.12601v3) · 依据：索引描述
- **CiteAudit**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2602.23452v3) · 依据：索引描述
- **CiteBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2212.09577v3) · 依据：索引描述
- **CiteME**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2407.12861v2) · 依据：索引描述
- **CLAIM-BENCH**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2506.08235v1) · 依据：索引描述
- **CLAIMCHECK**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2503.21717v1) · 依据：索引描述
- **CoCoReviewBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2605.07905v2) · 依据：索引描述
- **cPAPERS**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2406.08398v1) · 依据：索引描述
- **DeepScholar-Bench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2508.20033v2) · 依据：索引描述
- **DeepSurvey-Bench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2601.15307v2) · 依据：索引描述
- **Diagram-MMU**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2608.12262v1) · 依据：索引描述
- **DocGenome**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2406.11633v2) · 依据：索引描述
- **Edit2TikZ**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2608.13441v1) · 依据：索引描述
- **FLAWS**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2511.21843v2) · 依据：索引描述
- **HalluPeer**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2609.03580v2) · 依据：索引描述
- **HighlightBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2603.26784v1) · 依据：索引描述
- **LEGOBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2401.06233v2) · 依据：索引描述
- **LimitGen**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2507.02694v1) · 依据：索引描述
- **LitQA2**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2409.13740v2) · 依据：索引描述
- **LitReview Arena**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2608.21374v2) · 依据：索引描述
- **LitSearch**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2407.18940v2) · 依据：索引描述
- **M3SciQA**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2411.04075v1) · 依据：索引描述
- **MASSW**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2406.06357v1) · 依据：索引描述
- **MatPlotAgent**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2402.11453v3) · 依据：索引描述
- **MSciNLI**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2404.08066v1) · 依据：索引描述
- **Multimodal ArXiv (ArXivQA / ArXivCap)**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2403.00231v3) · 依据：索引描述
- **NoTeS-Bank**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2504.09249v1) · 依据：索引描述
- **PaperArena**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2510.10909v4) · 依据：索引描述
- **PaperMind**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2604.21304v2) · 依据：索引描述
- **PaperScope**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2604.11307v1) · 依据：索引描述
- **PeerQA**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2502.13668v1) · 依据：索引描述
- **PeerRead**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/1804.09635v1) · 依据：索引描述
- **ProSearch**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2610.41396v1) · 依据：索引描述
- **RATIO**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2608.27394v4) · 依据：索引描述
- **REASONS**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2405.02228v5) · 依据：索引描述
- **RelevAI-Reviewer**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2406.10294v1) · 依据：索引描述
- **ResearchArena**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2406.10291v3) · 依据：索引描述
- **ResearchQA**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2509.00496v2) · 依据：索引描述
- **ResearchQA (citation-grounded QA)**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2607.11074v1) · 依据：索引描述
- **SCALAR**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2502.13753v2) · 依据：索引描述
- **ScholarGym**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2601.21654v3) · 依据：索引描述
- **Sci-MMR**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2609.11243v2) · 依据：索引描述
- **Sci2Pol-Bench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2509.21493v2) · 依据：索引描述
- **SciClaimHunt**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2502.10003v1) · 依据：索引描述
- **SciCurateBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2610.14393v1) · 依据：索引描述
- **SciDiagBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2610.27841v1) · 依据：索引描述
- **SciEGQA**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2511.15090v4) · 依据：索引描述
- **SciEvent**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2509.15620v1) · 依据：索引描述
- **SciExplore**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2607.20926v1) · 依据：索引描述
- **SciFact**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2004.14974v6) · 依据：索引描述
- **SciFIBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2405.08807v2) · 依据：索引描述
- **SciFigBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2610.27087v1) · 依据：索引描述
- **SciIE cross-modality dataset (All Data on the Table)**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2311.08189v3) · 依据：索引描述
- **SciNet**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2601.03260v2) · 依据：索引描述
- **SciRerankBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2508.08742v3) · 依据：索引描述
- **SCITAB**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2305.13186v3) · 依据：索引描述
- **SciTaRC**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2603.08910v2) · 依据：索引描述
- **SCITAT**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2412.11757v1) · 依据：索引描述
- **SciText2Eq**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2606.16003v1) · 依据：索引描述
- **SciTrek**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2509.21028v6) · 依据：索引描述
- **SciZoom**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2603.16131v2) · 依据：索引描述
- **SPOT**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2505.11855v1) · 依据：索引描述
- **SurveyBench**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2510.03120v2) · 依据：索引描述
- **VeriCite**：文献检索 / 综述 / 审稿 / 引用 / 声明核查 / 科学文档、表格与图表理解（非学科能力） · [官方链接](https://arxiv.org/abs/2611.38957v1) · 依据：索引描述

### 超出自然科学范围 · 通用考试 / 通识科学问答 / 通用推理（18）

- **ARB**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2307.13692v2) · 依据：索引描述
- **ARC (AI2 Reasoning Challenge)**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/1803.05457v1) · 依据：索引描述
- **BMMR**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2507.03483v2) · 依据：索引描述
- **BRUCE**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2608.07742v2) · 依据：索引描述
- **Humanity's Last Exam**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2501.14249v12) · 依据：索引描述
- **JEEBench**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2305.15074v3) · 依据：索引描述
- **LSR-Ben**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2605.01203v3) · 依据：索引描述
- **mmJEE-Eval**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2511.09339v1) · 依据：索引描述
- **NSMQ Riddles**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2605.07051v1) · 依据：索引描述
- **OpenBookQA**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/1809.02789v1) · 依据：索引描述
- **QASC**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/1910.11473v2) · 依据：索引描述
- **ScienceWorld**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2203.07540v2) · 依据：索引描述
- **SciEx**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2406.10421v3) · 依据：索引描述
- **SciIF**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2601.04770v2) · 依据：索引描述
- **SciQ**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/1707.06209v1) · 依据：索引描述
- **TheoremQA**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2305.12524v3) · 依据：索引描述
- **Uhura**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2412.00948v1) · 依据：索引描述
- **VisScience**：通用考试 / 通识或 K12 科学问答 / 通用推理（非专门的自然科学 LLM 基准） · [官方链接](https://arxiv.org/abs/2409.13730v2) · 依据：索引描述

### 超出自然科学范围 · 通用 / 科学安全（10）

- **BioTIER**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2607.14479v1) · 依据：索引描述
- **ChemMat-AgentSafetyBench**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2609.11952v1) · 依据：索引描述
- **ChemSafetyBench**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2411.16736v1) · 依据：索引描述
- **DeepSafe-SciHazard**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2607.18665v2) · 依据：索引描述
- **Forbidden Science**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2502.06867v1) · 依据：索引描述
- **LabSafety Bench**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2410.14182v4) · 依据：索引描述
- **LABSHIELD**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2603.11987v1) · 依据：索引描述
- **MolSafeEval**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2607.00464v1) · 依据：索引描述
- **SciSafeEval**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2410.03769v2) · 依据：索引描述
- **SoSBench**：安全 / 拒答 / 危害评测（通用安全或科学领域安全），按“通用安全”排除 · [官方链接](https://arxiv.org/abs/2505.21605v3) · 依据：索引描述

### 超出自然科学范围 · 医疗临床 / 医学影像（1）

- **NIBench**：医疗 / 医学影像方向 · [官方链接](https://arxiv.org/abs/2611.15831v1) · 依据：索引描述

### 超出自然科学范围 · 机器人具身（1）

- **Labference**：机器人实验室 / 具身操作 · [官方链接](https://arxiv.org/abs/2610.35252v2) · 依据：索引描述

### 超出自然科学范围 · 非 LLM 基础模型（1）

- **Mars-Bench**：评测对象主要是 CLIP / SigLIP / 小型 VLM 等非 LLM 基础模型（分类、分割、检测） · [官方链接](https://arxiv.org/abs/2510.24010v1) · 依据：开过论文源码

### 超出自然科学范围 · 社会 / 行为科学（2）

- **ReplicatorBench**：社会 / 行为科学复现，不属自然科学 · [官方链接](https://arxiv.org/abs/2602.11354v3) · 依据：索引描述
- **REPRO-Bench**：社会 / 行为科学复现，不属自然科学 · [官方链接](https://arxiv.org/abs/2507.18901v1) · 依据：索引描述

### 论文无成绩表 / 结果只在图里（15）

- **3D-Fit**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2607.18144v1) · 依据：开过论文源码
- **ChemRxivQuest**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2505.05232v3) · 依据：开过论文源码
- **CompMat-Bench**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2610.00636v3) · 依据：开过论文源码
- **ESM-Bench**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2611.28477v1) · 依据：开过论文源码
- **ether0-benchmark**：源码中只有人类专家与推理轨迹评估表，没有逐模型成绩表 · [官方链接](https://arxiv.org/abs/2506.17238v2) · 依据：开过论文源码
- **HEP-Ex-Bench**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2611.28194v1) · 依据：开过论文源码
- **LABBench2**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2604.09554v2) · 依据：开过论文源码
- **MatText**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2406.17295v3) · 依据：开过论文源码
- **PhysScene**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2606.09368v2) · 依据：开过论文源码
- **QuantumBench**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2511.00092v1) · 依据：开过论文源码
- **ScholarChemQA**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2407.16931v1) · 依据：开过论文源码
- **SFBench**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2606.29630v1) · 依据：开过论文源码
- **SoM-1K**：论文成绩在图里：源码里只有模型清单表，逐模型成绩只在图中 · [官方链接](https://arxiv.org/abs/2509.21079v2) · 依据：开过论文源码
- **TadA-Bench**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2606.02624v1) · 依据：开过论文源码
- **VirBench**：脚本检查 LaTeX 源码：表格中无逐模型成绩行，结果以图呈现（初步判断） · [官方链接](https://arxiv.org/abs/2606.06749v1) · 依据：开过论文源码

### 只测自家或极少模型（11）

- **ALDbench**：源码表中只出现个别模型名 · [官方链接](https://arxiv.org/abs/2412.10477v1) · 依据：开过论文源码
- **ChEmREF**：结果表中模型很少（脚本统计 ≤4 个） · [官方链接](https://arxiv.org/abs/2511.10027v2) · 依据：开过论文源码
- **GeneBench-Pro**：索引注明官方只公布了 OpenAI 自家模型的成绩 · [官方链接](https://openai.com/index/introducing-genebench-pro/) · 依据：索引描述
- **KGQA4MAT**：主表只比较 ChatGPT 的不同提示方法 · [官方链接](https://arxiv.org/abs/2309.11361v2) · 依据：开过论文源码
- **MATRIX**：主要对比作者自研 MATRIX-PT 变体与少数通用 VLM · [官方链接](https://arxiv.org/abs/2602.00376v1) · 依据：开过论文源码
- **MedChemBench**：索引注明官方只公布了 OpenAI 自家模型的成绩 · [官方链接](https://openai.com/index/introducing-medchembench/) · 依据：索引描述
- **NeuroDiscoveryBench**：索引注明只报告了基线（no-data、no-data+search、DataVoyager） · [官方链接](https://allenai.org/blog/neurodiscoverybench) · 依据：索引描述
- **QCircuitBench**：只有 4 个模型（GPT-4o、Llama3、Qwen 2.5、DeepSeek-R1），且名称有歧义 · [官方链接](https://arxiv.org/abs/2410.07961v3) · 依据：开过论文源码
- **Quantum Circuit Vision**：只测了 3 个 Claude 模型 · [官方链接](https://arxiv.org/abs/2607.10057v1) · 依据：开过论文源码
- **S2SServiceBench**：结果表以单个模型为主（如 GPT-5.2 的 rubric 分，脚本统计） · [官方链接](https://arxiv.org/abs/2602.14017v1) · 依据：开过论文源码
- **TruthHypo**：只有 4 个模型（Llama-3.1 8B/70B、GPT-4o-mini、GPT-4o），按知识设置分块 · [官方链接](https://arxiv.org/abs/2505.14599v2) · 依据：开过论文源码

### 无统一主指标或总分（8）

- **Biology-Instructions**：分子各任务独立报告，无总分，基线 LLM 多为接近 0 的 MCC · [官方链接](https://arxiv.org/abs/2412.19191v2) · 依据：开过论文源码
- **ChemCoTBench**：多种量纲混排（越低越好的 MAE 与准确率），无总分，含 “Failed” 单元格 · [官方链接](https://arxiv.org/abs/2505.21318v3) · 依据：开过论文源码
- **ChemDIRT**：各任务指标量纲不一（EM / 相似度 / RMSE / 准确率），无总分 · [官方链接](https://arxiv.org/abs/2608.21504v1) · 依据：开过论文源码
- **From Answers to States**：L1 任务指标（MAE / Tanimoto / Acc）与 L3 通过率混排，无总分 · [官方链接](https://arxiv.org/abs/2606.03660v2) · 依据：开过论文源码
- **MatPhaseBench**：三个任务分别报 Recall / F1，无总分 · [官方链接](https://arxiv.org/abs/2607.02934v1) · 依据：开过论文源码
- **MatViX**：按输入设置（Base / T-Only / T+Img…）分行，成分与性质指标分开，无总分 · [官方链接](https://arxiv.org/abs/2410.20494v1) · 依据：开过论文源码
- **MMClima**：自由问答与完形问答分表、多指标（ROUGE / BLEU / BERTScore / LLM 评分），无统一总分 · [官方链接](https://arxiv.org/abs/2606.10194v1) · 依据：开过论文源码
- **SPhyR**：5 个模型作列，多指标、无总分 · [官方链接](https://arxiv.org/abs/2505.16048v4) · 依据：开过论文源码

### 模型名不可追溯（宏 / 模糊简称）（2）

- **PCFBench**：模型名由图标宏与引用键拼接，源码中无法直接还原 · [官方链接](https://arxiv.org/abs/2610.32485v1) · 依据：开过论文源码
- **SMolInstruct / LlaSMol**：模型名靠宏定义（\modelname*），简称有歧义（如 “Llama 2”、“Mistral”），且无总分 · [官方链接](https://arxiv.org/abs/2402.09391v4) · 依据：开过论文源码

### 榜被截断 / 只列前几名（1）

- **ChemPro**：主表只列各尺寸档的前 3 名模型 · [官方链接](https://arxiv.org/abs/2602.03108v4) · 依据：开过论文源码

### 混入非 LLM 基线，不可比（8）

- **AssayBench**：表中 LLM、集成、微调和非 LLM 基线（kNN、基因频率等）混在一起 · [官方链接](https://arxiv.org/abs/2605.10876v1) · 依据：开过论文源码
- **ChemLLMBench**：表中混入 RF / XGBoost 等非 LLM 基线，按任务分表、无总分 · [官方链接](https://arxiv.org/abs/2305.18365v3) · 依据：开过论文源码
- **ChemX**：对比对象包括 FutureHouse、NanoMINER 等专用抽取系统 · [官方链接](https://arxiv.org/abs/2510.00795v1) · 依据：开过论文源码
- **PlantExpertVQA**：表中混入 CLIP / BLIP 等非 LLM 模型，多指标无总分 · [官方链接](https://arxiv.org/abs/2508.17117v3) · 依据：开过论文源码
- **PROTEAN**：主表对比 ODesign / BoltzGen / RFdiffusion 等非 LLM 设计管线 · [官方链接](https://arxiv.org/abs/2610.17765v1) · 依据：开过论文源码
- **Pyrite**：主表为作者 PyriteFeaturizer 等非 LLM 排序模型的成绩 · [官方链接](https://arxiv.org/abs/2611.14511v1) · 依据：开过论文源码
- **SynopticBench**：混入气候学基线与作者微调模型，指标多、无总分 · [官方链接](https://arxiv.org/abs/2604.16451v1) · 依据：开过论文源码
- **TasteBench**：主表为监督模型集成、LLM 与人类评审员混排 · [官方链接](https://arxiv.org/abs/2610.02599v2) · 依据：开过论文源码

### 其他（注明）（9）

- **AgroOmni**：其他：训练语料，表中是在其他基准（AgroMind、AgMMU）上的成绩 · [官方链接](https://arxiv.org/abs/2603.14342v3) · 依据：开过论文源码
- **ChemRAG-Bench**：其他：方法论文，表中是“基线 vs 作者 RAG”，模型名也有歧义 · [官方链接](https://arxiv.org/abs/2505.07671v2) · 依据：开过论文源码
- **GeoBench (K2)**：其他：自研地学 LLM K2 的论文，GeoBench 是配套资源，不是独立评测榜 · [官方链接](https://arxiv.org/abs/2306.05064v2) · 依据：索引描述
- **HLE Bio/Chem Gold**：其他：HLE 子集，不是独立基准 · [官方链接](https://www.futurehouse.org/research/hle-exam) · 依据：索引描述
- **MM-PhyQA**：其他：主表为微调配置对比（LoRA rank、MI-CoT 等） · [官方链接](https://arxiv.org/abs/2404.08704v1) · 依据：开过论文源码
- **MOOSE-Chem**：其他：假设生成方法论文，LLM 只出现在消融里 · [官方链接](https://arxiv.org/abs/2410.07076v6) · 依据：开过论文源码
- **PhoPile**：其他：主表混排模型与 RAG / 反思等方法变体 · [官方链接](https://arxiv.org/abs/2510.00919v3) · 依据：开过论文源码
- **SciIR**：其他：评测对象主要是图像生成模型（Nano-Banana-Pro、Flux 等） · [官方链接](https://arxiv.org/abs/2606.30124v1) · 依据：开过论文源码
- **SciReas**：其他：SciReas 是已有基准的集合加方法研究，不是独立新基准 · [官方链接](https://arxiv.org/abs/2508.19202v3) · 依据：索引描述

### 待复核（74）

- **ABLE (Agentic BAIM-LLM Evaluation)**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2609.05818v1) · 依据：索引描述
- **AgEval**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2407.19617v2) · 依据：开过论文源码
- **AgriBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2412.00465v2) · 依据：开过论文源码
- **Astro-QA**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://www.nature.com/articles/s41597-025-04613-9) · 依据：索引描述
- **Astro2Method**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2610.30282v1) · 依据：开过论文源码
- **AtomWorld**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2510.04704v4) · 依据：开过论文源码
- **AutoMat**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2605.00803v2) · 依据：索引描述
- **A³-Bench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2601.09274v1) · 依据：索引描述
- **BAISBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2505.08341v2) · 依据：索引描述
- **BioLLMBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://www.biorxiv.org/content/10.1101/2023.12.19.572483) · 依据：索引描述
- **BioLP-bench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://www.biorxiv.org/content/10.1101/2024.08.21.608694) · 依据：索引描述
- **BioMaze**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2502.16660v5) · 依据：开过论文源码
- **BioML-bench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://www.biorxiv.org/content/10.1101/2025.09.01.673319) · 依据：索引描述
- **BiomniBench-DA**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://huggingface.co/datasets/phylobio/BiomniBench-DA) · 依据：索引描述
- **BioPlanner**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2310.10632v1) · 依据：索引描述
- **BioSecBench-Surveillance**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2607.19262v1) · 依据：索引描述
- **BioXArena**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://huggingface.co/datasets/mbzuai-ai4bio/BioXArena-Data-Public) · 依据：索引描述
- **BixBench3**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2608.25286v2) · 依据：索引描述
- **ChemTable**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2506.11375v2) · 依据：开过论文源码
- **ChemVTS-Bench**：待复核：未取得可解析的 LaTeX 表格（源码中没有表也没有图，可能只有 PDF），需看 PDF · [官方链接](https://arxiv.org/abs/2511.17909v2) · 依据：开过论文源码
- **ClimateX**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2311.17107v1) · 依据：开过论文源码
- **Collider-Bench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2605.13950v1) · 依据：索引描述
- **CosmoPaperQA**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://huggingface.co/datasets/ASTROANTS/CosmoPaperQA) · 依据：索引描述
- **DBench-Bio**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2603.03322v2) · 依据：索引描述
- **GeneTuring**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://www.biorxiv.org/content/10.1101/2023.03.11.532238) · 依据：索引描述
- **GPUPhysBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2609.35639v1) · 依据：开过论文源码
- **HiSciBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2512.22899v1) · 依据：开过论文源码
- **Imaging-101**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2607.10789v1) · 依据：开过论文源码
- **INCARBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2606.23571v2) · 依据：开过论文源码
- **IsoSci**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2607.01431v1) · 依据：开过论文源码
- **LG-Bench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2610.26787v2) · 依据：索引描述
- **LifeSciBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://openai.com/index/introducing-life-sci-bench/) · 依据：索引描述
- **LLM4Mat-Bench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://iopscience.iop.org/article/10.1088/2632-2153/add3bb/meta) · 依据：开过论文源码
- **MaterialFigBENCH**：待复核：未取得可解析的 LaTeX 表格（源码中没有表也没有图，可能只有 PDF），需看 PDF · [官方链接](https://arxiv.org/abs/2603.11414v1) · 依据：开过论文源码
- **MatFormBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2605.26741v1) · 依据：开过论文源码
- **MatToolBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2609.37053v1) · 依据：开过论文源码
- **MechBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2609.35515v1) · 依据：开过论文源码
- **MechHypoBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2610.05197v2) · 依据：开过论文源码
- **MMSci**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2407.04903v3) · 依据：开过论文源码
- **MolCap-Arena**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2411.00737v1) · 依据：开过论文源码
- **MSQA**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2505.23982v1) · 依据：开过论文源码
- **OmicsBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2610.21074v1) · 依据：开过论文源码
- **PAPERBENCHX**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2610.39744v1) · 依据：索引描述
- **PETSCAgent-Bench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2603.15976v2) · 依据：索引描述
- **PFArena**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2609.28921v1) · 依据：开过论文源码
- **PHYRD**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2610.32575v1) · 依据：索引描述
- **PhySense**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2505.24823v1) · 依据：开过论文源码
- **PlantXpert**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2604.09907v2) · 依据：开过论文源码
- **PLE**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2610.30537v2) · 依据：索引描述
- **PRiSM**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2512.05930v1) · 依据：开过论文源码
- **ProBio**：待复核：未取得可解析的 LaTeX 表格（源码中没有表也没有图，可能只有 PDF），需看 PDF · [官方链接](https://arxiv.org/abs/2311.00556v1) · 依据：开过论文源码
- **QASM-Eval**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2605.30358v2) · 依据：开过论文源码
- **QCoder Benchmark**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2510.26101v2) · 依据：开过论文源码
- **QMBench**：待复核：未取得可解析的 LaTeX 表格（源码中没有表也没有图，可能只有 PDF），需看 PDF · [官方链接](https://arxiv.org/abs/2512.19753v1) · 依据：开过论文源码
- **QTestBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2610.13811v1) · 依据：开过论文源码
- **RAGPPI**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2505.23823v2) · 依据：开过论文源码
- **ReplicationBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2510.24591v2) · 依据：索引描述
- **RetChemQA**：待复核：未取得可解析的 LaTeX 表格（源码中没有表也没有图，可能只有 PDF），需看 PDF · [官方链接](https://arxiv.org/abs/2405.02128v1) · 依据：开过论文源码
- **SciCodePile**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2607.19104v1) · 依据：索引描述
- **SciCoQA**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2601.12910v3) · 依据：索引描述
- **SciDesignBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2603.12724v1) · 依据：索引描述
- **ScienceArena**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2608.30517v1) · 依据：开过论文源码
- **SciGym**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2507.02083v2) · 依据：索引描述
- **SciR**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2606.13020v3) · 依据：索引描述
- **SciVisAgentBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2603.29139v4) · 依据：索引描述
- **SpatialBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2512.21907v2) · 依据：索引描述
- **SpatialBench-Long**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2605.28065v1) · 依据：索引描述
- **ST-Bench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2610.07763v1) · 依据：索引描述
- **StatMechBench-v0**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2607.26367v1) · 依据：开过论文源码
- **SupraBench**：待复核：开过源码，表中有多模型成绩，但可比性（口径 / 分组 / 总分）尚未逐表确认 · [官方链接](https://arxiv.org/abs/2606.13477v1) · 依据：开过论文源码
- **SWE-bench Science**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2608.19799v2) · 依据：索引描述
- **VibeProteinBench**：待复核：自然科学方向，尚未逐篇打开论文核对成绩表 · [官方链接](https://arxiv.org/abs/2605.10978v4) · 依据：索引描述

## 2026-12-28 本批未排名条目

- **BoTBench**：初步模拟八个环境；工具设置分开，缺逐配置可核验汇总。 · [官方链接](https://arxiv.org/abs/2612.37604v1) · 依据：论文 v1
- **OmniParseBench**：科学表格分项与跨域总体不同；未核实匹配科学子集模型成绩。 · [官方链接](https://arxiv.org/abs/2612.37952v1) · 依据：论文 v1
- **TabulusBench**：610 片段与旧分母不同；未核实匹配新版本的汇总。 · [官方链接](https://zenodo.org/records/20741284) · 依据：作者版本
- **EGSciQA-ptPT-V1**：仅单模型微调前后比较，不作跨模型排名。 · [官方链接](https://arxiv.org/abs/2612.37856v1) · 依据：论文 v1
