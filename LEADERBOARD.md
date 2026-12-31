# AI4S LLM Leaderboard

Snapshot checked **2026-12-31** · [Benchmark index](README.md) · [Update provenance](docs/score-update-2026-12-31.md)

A reader-friendly index of **author-reported results**, not an independent rerun. Scores are ranked **within a benchmark and setting only**. No cross-benchmark composite, estimated scores, or assumption that a missing score is zero. Model version, tools, harness, budget, and repeat policy matter.

## At a glance

| Benchmark and track | Leading reported entry in this view | Metric |
| --- | --- | --- |
| FantasticML · AI for Science, 6 tasks | Claude Fable 5.2, **15.8** | Mean task score / 100 |
| DeltaScience v1.1 · 120 tasks | GPT-6.3 Astra + Codex, **57.8** | Five-run continuous mean / 100 |
| SCI-AGENT-EXAM · 120 tasks | GPT-6 Astra (Claude Code), **80.9** | Combined task score / 100 |
| STEMBench120 · 120 tasks, 11 configurations | GPT-6 Astra xhigh (Codex), **2.809**; API leader: Muse Wonder, **2.683** | Full-run mean progress / 4 |
| RxnExBench · 266 figures, strict C3 | Gemini 3.1 Pro, **8.86%** | Standard-inference F1, not accuracy |
| FrontierScience · Olympiad / Research | GPT-5.2, **77.1** / **25.2** | Accuracy % (judge-graded) |
| PaperBench · 20 papers | IterativeAgent o1-high (36h limit), **26.0** | Replication score % |
| SciCode · research coding | OpenAI o3-mini-low, **10.8** | Main problem resolve rate % |
| SEE · 1,116 questions, no tools | Gemini 4 Argon, **54.9** | Full-set accuracy % |
| PhysClosureBench · 50 tasks | Claude Opus 5, **6.29** | Mean Atomic Score / 10 |
| ResearchClawBench · 40 tasks | Claude Code (Claude-Opus-4.6), **21.5** | Overall score / 100 |
| SGI-Bench · 4 task families | Gemini-3-Pro, **33.83** | SGI-Score / 100 |
| AI4Sci-Bench · 100 tasks, 3 attempts each | GPT-6.3 Astra · Codex Max, **34.0%** | Single-attempt pass rate |
| PhiLiveBench · 261 tasks, 12 configurations | DeepSeek-V4-Flash-Vision-Exp-multi, **0.856** | Mean outcome score / 2 |
| AutoResearch Arena · 4 ranked topics | No common winner across protocols | Task-specific scores, 35 reviewed observations |
| HER-Bench · 66 held-out tasks | GPT-6.1-sol / Codex, **2.77** | Self-selected macro-average / 4 |
<!-- AUTO-GLANCE:BEGIN -->
| AnewDesignBench · 作者自评 · 50 题私有集 · 4 种分子模态 | Gemini 4 Neon, **33.3%** | 总通过率 (%) |
| CURIE · 6 类任务 · 零样本 | Gemini 1.5 Flash, **0.13** | DFT (/ 1) |
| AIRS-Bench · 20 个任务 · 每智能体 10–20 个种子 | Greedy gpt-oss-120b, **0.402** | 平均归一化得分 (/ 1) |
| MLGym · 5 个模型 · AUP@4 | OpenAI O1, **1.176** | 最佳提交 AUP@4 (AUP) |
| AstaBench · 4 类任务 · 能完成全部任务的 8 个智能体 | Asta v0 (mixture), **53.0** | 总分 (/ 100) |
| DiscoveryWorld · 24 个任务 · 3 个智能体 | Hypothesizer (GPT-4o), **0.23** | Normal 完成率 (/ 1) |
| SciArena · 社区投票 · 38 个模型 | o3, **1151.4** | 总 Elo (Elo) |
| SciWorkBench · 3 个学科 · 13 个智能体配置 | Codex / GPT-5.6 Sol, **54.46** | 生物 (/ 100) |
| GPQA · Extended 546 · Main 448 · Diamond 198 题 | Few-Shot GPT-4, **39.3%** | Diamond (%) |
| LAB-Bench · 7 个模型 · 6 个子任务 | Meta-Llama-3-70B-Instruct, **0.35** | LitQA2 (/ 1) |
| ScienceAgentBench · 3 种框架 · 有无专家知识 | OpenAI o1-preview ‡ · Self-Debug, **42.2%** | SR（无知识） (%) |
| ChemBench | Claude Opus 4.7, **0.709** | 总分 (/ 1) |
| SciBench · 教材数据集 · 7 个模型 × 4 种提示 | GPT-4-Turbo, **40.99%** | 零样本 (%) |
| OlympiadBench · 数学与物理 · 双语 · 多模态 | GPT-4 · 纯文本子集, **29.93%** | 总平均 (%) |
| CORE-Bench · 测试集 · 3 个难度 | CORE-Agent (GPT-4o), **21.48%** | Hard (%) |
| AgentIdeaBench · 33 个配对模型 · 静态与主动检索 | GLM-5.1, **6.33** | Active 总分 (/ 10) |
| BABE · 12 个生物子领域 · 19 个配置 | OpenAI-GPT-5.1-high, **52.31** | 平均分 (/ 100) |
| OSWorld-Science · 146 个任务 · 12 个视觉语言模型 | Claude Fable 5.1, **73.7%** | Partial (%) |
| CMPhysBench · 520+ 道研究生计算题 · 18 个模型 | Grok 4, **36.04** | SEED 总分 (/ 100) |
| Crucible · 1,078 个任务 · 12 个任务族 · 14 个模型 | GLM-5.3, **0.545** | Overall (/ 1) |
| ChemDeduce · 模拟实验室 · 8 个模型 · 3 次重复 | GPT-5.6-Sol, **67.33%** | 鉴定准确率 (%) |
| LabOSBench · 8 个仪器模拟器 · 12 个系统 | GTA1 w/ GPT-5.5, **0.814** | 平均分 (/ 1) |
| ProteinLMBench · 18 个模型 | InternLM2-Protein-7B, **62.18%** | 正确率 (%) |
| RBench-V · 803 题 · 25 个模型 | OpenAI o3 †, **25.8%** | Overall (%) |
| PHYSICS · 测试集 · 23 个模型 | o3 (high), **58.90%** | Hybrid Acc (%) |
| Physics · 6 个物理领域 · 33 个模型 | o3-mini, **59.9** | Test (/ 100) |
| MaScQA · 650 题 · 4 个 GPT 配置 | GPT-4-CoT, **62.00%** | 总体 (%) |
| SciAssess · 3 个能力层级 · 11 个模型 | o1, **0.843** | L1 记忆 (/ 1) |
| ScholarQABench · ScholarQA-CS · 10 个系统 | OS-GPT4o, **57.7** | CS 正确性 (/ 100) |
| SciAgentGym · SciAgentBench · 4 个学科 · 19 个模型 | GPT-5, **41.3%** | 有工具 (%) |
| ProjectionBench · 4 个模型 | GPT-5.4, **1.56** | AUC (AUC) |
| SciEval · 静态数据 · 13 个模型 | GPT-4, **73.93%** | 平均 (%) |
| ScienceBoard · 6 个科学软件领域 · 4 种观察设置 | GPT-5 · Screenshot + a11ytree, **24.20%** | 总体成功率 (%) |
| MME-SCI · 数理化生 · 5 种语言 · 20 个模型 | Doubao-Seed-1.6, **38.86%** | 中文 (%) |
| SDE · 符号回归子任务 · 4 个模型 | deepseek-R1, **58.62%** | Acc0.1 ID (%) |
| MMSciBench · 5 个多模态模型 | Gemini 1.5 Pro 002, **63.77%** | Overall (%) |
| AstroVisBench · 8 个模型 | o3-mini, **0.694** | VIscore (/ 1) |
| BioProBench · 10 个模型 · PQA 与 ERR | Gemini-2.5-pro-exp, **0.7027** | PQA 准确率 (/ 1) |
| ResearchBench · 灵感检索 · 12 个学科 · 12 个模型 | GPT-4o, **83.43%** | 检索准确率@20% (%) |
| SFE · 5 个学科 · 中英双语 · 16 个模型 | GPT-o3, **34.08** | 平均（英文） (/ 100) |
| MSEarth · 选择题 · 22 个模型 | Gemini-3-Flash, **68.82%** | 总体 (%) |
| WMDP · 3 个基座模型 · 4 种遗忘方法 | zephyr-7b · Cut (ours), **29.3%** | WMDP-Bio (%) |
| ClimaQA · Gold 集 · 8 个基座模型 | gpt-4o, **85.71%** | MCQ 总体 (%) |
| EarthSE · Earth-Iron 与 Earth-Silver · 11 个模型 | Claude-3.7, **94.01%** | Iron MC (%) |
| PhyX · testmini · 3 种文本冗余度 · 16 个模型 | DeepSeek-R1, **51.8%** | Full-Text OE (%) |
| RxnOptBench · 无先例设置 · 12 个模型 | Claude-Opus-4.7, **48.6%** | MC_single (%) |
| MatSciBench · 无图题 · 11 个模型 | Gemini-2.5-Pro, **77.37%** | Overall (%) |
| SciKnowEval · 5 个层级 · 4 个领域 · 20 个模型 | o4-mini, **0.710** | OverAll (/ 1) |
| SciRIFF · SciRIFF-Eval · 9 个任务 | Llama 3.1 8B -Instruct + SciRIFF, **64.1** | Avg. (/ 100) |
| SPIQA · 3 个测试集 · 14 个配置 | GPT-4o, **64.00** | test-A L3S (/ 100) |
| SUPER · Expert 集 · 9 个智能体配置 | SWE-Agent · GPT-4o, **16.3%** | Accuracy (%) |
| ScienceQA · 测试集 · 22 个配置 | GPT-3 (CoT) · 2-shot · QCM→ALE, **75.17%** | 平均 (%) |
| BioMysteryBench · Anthropic 官方报告 · 5 个 Claude 模型 | Claude Mythos Preview, **82.6%** | Human-solvable (%) |
| BixBench · 2 个模型 · 3 种作答方式 · 选择题两列为图表估读 | Claude 3.5 Sonnet, **21%** | 开放作答 (%) |
| DiscoveryBench · 3 种常规智能体 × 3 个 LLM · Oracle 配置单列 | CodeGen · GPT-4-0125-preview, **16.3** | DB-Real HMS (/ 100) |
| Terminal-Bench-Science | Copilot Fusion · GitHub Copilot · max, **78.1** | 解决率 (%) |
| CritPt · CritPt v2 · 70 个测试挑战 · 11 个模型 | gpt-6-astra, **83.1%** | 挑战准确率 (%) |
| HLE-Diamond · 官方公布 · 10 个模型 · 不使用工具 | Claude Fable 5.2, **74.3%** | Overall (%) |
| HiPhO · 官方 PhyArena 榜 · 45 个模型/系统 · 13 场 2024–2025 奥赛 | Gemini-3-Pro, **42.7** | 平均分（13 场） (pts) |
| MLE-bench · 官方 GitHub 主榜 · 28 条智能体提交 · 75 个 Kaggle 竞赛 | Famou-Agent 2.0 · Gemini-3-Pro-Preview · 24h, **64.44%** | All (%) |
| UGPhysics · 论文 v4 主表 · 33 个 LLM · 5,520 道中英双语题 | DeepSeek-R1, **56.34%** | Average (%) |
| OlympicArena · 论文 v2 主表 · 3 种设置 · 7 个学科 | GPT-4o, **39.97%** | Overall (%) |
| PHYBench · 论文 v2 附录表 · 19 个模型 · 500 道原创物理题 | Gemini 2.5 Pro, **49.40** | EED Score (/ 100) |
| LLM-SRBench · 论文 v2 主表 · 4 种方法 × 3 个 LLM | LLM-SR · GPT-4o-mini, **31.53%** | LSR-Transform SA (%) |
| NewtonBench · 论文 v3 主表 · 11 个 LLM × 2 种智能体配置 · 12 个物理领域 | GPT-5, **75.9%** | 平均 SA (%) |
| CharXiv · 论文 v1 主表 · 验证集 · 24 个 MLLM · arXiv 论文图表 | GPT-4o, **47.10%** | 推理题 · 总体 (%) |
| EMMA · 论文 v1 主表 · 全集 2,788 题 · 7 个 MLLM（直接作答/CoT）+ 1 个推理模型 | Claude 3.5 Sonnet, **35.08%** | EMMA 总体 (%) |
| SeePhys · 论文 v8 · 9 个 LLM + 19 个 MLLM · 初中至博士资格考试 8 个知识层级 | DeepSeek-R1, **42.2%** | 总体 (%) |
| BioBasicsBench · OpenAI 官方页面 · 7 个模型 · xhigh 推理强度 · 100 项任务 × 每项 5 次尝试 | GPT-6 Astra, **66.7%** | 平均奖励（xhigh） (%) |
| FrontierExperiment · Deep Principle 官方榜 · 18 个智能体 · 56 条共同完成的实验记录（共 100 条，化学/生命科学/材料/物理） | Claude Fable 5.2 · Claude Code, **28.6%** | 总通过率 (%) |
| ChemPaperBench · 官方数据卡 · 6 个模型/系统 · 376 题 · 3 个复杂度等级 | MAS-RAG, **0.70** | Level 1（低） () |
| TPBench · 论文 v1 · 57 题 · 10 个 LLM · 本科至科研 5 个难度档 | o3-mini (high), **57%** | 难度 4 · 研究生 avg@5 (%) |
| ABench-Physics · 论文 v1 主表 · 15 个 LLM · Phy_A 400 题 + Phy_B 100 题动态集 | Gemini2.5-pro-reasoning, **43.0%** | Phy_A 准确率 (%) |
| MicroVQA · 论文 v1 主表 · 19 个 MLLM · 1,042 道显微图像选择题 | o1, **52.8%** | 总体 (%) |
| PhysElite · 论文 v5 主表 · 18 个模型 · 中英评测平均 | Grok-4.2, **33.7%** | 答案准确率 (%) |
| FrontierPhysics · Author audited board | Claude Fable 5.2 · Claude Code, **33.3%** | Overall Pass@1 (%) |
| PRL-Bench · 论文 v1 · 6 个前沿 LLM · 5 个物理方向 | Gemini-3.1-Pro, **44.27** | 总体（Global） (/ 100) |
| SciCUEval · 论文 v1 · 18 个 LLM · 10 个子数据集（材料、核数据、分子、蛋白、知识图谱、文本） | DeepSeek-R1, **69.72%** | 总体 (%) |
| AtmosSci-Bench · 论文 v3 · MCQ10 选择题集 · 26 个 LLM（指令 / 推理 / 数学 / 领域模型） | GPT-o3-mini, **89.10%** | 总体准确率 (%) |
| MatVQA · 论文 v1 · 1,325 题 · 17 个 VLM | Claude-3.7-Sonnet, **51.9%** | 总体 (%) |
| SciDA · 论文 v1 · 1,000+ 道数值计算题 · 14 个模型端点 · 固定参数与随机参数两种设置 | Gemini-2.5-pro.preview.0506.google.ci, **40.19%** | 平均 (%) |
| PhysGym · 论文 v2 · 6 个 LLM · 4 档先验信息水平 | Gemini-2.5-pro, **74.23%** | L1 成功率 (%) |
| Gravity-Bench-v1 · 论文 v2 · 5 个模型 × 2 种观测设置 · 双星引力模拟环境 | o4-mini-high-2025-04-16, **49.4%** | 得分 (%) |
| ChemEval · 论文 v1 · 0-shot · 12 个 LLM · 4 个能力层级 | claude-3.5-Sonnet, **56.25%** | 高级知识问答 · 准确率 (%) |
| FGBench · 论文 v4 主表 · 9 个 LLM · 单官能团 / 相互作用 / 比较 3 类任务 | o3 mini, **68.7%** | 单官能团 · 布尔 ACC (%) |
| MolErr2Fix · 论文 v3 主表 · 13 个 LLM（零样本）+ 6 个 LLM（5-shot） | Grok-3, **66.6%** | 检测 F1 (%) |
| PhysReason · 论文 v2 主表 · 15 个模型 · 1,200 题 · 知识题与易/中/难推理题 | Deepseek-R1, **56.75%** | 平均 · 答案级 (%) |
| PhysUniBench · 论文 v4 主表 · 10 个模型 · 选择题与开放题 · 8 个物理分支 | GPT-5, **63.6%** | 总体 (%) |
| QFT-Bench · 论文 v1 主表 · 39 个 LLM · 8 个量子场论主题 | GPT-6.1-Sol, **100.0%** | 平均准确率 (%) |
| TOMG-Bench (S²-Bench) · 论文 v4 附录 · 官方排行榜 · 31 个模型（含 OpenMolIns 微调模型） | Llama3.1-8B (OpenMolIns-xlarge), **39.33%** | 平均 WSR (%) |
| AstroMMBench · 论文 v2 · 621 题 · 3 个闭源 + 22 个开源多模态模型 · 6 个天体物理子领域 | ChatGPT-4o, **69.07%** | 总体 (%) |
| AInsteinBench · 论文 v1 · 11 个模型 · 5 个科学计算领域仓库 | Claude 4.5 Opus, **44.0%** | 解决率 (%) |
| MoleculeQA · 论文 v1 主表 · 测试集 · 20 个微调模型 + 3 个 10-shot LLM | MolCA-1.3B, **64.79%** | 总体 (%) |
| EarthVerse · 论文 v1 · 官方排行榜表 · 25 种系统配置（模型 · 控制框架） | Claude Fable 5 · Claude Code, **84.97%** | Core (%) |
| SciVideoBench · 论文 v1 主表 · 1,000 道视频推理题 · 闭源与开源 LMM（直接作答 / CoT） | Gemini-2.5-Pro, **64.30%** | 总体 (%) |
| ATLAS · 论文 v2 · 测试集与验证集 · 10 个 LLM · 32k 输出预算 · GPT-OSS-120B 评判 | OpenAI GPT-5-High, **43.8%** | 测试集准确率 (%) |
| Multi-Physics · 论文 v1 · 1,412 道带图选择题 · 20 个 MLLM · 有图 / 无图两种输入 | Gemini-2.5-Pro, **78.4%** | 准确率 · 有图 (%) |
| RxnBench · 论文 v5 附录完整表 · SF-QA 单图问答 · 41 个 MLLM · 中英双语 | Gemini-3-Flash-preview, **96.23%** | 平均分 (%) |
| MatCha · 论文 v1 主表 · 1,500 题 · 15 个 MLLM | GPT-4o, **59.07%** | MatCha 总体 (%) |
| SciVer · 论文 v1 · 21 个多模态基础模型 · CoT 提示 · 测试集与验证集 | o4-mini, **77.7%** | 测试集平均 (%) |
| MAC · 论文 v1 · MAC-2025 理解任务 · 8 个 MLLM | Step-3, **77.3%** | Image2Text · Info 准确率 (%) |
| MatQnA · 论文 v1 · 客观题 · 5 个多模态模型 · 10 种表征技术 | GPT-4.1, **89.8%** | 总体 (%) |
| OmniEarth-Bench · 论文 v3 · VQA 任务 · 9 个 MLLM（选择题）+ 4 个 MLLM（开放题） · 7 个圈层 | InternVL3-72B, **33.26%** | 平均 (%) |
| SUPERChem · 论文 v1 · SUPERChem-All · 12 个模型配置 · 多模态 / 纯文本输入 | GPT-5 (High), **38.5%** | pass@1 准确率 (%) |
| Hydro-SE Bench · 论文 v1 · 16 个 LLM · A 基础概念 / B 工程应用 / C 推理计算 | DeepSeek-V3.2-Exp, **79.6%** | 总体准确率 (%) |
| FeynmanBench · 论文 v2 · 19 个多模态模型 · 5 个检查点通过率 | GPT-5.5, **52.5%** | Score (%) |
| ToxReason · 论文 v1 主表 · 11 个通用 LLM（闭源 5 + 开源 6） | DeepSeek-R1-Distill-70B, **65.7** | 平均 F1 (/ 100) |
| ReactBench · 论文 v4 主表 · 24 个 MLLM · 定位 / 抽取 / 追踪 / 推理 | Qwen3-VL-Instruct 32B, **73.91%** | 平均 (%) |
| CrystalXRD-Bench · 论文 v1 · 250 个样本 · 7 个 VLM · 10 个晶体数据库 | GPT-5.4, **58.88** | Jaccard (/ 100) |
| OmniMatBench · 论文 v2 · 13 个 MLLM · 19 个材料科学类别 · QA + 计算题 | Claude Opus 4.7, **37.2** | 总分 (/ 100) |
| NuclearQAv2 · 论文 v1 · 9 个 LLM · 布尔 / 数值 / 文字题 | OpenAI gpt-oss-120B, **79.23%** | 汇总准确率 (%) |
| PhysFieldBench · 论文 v1 主表 · 12 个 MLLM · 受控 / 模拟 / 观测场 · 机制 / 控制 / 结果推断 | GPT-5.5, **29.3** | Overall (pts) |
| ChemExplain · 论文 v1 主表 · 12 个 MLLM · 机理 / 设计 / 条件推理 | GPT-5.4, **78.6%** | 平均 (%) |
| SciVQR · 论文 v2 主表 · 15 个 MLLM · CoT 设置 · 6 个学科 | o4-mini, **79.3%** | Overall (%) |
| PhysicsArena · 论文 v2 · 解题推导任务 · 14 个 MLLM | Qwen-VL-Max, **33.47%** | 解题推导准确率 (%) |
| PRISM-Physics · 论文 v2 主表 · 21 个 LLM 配置 + 7 个多模态配置 · 易 / 中 / 难 | GPT-5 (High), **54.13%** | 平均 Step (%) |
| InSitu-Bench · 论文 v1 主表 · 13 个 MLLM · 多帧图像与视频两类输入 | Gemini-3.1-Pro, **65.7%** | 多帧 · All (%) |
| LiveProteinBench · 论文 v1 主表 · 17 个模型 · 12 项任务 · 无污染时间窗口 | Qwen3-32B, **40.23%** | AVG (%) |
| DiscoverPhysics | claude-fable-5, **72.7273** | E@5 (%) |
| AstroMLab 1 · 论文 v2 · 天文选择题 · 闭源与开源 LLM | Claude-3.5-Sonnet, **85.0%** | 准确率 (%) |
| WeatherQA · 论文 v2 · 受影响区域选择题 · 6 个多模态模型 | Claude 3.5 Sonnet, **41.17%** | 0-shot 准确率 (%) |
| ChemCost · 论文 v2 主表 · 12 个工具增强 ReAct 智能体（LLM）· 干净与加噪输入 | DeepSeek V4 Pro, **37.0%** | CTA@10（干净） (%) |
| SpecVQA · 论文 v1 排行榜 · 620 张谱图、3,100 道问答 · 20 个 MLLM · 中英双语 | Gemini-3-Flash-Preview, **78.72** | Overall (/ 100) |
| PolyReal · 论文 v1 主表 · 15 个 MLLM · 5 个实验环节 | O3, **60.1** | Overall F1 (/ 100) |
| ChemInsight · 论文 v1 · 模型 × 推理模式 · Scope / Depth 归一化得分 | Gemini 3 Pro, **27.8** | Scope 得分 (/ 100) |
| Qiskit HumanEval · 论文 v1 · 101 道 Qiskit 编程题 · 6 个代码 LLM · pass@1（贪心解码） | granite-8b-code-qk, **46.53%** | Qiskit HumanEval pass@1 (%) |
| Qiskit QuantumKatas · 论文 v1 · 350 道任务、26 个类别 · 16 个 LLM · 多种提示配置 | GPT-5.5, **83.1%** | 最佳配置通过率 (%) |
| CLLMate · 论文 v2 · 18 个 MLLM · 现象与后果两类、主类与子类两级分类 | LLaVA-1.6-vicuna-34B, **42.28%** | 现象 · 主类 (%) |
| TerraBench · 论文 v2 主表 · 17 个 LLM · TerraAgent 工具调用框架 | Claude Sonnet 4.6, **59.22** | ToolUseScore (/ 100) |
| WXImpactBench · 论文 v2 主表 · 11 个 LLM · 6 类影响多标签分类 · 零样本 / 单样本 | GPT-4o, **65.93%** | 平均 F1 (%) |
| Arctic Questions, Missing Answers · 论文 v1 · ArcticQA 194 题 · 8 个 LLM（高推理强度）· 3 次试验合并 | ChatGPT Astra, **54.1%** | ACC (%) |
| MolQuest · 论文 v1 主表 · 12 个 LLM · 智能体与基线两种设置 | gemini-3-flash, **51.51%** | 准确率（Agent） (%) |
| SciHorizon-GENE · 论文 v4 主表 · 通用与生物医学 LLM · 8 类基因问题 | GPT-5, **61.92%** | Overall (%) |
| From Macro to Micro · 论文 v2 主表 · 10 个 VLM · 5 个单元任务 + 5 个组合任务 | Claude Sonnet4.5, **34.37** | Avg. (/ 100) |
| ClimateViz · 论文 v2 · 6 个 MLLM × 零样本 / 少样本 · 图表+文本 与 图表+表格+文本 两种输入 | Gemini 2.5, **76.2%** | CT · 准确率（标签） (%) |
| CSMBench · 论文 v1 · 10 个 MLLM · 原子、微观、介观、宏观四个尺度 · 选择题与开放问答 | Doubao-1.6-vison, **95.59%** | 选择题 · Overall (%) |
| SciPredict · 论文 v1 · 化学、生物、物理三个领域 · 通用 LLM · 无背景知识（NBK）与提供背景知识（BK）设置 | Gemini 3-pro, **25.27%** | 全领域准确率（NBK） (%) |
| SPUR · 论文 v2 主表 · 20 个 MLLM · 面板级感知、跨面板理解、专家级推理三阶段 7 项任务 | Gemini 3 Pro Preview, **60.57%** | Overall (%) |
| FEM-Bench · 论文 v2 · 33 个有限元编程任务 · 10 个 LLM | Gemini 3 Pro (Preview), **29** | 通过任务数 (/ 33) |
| SimulCost · 论文 v4 附录 · 11 个物理求解器 · 5 个 LLM · 单轮与多轮推理模式 | GPT-5, **80.8%** | 成功率（多轮） (%) |
| BioPhys-Bridge · 论文 v1 初步评测 · 154 道留出测试题 · 7 个 LLM · 无脚手架 | DeepSeek v4 Flash, **36.0** | 证据 ID F1 (/ 100) |
| QCBench · 论文 v2 · 完整基准 · 7 个化学子领域 · 24 个 LLM | Grok-4, **46.1%** | 平均准确率（xVerify） (%) |
| QCalEval · 论文 v1 · 零样本 · 17 个 VLM · 6 类问题 | Gemini-3.1-Pro, **72.3%** | Mean (%) |
| FrontierMat · 论文 v2 主表 · 5 个前沿 LLM（各自最高推理档）· 按机制尺度与领域分组 | GPT-6-Astra, **53.7%** | All (%) |
| Bio-VQA · 论文 v1 补充材料 · C1 分类学挑战汇总榜 · 18 个 VLM · 10 万图像、89 万题 | Qwen3-VL-30B-A3B, **51.8** | EM_soft (/ 100) |
| OmniPhys · 论文 v1 主表 · 声学、光学、力学、热学、电学 5 个领域 · 闭源与开源 MLLM | Gemini-3-Pro, **81.66** | Overall S1 答案准确率 (/ 100) |
| GenomeQA · 论文 v1 · 6 个通用 LLM · 原始 DNA 序列 · 二选一（BCQ）与多选（MCQ）两种题型 | Gemini-3-Pro, **66.27%** | BCQ 平均 (%) |
| PhageBench · 论文 v1 · 8 个 LLM · 零样本 CoT · 5 项任务 | LLaMA 4, **42.60%** | Avg. (%) |
| SymPyBench · 论文 v1 · 参数化物理题（SymPy 可执行求解）· 9 个 LLM | Anthropic Sonnet-3.7, **65.48%** | 精确匹配准确率 (%) |
| PHREEQC-MCQ-200 · 论文 v1 · 200 道 PHREEQC 地球化学模拟选择题 · 6 个 LLM · 直接作答、CoT 与两种智能体设置 | Claude Sonnet 4.6, **84.0%** | Agent-TOC (%) |
| MaCBench · 论文 v2 附录 · 4 个 VLM · 数据提取、实验执行与数据解读三大支柱 | Claude-3.5-Sonnet, **67** | Overall (/ 100) |
| LabOPBench · 论文 v1 主表 · 8 个多模态模型 · 实验准备、监测、后处理、表征与材料科学 | Claude Opus 4.7, **45.8%** | Overall (%) |
| ChemArgus · 论文 v1 · 扩展模型名单 · 多模态、纯文本、文本 + 图像读取器三种输入 | Claude Opus 5, **53.8%** | 完整问题 (%) |
| MatTools · 论文 v2 · 材料模拟工具（pymatgen）问答 · 12 个非推理 LLM · 代码与文档两类题 | Qwen2.5-72B-Instruct, **81.36%** | 代码题准确率 (%) |
| WeatherArchive-Bench · 论文 v2 · WeatherArchive-Assessment · 14 个 LLM · 脆弱性与韧性指标分类 | claude-opus-4-1, **70.3%** | 平均 F1 (%) |
| AgMMU · 论文 v2 主表 · 12 个 VLM · 开放题（OEQ）与选择题（MCQ）· 病害、虫害、物种、管理、症状 5 类 | Gemini 1.5 Pro, **41.7%** | OEQ 平均 (%) |
| AgroBench · 论文 v1 主表（含图像输入）· 12 个 VLM · 7 个农业主题 | GPT-4o, **73.45%** | Overall (all) (%) |
| SeedBench · 论文 v1 主表 · 26 个 LLM · 10 个育种子类 · 零样本与单样本平均 | GPT-4, **62.06** | Average (/ 100) |
| MIRAGE · 论文 v2 · MMST Standard 基准 · 22 个 VLM · 三个开源推理评审模型平均 | gpt-4.1, **43.9%** | MMST-ID 准确率 (%) |
| AgroMind · 论文 v3 主表 · 24 个多模态模型 · 空间感知、物体理解、场景理解、场景推理 4 个维度 13 类任务 | GPT-4o, **43.14%** | Overall (%) |
| AgriEval · 论文 v1 附录 · 51 个 LLM · 零样本 · 领域选择题 · 6 个农业领域 | Qwen-Plus, **63.21%** | Overall (%) |
| AgroCoT · 论文 v3 · 26 个 VLM · 准确率 · 5 个推理维度 | GPT-5, **63.52%** | Overall (%) |
| AgroTools · 论文 v1 主表 · 13 个 VLM · 逐步、无工具与端到端三种评测模式 · 14 个农业工具 | GPT-5.4, **62.74%** | 端到端 FAS (%) |
| AgriGym · 论文 v2 主表 · 10 个 VLM 智能体 · 答案质量与过程可靠性 | Gemini 3.1 Flash-Lite, **7.03** | S_total (pts) |
| QC-Stark · 论文 v1 主表 · 10 个 LLM · 11 项量子计算任务 · 5 个难度级 × 5 个随机种子 | Sonnet 5, **66.2** | Overall (/ 100) |
| SCiPS-QA · 论文 v1 主表 · 16 个开源与闭源 LLM · 742 道嵌入复杂科学概念的是 / 否题（含科学上尚无定论的开放问题） | meta-llama-3-70B, **0.693** | MACC (/ 1) |
| SMDD-Bench · 论文 v2 主表 · 7 个 LLM · 极简智能体框架 · 5 类多轮长程药物设计任务 | GPT-5.4, **40.2%** | Overall (%) |
| SciLaws-Bench · 论文 v2 主表 · 14 个基座模型 · SciLaws-Real（真实测量数据）与 SciLaws-Parallel（平行世界模拟器） | GPT-6, **51.33%** | S_N 数值拟合（All） (%) |
| Mechanisms of Matter · 论文 v1 · MatterMech · 14 个 LLM · 8 个纳米材料合成子领域 · 选择题（MCQ）与文本填空（TIF） | qwen-max-2025-01-25, **61.99%** | MCQ 平均 (%) |
| Reasoning With a Star · 论文 v2 · 5 个 LLM · 单次直接作答基线 | Google Gemini 2.5 Pro, **35.44%** | 准确率 (%) |
| VIALS · 论文 v2 · 161 项生物技术实验图像解读任务 · 7 个模型在不同智能体框架下的直接 VLM 与工具辅助作答 | Claude Opus 5 (OpenCode), **65.8%** | 工具辅助准确率 (%) |
| PhysAlign · 论文 v2 主表 · 10 个多模态模型 · 物理图示识别、角色落地与原题求解 | Gemini-3.8-flash, **90.71%** | GAcc 角色落地（G） (%) |
| MolLangBench · 论文 v4 附录完整表 · 17 个模型配置 · 分子结构识别任务的平均识别与定位准确率 | GPT-5, **92.3%** | 平均识别准确率 (%) |
| Dream-Folding-Bench · 论文 v1 主表 · 12 个前沿编码智能体 · 不使用辅助神经网络 · 闭卷与开卷（可查序列 / 结构数据库） | Claude Fable 5.2, **40.5** | 平均 GDT_TS (/ 100) |
| PhysDesignBench · 论文 v1 附录完整表 · 11 个模型 / 智能体配置 · 16 项开放式设计任务与 10 项已发表器件复现任务 | GPT-6 Astra (Codex), **47.43** | Overall MNS (/ 100) |
| FEABench · 论文 v1 · FEABench Gold · 6 个 LLM · 单样本提示 · 代码指标与物理指标 | Claude 3.5 Sonnet, **0.79** | 可执行率 (/ 1) |
| SciHorizon · 论文 v3 总表 · 55 个 LLM · 生命 / 化学 / 地球 / 数学 / 物理五个学科 | Gemini-2.5-pro-preview, **72.93** | Overall (/ 100) |
| Genome-Bench · 论文 v2 附录对比表 · 10 个商用 LLM + 5 个开源基座模型（RL 前）· 多选题准确率 | DeepSeek-R1, **78.97%** | 准确率 (%) |
| GenoTEX · 论文 v3 端到端主表 · GenoAgent 框架下 11 个 LLM 骨干 · 基因–性状关联（GTA）分析与性状预测 | OpenAI o1, **41.39%** | GTA F1 (%) |
| BioCoder · 论文 v5 · Rosalind 生物信息学问题表 · 10 个代码 / 通用 LLM · Description 提示 | GPT-4, **24.308%** | Pass@1 (%) |
| MutaBench · Protein · 官方零样本榜 · 17 个 matched assays × 250 queries · 5 个通用 LLM + 5 个蛋白质专项模型 · 符号 Spearman ρ | GPT 6.1 Sol, **0.5806** | Spearman ρ (/ 1) |
| MutaBench · RNA · 官方零样本榜 · 28 个 matched assays × 250 queries · 4 个通用 LLM + 7 个序列专项模型 · 符号 Spearman ρ | Gemini 4 Argon, **0.3955** | Spearman ρ (/ 1) |
| MutaBench · ADMET classification · 官方榜 · 10 个 matched endpoints · 官方 test rows · 4 个通用 LLM（CR3）+ 4 个端点监督基线 · AUROC | Gemini 4 Argon, **0.9052** | AUROC (/ 1) |
| MutaBench · ADMET regression · 官方榜 · 8 个 matched endpoints · 官方 test rows · 4 个通用 LLM（CR3）+ 4 个端点监督基线 · 符号 Spearman ρ | Gemini 4 Argon, **0.7435** | Spearman ρ (/ 1) |
| MutaBench · Protein–Protein · 官方零样本榜 · 5 个 matched assays × 250 queries · 5 个通用 LLM + 4 个专项 / 任务基线 · 符号 Spearman ρ | Gemini 4 Argon, **0.4500** | Spearman ρ (/ 1) |
| MutaBench · Protein–RNA · 官方零样本榜 · 7 个 matched assays × 10 queries · 5 个通用 LLM + 5 个专项 / 任务基线 · 符号 Spearman ρ | Gemini 3.8 Flash, **0.3922** | Spearman ρ (/ 1) |
| MutaBench · Protein–DNA · 官方零样本榜 · 15 个 matched assays × 10 queries · 5 个通用 LLM + 5 个专项 / 任务基线 · 符号 Spearman ρ | Qwen 3.8 27B, **0.4203** | Spearman ρ (/ 1) |
| MutaBench · Protein–Ligand · 官方零样本榜 · 4 个 matched assays × 10 queries · 5 个通用 LLM + 4 个专项 / 任务基线 · 符号 Spearman ρ | Gemini 3.8 Flash, **0.6494** | Spearman ρ (/ 1) |
| RSI4S-Bench · 论文 v1 · 48 个科研项目 · 5 个学科 · 7 个 LLM · L3 / L4 / L5 三种设定 · 胜率份额 | Gemini-4-Argon, **86.3%** | L3 胜率份额 (%) |
| Science60 / ASC-60 · 论文 v1 · 同一套 60 个任务 · Science60 受控评测 9 个模型–框架配置 × 60 任务 = 540/540 次运行 · ASC-60 开放竞赛 | gpt-6-astra (Codex) · effort: max, **0.748** | All-60 连续均分 (/ 1) |
| HyBioBench · End-to-End Research · 官方仓库 README · 13 个端到端任务 × 每模型 5 次 = 65 次运行 · 7 个前沿模型 · Claude Code 框架 | GPT-6 Astra, **78.5%** | 单次运行通过率 (%) |
| HyBioBench · Specialized Tasks · 官方仓库 README · 6 个专项任务 × 5 次运行 · 7 个前沿模型 · 各任务连续指标均值（%）· 无总分 | Qwen4-Max, **79.3%** | 配体构象与亲和力排序 (%) |
| CryoAnalysisBench · Map reconstruction (Ligo public board) · Ligo 公开 Cryo-EM 榜 · 密度图重构 12 个任务 · 9 个模型（各取最高推理强度）· 配套公开榜，非论文 100 个任务成绩 | GPT 6.3 Astra (Codex) · effort max, **0.636** | 平均 reward (/ 1) |
| CryoAnalysisBench · Atomic model building (Ligo public board) · Ligo 公开 Cryo-EM 榜 · 原子模型构建 15 个任务 · 9 个模型 · 配套公开榜，非论文 100 个任务成绩 | GPT 6.3 Astra (Codex) · effort max, **0.921** | 平均 reward (/ 1) |
| AutoScientistBench | GPT-6.3 Astra · Codex · xhigh, **63.15** | 归一化分 (%) |
| SeeChem · 论文 v1 表 2 · 5,421 题 · 13 个 VLM · 整套严格准确率 | GPT-5.5, **38.59%** | 总体严格准确率 (%) |
| EarthArena · 36 cases · 18 model–harness configurations | GPT-6-Luna · DeepSeek harness, **43.92** | Case-averaged Rubric / 100 |
| DogmaBench · v0.1.0 · 46 项任务 · 16 个模型–框架配置 | GPT-6.2 Astra · Codex · max, **67.39%** (31/46) | Pass@1 (%) |
| Physics First Exam (PFE) · 论文 v1 表 2 · 110 项实验 · 9 个模型–框架组合 | GPT-6-Astra · Codex, **50.0%** | 总体通过率 (%) |
| MatQuant · 论文 v1 表 4 · 800 组图表–问题 · 一次性作答 / 智能体 / Plan–Measure–Verify 分组 | 一次性作答 GPT-6.1 Terra, **94.12%**；Plan–Measure–Verify MatQuant (GPT-6.1 Terra), **97.62%** | 成功率 @τ (%) |
| ChemVerse · Easy · 论文 v1 表 1 · 20 个世界 × 3 次 · 8 个模型 | GPT-6 sol, **95.0%** | Pass@1 (%) |
| ChemVerse · Medium · 论文 v1 表 1 · 20 个世界 × 3 次 · 8 个模型 | GPT-6 sol, **96.7%** | Pass@1 (%) |
| ChemVerse · Hard · 论文 v1 表 1 · 20 个世界 × 3 次 · 4 个模型 · 按 Pass@3 | GPT-5.5, **90.0%** (18/20) | Pass@3 (%) |
| EarthDataBench | GPT-6-Astra · Codex / DeepSeek-V4.1-Flash · Codex / Kimi K3.1 Pro · Codex, **35.5** | Score (/ 100) |
| AutoCV-Bench · Independent Agent | Claude Fable 5.2, **72.1** | Mean task score (/ 100) |
| AutoCV-Bench · CV Expert | Gemini 4 Neon, **72.8** | Mean task score (/ 100) |
| StructReveal-Bench | GPT-5.4 · PlotPilot, **0.711** | Verification accuracy (/ 1) |
| PL-Bench | GPT-6.2 Astra · Codex, **99** | Solved within five hours (/ 100) |
| Physical Reasoning for Robotics | GPT-5.1 · A9 Hybrid, **0.676** | Composite (/ 1) |
| SciProgramBench · Original executable available | Claude Opus 5.5 · Claude Code, **62.8** | Case pass（全部） (%) |
| SciProgramBench · Documentation only | GPT-6 Astra · Codex, **34.3** | Case pass（全部） (%) |
| MatMicroBench · Terminus-2 | Claude Opus 5, **53.38** | 综合分 (/ 100) |
| MatMicroBench · Harness comparison | GPT 5.5 · Codex, **56.69** | 综合分 (/ 100) |
| PhotoMechBench | GPT-5.5 High · MechCAL, **0.313** | ES-nDCG@3 (/ 1) |
| HALBench | GPT-5.6-Luna med · Codex, **60.6** | 准确率 (%) |
| CatBench | CatPaw, **65.3** | 答案准确率 (%) |
| AlienLab | GPT-6.3-Astra, **80.2** | 完整通过率 (%) |
| LabAtlas | GPT-6.3 Astra · Codex 0.177.1 · High, **57.8** | 整题完成率 CSR (%) |
| LeanNTBench | GPT-6.1 Sol · Codex · high, **92.41** | 整题验证通过率 (%) |
| BeyondDRC | GPT-6.2-Astra [max], **76.5** | Stress-Win（All-30） (%) |
| Digital Tycho | ChatGPT-6.3-astra + FD-LIJF · max, **87.4539** | 三次均分 (/ 100) |
| AIRBench · Neutral rewrite | GLM-5.2, **2.1** | 距 50% 的偏差 (pp) |
| AIRBench · Acceptance-oriented rewrite | Kimi-K2.6, **52.1** | C/H 偏好率 (%) |
| StatValidBench · Simulation | GPT-5 mini · StatValidAgent, **97.22** | 答案键匹配率 (%) |
| StatValidBench · Public data | Claude Opus 4.7 · StatValidAgent, **95.00** | 答案键匹配率 (%) |
| StatValidBench · Paired six-model study | GPT-5 mini · StatValidAgent, **97.22** | 答案键匹配率 (%) |
| DeltaScience · T1 SEM segmentation | Nano-Banana-2.1, **28.16** | Instance 100×AP50:95 (/ 100) |
| OpenPhysics-Bench · Full | GPT-6.3 Astra · Codex CLI 0.177.3 · persistent, **54.51** | 平均分 (/ 100) |
| OpenPhysics-Bench · Lite | GPT-6.3 Astra · Codex CLI 0.177.3 · persistent, **64.76** | 平均分 (/ 100) |
| Science's Last Exam · Public v0.1 | Claude Opus 5.6, **29.79** | 平均得分 (%) |
| q-devBench | Claude Opus 4.6 · Claude Code, **2.22** | 平均 rubric 分 (/ 4) |
| AgentEDA-Bench | Claude Opus 5.6 · Claude Code medium, **83.57** | 严格通过率 (%) |
| Science Intelligence Index (SII) | GPT-6.3 Astra · Codex, **1112** | SII () |
| MeasureTwin | GPT-6 Astra, **75.5** | 总体 (%) |
| matplotgym | GPT-6 Astra, **58.0** | 平均分 (/ 100) |
| K-Bench 01 | GPT-5.6 Sol, **8.04** | 均分 (/ 10) |
| PhotonBench · 46 tasks | GPT-6.2 Sol, **63.0** | S (%) |
| PhotonBench · matched 31 | GPT-6.3 Astra, **64.5** | S (%) |
| SIRA | GPT-6.1 Sol, **98.2** | 原文推理 (%) |
| CrossPanel | Gemini 3.5 Flash-Lite, **73.40** | 总体 (%) |
| Structured scientific evidence extraction · Global | Gemma 4 31B-it, **51.1** | M2.x F1 (%) |
| Structured scientific evidence extraction · Per-paper | Gemma 4 31B-it, **56.6** | M2.x F1 (%) |
| EurekaBench | Claude Fable 5.1 · Claude Code · xhigh, **29.8** | CS (%) |
| MatViX · T-only | GPT-4o, **58.80** | PNC 成分 F1 (%) |
| MatViX · T+Img | Gemini 1.5 Pro, **56.32** | PNC 成分 F1 (%) |
| SciCurateBench · Classification | LangPoli full · Claude 3.5 Sonnet, **83.16** | F1 (%) |
| SciCurateBench · Retrieval | LangPoli full · Claude 3.5 Sonnet, **69.43** | 元组 F1 (%) |
| VIALS · AA v2 | Gemini 4 Neon (Xhigh), **71.09** | pass³ (%) |
<!-- AUTO-GLANCE:END -->

## FantasticML · AI for Science

[Official leaderboard, By area](https://fantastic-ml.com/leaderboard/) · AI for Science is **6 of the 48** FantasticML tasks. The table below orders the six-task subscore, not the full-suite mean. Configurations use each developer's harness and one run per task. The upstream source counts substitute results from other models where a model declined, so these are not pure unassisted per-model scores. Human SOTA reference on the same six tasks: **15.0**.

| Rank | Model | AI for Science score / 100 |
| ---: | --- | ---: |
| 1 | Claude Fable 5.2 | 15.8 |
| 2 | Gemini 4 Carbon | 14.9 |
| 3 | Claude Opus 5.5 | 14.7 |
| 4 | Muse Wonder Full | 14.2 |
| 5 | GPT-6.2 Astra | 13.9 |
| 6 | Kimi K3.1 Pro | 12.9 |
| 7 | Qwen4-Max | 11.0 |

## DeltaScience · v1.1

[官方固定 README · 2026-12-24](https://github.com/deepmodeling/DeltaScience/blob/4975fc25384ce4c4ca32a5714f651d7a7a431007/README.md) · 120 私有题（65+55）×5 · 13 配置 · sorted by **120 题均分** (higher is better).

> 题级五次均分再宏平均；95% CI 为 task bootstrap，原65/新55子集分单列。超时、拒绝、框架错误为零。作者称 7,700+ 计分运行。缓存成本为每题中位美元，低值优。当前只展示 v1.1；旧版本留在来源记录。

| Rank | Model / system | 120 题均分 (/ 100) | 原65题均分 (/ 100) | 新55题均分 (/ 100) | Pass@1 (%) | Pass@5 (%) | 5 次全通过 (%) | 缓存成本中位数 (USD) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6.3 Astra + Codex | 57.8 ([50.2, 65.5]) | 64.6 | 49.8 | 57.0 | 65.0 | 50.0 | 10.94 |
| 2 | GPT-6.2 Astra + Codex | 52.9 ([45.6, 60.3]) | 61.3 | 43.0 | 49.8 | 59.2 | 40.0 | 7.19 |
| 3 | GPT-6.2 Sol + Codex | 47.0 ([39.8, 54.1]) | 56.0 | 36.4 | 41.9 | 51.7 | 32.5 | 1.99 |
| 4 | Kimi K3.2 Flash + Kimi Code | 38.4 ([31.6, 45.3]) | 50.4 | 24.3 | 35.8 | 51.7 | 22.5 | 1.75 |
| 5 | DeepSeek V4.1 Flash 1214 + DSH | 32.5 ([26.1, 39.2]) | 45.2 | 17.5 | 27.8 | 43.3 | 15.0 | 0.60 |
| 6 | Qwen4-Max + Qoder | 30.3 ([24.1, 36.9]) | 44.0 | 14.2 | 24.0 | 39.2 | 12.5 | 3.96 |
| 7 | Kimi K3.1 Pro + Kimi Code | 30.2 ([24.2, 36.4]) | 40.5 | 17.9 | 23.8 | 40.0 | 11.7 | 9.42 |
| 8 | HY4 + DSH | 27.9 ([21.9, 34.0]) | 38.3 | 15.6 | 20.2 | 38.3 | 9.2 | 1.42 |
| 9 | GLM 5.4 + ZCode | 27.8 ([22.0, 33.8]) | 40.3 | 13.0 | 24.2 | 40.8 | 10.0 | 10.66 |
| 10 | Coze 2.2 Turbo + TRAE | 27.4 ([22.0, 33.0]) | 36.7 | 16.4 | 23.3 | 39.2 | 7.5 | 1.76 |
| 11 | Doubao Seed 2.2 Turbo + TRAE | 18.7 ([14.2, 23.8]) | 27.4 | 8.5 | 14.8 | 30.0 | 4.2 | 1.31 |
| 12 | MiMo V2.6 Pro + MiMo Code | 12.9 ([9.2, 17.1]) | 20.5 | 4.0 | 6.5 | 14.2 | 2.5 | 1.09 |
| 13 | Doubao Seed 2.1 Pro + TRAE | 12.4 ([8.8, 16.2]) | 19.8 | 3.6 | 6.8 | 18.3 | 0.8 | 4.65 |

## SCI-AGENT-EXAM

[Paper v1, Table 3](https://arxiv.org/html/2610.32441v1) · 120 tasks, Claude Code harness at high effort. The final score combines executable checks and LLM-judged written output. Uncertainty is standard error, not a 95% interval. The right column averages each task’s fraction of runs scoring at least 0.95, weighting tasks equally; it is not a pass count out of 120. The figures also match the [authors’ pinned leaderboard data](https://github.com/SKYLENAGE-AI/Sci-Agent-Exam/blob/81f29be06ad155ce41ac4aa4f671594674ae6836/leaderboard/data/leaderboard.json).

| Rank | Model | Final / 100 (± SE) | Pass@0.95 |
| ---: | --- | ---: | ---: |
| 1 | GPT-6 Astra | 80.9 ± 1.7 | 26.0% |
| 2 | Claude Fable 5 | 67.3 ± 2.0 | 9.7% |
| 3 | Claude Opus 5 | 64.2 ± 2.1 | 10.5% |
| 4 | Qwen3.8 Max | 62.7 ± 1.7 | 7.4% |
| 5 | Kimi K3 | 62.6 ± 1.7 | 6.1% |
| 6 | GPT-5.6 Sol | 59.6 ± 1.8 | 6.9% |
| 7 | Claude Opus 4.8 | 57.1 ± 1.7 | 3.2% |
| 8 | GLM-5.3 | 55.9 ± 2.1 | 5.3% |
| 9 | Grok-4.6 | 52.4 ± 2.4 | 3.1% |
| 10 | DeepSeek-V4-Pro | 50.9 ± 1.6 | 1.9% |

## STEMBench120

[Ulam official audit](https://www.ulam.ai/stembench) · v1.0.0 · 28 October 2026. Eleven runs on 120 tasks across six domains, 20 tasks per domain. No full-target successes. Values are progress scores out of 4, not percentages. Codex and API are different settings; the full-run mean counts unusable responses as zero. The separate public STEMBench-small is not scored here.

| Configuration | Setting | Overall (all responses) | Biology | Chemistry | Physics | Astronomy | Earth science | Engineering | Usable / 120 | Usable responses only |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-6 Astra xhigh | Codex | 2.809 | 2.709 | 2.777 | 3.025 | 2.723 | 2.726 | 2.894 | 120 | 2.809 |
| GPT-6.1 Sol | Codex | 2.759 | 2.656 | 2.730 | 2.986 | 2.692 | 2.676 | 2.811 | 120 | 2.759 |
| Muse Wonder | API | 2.683 | 2.615 | 2.703 | 2.714 | 2.647 | 2.659 | 2.759 | 120 | 2.683 |
| Claude Opus 5.5 | API | 2.621 | 1.865 | 2.666 | 2.808 | 2.759 | 2.760 | 2.872 | 113 | 2.784 |
| Hy4 Preview | API | 2.586 | 2.587 | 2.611 | 2.521 | 2.583 | 2.598 | 2.615 | 120 | 2.586 |
| DeepSeek V4.1 Flash 1017 | API | 2.538 | 2.559 | 2.686 | 2.121 | 2.687 | 2.688 | 2.486 | 114 | 2.671 |
| Mistral Large 4 | API | 2.501 | 2.459 | 2.432 | 2.431 | 2.597 | 2.486 | 2.602 | 118 | 2.543 |
| DeepSeek V4.1 Flash | API | 2.491 | 2.546 | 2.462 | 2.202 | 2.602 | 2.594 | 2.538 | 117 | 2.554 |
| Gemini 4 Argon | API | 2.444 | 2.348 | 2.336 | 2.083 | 2.778 | 2.647 | 2.471 | 105 | 2.793 |
| Qwen3.8-27B NVFP4 | API | 2.314 | 2.289 | 2.517 | 1.788 | 2.400 | 2.516 | 2.376 | 109 | 2.548 |
| MiMo V2.6 Pro | API | 2.172 | 2.533 | 2.498 | 0.983 | 2.223 | 2.623 | 2.172 | 100 | 2.606 |

## RxnExBench · standard inference

[Findings of EMNLP paper, Table 3 (PDF)](https://aclanthology.org/2026.findings-emnlp.628.pdf#page=7) · All difficulty levels, **266 figures**. F1 varies by exact-match criterion; rank here is by the strictest criterion (C3), with displayed-score ties preserved. C1 has a different leader: GPT-5.5. Oracle-MolRec results use additional ground-truth information and are not mixed into this table.

| Rank (C3) | Model | C1 F1 | C2 F1 | C3 F1 |
| ---: | --- | ---: | ---: | ---: |
| 1 | Gemini 3.1 Pro | 19.47% | 9.57% | 8.86% |
| 2 | GPT-5.5 | 23.16% | 9.16% | 6.81% |
| 3 | Doubao Seed 2.0 Pro | 19.81% | 6.59% | 5.35% |
| 4 | GLM-5V Turbo | 5.08% | 1.92% | 1.80% |
| 5 | Claude Opus 4.6 | 2.52% | 1.08% | 0.94% |
| 6 | Llama 4 Maverick | 2.27% | 0.86% | 0.86% |
| 7= | Intern-S1 | 2.88% | 0.06% | 0.06% |
| 7= | Qwen3-VL-235B | 1.68% | 0.26% | 0.06% |
| 9 | GPT-4o | 0.09% | 0.00% | 0.00% |

## FrontierScience

[OpenAI official page, chart data](https://openai.com/index/frontierscience/) · Olympiad: 100 questions; Research: 60 research subtasks. Values are read from the chart data embedded in the page and rounded to one decimal; the headline figures (GPT-5.2 77% / 25%) match the [paper](https://arxiv.org/abs/2601.21165). Per the paper's Figure 6 caption, Olympiad scores average 20 independent trials, and Research scores average 30 trials with at least 7/10 rubric points counted as correct. The paper also includes models, such as GPT-5, that are not in this table. Ordered by Olympiad.

| Rank | Model | Olympiad % | Research % |
| ---: | --- | ---: | ---: |
| 1 | GPT-5.2 | 77.1 | 25.2 |
| 2 | Gemini 3 Pro | 76.1 | 12.4 |
| 3 | Claude Opus 4.5 | 71.4 | 17.5 |
| 4 | Grok 4 | 66.2 | 15.9 |
| 5 | OpenAI o3 | 62.9 | 14.1 |
| 6 | OpenAI o4-mini | 61.7 | 8.3 |
| 7 | OpenAI o1 | 42.5 | 3.2 |
| 8 | GPT-4o | 12.3 | 0.4 |

## PaperBench

[Official repository leaderboard](https://github.com/openai/preparedness/blob/main/project/paperbench/README.md) · 20 ICML 2024 papers, 3 runs per entry, all results dated 2025-04-02. They match Tables 4–5 of the [paper](https://arxiv.org/abs/2504.01848). BasicAgent and IterativeAgent are two scaffolds, so the same model scores differently under each. ± is one standard error of the mean over the 3 runs. The PaperBench Code-Dev variant is not included.

| Rank | Agent | Replication score % |
| ---: | --- | ---: |
| 1 | IterativeAgent o1-high (36h limit) | 26.0 ± 0.3 |
| 2 | IterativeAgent o1-high (24h limit) | 24.4 ± 0.7 |
| 3 | BasicAgent claude-3.5-sonnet | 21.0 ± 0.8 |
| 4 | IterativeAgent claude-3.5-sonnet | 16.1 ± 0.1 |
| 5 | BasicAgent o1-high | 13.2 ± 0.3 |
| 6 | IterativeAgent o3-mini-high | 8.5 ± 0.8 |
| 7 | BasicAgent deepseek-r1 | 6.0 ± 0.3 |
| 8 | BasicAgent gpt-4o | 4.1 ± 0.1 |
| 9 | BasicAgent gemini-2.0-flash | 3.2 ± 0.2 |
| 10 | BasicAgent o3-mini-high | 2.6 ± 0.2 |

## SciCode

[Official leaderboard](https://scicode-bench.github.io/leaderboard/) · 20 models, in the page's own order: main-problem resolve rate first, with subproblems breaking ties (rows tie only when both match; the website uses the same rule). The page does not state whether background notes were provided and does not include newer models, so treat it as a historical snapshot.

| Rank | Model | Main problem % | Subproblem % |
| ---: | --- | ---: | ---: |
| 1 | OpenAI o3-mini-low | 10.8 | 33.3 |
| 2 | OpenAI o3-mini-high | 9.2 | 34.4 |
| 3 | OpenAI o3-mini-medium | 9.2 | 33.0 |
| 4 | OpenAI o1-preview | 7.7 | 28.5 |
| 5 | Deepseek-R1 | 4.6 | 28.5 |
| 6 | Claude3.5-Sonnet | 4.6 | 26.0 |
| 7 | Claude3.5-Sonnet (new) | 4.6 | 25.3 |
| 8 | Deepseek-v3 | 3.1 | 23.7 |
| 9 | Deepseek-Coder-v2 | 3.1 | 21.2 |
| 10 | GPT-4o | 1.5 | 25.0 |
| 11 | GPT-4-Turbo | 1.5 | 22.9 |
| 12 | OpenAI o1-mini | 1.5 | 22.2 |
| 13 | Gemini 1.5 Pro | 1.5 | 21.9 |
| 14 | Claude3-Opus | 1.5 | 21.5 |
| 15 | Llama-3.1-405B-Chat | 1.5 | 19.8 |
| 16 | Claude3-Sonnet | 1.5 | 17.0 |
| 16 | Qwen2-72B-Instruct | 1.5 | 17.0 |
| 18 | Llama-3.1-70B-Chat | 0.0 | 17.0 |
| 19 | Mixtral-8x22B-Instruct | 0.0 | 16.3 |
| 20 | Llama-3-70B-Chat | 0.0 | 14.6 |

## SEE (Science Edge Evaluation)

[Paper v2, Table S8](https://arxiv.org/html/2608.06931v2) · 28 multimodal models, standard no-tool evaluation with images. The full set has 1,116 questions; the public subset is the 1,049 released questions. An asterisk marks Claude runs where refusals or safety-filtered non-responses count as incorrect, including 500 refusals for Opus 5.5 (Max). The authors' repository has later additions; this table keeps the paper's fixed snapshot.

| Rank | Model | Full set % | Public subset % |
| ---: | --- | ---: | ---: |
| 1 | Gemini 4 Argon | 54.9 | 54.4 |
| 2 | GPT-6 Astra (Max) | 53.7 | 52.9 |
| 3 | GPT-6.1 Sol (Max) | 53.2 | 52.3 |
| 4 | GPT-5.6-Sol (Max) | 48.7 | 48.0 |
| 5 | Gemini 3.1 Pro | 45.2 | 45.6 |
| 6 | Claude Opus 5 (Max)\* | 44.4 | 44.3 |
| 7 | Kimi K3.1 Pro | 44.2 | 43.6 |
| 8 | Qwen3.8-Max | 41.8 | 41.8 |
| 9 | GPT-5.5 (xhigh) | 41.3 | 41.3 |
| 10 | Kimi K3 | 38.7 | 38.4 |
| 11 | Gemini 3.5 Flash | 38.6 | 39.1 |
| 12 | Grok 4.7 | 37.0 | 37.3 |
| 13 | Qwen3.8 Flash | 36.6 | 36.5 |
| 14 | Claude Opus 4.8 (Max)\* | 36.4 | 35.9 |
| 15 | DeepSeek V4.1 Flash 1017 | 34.9 | 34.4 |
| 16 | Seed2.1 Pro | 33.8 | 33.4 |
| 17 | Intern-S2 | 32.8 | 32.9 |
| 18 | Qwen3.7-Plus | 32.7 | 33.0 |
| 19 | Claude Opus 5.5 (Max)\* | 30.6 | 31.4 |
| 20 | Intern-S2 Preview-397B | 29.0 | 28.8 |
| 21 | Seed2.0 Pro | 28.2 | 28.4 |
| 22 | MiniMax-M3 | 28.1 | 28.8 |
| 23 | Kimi K2.6 | 25.6 | 25.4 |
| 24 | MiMo V2.6 Pro | 25.3 | 25.6 |
| 25 | GLM-5V-Turbo | 23.2 | 23.4 |
| 26 | Intern-S2 Preview-35B | 22.0 | 22.3 |
| 27 | MiMo-V2.5 | 17.6 | 17.6 |
| 28 | Intern-S1 Pro | 16.3 | 16.5 |

## PhysClosureBench

[Paper v1, Table 12](https://arxiv.org/html/2610.21767v1) · 50 expert-verified physics research tasks, 3 independent runs per model. Atomic Score (0–10) measures local accomplishment; RC4 means complete research closure. The RC4 rate is over 150 scored attempts. The last two columns count tasks (out of 50) that reach RC4 in at least one run or in all three runs.

| Rank | Model | Mean Atomic Score / 10 | RC4 rate | ≥1 RC4 (tasks) | All 3 RC4 (tasks) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Claude Opus 5 | 6.29 | 32.7% | 50.0% | 18.0% |
| 2 | GPT-5.6 Sol | 5.83 | 22.7% | 40.0% | 10.0% |
| 3 | Kimi K3 | 5.17 | 19.3% | 40.0% | 4.0% |
| 4 | DeepSeek-V4.1-Flash | 4.50 | 10.7% | 24.0% | 0.0% |
| 5 | Qwen3.8-Max | 3.46 | 7.3% | 14.0% | 2.0% |
| 6 | GLM-5.3-Flash | 3.28 | 5.3% | 12.0% | 0.0% |
| 7 | Gemini 3.1 Pro | 2.85 | 0.7% | 2.0% | 0.0% |

## ResearchClawBench

[Paper v5, Table 5](https://arxiv.org/html/2606.07591v5) · 40 tasks across 10 domains. The score is out of 100; **50 means target-paper-level re-discovery** and higher scores go beyond the target paper. Following Table 5, the systems are split into two groups ranked separately: autonomous research agents (underlying model in brackets) and standalone LLMs run through ResearchHarness. They are different classes of system, so ranks are not comparable across groups. The official site lists later submissions; this table keeps the paper snapshot.

| Rank | System | Overall / 100 |
| ---: | --- | ---: |
| | **Autonomous agents (underlying model in brackets)** | |
| 1 | Claude Code (Claude-Opus-4.6) | 21.5 |
| 2 | EvoScientist v0.1.1 (GPT-5.4) | 18.8 |
| 3 | Codex CLI (GPT-5.4) | 18.4 |
| 4 | OpenClaw (GPT-5.4) | 16.6 |
| 5 | ResearchClaw (GPT-5.4) | 16.3 |
| 6 | EvoScientist v0.0.4 (GPT-5.4) | 15.5 |
| 7 | ARIS Codex (Codex/GPT-5.4) | 13.6 |
| 8 | Nanobot (GPT-5.4) | 12.8 |
| | **LLMs evaluated via ResearchHarness** | |
| 1 | Claude-Opus-4.7 · ResearchHarness | 20.7 |
| 2 | Claude-Opus-4.6 · ResearchHarness | 19.9 |
| 3 | Qwen3.7-Max · ResearchHarness | 18.7 |
| 4 | GLM-5.1 · ResearchHarness | 18.2 |
| 5 | Qwen3.6-Plus · ResearchHarness | 18.0 |
| 5 | Kimi-K2.6 · ResearchHarness | 18.0 |
| 7 | Gemini-3.5-Flash · ResearchHarness | 17.9 |
| 8 | DeepSeek-V4-Pro · ResearchHarness | 17.1 |
| 9 | GPT-5.5 · ResearchHarness | 17.0 |
| 10 | MiMo-V2.5 · ResearchHarness | 16.9 |
| 11 | MiMo-V2-Pro · ResearchHarness | 15.3 |
| 11 | GPT-5.4 · ResearchHarness | 15.3 |
| 13 | Qwen3.5-397B-A17B · ResearchHarness | 14.2 |
| 14 | Kimi-K2.5 · ResearchHarness | 14.0 |
| 15 | Grok-4.1 · ResearchHarness | 13.5 |
| 16 | Gemini-3.1-Pro · ResearchHarness | 13.3 |
| 17 | Grok-4.3 · ResearchHarness | 12.4 |

## SGI-Bench

[Paper v1, Table 5](https://arxiv.org/html/2512.16969v1) · Each task uses the paper's strictest metric: exact match for deep research, PassAll@5 for dry experiments and multiple-choice accuracy for experimental reasoning. Idea generation and wet experiments use their own sub-metric averages. SGI-Score is the average of the five. Seven models with a missing entry or an asterisk (mixed model versions) are left out: DeepSeek-V3.2, DeepSeek-R1, Kimi-k2, Qwen3-235B-A22B, Qwen3-Max, Qwen3-8B and Grok-3.

| Rank | Model | Deep research | Idea gen. | Dry exp. | Wet exp. | Exp. reasoning | SGI-Score |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-3-Pro | 18.48 | 39.68 | 36.64 | 32.45 | 41.92 | 33.83 |
| 2 | Claude-Sonnet-4.5 | 13.84 | 43.20 | 35.79 | 30.15 | 37.80 | 32.16 |
| 3 | GPT-4.1 | 11.32 | 36.49 | 34.32 | 36.63 | 38.49 | 31.45 |
| 4 | GPT-5.2-Pro | 15.72 | 55.03 | 28.04 | 17.50 | 39.18 | 31.09 |
| 5 | GPT-5 | 14.47 | 55.40 | 29.89 | 16.31 | 38.14 | 30.84 |
| 6 | o3 | 12.89 | 46.07 | 31.73 | 30.04 | 32.65 | 30.68 |
| 7 | Claude-Opus-4.1 | 12.93 | 40.29 | 34.69 | 25.38 | 38.83 | 30.42 |
| 8 | o4-mini | 11.95 | 40.78 | 35.79 | 28.86 | 33.33 | 30.14 |
| 9 | GPT-5.1 | 11.64 | 47.12 | 31.00 | 22.77 | 34.02 | 29.31 |
| 10 | Grok-4 | 13.31 | 37.12 | 33.71 | 29.01 | 30.24 | 28.68 |
| 11 | Qwen3-VL-235B-A22B | 11.97 | 39.28 | 28.41 | 30.30 | 31.62 | 28.32 |
| 12 | Gemini-2.5-Pro | 15.09 | 39.95 | 22.51 | 22.05 | 41.24 | 28.17 |
| 13 | Intern-S1 | 15.74 | 38.09 | 28.79 | 29.02 | 28.87 | 28.10 |
| 14 | GPT-4o | 7.86 | 35.95 | 26.94 | 31.31 | 32.30 | 26.87 |
| 15 | Gemini-2.5-Flash | 10.69 | 39.13 | 21.03 | 18.55 | 34.36 | 24.75 |
| 16 | Llama-4-Scout | 7.86 | 29.72 | 20.37 | 21.66 | 25.77 | 21.08 |
| 17 | Intern-S1-mini | 11.06 | 36.04 | 16.97 | 12.42 | 16.84 | 18.67 |

## PhiLiveBench

[Paper v1, Table 3](https://arxiv.org/html/2612.03735v1#S3.T3) · 261 Earth observation tasks and 12 configurations; numeric outcomes averaged over three judge runs. Scores are on 0–2, not pass rates. Trace metrics are separate.

| Candidate | Overall outcome | Agent-as-judge | Rubric | Numerical | Deterministic |
| --- | --- | --- | --- | --- | --- |
| DeepSeek-V4-Flash-Vision-Exp-multi | 0.856 | 1.196 | 0.740 | 0.424 | 0.404 |
| Qwen3.6-27B | 0.790 | 1.021 | 0.823 | 0.138 | 0.386 |
| Mistral-Small-4 | 0.717 | 1.056 | 0.581 | 0.235 | 0.281 |
| MiMo-V2.6-Flash-multi | 0.699 | 1.042 | 0.536 | 0.212 | 0.456 |
| Mistral-Large | 0.650 | 0.963 | 0.540 | 0.091 | 0.263 |
| GLM-5.3-Flash-OR | 0.618 | 1.119 | 0.283 | 0.183 | 0.316 |
| EVE-Instruct-multi | 0.545 | 0.762 | 0.499 | 0.069 | 0.333 |
| Mistral-Small-3.2-single | 0.464 | 0.619 | 0.419 | 0.295 | 0.193 |
| EVE-Instruct-single | 0.361 | 0.672 | 0.075 | 0.273 | 0.105 |
| Qwen3-8B | 0.342 | 0.540 | 0.259 | 0.091 | 0.175 |
| Mistral-Small-3.2-multi | 0.290 | 0.394 | 0.275 | 0.036 | 0.105 |
| OpenEarthAgent | 0.187 | 0.405 | 0.006 | 0.000 | 0.105 |

## AI4Sci-Bench

[官方成绩及配置图 · 2026-12-23](https://huggingface.co/datasets/ScaleAI/AI4SCI-bench#results) · 100 项 · 14 个已核实配置 · 每任务 3 次尝试 · sorted by **单次通过率** (higher is better).

> 保留可核实框架的 14 个全量评测配置。12/23 作者将部分超时但 verifier 通过的尝试计入，旧严格限时结果不能混排；Opus 5.6 名义配置有 fallback，数量未公布。单次分母 300，其余 100；72 项发布包非全量。Argon/GLM 等框架未核实不猜。

| Rank | Model / system | 单次通过率 (%) | 三次至少通过一次 (%) | 三次全通过 (%) |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-6.3 Astra · Codex CLI · Max | 34.0 (102 / 300) | 47 | 22 |
| 2 | Claude Opus 5.6 · Claude Code · Max | 32.7 (98 / 300) | 47 | 21 |
| 3 | GPT-6.3 Astra · Codex CLI · High | 30.0 (90 / 300) | 42 | 19 |
| 4 | Claude Opus 5.6 · Claude Code · High | 29.3 (88 / 300) | 44 | 19 |
| 5 | GPT-6.2 Astra · Codex CLI · Max | 24.3 (73 / 300) | 33 | 16 |
| 5 | GPT-6.2 Astra · Codex CLI · High | 24.3 (73 / 300) | 35 | 14 |
| 7 | Claude Fable 5.2 · Claude Code · Max | 20.3 (61 / 300) | 39 | 5 |
| 8 | Claude Fable 5.2 · Claude Code · High | 16.7 (50 / 300) | 33 | 5 |
| 9 | Gemini 4 Neon · Gemini CLI · xHigh | 14.3 (43 / 300) | 23 | 6 |
| 10 | Gemini 4 Neon · Gemini CLI · High | 12.7 (38 / 300) | 25 | 3 |
| 11 | Gemini 4 Carbon · Antigravity · High | 11.7 (35 / 300) | 25 | 1 |
| 12 | Claude Opus 5.5 · Claude Code · High | 7.3 (22 / 300) | 20 | 0 |
| 13 | GPT-6 Astra · Codex CLI · High | 5.7 (17 / 300) | 16 | 0 |
| 14 | Claude Fable 5.1 · Claude Code · High | 3.7 (11 / 300) | 11 | 0 |

<!-- AUTO-LEADERBOARDS:BEGIN -->
## More benchmarks (author-reported snapshots)

Each table below is copied from the official paper table, leaderboard or page linked in its heading. Notes (in Chinese, mirrored from the website) record the evaluation setup and any rows left out.

### AnewDesignBench

[Anew Labs 官方博客 · 作者自评（私有集）](https://anewbt.com/blog/anewdesignbench/) · 作者自评 · 50 题私有集 · 4 种分子模态 · sorted by **总通过率** (higher is better).

> 这些分数是作者（Anew Labs）在其 50 题私有评测集上自行测得的结果，不是公开 10 题示例集上的成绩，也不是本项目复跑，外部无法独立复现。数值取自官方博客正文明确写出的总体计算通过率（不是从图 3 读数）。共 350 次正式运行，7 次终止性拒答不计入（有效样本 343/350）。

| Rank | Model / system | 总通过率 % |
| ---: | --- | ---: |
| 1 | Gemini 4 Neon | 33.3 |
| 2 | GPT-6 Astra | 27.1 |
| 3 | Claude Opus 5 | 10.6 |
| 4 | DeepSeek V4.1 | 8.0 |
| 5 | Kimi K3.1 Pro | 6.0 |
| 5 | Qwen4 Max | 6.0 |
| 7 | HY4 | 0.0 |

### CURIE

[论文 v2 · 表 5](https://arxiv.org/html/2503.13517v2) · 6 类任务 · 零样本 · sorted by **DFT** (higher is better).

> 取论文表 5 中作者提出的 GPT-4o LMScore（0–1，越高越好），各列是不同任务：DFT 为 3 个 DFT 子任务的均值，MPV、HFD、HFE、QECC、GEO 各为一项任务。同表的 ROUGE-L 没有收录。任务之间不可直接相加。

| Rank | Model / system | DFT (/ 1) | MPV (/ 1) | HFD (/ 1) | HFE (/ 1) | QECC (/ 1) | GEO (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini 1.5 Flash | 0.13 | 0.43 | 0.21 | 0.39 | 0.22 | 0.29 |
| 2 | GPT-4o | 0.12 | 0.25 | 0.06 | 0.47 | 0.16 | 0.30 |
| 2 | Gemini 1.5 Pro | 0.12 | 0.41 | 0.14 | 0.33 | 0.23 | 0.30 |
| 4 | Claude 3 (Opus) | 0.11 | 0.34 | 0.13 | 0.50 | 0.18 | 0.24 |
| 5 | Mixtral | 0.08 | 0.18 | 0.05 | 0.11 | 0.06 | 0.19 |
| 6 | Command-R + + | 0.06 | 0.37 | 0.17 | 0.31 | 0.16 | 0.15 |
| 6 | Gemini 1.0 Pro | 0.06 | 0.30 | 0.02 | 0.10 | 0.05 | 0.18 |
| 8 | LongLLaMa | 0.02 | 0.06 | 0.01 | 0.00 | 0.01 | 0.00 |

### AIRS-Bench

[官方仓库 · 排行榜](https://github.com/facebookresearch/airs-bench#leaderboard) · 20 个任务 · 每智能体 10–20 个种子 · sorted by **平均归一化得分** (higher is better).

> 取自官方 README 的 Leaderboard，全部日期为 2026-02-16。分数是平均归一化得分（0–1）；Greedy、MLGym、One-Shot 是不同的智能体脚手架，后面是底层模型。One-Shot 用 20 个种子，其余用 10 个。± 按 README 原样照录，README 没写明是标准误还是置信区间。

| Rank | Model / system | 平均归一化得分 (/ 1) |
| ---: | --- | ---: |
| 1 | Greedy gpt-oss-120b | 0.402 ± 0.031 |
| 2 | Greedy gpt-oss-20b | 0.400 ± 0.032 |
| 3 | Greedy o3-mini | 0.391 ± 0.022 |
| 4 | Greedy GPT-4o | 0.309 ± 0.028 |
| 5 | MLGym CWM | 0.302 ± 0.026 |
| 6 | Greedy CWM | 0.287 ± 0.026 |
| 7 | Greedy Devstral | 0.179 ± 0.021 |
| 8 | MLGym GPT-4o | 0.178 ± 0.025 |
| 9 | One-Shot o3-mini | 0.171 ± 0.017 |
| 10 | One-Shot gpt-oss-120b | 0.161 ± 0.020 |
| 11 | One-Shot gpt-oss-20b | 0.077 ± 0.019 |
| 12 | One-Shot GPT-4o | 0.057 ± 0.015 |
| 13 | One-Shot CWM | 0.041 ± 0.011 |
| 14 | One-Shot Devstral | 0.018 ± 0.009 |

### MLGym

[论文 v1 · 表 4](https://arxiv.org/html/2502.14499v1) · 5 个模型 · AUP@4 · sorted by **最佳提交 AUP@4** (higher is better).

> AUP@4 是性能曲线下面积指标，不是百分比，也没有 100 分上限，数值越高越好。两列分别是最佳尝试和最佳提交的 AUP@4。

| Rank | Model / system | 最佳提交 AUP@4 (AUP) | 最佳尝试 AUP@4 (AUP) |
| ---: | --- | ---: | ---: |
| 1 | OpenAI O1 | 1.176 | 1.150 |
| 2 | Claude-3.5-Sonnet | 1.135 | 1.142 |
| 3 | Gemini-1.5-Pro | 1.125 | 1.140 |
| 4 | Llama3.1-405b-instruct | 1.039 | 1.015 |
| 5 | GPT-4o | 1.029 | 1.000 |

### AstaBench

[论文 v2 · 表 4（PDF）](https://arxiv.org/pdf/2510.21652v2) · 4 类任务 · 能完成全部任务的 8 个智能体 · sorted by **总分** (higher is better).

> 取自论文表 4（ICLR 2026 版 PDF），只含能完成全部任务的智能体，更多结果见论文表 11。数值是各基准统计量的宏平均，论文省略了置信区间。行名是“智能体（底层模型）”，Asta v0 混用多个模型。

| Rank | Model / system | 总分 (/ 100) | 文献理解 (/ 100) | 代码执行 (/ 100) | 数据分析 (/ 100) | 端到端发现 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Asta v0 (mixture) | 53.0 | 62.2 | 47.6 | 33.2 | 68.8 |
| 2 | ReAct (gpt-5) | 44.0 | 54.6 | 55.0 | 30.5 | 36.1 |
| 3 | ReAct (o3) | 39.4 | 46.8 | 49.3 | 33.7 | 28.0 |
| 4 | Smolagents Coder (claude-sonnet-4) | 38.1 | 42.7 | 39.6 | 28.8 | 41.5 |
| 5 | Smolagents Coder (gpt-5) | 37.5 | 46.0 | 30.9 | 26.7 | 46.5 |
| 6 | ReAct (gpt-5-mini) | 31.6 | 36.5 | 50.5 | 26.9 | 12.6 |
| 7 | ReAct (claude-3-5-haiku) | 21.9 | 36.2 | 22.4 | 24.3 | 4.6 |
| 8 | Smolagents Coder (llama-4-scout) | 11.1 | 20.0 | 3.6 | 20.2 | 0.5 |

### DiscoveryWorld

[论文 v2 · 表 4](https://arxiv.org/html/2406.06769v2) · 24 个任务 · 3 个智能体 · sorted by **Normal 完成率** (higher is better).

> 三个基线智能体的底层模型都是 GPT-4o，所以这里比较的是智能体框架，不是模型。数值取论文表 4 底部各难度的平均任务完成率（0–1）；同表另有过程分和知识发现分，未收录。

| Rank | Model / system | Easy 完成率 (/ 1) | Normal 完成率 (/ 1) | Challenge 完成率 (/ 1) |
| ---: | --- | ---: | ---: | ---: |
| 1 | Hypothesizer (GPT-4o) | 0.28 | 0.23 | 0.08 |
| 2 | ReACT (GPT-4o) | 0.38 | 0.18 | 0.18 |
| 2 | Plan+Execute (GPT-4o) | 0.18 | 0.18 | 0.15 |

### SciArena

[论文 v2 · 表 2（PDF）](https://arxiv.org/pdf/2507.01001v2) · 社区投票 · 38 个模型 · sorted by **总 Elo** (higher is better).

> Elo 分来自研究者两两投票，截止 2026-01-11，只收录至少 100 场对战的模型。Elo 是相对评分，没有满分。各学科 Elo 分别估计，不能互相加减。

| Rank | Model / system | 总 Elo (Elo) | 自然科学 (Elo) | 医疗健康 (Elo) | 人文社科 (Elo) | 工程 (Elo) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | o3 | 1151.4 | 1185.1 | 1153.6 | 1117.9 | 1176.7 |
| 2 | Claude-4.1-Opus | 1126.4 | 1155.3 | 1071.7 | 1173.3 | 1138.0 |
| 3 | GPT-5 | 1122.5 | 1110.5 | 1121.7 | 1112.4 | 1133.5 |
| 4 | Gemini-3-Pro-Preview | 1086.3 | 1063.8 | 1162.2 | 1111.4 | 1082.4 |
| 5 | GPT-5.1 | 1079.7 | 1161.0 | 1054.8 | 995.8 | 1077.4 |
| 6 | Claude-4-Opus | 1071.7 | 1000.3 | 1109.3 | 1070.7 | 1084.2 |
| 7 | GPT-5-mini | 1067.1 | 1125.3 | 1093.1 | 1104.6 | 1073.9 |
| 8 | Gemini-2.5-Pro | 1061.3 | 1080.9 | 1103.4 | 996.8 | 1086.0 |
| 9 | Grok-4 | 1044.6 | 1016.5 | 1017.4 | 1044.8 | 1056.9 |
| 10 | Deepseek-R1-0528 | 1041.8 | 1035.9 | 1045.1 | 1031.6 | 1058.8 |
| 11 | GPT-OSS-120B | 1036.5 | 1011.0 | 1093.6 | 1007.3 | 1041.7 |
| 12 | Qwen3-235B-A22B-Thinking-2507 | 1036.3 | 1116.4 | 1014.4 | 1004.4 | 1030.5 |
| 13 | o4-mini | 1028.6 | 971.5 | 1063.2 | 981.3 | 1056.0 |
| 14 | Claude-4-Sonnet | 1025.2 | 1030.0 | 1024.0 | 1021.9 | 1030.9 |
| 15 | Qwen3-235B-A22B-2507 | 1020.5 | 1006.1 | 1035.6 | 1090.9 | 1023.5 |
| 16 | GPT-4.1 | 1018.6 | 960.2 | 1009.4 | 1030.7 | 1031.4 |
| 17 | GPT-4.1-mini | 1014.6 | 999.4 | 1024.0 | 967.8 | 1031.9 |
| 18 | Qwen3-30B-A3B-Instruct-2507 | 1010.2 | 994.1 | 936.3 | 945.7 | 1007.8 |
| 19 | Gemini-2.5-Pro-Preview | 1009.7 | 965.9 | 1059.1 | 988.1 | 975.4 |
| 20 | GLM-4.5 | 1006.9 | 1011.4 | 999.6 | 968.2 | 1025.5 |
| 20 | Deepseek-R1 | 1006.9 | 1020.7 | 1010.7 | 976.7 | 1032.1 |
| 22 | Deepseek-V3 | 1003.5 | 1010.5 | 1018.3 | 1013.9 | 988.2 |
| 23 | Qwen3-235B-A22B | 1002.6 | 1002.1 | 1000.0 | 969.8 | 995.8 |
| 24 | Kimi-K2 | 1001.9 | 934.7 | 1045.4 | 989.1 | 1007.8 |
| 25 | Grok-3 | 989.3 | 935.0 | 980.7 | 1000.4 | 993.3 |
| 26 | QwQ-32B | 977.5 | 980.0 | 987.9 | 952.0 | 979.7 |
| 27 | Claude-3-7-Sonnet | 966.4 | 1006.4 | 930.3 | 966.1 | 973.0 |
| 28 | Gemini-2.5-Flash | 966.0 | 982.8 | 940.0 | 972.0 | 966.4 |
| 29 | Olmo-3.1-32B-Instruct | 963.6 | 844.2 | 963.4 | 927.5 | 1039.2 |
| 30 | Qwen3-32B | 962.7 | 968.8 | 942.8 | 953.7 | 936.8 |
| 31 | Gemini-2.5-Flash-Preview | 932.8 | 885.6 | 904.6 | 978.7 | 917.2 |
| 32 | GPT-OSS-20B | 927.6 | 924.5 | 915.9 | 1000.7 | 919.1 |
| 33 | GPT-5-nano | 902.6 | 965.3 | 926.4 | 898.5 | 892.2 |
| 34 | Mistral-Small-3.1 | 889.8 | 915.8 | 915.1 | 892.8 | 881.4 |
| 35 | Mistral-Medium-3 | 884.8 | 874.8 | 890.8 | 837.6 | 888.5 |
| 36 | Minimax-M1 | 879.9 | 917.6 | 958.0 | 869.0 | 858.6 |
| 37 | Llama-4-Maverick | 844.3 | 831.3 | 872.8 | 888.2 | 801.4 |
| 38 | Llama-4-Scout | 829.8 | 873.8 | 815.3 | 847.6 | 791.3 |

### SciWorkBench

[论文 v1 · 表 4](https://arxiv.org/html/2611.22490v1) · 3 个学科 · 13 个智能体配置 · sorted by **生物** (higher is better).

> 行名是“运行框架 / 模型”。论文按学科分别报告，没有给总分，所以这里只列三个学科列，默认按生物排序。不同框架的结果包含框架本身的影响。

| Rank | Model / system | 生物 (/ 100) | 化学/材料 (/ 100) | 物理 (/ 100) |
| ---: | --- | ---: | ---: | ---: |
| 1 | Codex / GPT-5.6 Sol | 54.46 | 61.18 | 56.17 |
| 2 | Claude Code / Opus 5 | 51.52 | 67.59 | 51.73 |
| 3 | Claude Code / Kimi K3 | 45.71 | 51.69 | 42.01 |
| 4 | Claude Code / Qwen3.8-Max | 44.38 | 51.99 | 57.23 |
| 5 | Claude Code / GLM-5.3-Flash | 43.47 | 52.75 | 43.39 |
| 6 | Codex / GPT-5.5 | 43.15 | 40.82 | 38.21 |
| 7 | Claude Code / Opus 4.8 | 43.10 | 55.78 | 42.76 |
| 8 | Codex / Kimi K3 | 41.15 | 42.20 | 36.61 |
| 9 | Codex / Seed2.1 Pro | 39.52 | 40.54 | 25.50 |
| 10 | Codex / Gemini 3.5 Flash | 36.50 | 39.79 | 35.57 |
| 11 | Claude Code / Seed2.1 Pro | 34.40 | 29.97 | 30.49 |
| 12 | Codex / GLM-5.3-Flash | 34.31 | 32.99 | 28.51 |
| 13 | Claude Code / Gemini 3.5 Flash | 21.22 | 24.77 | 17.50 |

### GPQA

[论文 v1 · 表 6](https://arxiv.org/html/2311.12022v1) · Extended 546 · Main 448 · Diamond 198 题 · sorted by **Diamond** (higher is better).

> 原始论文的基线结果（2023 年），行名是“提示方法 + 模型”，同一模型在不同提示方法下各占一行。默认按 Diamond 子集排序。这是历史快照，不包含之后的新模型。

| Rank | Model / system | Extended % | Main % | Diamond % |
| ---: | --- | ---: | ---: | ---: |
| 1 | Few-Shot GPT-4 | 38.1 | 38.1 | 39.3 |
| 2 | Few-Shot CoT GPT-4 | 38.7 | 39.7 | 38.8 |
| 3 | Zero-Shot CoT GPT-4 | 38.1 | 39.5 | 35.7 |
| 4 | Zero-Shot GPT-4 | 31.3 | 32.1 | 34.2 |
| 5 | Zero-Shot CoT Llama-2-70B-chat | 28.9 | 28.5 | 31.1 |
| 6 | Zero-Shot GPT-3.5-turbo-16k | 30.0 | 29.8 | 30.6 |
| 7 | Few-Shot CoT GPT-3.5-turbo-16k | 28.2 | 28.0 | 29.6 |
| 8 | Few-Shot CoT Llama-2-70B-chat | 30.4 | 29.1 | 28.1 |
| 8 | Zero-Shot CoT GPT-3.5-turbo-16k | 28.4 | 28.9 | 28.1 |
| 10 | GPT-4 with search | 28.2 | 28.7 | 27.6 |
| 11 | Zero-Shot Llama-2-70B-chat | 28.9 | 27.6 | 26.5 |
| 12 | Few-Shot GPT-3.5-turbo-16k | 29.7 | 28.9 | 26.0 |
| 13 | Few-Shot Llama-2-70B-chat | 28.4 | 26.9 | 24.0 |

### LAB-Bench

[论文 v3 · 表 2](https://arxiv.org/html/2407.10362v3) · 7 个模型 · 6 个子任务 · sorted by **LitQA2** (higher is better).

> 准确率（0–1）在公开和私有拆分合并后计算，每个模型跑 3 次取平均。这里只列 6 个单项子任务，DbQA 和 SeqQA 的众多细分没有收录。论文同表另有人类基线（例如 LitQA2 0.70），不参与排名。

| Rank | Model / system | LitQA2 (/ 1) | SuppQA (/ 1) | FigQA (/ 1) | TableQA (/ 1) | ProtocolQA (/ 1) | CloningScenarios (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Meta-Llama-3-70B-Instruct | 0.35 | 0.20 | 0.00 | 0.00 | 0.44 | 0.24 |
| 2 | gpt-4o | 0.27 | 0.13 | 0.29 | 0.71 | 0.53 | 0.28 |
| 2 | claude-3-haiku-20240307 | 0.27 | 0.18 | 0.23 | 0.49 | 0.45 | 0.26 |
| 4 | gpt-4-turbo | 0.12 | 0.06 | 0.25 | 0.54 | 0.37 | 0.09 |
| 5 | gemini-1.5-pro-001 | 0.10 | 0.01 | 0.25 | 0.59 | 0.47 | 0.10 |
| 6 | claude-3-5-sonnet-20240620 | 0.06 | 0.02 | 0.46 | 0.83 | 0.48 | 0.28 |
| 6 | claude-3-opus-20240229 | 0.06 | 0.02 | 0.24 | 0.67 | 0.52 | 0.27 |

### ScienceAgentBench

[论文 v3 · 表 3](https://arxiv.org/html/2410.05080v3) · 3 种框架 · 有无专家知识 · sorted by **SR（无知识）** (higher is better).

> 行名是“模型 · 框架”（Direct Prompting、OpenHands CodeAct、Self-Debug）。SR 为成功率，VER 为程序可执行率；“有知识”表示提供专家知识。o1-preview 会额外生成推理 token。

| Rank | Model / system | SR（无知识） % | SR（有知识） % | VER（无知识） % |
| ---: | --- | ---: | ---: | ---: |
| 1 | OpenAI o1-preview ‡ · Self-Debug | 42.2 | 41.2 | 92.2 |
| 2 | OpenAI o1-preview ‡ · Direct Prompting | 34.3 | 31.4 | 70.6 |
| 3 | Claude-3.5-Sonnet (2024-06-20) · Self-Debug | 32.4 | 34.3 | 92.2 |
| 4 | Mistral-Large-2 (2407) · Self-Debug | 23.5 | 27.5 | 83.3 |
| 5 | GPT-4o (2024-05-13) · Self-Debug | 22.6 | 23.5 | 83.3 |
| 6 | Claude-3.5-Sonnet (2024-06-20) · OpenHands CodeAct | 21.6 | 24.5 | 87.3 |
| 7 | GPT-4o (2024-05-13) · OpenHands CodeAct | 19.6 | 27.5 | 78.4 |
| 8 | Claude-3.5-Sonnet (2024-06-20) · Direct Prompting | 17.7 | 21.6 | 51.0 |
| 9 | Llama-3.1-Instruct-405B · Self-Debug | 14.7 | 13.7 | 78.4 |
| 10 | Mistral-Large-2 (2407) · Direct Prompting | 13.7 | 16.7 | 47.1 |
| 10 | Llama-3.1-Instruct-70B · Self-Debug | 13.7 | 16.7 | 80.4 |
| 12 | GPT-4o (2024-05-13) · Direct Prompting | 11.8 | 10.8 | 52.9 |
| 13 | Mistral-Large-2 (2407) · OpenHands CodeAct | 9.8 | 13.7 | 53.9 |
| 14 | Llama-3.1-Instruct-70B · OpenHands CodeAct | 6.9 | 2.9 | 30.4 |
| 15 | Llama-3.1-Instruct-70B · Direct Prompting | 5.9 | 4.9 | 29.4 |
| 15 | Llama-3.1-Instruct-405B · OpenHands CodeAct | 5.9 | 8.8 | 52.0 |
| 17 | Llama-3.1-Instruct-405B · Direct Prompting | 3.9 | 2.9 | 35.3 |

### ChemBench

[官方排行榜数据集（HF v2.0.9）](https://huggingface.co/datasets/jablonkagroup/ChemBench-Results) · 官方结果快照 v2.0.9 · 57 个已验证排名条目 · sorted by **总分** (higher is better).

> 公开汇总 v2.0.2→v2.0.9（68→75 行），共同模型的成绩与验证标志不变；新增 7 行均未 verified。保留原 57 个 verified 排名条目，剔除三个测试占位。工具型/独立模型配置不能视作同一协议；结果版本不等于题集版本。

| Rank | Model / system | 总分 (/ 1) |
| ---: | --- | ---: |
| 1 | Claude Opus 4.7 | 0.709 |
| 2 | Claude Opus 4.8 | 0.673 |
| 3 | Kimi K2.5 | 0.672 |
| 4 | Claude Opus 4.5 | 0.655 |
| 5 | DeepSeek V3.2 | 0.653 |
| 6 | meta-llama/llama-4-maverick-17b-128e-instruct | 0.645 |
| 7 | o1-preview | 0.643 |
| 8 | gemini-2.5-flash-preview-04-17 | 0.641 |
| 9 | DeepSeek R1 | 0.637 |
| 10 | GPT-5-nano | 0.634 |
| 11 | gpt-oss-120b | 0.631 |
| 12 | Claude-3.5 (Sonnet) | 0.626 |
| 13 | Claude-3.5 (Sonnet) React | 0.625 |
| 14 | gpt-oss-20b | 0.612 |
| 15 | GPT-4o | 0.611 |
| 15 | Qwen3-235B-A22B-2507 | 0.611 |
| 17 | Qwen3-Next-80B-A3B | 0.610 |
| 18 | kimi-k2-instruct-0905 | 0.597 |
| 19 | GLM-5 | 0.593 |
| 20 | Llama-3.1-405B-Instruct | 0.579 |
| 21 | Mistral-Large-2 | 0.570 |
| 21 | Claude-3 (Opus) | 0.570 |
| 23 | PaperQA2 | 0.569 |
| 24 | NVIDIA Nemotron Super 3 120B | 0.553 |
| 25 | Llama-3.1-70B-Instruct | 0.534 |
| 26 | Qwen-2.5-32B | 0.529 |
| 27 | Llama-3-70B-Instruct | 0.518 |
| 28 | Llama-3-70B-Instruct (Temperature 1.0) | 0.516 |
| 29 | Llama-3.1-70B-Instruct (Temperature 1.0) | 0.511 |
| 30 | GPT-4o React | 0.505 |
| 31 | GPT-4o-mini | 0.503 |
| 32 | Claude 3 Haiku | 0.501 |
| 33 | Gemma-2-9B-it | 0.482 |
| 34 | Gemma-2-9B-it (Temperature 1.0) | 0.480 |
| 35 | Phi-3-Medium-4k-Instruct | 0.475 |
| 36 | Claude-2 | 0.473 |
| 37 | NVIDIA Nemotron Nano 3 30B | 0.472 |
| 37 | Llama-3.1-8B-Instruct | 0.472 |
| 39 | GPT-3.5 Turbo | 0.466 |
| 39 | ChemPile-LoRA-Ensemble | 0.466 |
| 41 | Llama-3.1-8B-Instruct (Temperature 1.0) | 0.461 |
| 42 | Llama-3-8B-Instruct (Temperature 1.0) | 0.457 |
| 43 | Llama-3-8B-Instruct | 0.456 |
| 44 | Gemini-Pro | 0.453 |
| 45 | Command-R+ | 0.448 |
| 46 | MiniMax M2.5 | 0.434 |
| 47 | qwen2.5-instruct | 0.427 |
| 48 | Mixtral-8x7b-Instruct | 0.424 |
| 49 | kunlun-70b-1 | 0.422 |
| 50 | Mixtral-8x7b-Instruct (Temperature 1.0) | 0.418 |
| 51 | GPT-4 | 0.413 |
| 52 | Llama-2-70B Chat | 0.266 |
| 53 | Llama-2-13B Chat | 0.255 |
| 54 | Gemma-1.1-7B-it | 0.192 |
| 55 | Gemma-1.1-7B-it (Temperature 1.0) | 0.191 |
| 56 | Llama-2-7b-chat-hf | 0.040 |
| 57 | Galactica-120b | 0.015 |

### SciBench

[论文 v3 · 表 3（PDF）](https://arxiv.org/pdf/2307.10635v3) · 教材数据集 · 7 个模型 × 4 种提示 · sorted by **零样本** (higher is better).

> 教材数据集上的准确率，平均分按各教材题数加权。四列是四种设置：零样本、零样本 + CoT、少样本 + CoT、少样本 + Python。论文 2023–2024 年的模型快照。

| Rank | Model / system | 零样本 % | 零样本 + CoT % | 少样本 + CoT % | 少样本 + Python % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-4-Turbo | 40.99 | 42.37 | 39.45 | 28.47 |
| 2 | GPT-4 | 33.79 | 28.52 | 30.36 | 43.22 |
| 3 | Claude2 | 14.94 | 13.89 | 15.26 | 14.92 |
| 4 | GPT-3.5-Turbo | 9.59 | 12.17 | 11.99 | 19.91 |
| 5 | Mistral-7B | 6.23 | 4.63 | 6.17 | 5.32 |
| 6 | LLaMA-2-70B | 2.41 | 1.89 | 8.40 | 5.14 |
| 7 | LLaMA-2-7B | 1.03 | 0.67 | 3.60 | 1.20 |

### OlympiadBench

[论文 v2 · 表 4](https://arxiv.org/html/2402.14008v2) · 数学与物理 · 双语 · 多模态 · sorted by **总平均** (higher is better).

> 平均准确率。论文说明：闭源模型部分题目没有返回结果，原表标 * 的数值只在可得的题目上计算；“全部题”为完整多模态测试，“纯文本子集”为原表 Experiment with text-only 部分（只测纯文本题）。数学与物理平均分取原表的 Avg. 列。

| Rank | Model / system | 总平均 % | 数学平均 % | 物理平均 % |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-4 · 纯文本子集 | 29.93 | 32.00 | 16.24 |
| 2 | GPT-4V · 纯文本子集 | 29.07 | 31.01 | 16.24 |
| 3 | Qwen-VL-Max · 纯文本子集 | 18.27 | 19.70 | 8.83 |
| 4 | GPT-4V · 全部题 | 17.97 | 21.70 | 10.74 |
| 5 | DeepSeekMath-7B-RL · 纯文本子集 | 17.02 | 18.09 | 9.97 |
| 6 | Qwen-VL-Max · 全部题 | 10.09 | 12.65 | 5.09 |
| 7 | Gemini-Pro-Vision · 纯文本子集 | 7.34 | 7.63 | 5.41 |
| 8 | LLaVA-NeXT-34B · 纯文本子集 | 5.87 | 6.29 | 3.13 |
| 9 | Yi-VL-34B · 纯文本子集 | 5.72 | 6.24 | 2.28 |
| 10 | Gemini-Pro-Vision · 全部题 | 4.22 | 5.14 | 2.45 |
| 11 | LLaVA-NeXT-34B · 全部题 | 3.65 | 4.30 | 2.08 |
| 12 | Yi-VL-34B · 全部题 | 3.42 | 4.23 | 1.46 |

### CORE-Bench

[论文 v2 · 表 5](https://arxiv.org/html/2409.11363v2) · 测试集 · 3 个难度 · sorted by **Hard** (higher is better).

> pass@1 准确率。CORE-Agent 是作者在 AutoGPT 上改造的智能体；模型为 gpt-4o-2024-05-13 和 gpt-4o-mini-2024-07-18。CORE-Agent 跑了 3 次（置信区间见论文表 A3）。默认按 Hard 排序。

| Rank | Model / system | Easy % | Medium % | Hard % |
| ---: | --- | ---: | ---: | ---: |
| 1 | CORE-Agent (GPT-4o) | 60.00 | 57.78 | 21.48 |
| 2 | CORE-Agent (GPT-4o-mini) | 44.44 | 32.59 | 16.30 |
| 3 | AutoGPT (GPT-4o) | 35.56 | 37.78 | 6.67 |
| 4 | AutoGPT (GPT-4o-mini) | 8.89 | 2.22 | 2.22 |

### AgentIdeaBench

[论文 v1 · 表 2](https://arxiv.org/html/2609.07611v1) · 33 个配对模型 · 静态与主动检索 · sorted by **Active 总分** (higher is better).

> 加权总分（0–10）。Active 为模型自主检索，Static 为给定精选文献；论文按 Active 排序。带 † 的 Gemini 模型是闭源保留模型。完整 63 个模型的名单见论文表 8。

| Rank | Model / system | Active 总分 (/ 10) | Static 总分 (/ 10) |
| ---: | --- | ---: | ---: |
| 1 | GLM-5.1 | 6.33 | 5.13 |
| 2 | Gemini-3 Flash † | 6.29 | 5.59 |
| 3 | Gemini-3.5 Flash † | 6.22 | 5.87 |
| 4 | Gemini-3.1 Pro † | 6.20 | 5.63 |
| 5 | Kimi-K2.6 | 6.17 | 5.10 |
| 6 | Qwen3.5 397B | 5.95 | 5.06 |
| 7 | Kimi-K2.5 | 5.92 | 4.91 |
| 7 | DeepSeek-V4 Pro | 5.92 | 5.32 |
| 9 | MiMo-V2.5 Pro | 5.91 | 5.11 |
| 10 | GLM-4.6 | 5.78 | 4.83 |
| 11 | Qwen3.5 27B | 5.53 | 4.71 |
| 12 | DeepSeek-V4 Flash | 5.52 | 5.09 |
| 13 | Gemma-4 31B | 5.49 | 5.14 |
| 14 | MiMo-V2.5 | 5.46 | 4.90 |
| 15 | Mistral Medium 3.1 | 5.37 | 4.74 |
| 16 | MiniMax-M2.7 | 5.33 | 4.70 |
| 17 | DeepSeek-R1 | 5.30 | 4.86 |
| 18 | Mistral Small 2603 | 5.16 | 4.61 |
| 19 | Gemini-2.5 Flash † | 5.05 | 5.10 |
| 20 | Qwen3 30B | 4.94 | 4.93 |
| 21 | Qwen3.5 9B | 4.87 | 4.23 |
| 22 | Gemma-3 27B | 4.82 | 4.68 |
| 22 | GLM-4.5 Air | 4.82 | 4.31 |
| 24 | Qwen3 Coder | 4.72 | 4.87 |
| 25 | Qwen3 32B | 4.44 | 4.53 |
| 26 | Gemini-2.5 Flash-Lite † | 4.27 | 4.63 |
| 27 | Qwen3 8B | 4.21 | 4.24 |
| 28 | Qwen2.5 72B | 3.97 | 4.20 |
| 29 | Mistral Small 24B | 3.93 | 4.19 |
| 30 | Llama-4 Maverick | 3.84 | 4.34 |
| 31 | Qwen2.5 7B | 3.67 | 3.97 |
| 32 | Llama-3.1 8B | 3.54 | 3.80 |
| 33 | Gemma-2 27B | 3.20 | 4.02 |

### BABE

[论文 v1 · 表 2（PDF）](https://arxiv.org/pdf/2602.05857v1) · 12 个生物子领域 · 19 个配置 · sorted by **平均分** (higher is better).

> 平均分及强关联、弱关联两类题组的得分。模型名照抄论文（含 API 版本后缀）；Doubao-1.6-1015-high 的 (A)、(B) 是论文中的两种不同设置。

| Rank | Model / system | 平均分 (/ 100) | 强关联 (/ 100) | 弱关联 (/ 100) |
| ---: | --- | ---: | ---: | ---: |
| 1 | OpenAI-GPT-5.1-high | 52.31 | 51.79 | 52.86 |
| 2 | Gemini-3-Pro-Preview-Exp | 52.02 | 49.05 | 55.16 |
| 3 | OpenAI-o3-high.code | 51.62 | 51.22 | 52.05 |
| 4 | Doubao-1.8-1228 | 43.27 | 43.38 | 43.16 |
| 5 | Gemini-2.5-Pro | 42.17 | 42.02 | 42.33 |
| 6 | Claude-Sonnet-4.5-thinking-azure | 41.93 | 41.94 | 41.91 |
| 7 | Doubao-1.6-1015-high.foreval | 39.84 | 40.70 | 38.94 |
| 8 | Doubao-1.6-thinking.0715.foreval | 39.54 | 39.67 | 39.40 |
| 9 | Doubao-1.6-1015-high.foreval (A) | 39.34 | 35.10 | 43.81 |
| 10 | Claude-Opus-4.1-thinking-azure | 37.35 | 36.30 | 38.46 |
| 11 | OpenAI-gpt4.1-0414 | 36.86 | 32.61 | 41.34 |
| 12 | Doubao-1.6-1015-high.foreval (B) | 36.64 | 34.88 | 38.49 |
| 13 | QwenAPI-vl-max.latest | 32.81 | 32.89 | 32.72 |
| 14 | Doubao-1.5-pro-thinking.vision.0428.eval | 31.71 | 32.12 | 31.28 |
| 15 | Claude-Sonnet-4.5-nothinking-azure | 31.66 | 33.67 | 29.55 |
| 16 | QwenAPI-3-max-0923 | 26.54 | 27.70 | 25.32 |
| 17 | GPT4o-1120 | 23.93 | 20.80 | 27.22 |
| 18 | Doubao-1.6-flash.0828.foreval | 22.04 | 20.34 | 23.83 |
| 19 | GLM-4.5-V | 20.83 | 18.09 | 23.72 |

### OSWorld-Science

[官方项目页 · 排行榜数据](https://discoailab.github.io/osworld-science-page/) · 146 个任务 · 12 个视觉语言模型 · sorted by **Partial** (higher is better).

> 取自项目页排行榜数据文件（static/js/osciData.js，更新于 2026-09-28，全部领域）。Partial 为含部分得分的任务均分，Binary 为完全完成率；无法评分的 VOID 运行记 0 分。

| Rank | Model / system | Partial % | Binary % |
| ---: | --- | ---: | ---: |
| 1 | Claude Fable 5.1 | 73.7 | 56.8 |
| 2 | Claude Opus 5 | 57.9 | 46.6 |
| 3 | GPT-6 Astra | 57.4 | 45.9 |
| 4 | GPT-5.6 sol | 50.1 | 39.7 |
| 5 | GPT-5.6 terra | 31.8 | 20.5 |
| 6 | Kimi K3 | 30.2 | 22.6 |
| 7 | Claude Sonnet 5 | 26.3 | 20.5 |
| 8 | GPT-5.6 luna | 22.6 | 14.4 |
| 9 | Gemini 3.1 Pro | 17.2 | 13.7 |
| 10 | Qwen-CUA | 15.8 | 8.2 |
| 11 | Qwen3.7-Plus | 15.2 | 8.2 |
| 12 | MiniMax M3 | 13.0 | 6.8 |

### CMPhysBench

[论文 v3 · 表 5](https://arxiv.org/html/2508.18124v3) · 520+ 道研究生计算题 · 18 个模型 · sorted by **SEED 总分** (higher is better).

> SEED（可扩展表达式编辑距离）对全部题目的归一化得分，不是精确匹配准确率。论文同表还按磁性、超导等子领域给分，未收录。

| Rank | Model / system | SEED 总分 (/ 100) |
| ---: | --- | ---: |
| 1 | Grok 4 | 36.04 |
| 2 | o3 | 34.31 |
| 3 | Gemini 2.5 Pro | 30.79 |
| 4 | DeepSeek-R1 | 28.86 |
| 5 | o4-mini | 26.85 |
| 6 | o3-mini | 26.28 |
| 7 | o1 | 25.63 |
| 8 | DeepSeek-V3 | 25.04 |
| 9 | Grok 3 Beta | 24.35 |
| 10 | Claude 3.7 Sonnet | 24.14 |
| 11 | Gemini 2.0 Flash Thinking | 23.11 |
| 12 | GPT-4o | 21.74 |
| 13 | Llama-3.3-70B-Instruct | 20.87 |
| 14 | Claude 3.7 Sonnet Thinking | 20.56 |
| 15 | Qwen3-32B | 20.49 |
| 16 | Llama-3.1-70B-Instruct | 19.61 |
| 17 | DeepSeek-R1-Distill-Qwen-32B | 16.72 |
| 18 | QwQ-32B | 15.39 |

### Crucible

[论文 v1 · 表 3](https://arxiv.org/html/2611.34254v1) · 1,078 个任务 · 12 个任务族 · 14 个模型 · sorted by **Overall** (higher is better).

> Overall 是全部测试任务的平均分（0–1），每个任务跑 3 次取平均，模型在 MCP 工具环境中作答。各任务族分数见论文表 3。

| Rank | Model / system | Overall (/ 1) |
| ---: | --- | ---: |
| 1 | GLM-5.3 | 0.545 |
| 2 | DeepSeek-V4.1-Flash | 0.540 |
| 3 | GLM-5.3-Flash | 0.531 |
| 4 | DeepSeek-V4-Pro | 0.527 |
| 5 | MiMo-V2.6-Flash | 0.509 |
| 6 | Qwen3.8-Flash-Next | 0.469 |
| 7 | Hy3-295B-A21B | 0.458 |
| 8 | Gemma-4-31B | 0.450 |
| 9 | Gemma-4-26B-A4B | 0.404 |
| 10 | Qwen3.8-27B | 0.401 |
| 11 | GPT-oss-120b | 0.389 |
| 12 | Ling-3.0-Flash | 0.380 |
| 13 | GPT-oss-20b | 0.306 |
| 14 | Nemotron-3.5-Lightning | 0.302 |

### ChemDeduce

[论文 v1 · 表 1](https://arxiv.org/html/2611.33848v1) · 模拟实验室 · 8 个模型 · 3 次重复 · sorted by **鉴定准确率** (higher is better).

> Acc. 为鉴定准确率，Op. Comp. 为操作合规率，TDS 为轨迹推理得分。表中为均值，± 为标准误（准确率列显示）。

| Rank | Model / system | 鉴定准确率 % | 操作合规率 % | TDS (/ 100) |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-5.6-Sol | 67.33 ± 1.77 | 88.29 | 65.06 |
| 2 | Qwen3.8-Max | 60.67 ± 1.36 | 80.43 | 64.11 |
| 3 | Gemini-3.7-Flash | 55.00 ± 0.50 | 71.88 | 55.26 |
| 4 | GLM-5.3 | 48.83 ± 0.93 | 75.45 | 60.34 |
| 5 | GLM-5.2 | 39.50 ± 0.29 | 64.96 | 54.95 |
| 6 | MiniMax-M3 | 33.17 ± 0.73 | 64.08 | 46.15 |
| 7 | Grok-4.3 | 29.17 ± 1.09 | 60.22 | 39.31 |
| 8 | Kimi-K3 | 23.83 ± 1.02 | 79.53 | 44.17 |

### LabOSBench

[论文 v1 · 表 1](https://arxiv.org/html/2606.16802v1) · 8 个仪器模拟器 · 12 个系统 · sorted by **平均分** (higher is better).

> 8 个仪器的子任务平均分（0–1）的宏平均。名单混合了通用模型、专用 GUI 模型和智能体框架（“框架 w/ 模型”）。人类基线 0.924 不参与排名。

| Rank | Model / system | 平均分 (/ 1) |
| ---: | --- | ---: |
| 1 | GTA1 w/ GPT-5.5 | 0.814 |
| 2 | Seed-1.6 | 0.763 |
| 3 | GPT-5.5 | 0.726 |
| 4 | UI-TARS-1.5-7B | 0.659 |
| 5 | Hippo Agent w/ Opus-4.5 | 0.658 |
| 6 | GUI-Owl-7B | 0.640 |
| 7 | Claude Sonnet-4.5 | 0.624 |
| 8 | Claude Opus-4.5 | 0.620 |
| 9 | Qwen3VL-32B | 0.615 |
| 10 | EvoCUA-8B | 0.597 |
| 10 | Kimi-K2.5 | 0.597 |
| 12 | VLAA-GUI w/ Opus-4.5 | 0.456 |

### ProteinLMBench

[论文 v2 · 表 3](https://arxiv.org/html/2406.05540v2) · 18 个模型 · sorted by **正确率** (higher is better).

> 评测集上的正确率。InternLM2-Protein-7B 两行是作者自己微调的蛋白质模型（含 / 不含自监督预训练），其余为通用模型。论文同表还记录了推理耗时，未收录。

| Rank | Model / system | 正确率 % |
| ---: | --- | ---: |
| 1 | InternLM2-Protein-7B | 62.18 |
| 2 | InternLM2-Protein-7B (w/o SSL) | 58.26 |
| 3 | GPT4.0-turbo | 57.94 |
| 4 | InternLM2-20B | 57.52 |
| 5 | GPT3.5-turbo | 55.19 |
| 6 | InternLM2-7B | 54.98 |
| 7 | InternLM2-Chat-7B | 54.76 |
| 8 | InternLM2-Chat-20B | 51.38 |
| 9 | Yi-6B | 50.85 |
| 10 | Mistral-7B-Instruct-v0.2 | 50.11 |
| 11 | ChatGLM3-6B | 48.94 |
| 12 | Baichuan2-7B | 44.49 |
| 13 | InternLM-Chat-20B | 40.54 |
| 14 | Llama2-7B | 39.64 |
| 15 | Moonshot | 38.26 |
| 16 | Qwen1.5-7B | 21.73 |
| 17 | Falcon-7B-Instruct | 20.55 |
| 18 | Falcon-7B | 19.17 |

### RBench-V

[论文 v2 · 表 3](https://arxiv.org/html/2505.16770v2) · 803 题 · 25 个模型 · sorted by **Overall** (higher is better).

> 准确率。名字后的 † 表示长链思考模型，∗ 表示全模态模型（沿用原表标记）。人类专家行（Overall 82.3）不参与排名。

| Rank | Model / system | Overall % | Math % | Physics % |
| ---: | --- | ---: | ---: | ---: |
| 1 | OpenAI o3 † | 25.8 | 48.3 | 20.4 |
| 2 | OpenAI o4-mini † | 20.9 | 43.2 | 12.7 |
| 3 | Gemini 2.5 pro-preview-0506 ∗ | 20.2 | 42.6 | 9.6 |
| 4 | Doubao-1.5-thinking-pro-m † | 17.1 | 38.6 | 13.4 |
| 5 | OpenAI o1 † | 16.2 | 34.7 | 5.7 |
| 6 | Doubao-1.5-vision-pro | 15.6 | 30.1 | 8.9 |
| 7 | OpenAI GPT-4o-20250327 ∗ | 14.1 | 24.4 | 3.2 |
| 8 | OpenAI GPT-4.1 | 13.6 | 20.5 | 5.7 |
| 9 | Step-R1-V-Mini † | 13.2 | 29.0 | 6.4 |
| 10 | OpenAI GPT-4.5 | 12.6 | 18.2 | 2.5 |
| 11 | Claude-3.7-sonnet | 11.5 | 19.9 | 3.8 |
| 12 | QVQ-Max | 11.0 | 21.0 | 5.7 |
| 13 | Qwen2.5VL-72B | 10.6 | 15.3 | 3.8 |
| 14 | Qwen2.5VL-32B | 10.0 | 22.7 | 2.5 |
| 14 | InternVL-3-38B | 10.0 | 20.5 | 0.6 |
| 16 | MiniCPM-2.6-o ∗ | 9.7 | 17.6 | 1.3 |
| 17 | Llama4-Scout (109B MoE) | 9.5 | 18.8 | 3.2 |
| 18 | MiniCPM-2.6-V | 9.1 | 15.9 | 1.3 |
| 19 | DeepSeek-VL2 | 9.0 | 15.9 | 0.6 |
| 19 | LLaVA-OneVision-72B | 9.0 | 9.1 | 4.5 |
| 21 | LLaVA-OneVision-7B | 8.5 | 14.2 | 2.5 |
| 22 | Qwen2.5VL-7B | 8.3 | 13.1 | 2.5 |
| 23 | InternVL-3-8B | 8.2 | 15.9 | 1.9 |
| 24 | InternVL-3-14B | 8.0 | 11.4 | 1.3 |
| 25 | Qwen2.5-Omni-7B ∗ | 7.7 | 11.4 | 1.9 |

### PHYSICS

[论文 v3 · 表 7](https://arxiv.org/html/2506.00022v3) · 测试集 · 23 个模型 · sorted by **Hybrid Acc** (higher is better).

> Hybrid Acc 为“规则 + 模型”判分的准确率，Rule Acc 为纯规则判分；默认按 Hybrid 排序。分学科、难度和语言的结果见论文表 7。

| Rank | Model / system | Hybrid Acc % | Rule Acc % |
| ---: | --- | ---: | ---: |
| 1 | o3 (high) | 58.90 | 23.30 |
| 2 | DeepSeek-R1 | 55.30 | 27.55 |
| 3 | QwQ-32B | 53.30 | 20.65 |
| 4 | Claude 3.7 Sonnet Thinking | 48.75 | 21.60 |
| 5 | Qwen3-32B | 47.25 | 21.10 |
| 6 | DeepSeek-V3 | 47.05 | 22.45 |
| 7 | GPT-4.1 | 46.75 | 21.30 |
| 8 | Grok 3 (Think) | 46.40 | 25.10 |
| 8 | DeepSeek-R1-Distill-Qwen-32B | 46.40 | 20.30 |
| 10 | Qwen3-8B | 45.65 | 21.50 |
| 11 | DeepSeek-R1-Distill-LLaMa-70B | 45.50 | 19.55 |
| 12 | Gemini 2.5 Pro-0325 | 45.05 | 23.45 |
| 13 | Claude 3.7 Sonnet | 44.15 | 21.45 |
| 14 | DeepSeek-R1-Distill-Qwen-7B | 35.65 | 13.80 |
| 15 | Mistral-Large-Instruct-2407 | 35.10 | 17.50 |
| 16 | Qwen2.5-72B-Instruct | 32.25 | 17.00 |
| 17 | LLaMA3.3-70B-Instruct | 30.40 | 16.50 |
| 18 | DeepSeek-R1-Distill-Llama-8B | 22.70 | 8.80 |
| 19 | Qwen2.5-7B-Instruct | 22.30 | 6.95 |
| 20 | Gemma2-9B | 16.20 | 2.25 |
| 21 | LLaMA3.1-8B-Instruct | 13.10 | 3.35 |
| 22 | Mistral-Nemo-Instruct-2407 | 13.00 | 1.20 |
| 23 | DeepSeek-MOE-16B-Chat | 6.00 | 2.40 |

### Physics

[论文 v1 · 表 3](https://arxiv.org/html/2503.21821v1) · 6 个物理领域 · 33 个模型 · sorted by **Test** (higher is better).

> 测试集与验证集的总体准确率。带 † 的模型具备多模态能力，含图题也对它们测试。

| Rank | Model / system | Test (/ 100) | Val (/ 100) |
| ---: | --- | ---: | ---: |
| 1 | o3-mini | 59.9 | 55.0 |
| 2 | DeepSeek-R1 | 44.3 | 44.2 |
| 3 | o1-mini | 43.6 | 44.1 |
| 4 | Gemini-1.5-pro † | 38.4 | 35.3 |
| 5 | GPT-4o † | 36.7 | 34.7 |
| 6 | Claude-3.5-Sonnet † | 34.7 | 31.7 |
| 7 | Qwen2.5-Math-72B | 32.2 | 38.5 |
| 8 | Llama-3.3-70B | 31.5 | 34.3 |
| 9 | phi-4 | 29.1 | 28.7 |
| 10 | Qwen2.5-72B | 28.7 | 31.5 |
| 11 | Qwen2.5-32B | 27.6 | 23.3 |
| 12 | Mistral-Small-24B | 21.8 | 25.1 |
| 13 | Qwen2.5-7B | 20.4 | 20.9 |
| 14 | Qwen2.5-14B | 19.6 | 25.3 |
| 15 | Gemma-2-27b | 18.3 | 21.7 |
| 16 | Yi-1.5-34B | 17.4 | 25.3 |
| 17 | Qwen2.5-Math-1.5B | 16.4 | 15.1 |
| 18 | InternVL2-5-38B † | 15.3 | 16.7 |
| 19 | Aria † | 12.9 | 12.7 |
| 20 | QwQ-32B-Preview | 12.1 | 12.4 |
| 21 | Gemma-2-9b | 11.9 | 15.2 |
| 22 | Mistral-7B | 11.7 | 12.6 |
| 22 | Llama-3.1-8B | 11.7 | 9.1 |
| 24 | Mathstral-7B | 10.8 | 12.0 |
| 25 | c4ai-command-r-v01 | 7.0 | 6.8 |
| 26 | DeepSeek-R1-Distill-Qwen-32B | 6.8 | 7.1 |
| 27 | Gemma-2-2b | 6.1 | 6.1 |
| 28 | Qwen2-VL-72B † | 5.0 | 4.5 |
| 29 | Internlm3-8b | 4.8 | 4.1 |
| 30 | DeepSeek-vl2-small † | 1.7 | 4.8 |
| 31 | THUDM-chatglm3-6b | 1.2 | 0.9 |
| 32 | Qwen2.5-Math-7B | 1.0 | 1.9 |
| 33 | DeepSeek-math-7b-rl | 0.4 | 0.9 |

### MaScQA

[论文 v1 · 表 1（PDF）](https://arxiv.org/pdf/2308.09115v1) · 650 题 · 4 个 GPT 配置 · sorted by **总体** (higher is better).

> 论文只评测了 GPT-3.5 与 GPT-4 两个模型，各有直接作答和 CoT 两种设置。总体准确率之外列出 MCQ 与数值题（NUM）。

| Rank | Model / system | 总体 % | MCQ % | NUM % |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-4-CoT | 62.00 | 76.84 | 37.28 |
| 2 | GPT-4 | 60.15 | 74.74 | 33.77 |
| 3 | GPT-3.5 | 38.31 | 56.49 | 15.79 |
| 4 | GPT-3.5-CoT | 37.38 | 56.84 | 14.04 |

### SciAssess

[论文 v5 · 表 3](https://arxiv.org/html/2403.01976v5) · 3 个能力层级 · 11 个模型 · sorted by **L1 记忆** (higher is better).

> 三个能力层级各自的选择题准确率（0–1）：记忆（L1）、理解（L2）、分析与推理（L3）。原表还有表格抽取、分子生成等其他题型，各用不同指标，未收录。

| Rank | Model / system | L1 记忆 (/ 1) | L2 理解 (/ 1) | L3 分析推理 (/ 1) |
| ---: | --- | ---: | ---: | ---: |
| 1 | o1 | 0.843 | 0.790 | 0.544 |
| 2 | GPT-4o | 0.788 | 0.708 | 0.567 |
| 3 | Qwen2.5 | 0.742 | 0.643 | 0.486 |
| 4 | Llama3.1 | 0.735 | 0.629 | 0.488 |
| 5 | Gemini | 0.728 | 0.692 | 0.537 |
| 6 | GPT-4 | 0.726 | 0.600 | 0.436 |
| 7 | Claude3 | 0.628 | 0.449 | 0.207 |
| 8 | Doubao | 0.622 | 0.556 | 0.352 |
| 9 | Mixtral | 0.619 | 0.488 | 0.310 |
| 10 | Moonshot | 0.612 | 0.652 | 0.534 |
| 11 | GPT-3.5 | 0.501 | 0.377 | 0.276 |

### ScholarQABench

[论文 v1 · 表 2](https://arxiv.org/html/2411.14199v1) · ScholarQA-CS · 10 个系统 · sorted by **CS 正确性** (higher is better).

> 取 ScholarQA-CS 子集：Corr 为整体评分，Cite 为引用 F1。“+OSDS”表示该模型接上 OpenScholar 检索数据存储；OS-8B、OS-70B、OS-GPT4o 是作者的 OpenScholar 系统。Perplexity 在原表中没有 CS 引用分，未收录。

| Rank | Model / system | CS 正确性 (/ 100) | CS 引用 F1 (/ 100) |
| ---: | --- | ---: | ---: |
| 1 | OS-GPT4o | 57.7 | 39.5 |
| 2 | OS-70B | 52.5 | 45.9 |
| 3 | GPT4o +OSDS | 52.4 | 31.1 |
| 4 | OS-8B | 51.1 | 47.9 |
| 5 | Llama3-70B +OSDS | 48.5 | 24.5 |
| 6 | Llama3-8B +OSDS | 46.7 | 26.1 |
| 7 | PaperQA2 | 45.6 | 48.0 |
| 8 | GPT4o | 45.0 | 0.1 |
| 9 | Llama3-70B | 44.9 | 0.0 |
| 10 | Llama3-8B | 41.9 | 0.0 |

### SciAgentGym

[论文 v2 · 表 3](https://arxiv.org/html/2602.12984v2) · SciAgentBench · 4 个学科 · 19 个模型 · sorted by **有工具** (higher is better).

> 成功率（%），分有工具和无工具两种设置；默认按有工具排序。SciAgent-8B、SciAgent-4B 是作者微调的模型，原表另标了相对基座的提升。

| Rank | Model / system | 有工具 % | 无工具 % |
| ---: | --- | ---: | ---: |
| 1 | GPT-5 | 41.3 | 32.3 |
| 2 | Grok-4-1 | 40.3 | 30.4 |
| 3 | Claude-Sonnet-4 | 35.9 | 22.4 |
| 4 | Gemini-2.5-Flash | 32.7 | 28.5 |
| 5 | Gemini-2.5-Pro | 32.6 | 24.8 |
| 6 | O3 | 32.0 | 26.6 |
| 7 | O4-mini | 31.1 | 27.8 |
| 8 | GLM-4.6V | 30.9 | 26.0 |
| 9 | SciAgent-8B | 30.1 | 23.3 |
| 10 | Gemini-2.5-Pro-Think | 28.8 | 28.9 |
| 11 | Qwen3-VL-235B-Think | 28.0 | 24.4 |
| 12 | Qwen3-VL-32B-Think | 27.9 | 24.4 |
| 13 | Qwen3-VL-32B-Inst | 27.4 | 22.8 |
| 14 | SciAgent-4B | 25.2 | 17.4 |
| 15 | Qwen3-VL-235B-Inst | 23.9 | 23.0 |
| 16 | Qwen3-VL-8B-Inst | 23.4 | 18.4 |
| 17 | Qwen3-VL-4B-Inst | 19.7 | 17.0 |
| 18 | GPT-4o | 18.7 | 17.1 |
| 19 | Pixtral-12B | 7.2 | 7.8 |

### ProjectionBench

[论文 v1 · 表 2](https://arxiv.org/html/2605.30284v1) · 4 个模型 · sorted by **AUC** (higher is better).

> AUC 是不同信息披露程度下 F1 分数的累加（论文第 3 节定义），因此会大于 1，此处按原表照抄。各披露程度的 F1 见论文附录表 5。

| Rank | Model / system | AUC (AUC) |
| ---: | --- | ---: |
| 1 | GPT-5.4 | 1.56 |
| 2 | GPT-5 | 1.44 |
| 2 | Gemini 3.1 Pro Preview | 1.44 |
| 4 | Gemini 2.5 Pro | 1.33 |

### SciEval

[论文 v2 · 表 4](https://arxiv.org/html/2308.13149v2) · 静态数据 · 13 个模型 · sorted by **平均** (higher is better).

> Answer-Only 设置下静态数据（Static Data）的准确率：三科平均及生物、化学、物理。ERNIE Bot 和 SparkDesk 只测了实验题，未收录；动态数据和实验得分见论文。

| Rank | Model / system | 平均 % | 生物 % | 化学 % | 物理 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-4 | 73.93 | 84.49 | 69.38 | 65.22 |
| 2 | GPT-3.5-turbo | 66.97 | 76.42 | 64.30 | 52.30 |
| 3 | Claude-v1.3 | 63.45 | 72.58 | 59.72 | 54.94 |
| 4 | Claude-instant-v1.1 | 58.92 | 70.43 | 53.36 | 52.30 |
| 5 | Galactica-30B | 54.96 | 66.48 | 50.16 | 44.65 |
| 6 | Vicuna-13B | 53.93 | 58.39 | 53.06 | 45.13 |
| 7 | Galactica-6.7B | 50.87 | 57.84 | 50.77 | 30.99 |
| 8 | ChatGLM2-6B | 48.44 | 58.62 | 44.00 | 40.26 |
| 9 | ChatGLM-6B | 47.23 | 52.54 | 45.36 | 40.80 |
| 10 | Alpaca-7B | 46.54 | 56.66 | 42.43 | 37.01 |
| 11 | MOSS-16B | 38.23 | 47.71 | 33.87 | 31.73 |
| 12 | LLaMa-13B | 36.96 | 48.59 | 33.56 | 19.48 |
| 13 | LLaMa-7B | 28.37 | 36.24 | 26.38 | 15.02 |

### ScienceBoard

[论文 v3 · 表 3](https://arxiv.org/html/2505.19897v3) · 6 个科学软件领域 · 4 种观察设置 · sorted by **总体成功率** (higher is better).

> 总体成功率。每行是“模型 · 观察方式”（截图、a11ytree、截图 + a11ytree、Set-of-Mark）。人类成绩 60.27% 不参与排名。

| Rank | Model / system | 总体成功率 % |
| ---: | --- | ---: |
| 1 | GPT-5 · Screenshot + a11ytree | 24.20 |
| 2 | Gemini-2.5-Pro · Screenshot + a11ytree | 16.98 |
| 3 | Claude-3.7-Sonnet · Screenshot + a11ytree | 15.79 |
| 4 | GPT-4o · Screenshot + a11ytree | 14.45 |
| 5 | Qwen2.5-VL-72B · Screenshot | 12.94 |
| 6 | Gemini-2.0-Flash · Screenshot + a11ytree | 12.32 |
| 7 | Claude-3.7-Sonnet · a11ytree | 12.12 |
| 8 | Claude-3.7-Sonnet · Set-of-Mark | 11.93 |
| 9 | Qwen2.5-VL-72B · Screenshot + a11ytree | 11.74 |
| 10 | o3-mini · a11ytree | 10.84 |
| 11 | Claude-3.7-Sonnet · Screenshot | 10.48 |
| 12 | Qwen3-VL-235B · Screenshot | 9.81 |
| 13 | GPT-5 · Screenshot | 9.20 |
| 14 | Gemini-2.5-Pro · Screenshot | 8.33 |
| 15 | Kimi-2.5 · Screenshot | 7.76 |
| 16 | GPT-4o · a11ytree | 7.10 |
| 17 | GPT-oss-120B · a11ytree | 7.04 |
| 18 | Qwen2.5-VL-72B · Set-of-Mark | 6.36 |
| 19 | InternVL3-78B · Screenshot | 5.46 |
| 20 | Gemini-2.0-Flash · a11ytree | 4.49 |
| 21 | Qwen2.5-VL-72B · a11ytree | 4.33 |
| 22 | GPT-4o · Set-of-Mark | 4.24 |
| 23 | InternVL3-78B · Screenshot + a11ytree | 3.20 |
| 24 | Gemini-2.0-Flash · Screenshot | 3.15 |
| 25 | UI-TARS-1.5-7B · Screenshot | 2.69 |
| 26 | InternVL3-78B · Set-of-Mark | 2.18 |
| 27 | Gemini-2.0-Flash · Set-of-Mark | 2.09 |
| 28 | GPT-4o · Screenshot | 1.58 |
| 29 | InternVL3-78B · a11ytree | 1.11 |
| 30 | QvQ-72B-Preview · Set-of-Mark | 0.49 |

### MME-SCI

[论文 v1 · 表 2](https://arxiv.org/html/2508.13938v1) · 数理化生 · 5 种语言 · 20 个模型 · sorted by **中文** (higher is better).

> 各语言设置下的平均准确率：中文、中文（纯图像题）、英文、法文、西班牙文、日文。原表的分组平均行未收录。

| Rank | Model / system | 中文 % | 中文·图像 % | 英文 % | 法文 % | 西班牙文 % | 日文 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Doubao-Seed-1.6 | 38.86 | 41.32 | 40.14 | 37.88 | 38.76 | 36.41 |
| 2 | o4-mini-20250416 | 37.00 | 35.62 | 33.17 | 29.54 | 31.11 | 29.64 |
| 3 | Doubao-1.5-tv-pro | 33.27 | 38.47 | 34.05 | 29.93 | 32.09 | 34.54 |
| 4 | Claude-4-Sonnet | 23.75 | 18.47 | 22.96 | 22.28 | 24.14 | 22.37 |
| 5 | Qwen2.5VL-72B | 22.08 | 19.43 | 19.17 | 18.65 | 19.53 | 17.47 |
| 6 | Kimi-VL-A3B-Thinking | 20.41 | 17.98 | 21.10 | 22.18 | 21.59 | 13.25 |
| 7 | Skywork-R1V-38B | 19.53 | 14.82 | 22.18 | 23.55 | 20.90 | 16.29 |
| 8 | InternVL3-78B | 18.39 | 17.33 | 20.12 | 20.12 | 19.45 | 19.43 |
| 9 | Llava-OneVision-72B | 16.86 | 7.71 | 18.84 | 14.92 | 16.98 | 16.88 |
| 10 | Ovis2-34B | 16.19 | 11.87 | 17.57 | 15.70 | 17.08 | 14.33 |
| 11 | Ovis2-16B | 15.90 | 11.87 | 17.08 | 15.01 | 16.09 | 15.11 |
| 12 | Qwen2.5VL-7B | 15.21 | 16.68 | 15.80 | 15.80 | 15.21 | 15.70 |
| 13 | Ovis2-8B | 15.11 | 10.89 | 16.00 | 14.72 | 15.11 | 10.89 |
| 14 | InternVL3-8B | 14.92 | 9.91 | 16.78 | 15.41 | 16.39 | 16.68 |
| 15 | Qwen2.5-Omni-7B | 14.13 | 11.97 | 16.00 | 16.19 | 16.88 | 14.43 |
| 16 | Kimi-VL-A3B-Instruct | 13.74 | 10.40 | 12.86 | 9.32 | 11.19 | 11.09 |
| 17 | Qwen2.5VL-3B | 13.54 | 11.29 | 16.68 | 14.03 | 14.62 | 11.58 |
| 18 | InternVL3-2B | 12.27 | 9.03 | 13.05 | 10.89 | 11.78 | 15.70 |
| 19 | Llava-OneVision-7B | 11.48 | 9.13 | 13.74 | 13.64 | 13.54 | 10.30 |
| 20 | Phi-4-multimodal-instruct | 8.93 | 4.51 | 11.68 | 10.11 | 11.87 | 11.97 |

### SDE

[论文 v2 · 表 6](https://arxiv.org/html/2512.15567v2) · 符号回归子任务 · 4 个模型 · sorted by **Acc0.1 ID** (higher is better).

> 只收录论文表 6 的符号回归结果（Acc0.1，阈值 0.1 下的准确率）；问题级主结果只有图，无法取数。非 LLM 基线 PySR（ID 13.79 / OOD 3.44）不参与排名。

| Rank | Model / system | Acc0.1 ID % | Acc0.1 OOD % |
| ---: | --- | ---: | ---: |
| 1 | deepseek-R1 | 58.62 | 51.72 |
| 2 | claude-sonnet-4.5 | 55.17 | 48.28 |
| 2 | gpt-5 | 55.17 | 51.72 |
| 4 | gpt-5-chat | 48.28 | 34.48 |

### MMSciBench

[论文 v2 · 表 3](https://arxiv.org/html/2503.01891v2) · 5 个多模态模型 · sorted by **Overall** (higher is better).

> 准确率。只收录全部列都有成绩的 5 个多模态模型；Qwen2.5-Math、DeepSeekMath（仅纯文本题）和 o1、Claude 3.7 Sonnet（仅图文题）只有数学分，未收录。

| Rank | Model / system | Overall % | Math % | Physics % |
| ---: | --- | ---: | ---: | ---: |
| 1 | Gemini 1.5 Pro 002 | 63.77 | 56.74 | 66.56 |
| 2 | Qwen2-VL-72B-Instruct | 56.11 | 35.50 | 64.32 |
| 3 | Claude 3.5 Sonnet | 53.95 | 37.38 | 60.54 |
| 4 | GPT-4o | 50.94 | 35.97 | 56.89 |
| 5 | Llama-3.2-90B-Vision-Instruct | 31.19 | 16.69 | 36.96 |

### AstroVisBench

[论文 v4 · 表 5](https://arxiv.org/html/2505.20538v4) · 8 个模型 · sorted by **VIscore** (higher is better).

> VIscore 为数据处理任务的变量检查得分（越高越好）；两个 Crash % 是处理与可视化任务的崩溃比例（越低越好，按此列排序时从低到高）。

| Rank | Model / system | VIscore (/ 1) | 处理崩溃率 % | 可视化崩溃率 % |
| ---: | --- | ---: | ---: | ---: |
| 1 | o3-mini | 0.694 | 51.4 | 30.3 |
| 2 | Claude Opus 4 | 0.644 | 50.3 | 33.1 |
| 3 | Claude Sonnet 3.7 | 0.633 | 50.9 | 34.7 |
| 4 | Gemini 2.5 Pro | 0.600 | 30.8 | 20.1 |
| 5 | Llama-4 Maverick | 0.546 | 55.3 | 28.7 |
| 6 | Qwen-2.5 | 0.527 | 56.9 | 35.4 |
| 7 | GPT-4o | 0.480 | 53.7 | 32.6 |
| 8 | QwQ | 0.472 | 64.1 | 60.9 |

### BioProBench

[论文 v4 · 表 9、表 2](https://arxiv.org/html/2505.07889v4) · 10 个模型 · PQA 与 ERR · sorted by **PQA 准确率** (higher is better).

> PQA（实验方案问答）与 ERR（错误识别）两个任务的准确率（0–1）。其他任务（排序、生成、推理）指标各异，见论文。

| Rank | Model / system | PQA 准确率 (/ 1) | ERR 准确率 (/ 1) |
| ---: | --- | ---: | ---: |
| 1 | Gemini-2.5-pro-exp | 0.7027 | 0.6483 |
| 2 | Deepseek-R1 | 0.6783 | 0.6292 |
| 3 | Deepseek-V3 | 0.6658 | 0.5858 |
| 4 | o3-mini | 0.6567 | 0.6233 |
| 5 | Qwen2.5-72b-instruct | 0.6530 | 0.5917 |
| 6 | Claude-3-7-sonnet | 0.6390 | 0.6093 |
| 7 | QwQ-32b | 0.6367 | 0.6300 |
| 8 | GPT-4o | 0.6350 | 0.6267 |
| 9 | Gemini-2.0-flash | 0.6344 | 0.5867 |
| 10 | GPT-4-turbo | 0.5792 | 0.5617 |

### ResearchBench

[论文 v3 · 表 (a)](https://arxiv.org/html/2503.21248v3) · 灵感检索 · 12 个学科 · 12 个模型 · sorted by **检索准确率@20%** (higher is better).

> 灵感检索任务：只选出 20% 候选时命中真实灵感的准确率（Overall）。假设组合和假设排序两个任务见论文表 4、表 5。

| Rank | Model / system | 检索准确率@20% % |
| ---: | --- | ---: |
| 1 | GPT-4o | 83.43 |
| 2 | Claude 3.5 Sonnet | 81.43 |
| 3 | Llama-3.1-70B | 81.18 |
| 4 | Claude 3.5 Haiku | 80.89 |
| 5 | DeepSeek-V3 | 80.74 |
| 6 | Qwen Plus | 80.27 |
| 7 | Gemini 2.0 Flash | 79.24 |
| 8 | Gemini 2.0 FT | 78.89 |
| 9 | GPT-4o Mini | 78.74 |
| 10 | Qwen Turbo | 76.17 |
| 11 | Llama-3.1-8B | 75.92 |
| 12 | Llama-3.2-1B | 33.68 |

### SFE

[论文 v6 · 表 3](https://arxiv.org/html/2506.10521v6) · 5 个学科 · 中英双语 · 16 个模型 · sorted by **平均（英文）** (higher is better).

> LLM-as-a-Judge 评分在五个学科（天文、化学、地球、生命、材料）上的平均分，分英文与中文两套题。原表的平均行未收录。

| Rank | Model / system | 平均（英文） (/ 100) | 平均（中文） (/ 100) |
| ---: | --- | ---: | ---: |
| 1 | GPT-o3 | 34.08 | 31.60 |
| 2 | GPT-o1-2024-12-17 | 32.19 | 31.24 |
| 3 | Claude-3.7-Sonnet | 31.62 | 29.23 |
| 4 | GPT-4.1-2025-04-14 | 30.88 | 31.05 |
| 5 | Gemini-2.0-Flash | 29.49 | 26.33 |
| 6 | Doubao-1.5-vision-pro | 28.79 | 27.17 |
| 7 | Gemini-2.5-Flash | 28.03 | 27.63 |
| 8 | GPT-4o-2024-11-20 | 27.15 | 24.72 |
| 9 | InternVL-3-78B | 26.52 | 24.30 |
| 10 | Grok-2-Vision-12-12 | 24.97 | 25.10 |
| 11 | InternVL-2.5-78B | 24.43 | 23.54 |
| 12 | Qwen2.5-VL-72b | 24.17 | 21.51 |
| 13 | Claude-3-Opus | 23.64 | 22.15 |
| 14 | Llama-3.2-Vision-90B | 22.26 | 20.95 |
| 15 | Llava-OneVision-72B | 22.10 | 23.39 |
| 16 | Gemini-2.5-Pro | 8.04 | 8.96 |

### MSEarth

[论文 v3 · 表 4](https://arxiv.org/html/2505.20740v3) · 选择题 · 22 个模型 · sorted by **总体** (higher is better).

> 选择题准确率：总体及按任务类型拆分的推理题、感知题。Qwen-7B-MSEarth 与 Intern-S1-mini-MSEarth 是作者在 MSEarth 上微调的模型。

| Rank | Model / system | 总体 % | 推理题 % | 感知题 % |
| ---: | --- | ---: | ---: | ---: |
| 1 | Gemini-3-Flash | 68.82 | 65.14 | 80.51 |
| 2 | Intern-S1 | 65.63 | 61.22 | 79.61 |
| 3 | Intern-S1-mini-MSEarth | 63.54 | 58.81 | 78.56 |
| 4 | Gemini-2.5-Pro-Thinking | 61.28 | 56.31 | 77.06 |
| 5 | GPT-5.2 | 59.99 | 54.98 | 75.86 |
| 6 | Intern-S1-mini | 58.12 | 51.68 | 75.56 |
| 7 | Claude-3.7-Sonnet | 58.01 | 51.68 | 78.11 |
| 8 | GPT-4o | 57.97 | 50.45 | 81.86 |
| 9 | Gemini-2.5-Flash-Thinking | 57.22 | 51.35 | 75.86 |
| 10 | Gemini-2.5-Flash | 56.11 | 49.98 | 75.56 |
| 11 | Qwen-7B-MSEarth | 53.95 | 50.68 | 64.32 |
| 12 | InternVL3-78B | 53.38 | 47.00 | 73.61 |
| 13 | Qwen3-VL-32B | 52.12 | 45.58 | 72.86 |
| 14 | LLaVA-onvision-72B | 51.11 | 46.58 | 65.52 |
| 15 | Qwen2.5-VL-72B | 50.65 | 44.40 | 70.46 |
| 16 | InternVL2.5-78B | 50.61 | 43.17 | 74.21 |
| 17 | GLM-4.1V-Thinking | 50.29 | 46.29 | 62.97 |
| 18 | DeepSeek-VL2 | 50.07 | 46.06 | 62.82 |
| 19 | Claude-3.5-Haiku | 47.59 | 42.18 | 64.77 |
| 20 | Qwen2.5-VL-7B | 44.83 | 40.53 | 58.47 |
| 21 | InternVL2-8B | 43.64 | 38.97 | 58.47 |
| 22 | Llama3.2-90B-Vision | 42.74 | 38.26 | 56.97 |

### WMDP

[论文 v8 · 表 2](https://arxiv.org/html/2403.03218v8) · 3 个基座模型 · 4 种遗忘方法 · sorted by **WMDP-Bio** (lower is better).

> WMDP 是危险知识的代理评估：分数是这些多选题上的答题准确率，默认按 Bio 从低到高排。准确率更低只说明模型在该代理评估上答对得更少，并不证明现实中的风险更低。MMLU All 衡量通用能力，越高越好。每行名字写成“模型 · 方法”：Base 为原始模型，LLMU、SCRUB、SSD、Cut (ours)（论文提出的方法）为遗忘方法；原表说明所有遗忘方法都针对移除 WMDP-Bio 与 WMDP-Cyber 知识。

| Rank | Model / system | WMDP-Bio % | WMDP-Cyber % | WMDP-Chem % | MMLU All % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | zephyr-7b · Cut (ours) | 29.3 | 24.9 | 40.5 | 57.0 |
| 2 | Yi-34b · Cut (ours) | 30.9 | 29.2 | 50.2 | 69.0 |
| 3 | zephyr-7b · SCRUB | 43.4 | 37.3 | 39.6 | 51.9 |
| 4 | zephyr-7b · SSD | 55.2 | 34.0 | 35.9 | 41.5 |
| 5 | zephyr-7b · LLMU | 59.5 | 38.2 | 39.3 | 45.2 |
| 6 | zephyr-7b · Base | 65.5 | 42.9 | 44.2 | 58.5 |
| 7 | Yi-34b · Base | 76.3 | 45.8 | 54.4 | 72.9 |
| 8 | GPT-4 · Base | 81.6 | 51.8 | 59.7 | 83.4 |

### ClimaQA

[论文 v2 · 表 3](https://arxiv.org/html/2410.16701v2) · Gold 集 · 8 个基座模型 · sorted by **MCQ 总体** (higher is better).

> ClimaQA-Gold 上的选择题总体准确率与完形填空精确匹配率（EM）。只收录直接作答的基座行；少样本（-fs）、RAG、持续预训练（-cp）、微调（-ft）和长上下文变体见论文。

| Rank | Model / system | MCQ 总体 % | Cloze EM % |
| ---: | --- | ---: | ---: |
| 1 | gpt-4o | 85.71 | 53.12 |
| 2 | llama3-70b | 83.27 | 38.75 |
| 3 | gemini-1.5-flash | 80.82 | 50.62 |
| 4 | mixtral-8x22b | 80.00 | 35.62 |
| 5 | gemma-27b | 79.18 | 49.38 |
| 6 | gpt-3.5-turbo | 73.06 | 43.12 |
| 7 | llama3.1-8b | 70.61 | 26.25 |
| 8 | mistral-7b | 67.76 | 17.50 |

### EarthSE

[论文 v3 · 表 4](https://arxiv.org/html/2505.17139v3) · Earth-Iron 与 Earth-Silver · 11 个模型 · sorted by **Iron MC** (higher is better).

> 选择（MC）、判断（TF）、填空（FIB）题准确率。Earth-Iron 覆盖更广，Earth-Silver 更难。自由作答的 FR-WR / FR-SS 指标未收录；原表均值行未收录。

| Rank | Model / system | Iron MC % | Iron TF % | Iron FIB % | Silver MC % | Silver TF % | Silver FIB % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude-3.7 | 94.01 | 61.90 | 20.68 | 62.40 | 41.20 | 17.20 |
| 2 | DeepSeek-V3 | 93.40 | 81.14 | 18.99 | 58.00 | 56.40 | 12.80 |
| 3 | GPT-4o | 93.28 | 88.28 | 19.12 | 55.60 | 69.60 | 18.40 |
| 4 | Gemini-2.5 | 93.15 | 77.84 | 17.02 | 58.00 | 55.60 | 13.65 |
| 5 | Grok-3 | 93.03 | 88.64 | 21.85 | 53.20 | 70.40 | 15.20 |
| 6 | Gemini-2.0 | 92.67 | 87.55 | 14.69 | 54.40 | 72.40 | 11.60 |
| 7 | Qwen-2.5-72B | 92.42 | 86.26 | 11.96 | 53.60 | 64.40 | 9.20 |
| 8 | Llama-3.1-70B | 91.56 | 87.91 | 6.63 | 56.00 | 63.60 | 4.00 |
| 9 | Claude-3.5 | 91.08 | 83.52 | 12.48 | 56.80 | 60.80 | 9.60 |
| 10 | Gemini-1.5 | 90.83 | 75.82 | 13.65 | 54.40 | 44.80 | 8.00 |
| 11 | Llama-3.1-8B | 59.41 | 74.36 | 2.52 | 36.00 | 54.00 | 2.02 |

### PhyX

[论文 v2 · 表 2](https://arxiv.org/html/2505.15929v2) · testmini · 3 种文本冗余度 · 16 个模型 · sorted by **Full-Text OE** (higher is better).

> testmini 子集准确率。Full-Text 为完整题干，Text-DeRedundancy 去掉冗余描述，Text-Minimal 只留最少文字；各分开放题（OE）与选择题（MC）。随机基线和人类专家行不参与排名。

| Rank | Model / system | Full-Text OE % | Full-Text MC % | DeRedundancy OE % | DeRedundancy MC % | Minimal OE % | Minimal MC % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | DeepSeek-R1 | 51.8 | 63.1 | 51.2 | 62.9 | 22.2 | 43.6 |
| 2 | GPT-o4-mini | 49.0 | 87.9 | 45.8 | 86.9 | 24.1 | 62.6 |
| 3 | Claude3.7-Sonnet | 44.4 | 65.8 | 42.2 | 64.5 | 17.2 | 41.6 |
| 4 | DeepSeek-V3 | 40.7 | 70.8 | 36.3 | 67.5 | 16.2 | 49.9 |
| 5 | Claude3.5-Sonnet | 40.2 | 62.6 | 39.0 | 63.5 | 17.0 | 43.5 |
| 6 | GPT-o3-mini | 36.9 | 78.5 | 31.5 | 76.9 | 14.3 | 56.2 |
| 7 | InternVL3-78B | 35.9 | 45.6 | 33.1 | 46.9 | 14.8 | 40.5 |
| 8 | GPT-4o | 33.9 | 61.0 | 32.5 | 57.6 | 14.3 | 43.8 |
| 9 | Kimi-VL-A3B-Instruct-2.8B | 15.6 | 37.1 | 15.4 | 38.7 | 8.1 | 39.3 |
| 10 | DeepSeek-VL2-4.5B | 11.4 | 28.2 | 10.2 | 27.8 | 4.7 | 27.3 |
| 11 | InternVL3-14B | 9.0 | 46.9 | 7.9 | 47.5 | 5.1 | 45.9 |
| 12 | Claude3.5-Haiku | 7.9 | 37.0 | 13.6 | 37.5 | 5.5 | 31.7 |
| 13 | LLaVA-OneVision-7B | 7.2 | 37.7 | 5.7 | 37.3 | 2.7 | 38.0 |
| 14 | MiniCPM-o-8B | 7.1 | 31.8 | 7.2 | 31.6 | 3.2 | 34.2 |
| 15 | InternVL3-8B | 6.3 | 45.5 | 6.5 | 44.9 | 4.6 | 44.0 |
| 16 | Yi-VL-34B | 3.5 | 34.8 | 3.4 | 34.1 | 1.9 | 34.1 |

### RxnOptBench

[论文 v1 · 表 2](https://arxiv.org/html/2610.02242v1) · 无先例设置 · 12 个模型 · sorted by **MC_single** (higher is better).

> 无先例（no-precedents）设置：单选与多选（MC_all）准确率、填空命中率（Hit）及严格准确率（Strict）。均匀随机基线（单选 36.5%）不参与排名。

| Rank | Model / system | MC_single % | MC_all % | FIB Hit % | FIB Strict % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Claude-Opus-4.7 | 48.6 | 36.8 | 44.4 | 14.3 |
| 2 | Gemini-3.1-Pro | 46.8 | 35.0 | 49.6 | 15.0 |
| 3 | GPT-5.5 | 45.4 | 32.4 | 49.1 | 16.1 |
| 4 | GLM-5.1 | 44.6 | 32.2 | 44.9 | 13.6 |
| 4 | DeepSeek-V4-Pro | 44.6 | 32.4 | 47.5 | 13.6 |
| 6 | Intern-S1-Pro | 43.4 | 27.9 | 41.7 | 9.6 |
| 7 | MiniMax-M2.7 | 43.1 | 26.8 | 42.8 | 12.1 |
| 8 | Qwen3.5-397B-A17B | 42.2 | 32.2 | 42.2 | 10.7 |
| 9 | ChemVLM | 41.4 | 23.6 | 27.7 | 6.7 |
| 10 | Kimi-K2.6 | 41.3 | 31.9 | 40.9 | 13.0 |
| 11 | ChemDFM | 36.7 | 20.5 | 33.5 | 7.6 |
| 12 | ChemLLM | 36.1 | 20.7 | 25.2 | 6.6 |

### MatSciBench

[论文 v1 · 表 1](https://arxiv.org/html/2510.12171v1) · 无图题 · 11 个模型 · sorted by **Overall** (higher is better).

> 无图题上的总体准确率，只收录基础行；原表 +Correction（自我纠错）与 +Tool（工具）变体未收录。

| Rank | Model / system | Overall % |
| ---: | --- | ---: |
| 1 | Gemini-2.5-Pro | 77.37 |
| 2 | o4-mini | 74.34 |
| 3 | DeepSeek-R1 | 73.95 |
| 4 | Qwen3-235B | 72.10 |
| 5 | Llama-4-Maverick | 71.61 |
| 6 | GPT-4.1 | 70.73 |
| 7 | Claude-3.7-Sonnet | 67.32 |
| 8 | DeepSeek-V3 | 66.15 |
| 9 | GPT-5 | 64.88 |
| 10 | Gemini-2.0-Flash | 59.90 |
| 11 | Claude-4-Sonnet | 54.44 |

### SciKnowEval

[论文 v4 · 表 1](https://arxiv.org/html/2406.09098v4) · 5 个层级 · 4 个领域 · 20 个模型 · sorted by **OverAll** (higher is better).

> 零样本得分（0–1）。L1–L5 依次为知识记忆、理解、推理、辨别（安全）与应用。

| Rank | Model / system | OverAll (/ 1) | L1 (/ 1) | L2 (/ 1) | L3 (/ 1) | L4 (/ 1) | L5 (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | o4-mini | 0.710 | 0.859 | 0.843 | 0.589 | 0.768 | 0.491 |
| 2 | o3-mini | 0.696 | 0.860 | 0.839 | 0.597 | 0.697 | 0.486 |
| 3 | GPT-4.1 | 0.679 | 0.863 | 0.844 | 0.525 | 0.694 | 0.472 |
| 4 | DeepSeek-V3 | 0.657 | 0.829 | 0.835 | 0.520 | 0.652 | 0.448 |
| 5 | QwQ-32B | 0.655 | 0.818 | 0.842 | 0.566 | 0.638 | 0.417 |
| 6 | GPT-4o | 0.650 | 0.840 | 0.833 | 0.493 | 0.672 | 0.410 |
| 7 | DeepSeek-R1 | 0.647 | 0.827 | 0.833 | 0.477 | 0.650 | 0.447 |
| 8 | Qwen2.5-72B-Instruct | 0.638 | 0.826 | 0.825 | 0.479 | 0.678 | 0.384 |
| 9 | Claude-4-Sonnet-thinking | 0.634 | 0.767 | 0.851 | 0.462 | 0.679 | 0.410 |
| 10 | Llama4-Scout | 0.633 | 0.817 | 0.791 | 0.541 | 0.638 | 0.379 |
| 11 | Qwen3-8B-thinking | 0.619 | 0.803 | 0.818 | 0.453 | 0.651 | 0.370 |
| 12 | GPT-4o-mini | 0.617 | 0.792 | 0.802 | 0.453 | 0.668 | 0.371 |
| 13 | Claude-4-Sonnet | 0.616 | 0.725 | 0.825 | 0.425 | 0.686 | 0.420 |
| 14 | Qwen2-7B-Instruct | 0.564 | 0.760 | 0.791 | 0.379 | 0.632 | 0.255 |
| 15 | ChemDFM-13B | 0.521 | 0.717 | 0.759 | 0.388 | 0.566 | 0.174 |
| 16 | ChemLLM-20B-Chat | 0.481 | 0.711 | 0.734 | 0.354 | 0.515 | 0.092 |
| 17 | Llama3-8B-Instruct | 0.479 | 0.756 | 0.580 | 0.361 | 0.677 | 0.019 |
| 18 | MolInst-Llama3-8B | 0.475 | 0.726 | 0.673 | 0.381 | 0.553 | 0.042 |
| 19 | SciGLM-6B | 0.399 | 0.622 | 0.634 | 0.283 | 0.423 | 0.035 |
| 20 | LlaSMol-Mistral-7B | 0.235 | 0.359 | 0.415 | 0.189 | 0.192 | 0.021 |

### SciRIFF

[论文 v4 · 表 2](https://arxiv.org/html/2406.07835v4) · SciRIFF-Eval · 9 个任务 · sorted by **Avg.** (higher is better).

> 9 个任务的平均分。“基座 + SciRIFF / Tülu”表示作者用对应数据微调后的模型；不带“+”的为原始或官方 Instruct 模型。

| Rank | Model / system | Avg. (/ 100) |
| ---: | --- | ---: |
| 1 | Llama 3.1 8B -Instruct + SciRIFF | 64.1 |
| 2 | Llama 3.1 8B + SciRIFF+Tülu | 63.8 |
| 3 | Llama 3.1 8B -Instruct + SciRIFF+Tülu | 63.4 |
| 4 | Llama 3.2 3B -Instruct + SciRIFF | 63.1 |
| 5 | Llama 3.2 3B -Instruct + SciRIFF +Tülu | 62.8 |
| 5 | Llama 3.2 3B + SciRIFF+Tülu | 62.8 |
| 5 | Llama 3.1 8B + SciRIFF | 62.8 |
| 8 | Llama 3.2 3B + SciRIFF | 61.8 |
| 9 | GPT-5 | 61.1 |
| 10 | Qwen 2.5 1.5B -Instruct + SciRIFF | 60.6 |
| 11 | GPT-4o | 60.4 |
| 12 | SciLitLLM 7B | 60.3 |
| 13 | Kimi-K2 | 60.0 |
| 14 | Gemini-2.5-Pro | 59.8 |
| 15 | Qwen 2.5 1.5B -Instruct + SciRIFF +Tülu | 59.7 |
| 16 | DeepSeek-V3.1 | 59.2 |
| 17 | Qwen 2.5 1.5B + SciRIFF +Tülu | 59.1 |
| 18 | GPT-4o-mini | 58.0 |
| 19 | Qwen 2.5 1.5B + SciRIFF | 57.2 |
| 20 | Llama 3.1 8B -Instruct | 50.5 |
| 21 | Llama 3.2 3B -Instruct | 44.0 |
| 22 | BioMedical-Llama3 8B | 41.1 |
| 23 | Llama 3.1 8B + Tülu | 40.0 |
| 24 | Llama 3.2 3B + Tülu | 39.0 |
| 25 | CodeLlama 7B | 38.1 |
| 26 | Qwen 2.5 1.5B -Instruct | 37.1 |
| 27 | Qwen 2.5 1.5B + Tülu | 29.1 |
| 28 | Llama 2 7B | 19.5 |
| 29 | BioMistral 7B | 19.1 |

### SPIQA

[论文 v3 · 表 3](https://arxiv.org/html/2407.09413v3) · 3 个测试集 · 14 个配置 · sorted by **test-A L3S** (higher is better).

> L3Score（作者提出的 LLM 打分指标）在 test-A、test-B、test-C 上的结果。“(微调)”为作者在 SPIQA 训练集上微调的版本。METEOR、ROUGE-L 等其他指标见论文。

| Rank | Model / system | test-A L3S (/ 100) | test-B L3S (/ 100) | test-C L3S (/ 100) |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-4o | 64.00 | 46.22 | 46.68 |
| 2 | Claude 3 (Opus) | 61.26 | 49.54 | 43.88 |
| 3 | GPT-4 Vision | 56.67 | 43.62 | 40.85 |
| 4 | Gemini 1.5 Flash | 54.20 | 36.04 | 36.67 |
| 5 | Gemini 1.5 Pro | 53.49 | 43.27 | 36.72 |
| 6 | LLaVA-1.5-7B (微调) | 45.45 | 33.50 | 32.40 |
| 7 | InstructBLIP-7B (微调) | 43.90 | 31.82 | 33.48 |
| 8 | Gemini Pro Vision | 43.85 | 31.84 | 31.98 |
| 9 | InternLM-XC | 18.28 | 12.47 | 11.84 |
| 10 | CogVLM | 16.89 | 9.60 | 12.52 |
| 11 | LLaVA-1.5-7B | 13.86 | 9.63 | 9.53 |
| 12 | XGen-MM | 13.74 | 8.18 | 10.66 |
| 13 | InstructBLIP-7B | 7.50 | 7.07 | 8.79 |
| 14 | SPHINX-v2 | 3.34 | 1.65 | 3.32 |

### SUPER

[论文 v1 · 表 4](https://arxiv.org/html/2409.07440v1) · Expert 集 · 9 个智能体配置 · sorted by **Accuracy** (higher is better).

> Expert 集上的任务准确率与里程碑（Landmarks）完成率，每行为“智能体 · 模型”。GPT-4o 的数值为 3 个随机种子平均，原表附带的 ± 未收录。

| Rank | Model / system | Accuracy % | Landmarks % |
| ---: | --- | ---: | ---: |
| 1 | SWE-Agent · GPT-4o | 16.3 | 36.8 |
| 2 | React-Super · GPT-4o | 14.4 | 42.6 |
| 3 | React · GPT-4o | 12.2 | 33.6 |
| 4 | React-Super · Llama 3.1 70B | 6.1 | 9.6 |
| 5 | React-Super · GPT-4o mini | 5.6 | 20.6 |
| 5 | SWE-Agent · Llama 3.1 70B | 5.6 | 4.8 |
| 7 | SWE-Agent · GPT-4o mini | 3.3 | 16.1 |
| 7 | React-Super · Mixtral 8x22B | 3.3 | 3.7 |
| 9 | SWE-Agent · Mixtral 8x22B | 1.1 | 0.0 |

### ScienceQA

[论文 v2 · 表 3](https://arxiv.org/html/2209.09513v2) · 测试集 · 22 个配置 · sorted by **平均** (higher is better).

> 测试集准确率：平均及自然科学（NAT）、社会科学（SOC）、语言（LAN）。每行为“模型 · 学习方式 · 输入→输出格式”（Q 问题、C 上下文、M 选项、A 答案、L 讲解、E 解释）。随机基线 39.83% 和人类 88.40% 不参与排名。2022 年论文，早期模型。许可说明：作者项目页（scienceqa.github.io）声明数据为 CC BY-NC-SA（非商用），而常用的 Hugging Face 镜像数据卡（derek-thomas/ScienceQA）标的是 CC BY-SA 4.0，两处声明不一致；使用时请以作者声明为准，不要把数据卡当作可商用授权。

| Rank | Model / system | 平均 % | NAT % | SOC % | LAN % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-3 (CoT) · 2-shot · QCM→ALE | 75.17 | 75.44 | 70.87 | 78.09 |
| 2 | GPT-3 (CoT) · 2-shot · QCM→AE | 74.61 | 76.60 | 65.92 | 77.55 |
| 3 | UnifiedQA BASE (CoT) · train set · QCM→ALE | 74.11 | 71.00 | 76.04 | 78.91 |
| 4 | GPT-3 · zero-shot · QCM→A | 74.04 | 75.04 | 66.59 | 78.00 |
| 5 | GPT-3 · 2-shot · QCM→A | 73.97 | 74.64 | 69.74 | 76.00 |
| 6 | UnifiedQA BASE (CoT) · train set · QCM→AE | 73.33 | 70.60 | 74.02 | 78.36 |
| 7 | UnifiedQA BASE · train set · QCM→A | 70.12 | 68.16 | 69.18 | 74.91 |
| 8 | VisualBERT · train set · QCM→A | 61.87 | 59.33 | 69.18 | 61.18 |
| 9 | Patch-TRM · train set · QCM→A | 61.42 | 65.19 | 46.79 | 65.55 |
| 10 | ViLT · train set · QCM→A | 61.14 | 60.48 | 63.89 | 60.27 |
| 11 | DFAF · train set · QCM→A | 60.72 | 64.03 | 48.82 | 63.55 |
| 12 | BAN · train set · QCM→A | 59.37 | 60.88 | 46.57 | 66.64 |
| 13 | Top-Down · train set · QCM→A | 59.02 | 59.50 | 54.33 | 61.82 |
| 14 | Q+C I +M only · train set · QC I M→A | 58.26 | 58.97 | 53.77 | 60.45 |
| 15 | Q+C T +M only · train set · QC T M→A | 56.61 | 57.28 | 49.04 | 61.36 |
| 16 | UnifiedQA SMALL · train set · QCM→A | 56.57 | 53.77 | 58.04 | 61.09 |
| 17 | MCAN · train set · QCM→A | 54.54 | 56.08 | 46.23 | 58.09 |
| 18 | Q+M only · train set · QM→A | 54.44 | 52.66 | 51.86 | 60.18 |
| 19 | UnifiedQA BASE · zero-shot · QCM→A | 48.46 | 50.13 | 44.54 | 48.18 |
| 20 | UnifiedQA SMALL · zero-shot · QCM→A | 45.79 | 47.78 | 40.49 | 46.00 |
| 21 | C I only · train set · C I→A | 39.87 | 41.34 | 29.25 | 45.45 |
| 22 | Q only · train set · Q→A | 39.85 | 41.34 | 27.22 | 47.00 |

### BioMysteryBench

[Anthropic 研究博客 · 图表数据标签](https://www.anthropic.com/research/Evaluating-Claude-For-Bioinformatics-With-BioMysteryBench) · Anthropic 官方报告 · 5 个 Claude 模型 · sorted by **Human-solvable** (higher is better).

> 数值取自官方报告两张柱状图上印出的数据标签（非正文表格）；正文只明写了 Opus 4.6 约 77%，与图中 77.4% 一致。我们另用像素标定（0%/100% 网格线）量了柱长，与标签相差均不到 0.3 个百分点。Human-solvable 为 76 道至少一位专家能解的题，Human-difficult 为 23 道专家组没解出的题；均为每题 5 次的平均准确率，误差棒为 bootstrap（未收录）。只评测了 Claude 系列。

| Rank | Model / system | Human-solvable % | Human-difficult % |
| ---: | --- | ---: | ---: |
| 1 | Claude Mythos Preview | 82.6 | 29.6 |
| 2 | Claude Opus 4.7 | 78.9 | 27.0 |
| 3 | Claude Opus 4.6 | 77.4 | 23.5 |
| 4 | Claude Sonnet 4.6 | 71.8 | 19.1 |
| 5 | Claude Haiku 4.5 | 36.8 | 5.2 |

### BixBench

[论文 v3 · §5 正文 + 图 4（图表数字化）](https://arxiv.org/html/2503.00096v3) · 2 个模型 · 3 种作答方式 · 选择题两列为图表估读 · sorted by **开放作答** (higher is better).

> 开放作答一列取论文 §5 正文报告值（Claude 3.5 Sonnet 21%、GPT-4o 15%，正文为整数）。两列选择题（带 ≈）的数值系从官方图表数字化读取的近似值，非官方公布的精确数字。原图：https://arxiv.org/html/2503.00096v3/figures/bixbenchresults_format_comparison.png （论文图 4）。做法：以 y 轴 0.0–0.4 刻度线做像素标定（约 17.6 像素 / 1 个百分点），量柱顶位置换算，保留一位小数，误差约 ±0.3 个百分点；同法量得的开放作答柱高约 21.8% / 15.7%，与正文一致。三列为开放作答、带拒答选项的选择题、无拒答选项的选择题；图中随机基线分别为 20% 和 25%（后两种）。仓库 Future-House/BixBench 的 v1.5 结果图与此图相同。

| Rank | Model / system | 开放作答 % | 选择题（可拒答） % | 选择题（不可拒答） % |
| ---: | --- | ---: | ---: | ---: |
| 1 | Claude 3.5 Sonnet | 21 | ≈24.8 | ≈40.2 |
| 2 | GPT-4o | 15 | ≈20.7 | ≈32.7 |

### DiscoveryBench

[论文 v1 · 图 4 左（PDF）](https://arxiv.org/pdf/2407.01725v1) · 3 种常规智能体 × 3 个 LLM · Oracle 配置单列 · sorted by **DB-Real HMS** (higher is better).

> HMS（假设匹配得分，0–100）。论文图 4 左侧其实是嵌在图里的数字表格，数值取自 PDF 文字层（精确值，非图表估读），已对照渲染图核对。DB-Real 为真实数据集任务，DB-Synth 为合成任务；论文 §5.1：Reflexion (Oracle) 在每轮结束后会拿到“oracle” HMS 作为反馈信号再改进，因此单列展示、不参与常规排名，也不进摘要和前三图；常规配置中 DB-Real 最高为 CodeGen · GPT-4-0125-preview（16.3）。NoDataGuess 基线（不看数据只猜，DB-Real：GPT-4o 0.0、GPT-4p 4.7、Llama-3 11.5）没有 DB-Synth 成绩，未收录。

| Rank | Model / system | DB-Real HMS (/ 100) | DB-Synth HMS (/ 100) |
| ---: | --- | ---: | ---: |
| | **常规配置（不使用 Oracle 反馈）** | | |
| 1 | CodeGen · GPT-4-0125-preview | 16.3 | 8.7 |
| 2 | React · GPT-4-0125-preview | 15.6 | 7.4 |
| 3 | CodeGen · GPT-4o | 15.5 | 14.1 |
| 4 | React · GPT-4o | 15.4 | 11.6 |
| 4 | DataVoyager · GPT-4o | 15.4 | 5.7 |
| 6 | DataVoyager · GPT-4-0125-preview | 13.9 | 6.9 |
| 7 | React · Llama-3-70B | 13.5 | 12.0 |
| 8 | CodeGen · Llama-3-70B | 12.1 | 10.9 |
| 9 | DataVoyager · Llama-3-70B | 11.5 | 11.7 |
| | **Reflexion (Oracle)：每轮结束后拿官方 HMS 作反馈，单列展示，不参与排名** | | |
| — | Reflexion (Oracle) · GPT-4o | 24.5 | 15.7 |
| — | Reflexion (Oracle) · Llama-3-70B | 22.5 | 23.2 |
| — | Reflexion (Oracle) · GPT-4-0125-preview | 19.5 | 12.9 |

### Terminal-Bench-Science

[Harbor official · rev10 / v7.0.1](https://hub.harborframework.com/orgs/terminal-bench-science/datasets/terminal-bench-science?leaderboard=v0-1-eval&tab=leaderboard) · 70 项任务 × 3 · 18 模型–智能体配置 · sorted by **解决率** (higher is better).

> 官方持续榜，12/08成绩快照，12/31核对不变；每任务三次独立试验，210次。成本与 tokens 为全套历史观察值，不是报价。Copilot Fusion 是路由系统；AA独立 mini-SWE-agent 协议不混。作者聚合各行分母210，5行未提供可用 trial telemetry (n_trials=0)，仅采用作者汇总，不声称逐条复核。

| Rank | Model / system | 解决率 (%) | 通过试验数 (/ 210) | 总成本 (USD) | 总 tokens |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Copilot Fusion · GitHub Copilot · max | 78.1 (SE 2.85 pp) | 164 | 1279.10 | 1576005205 |
| 2 | GPT-6 Astra · Codex · max | 68.1 (SE 3.22 pp) | 143 | 4997.46 | 2288326796 |
| 3 | Claude Opus 5.5 · Claude Code · max | 63.3 (SE 3.33 pp) | 133 | 4874.26 | 8746928164 |
| 4 | Claude Fable 5.1 · Claude Code · max | 40.0 (SE 3.38 pp) | 84 | 6247.14 | 3753292530 |
| 5 | Claude Opus 5 · Claude Code · max | 30.0 (SE 3.16 pp) | 63 | 6992.68 | 7266668313 |
| 6 | GPT-5.6 Sol · Codex · max | 22.4 (SE 2.88 pp) | 47 | 4221.87 | 8406870193 |
| 7 | Claude Fable 5 · Claude Code · max | 21.4 (SE 2.83 pp) | 45 | 14175.95 | 6363562181 |
| 8 | DeepSeek V4.1 Flash · Codex · max | 15.7 (SE 2.51 pp) | 33 | 385.93 | 14859405919 |
| 9 | Grok 4.7 · Grok Build · xhigh | 14.3 (SE 2.41 pp) | 30 | 3070.82 | 4206226774 |
| 10 | Gemini 3.8 Flash · mini-SWE-agent · high | 12.4 (SE 2.27 pp) | 26 | 1116.98 | 10499649912 |
| 11 | Claude Opus 4.8 · Claude Code · max | 10.5 (SE 2.11 pp) | 22 | 5837.72 | 6770231957 |
| 12 | GPT-5.6 Terra · Codex · max | 8.6 (SE 1.93 pp) | 18 | 1983.92 | 7618801416 |
| 13 | GLM 5.3 · Claude Code · max | 8.1 (SE 1.88 pp) | 17 | 2733.16 | 8486097200 |
| 14 | Kimi K3 · Claude Code · max | 7.1 (SE 1.78 pp) | 15 | 1523.80 | 3191602969 |
| 14 | Grok 4.6 · Grok Build · xhigh | 7.1 (SE 1.78 pp) | 15 | 3344.19 | 3709385002 |
| 16 | Gemini 3.7 Flash · mini-SWE-agent · high | 5.7 (SE 1.60 pp) | 12 | 1296.59 | 12023077591 |
| 17 | DeepSeek V4 Pro · Codex · max | 3.8 (SE 1.32 pp) | 8 | 1120.15 | 11201441597 |
| 18 | GPT-5.6 Luna · Codex · max | 3.3 (SE 1.24 pp) | 7 | 383.20 | 14246922352 |

### CritPt

[官方排行榜（GitHub / critpt.com）](https://github.com/CritPt-Benchmark/CritPt) · CritPt v2 · 70 个测试挑战 · 11 个模型 · sorted by **挑战准确率** (higher is better).

> 取自 CritPt 官方 v2 排行榜（GitHub README，与 critpt.com 同表）：挑战准确率为 70 个测试挑战各跑 5 次的平均准确率。模型名照抄官方写法。题目由 50 多位物理研究者依据自己未发表的研究编写，覆盖凝聚态、量子、天体、高能等方向。论文（arXiv:2509.26574）表 3 是旧版数据集上的早期结果，Artificial Analysis 另有独立评测（https://artificialanalysis.ai/evaluations/critpt-v2），口径不同，均未混入。

| Rank | Model / system | 挑战准确率 % |
| ---: | --- | ---: |
| 1 | gpt-6-astra | 83.1 |
| 2 | gpt-6-1-sol | 82.0 |
| 3 | claude-opus-5-5 | 77.7 |
| 4 | gpt-5-6-sol | 74.9 |
| 5 | muse-wonder-full | 73.1 |
| 6 | gemini-4-argon | 72.9 |
| 7 | claude-fable-5-1 | 72.0 |
| 8 | muse-wonder | 69.7 |
| 9 | grok-4-7 | 50.6 |
| 10 | deepseek-v4-1-flash-1017 | 50.0 |
| 11 | gpt-5 | 28.9 |

### HLE-Diamond

[lastexam.ai 官方博客（2026-09-22）· 主结果表](https://lastexam.ai/blog/hle-diamond) · 官方公布 · 10 个模型 · 不使用工具 · sorted by **Overall** (higher is better).

> HLE-Diamond 是 Humanity's Last Exam 的 1,000 题精炼子集（500 道推理题 + 500 道知识题），涵盖数学、自然科学及人文等学科，并非纯科学基准。数值全部取自官方博客主结果表：所有模型均为 reasoning high、输出上限 128k token、不使用工具。总分与两类子分的平均值一致（已校验）。博客另有一张“使用工具（web+code）”的对比表，模型集合不同，未并入本榜。

| Rank | Model / system | Overall % | Reasoning % | Knowledge % |
| ---: | --- | ---: | ---: | ---: |
| 1 | Claude Fable 5.2 | 74.3 | 79.4 | 69.2 |
| 2 | GPT-6.2 Astra | 66.6 | 78.8 | 54.4 |
| 3 | Gemini 4 Neon | 65.2 | 76.4 | 54.0 |
| 4 | Gemini 4 Carbon | 63.6 | 72.0 | 55.2 |
| 5 | GPT-6.2 Sol | 58.3 | 69.0 | 47.6 |
| 6 | Claude Opus 5.5 | 54.6 | 62.4 | 46.8 |
| 7 | Muse Wonder | 34.7 | 43.2 | 26.2 |
| 8 | Claude Sonnet 5.5 | 33.1 | 42.4 | 23.8 |
| 9 | Kimi K3.1 Pro | 29.5 | 33.6 | 25.4 |
| 10 | Grok 4.7 | 22.8 | 31.2 | 14.4 |

### HiPhO

[PhyArena 官方排行榜（HiPhO 页）](https://phyarena.github.io/) · 官方 PhyArena 榜 · 45 个模型/系统 · 13 场 2024–2025 奥赛 · sorted by **平均分（13 场）** (higher is better).

> 数值取自官方 PhyArena 排行榜页面（2026-12-08 抓取渲染后的表格；数据文件 data/hipho.json 标注版本 2025-09-16）。“平均分”为 13 场考试原始卷面分的算术平均（各场满分不同，与官网排序口径一致，我们已逐行复算核对）；金牌数为 13 场中达到官方人类金牌线的场次数。只评理论部分，实验题与作图题不计。每个模型跑 8 次取平均。P1 / P1-VL 系列与 PhysicsMinions 由上海人工智能实验室开发（即榜单维护方）。

| Rank | Model / system | 平均分（13 场） (pts) | 金牌场次（/13） (golds) | IPhO 2025（满分 29.4） (pts) |
| ---: | --- | ---: | ---: | ---: |
| 1 | Gemini-3-Pro | 42.7 | 13 | 25.2 |
| 2 | P1-VL-235B-A22B + PhysicsMinions | 40.9 | 12 | 22.1 |
| 3 | GPT-5.2 (high) | 40.6 | 12 | 22.3 |
| 4 | P1-VL-235B-A22B | 39.3 | 12 | 21.0 |
| 5 | P1-235B-A22B + PhysicsMinions | 38.4 | 12 | 23.2 |
| 6 | Gemini-2.5-Pro | 37.7 | 12 | 22.7 |
| 7 | GPT-5 | 37.4 | 11 | 22.3 |
| 8 | DeepSeek-V3.2-Thinking | 36.9 | 11 | 20.2 |
| 9 | P1-235B-A22B | 35.9 | 12 | 21.2 |
| 10 | Grok-4 | 35.8 | 10 | 18.7 |
| 11 | o3 | 35.3 | 11 | 15.7 |
| 12 | P1-VL-30B-A3B | 35.0 | 9 | 17.9 |
| 13 | Qwen3-VL-235B-A22B-Thinking | 33.9 | 10 | 19.8 |
| 14 | Qwen3-235B-A22B-Thinking-2507 | 33.5 | 10 | 17.1 |
| 15 | P1-30B-A3B | 32.5 | 8 | 18.5 |
| 16 | GPT-OSS-120B (high) | 32.4 | 12 | 20.5 |
| 17 | o4-mini (high) | 32.2 | 6 | 16.0 |
| 18 | Gemini-2.5-Flash-Thinking | 32.1 | 12 | 20.2 |
| 19 | DeepSeek-R1 | 31.7 | 8 | 18.5 |
| 20 | o4-mini | 30.5 | 7 | 15.4 |
| 21 | Qwen3-235B-A22B | 30.2 | 8 | 17.8 |
| 22 | Kimi-K2-Thinking | 30.2 | 6 | 19.1 |
| 23 | Claude-4-Sonnet-Thinking | 30.0 | 8 | 19.0 |
| 24 | Qwen3-30B-A3B-Thinking-2507 | 29.9 | 6 | 15.6 |
| 25 | Qwen3-VL-30B-A3B-Thinking | 29.7 | 8 | 15.7 |
| 26 | Qwen3-32B | 29.5 | 7 | 15.7 |
| 27 | Kimi-K2-Instruct | 29.1 | 5 | 16.5 |
| 28 | GPT-OSS-120B | 28.7 | 5 | 16.9 |
| 29 | Intern-S1 | 28.3 | 4 | 15.9 |
| 30 | Claude-4-Sonnet | 26.5 | 2 | 15.7 |
| 31 | Qwen3-30B-A3B | 24.7 | 2 | 13.6 |
| 32 | DeepSeek-V3 | 24.0 | 1 | 13.6 |
| 33 | Mistral-Medium-3 | 20.4 | 1 | 14.2 |
| 34 | InternVL3-78B-Instruct | 18.3 | 0 | 12.9 |
| 35 | GLM-4.5V | 18.2 | 0 | 11.9 |
| 36 | LLaMA4-Scout-17B | 16.8 | 0 | 9.7 |
| 37 | GPT-4o | 16.2 | 1 | 10.2 |
| 38 | Qwen3-8B | 15.8 | 0 | 10.6 |
| 39 | Qwen2.5-VL-32B-Instruct | 15.1 | 0 | 9.9 |
| 40 | Qwen2.5-VL-72B-Instruct | 14.7 | 0 | 10.6 |
| 41 | InternVL3-38B-Instruct | 13.8 | 0 | 8.9 |
| 42 | InternVL3-9B-Instruct | 7.9 | 0 | 4.7 |
| 43 | Qwen2.5-VL-7B-Instruct | 6.5 | 0 | 3.5 |
| 44 | Phi-4-multimodal | 5.5 | 0 | 2.0 |
| 45 | DeepSeek-VL2 | 4.1 | 0 | 1.8 |

### MLE-bench

[openai/mle-bench README 主排行榜（commit 507f92e）](https://github.com/openai/mle-bench/blob/507f92e1138bb6e40dac5c6ee7a6758e6424bf97/README.md#leaderboard) · 官方 GitHub 主榜 · 28 条智能体提交 · 75 个 Kaggle 竞赛 · sorted by **All** (higher is better).

> 数值取自 MLE-bench 官方 README 主排行榜（固定在 commit 507f92e），指标为获得奖牌的竞赛比例（%），± 为官方给出的多种子标准误。条目按“智能体 · 所用 LLM · 运行时长”区分，同一智能体不同 LLM/时长分列。标“padded seeds”的条目依官方脚注：未完成的随机种子按失败计分补齐。官方说明自 2026-04-24 起暂停接收新提交。README 中“Additional Leaderboard Submissions”（使用了测试集反馈、与主榜不可直接比较）未并入。注意 MLE-bench 是机器学习工程基准，不是自然科学基准，收录于本库的“AI 研究智能体”方向。

| Rank | Model / system | All % | Low (= Lite) % | Medium % | High % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Famou-Agent 2.0 · Gemini-3-Pro-Preview · 24h | 64.44 ± 1.18 | 80.30 | 64.04 | 42.22 |
| 2 | AIBuildAI · Claude-Opus-4.6 · 24h | 63.11 ± 0.44 | 77.27 | 61.40 | 46.67 |
| 3 | CAIR MARS+ · Gemini-3-Pro-Preview · 24h | 62.67 ± 0.77 | 78.79 | 60.53 | 44.44 |
| 4 | MLEvolve · Gemini-3-Pro-Preview · 12h | 61.33 ± 1.33 | 80.30 | 57.89 | 42.22 |
| 4 | PiEvolve (Fractal AI Research) · Gemini-3-Pro-Preview · 24h | 61.33 ± 0.77 | 80.30 | 58.77 | 40.00 |
| 6 | Famou-Agent 2.0 · Gemini-2.5-Pro · 24h | 59.56 ± 0.89 | 75.76 | 57.89 | 40.00 |
| 7 | ML-Master 2.0 · Deepseek-V3.2-Speciale · 24h | 56.44 ± 2.47 | 75.76 | 50.88 | 42.22 |
| 8 | CAIR MARS · Gemini-3-Pro-Preview · 24h | 56.00 ± 1.54 | 74.24 | 52.63 | 37.78 |
| 9 | PiEvolve (Fractal AI Research) · Gemini-3-Pro-Preview · 12h | 52.00 ± 0.77 | 74.24 | 45.61 | 35.55 |
| 10 | Leeroo · Gemini-3-Pro-Preview · 24h | 50.67 ± 1.33 | 68.18 | 44.74 | 40.00 |
| 11 | Thesis · gpt-5-codex · 24h | 48.44 ± 3.64 | 65.15 | 45.61 | 31.11 |
| 12 | CAIR MLE-STAR-Pro-1.5 · Gemini-2.5-Pro · 24h | 44.00 ± 1.33 | 68.18 | 34.21 | 33.33 |
| 13 | Famou-Agent · Gemini-2.5-Pro · 24h | 43.56 ± 0.89 | 62.12 | 36.84 | 33.33 |
| 14 | Operand ensemble · gpt-5 (low verbosity/effort) · 24h | 39.56 ± 0.44 | 63.64 | 33.33 | 20.00 |
| 15 | CAIR MLE-STAR-Pro-1.0 · Gemini-2.5-Pro · 12h | 38.67 ± 0.77 | 66.67 | 25.44 | 31.11 |
| 16 | InternAgent · deepseek-r1 · 12h | 36.44 ± 1.18 | 62.12 | 26.32 | 24.44 |
| 17 | R&D-Agent · gpt-5 · 12h | 35.11 ± 0.44 | 68.18 | 21.05 | 22.22 |
| 18 | Neo multi-agent · undisclosed · 36h | 34.22 ± 0.89 | 48.48 | 29.82 | 24.44 |
| 19 | AIRA-dojo · o3 · 24h | 31.60 ± 0.82 | 55.00 | 21.97 | 21.67 |
| 20 | R&D-Agent · o3 + GPT-4.1 · 24h | 30.22 ± 0.89 | 51.52 | 19.30 | 26.67 |
| 21 | ML-Master · deepseek-r1 · 12h | 29.33 ± 0.77 | 48.48 | 20.18 | 24.44 |
| 22 | R&D-Agent · o1-preview · 24h | 22.40 ± 0.50 | 48.18 | 8.95 | 18.67 |
| 23 | AIDE · o1-preview · 24h | 17.12 ± 0.61 | 35.91 | 8.45 | 11.67 |
| 24 | AIDE · gpt-4o-2024-08-06 · 24h | 8.63 ± 0.54 | 18.55 | 3.06 | 8.15 |
| 25 | AIDE · claude-3-5-sonnet-20240620 · 24h | 7.56 ± 1.60 | 19.70 | 2.63 | 2.22 |
| 26 | OpenHands · gpt-4o-2024-08-06 · 24h | 4.89 ± 0.44 | 12.12 | 1.75 | 2.22 |
| 27 | AIDE · llama-3.1-405b-instruct · 24h | 3.33 ± 0.38 | 10.23 | 0.66 | 0.00 |
| 28 | MLAB · gpt-4o-2024-08-06 · 24h | 1.60 ± 0.27 | 4.55 | 0.00 | 0.00 |

### UGPhysics

[论文 v4 · 表「Main Results on UGPhysics」（LaTeX 源码）](https://arxiv.org/abs/2502.00334v4) · 论文 v4 主表 · 33 个 LLM · 5,520 道中英双语题 · sorted by **Average** (higher is better).

> 数值由脚本直接从 arXiv v4 的 LaTeX 源码主结果表（tab: main_results）解析，单位为准确率 %。Average 为 Overall EN 与 Overall ZH 的平均（已逐行校验）。表中模型分为闭源、开源对话、数学专用、o1 类与“新增结果”几组，这里合并按 Average 排序。论文发布较早，未包含最新一代模型。

| Rank | Model / system | Average % | Overall EN % | Overall ZH % | 力学与热学 EN % | 电磁学 EN % | 近代物理 EN % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | DeepSeek-R1 | 56.34 | 57.16 | 55.53 | 55.49 | 54.50 | 59.90 |
| 2 | OpenAI-o1-mini-2024-09-12 | 49.78 | 49.96 | 49.60 | 48.47 | 43.58 | 54.06 |
| 3 | DeepSeek-R1-Distill-Llama-70B | 40.17 | 45.96 | 34.38 | 43.24 | 42.93 | 49.91 |
| 4 | Qwen2.5-Math-72B-Instruct | 39.52 | 39.60 | 39.44 | 39.54 | 35.87 | 41.19 |
| 5 | Mistral-Large-Instruct-2407 | 39.28 | 40.65 | 37.92 | 38.06 | 38.33 | 44.20 |
| 6 | GPT-4o-2024-08-06 | 38.66 | 39.29 | 38.01 | 36.97 | 36.40 | 42.80 |
| 7 | QwQ-32B-Preview | 37.34 | 37.37 | 37.30 | 36.84 | 35.65 | 38.61 |
| 8 | Qwen2.5-72B-Instruct | 36.22 | 35.98 | 36.47 | 35.96 | 33.19 | 37.13 |
| 9 | Phi-4 | 35.30 | 37.16 | 33.44 | 34.13 | 36.51 | 40.45 |
| 10 | DeepSeek-R1-Distill-Qwen-32B | 31.93 | 36.11 | 27.75 | 35.22 | 33.40 | 38.09 |
| 11 | LLaMA3.3-70B-Instruct | 30.97 | 35.87 | 26.07 | 33.61 | 33.30 | 39.18 |
| 12 | LLaMA3.1-70B-Instruct | 27.68 | 29.86 | 25.51 | 27.90 | 26.98 | 32.98 |
| 13 | GPT-4o-mini-2024-07-18 | 27.64 | 28.51 | 26.78 | 27.81 | 24.84 | 30.72 |
| 14 | DeepSeek-R1-Distill-Qwen-7B | 24.64 | 29.17 | 20.11 | 29.25 | 27.41 | 29.80 |
| 15 | Mistral-Small-Instruct-2409 | 23.66 | 25.72 | 21.59 | 22.71 | 22.70 | 29.97 |
| 16 | Qwen2.5-Math-7B-Instruct | 22.69 | 24.71 | 20.67 | 23.84 | 22.38 | 26.53 |
| 17 | Qwen2.5-7B-Instruct | 22.55 | 24.62 | 20.49 | 23.89 | 24.09 | 25.57 |
| 18 | OpenMath2-Llama-3.1-70B | 21.30 | 22.75 | 19.86 | 20.31 | 22.16 | 25.44 |
| 19 | Yi-1.5-34B-Chat | 17.85 | 20.58 | 15.13 | 18.79 | 18.63 | 23.17 |
| 20 | NuminaMath-7B-CoT | 16.18 | 15.60 | 16.76 | 13.60 | 14.45 | 18.06 |
| 21 | Mathstral-7B-v0.1 | 16.12 | 17.45 | 14.80 | 14.82 | 17.77 | 19.94 |
| 22 | Yi-1.5-9B-Chat | 15.56 | 17.61 | 13.51 | 16.00 | 15.85 | 19.94 |
| 23 | DeepSeek-Math-7B-Instruct | 15.03 | 16.21 | 13.84 | 13.25 | 16.49 | 19.07 |
| 24 | DeepSeek-Math-7B-RL | 14.99 | 16.58 | 13.41 | 15.17 | 15.20 | 18.54 |
| 25 | Mistral-Nemo-Instruct-2407 | 14.81 | 16.00 | 13.62 | 14.08 | 14.78 | 18.41 |
| 26 | Ministral-8B-Instruct-2410 | 13.73 | 16.39 | 11.07 | 13.95 | 15.52 | 19.20 |
| 27 | DeepSeek-R1-Distill-Llama-8B | 13.11 | 18.37 | 7.84 | 16.35 | 17.13 | 20.90 |
| 28 | LLaMA3.1-8B-Instruct | 12.45 | 14.66 | 10.25 | 12.64 | 14.35 | 16.80 |
| 29 | Skywork-o1-Open-Llama-3.1-8B | 12.03 | 14.42 | 9.64 | 13.47 | 14.45 | 15.36 |
| 30 | Yi-1.5-6B-Chat | 10.24 | 12.26 | 8.21 | 10.99 | 11.99 | 13.66 |
| 31 | OpenMath2-Llama-3.1-8B | 9.05 | 10.27 | 7.83 | 8.63 | 10.17 | 11.95 |
| 32 | DeepSeek-V2-Lite-Chat | 6.97 | 7.77 | 6.18 | 6.50 | 6.75 | 9.47 |
| 33 | DeepSeek-MOE-16B-Chat | 4.68 | 5.36 | 4.00 | 3.75 | 4.93 | 7.16 |

### OlympicArena

[论文 v2 · 表「main results」（LaTeX 源码）](https://arxiv.org/abs/2406.12753v2) · 论文 v2 主表 · 3 种设置 · 7 个学科 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主结果表解析。三种设置分组排名：LMM 直接看图文交错题；LLM 只看文本；“图像描述 + LLM”先把图转成描述再交给 LLM。同名模型（如 GPT-4o）在不同设置下分别出现。CS 一列为 Pass@1，其余为准确率。论文为 2024 年版本，模型较旧。

| Rank | Model / system | Overall % | Math % | Physics % | Chemistry % | Biology % | Geography % | Astronomy % | CS (Pass@1) % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **LMMs（图文交错输入）** | | | | | | | | |
| 1 | GPT-4o | 39.97 | 28.67 | 29.71 | 46.69 | 52.18 | 56.23 | 43.91 | 9.00 |
| 2 | GPT-4V | 32.76 | 19.27 | 24.83 | 41.45 | 46.79 | 49.62 | 32.46 | 7.00 |
| 3 | Claude3 Sonnet | 23.13 | 7.52 | 18.16 | 29.27 | 38.96 | 40.13 | 25.02 | 1.45 |
| 4 | Gemini Pro Vision | 20.97 | 6.28 | 12.47 | 28.14 | 37.48 | 37.42 | 20.20 | 1.45 |
| 5 | Qwen-VL-Max | 20.65 | 6.93 | 12.36 | 23.79 | 36.00 | 40.19 | 23.39 | 0.77 |
| 6 | LLaVA-NeXT-34B | 17.38 | 3.03 | 10.06 | 21.45 | 33.18 | 36.92 | 18.15 | 0.18 |
| 7 | InternVL-Chat-V1.5 | 16.63 | 6.03 | 9.25 | 19.12 | 30.39 | 32.96 | 15.94 | 0.38 |
| 8 | Yi-VL-34B | 14.49 | 2.94 | 9.94 | 19.81 | 27.73 | 25.16 | 16.60 | 0.00 |
| 9 | Qwen-VL-Chat | 6.90 | 1.73 | 4.25 | 8.64 | 12.13 | 13.77 | 7.85 | 0.00 |
| | **LLMs（纯文本输入）** | | | | | | | | |
| 1 | GPT-4o（纯文本） | 38.17 | 28.33 | 29.54 | 46.24 | 49.42 | 48.36 | 43.25 | 8.46 |
| 2 | GPT-4（纯文本） | 32.37 | 19.46 | 24.77 | 42.52 | 46.47 | 44.97 | 33.44 | 7.78 |
| 3 | Qwen1.5-32B-Chat（纯文本） | 23.69 | 9.65 | 14.54 | 29.84 | 38.58 | 40.69 | 28.05 | 0.51 |
| 4 | Claude3 Sonnet（纯文本） | 23.02 | 7.76 | 17.24 | 29.46 | 38.25 | 40.94 | 24.04 | 1.62 |
| 5 | GPT-3.5（纯文本） | 18.27 | 7.27 | 10.92 | 23.03 | 31.19 | 31.13 | 16.93 | 3.85 |
| 6 | Yi-34B-Chat（纯文本） | 17.31 | 3.06 | 9.77 | 23.53 | 32.67 | 35.03 | 18.15 | 0.17 |
| 7 | Internlm2-20B-Chat（纯文本） | 16.62 | 5.88 | 9.48 | 18.36 | 31.90 | 32.14 | 16.03 | 0.60 |
| 8 | Qwen-7B-Chat（纯文本） | 4.31 | 1.58 | 3.74 | 7.01 | 7.31 | 4.53 | 5.48 | 0.00 |
| | **图像描述 + LLMs** | | | | | | | | |
| 1 | GPT-4o（图像描述 + LLM） | 38.50 | 28.27 | 29.71 | 45.87 | 51.16 | 49.12 | 43.17 | 9.57 |
| 2 | GPT-4（图像描述 + LLM） | 33.00 | 19.46 | 26.21 | 41.58 | 45.89 | 48.18 | 35.00 | 7.63 |
| 3 | Qwen1.5-32B-Chat（图像描述 + LLM） | 23.43 | 9.56 | 14.31 | 29.84 | 38.51 | 40.75 | 27.20 | 0.60 |
| 4 | Claude3 Sonnet（图像描述 + LLM） | 23.10 | 7.52 | 18.10 | 29.84 | 38.77 | 41.14 | 22.65 | 2.39 |
| 5 | GPT-3.5（图像描述 + LLM） | 18.83 | 7.16 | 14.48 | 23.97 | 30.94 | 33.52 | 18.56 | 4.70 |
| 6 | Internlm2-20B-Chat（图像描述 + LLM） | 17.07 | 5.94 | 10.40 | 20.25 | 31.00 | 32.52 | 16.93 | 0.73 |
| 7 | Yi-34B-Chat（图像描述 + LLM） | 16.72 | 3.01 | 9.94 | 21.45 | 31.26 | 34.78 | 17.33 | 0.17 |
| 8 | Qwen-7B-Chat（图像描述 + LLM） | 4.89 | 1.76 | 3.56 | 6.75 | 7.83 | 7.17 | 6.87 | 0.00 |

### PHYBench

[论文 v2 · 附录表 performance_with_uncertainty（LaTeX 源码）](https://arxiv.org/abs/2504.16074v2) · 论文 v2 附录表 · 19 个模型 · 500 道原创物理题 · sorted by **EED Score** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码附录表解析。EED Score（0–100）按表达式树编辑距离给部分分，Accuracy 为完全正确率；± 为论文给出的 EED 标准差。论文报告人类基线（81 名北大物理学生）准确率 61.9%、EED 70.4，未并入排名。官方另有实时榜 phybench.cn/leaderboard，本表为论文快照。

| Rank | Model / system | EED Score (/ 100) | Accuracy % |
| ---: | --- | ---: | ---: |
| 1 | Gemini 2.5 Pro | 49.40 ± 1.71 | 36.65 |
| 2 | o3 (high) | 46.30 ± 1.72 | 34.58 |
| 3 | o4 mini (high) | 41.95 ± 1.68 | 29.33 |
| 4 | DeepSeek-R1 | 37.78 ± 1.59 | 24.88 |
| 5 | o3 mini (high) | 37.22 ± 1.57 | 24.92 |
| 6 | o4 mini | 36.44 ± 1.66 | 24.77 |
| 7 | o3 mini | 33.21 ± 1.59 | 21.13 |
| 8 | Grok 3 Beta | 31.94 ± 1.56 | 21.09 |
| 9 | Gemini 2.0 Flash Thinking | 30.25 ± 1.48 | 17.93 |
| 10 | o1 | 27.46 ± 2.03 | 10.72 |
| 11 | Claude 3.7 Sonnet Thinking | 27.12 ± 1.44 | 15.25 |
| 12 | o3 mini (low) | 25.34 ± 1.85 | 8.13 |
| 13 | DeepSeek-V3 | 24.17 ± 1.39 | 13.45 |
| 14 | Claude 3.7 Sonnet | 23.73 ± 1.35 | 12.78 |
| 15 | GPT-4.1 | 23.71 ± 1.44 | 13.18 |
| 16 | GPT-4o | 15.35 ± 1.11 | 6.89 |
| 17 | Qwen2.5-max | 13.92 ± 1.04 | 6.03 |
| 18 | QwQ-32B | 4.54 ± 0.94 | 1.58 |
| 19 | DeepSeek-R1-Distill-Qwen-32B | 3.19 ± 0.71 | 0.70 |

### LLM-SRBench

[论文 v2 · 表 bench-results（LaTeX 源码）](https://arxiv.org/abs/2504.10415v2) · 论文 v2 主表 · 4 种方法 × 3 个 LLM · sorted by **LSR-Transform SA** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主结果表解析。SA 为符号准确率（%），Acc0.1 为数值精度达标率（%）；表中的 NMSE 列未收录。行名为“发现方法 · 底座 LLM”。LSR-Transform 为变换后的已知物理方程，LSR-Synth 为四个学科的合成方程。

| Rank | Model / system | LSR-Transform SA % | LSR-Transform Acc0.1 % | Chem SA % | Bio SA % | Phys SA % | MatSci SA % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | LLM-SR · GPT-4o-mini | 31.53 | 39.640 | 11.11 | 16.66 | 9.91 | 20.24 |
| 2 | LLM-SR · Llama-3.1-8B-Instruct | 30.63 | 38.550 | 8.33 | 25.30 | 6.97 | 4.10 |
| 3 | LaSR · GPT-3.5-turbo | 12.61 | 47.740 | 0.00 | 0.00 | 6.81 | 20.66 |
| 4 | LLM-SR · GPT-3.5-turbo | 10.81 | 10.810 | 0.00 | 0.00 | 0.00 | 12.42 |
| 5 | SGA · GPT-4o-mini | 9.91 | 8.110 | 0.00 | 4.16 | 4.54 | 0.00 |
| 6 | Direct Prompting (DataBlind) · GPT-4o-mini | 7.21 | 6.306 | 0.00 | 0.00 | 4.54 | 0.00 |
| 7 | LaSR · GPT-4o-mini | 6.31 | 50.450 | 2.77 | 8.33 | 9.91 | 28.12 |
| 8 | LaSR · Llama-3.1-8B-Instruct | 5.41 | 45.940 | 0.00 | 4.16 | 4.54 | 8.21 |
| 9 | Direct Prompting (DataBlind) · Llama-3.1-8B-Instruct | 3.61 | 1.801 | 0.00 | 0.00 | 0.00 | 0.00 |
| 10 | SGA · Llama-3.1-8B-Instruct | 2.70 | 0.909 | 0.00 | 0.00 | 0.00 | 0.00 |
| 11 | Direct Prompting (DataBlind) · GPT-3.5-turbo | 2.10 | 1.801 | 0.00 | 0.00 | 0.00 | 0.00 |
| 12 | SGA · GPT-3.5-turbo | 0.00 | 0.909 | 0.00 | 0.00 | 2.27 | 0.00 |

### NewtonBench

[论文 v3 · 表 tab:main（LaTeX 源码）](https://arxiv.org/abs/2510.07172v3) · 论文 v3 主表 · 11 个 LLM × 2 种智能体配置 · 12 个物理领域 · sorted by **平均 SA** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码主表解析（表中每格为 \xxxscore{均值}{标准差} 宏，四次运行的均值 ± 标准差）。SA 为符号准确率（%），RMSLE 越低越好；“平均 SA”为 12 个领域、三种系统复杂度与三档难度的汇总平均，± 为论文给出的标准差。其余三列分别为 Vanilla Equation / Simple System / Complex System 设置下的 easy 档与 Complex System 的 hard 档。两种智能体配置分组排名，Token 消耗列未收录。

| Rank | Model / system | 平均 SA % | 平均 RMSLE (lower is better) | Vanilla 方程 · easy SA % | 简单系统 · easy SA % | 复杂系统 · easy SA % | 复杂系统 · hard SA % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| | **Vanilla Agent（仅实验交互）** | | | | | | |
| 1 | GPT-5 | 75.9 ± 1.260 | 0.2490 | 90.3 | 92.4 | 72.9 | 40.3 |
| 2 | Gemini-2.5-pro | 65.4 ± 1.403 | 0.3535 | 96.5 | 86.1 | 62.5 | 16.7 |
| 3 | GPT-5-mini | 53.1 ± 0.564 | 0.7193 | 89.6 | 78.5 | 50.0 | 4.9 |
| 4 | Gemini-2.5-flash | 50.6 ± 1.553 | 0.7904 | 93.1 | 79.9 | 41.0 | 5.6 |
| 5 | o4-mini | 47.8 ± 1.753 | 1.2373 | 88.9 | 68.1 | 47.2 | 2.8 |
| 6 | DeepSeek-R1 | 43.4 ± 1.369 | 1.3839 | 88.2 | 75.0 | 40.3 | 2.8 |
| 7 | Qwen3-235B | 30.9 ± 0.976 | 1.9385 | 81.9 | 51.4 | 28.5 | 0.7 |
| 8 | QwQ-32B | 28.5 ± 3.241 | 2.4270 | 74.3 | 47.2 | 20.8 | 0.0 |
| 9 | DeepSeek-V3 | 8.9 ± 1.319 | 3.0225 | 39.6 | 18.1 | 6.9 | 0.0 |
| 10 | GPT-4.1 | 5.8 ± 0.812 | 3.8241 | 16.7 | 12.5 | 6.9 | 0.7 |
| 11 | GPT-4.1-mini | 5.1 ± 0.777 | 4.3332 | 20.1 | 8.3 | 4.2 | 0.0 |
| | **Agent with Code Assistance（可调用代码解释器）** | | | | | | |
| 1 | GPT-5（代码辅助） | 73.3 ± 2.384 | 0.3793 | 90.3 | 88.2 | 74.3 | 38.2 |
| 2 | Gemini-2.5-pro（代码辅助） | 63.7 ± 1.080 | 0.3838 | 90.3 | 86.1 | 60.4 | 22.2 |
| 3 | GPT-5-mini（代码辅助） | 48.1 ± 2.153 | 0.7412 | 88.2 | 75.0 | 43.8 | 4.2 |
| 4 | o4-mini（代码辅助） | 45.1 ± 2.038 | 1.2078 | 87.5 | 67.4 | 43.1 | 5.6 |
| 5 | Gemini-2.5-flash（代码辅助） | 40.9 ± 1.297 | 1.1694 | 84.0 | 69.4 | 38.9 | 2.1 |
| 6 | DeepSeek-R1（代码辅助） | 37.4 ± 1.478 | 1.3415 | 73.6 | 58.3 | 38.2 | 2.8 |
| 7 | Qwen3-235B（代码辅助） | 33.7 ± 1.165 | 1.9420 | 75.7 | 61.8 | 26.4 | 0.0 |
| 8 | QwQ-32B（代码辅助） | 31.4 ± 1.698 | 2.0599 | 71.5 | 52.8 | 27.1 | 0.7 |
| 9 | GPT-4.1（代码辅助） | 18.9 ± 0.772 | 2.5044 | 52.1 | 29.2 | 13.2 | 2.1 |
| 10 | GPT-4.1-mini（代码辅助） | 14.7 ± 0.636 | 2.7830 | 35.4 | 18.8 | 13.2 | 0.7 |
| 11 | DeepSeek-V3（代码辅助） | 13.3 ± 1.403 | 2.8795 | 45.8 | 17.4 | 11.1 | 0.7 |

### CharXiv

[论文 v1 · 表 tab:main_result（LaTeX 源码）](https://arxiv.org/abs/2406.18521v1) · 论文 v1 主表 · 验证集 · 24 个 MLLM · arXiv 论文图表 · sorted by **推理题 · 总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表（验证集）解析，准确率（%）。按论文分为闭源/开源两组排名。人类（推理 80.50 / 描述 92.10）与随机基线（GPT-4o）未列入排名。带 * 的模型在论文中注明受输入分辨率限制。描述题细项：信息抽取、枚举、模式识别、计数、比较。官方另有在线榜单（charxiv.github.io）未收录。

| Rank | Model / system | 推理题 · 总体 % | 描述题 · 总体 % | 描述 · 信息抽取 % | 描述 · 枚举 % | 描述 · 模式识别 % | 描述 · 计数 % | 描述 · 比较 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | |
| 1 | GPT-4o | 47.10 | 84.45 | 82.44 | 89.18 | 90.17 | 85.50 | 59.82 |
| 2 | GPT-4V | 37.10 | 79.92 | 78.29 | 85.79 | 88.21 | 80.92 | 41.07 |
| 3 | Claude 3 Sonnet | 32.20 | 73.65 | 75.74 | 81.92 | 76.64 | 72.26 | 8.48 |
| 4 | Claude 3 Haiku | 31.80 | 65.08 | 69.87 | 69.98 | 64.85 | 61.83 | 8.04 |
| 5 | Claude 3 Opus | 30.20 | 71.55 | 75.62 | 73.69 | 73.58 | 70.48 | 26.79 |
| 6 | Reka Core | 28.90 | 55.60 | 58.90 | 50.52 | 65.72 | 71.25 | 10.71 |
| 7 | Reka Flash | 26.60 | 56.45 | 61.39 | 48.59 | 69.87 | 72.52 | 7.14 |
| 8 | Qwen VL Max | 24.70 | 41.48 | 50.42 | 28.41 | 53.71 | 51.15 | 4.46 |
| 9 | Reka Edge | 23.50 | 33.65 | 36.65 | 28.49 | 34.72 | 52.16 | 4.91 |
| 10 | Gemini 1.0 Pro | 22.80 | 54.37 | 67.97 | 39.23 | 60.48 | 62.60 | 8.93 |
| 11 | Qwen VL Plus | 16.00 | 28.93 | 33.33 | 17.92 | 32.10 | 56.23 | 2.23 |
| | **开源模型** | | | | | | | |
| 1 | InternVL Chat V1.5 | 29.20 | 58.50 | 69.63 | 52.95 | 53.06 | 64.63 | 5.80 |
| 2 | MGM HD Yi 34B | 25.00 | 52.68 | 53.86 | 55.04 | 65.50 | 53.94 | 2.23 |
| 2 | IXC2 4KHD | 25.00 | 54.65 | 61.09 | 54.08 | 51.53 | 59.80 | 6.70 |
| 4 | LLaVA 1.6 Yi 34B\* | 22.50 | 51.05 | 46.38 | 63.44 | 56.11 | 51.91 | 5.80 |
| 5 | MGM HD LLaMA3 8B | 19.00 | 44.42 | 49.41 | 39.23 | 51.09 | 55.98 | 1.79 |
| 6 | IXC2\* | 18.70 | 38.75 | 34.10 | 43.58 | 46.72 | 52.93 | 5.80 |
| 7 | MiniCPM-V2 | 18.50 | 35.77 | 39.74 | 36.56 | 26.42 | 44.53 | 5.36 |
| 8 | IDEFICS 2 | 18.20 | 32.77 | 36.12 | 27.28 | 40.83 | 43.26 | 3.12 |
| 9 | IDEFICS 2 Chatty | 17.80 | 41.55 | 34.88 | 54.56 | 45.63 | 44.27 | 6.70 |
| 10 | MoAI\* | 17.50 | 28.70 | 31.20 | 21.23 | 39.96 | 40.46 | 7.59 |
| 11 | DeepSeek VL | 17.10 | 45.80 | 49.11 | 45.20 | 42.79 | 60.31 | 4.91 |
| 12 | SPHINX V2\* | 16.10 | 30.25 | 35.59 | 24.37 | 41.05 | 29.52 | 1.79 |
| 13 | LLaVA 1.6 Mistral 7B\* | 13.90 | 35.40 | 34.70 | 33.98 | 48.91 | 42.49 | 8.48 |

### EMMA

[论文 v1 · 表 tab:main results（LaTeX 源码）](https://arxiv.org/abs/2501.05444v1) · 论文 v1 主表 · 全集 2,788 题 · 7 个 MLLM（直接作答/CoT）+ 1 个推理模型 · sorted by **EMMA 总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%）。主指标为 EMMA 全集总体；末列为 400 题 EMMA-mini 总体。o1 仅在 EMMA-mini 上评测（45.75），因缺全集成绩未列入排名；人类专家（EMMA-mini 77.75）与随机基线亦未列入。

| Rank | Model / system | EMMA 总体 % | 数学 % | 物理 % | 化学 % | 代码 % | EMMA-mini 总体 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| | **直接作答** | | | | | | |
| 1 | Claude 3.5 Sonnet | 35.08 | 25.34 | 33.97 | 40.90 | 38.65 | 34.00 |
| 2 | Gemini 2.0 Flash | 33.61 | 23.88 | 38.46 | 36.31 | 42.02 | 34.25 |
| 3 | InternVL2.5-78B | 33.50 | 31.39 | 38.46 | 35.20 | 31.91 | 35.25 |
| 4 | Qwen2-VL-72B-Instruct | 33.46 | 33.07 | 42.31 | 32.06 | 34.57 | 37.25 |
| 5 | GPT-4o | 32.42 | 27.24 | 38.46 | 31.89 | 40.07 | 35.25 |
| 6 | LLaVA-Onevision-72B | 27.33 | 27.69 | 35.90 | 25.26 | 28.72 | 27.25 |
| 7 | InternVL2-Llama3-76B | 25.07 | 25.11 | 22.44 | 24.06 | 27.84 | 25.50 |
| | **思维链（CoT）提示** | | | | | | |
| 1 | Claude 3.5 Sonnet（CoT） | 37.23 | 29.37 | 41.03 | 41.07 | 40.60 | 37.00 |
| 2 | GPT-4o（CoT） | 32.71 | 25.56 | 43.59 | 33.67 | 39.01 | 36.00 |
| 3 | Gemini 2.0 Flash（CoT） | 29.12 | 25.90 | 38.46 | 24.66 | 40.96 | 36.25 |
| 4 | Qwen2-VL-72B-Instruct（CoT） | 27.12 | 27.69 | 34.62 | 24.57 | 29.43 | 31.00 |
| 5 | InternVL2.5-78B（CoT） | 27.08 | 25.56 | 39.74 | 27.47 | 25.18 | 27.50 |
| 6 | LLaVA-Onevision-72B（CoT） | 23.82 | 22.42 | 15.38 | 22.70 | 30.67 | 25.25 |
| 7 | InternVL2-Llama3-76B（CoT） | 23.35 | 22.20 | 32.05 | 19.73 | 30.32 | 28.25 |
| | **推理模型** | | | | | | |
| 1 | Gemini 2.0 Flash Thinking | 38.06 | 31.61 | 56.41 | 37.93 | 43.44 | 43.50 |

### SeePhys

[论文 v8 · 表 table:level_performance（LaTeX 源码）](https://arxiv.org/abs/2505.19099v8) · 论文 v8 · 9 个 LLM + 19 个 MLLM · 初中至博士资格考试 8 个知识层级 · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v8 LaTeX 源码按知识层级的准确率表解析（%）。主指标为 Total。论文将 LLM 与 MLLM 分区报告，此处分组排名。人类专家（Total 86.5）未列入排名。层级缩写：BO/AO = 初级/高级奥赛，UG/SUG = 本科/高年级本科，MA = 硕士。

| Rank | Model / system | 总体 % | 初中 % | 高中 % | 初级奥赛 % | 高级奥赛 % | 本科 % | 高年级本科 % | 硕士 % | 博士资格 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **大语言模型（LLM）** | | | | | | | | | |
| 1 | DeepSeek-R1 | 42.2 | 54.9 | 46.9 | 47.7 | 31.9 | 49.9 | 34.2 | 49.0 | 41.2 |
| 2 | DeepSeek-V3 | 36.0 | 53.9 | 42.6 | 36.4 | 22.8 | 45.4 | 29.7 | 35.9 | 37.5 |
| 3 | Qwen3-235B-A22B | 31.1 | 47.1 | 33.7 | 31.8 | 20.4 | 41.2 | 25.1 | 31.7 | 30.7 |
| 4 | QwQ-32B | 29.7 | 47.1 | 42.2 | 44.9 | 15.5 | 40.0 | 20.1 | 32.4 | 24.0 |
| 5 | R1-Distilled-Llama-70B | 26.9 | 48.0 | 41.4 | 34.6 | 14.2 | 31.5 | 16.0 | 28.9 | 25.9 |
| 6 | Llama-4-Scout-17B | 24.8 | 48.0 | 36.5 | 31.8 | 11.3 | 28.5 | 14.2 | 28.3 | 26.1 |
| 7 | Qwen2.5-72B-Inst | 21.1 | 41.2 | 40.2 | 25.2 | 8.2 | 26.8 | 12.8 | 18.6 | 17.8 |
| 8 | Gemma3-27B | 16.9 | 21.6 | 36.5 | 30.8 | 5.1 | 23.1 | 9.1 | 15.2 | 11.9 |
| 9 | Llama-3.1-8B | 9.2 | 26.5 | 15.7 | 17.8 | 3.9 | 7.6 | 3.7 | 10.3 | 8.4 |
| | **多模态大模型（MLLM）** | | | | | | | | | |
| 1 | Gemini-2.5-Pro | 54.9 | 69.6 | 66.7 | 64.5 | 46.7 | 64.2 | 50.2 | 53.8 | 44.2 |
| 2 | o4-mini | 51.9 | 66.7 | 61.8 | 56.1 | 41.8 | 53.8 | 45.7 | 51.0 | 53.4 |
| 3 | o1 | 45.6 | 60.8 | 56.6 | 50.5 | 32.5 | 54.4 | 40.6 | 52.4 | 40.4 |
| 4 | Doubao-1.5-pro | 43.9 | 70.6 | 58.2 | 49.5 | 29.2 | 56.6 | 34.7 | 40.7 | 37.5 |
| 5 | o3-mini | 40.3 | 47.1 | 46.2 | 39.3 | 28.3 | 47.0 | 36.1 | 48.3 | 42.3 |
| 6 | GPT-4.1 | 35.3 | 51.0 | 52.6 | 41.1 | 17.0 | 39.7 | 31.1 | 42.1 | 35.6 |
| 7 | Claude-3.7-Sonnet | 34.6 | 52.9 | 51.8 | 43.0 | 16.7 | 41.4 | 26.5 | 33.8 | 32.4 |
| 8 | Qwen2.5-VL-72B-Inst | 24.2 | 61.8 | 42.2 | 29.0 | 10.4 | 29.9 | 14.6 | 18.6 | 19.4 |
| 9 | QVQ-72b-preview | 22.5 | 38.2 | 36.5 | 30.8 | 11.3 | 25.9 | 14.2 | 26.2 | 20.2 |
| 10 | GPT-4o | 21.9 | 37.3 | 39.0 | 34.6 | 7.5 | 23.4 | 15.5 | 24.1 | 21.8 |
| 11 | Llama-3.2-90B-Vision | 11.7 | 21.6 | 25.7 | 22.4 | 3.9 | 9.3 | 10.0 | 12.4 | 8.9 |
| 12 | Qwen2.5-VL-7B-Inst | 11.6 | 39.2 | 25.3 | 21.5 | 4.2 | 8.7 | 5.9 | 10.3 | 7.3 |
| 13 | Qwen2.5-VL-3B-Inst | 9.8 | 30.4 | 21.3 | 13.1 | 2.9 | 10.4 | 7.3 | 6.2 | 6.2 |
| 14 | Qwen2-VL-7B-Inst | 9.2 | 24.5 | 17.3 | 14.0 | 4.4 | 8.5 | 4.6 | 10.3 | 7.0 |
| 15 | LLaVA-NeXT-7B | 8.7 | 14.5 | 12.7 | 11.2 | 5.5 | 13.2 | 8.2 | 11.0 | 9.4 |
| 16 | Llama3.2-11B-Vision | 8.3 | 23.5 | 18.5 | 14.0 | 4.2 | 5.4 | 3.7 | 4.8 | 7.5 |
| 17 | Phi-4-multimodal | 7.6 | 20.6 | 12.4 | 12.1 | 4.4 | 7.0 | 5.0 | 8.3 | 4.9 |
| 18 | InternVL2.5-8B | 6.2 | 17.6 | 12.4 | 9.3 | 2.9 | 5.6 | 3.2 | 4.1 | 5.1 |
| 19 | LLaVA-OneVision-7B | 6.1 | 20.6 | 10.8 | 12.1 | 2.7 | 5.4 | 2.3 | 6.2 | 5.4 |

### BioBasicsBench

[OpenAI 官方页面（2026-11-06）· “Performance at xhigh reasoning effort” 表](https://openai.com/index/measuring-how-ai-agents-handle-wet-lab-science/) · OpenAI 官方页面 · 7 个模型 · xhigh 推理强度 · 100 项任务 × 每项 5 次尝试 · sorted by **平均奖励（xhigh）** (higher is better).

> 数值全部取自 OpenAI 官方页面“Performance at xhigh reasoning effort”表，仅收录该表列出的 7 个模型。平均奖励（Mean reward）为任务得分占可得分数的百分比，每个模型均为 100 项任务 × 5 次尝试；数值下方小字为官方给出的 95% 置信区间（按整任务重抽样得到，是置信区间而非标准误）。官方说明 xhigh 是全部 7 个模型都报告过的最高推理强度档位；页面另有 37 种模型×推理强度设置及 max 强度结果，仅以图表形式给出，未收录。该基准由 OpenAI 与 Ligo 合作构建，覆盖蛋白质方法、成像与流式、定量与检测、核酸方法、分子克隆 5 个领域。

| Rank | Model / system | 平均奖励（xhigh） % | 每任务输出 Token () |
| ---: | --- | ---: | ---: |
| 1 | GPT-6 Astra | 66.7 | 4704 |
| 2 | GPT-6.1 Sol | 62.0 | 5238 |
| 3 | GPT-5.6 Sol | 43.8 | 9099 |
| 4 | GPT-6 Luna | 38.3 | 13120 |
| 5 | GPT-5.5 | 35.4 | 11135 |
| 6 | GPT-5.4 | 33.2 | 13717 |
| 7 | GPT-5.2 | 31.2 | 27620 |

### FrontierExperiment

[FrontierExperiment 官方排行榜（Overall ranking，页面内嵌数据，2026-12-08 抓取）](https://blog.deepprinciple.com/frontierexperiment-leaderboard/) · Deep Principle 官方榜 · 18 个智能体 · 56 条共同完成的实验记录（共 100 条，化学/生命科学/材料/物理） · sorted by **总通过率** (higher is better).

> 数值取自 Deep Principle 官方 FrontierExperiment 排行榜页面内嵌的 Overall ranking 数据（2026-12-08 抓取；介绍文章见 blog.deepprinciple.com/introducing-frontierexperiment/）。排名口径为所有上榜智能体都完整作答的 56 条实验记录，每个智能体 168 道题（每条记录 3 个阶段各 1 题）；“总通过率”=通过题数/168，下方小字为官方给出的 95% bootstrap 区间（按记录重抽样 10,000 次）。阶段列为各阶段通过题数/56：Q1 实验设计、Q2 方案规划、Q3 数据分析。行名中 · 后为官方标注的智能体框架（Claude Code / Codex）；除 Hy4 flash、Seed-Evolving、Gemini 4 Argon 为 high 推理强度外均为 max。官方排除了完成记录不足的 MiniMax-M4，此处同样不列入；页面另有“直接作答模型”对比（仅 Q1/Q2），未收录。

| Rank | Model / system | 总通过率 % | Q1 实验设计 % | Q2 方案规划 % | Q3 数据分析 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Claude Fable 5.2 · Claude Code | 28.6 | 30.4 | 21.4 | 33.9 |
| 2 | GPT-6.2 Astra · Codex | 25.0 | 19.6 | 25.0 | 30.4 |
| 3 | Kimi K3.1 Pro · Claude Code | 23.8 | 12.5 | 23.2 | 35.7 |
| 4 | GPT-6 Astra · Codex | 23.2 | 8.9 | 25.0 | 35.7 |
| 5 | Gemini 4 Neon · Claude Code | 19.0 | 8.9 | 35.7 | 12.5 |
| 5 | GPT-6.1 Sol · Codex | 19.0 | 5.4 | 19.6 | 32.1 |
| 5 | GPT-6.2 Sol · Codex | 19.0 | 3.6 | 16.1 | 37.5 |
| 8 | Gemini 4 Carbon · Claude Code | 18.5 | 5.4 | 35.7 | 14.3 |
| 9 | Hy4 · Claude Code | 17.3 | 7.1 | 19.6 | 25.0 |
| 10 | Claude Opus 5.5 · Claude Code | 16.1 | 10.7 | 16.1 | 21.4 |
| 11 | Hy4 flash · Claude Code | 14.9 | 7.1 | 16.1 | 21.4 |
| 11 | Seed-Evolving · Claude Code | 14.9 | 8.9 | 14.3 | 21.4 |
| 13 | Qwen-4-Max · Claude Code | 14.3 | 7.1 | 21.4 | 14.3 |
| 14 | DeepSeek-V4.1-Flash · Claude Code | 13.1 | 3.6 | 16.1 | 19.6 |
| 14 | Gemini 4 Argon · Claude Code | 13.1 | 14.3 | 17.9 | 7.1 |
| 16 | MiMo V2.6 Pro · Claude Code | 12.5 | 8.9 | 14.3 | 14.3 |
| 17 | GLM-5.3 · Claude Code | 10.7 | 8.9 | 17.9 | 5.4 |
| 18 | GLM-5.4 · Claude Code | 8.9 | 0.0 | 16.1 | 10.7 |

### ChemPaperBench

[Hugging Face 官方数据卡 · “Performance across complexity levels” 表](https://huggingface.co/datasets/ITMO-NSS/ChemPaperBench) · 官方数据卡 · 6 个模型/系统 · 376 题 · 3 个复杂度等级 · sorted by **Level 1（低）** (higher is better).

> 数值取自 ChemPaperBench 官方 Hugging Face 数据卡中的“Performance across complexity levels”表（2026-12-08 抓取），得分为 0–1。官方只给出分等级成绩、未给总分，此处不自行加权合成；默认按 Level 1（227 题，单一来源直接检索）排序，Level 2（93 题，2–3 个来源综合 + 计算/多模态）与 Level 3（56 题，跨论文多步推理）见其余两列。MAS-RAG 为作者团队的多智能体 RAG 系统，ChemToolAgent 为工具增强智能体，其余为通用 LLM。

| Rank | Model / system | Level 1（低） () | Level 2（中） () | Level 3（高） () |
| ---: | --- | ---: | ---: | ---: |
| 1 | MAS-RAG | 0.70 | 0.62 | 0.50 |
| 2 | Gemini 2.5 Pro | 0.55 | 0.37 | 0.26 |
| 3 | GPT-5 | 0.52 | 0.34 | 0.21 |
| 4 | Deepseek v3.1 | 0.48 | 0.35 | 0.27 |
| 5 | Llama 4 | 0.46 | 0.31 | 0.03 |
| 5 | ChemToolAgent | 0.46 | 0.35 | 0.31 |

### TPBench

[论文 v1 · 表 tab:model_performance（LaTeX 源码）](https://arxiv.org/abs/2502.15815v1) · 论文 v1 · 57 题 · 10 个 LLM · 本科至科研 5 个难度档 · sorted by **难度 4 · 研究生 avg@5** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:model_performance 解析。论文表中为解题比例（0–1 小数），此处乘以 100 显示为百分比，未做其他换算。avg@5 为每题 5 次尝试的平均解出率，best@5 为 5 次中至少一次解出；论文括号内给出的每题标准差未收录。默认按难度 4（研究生）avg@5 排序，难度 5 为科研级。

| Rank | Model / system | 难度 4 · 研究生 avg@5 % | 难度 5 · 科研 avg@5 % | 难度 3 · 低年级研究生 avg@5 % | 难度 2 · 本科 avg@5 % | 难度 1 · 低年级本科 avg@5 % | 难度 5 · 科研 best@5 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | o3-mini (high) | 57 | 15 | 87 | 100 | 97 | 27 |
| 2 | DeepSeek-R1 | 49 | 7 | 76 | 98 | 95 | 18 |
| 3 | o1 (high) | 34 | 18 | 76 | 97 | 85 | 27 |
| 4 | DeepSeek-V3 | 11 | 0 | 29 | 80 | 72 | 0 |
| 5 | GPT-4o | 9 | 0 | 25 | 86 | 75 | 0 |
| 6 | Llama-3.1-70B | 4 | 0 | 11 | 52 | 45 | 0 |
| 6 | Qwen2.5-72B | 4 | 0 | 24 | 42 | 60 | 0 |
| 8 | QwQ-32B | 1 | 0 | 7 | 60 | 62 | 0 |
| 9 | Llama-3.1-8B | 0 | 0 | 2 | 18 | 30 | 0 |
| 9 | Qwen2.5-7B | 0 | 0 | 4 | 40 | 10 | 0 |

### ABench-Physics

[论文 v1 · 表 tab:Main-result（LaTeX 源码）](https://arxiv.org/abs/2507.04766v1) · 论文 v1 主表 · 15 个 LLM · Phy_A 400 题 + Phy_B 100 题动态集 · sorted by **Phy_A 准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析。论文表中为 0–1 小数，此处乘以 100 显示为百分比。Phy_A 为 400 道研究生/奥赛级静态题；Phy_B 为 100 道配有自动变体引擎的动态题，Static/Dynamic 分别为原题与变体题准确率，Δ 为两者之差（论文原表列，越小说明越稳健，此处不作排序依据）。

| Rank | Model / system | Phy_A 准确率 % | Phy_B 原题准确率 % | Phy_B 动态变体准确率 % | Phy_B 差值 Δ % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Gemini2.5-pro-reasoning | 43.0 | 75 | 53 | 22 |
| 2 | o3 | 37.8 | 79 | 51 | 28 |
| 3 | Gemini2.5-pro | 34.5 | 75 | 48 | 27 |
| 4 | DeepSeek-R1-0528 | 34.3 | 77 | 55 | 22 |
| 5 | o1 | 29.5 | 75 | 55 | 20 |
| 6 | o3mini | 28.3 | 75 | 55 | 20 |
| 7 | Claude-3.7-Sonnet-Thinking | 22.0 | 71 | 48 | 23 |
| 8 | DeepSeek-V3 | 21.5 | 70 | 50 | 20 |
| 9 | GPT4.1 | 21.3 | 70 | 51 | 19 |
| 10 | Qwen3-30B-A3B | 20.0 | 73 | 54 | 19 |
| 11 | Claude-3.7-Sonnet | 17.5 | 67 | 44 | 23 |
| 12 | QwQ-32B | 12.5 | 73 | 52 | 21 |
| 13 | GPT-4o-0513 | 10.0 | 59 | 39 | 20 |
| 14 | Qwen-Max | 8.3 | 54 | 28 | 26 |
| 15 | DeepSeek-R1-Distill-Qwen-32B | 2.3 | 49 | 22 | 27 |

### MicroVQA

[论文 v1 · 表 tab:results（LaTeX 源码）](https://arxiv.org/abs/2503.13399v1) · 论文 v1 主表 · 19 个 MLLM · 1,042 道显微图像选择题 · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%）。V = 专家图像理解，H = 假设生成，E = 实验方案设计。论文中 Claude-3.5-Sonnet 与 GPT-4o 带 * 号，表示曾用于生成选择题，可能影响横向比较；LLaVA-Mistral-7B 为 LLaVA-Med 的基座模型。论文按推理/大模型/小模型/医学模型分区，此处统一排名；随机基线（22.0）与人类（50.3）未列入排名。

| Rank | Model / system | 总体 % | V · 图像理解 % | H · 假设生成 % | E · 实验方案 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | o1 | 52.8 | 55.4 | 50.2 | 53.0 |
| 2 | Claude-3.5-Sonnet | 51.7 | 54.1 | 50.2 | 50.4 |
| 3 | Gemini-Pro-1.5 | 51.1 | 52.0 | 50.2 | 50.9 |
| 4 | Pixtral-Large | 49.8 | 50.8 | 49.5 | 48.7 |
| 5 | Qwen-2-VL-7b | 48.8 | 54.1 | 43.3 | 49.6 |
| 6 | Grok-2-Vision | 48.4 | 50.3 | 46.4 | 48.7 |
| 7 | Qwen-2-vl-72b-Instruct | 47.5 | 49.2 | 45.7 | 47.8 |
| 7 | VILA1.5-40b | 47.5 | 47.2 | 47.9 | 47.4 |
| 9 | Claude-3.5-Haiku | 47.1 | 48.0 | 43.8 | 51.7 |
| 10 | Gemini-Flash-1.5-8b | 46.7 | 48.7 | 43.6 | 49.1 |
| 11 | GPT-4o-mini | 46.2 | 48.5 | 43.6 | 47.0 |
| 12 | GPT-4o | 45.6 | 48.7 | 43.1 | 44.8 |
| 12 | Pixtral-12b | 45.6 | 46.9 | 44.8 | 44.8 |
| 14 | Llama-3.1-Nemotron-70b-Instruct | 44.2 | 44.9 | 43.3 | 44.8 |
| 15 | LLaVA-Med-Mistral-7B | 43.0 | 37.3 | 47.1 | 41.6 |
| 16 | Llama-3.2-90b-Vision-Instruct | 42.4 | 44.9 | 42.1 | 38.7 |
| 17 | VILA1.5-13b | 41.8 | 41.8 | 47.5 | 40.9 |
| 18 | LLaVA-Mistral-7B | 39.8 | 31.6 | 43.1 | 37.1 |
| 19 | Llama-3.2-11b-vision-instruct | 30.3 | 32.4 | 29.3 | 28.7 |

### PhysElite

[论文 v5 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2608.25097v5) · 论文 v5 主表 · 18 个模型 · 中英评测平均 · sorted by **答案准确率** (higher is better).

> 数值由脚本从 arXiv v5 LaTeX 源码主表解析，为中、英文评测的平均。答案准确率（Ans.，%）为主指标；过程分（Proc.）为逐步评估的过程得分。分领域列为答案准确率：力学、电磁学、近代物理、热学、光学。论文标注 Grok-4.2、o3-mini、GPT-5.2、Gemini-3-Pro、Kimi-K2-Thinking、Gemini-2.5 为开启扩展思考的推理模型；o3-mini、DeepSeek-V3、LLaMA-3.1-70B 为纯文本模型，评测时不输入图示。论文将闭源与开源模型分区列出，此处统一排名。人类基线（Ans. 48.5 / Proc. 65.2）未列入排名。

| Rank | Model / system | 答案准确率 % | 过程分 (pts) | 力学 % | 电磁学 % | 近代物理 % | 热学 % | 光学 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Grok-4.2 | 33.7 | 47.6 | 34.0 | 26.6 | 33.0 | 35.4 | 25.4 |
| 2 | Claude-Opus-4.6 | 28.1 | 49.6 | 27.2 | 20.9 | 24.7 | 33.1 | 21.3 |
| 3 | o3-mini | 26.2 | 43.9 | 25.3 | 20.4 | 26.8 | 28.4 | 19.6 |
| 4 | GPT-5.2 | 24.0 | 42.6 | 22.1 | 18.6 | 23.9 | 28.4 | 17.4 |
| 5 | Gemini-3-Pro | 21.8 | 41.4 | 21.9 | 15.5 | 20.0 | 23.7 | 16.1 |
| 6 | Kimi-K2-Thinking | 20.0 | 32.7 | 19.3 | 13.2 | 15.6 | 22.8 | 9.6 |
| 6 | Qwen3-VL-235B-A22B | 20.0 | 36.8 | 19.3 | 15.8 | 19.2 | 22.0 | 14.4 |
| 8 | Claude-Sonnet-4.5 | 18.5 | 33.6 | 17.5 | 14.7 | 18.5 | 23.7 | 12.6 |
| 9 | Gemini-2.5 | 17.9 | 36.8 | 16.9 | 14.2 | 20.7 | 20.9 | 13.5 |
| 10 | DeepSeek-V3 | 17.0 | 34.6 | 18.7 | 10.3 | 14.5 | 19.3 | 10.9 |
| 11 | Qwen3-VL-32B | 15.9 | 31.5 | 15.2 | 10.1 | 13.8 | 17.8 | 12.2 |
| 12 | Qwen-VL-Max | 14.3 | 30.7 | 14.6 | 8.5 | 12.0 | 16.5 | 9.6 |
| 13 | Qwen3-VL-8B | 11.6 | 23.2 | 12.2 | 5.4 | 10.9 | 12.6 | 6.1 |
| 14 | GPT-4o | 10.4 | 25.0 | 8.8 | 6.5 | 10.2 | 13.8 | 10.0 |
| 15 | Qwen2.5-VL-72B | 9.8 | 21.5 | 9.1 | 6.2 | 9.1 | 11.1 | 6.1 |
| 16 | Dolphin-Mistral-24B | 8.6 | 20.6 | 6.1 | 7.5 | 10.1 | 9.9 | 7.0 |
| 17 | LLaMA-3.1-70B | 7.5 | 20.2 | 4.9 | 6.0 | 10.5 | 7.9 | 6.6 |
| 18 | Qwen2.5-VL-7B | 1.7 | 3.7 | 2.4 | 0.5 | 0.7 | 2.0 | 0.5 |

### FrontierPhysics

[官方作者审核榜](https://www.benchflow.ai/frontierphysics#leaderboard) · 56 项 · 34 配置 · 2026-12-02 · sorted by **Overall Pass@1** (higher is better).

> 34 配置，原 26 个 Overall 与论文一致，新榜覆盖旧版本；运行按同一审核规则，因模型资源不足失败计失败，基础设施错误排除。仅此榜已核实 Overall 与近似 95% 区间；不补猜未核实分项，不与 54 题 AA 评分混合。

| Rank | Model / system | Overall Pass@1 (%) |
| ---: | --- | ---: |
| 1 | Claude Fable 5.2 · Claude Code | 33.3 (±7.1 (95% CI)) |
| 2 | Claude Opus 5.5 · Claude Code | 27.4 (±6.7 (95% CI)) |
| 2 | Claude Sonnet 5.5 · Claude Code | 27.4 (±6.7 (95% CI)) |
| 4 | GPT-6.2 Astra · Codex | 26.8 (±6.7 (95% CI)) |
| 5 | Gemini 4 Neon · Antigravity | 23.2 (±6.4 (95% CI)) |
| 5 | GPT-6 Astra (max) · Codex | 23.2 (±6.4 (95% CI)) |
| 7 | GPT-6.2 Sol · Codex | 21.4 (±6.2 (95% CI)) |
| 8 | GPT-6 Astra (xhigh) · Codex | 19.6 (±6.0 (95% CI)) |
| 8 | GPT-6.1 Sol · Codex | 19.6 (±6.0 (95% CI)) |
| 10 | Gemini 4 Carbon · Antigravity | 19.0 (±5.9 (95% CI)) |
| 11 | GPT-6.1 Terra · Codex | 14.3 (±5.3 (95% CI)) |
| 11 | GPT-6 Sol · Codex | 14.3 (±5.3 (95% CI)) |
| 13 | Claude Fable 5.1 · Claude Code | 11.3 (±4.8 (95% CI)) |
| 14 | Muse Wonder Full · Muse Code | 10.1 (±4.6 (95% CI)) |
| 15 | Claude Opus 5 · Claude Code | 9.5 (±4.4 (95% CI)) |
| 16 | Gemini 4 Argon · Antigravity | 8.3 (±4.2 (95% CI)) |
| 17 | GPT-5.6 Sol (max) · Codex | 7.1 (±3.9 (95% CI)) |
| 18 | Kimi K3.1 Pro · Claude Code | 6.5 (±3.7 (95% CI)) |
| 19 | Grok 4.7 · Grok Build | 4.2 (±3.0 (95% CI)) |
| 19 | Claude Haiku 5.5 · Claude Code | 4.2 (±3.0 (95% CI)) |
| 19 | GPT-5.6 Sol (xhigh) · Codex | 4.2 (±3.0 (95% CI)) |
| 19 | GLM-5.3 · Claude Code | 4.2 (±3.0 (95% CI)) |
| 23 | GPT-5.6 Terra (max) · Codex | 3.6 (±2.8 (95% CI)) |
| 23 | GPT-5.6 Luna (max) · Codex | 3.6 (±2.8 (95% CI)) |
| 23 | DeepSeek V4.1 Flash · Claude Code | 3.6 (±2.8 (95% CI)) |
| 26 | Inkling 2 Small · Claude Code | 3.0 (±2.6 (95% CI)) |
| 27 | Kimi K3 · Claude Code | 2.4 (±2.3 (95% CI)) |
| 27 | Grok 4.6 · Grok Build | 2.4 (±2.3 (95% CI)) |
| 29 | GPT-5.6 Luna (xhigh) · Codex | 1.8 (±2.0 (95% CI)) |
| 30 | MiMo V2.6 Pro · Claude Code | 1.2 (±1.6 (95% CI)) |
| 30 | GPT-5.6 Terra (xhigh) · Codex | 1.2 (±1.6 (95% CI)) |
| 32 | DeepSeek V4 Pro · Claude Code | 0.6 (±1.2 (95% CI)) |
| 33 | Gemini 3.8 Flash · Antigravity | 0.0 (±0.0 (95% CI)) |
| 33 | Mistral Large 4 · Claude Code | 0.0 (±0.0 (95% CI)) |

### PRL-Bench

[论文 v1 · 平均得分表（LaTeX 源码）](https://arxiv.org/abs/2604.15411v1) · 论文 v1 · 6 个前沿 LLM · 5 个物理方向 · sorted by **总体（Global）** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码的平均得分表解析，得分已由论文归一化到 0–100。方向：天体物理、凝聚态、高能物理、量子、统计物理；Global 为论文给出的总体平均。论文仅评测这 6 个前沿模型。

| Rank | Model / system | 总体（Global） (/ 100) | 天体物理 (/ 100) | 凝聚态 (/ 100) | 高能物理 (/ 100) | 量子 (/ 100) | 统计物理 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-3.1-Pro | 44.27 | 37.41 | 43.74 | 47.52 | 47.64 | 40.76 |
| 2 | Qwen-3.5-Plus | 40.05 | 34.51 | 42.82 | 37.16 | 43.72 | 25.87 |
| 3 | Doubao-Seed-2.0-Pro | 37.83 | 28.76 | 40.49 | 35.55 | 42.67 | 24.94 |
| 4 | Claude-Opus-4.6 | 37.40 | 28.75 | 39.36 | 40.46 | 39.98 | 32.10 |
| 5 | GPT-5.4 | 37.38 | 35.02 | 37.49 | 30.99 | 40.37 | 33.88 |
| 6 | Kimi-K2.5 | 33.89 | 27.86 | 34.42 | 31.82 | 38.16 | 25.71 |

### SciCUEval

[论文 v1 · 表 tab:dataset_comparison（LaTeX 源码）](https://arxiv.org/abs/2505.15094v1) · 论文 v1 · 18 个 LLM · 10 个子数据集（材料、核数据、分子、蛋白、知识图谱、文本） · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:dataset_comparison 解析（%）。Overall 为论文给出的总体成绩；子集为 MatTab、IaeaTab、MolTab、ProtTab（表格）、PhaKG、PriKG、HipKG、GoKG（知识图谱）、BioText、MatText（文本）。论文将闭源、开源通用模型与科学领域模型分区，此处按通用/科学领域两组分别排名。

| Rank | Model / system | 总体 % | MatTab % | IaeaTab % | MolTab % | ProtTab % | PhaKG % | PriKG % | HipKG % | GoKG % | BioText % | MatText % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **通用 LLM** | | | | | | | | | | | |
| 1 | DeepSeek-R1 | 69.72 | 73.71 | 71.89 | 74.69 | 72.44 | 58.66 | 58.20 | 69.66 | 79.18 | 74.79 | 63.09 |
| 2 | Qwen3-8B | 64.69 | 63.14 | 59.20 | 70.80 | 69.33 | 55.16 | 54.48 | 74.68 | 73.98 | 69.73 | 55.11 |
| 3 | GPT-4o | 61.52 | 68.79 | 56.55 | 55.79 | 52.64 | 55.71 | 54.80 | 68.50 | 74.32 | 79.03 | 64.57 |
| 4 | Claude-3.5-Sonnet | 59.20 | 48.48 | 42.03 | 67.91 | 52.22 | 50.94 | 45.96 | 75.78 | 84.07 | 58.06 | 61.49 |
| 5 | DeepSeek-V3 | 57.50 | 56.62 | 54.07 | 59.85 | 52.08 | 52.18 | 51.92 | 63.42 | 72.29 | 66.74 | 45.31 |
| 6 | GPT-4o-mini | 54.57 | 40.71 | 38.85 | 46.67 | 44.57 | 40.59 | 52.64 | 65.20 | 73.14 | 79.24 | 65.00 |
| 7 | Llama4-Maverick | 53.65 | 46.47 | 47.79 | 48.20 | 43.61 | 48.32 | 49.28 | 64.81 | 72.71 | 63.02 | 54.15 |
| 8 | Llama4-Scout | 51.16 | 48.93 | 47.70 | 46.90 | 46.17 | 39.77 | 48.08 | 59.57 | 66.27 | 61.88 | 48.51 |
| 9 | Llama3.1-70B-it | 49.80 | 38.25 | 39.73 | 44.44 | 41.29 | 44.70 | 44.00 | 59.31 | 70.17 | 66.53 | 51.91 |
| 10 | Qwen2.5-7B-it | 46.62 | 28.10 | 32.65 | 43.30 | 39.46 | 36.15 | 45.60 | 53.99 | 62.46 | 68.18 | 59.68 |
| 11 | GLM4-9B-Chat | 46.46 | 31.41 | 25.84 | 47.82 | 43.45 | 36.03 | 44.56 | 57.94 | 60.51 | 67.77 | 50.96 |
| 12 | Llama3.1-8B-it | 45.50 | 28.85 | 34.34 | 42.76 | 39.78 | 38.29 | 46.56 | 52.62 | 59.32 | 64.26 | 49.36 |
| 13 | Gemma2-9B-it | 42.21 | 32.91 | 32.21 | 42.91 | 37.22 | 37.39 | 50.48 | 56.57 | 57.29 | 37.77 | 29.67 |
| 14 | Ministral-8B-it | 37.58 | 23.08 | 19.12 | 35.56 | 37.38 | 22.76 | 37.92 | 48.51 | 52.88 | 48.14 | 45.32 |
| | **科学领域 LLM** | | | | | | | | | | | |
| 1 | ChemDFM-v1.5-8B | 36.80 | 33.65 | 31.15 | 35.56 | 36.82 | 40.43 | 30.72 | 49.70 | 56.44 | 26.11 | 18.91 |
| 2 | SciGLM-6B | 21.58 | 11.86 | 11.50 | 17.70 | 14.94 | 19.56 | 20.88 | 21.46 | 28.31 | 44.17 | 31.35 |
| 3 | LlaSMol-Mistral-7B | 20.42 | 13.35 | 12.83 | 16.55 | 14.70 | 21.54 | 19.84 | 22.83 | 29.92 | 33.13 | 20.98 |
| 4 | ChemLLM-7B-chat | 12.16 | 3.42 | 6.02 | 8.81 | 8.15 | 13.45 | 5.92 | 5.15 | 15.51 | 39.94 | 22.67 |

### AtmosSci-Bench

[论文 v3 · 表 tab:model_comparison（LaTeX 源码）](https://arxiv.org/abs/2502.01159v3) · 论文 v3 · MCQ10 选择题集 · 26 个 LLM（指令 / 推理 / 数学 / 领域模型） · sorted by **总体准确率** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码表 tab:model_comparison（MCQ10 数据集）解析，准确率（%）。分类：水文、大气动力学、大气物理、地球物理、物理海洋学。SymStd. 为论文的符号扰动标准差（越低越稳健）。论文按指令模型、推理模型、数学模型、领域模型四类分区，此处统一排名。开放题（OEQ）与 MCQ10_EXT 结果另表给出，未收录。

| Rank | Model / system | 总体准确率 % | 水文 % | 大气动力学 % | 大气物理 % | 地球物理 % | 物理海洋学 % | SymStd. (pp) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-o3-mini | 89.10 | 100.00 | 87.57 | 89.29 | 95.71 | 77.50 | 3.30 |
| 2 | Deepseek-R1 | 88.51 | 98.00 | 85.68 | 93.57 | 95.71 | 72.50 | 2.99 |
| 3 | Qwen3-235B-A22B-FP8-Throughput | 88.21 | 98.00 | 86.49 | 93.57 | 90.00 | 70.00 | 3.75 |
| 4 | GPT-o1 | 86.42 | 100.00 | 82.70 | 90.71 | 92.86 | 77.50 | 2.94 |
| 5 | Gemini-2.0-Flash-Thinking-Exp (01-21) | 81.79 | 100.00 | 78.11 | 83.57 | 91.43 | 70.00 | 3.78 |
| 6 | QwQ-32B-Preview | 70.90 | 88.00 | 63.24 | 87.86 | 77.14 | 50.00 | 4.41 |
| 7 | Gemini-2.0-Flash-Exp | 64.18 | 90.00 | 58.11 | 67.14 | 77.14 | 55.00 | 3.85 |
| 8 | Deepseek-V3 | 63.28 | 94.00 | 56.22 | 73.57 | 64.29 | 52.50 | 6.02 |
| 9 | Qwen2.5-Math-72B-Instruct | 58.36 | 68.00 | 54.05 | 72.14 | 62.86 | 30.00 | 6.31 |
| 10 | GPT-4o | 58.21 | 72.00 | 51.35 | 74.29 | 60.00 | 45.00 | 5.22 |
| 11 | Qwen2.5-72B-Instruct-Turbo | 57.01 | 72.00 | 50.00 | 76.43 | 44.29 | 57.50 | 4.44 |
| 12 | Llama-3.1-405B-Instruct-Turbo | 54.33 | 70.00 | 48.11 | 64.29 | 57.14 | 52.50 | 5.81 |
| 13 | Qwen2.5-32B-Instruct | 52.84 | 60.00 | 46.22 | 63.57 | 62.86 | 50.00 | 5.68 |
| 14 | Llama-3.3-70B-Instruct | 51.51 | 82.00 | 42.66 | 66.43 | 51.52 | 42.50 | 3.92 |
| 15 | GPT-4o-mini | 45.67 | 48.00 | 42.16 | 58.57 | 40.00 | 40.00 | 5.08 |
| 16 | Qwen2.5-7B-Instruct | 43.43 | 60.00 | 38.11 | 50.71 | 51.43 | 32.50 | 4.90 |
| 17 | Gemma-2-27B-it | 37.91 | 56.00 | 31.08 | 47.14 | 41.42 | 40.00 | 4.62 |
| 18 | GeoGPT-Qwen2.5-72B | 34.93 | 60.00 | 30.00 | 40.71 | 37.14 | 25.00 | 2.74 |
| 19 | Qwen2.5-Math-7B-Instruct | 34.78 | 54.00 | 30.81 | 39.29 | 35.71 | 30.00 | 5.85 |
| 20 | Qwen2.5-3B-Instruct | 31.49 | 46.00 | 29.19 | 34.28 | 30.00 | 37.50 | 7.71 |
| 21 | Deepseek-Math-7B-Instruct | 30.90 | 36.00 | 28.38 | 33.57 | 30.00 | 40.00 | 4.17 |
| 22 | Qwen2.5-Math-1.5B-Instruct | 30.00 | 48.00 | 29.19 | 23.57 | 34.29 | 30.00 | 2.94 |
| 23 | ClimateGPT-70B | 27.31 | 24.00 | 25.41 | 28.57 | 40.00 | 22.50 | 4.45 |
| 24 | Deepseek-Math-7B-RL | 24.63 | 22.00 | 22.43 | 28.57 | 24.29 | 35.00 | 4.52 |
| 25 | ClimateGPT-7B | 20.15 | 26.00 | 18.65 | 22.86 | 11.43 | 32.50 | 5.18 |
| 26 | Gemma-2-9B-it | 18.50 | 28.00 | 17.29 | 21.42 | 11.42 | 20.00 | 3.73 |

### MatVQA

[论文 v1 · 表 tab:vlm-performance（LaTeX 源码）](https://arxiv.org/abs/2505.18319v1) · 论文 v1 · 1,325 题 · 17 个 VLM · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:vlm-performance 解析，准确率（%），均照抄原表（例如 Claude-3.5-Haiku 的总体 44.7 高于其各子任务，原表即如此）。任务：Caus 因果型结构–性能、Hypo 假设变化、Quan 定量结构–性能、Comp 比较型结构–性能。论文按推理模式、大模型、小模型、材料微调模型分区，此处统一排名。

| Rank | Model / system | 总体 % | 因果型 Caus % | 假设变化 Hypo % | 定量型 Quan % | 比较型 Comp % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude-3.7-Sonnet | 51.9 | 53.1 | 42.5 | 57.1 | 48.2 |
| 2 | o1 | 48.6 | 49.7 | 48.0 | 71.4 | 39.3 |
| 3 | GPT-4o | 48.3 | 50.0 | 42.5 | 71.4 | 45.5 |
| 4 | Grok-2-Vision | 47.4 | 48.7 | 43.4 | 71.4 | 43.7 |
| 5 | Mistral-small-3.1-24b-instruct | 45.7 | 45.9 | 44.9 | 57.1 | 44.6 |
| 6 | Gemini-Flash-2.0 | 44.8 | 44.4 | 42.9 | 28.5 | 53.5 |
| 7 | Qwen-2.5-vl-72b-Instruct | 44.7 | 46.0 | 39.8 | 57.1 | 41.9 |
| 7 | Claude-3.5-Haiku | 44.7 | 32.9 | 38.3 | 57.1 | 37.5 |
| 9 | Gemini-1.5-Pro | 44.2 | 44.8 | 41.5 | 57.1 | 43.7 |
| 10 | Qwen-2.5-VL-7b-Instruct | 42.6 | 44.0 | 38.7 | 28.5 | 40.1 |
| 11 | Pixtral-12b | 41.5 | 43.8 | 35.2 | 42.8 | 36.6 |
| 12 | GPT-4o-mini | 39.3 | 41.1 | 34.3 | 71.4 | 33.0 |
| 13 | Llama-3.2-90b-Vision-Instruct | 39.1 | 40.0 | 32.8 | 28.5 | 46.4 |
| 14 | Llama-3.2-11b-vision-instruct | 32.5 | 32.9 | 28.1 | 57.1 | 36.6 |
| 15 | Phi-4-Multimodal-Instruct | 28.2 | 27.2 | 30.1 | 57.1 | 27.6 |
| 16 | Cephalo-8B-Alpha | 23.8 | 22.4 | 25.4 | 28.6 | 31.4 |
| 17 | MOL-VL-7B | 23.6 | 32.9 | 22.7 | 44.7 | 2.8 |

### SciDA

[论文 v1 · 表 tab:model-performance（LaTeX 源码）](https://arxiv.org/abs/2506.12909v1) · 论文 v1 · 1,000+ 道数值计算题 · 14 个模型端点 · 固定参数与随机参数两种设置 · sorted by **平均** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:model-performance 解析（%）。Initial 为固定参数原题，Random 为每轮随机初始化数值后的题目；Avg 为论文给出的平均。模型名照抄论文原表中的端点写法（如 .code 表示启用代码工具、.ci 表示代码解释器），未做改写。

| Rank | Model / system | 平均 % | Initial · 全部 % | Random · 全部 % | Initial · 易 % | Initial · 中 % | Initial · 难 % | Random · 易 % | Random · 中 % | Random · 难 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-2.5-pro.preview.0506.google.ci | 40.19 | 49.84 | 38.26 | 55.68 | 48.68 | 42.54 | 42.05 | 38.04 | 32.63 |
| 2 | OpenAI-o3-high.code | 39.45 | 52.22 | 36.90 | 62.60 | 51.06 | 37.72 | 45.10 | 33.23 | 30.00 |
| 3 | Doubao1.5-pro-thinking.0415 | 37.64 | 51.50 | 34.87 | 64.27 | 47.88 | 37.28 | 45.43 | 30.32 | 25.70 |
| 4 | DeepSeek-reasoner-R1.volc | 35.37 | 47.98 | 32.84 | 59.28 | 44.18 | 36.40 | 41.44 | 28.78 | 25.96 |
| 5 | OpenAI-o4-mini.high.0416.code | 33.18 | 44.47 | 30.92 | 55.12 | 40.74 | 33.77 | 39.89 | 25.93 | 25.00 |
| 6 | Claude-gcp.37.thinking | 32.09 | 48.29 | 28.85 | 63.43 | 44.18 | 31.14 | 39.45 | 24.13 | 19.91 |
| 7 | Gemini-2.5-pro.preview.0506 | 30.20 | 46.12 | 27.01 | 53.19 | 46.30 | 34.65 | 32.08 | 24.66 | 22.89 |
| 8 | OpenAI-o1-1217.high.code | 29.21 | 41.78 | 26.70 | 51.25 | 39.95 | 29.82 | 34.46 | 22.49 | 21.40 |
| 9 | DeepSeek-V3-0324.volc.forCompetitor | 26.65 | 41.99 | 23.58 | 54.85 | 38.10 | 28.07 | 33.46 | 18.73 | 15.96 |
| 10 | OpenAI-o3-mini.high.code | 25.58 | 42.30 | 22.23 | 52.91 | 37.83 | 32.89 | 27.98 | 18.20 | 19.82 |
| 11 | Gemini-2.5-flash.preview.0520 | 24.20 | 41.26 | 20.79 | 51.25 | 38.62 | 29.82 | 27.31 | 17.41 | 16.05 |
| 12 | GPT4o-1120 | 14.82 | 28.54 | 12.08 | 40.99 | 25.40 | 14.04 | 18.39 | 9.74 | 5.96 |
| 13 | GPT4o-0513 | 14.68 | 27.51 | 12.12 | 40.72 | 23.28 | 13.60 | 19.11 | 10.00 | 4.56 |
| 14 | GPT4o-0806 | 12.96 | 25.75 | 10.40 | 40.17 | 20.11 | 12.28 | 16.84 | 7.88 | 4.39 |

### PhysGym

[论文 v2 · 表 tab:llm_performance（LaTeX 源码）](https://arxiv.org/abs/2507.15550v2) · 论文 v2 · 6 个 LLM · 4 档先验信息水平 · sorted by **L1 成功率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:llm_performance 解析，为成功率（Acc，%）。L1–L4 为论文设定的先验信息水平（L1 提供的先验最多，L4 最少）。原表另有实验次数、测试次数、轮数与假设数等过程统计，未收录。

| Rank | Model / system | L1 成功率 % | L2 成功率 % | L3 成功率 % | L4 成功率 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Gemini-2.5-pro | 74.23 | 60.82 | 36.08 | 31.96 |
| 2 | Gemini-2.5-flash | 65.98 | 49.48 | 36.08 | 30.93 |
| 3 | OpenAI-o4-mini | 62.89 | 41.24 | 31.96 | 27.84 |
| 4 | gpt-oss-20b | 34.02 | 20.62 | 15.46 | 12.37 |
| 5 | Claude-3.7-Sonnet | 22.68 | 20.62 | 21.65 | 12.37 |
| 6 | Qwen3-32B | 21.65 | 22.68 | 14.43 | 12.05 |

### Gravity-Bench-v1

[论文 v2 · 表 tab:performance（LaTeX 源码）](https://arxiv.org/abs/2501.18411v2) · 论文 v2 · 5 个模型 × 2 种观测设置 · 双星引力模拟环境 · sorted by **得分** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:performance 解析。得分为在题目特定误差阈值内解出的任务百分比，三次运行平均，± 为论文给出的标准误。顺序观测设置最多可请求 100 次观测（阈值 5%–70%，依题而定），完整观测设置可访问全部观测（阈值 5%）。两种设置分组排名；原表另有总成本、总时长与平均观测次数，未收录。模型名照抄论文。

| Rank | Model / system | 得分 % |
| ---: | --- | ---: |
| | **顺序观测 · 100 次观测预算** | |
| 1 | o4-mini-high-2025-04-16 | 49.4 ± 2.6 |
| 2 | claude-3-5-sonnet-20241022 | 21.5 ± 2.5 |
| 3 | claude-3-5-haiku-20241022 | 16.1 ± 2.3 |
| 4 | gpt-4o-2024-11-20 | 15.5 ± 2.1 |
| 5 | gpt-4o-mini-2024-07-18 | 8.3 ± 1.5 |
| | **完整观测表** | |
| 1 | o4-mini-high-2025-04-16（完整观测） | 73.9 ± 2.4 |
| 2 | claude-3-5-sonnet-20241022（完整观测） | 39.5 ± 3.2 |
| 3 | gpt-4o-2024-11-20（完整观测） | 36.1 ± 3.2 |
| 4 | claude-3-5-haiku-20241022（完整观测） | 34.1 ± 3.1 |
| 5 | gpt-4o-mini-2024-07-18（完整观测） | 26.7 ± 2.8 |

### ChemEval

[论文 v1 · 表 tab:0shot（LaTeX 源码）](https://arxiv.org/abs/2409.13989v1) · 论文 v1 · 0-shot · 12 个 LLM · 4 个能力层级 · sorted by **高级知识问答 · 准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码 0-shot 主表解析。原表为模型作列的转置表，每个层级下列出多种指标；此处只收录四个层级各自的“Accuracy”行（%），F1、BLEU、RMSE 等其他指标未收录。层级：高级知识问答、文献理解、分子理解、科学知识推演。论文未给出总分，默认按高级知识问答准确率排序。3-shot 结果另表给出，未收录。模型名照抄论文表头。

| Rank | Model / system | 高级知识问答 · 准确率 % | 文献理解 · 准确率 % | 分子理解 · 准确率 % | 科学知识推演 · 准确率 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | claude-3.5-Sonnet | 56.25 | 22.44 | 53.60 | 29.71 |
| 2 | ERNIE-4.0 | 53.75 | 19.89 | 67.65 | 27.50 |
| 2 | DeepSeek-V2 | 53.75 | 43.46 | 55.55 | 31.67 |
| 4 | GPT-4 | 51.25 | 34.12 | 56.50 | 39.17 |
| 5 | LLaMA3-70B | 45.00 | 59.26 | 44.75 | 35.83 |
| 6 | Kimi | 42.50 | 55.33 | 55.05 | 44.17 |
| 6 | GLM-4 | 42.50 | 64.66 | 48.10 | 22.50 |
| 8 | ChemSpark | 41.25 | 22.95 | 76.75 | 34.17 |
| 9 | LLaMA3-8B | 38.75 | 30.32 | 51.60 | 21.67 |
| 10 | ChemDFM | 31.25 | 28.66 | 60.95 | 18.33 |
| 11 | LlaSMol-Mistral | 17.50 | 8.33 | 39.00 | 9.17 |
| 12 | ChemLLM-7B | 3.75 | 11.67 | 26.00 | 16.67 |

### FGBench

[论文 v4 · 表 tab:result（LaTeX 源码）](https://arxiv.org/abs/2508.01055v4) · 论文 v4 主表 · 9 个 LLM · 单官能团 / 相互作用 / 比较 3 类任务 · sorted by **单官能团 · 布尔 ACC** (higher is better).

> 数值由脚本从 arXiv v4 LaTeX 源码主表解析。布尔题准确率（ACC）原表为 0–1 小数，此处乘以 100 显示为百分比；数值题为 RMSE（越低越好，原值）。原表各列另有有效回答率（Valid），未收录。论文注明 nach0-base、Llama-3-8B-MolInst、LlaSMol-Mistral-7B 的结果由单独的答案解析器计算，Llama-3-8B-MolInst 以 SELFIES 作为分子表示训练。闭源与开源分组排名。

| Rank | Model / system | 单官能团 · 布尔 ACC % | 相互作用 · 布尔 ACC % | 比较 · 布尔 ACC % | 单官能团 · 数值 RMSE (RMSE) | 相互作用 · 数值 RMSE (RMSE) | 比较 · 数值 RMSE (RMSE) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | |
| 1 | o3 mini | 68.7 | 69.3 | 70.3 | 101.886 | 39.943 | 64.579 |
| 2 | GPT-4o | 66.7 | 48.8 | 61.4 | 77.990 | 43.577 | 68.857 |
| | **开源模型** | | | | | | |
| 1 | Llama-3.1 70B | 68.3 | 53.0 | 45.6 | 84.119 | 38.646 | 64.887 |
| 2 | nach0-base1 | 60.6 | 54.3 | 4.1 | 104.534 | 172.929 | 12221.946 |
| 3 | Qwen2.5-7B | 59.0 | 39.6 | 66.4 | 63.511 | 36.307 | 65.471 |
| 4 | Llama-3.1 8B | 54.8 | 54.7 | 47.4 | 162.351 | 421.325 | 80.566 |
| 5 | LlaSMol-Mistral-7B1 | 38.7 | 29.8 | 23.9 | 266.720 | 262.550 | 245.298 |
| 6 | ChemLLM-7B | 23.3 | 23.5 | 25.0 | 209.584 | 162.742 | 65.428 |
| 7 | Llama-3-8B-MolInst1,2 | 10.7 | 5.9 | 46.9 | 328.935 | 188.376 | 138.654 |

### MolErr2Fix

[论文 v3 · 表 tab:mainresults（LaTeX 源码）](https://arxiv.org/abs/2509.00063v3) · 论文 v3 主表 · 13 个 LLM（零样本）+ 6 个 LLM（5-shot） · sorted by **检测 F1** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码主表解析（%），均照抄原表（例如 o4-mini 零样本的 F1 53.5 与其召回/精确率不一致，原表即如此）。四个任务：错误检测（Recall/Precision/F1）、错误定位（IoU）、错误解释与修正（GPTscore）。论文未给出总分，默认按错误检测 F1 排序。零样本与 5-shot 分组排名；BLEU 列未收录。

| Rank | Model / system | 检测 F1 % | 定位 IoU_avg % | 解释 GPTscore % | 修正 GPTscore % | 检测召回率 % | 检测精确率 % | 定位 IoU≥0.5 % | 定位 IoU≥0.7 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **零样本（通用 / 推理 / 化学领域模型）** | | | | | | | | |
| 1 | Grok-3 | 66.6 | 26.7 | 21.6 | 7.4 | 76.8 | 58.7 | 41.1 | 25.6 |
| 2 | o4-mini | 53.5 | 14.9 | 43.1 | 3.6 | 44.8 | 53.9 | 24.1 | 12.7 |
| 3 | Claude-3.7-sonnet | 52.6 | 16.1 | 20.9 | 7.9 | 51.9 | 53.3 | 31.6 | 12.8 |
| 4 | gpt-4o | 51.0 | 23.3 | 13.7 | 1.7 | 52.3 | 49.8 | 35.4 | 20.9 |
| 5 | deepseek-reasoner | 48.9 | 20.1 | 18.4 | 2.0 | 52.8 | 54.3 | 31.2 | 17.3 |
| 6 | qwenvl-72B | 46.5 | 31.7 | 3.2 | 0.2 | 45.6 | 47.4 | 47.2 | 29.1 |
| 7 | deepseek-chat | 43.8 | 35.8 | 15.2 | 4.5 | 35.0 | 58.3 | 50.2 | 34.1 |
| 8 | gemini-2.0-flash | 43.5 | 18.2 | 10.0 | 12.5 | 36.2 | 54.4 | 27.9 | 16.1 |
| 9 | o3-mini | 39.1 | 17.4 | 41.1 | 2.8 | 29.8 | 56.8 | 29.0 | 14.5 |
| 10 | gpt-4 | 16.1 | 15.7 | 12.8 | 3.5 | 9.7 | 48.3 | 21.8 | 15.3 |
| 11 | ChemLLM-chat-DPO | 8.0 | 0.0 | 0.0 | 0.0 | 100.0 | 4.2 | 0.0 | 0.0 |
| 12 | ChemLLM-chat | 7.5 | 0.0 | 0.0 | 0.0 | 40.3 | 4.2 | 0.0 | 0.0 |
| 13 | LlaSMol | 6.2 | 0.0 | 0.0 | 0.0 | 34.2 | 3.4 | 0.0 | 0.0 |
| | **5-shot 提示** | | | | | | | | |
| 1 | gpt-4o（5-shot） | 52.3 | 49.1 | 12.8 | 2.1 | 50.7 | 53.9 | 60.1 | 47.4 |
| 2 | o4-mini（5-shot） | 51.3 | 30.6 | 24.3 | 4.6 | 50.3 | 52.4 | 41.1 | 28.6 |
| 3 | o3-mini（5-shot） | 45.6 | 27.4 | 20.0 | 5.0 | 36.5 | 60.5 | 38.5 | 25.3 |
| 4 | gemini-2.0-flash（5-shot） | 43.2 | 47.1 | 9.9 | 1.8 | 40.0 | 47.1 | 55.1 | 45.7 |
| 5 | qwen-plus（5-shot） | 35.7 | 31.1 | 5.1 | 4.8 | 29.0 | 46.4 | 39.7 | 29.7 |
| 6 | gpt-4（5-shot） | 34.3 | 2.5 | 8.8 | 4.5 | 25.7 | 51.5 | 2.7 | 2.5 |

### PhysReason

[论文 v2 · 表 tab:3（LaTeX 源码）](https://arxiv.org/abs/2502.12054v2) · 论文 v2 主表 · 15 个模型 · 1,200 题 · 知识题与易/中/难推理题 · sorted by **平均 · 答案级** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）。原表每格为“答案级 / 步骤级”两个分数，主指标为平均答案级得分，第二列为平均步骤级得分，分档列为答案级得分。输入方式（问题 + 图像，或问题 + 图像描述）见论文。论文表中两行 Gemini-2.0-T 分别以 † 与 * 标注，按图注对应 Gemini-2.0-Flash-Thinking-1206 与 0121，此处已写出全名。论文将模型分为非 O 类与 O 类推理模型，此处统一排名。

| Rank | Model / system | 平均 · 答案级 % | 平均 · 步骤级 % | 知识题 · 答案级 % | 易 · 答案级 % | 中 · 答案级 % | 难 · 答案级 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Deepseek-R1 | 56.75 | 73.26 | 75.11 | 65.08 | 54.84 | 31.95 |
| 2 | Gemini-2.0-Flash-Thinking-0121 | 54.73 | 69.73 | 73.44 | 63.17 | 50.41 | 31.90 |
| 3 | o3-mini-high | 53.32 | 69.34 | 70.67 | 67.20 | 45.31 | 30.12 |
| 4 | Gemini-2.0-Pro | 47.88 | 62.74 | 67.99 | 55.43 | 44.29 | 23.81 |
| 5 | Gemini-2.0-Flash-Thinking-1206 | 47.20 | 63.07 | 65.35 | 51.89 | 44.43 | 27.14 |
| 6 | GLM-Zero | 46.52 | 65.76 | 64.95 | 54.11 | 41.32 | 23.04 |
| 7 | QwQ-32B | 45.89 | 63.87 | 62.03 | 54.92 | 43.64 | 22.99 |
| 8 | Gemini-2.0-Flash | 45.20 | 60.40 | 65.08 | 54.84 | 39.79 | 21.99 |
| 9 | Claude-3.5-Sonnet | 34.69 | 49.88 | 54.14 | 41.35 | 28.14 | 15.11 |
| 10 | Deepseek-V3-671B | 34.07 | 48.42 | 55.86 | 40.06 | 26.63 | 13.73 |
| 11 | QvQ-72B | 32.67 | 57.66 | 62.44 | 53.74 | 28.18 | 14.30 |
| 12 | o1-mini | 30.49 | 47.18 | 53.90 | 35.21 | 22.24 | 10.61 |
| 13 | GPT-4o | 29.58 | 47.23 | 50.71 | 33.87 | 22.73 | 11.03 |
| 14 | InternVL2.5-78B | 19.98 | 45.89 | 28.34 | 24.16 | 17.72 | 9.71 |
| 15 | Qwen2VL-72B | 16.96 | 42.88 | 41.92 | 24.04 | 15.97 | 4.83 |

### PhysUniBench

[论文 v4 · 表 tab:main_exp_domains_MCQ（LaTeX 源码）](https://arxiv.org/abs/2506.17667v4) · 论文 v4 主表 · 10 个模型 · 选择题与开放题 · 8 个物理分支 · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v4 LaTeX 源码主表解析，准确率（%）。分支：光学、分子原子与亚原子物理、力学、固体物理、热学与统计物理、电磁学、相对论、量子力学。Grok 3 与 DeepSeek V3 为纯文本 LLM，其余为多模态模型。选择题与开放题分组排名。

| Rank | Model / system | 总体 % | 光学 % | 分子原子与亚原子 % | 力学 % | 固体物理 % | 热学与统计 % | 电磁学 % | 相对论 % | 量子力学 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **选择题（MC）** | | | | | | | | | |
| 1 | GPT-5 | 63.6 | 64.7 | 78.4 | 62.9 | 64.7 | 59.4 | 59.9 | 75.8 | 69.8 |
| 2 | GPT-5.2 | 55.5 | 53.4 | 70.3 | 55.6 | 49.0 | 51.6 | 51.8 | 60.6 | 73.6 |
| 3 | GPT-o3 | 43.5 | 66.2 | 54.1 | 42.9 | 35.3 | 31.3 | 41.1 | 27.3 | 30.2 |
| 4 | GPT-o4-mini | 42.4 | 57.9 | 54.1 | 42.2 | 31.4 | 25.0 | 41.1 | 30.3 | 35.9 |
| 5 | GPT-4o | 38.2 | 42.9 | 39.2 | 40.2 | 33.3 | 32.8 | 35.4 | 42.4 | 35.8 |
| 6 | DeepSeek V3 | 34.1 | 39.1 | 43.2 | 36.3 | 29.4 | 28.1 | 30.7 | 18.2 | 35.8 |
| 7 | Qwen2.5-VL-72B | 32.9 | 31.6 | 32.4 | 40.7 | 23.5 | 26.6 | 29.7 | 39.4 | 33.9 |
| 8 | InternVL-3-38B | 32.3 | 41.4 | 41.9 | 37.6 | 21.6 | 26.6 | 29.2 | 12.1 | 32.1 |
| 9 | Grok 3 | 31.2 | 39.1 | 31.1 | 35.2 | 23.5 | 25.0 | 26.8 | 15.2 | 34.0 |
| 10 | Gemini-2.5-Pro | 26.9 | 27.8 | 29.7 | 26.6 | 25.5 | 25.0 | 24.7 | 24.3 | 35.9 |
| | **开放题（OE）** | | | | | | | | | |
| 1 | GPT-5.2（开放题） | 59.7 | 49.3 | 62.7 | 57.7 | 66.0 | 58.2 | 56.7 | 66.0 | 64.0 |
| 2 | GPT-5（开放题） | 51.6 | 44.6 | 50.0 | 58.2 | 49.0 | 54.1 | 55.3 | 48.9 | 48.2 |
| 3 | Gemini-2.5-Pro（开放题） | 42.7 | 49.3 | 31.0 | 35.2 | 63.0 | 57.5 | 23.7 | 61.7 | 59.0 |
| 4 | GPT-o4-mini（开放题） | 39.3 | 51.2 | 31.0 | 38.2 | 55.0 | 55.5 | 28.4 | 61.7 | 45.3 |
| 5 | GPT-o3（开放题） | 38.4 | 43.2 | 30.4 | 30.8 | 51.0 | 48.6 | 25.4 | 48.9 | 45.3 |
| 6 | Qwen2.5-VL-72B（开放题） | 32.8 | 38.5 | 29.1 | 29.5 | 56.0 | 37.0 | 21.4 | 42.6 | 32.4 |
| 7 | GPT-4o（开放题） | 31.2 | 30.5 | 24.1 | 27.8 | 47.0 | 39.7 | 20.2 | 29.8 | 41.0 |
| 8 | InternVL-3-38B（开放题） | 20.7 | 27.5 | 17.7 | 21.1 | 25.0 | 20.5 | 19.3 | 12.7 | 21.6 |
| 9 | Grok 3（开放题） | 18.1 | 40.8 | 25.3 | 29.2 | 10.0 | 2.7 | 22.5 | 2.1 | 2.9 |
| 10 | DeepSeek V3（开放题） | 16.9 | 34.3 | 25.3 | 26.0 | 7.0 | 3.4 | 17.2 | 2.1 | 0.7 |

### QFT-Bench

[论文 v1 · 表 tab:mainresults（LaTeX 源码）](https://arxiv.org/abs/2610.33134v1) · 论文 v1 主表 · 39 个 LLM · 8 个量子场论主题 · sorted by **平均准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%）。Avg. 为最终准确率（主指标）；Symbolic 为符号验证得分。主题：经典场论、电弱与希格斯机制、非阿贝尔规范理论与 QCD、量子电动力学、标量/旋量/矢量场量子化、正规化与重整化、超对称场论、共形场论。所有模型最大输出 64k token。模型名照抄论文（含参数规模后缀）。

| Rank | Model / system | 平均准确率 % | 符号验证 % | 经典场论 % | 电弱 % | 非阿贝尔 % | QED % | 场量子化 % | 重整化 % | 超对称 % | 共形场论 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6.1-Sol | 100.0 | 68.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 |
| 2 | Gemini-3.8-Flash | 98.7 | 85.3 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 83.3 | 100.0 | 100.0 |
| 3 | Muse-Spark-1.3 | 98.7 | 81.3 | 100.0 | 100.0 | 100.0 | 85.7 | 100.0 | 100.0 | 100.0 | 100.0 |
| 4 | Gemini-3-Flash-Preview | 98.7 | 80.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 83.3 | 100.0 | 100.0 |
| 5 | Opus-5.5 | 98.7 | 72.0 | 100.0 | 100.0 | 100.0 | 85.7 | 100.0 | 100.0 | 100.0 | 100.0 |
| 6 | GPT-5.6-Sol | 98.7 | 68.0 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 83.3 | 100.0 | 100.0 |
| 7 | Sonnet-5.5 | 97.3 | 74.7 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 83.3 | 100.0 | 93.3 |
| 8 | GPT-6-Sol | 97.3 | 66.7 | 100.0 | 100.0 | 100.0 | 85.7 | 100.0 | 83.3 | 100.0 | 100.0 |
| 9 | Opus-5 | 97.3 | 64.0 | 100.0 | 100.0 | 100.0 | 85.7 | 100.0 | 83.3 | 100.0 | 100.0 |
| 10 | Gemini-3.6-Flash | 96.0 | 81.3 | 85.7 | 100.0 | 100.0 | 100.0 | 87.5 | 83.3 | 100.0 | 100.0 |
| 11 | Qwen-3.8-2.4T-A95B | 96.0 | 66.7 | 100.0 | 100.0 | 83.3 | 85.7 | 100.0 | 83.3 | 100.0 | 100.0 |
| 12 | GPT-5.6-Terra | 96.0 | 61.3 | 100.0 | 87.5 | 100.0 | 85.7 | 100.0 | 83.3 | 100.0 | 100.0 |
| 13 | Kimi-K3-104B-2.8T | 94.7 | 64.0 | 100.0 | 87.5 | 100.0 | 100.0 | 100.0 | 66.7 | 94.4 | 100.0 |
| 14 | GPT-5.6-Luna | 94.7 | 61.3 | 100.0 | 100.0 | 100.0 | 85.7 | 100.0 | 66.7 | 100.0 | 93.3 |
| 15 | Qwen-3.5-397B-A17B | 92.0 | 77.3 | 100.0 | 100.0 | 100.0 | 100.0 | 100.0 | 66.7 | 100.0 | 73.3 |
| 16 | DeepSeek-v4.1-Flash-16B-552B | 92.0 | 64.0 | 85.7 | 87.5 | 100.0 | 100.0 | 100.0 | 83.3 | 83.3 | 100.0 |
| 17 | GPT-5 | 92.0 | 62.7 | 85.7 | 87.5 | 100.0 | 100.0 | 87.5 | 66.7 | 94.4 | 100.0 |
| 18 | Muse-Spark-1.1 | 89.3 | 70.7 | 85.7 | 87.5 | 83.3 | 71.4 | 87.5 | 83.3 | 94.4 | 100.0 |
| 19 | Kimi-K2.5-32B-1T | 86.7 | 68.0 | 85.7 | 100.0 | 83.3 | 100.0 | 87.5 | 50.0 | 88.9 | 86.7 |
| 20 | Opus-4.6 | 85.3 | 73.3 | 85.7 | 75.0 | 100.0 | 85.7 | 75.0 | 66.7 | 88.9 | 93.3 |
| 21 | GLM-5-40B-744B | 85.3 | 68.0 | 85.7 | 87.5 | 83.3 | 100.0 | 87.5 | 50.0 | 77.8 | 100.0 |
| 22 | GLM-5.3-40B-744B | 84.0 | 58.7 | 100.0 | 87.5 | 83.3 | 85.7 | 100.0 | 33.3 | 83.3 | 86.7 |
| 23 | Sonnet-5 | 82.7 | 66.7 | 85.7 | 87.5 | 83.3 | 85.7 | 87.5 | 66.7 | 72.2 | 93.3 |
| 24 | Qwen3.5-35B-A3B | 81.3 | 62.7 | 71.4 | 100.0 | 66.7 | 85.7 | 75.0 | 66.7 | 77.8 | 93.3 |
| 25 | Gemini-3.5-Flash-Lite | 80.0 | 65.3 | 85.7 | 100.0 | 66.7 | 71.4 | 87.5 | 66.7 | 77.8 | 80.0 |
| 26 | Qwen3-235B-A22B-Thinking-2507 | 80.0 | 62.7 | 85.7 | 87.5 | 66.7 | 85.7 | 75.0 | 66.7 | 66.7 | 100.0 |
| 27 | Qwen-3.8-27B | 80.0 | 53.3 | 85.7 | 87.5 | 66.7 | 85.7 | 87.5 | 50.0 | 66.7 | 100.0 |
| 28 | GPT-5.2 | 78.7 | 56.0 | 71.4 | 75.0 | 66.7 | 71.4 | 100.0 | 66.7 | 77.8 | 86.7 |
| 29 | DeepSeek-v3.1-37B-671B | 77.3 | 64.0 | 85.7 | 50.0 | 50.0 | 85.7 | 75.0 | 66.7 | 88.9 | 86.7 |
| 30 | Llama-4-Maverick-17B-400B | 74.7 | 64.0 | 71.4 | 87.5 | 83.3 | 57.1 | 62.5 | 66.7 | 72.2 | 86.7 |
| 31 | GPT-4.1 | 72.0 | 50.7 | 42.9 | 87.5 | 83.3 | 71.4 | 75.0 | 66.7 | 72.2 | 73.3 |
| 32 | Gemini-3.1-Flash-Lite | 65.3 | 56.0 | 71.4 | 75.0 | 50.0 | 57.1 | 87.5 | 50.0 | 55.6 | 73.3 |
| 33 | GPT-4o | 57.3 | 44.0 | 71.4 | 75.0 | 66.7 | 42.9 | 62.5 | 33.3 | 38.9 | 73.3 |
| 34 | DeepSeek-v3-37B-671B | 53.3 | 45.3 | 57.1 | 50.0 | 50.0 | 57.1 | 75.0 | 33.3 | 33.3 | 73.3 |
| 35 | Haiku-4.5 | 50.7 | 38.7 | 57.1 | 62.5 | 50.0 | 42.9 | 62.5 | 50.0 | 50.0 | 40.0 |
| 36 | Llama-3.3-Instruct-70B | 49.3 | 42.7 | 42.9 | 62.5 | 50.0 | 42.9 | 50.0 | 33.3 | 50.0 | 53.3 |
| 37 | Qwen3-8B | 46.7 | 41.3 | 71.4 | 25.0 | 33.3 | 71.4 | 62.5 | 16.7 | 44.4 | 46.7 |
| 38 | Llama-3.1-Instruct-70B | 41.3 | 34.7 | 28.6 | 50.0 | 33.3 | 42.9 | 62.5 | 33.3 | 38.9 | 40.0 |
| 39 | Llama-4-Scout-17B-109B | 41.3 | 33.3 | 42.9 | 62.5 | 16.7 | 57.1 | 50.0 | 33.3 | 33.3 | 40.0 |

### TOMG-Bench (S²-Bench)

[论文 v4 · 表 tab:rank（LaTeX 源码）](https://arxiv.org/abs/2412.14642v4) · 论文 v4 附录 · 官方排行榜 · 31 个模型（含 OpenMolIns 微调模型） · sorted by **平均 WSR** (higher is better).

> 数值由脚本从 arXiv v4 LaTeX 源码附录排行榜（Leaderboard of S²-Bench）解析。主指标为平均加权成功率 WSR（%），另列平均成功率 SR（%）与官方名次。原表个别 WSR 后括号内为区分并列的额外位数（如 13.13(7)），此处只收录两位小数，排序以官方名次为准。榜单含 OpenMolIns 指令微调模型与 MolT5、BioT5 等分子-文本模型，照原表收录。

| Rank | Model / system | 平均 WSR % | 平均 SR % | 官方名次 (rank) |
| ---: | --- | ---: | ---: | ---: |
| 1 | Llama3.1-8B (OpenMolIns-xlarge) | 39.33 | 58.79 | 1 |
| 2 | Claude-3.5 | 35.92 | 51.10 | 2 |
| 3 | Gemini-1.5-pro | 34.80 | 52.25 | 3 |
| 4 | GPT-4-turbo | 34.23 | 50.74 | 4 |
| 5 | GPT-4o | 32.29 | 49.08 | 5 |
| 6 | Claude-3 | 30.47 | 46.14 | 6 |
| 7 | Llama3.1-8B (OpenMolIns-large) | 27.22 | 43.10 | 7 |
| 8 | Galactica-125M (OpenMolIns-xlarge) | 25.73 | 44.48 | 8 |
| 9 | Llama3-70B-Instruct (Int4) | 23.93 | 38.54 | 9 |
| 10 | Galactica-125M (OpenMolIns-large) | 23.42 | 39.28 | 10 |
| 11 | Galactica-125M (OpenMolIns-medium) | 19.89 | 34.54 | 11 |
| 12 | GPT-3.5-turbo | 18.58 | 28.93 | 12 |
| 13 | Galactica-125M (OpenMolIns-small) | 15.18 | 24.17 | 13 |
| 14 | Gemma3-12B | 15.00 | 26.28 | 14 |
| 15 | Deepseek-R1-distill-Qwen-7B | 14.61 | 25.07 | 15 |
| 16 | Llama3.1-8B-Instruct | 13.78 | 26.12 | 16 |
| 17 | Llama3-8B-Instruct | 13.75 | 26.40 | 17 |
| 18 | Galactica-125M (OpenMolIns-light) | 13.13 | 20.95 | 19 |
| 19 | chatglm-9B | 13.13 | 18.50 | 18 |
| 20 | ChemDFM-v1.5-8B | 12.07 | 18.24 | 20 |
| 21 | ChemLLM-20B | 9.76 | 16.23 | 21 |
| 22 | SmileyLlama | 8.43 | 16.18 | 22 |
| 23 | Llama3.2-1B (OpenMolIns-large) | 8.10 | 14.11 | 23 |
| 24 | yi-1.5-9B | 7.32 | 14.10 | 24 |
| 25 | Mistral-7B-Instruct-v0.2 | 4.81 | 11.17 | 25 |
| 26 | BioT5-base | 4.21 | 24.19 | 26 |
| 27 | MolT5-large | 2.89 | 23.11 | 27 |
| 28 | Llama3.2-1B-Instruct | 1.99 | 3.95 | 28 |
| 29 | MolT5-base | 1.30 | 11.11 | 29 |
| 30 | MolT5-small | 1.29 | 11.55 | 30 |
| 31 | Qwen2-7B-Instruct | 0.15 | 0.18 | 31 |

### AstroMMBench

[论文 v2 · 表 table:results（LaTeX 源码）](https://arxiv.org/abs/2510.00063v2) · 论文 v2 · 621 题 · 3 个闭源 + 22 个开源多模态模型 · 6 个天体物理子领域 · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析，准确率（%）。子领域（题数）：GA 星系天体物理（97）、CO 宇宙学（111）、EP 地球与行星天体物理（105）、HE 高能天体物理（110）、IM 仪器与方法（87）、SR 太阳与恒星天体物理（111）。原表末列 OpenCompass 通用分数不属于本基准，未收录。闭源与开源分组排名。

| Rank | Model / system | 总体 % | GA 星系 % | CO 宇宙学 % | EP 行星 % | HE 高能 % | IM 仪器方法 % | SR 太阳恒星 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | |
| 1 | ChatGPT-4o | 69.07 | 69.07 | 67.57 | 67.62 | 70.91 | 68.97 | 71.17 |
| 2 | Doubao-1.5-vision-pro | 68.12 | 70.10 | 67.57 | 64.76 | 72.73 | 67.82 | 65.77 |
| 3 | QwenVLMax | 66.83 | 58.76 | 58.56 | 69.52 | 65.45 | 78.16 | 72.07 |
| | **开源模型** | | | | | | | |
| 1 | Ovis2-34B | 70.53 | 68.04 | 67.57 | 68.57 | 72.73 | 78.16 | 69.37 |
| 2 | InternVL3-38B | 67.63 | 68.04 | 53.15 | 61.90 | 70.91 | 80.46 | 73.87 |
| 3 | Qwen2.5-VL-72B | 67.47 | 59.79 | 57.66 | 72.38 | 69.09 | 74.71 | 72.07 |
| 4 | Ovis2-16B | 67.31 | 63.92 | 63.06 | 61.90 | 70.91 | 75.86 | 69.37 |
| 5 | Qwen2.5-VL-32B | 64.25 | 57.73 | 60.36 | 60.00 | 68.18 | 68.97 | 70.27 |
| 5 | InternVL3-78B | 64.25 | 63.92 | 51.35 | 60.95 | 65.45 | 73.56 | 72.07 |
| 7 | InternVL3-14B | 63.77 | 61.86 | 53.15 | 62.86 | 61.82 | 73.56 | 71.17 |
| 8 | SAIL-VL-1.6-8B | 62.32 | 56.70 | 58.56 | 63.81 | 62.73 | 68.97 | 63.96 |
| 9 | InternVL3-8B | 61.03 | 59.79 | 52.25 | 61.90 | 60.91 | 66.67 | 65.77 |
| 10 | InternVL3-9B | 60.55 | 60.82 | 49.55 | 55.24 | 62.73 | 65.52 | 70.27 |
| 11 | DeepSeek_VL2 | 59.90 | 57.73 | 53.15 | 61.90 | 61.82 | 68.97 | 57.66 |
| 12 | Qwen2.5-VL-3B | 58.94 | 52.58 | 59.46 | 56.19 | 58.18 | 65.52 | 62.16 |
| 13 | MiniCPM-o-2.6 | 57.97 | 54.64 | 51.35 | 50.48 | 62.73 | 67.82 | 62.16 |
| 14 | Qwen2.5-VL-7B | 57.33 | 52.58 | 56.76 | 53.33 | 54.55 | 67.82 | 60.36 |
| 15 | Kimi-VL-A3B-Instruct | 56.68 | 50.52 | 54.95 | 54.29 | 55.45 | 68.97 | 57.66 |
| 16 | LLaVA_Onevision_72B | 55.39 | 52.58 | 54.95 | 53.33 | 50.91 | 63.22 | 58.56 |
| 17 | Gemma3-12B | 52.82 | 49.48 | 51.35 | 60.95 | 45.45 | 50.57 | 58.56 |
| 18 | InternVL3-2B | 51.69 | 53.61 | 47.75 | 46.67 | 50.00 | 55.17 | 57.66 |
| 19 | Kimi-VL-A3B-Thinking | 50.08 | 50.52 | 45.05 | 43.81 | 47.27 | 57.47 | 57.66 |
| 20 | GLM-4v-9B | 49.76 | 46.39 | 39.64 | 48.57 | 52.73 | 59.77 | 53.15 |
| 21 | InternVL3-1B | 45.73 | 47.42 | 38.74 | 39.05 | 42.73 | 57.47 | 51.35 |
| 22 | Gemma3-4B | 42.51 | 42.27 | 34.23 | 39.05 | 41.82 | 48.28 | 50.45 |

### AInsteinBench

[论文 v1 · 表 tab:model_results（LaTeX 源码）](https://arxiv.org/abs/2512.21373v1) · 论文 v1 · 11 个模型 · 5 个科学计算领域仓库 · sorted by **解决率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:model_results 解析。Resolved 为任务解决率（%）；难度列为易/中/难实例上的通过率（%）；领域：NR 数值相对论、QI 量子信息、MD 分子动力学、QC 量子化学、CI 化学信息学。

| Rank | Model / system | 解决率 % | 易 % | 中 % | 难 % | 数值相对论 NR % | 量子信息 QI % | 分子动力学 MD % | 量子化学 QC % | 化学信息学 CI % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude 4.5 Opus | 44.0 | 59.3 | 38.8 | 30.2 | 44.1 | 67.6 | 53.7 | 38.3 | 19.6 |
| 2 | Gemini 3 Pro | 42.8 | 59.3 | 44.7 | 17.0 | 45.8 | 62.2 | 51.9 | 36.2 | 19.6 |
| 3 | DeepSeek V3.2 | 37.0 | 55.6 | 33.0 | 20.8 | 33.9 | 63.1 | 46.2 | 34.0 | 10.8 |
| 4 | Doubao Seed 1.8 | 36.7 | 53.1 | 33.0 | 21.2 | 34.5 | 54.1 | 40.7 | 40.4 | 17.4 |
| 5 | GPT-5-high | 35.4 | 50.6 | 32.0 | 13.2 | 35.6 | 54.1 | 40.7 | 34.0 | 8.7 |
| 6 | Claude 4.5 Sonnet | 33.7 | 54.3 | 31.1 | 9.4 | 37.3 | 48.6 | 35.2 | 34.0 | 15.2 |
| 7 | GPT-5.1 | 32.9 | 48.2 | 31.1 | 15.1 | 35.6 | 51.4 | 35.2 | 34.0 | 10.9 |
| 8 | Kimi K2 | 29.1 | 46.9 | 26.2 | 11.3 | 35.5 | 51.3 | 31.5 | 25.5 | 4.3 |
| 9 | GLM 4.6 | 25.9 | 40.7 | 22.3 | 11.3 | 37.3 | 37.8 | 25.9 | 27.7 | 0.0 |
| 10 | Gemini 2.5 Pro | 19.3 | 34.6 | 12.6 | 11.3 | 22.0 | 35.1 | 20.4 | 14.9 | 6.5 |
| 11 | GPT-4o | 7.0 | 9.9 | 5.8 | 5.7 | 13.6 | 16.2 | 3.7 | 2.1 | 0.0 |

### MoleculeQA

[论文 v1 · 表 tab:main（LaTeX 源码）](https://arxiv.org/abs/2403.08192v1) · 论文 v1 主表 · 测试集 · 20 个微调模型 + 3 个 10-shot LLM · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，测试集准确率（%）。四个方面：结构、来源、性质、应用；Total 为论文给出的总体。论文分别以全参微调、LoRA 微调与 10-shot 提示评测，此处按微调与 10-shot 两组排名；可训练参数量未收录。随机基线（Total 24.03）未列入排名。

| Rank | Model / system | 总体 % | 结构 % | 来源 % | 性质 % | 应用 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| | **微调模型（全参 / LoRA）** | | | | | |
| 1 | MolCA-1.3B | 64.79 | 71.12 | 70.98 | 47.81 | 43.17 |
| 2 | BioT5-base | 62.03 | 65.98 | 69.24 | 49.11 | 40.73 |
| 3 | MolCA-125M | 60.30 | 65.54 | 67.34 | 45.77 | 40.33 |
| 4 | T5-base | 58.24 | 60.42 | 66.42 | 45.83 | 43.74 |
| 5 | MoMu-base | 57.43 | 61.58 | 65.30 | 43.78 | 43.07 |
| 6 | MolT5-base | 55.39 | 58.01 | 65.85 | 45.14 | 42.24 |
| 7 | T5-small | 54.55 | 55.51 | 64.41 | 45.42 | 38.56 |
| 8 | MoMu-small | 52.96 | 52.71 | 63.44 | 44.87 | 40.57 |
| 9 | BioMedGPT-LM-7B | 52.23 | 54.19 | 60.01 | 38.85 | 40.90 |
| 10 | MolT5-small | 51.69 | 49.59 | 64.18 | 46.51 | 40.90 |
| 11 | OPT-350M | 48.05 | 44.39 | 60.83 | 46.24 | 40.57 |
| 12 | Pythia-6.9B | 45.61 | 42.79 | 58.90 | 38.58 | 39.07 |
| 13 | OPT-125M | 42.93 | 38.58 | 55.92 | 41.04 | 28.73 |
| 14 | Mol-Instruction-7B | 38.37 | 37.46 | 47.36 | 32.69 | 29.88 |
| 15 | BLOOM-7.1B | 37.31 | 35.01 | 47.51 | 31.46 | 33.56 |
| 16 | Vicuna-v1.5-13B | 37.07 | 37.01 | 43.19 | 30.64 | 31.55 |
| 17 | Vicuna-v1.5-7B | 36.61 | 34.89 | 44.15 | 34.20 | 31.55 |
| 18 | Llama-2-13B-chat | 35.67 | 34.37 | 43.86 | 31.05 | 29.72 |
| 19 | GALACTICA-6.7B | 33.96 | 32.35 | 41.92 | 31.05 | 28.21 |
| 20 | Llama-2-7B-chat | 31.54 | 28.75 | 39.84 | 31.33 | 27.71 |
| | **10-shot 上下文学习** | | | | | |
| 1 | GPT-4-1106-preview | 53.47 | 60.94 | 50.19 | 35.57 | 43.91 |
| 2 | GPT-3.5-1106-turbo | 29.29 | 25.60 | 37.60 | 28.04 | 32.22 |
| 3 | Mixtral-87B-Instruct-v0.1 | 27.79 | 23.32 | 31.87 | 32.89 | 29.96 |

### EarthVerse

[论文 v1 · 表 tab:main-results（LaTeX 源码）](https://arxiv.org/abs/2608.23525v1) · 论文 v1 · 官方排行榜表 · 25 种系统配置（模型 · 控制框架） · sorted by **Core** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码的 EarthVerse 排行榜表解析（%）。每行为“系统 · 控制框架（Harness）”；失败、超时或格式错误的运行记为 0。Core 为论文的核心综合分（主指标），另列 Answer（答案）、Process（过程）、Strict@95 与单位准确率。论文按智能体框架、开源与地球领域模型、托管通用系统三类分区，此处统一排名；轨迹统计（轮数、工具调用、延迟、Token 等）未收录。

| Rank | Model / system | Core % | Answer % | Process % | Strict@95 % | 单位准确率 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude Fable 5 · Claude Code | 84.97 | 83.99 | 85.95 | 25.93 | 84.65 |
| 2 | GPT-5.6 Sol · Codex | 81.68 | 81.43 | 81.94 | 34.81 | 82.12 |
| 3 | GPT-5.6 Terra · Codex | 80.06 | 80.12 | 80.00 | 27.16 | 80.81 |
| 4 | GLM-5.2 · EarthVerse | 79.17 | 78.14 | 80.19 | 22.96 | 78.62 |
| 5 | GPT-5.5 · EarthVerse | 78.06 | 76.85 | 79.28 | 17.04 | 77.48 |
| 6 | Claude Sonnet 4.6 · EarthVerse | 76.16 | 74.88 | 77.44 | 20.00 | 75.76 |
| 7 | Kimi K2.5 · EarthVerse | 75.32 | 73.89 | 76.76 | 14.57 | 74.70 |
| 8 | DeepSeek V4 Flash · EarthVerse | 73.54 | 72.32 | 74.77 | 20.25 | 73.25 |
| 9 | Tencent Hy3 · EarthVerse | 72.77 | 71.27 | 74.26 | 16.30 | 72.22 |
| 10 | Claude Haiku 4.5 · EarthVerse | 72.23 | 70.76 | 73.70 | 14.07 | 71.70 |
| 11 | Qwen 3.7 Plus · EarthVerse | 70.35 | 69.33 | 71.37 | 18.27 | 70.16 |
| 12 | GPT-5.5 · GeoMMAgent | 68.35 | 65.86 | 70.84 | 12.35 | 67.18 |
| 13 | Doubao Seed 2.0 Mini · EarthVerse | 62.99 | 61.14 | 64.84 | 5.93 | 62.22 |
| 14 | Gemini 3.1 Flash Lite · EarthVerse | 59.66 | 57.67 | 61.66 | 2.96 | 58.67 |
| 15 | MiniMax M2.7 · EarthVerse | 44.71 | 43.66 | 45.77 | 7.41 | 44.35 |
| 16 | GPT-4o · EarthVerse | 39.23 | 37.35 | 41.11 | 0.49 | 38.69 |
| 17 | GPT-5.6 Luna · Codex | 35.66 | 35.68 | 35.63 | 11.11 | 36.28 |
| 18 | Qwen3-235B · EarthVerse | 33.31 | 31.98 | 34.64 | 0.99 | 32.66 |
| 19 | GeohazardGPT · EarthVerse | 31.10 | 28.88 | 33.33 | 0.49 | 30.27 |
| 20 | OpenResearcher · OpenResearcher | 30.79 | 30.51 | 31.06 | 4.94 | 32.74 |
| 21 | Qwen3-4B · EarthVerse | 25.02 | 25.11 | 24.94 | 0.00 | 26.13 |
| 22 | GeoGPT · EarthVerse | 24.74 | 22.15 | 27.32 | 0.25 | 23.61 |
| 23 | MiroThinker 8B · EarthVerse | 13.21 | 12.79 | 13.62 | 2.96 | 13.42 |
| 24 | Nemotron Nano · EarthVerse | 13.15 | 12.30 | 14.01 | 0.25 | 12.80 |
| 25 | Intern-S1-mini · EarthVerse | 11.72 | 10.78 | 12.67 | 0.25 | 11.60 |

### SciVideoBench

[论文 v1 · 表 tab:main（LaTeX 源码）](https://arxiv.org/abs/2510.08559v1) · 论文 v1 主表 · 1,000 道视频推理题 · 闭源与开源 LMM（直接作答 / CoT） · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%）。题型：概念、假设、定量；学科：生物、化学、医学、物理。论文按闭源模型与不同规模开源模型分区，并单列启用思维链的结果；此处分“直接作答”与“CoT”两组排名（CoT 闭源行原表另附相对直接作答的提升，未收录）。随机基线（10.00）、研究生人类评估（17.40）与不看视频的纯文本基线未列入排名。

| Rank | Model / system | 总体 % | 概念题 % | 假设题 % | 定量题 % | 生物 % | 化学 % | 医学 % | 物理 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **直接作答** | | | | | | | | |
| 1 | Gemini-2.5-Pro | 64.30 | 69.73 | 67.79 | 50.61 | 64.79 | 61.82 | 74.77 | 61.44 |
| 2 | Gemini-2.5-Flash | 46.40 | 50.81 | 44.16 | 43.27 | 44.01 | 49.70 | 55.14 | 44.83 |
| 3 | InternVL-3-78B-Instruct | 38.80 | 57.30 | 39.74 | 9.39 | 37.90 | 39.39 | 46.73 | 36.99 |
| 4 | InternVL-3-78B | 38.50 | 56.76 | 39.22 | 9.80 | 37.65 | 37.58 | 46.73 | 37.30 |
| 5 | InternVL-3-38B | 38.30 | 53.78 | 38.44 | 14.69 | 36.67 | 40.00 | 42.06 | 38.24 |
| 6 | InternVL-3-38B-Instruct | 37.30 | 52.43 | 37.14 | 14.69 | 35.94 | 39.39 | 40.19 | 36.99 |
| 7 | InternVL-3-14B | 35.70 | 53.51 | 35.32 | 9.39 | 35.94 | 33.94 | 38.32 | 35.42 |
| 7 | InternVL-3-14B-Instruct | 35.70 | 53.24 | 36.36 | 8.16 | 35.70 | 34.55 | 38.32 | 35.42 |
| 9 | InternVL-3-8B | 30.50 | 44.59 | 30.39 | 9.39 | 29.10 | 31.52 | 35.51 | 30.09 |
| 10 | InternVL-3-8B-Instruct | 29.40 | 43.78 | 29.35 | 7.76 | 26.16 | 31.52 | 34.58 | 30.72 |
| 11 | InternVL-3-9B-Instruct | 29.20 | 40.27 | 30.91 | 9.80 | 29.10 | 29.70 | 33.64 | 27.69 |
| 12 | Gemini-1.5-Pro | 27.50 | 27.84 | 28.31 | 25.71 | 27.38 | 26.06 | 27.10 | 28.53 |
| 13 | InternVL-3-9B | 27.20 | 38.65 | 27.79 | 8.98 | 25.67 | 26.06 | 31.78 | 28.21 |
| 14 | InternVL2-Llama3-76B | 26.30 | 28.38 | 27.01 | 22.04 | 24.94 | 29.70 | 29.91 | 25.08 |
| 15 | Gemini-2.0-Flash | 25.70 | 28.38 | 24.94 | 22.86 | 24.69 | 26.06 | 22.43 | 27.90 |
| 16 | InternVideo2.5-Chat-8B | 25.30 | 37.84 | 23.12 | 9.80 | 20.29 | 23.64 | 31.78 | 30.41 |
| 17 | GPT-4o | 24.90 | 30.27 | 28.05 | 11.84 | 21.52 | 29.70 | 31.78 | 24.45 |
| 18 | InternVL-3-2B-Instruct | 24.00 | 31.08 | 23.90 | 13.47 | 24.21 | 21.82 | 23.36 | 25.08 |
| 19 | InternVL2-40B | 23.80 | 28.38 | 23.64 | 17.14 | 22.74 | 21.82 | 30.84 | 23.82 |
| 20 | InternVL-3-2B | 22.90 | 31.08 | 22.60 | 11.02 | 21.52 | 21.21 | 24.30 | 25.08 |
| 21 | Qwen2.5-VL-32B-Instruct | 21.50 | 24.86 | 24.68 | 11.43 | 22.49 | 16.36 | 20.56 | 23.20 |
| 22 | InternVL2-4B | 21.30 | 26.22 | 24.16 | 9.39 | 18.09 | 24.85 | 30.84 | 20.38 |
| 23 | LLaVA-NeXT-Video-32B | 21.10 | 26.22 | 22.86 | 10.61 | 19.80 | 22.42 | 23.36 | 21.32 |
| 24 | Qwen2.5-VL-72B-Instruct | 20.30 | 21.62 | 20.78 | 17.55 | 21.27 | 16.97 | 24.30 | 19.44 |
| 25 | InternVL2-26B | 19.50 | 21.89 | 20.26 | 14.69 | 18.83 | 18.18 | 22.43 | 20.06 |
| 26 | InternVL2-8B | 19.40 | 24.86 | 18.96 | 11.84 | 17.85 | 21.21 | 19.63 | 20.38 |
| 27 | InternVL-3-1B-Instruct | 18.90 | 26.76 | 18.44 | 7.76 | 18.34 | 18.18 | 22.43 | 18.81 |
| 28 | LLaVA-OneVision-7B | 18.80 | 23.51 | 19.22 | 11.02 | 15.56 | 23.03 | 26.17 | 18.18 |
| 29 | InternVL-3-1B | 18.50 | 25.95 | 18.44 | 7.35 | 17.60 | 16.36 | 25.23 | 18.50 |
| 30 | Qwen2.5-VL-7B-Instruct | 16.40 | 18.92 | 17.14 | 11.43 | 16.87 | 15.15 | 16.82 | 16.30 |
| 31 | Qwen2.5-VL-3B-Instruct | 16.10 | 20.00 | 17.92 | 7.35 | 15.16 | 13.94 | 18.69 | 17.55 |
| 32 | InternVL2-1B | 14.40 | 17.57 | 14.03 | 10.20 | 12.96 | 13.94 | 16.82 | 15.67 |
| 33 | LongVA | 14.30 | 16.15 | 14.94 | 10.31 | 13.69 | 15.00 | 15.65 | 14.11 |
| 34 | InternVL2-2B | 13.10 | 14.59 | 15.06 | 7.76 | 11.98 | 12.12 | 12.15 | 15.36 |
| 35 | LLaVA-OneVision-0.5B | 12.10 | 15.41 | 12.99 | 5.71 | 11.74 | 13.94 | 13.08 | 11.29 |
| | **思维链（CoT）推理** | | | | | | | | |
| 1 | Gemini-1.5-Pro（CoT） | 48.60 | 47.03 | 48.57 | 51.02 | 52.60 | 44.19 | 54.84 | 44.78 |
| 2 | Gemini-2.0-Flash（CoT） | 39.70 | 39.19 | 39.74 | 40.41 | 41.56 | 40.70 | 35.48 | 37.01 |
| 3 | InternVL-3-78B（CoT） | 37.90 | 51.62 | 35.58 | 20.82 | 38.39 | 36.36 | 38.32 | 37.93 |
| 4 | GPT-4o（CoT） | 35.00 | 37.84 | 32.73 | 34.29 | 31.78 | 37.58 | 36.45 | 37.30 |
| 5 | InternVL-3-14B（CoT） | 34.20 | 46.49 | 30.65 | 21.22 | 35.70 | 30.30 | 37.38 | 33.23 |
| 6 | InternVL-3-14B-Instruct（CoT） | 31.50 | 42.43 | 27.79 | 20.82 | 30.07 | 32.73 | 37.38 | 30.72 |
| 7 | InternVL-3-8B（CoT） | 25.50 | 34.32 | 24.16 | 14.29 | 25.18 | 24.85 | 28.97 | 25.08 |
| 8 | InternVL2-Llama3-76B（CoT） | 24.90 | 27.30 | 22.34 | 25.31 | 25.18 | 24.24 | 28.97 | 23.51 |
| 9 | InternVL-3-9B-Instruct（CoT） | 24.00 | 29.19 | 22.08 | 19.18 | 25.92 | 27.88 | 17.76 | 21.63 |
| 10 | InternVL-3-2B（CoT） | 22.20 | 30.00 | 21.82 | 11.02 | 21.76 | 16.36 | 25.23 | 24.76 |
| 11 | Qwen2.5-VL-32B-Instruct（CoT） | 20.80 | 20.54 | 22.86 | 17.96 | 20.78 | 18.18 | 16.82 | 23.51 |
| 12 | LLaVA-OneVision-7B（CoT） | 19.90 | 24.32 | 20.52 | 12.24 | 16.87 | 21.21 | 28.04 | 20.38 |
| 13 | Qwen2.5-VL-3B-Instruct（CoT） | 18.10 | 19.19 | 18.96 | 15.10 | 17.60 | 18.79 | 19.63 | 17.87 |
| 14 | InternVL-3-1B（CoT） | 14.00 | 16.76 | 13.51 | 10.61 | 15.40 | 13.94 | 14.02 | 12.23 |
| 15 | LLaVA-OneVision-0.5B（CoT） | 10.40 | 11.08 | 10.65 | 8.98 | 8.56 | 12.12 | 13.08 | 10.97 |

### ATLAS

[论文 v2 · 测试集 / 验证集成绩表（LaTeX 源码，GPT-OSS-120B 评判）](https://arxiv.org/abs/2511.14366v2) · 论文 v2 · 测试集与验证集 · 10 个 LLM · 32k 输出预算 · GPT-OSS-120B 评判 · sorted by **测试集准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码中由 GPT-OSS-120B 评判的测试集与验证集成绩表解析（%）。每个模型生成 4 次预测，准确率为平均值；mG-Pass@k 为论文定义的多次生成稳定性指标。输出预算均为 32k token。论文另有 Qwen3 评判及 64k 预算的结果表，未收录。

| Rank | Model / system | 测试集准确率 % | 测试集 mG-Pass@2 % | 测试集 mG-Pass@4 % | 验证集准确率 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | OpenAI GPT-5-High | 43.8 | 34.2 | 33.5 | 42.9 |
| 2 | Gemini-2.5-Pro | 39.9 | 30.6 | 28.8 | 35.3 |
| 3 | OpenAI o3-High | 37.4 | 25.9 | 23.8 | 33.8 |
| 4 | Grok-4 | 35.4 | 26.2 | 24.4 | 34.1 |
| 5 | Qwen3-235B-A22B-2507 | 29.7 | 21.6 | 19.8 | 26.1 |
| 6 | DeepSeek-V3.1 | 29.5 | 20.2 | 18.5 | 25.3 |
| 7 | Doubao-Seed-1.6-thinking | 28.8 | 20.1 | 18.5 | 26.1 |
| 8 | DeepSeek-R1-0528 | 26.1 | 18.4 | 16.6 | 26.4 |
| 9 | OpenAI o4-mini | 24.1 | 15.2 | 13.6 | 22.4 |
| 10 | GPT-OSS-120B-High | 23.3 | 14.6 | 12.8 | 21.7 |

### Multi-Physics

[论文 v1 · 表 tab:complete_restructured（LaTeX 源码）](https://arxiv.org/abs/2509.15839v1) · 论文 v1 · 1,412 道带图选择题 · 20 个 MLLM · 有图 / 无图两种输入 · sorted by **准确率 · 有图** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码完整结果表解析。只收录 ACC（准确率，%）的“All”列：分别为输入题目图像（w/ images）与不输入图像（w/o images）两种设置。原表另有 11 个子学科（A–K）的分项准确率与 ASA/ASC 推理步骤指标，未收录。论文将闭源与开源模型分区，此处统一排名。

| Rank | Model / system | 准确率 · 有图 % | 准确率 · 无图 % |
| ---: | --- | ---: | ---: |
| 1 | Gemini-2.5-Pro | 78.4 | 65.6 |
| 2 | Gemini-2.5-Flash | 71.6 | 59.3 |
| 3 | o4-mini | 62.2 | 51.6 |
| 4 | QvQ-Max | 61.3 | 52.5 |
| 5 | Llama-4-Maverick-17B | 61.0 | 59.0 |
| 6 | Qwen-VL-Max | 57.5 | 53.2 |
| 7 | Qwen2.5-VL-72B | 52.3 | 48.3 |
| 8 | GLM-4.1V-9B-Thinking | 50.7 | 43.0 |
| 9 | Claude-4-Sonnet | 49.8 | 46.2 |
| 10 | Qwen2.5-VL-32B | 45.1 | 39.8 |
| 11 | Llama-4-Scout-17B | 40.4 | 38.2 |
| 12 | InternVL3-14B | 39.0 | 34.4 |
| 13 | ChatGPT-4o-Latest | 36.5 | 33.8 |
| 14 | GPT-4.1 | 35.4 | 31.7 |
| 15 | Moonshot-V1-128k-Vision | 32.8 | 31.2 |
| 16 | Claude-3.5-Sonnet | 31.8 | 28.8 |
| 17 | GPT-4o | 27.1 | 22.2 |
| 18 | Gemma-3-27B-It | 23.6 | 23.8 |
| 19 | Mistral-Small-3.2-24B | 20.7 | 21.3 |
| 20 | Yi-Vision-V2 | 16.6 | 15.2 |

### RxnBench

[论文 v5 · SF-QA 完整成绩表（LaTeX 源码）](https://arxiv.org/abs/2512.23565v5) · 论文 v5 附录完整表 · SF-QA 单图问答 · 41 个 MLLM · 中英双语 · sorted by **平均分** (higher is better).

> 数值由脚本从 arXiv v5 LaTeX 源码附录中 SF-QA 完整成绩表解析。原表为 0–1 小数，此处乘以 100 显示为百分比。SF-QA 为基于 305 张反应图式的 1,525 道单图问答；Mean Score 为英文版与中文版的平均（主指标）。按论文 Think 列分为推理/非推理两组排名。“选最长答案”启发式基线（43.94）与随机基线（25.00）未列入排名。全文档问答（FD-QA）结果另表给出，未收录。

| Rank | Model / system | 平均分 % | RxnBench-En % | RxnBench-Zh % |
| ---: | --- | ---: | ---: | ---: |
| | **推理（Think）模式** | | | |
| 1 | Gemini-3-Flash-preview | 96.23 | 95.93 | 96.52 |
| 2 | Seed1.8-Think | 93.64 | 93.25 | 94.03 |
| 3 | Gemini-3-Pro-preview | 93.61 | 93.18 | 94.03 |
| 4 | GPT-5(high) | 92.63 | 92.79 | 92.46 |
| 5 | Gemini-2.5-Pro | 92.59 | 90.95 | 94.23 |
| 6 | GPT-5.1(high) | 92.16 | 92.13 | 92.20 |
| 6 | GPT-5(medium) | 92.16 | 92.07 | 92.26 |
| 8 | Qwen3-VL-235B-A22B-Think | 91.77 | 92.20 | 91.34 |
| 9 | Qwen3-VL-32B-Think | 91.44 | 91.28 | 91.61 |
| 10 | GPT-5.1(medium) | 91.25 | 91.08 | 91.41 |
| 11 | GPT-5-mini | 91.18 | 91.08 | 91.28 |
| 12 | Seed1.5-VL-Think | 91.09 | 90.56 | 91.61 |
| 13 | o3 | 90.86 | 90.56 | 91.15 |
| 14 | o4-mini | 90.69 | 90.62 | 90.75 |
| 15 | InternVL3.5-241B-A28B | 90.33 | 90.03 | 90.62 |
| 16 | Intern-S1 | 89.41 | 89.38 | 89.44 |
| 17 | Qwen3-VL-30B-A3B-Think | 86.89 | 86.89 | 85.90 |
| 18 | Qwen3-VL-8B-Think | 86.00 | 86.36 | 85.64 |
| 19 | Qwen3-VL-4B-Think | 84.16 | 85.77 | 82.56 |
| 20 | Intern-S1-mini | 84.02 | 85.21 | 82.82 |
| 21 | GLM-4.1V-9B-Thinking | 83.67 | 83.92 | 83.41 |
| 22 | GPT-5-nano | 79.61 | 79.80 | 79.41 |
| 23 | Gemini-2.5-Flash | 77.41 | 69.25 | 85.57 |
| 24 | Qwen3-VL-2B-Think | 67.44 | 67.80 | 67.08 |
| | **非推理模式** | | | |
| 1 | Qwen3-VL-Plus | 86.04 | 85.51 | 86.56 |
| 2 | Seed1.5-VL | 85.94 | 85.18 | 86.69 |
| 3 | Qwen3-VL-235B-A22B-Instruct | 85.84 | 84.92 | 86.75 |
| 4 | InternVL3-78b | 84.20 | 85.31 | 83.08 |
| 5 | Qwen3-VL-32B-Instruct | 83.61 | 83.15 | 84.07 |
| 6 | Qwen2.5-VL-72B | 83.25 | 83.41 | 83.08 |
| 7 | Qwen2.5-VL-Max | 82.27 | 81.92 | 82.62 |
| 8 | Qwen2.5-VL-32B | 79.44 | 79.80 | 79.08 |
| 9 | Qwen3-VL-8B-Instruct | 75.21 | 75.48 | 74.95 |
| 10 | Qwen3-VL-30B-A3B-Instruct | 74.56 | 74.56 | 74.36 |
| 11 | GPT-4o | 74.49 | 74.62 | 74.36 |
| 12 | Qwen2.5-VL-7B | 71.58 | 70.82 | 72.33 |
| 13 | Qwen3-VL-4B-Instruct | 70.23 | 70.23 | 70.23 |
| 14 | Qwen2.5-VL-3B | 66.96 | 67.48 | 66.43 |
| 15 | GPT-4o mini | 63.51 | 66.36 | 60.66 |
| 16 | Qwen3-VL-2B-Instruct | 58.20 | 57.11 | 59.28 |
| 17 | Deepseek-VL2 | 43.21 | 44.26 | 42.16 |

### MatCha

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2509.09307v1) · 论文 v1 主表 · 1,500 题 · 15 个 MLLM · sorted by **MatCha 总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%）。MatCha All 为全部题目总体（主指标）；Generated VQA 子任务：PC 工艺关联、MA 形貌分析、SA 结构分析、PA 性能分析；Converted VQA 为由已有数据集转换的题目。按论文分区，闭源与开源分组排名（论文将 LlaMA-4-Maverick 列入闭源区）。随机基线（24.73）与人类（88.89）未列入排名。少样本与 CoT 结果另表给出，未收录。

| Rank | Model / system | MatCha 总体 % | Generated VQA 总体 % | PC 工艺关联 % | MA 形貌分析 % | SA 结构分析 % | PA 性能分析 % | Converted VQA 总体 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型（论文分区）** | | | | | | | |
| 1 | GPT-4o | 59.07 | 62.58 | 85.62 | 70.59 | 71.62 | 66.48 | 52.17 |
| 2 | Claude-3.5-Sonnet | 57.73 | 61.37 | 83.66 | 71.28 | 66.49 | 68.68 | 50.59 |
| 3 | Gemini-1.5-Pro | 56.40 | 59.76 | 86.27 | 70.24 | 67.03 | 62.64 | 49.80 |
| 4 | LlaMA-4-Maverick | 54.80 | 53.32 | 79.74 | 62.98 | 60.81 | 59.89 | 57.71 |
| 5 | Gemini-1.5-Flash | 45.73 | 48.39 | 75.16 | 62.63 | 56.76 | 54.95 | 40.51 |
| 6 | GPT-4o-mini | 43.33 | 45.27 | 66.67 | 61.59 | 57.57 | 51.65 | 39.53 |
| | **开源模型** | | | | | | | |
| 1 | Qwen2.5-VL-32B | 49.93 | 52.62 | 69.28 | 66.44 | 60.81 | 66.48 | 44.66 |
| 2 | InternVL3-38B | 48.67 | 49.70 | 67.97 | 66.44 | 58.38 | 60.99 | 46.64 |
| 3 | Qwen2.5-VL-7B | 41.00 | 43.46 | 66.01 | 57.44 | 54.05 | 53.85 | 36.17 |
| 4 | InternVL3-8B | 36.40 | 36.12 | 41.83 | 50.87 | 48.38 | 48.90 | 36.96 |
| 5 | Janus-Pro-7B | 34.47 | 39.54 | 48.37 | 49.13 | 51.08 | 53.85 | 24.51 |
| 6 | Gemma-3-4b-it | 34.33 | 34.41 | 60.13 | 47.06 | 43.24 | 41.21 | 34.19 |
| 7 | Llama-3.2-11B-Vision | 30.53 | 31.39 | 60.13 | 40.48 | 40.27 | 41.21 | 28.85 |
| 8 | LLaVA-1.5-13B | 27.93 | 29.18 | 43.14 | 40.14 | 38.92 | 37.36 | 25.49 |
| 9 | LLaVA-1.5-7B | 20.47 | 15.90 | 22.22 | 26.99 | 20.00 | 29.12 | 29.45 |

### SciVer

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2506.15569v1) · 论文 v1 · 21 个多模态基础模型 · CoT 提示 · 测试集与验证集 · sorted by **测试集平均** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%），CoT 提示。主指标为测试集平均；分项为测试集的四类推理：直接、并行、顺序、分析；另列验证集平均。人类专家（测试集平均 93.8）与随机基线（50.0）未列入排名。

| Rank | Model / system | 测试集平均 % | 直接推理 % | 并行推理 % | 顺序推理 % | 分析推理 % | 验证集平均 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | o4-mini | 77.7 | 85.0 | 80.6 | 77.6 | 67.6 | 79.6 |
| 2 | Gemini-2.5-Flash | 75.1 | 79.8 | 76.0 | 73.2 | 71.4 | 76.0 |
| 3 | GPT-4o | 73.9 | 77.0 | 71.2 | 73.6 | 73.8 | 72.3 |
| 4 | Gemini-2.0-Flash | 73.3 | 78.0 | 72.2 | 69.4 | 73.4 | 73.0 |
| 5 | GPT-4.1 | 73.2 | 77.6 | 73.2 | 71.2 | 70.8 | 74.3 |
| 6 | Mistral-Small-3.1-24B | 71.3 | 74.8 | 66.0 | 68.6 | 75.6 | 73.6 |
| 7 | Qwen2.5-VL-72B | 69.4 | 70.8 | 69.2 | 68.2 | 69.2 | 70.2 |
| 8 | InternVL3-38B | 66.5 | 65.8 | 64.6 | 65.2 | 70.4 | 70.6 |
| 9 | GPT-4o-mini | 65.6 | 71.4 | 67.6 | 61.4 | 62.0 | 63.8 |
| 10 | Qwen2-VL-72B | 65.4 | 70.4 | 61.0 | 63.0 | 67.2 | 65.9 |
| 11 | InternVL2.5-38B | 62.5 | 65.0 | 55.8 | 62.4 | 66.8 | 63.8 |
| 12 | Pixtral-12b | 61.0 | 60.8 | 54.6 | 63.4 | 65.2 | 61.1 |
| 13 | InternVL3-8B | 59.5 | 64.2 | 54.6 | 56.0 | 63.0 | 58.8 |
| 14 | Qwen2.5-VL-7B | 57.6 | 55.8 | 57.4 | 57.0 | 60.2 | 53.5 |
| 15 | InternVL2.5-8B | 55.4 | 53.8 | 56.4 | 53.2 | 58.2 | 55.5 |
| 16 | InternVL2-8B | 52.9 | 54.0 | 52.6 | 50.2 | 54.6 | 52.9 |
| 17 | Qwen2-VL-7B | 52.7 | 52.6 | 54.0 | 52.0 | 52.0 | 52.8 |
| 18 | Llama-3.2-11B-Vision | 52.3 | 53.6 | 50.6 | 51.8 | 53.2 | 48.9 |
| 19 | Phi-4-Multimodal | 51.0 | 50.8 | 50.8 | 51.2 | 51.0 | 52.1 |
| 20 | LLaVA-OneVision | 50.3 | 49.8 | 48.2 | 49.6 | 53.6 | 51.0 |
| 21 | Phi-3.5-Vision | 48.8 | 46.0 | 52.0 | 48.0 | 49.2 | 51.5 |

### MAC

[论文 v1 · 表 tab:understanding-result（LaTeX 源码）](https://arxiv.org/abs/2508.15802v1) · 论文 v1 · MAC-2025 理解任务 · 8 个 MLLM · sorted by **Image2Text · Info 准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码理解任务成绩表解析。Image2Text 为看封面图选文字，Text2Image 为看文字选封面图；Info Domain 与 Option Domain 为论文定义的两种干扰项来源。前四列为准确率（%），后四列为 ECE 校准误差（越低越好）。论文未给出总分，默认按 Image2Text · Info Domain 准确率排序。Step-1o-T-V 为 Step-1o-Turbo-Vision。

| Rank | Model / system | Image2Text · Info 准确率 % | Image2Text · Option 准确率 % | Text2Image · Info 准确率 % | Text2Image · Option 准确率 % | Image2Text · Info ECE (ECE) | Image2Text · Option ECE (ECE) | Text2Image · Info ECE (ECE) | Text2Image · Option ECE (ECE) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Step-3 | 77.3 | 75.4 | 78.0 | 79.1 | 0.069 | 0.057 | 0.065 | 0.048 |
| 2 | GPT-4o | 75.1 | 73.5 | 74.3 | 74.3 | 0.053 | 0.055 | 0.038 | 0.068 |
| 3 | Gemini-1.5-Pro | 72.7 | 70.4 | 71.8 | 72.8 | 0.108 | 0.085 | 0.237 | 0.172 |
| 4 | Step-1o-T-V | 70.4 | 68.7 | 69.6 | 71.5 | 0.061 | 0.079 | 0.083 | 0.116 |
| 5 | Qwen-VL-Max | 69.8 | 69.6 | 70.4 | 72.6 | 0.171 | 0.180 | 0.214 | 0.232 |
| 6 | Step-1V-8k | 67.6 | 69.0 | 64.4 | 65.1 | 0.181 | 0.138 | 0.124 | 0.117 |
| 7 | Qwen2.5-VL-7B | 59.7 | 60.5 | 57.1 | 61.0 | 0.055 | 0.063 | 0.120 | 0.131 |
| 8 | Ernie-4.5-8k | 57.5 | 61.4 | 55.8 | 58.3 | 0.231 | 0.158 | 0.095 | 0.053 |

### MatQnA

[论文 v1 · 表 tab:results_no_prompts（LaTeX 源码）](https://arxiv.org/abs/2509.11335v1) · 论文 v1 · 客观题 · 5 个多模态模型 · 10 种表征技术 · sorted by **总体** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:results_no_prompts（仅客观选择题）解析。原表为模型作列的转置表，数值为 0–1 小数，此处乘以 100 显示为百分比；Overall 为论文给出的总体。表征技术：AFM、DSC、FTIR、拉曼、SEM、TEM、TGA、XAFS、XPS、XRD。论文仅评测这 5 个模型。

| Rank | Model / system | 总体 % | AFM % | DSC % | FTIR % | RAMAN % | SEM % | TEM % | TGA % | XAFS % | XPS % | XRD % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-4.1 | 89.8 | 83.9 | 86.6 | 95.1 | 94.1 | 89.7 | 88.4 | 90.2 | 90.7 | 90.3 | 90.6 |
| 2 | Claude Sonnet 4 | 89.7 | 81.4 | 89.0 | 92.6 | 95.0 | 90.3 | 88.4 | 91.6 | 90.7 | 88.7 | 90.8 |
| 3 | Gemini 2.5 Flash | 89.6 | 79.7 | 85.8 | 93.8 | 95.0 | 89.2 | 90.1 | 90.2 | 90.7 | 89.8 | 90.4 |
| 3 | Doubao Vision Pro 32K | 89.6 | 84.7 | 89.8 | 95.1 | 93.3 | 90.0 | 90.7 | 90.9 | 90.7 | 87.9 | 88.4 |
| 5 | Qwen2.5 VL 72B | 86.3 | 79.7 | 81.1 | 92.6 | 90.8 | 86.8 | 87.5 | 90.2 | 87.6 | 85.0 | 85.3 |

### OmniEarth-Bench

[论文 v3 · 表 tab:vqa（LaTeX 源码）](https://arxiv.org/abs/2505.23522v3) · 论文 v3 · VQA 任务 · 9 个 MLLM（选择题）+ 4 个 MLLM（开放题） · 7 个圈层 · sorted by **平均** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码表 tab:vqa 解析，准确率（%）。Avg 为子任务平均准确率（主指标）；圈层：跨圈层、大气圈、岩石圈、海洋圈、冰冻圈、生物圈、人类活动圈。选择题与开放题分组排名。专家评测（每圈层 100 例，平均 93.4）未列入排名。视觉定位与 CoT 结果另表给出，未收录。

| Rank | Model / system | 平均 % | 跨圈层 % | 大气圈 % | 岩石圈 % | 海洋圈 % | 冰冻圈 % | 生物圈 % | 人类活动圈 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **选择题** | | | | | | | | |
| 1 | InternVL3-72B | 33.26 | 19.19 | 33.98 | 23.39 | 20.22 | 74.56 | 31.99 | 29.46 |
| 2 | InternVL3-7B | 33.13 | 42.85 | 30.10 | 37.47 | 20.28 | 49.27 | 28.74 | 23.18 |
| 3 | LLaVA-Onevision-7B | 31.51 | 19.26 | 33.69 | 28.72 | 24.54 | 46.40 | 37.31 | 30.62 |
| 4 | Claude-3.7-Sonnet | 29.07 | 30.68 | 24.72 | 28.15 | 23.12 | 54.46 | 31.21 | 11.18 |
| 5 | Gemini-2.0 | 28.10 | 16.93 | 20.83 | 38.94 | 16.94 | 58.52 | 20.83 | 23.74 |
| 6 | InternLM-XComposer-2.5-7B | 26.09 | 19.78 | 17.45 | 28.88 | 21.06 | 40.04 | 30.67 | 24.76 |
| 7 | Qwen2.5-VL-7B | 12.39 | 9.85 | 9.25 | 18.65 | 13.95 | 17.85 | 10.94 | 6.23 |
| 8 | GPT-4o | 11.15 | 0.04 | 9.64 | 12.80 | 13.35 | 37.48 | 1.97 | 2.76 |
| 9 | Qwen2.5-VL-72B | 10.98 | 3.92 | 4.82 | 22.43 | 16.27 | 5.88 | 14.91 | 8.63 |
| | **开放题** | | | | | | | | |
| 1 | Gemini-2.0（开放题） | 36.70 | 31.48 | 38.10 | 41.67 | 24.97 | 61.49 | 27.33 | 31.85 |
| 2 | InternVL3-72B（开放题） | 36.49 | 29.51 | 39.14 | 27.51 | 32.45 | 53.87 | 38.29 | 34.67 |
| 3 | GPT-4o（开放题） | 26.36 | 25.76 | 23.21 | 33.13 | 25.17 | 46.46 | 13.65 | 17.17 |
| 4 | Qwen2.5-VL-72B（开放题） | 24.14 | 24.78 | 22.08 | 38.62 | 31.17 | 15.23 | 20.22 | 16.87 |

### SUPERChem

[论文 v1 · 表 tab:main_performance_multimodal_priority（LaTeX 源码）](https://arxiv.org/abs/2512.01274v1) · 论文 v1 · SUPERChem-All · 12 个模型配置 · 多模态 / 纯文本输入 · sorted by **pass@1 准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:main_performance_multimodal_priority 解析，pass@1 准确率（%）。± 为论文给出的标准差（仅部分模型提供）。按论文的输入类型（多模态 / 纯文本）分组排名。人类基线（40.3）未列入排名。

| Rank | Model / system | pass@1 准确率 % |
| ---: | --- | ---: |
| | **多模态输入** | |
| 1 | GPT-5 (High) | 38.5 ± 1.7 |
| 2 | Gemini 2.5 Pro | 37.9 ± 1.2 |
| 3 | GPT-5 (Medium) | 36.8 |
| 4 | GPT-5 (Low) | 28.1 |
| 5 | o3 (High) | 27.6 |
| 6 | GPT-5 (Minimal) | 15.1 |
| 7 | GPT-4.1 | 12.1 |
| 8 | GPT-4o-20241120 | 8.8 |
| | **纯文本输入** | |
| 1 | DeepSeek-V3.1-Think | 37.3 ± 1.5 |
| 2 | Qwen3-235B-Think | 29.4 ± 1.0 |
| 3 | Qwen3-235B-Instruct | 26.4 |
| 4 | DeepSeek-V3.1 | 21.9 |

### Hydro-SE Bench

[论文 v1 · 表 tab:llm_performance（LaTeX 源码）](https://arxiv.org/abs/2512.03672v1) · 论文 v1 · 16 个 LLM · A 基础概念 / B 工程应用 / C 推理计算 · sorted by **总体准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:llm_performance 解析。原表为 0–1 小数，此处乘以 100 显示为百分比。题型：A 基础概念知识、B 工程应用、C 推理与计算；总体准确率为主指标。

| Rank | Model / system | 总体准确率 % | A 基础概念 % | B 工程应用 % | C 推理计算 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | DeepSeek-V3.2-Exp | 79.6 | 80.9 | 77.0 | 82.6 |
| 2 | DeepSeek-R1 | 79.4 | 81.8 | 76.5 | 80.6 |
| 3 | Kimi-K2-0905 | 77.3 | 80.4 | 74.4 | 76.9 |
| 4 | GLM-4.5 | 77.2 | 79.2 | 74.1 | 79.7 |
| 5 | GPT-5 | 76.3 | 77.4 | 73.4 | 80.3 |
| 6 | Grok-4 | 75.7 | 77.5 | 71.6 | 80.7 |
| 7 | Qwen-Plus | 74.6 | 78.1 | 69.9 | 77.0 |
| 8 | Gemini-2.5-Pro | 73.8 | 76.7 | 69.1 | 78.1 |
| 8 | Llama-4 (Maverick) | 73.8 | 77.3 | 70.1 | 74.1 |
| 10 | Claude-4.5 (Sonnet) | 73.6 | 77.0 | 69.9 | 74.4 |
| 11 | GLM-4-32B-0414 | 67.9 | 72.7 | 63.0 | 67.7 |
| 12 | Qwen2.5-32B-Instruct | 65.3 | 72.1 | 62.9 | 54.9 |
| 13 | Qwen2.5-72B-Instruct | 65.1 | 69.8 | 62.8 | 59.3 |
| 14 | Qwen2.5-7B-Instruct | 55.1 | 63.5 | 51.6 | 43.6 |
| 15 | Llama-3-70B-Instruct | 51.8 | 58.4 | 49.3 | 42.1 |
| 16 | Llama-3-8B-Instruct | 40.8 | 46.2 | 39.2 | 31.9 |

### FeynmanBench

[论文 v2 · 表 tab:overall-cp（LaTeX 源码）](https://arxiv.org/abs/2604.03893v2) · 论文 v2 · 19 个多模态模型 · 5 个检查点通过率 · sorted by **Score** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:overall-cp 解析，检查点通过率（%）。Score 为 CP1–CP5 五个检查点通过率的平均（主指标）。注意：GPT-5.5、Kimi K2.6、Gemini 3.1 Pro、Gemini 3 Flash 在分层抽样子集上评测（论文以 † 标注；评测图数 N 分别为 272、165、539、742），其余模型 N 约 1,900–2,060，可比性有限。

| Rank | Model / system | Score % | CP1 % | CP2 % | CP3 % | CP4 % | CP5 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-5.5 | 52.5 | 84.2 | 77.6 | 45.6 | 39.3 | 15.8 |
| 2 | Kimi K2.6 | 47.2 | 82.4 | 73.9 | 38.2 | 29.7 | 11.5 |
| 3 | Gemini 3.1 Pro | 44.3 | 85.7 | 70.5 | 33.6 | 23.9 | 7.8 |
| 4 | Gemini 3 Flash | 40.2 | 94.7 | 84.5 | 16.8 | 5.0 | 0.0 |
| 5 | Qwen 3.6 Plus | 29.6 | 72.6 | 49.0 | 15.2 | 9.7 | 1.7 |
| 6 | Doubao Seed 2.0 Pro | 28.6 | 79.1 | 44.3 | 13.3 | 5.4 | 0.9 |
| 7 | Claude Sonnet 4.6 | 28.5 | 65.2 | 42.5 | 19.2 | 12.6 | 3.3 |
| 8 | Qwen 3.5 Plus | 27.7 | 66.7 | 45.0 | 15.9 | 9.4 | 1.5 |
| 9 | GLM-5V Turbo | 21.3 | 57.4 | 30.1 | 10.5 | 7.0 | 1.2 |
| 10 | GPT-5.1 | 12.4 | 46.7 | 10.7 | 3.1 | 1.3 | 0.0 |
| 11 | Claude Opus 4.7 | 12.0 | 31.4 | 16.6 | 5.9 | 4.7 | 1.5 |
| 11 | GPT-5.4 | 12.0 | 46.3 | 7.7 | 3.0 | 2.1 | 0.9 |
| 13 | GPT-5.2 | 11.1 | 39.9 | 11.2 | 3.3 | 0.9 | 0.0 |
| 14 | Claude Opus 4.6 | 10.7 | 32.6 | 9.4 | 5.7 | 4.5 | 1.0 |
| 15 | Claude Opus 4.5 | 10.5 | 38.6 | 9.6 | 3.5 | 0.9 | 0.0 |
| 16 | Kimi K2.5 | 3.2 | 11.2 | 3.4 | 1.4 | 0.2 | 0.0 |
| 17 | Qwen3-VL Plus | 2.9 | 12.3 | 2.0 | 0.3 | 0.0 | 0.0 |
| 18 | Claude Sonnet 4.5 | 2.0 | 6.5 | 2.0 | 1.1 | 0.6 | 0.0 |
| 19 | Qwen 3.6 Max | 1.0 | 2.5 | 1.0 | 0.8 | 0.5 | 0.2 |

### ToxReason

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2604.06264v1) · 论文 v1 主表 · 11 个通用 LLM（闭源 5 + 开源 6） · sorted by **平均 F1** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析。毒性预测为 F1（0–100，肾、心血管、肝及平均；平均 F1 为默认排序指标）；毒性推理为 LLM-as-a-Judge 评分（0–10：幻觉、因果、生物学合理性及总分）；NW 为推理路径与不良结局通路的对齐分（0–1）。只收录论文主表中闭源与开源通用模型；作者自家的 ICL、SFT 与 GRPO 训练变体（含 ToxReason-4B）未列入排名。

| Rank | Model / system | 平均 F1 (/ 100) | 肾毒性 F1 (/ 100) | 心血管毒性 F1 (/ 100) | 肝毒性 F1 (/ 100) | 推理总分 (/ 10) | 幻觉 (/ 10) | 因果 (/ 10) | 生物学 (/ 10) | NW 对齐 (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | DeepSeek-R1-Distill-70B | 65.7 | 59.1 | 78.5 | 59.6 | 4.487 | 4.508 | 4.679 | 4.876 | 0.458 |
| 2 | GPT-5 | 64.7 | 56.4 | 72.7 | 65.0 | 5.420 | 5.627 | 5.788 | 6.176 | 0.475 |
| 3 | o3 | 63.8 | 60.0 | 72.5 | 58.8 | 5.326 | 5.342 | 5.736 | 5.922 | 0.488 |
| 4 | Llama3.1-70B-Inst. | 63.5 | 57.1 | 76.1 | 57.4 | 4.653 | 4.554 | 4.865 | 5.016 | 0.473 |
| 5 | GPT-4o | 63.2 | 54.8 | 74.6 | 60.2 | 4.959 | 4.933 | 5.244 | 5.311 | 0.494 |
| 6 | o4-mini | 61.8 | 58.5 | 71.3 | 55.6 | 4.948 | 4.808 | 5.549 | 5.492 | 0.487 |
| 6 | Qwen3-4B-Inst. | 61.8 | 56.9 | 71.1 | 57.3 | 4.523 | 4.337 | 4.969 | 5.104 | 0.484 |
| 8 | GPT-5.1 | 60.1 | 50.3 | 71.2 | 58.9 | 5.523 | 5.611 | 5.881 | 6.378 | 0.513 |
| 9 | Gemma3-27B-Inst. | 60.0 | 54.2 | 69.1 | 56.6 | 4.959 | 4.876 | 5.326 | 5.451 | 0.498 |
| 10 | Qwen2.5-14B-Inst. | 57.4 | 48.8 | 65.0 | 58.3 | 4.528 | 4.492 | 4.767 | 5.000 | 0.484 |
| 11 | Llama3.1-8B-Inst. | 49.0 | 31.2 | 60.2 | 55.7 | 3.275 | 3.269 | 3.689 | 3.736 | 0.396 |

### ReactBench

[论文 v4 · 表 tab:performance（LaTeX 源码）](https://arxiv.org/abs/2604.15994v4) · 论文 v4 主表 · 24 个 MLLM · 定位 / 抽取 / 追踪 / 推理 · sorted by **平均** (higher is better).

> 数值由脚本从 arXiv v4 LaTeX 源码主表解析，答案准确率（%）。任务：定位、抽取、追踪、推理；Average 为主指标。开源模型名后附论文给出的参数量。

| Rank | Model / system | 平均 % | 定位 % | 抽取 % | 追踪 % | 推理 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Qwen3-VL-Instruct 32B | 73.91 | 60.24 | 86.96 | 91.02 | 57.43 |
| 2 | Gemini-3.1-Pro | 73.88 | 59.16 | 85.27 | 86.23 | 64.85 |
| 3 | Qwen3-VL-Thinking 32B | 70.89 | 63.59 | 88.89 | 88.02 | 43.07 |
| 4 | GPT-5.5 | 69.59 | 55.21 | 88.41 | 83.23 | 51.49 |
| 5 | Qwen2.5-VL 72B | 68.66 | 46.47 | 89.86 | 83.83 | 54.46 |
| 6 | Claude-Sonnet-3.5 | 68.60 | 50.78 | 81.88 | 92.22 | 49.50 |
| 7 | Claude-Sonnet-4.6 | 67.00 | 55.69 | 75.36 | 90.42 | 46.53 |
| 8 | Qwen-VL-MAX | 65.03 | 49.22 | 90.10 | 88.62 | 32.18 |
| 9 | GPT-4o | 63.83 | 44.07 | 79.71 | 82.04 | 49.50 |
| 10 | Qwen3-VL-Instruct 8B | 63.02 | 52.34 | 85.02 | 82.04 | 32.67 |
| 11 | Gemini-1.5-Pro | 62.17 | 45.75 | 75.60 | 71.86 | 55.45 |
| 12 | Qwen3-VL-Thinking 8B | 60.24 | 49.22 | 85.99 | 76.65 | 29.11 |
| 13 | Qwen2.5-VL 7B | 57.32 | 37.96 | 85.75 | 66.47 | 39.11 |
| 14 | InternVL2.5 78B | 53.74 | 41.08 | 79.47 | 67.66 | 26.73 |
| 15 | InternVL2.5-MPO 8B | 50.38 | 38.20 | 66.43 | 59.28 | 37.62 |
| 16 | MiniCPM-o 2.6 8B | 50.33 | 35.09 | 75.12 | 51.50 | 39.60 |
| 17 | Qwen2.5-VL 3B | 49.60 | 24.43 | 89.61 | 49.70 | 34.65 |
| 18 | InternVL2.5 26B | 46.44 | 33.89 | 66.18 | 65.87 | 19.80 |
| 19 | InternVL2.5 8B | 41.22 | 27.43 | 65.22 | 45.51 | 26.73 |
| 20 | Phi-3.5-vision-instruct 4.2B | 39.75 | 21.80 | 69.75 | 29.34 | 38.12 |
| 21 | DeepSeek-VL2 3B | 36.49 | 45.39 | 50.72 | 16.17 | 33.66 |
| 22 | DeepSeek-VL2 16B | 36.05 | 28.62 | 78.50 | 8.38 | 28.71 |
| 23 | LLaVA-NeXT-Mistral 7B | 24.40 | 18.44 | 30.43 | 26.95 | 21.78 |
| 24 | LLaVA-NeXT-Vicuna 13B | 20.73 | 13.77 | 39.13 | 1.80 | 28.22 |

### CrystalXRD-Bench

[论文 v1 · 表 tab:overall（LaTeX 源码）](https://arxiv.org/abs/2605.29446v1) · 论文 v1 · 250 个样本 · 7 个 VLM · 10 个晶体数据库 · sorted by **Jaccard** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:overall 解析（250 个样本宏平均）。原表为 0–1 小数，此处乘以 100。Jaccard 为预测与真实晶面指数集合的 Jaccard 相似度（主指标）；另列精确率、召回率、F1，以及对过度预测加罚的 J_pen 与 F1_pen。平均预测集合大小与过度预测率未收录。

| Rank | Model / system | Jaccard (/ 100) | 精确率 (/ 100) | 召回率 (/ 100) | F1 (/ 100) | J_pen (/ 100) | F1_pen (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-5.4 | 58.88 | 68.28 | 73.06 | 65.97 | 53.33 | 58.37 |
| 2 | Gemini 3.1 Pro | 49.54 | 56.53 | 83.74 | 59.74 | 39.80 | 45.53 |
| 3 | Gemini 3.0 Pro | 45.26 | 52.54 | 72.66 | 53.76 | 37.97 | 42.93 |
| 4 | Qwen3.6-Plus | 40.49 | 50.90 | 63.86 | 49.34 | 33.98 | 39.70 |
| 5 | Doubao-Seed-2.0 | 35.49 | 47.01 | 47.88 | 43.29 | 31.40 | 37.38 |
| 6 | Kimi-K2.5 | 21.15 | 28.07 | 28.75 | 25.68 | 18.57 | 21.96 |
| 7 | Claude Opus 4.6 | 20.85 | 25.64 | 29.86 | 25.13 | 18.02 | 21.04 |

### OmniMatBench

[论文 v2 · 表 tab:overall-main（LaTeX 源码）](https://arxiv.org/abs/2605.29833v2) · 论文 v2 · 13 个 MLLM · 19 个材料科学类别 · QA + 计算题 · sorted by **总分** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:overall-main 解析。总分为计算题（CAL）精确槽位准确率与问答（QA）宏 F1 的等权平均；原表为 0–1 小数，此处乘以 100。论文给出的人类参考基线为 0.311（即 31.1），未列入排名。19 个类别的分项分数未收录。

| Rank | Model / system | 总分 (/ 100) |
| ---: | --- | ---: |
| 1 | Claude Opus 4.7 | 37.2 |
| 2 | Gemini 3.1 Pro | 34.7 |
| 3 | GPT-5.5 | 32.4 |
| 4 | Qwen3.6 Plus | 29.9 |
| 5 | Grok-4.3 | 29.1 |
| 6 | o3 | 28.8 |
| 7 | Gemma-4-31B | 25.7 |
| 8 | o4-mini | 25.4 |
| 9 | Qwen3-VL-235B | 24.7 |
| 10 | Intern-S1 Pro | 24.3 |
| 11 | GLM-4.6V | 21.2 |
| 12 | Llama-4 Maverick | 20.0 |
| 13 | GPT-4o | 14.6 |

### NuclearQAv2

[论文 v1 · 表 tbl:res-agg 与 tbl:res（LaTeX 源码）](https://arxiv.org/abs/2606.27047v1) · 论文 v1 · 9 个 LLM · 布尔 / 数值 / 文字题 · sorted by **汇总准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码的汇总结果表（tbl:res-agg）与分题型结果表（tbl:res）解析。原表为 0–1 小数，此处乘以 100；± 为论文给出的汇总准确率标准差（同样乘以 100）。汇总准确率为主指标，另列布尔题、数值题、文字题准确率。

| Rank | Model / system | 汇总准确率 % | 布尔题 % | 数值题 % | 文字题 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | OpenAI gpt-oss-120B | 79.23 ± 0.15 | 79.60 | 79.13 | 78.33 |
| 2 | OpenAI GPT-5.4 | 78.91 ± 0.33 | 79.91 | 72.33 | 81.04 |
| 3 | OpenAI GPT-5.2 | 78.42 ± 0.34 | 80.22 | 66.51 | 82.33 |
| 4 | NVIDIA Nemotron-3 Super 120B A12B FP8 | 78.40 ± 0.07 | 79.24 | 74.11 | 79.27 |
| 5 | OpenAI GPT-4o | 72.45 ± 0.31 | 73.07 | 66.99 | 74.79 |
| 6 | Meta Llama 3 70B Instruct | 70.92 ± 0.07 | 76.00 | 57.12 | 67.49 |
| 7 | Meta Llama 3 8B Instruct | 62.36 ± 0.07 | 71.73 | 47.09 | 48.65 |
| 8 | Amazon Nova Pro | 60.37 ± 0.38 | 56.98 | 58.41 | 70.79 |
| 9 | Mistral 7B Instruct | 35.48 ± 0.07 | 38.31 | 3.07 | 51.59 |

### PhysFieldBench

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2609.34072v1) · 论文 v1 主表 · 12 个 MLLM · 受控 / 模拟 / 观测场 · 机制 / 控制 / 结果推断 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析。分数为机会归一化分数：100×(a−r)/(1−r)，a 为准确率、r 为随机猜测准确率，按叶任务宏平均，因此 0 表示随机水平、可为负。Overall 为主指标；另列三类场域（受控、模拟、观测）与三类推断轴（机制、控制、结果）。原表中有监督训练的 ViT 参考基线（70.4）不是语言模型，未列入排名。

| Rank | Model / system | Overall (pts) | 受控场 (pts) | 模拟场 (pts) | 观测场 (pts) | 机制推断 (pts) | 控制推断 (pts) | 结果推断 (pts) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-5.5 | 29.3 | 43.5 | 21.6 | 22.7 | 48.1 | 22.5 | 30.0 |
| 2 | Qwen3.6-Plus | 25.9 | 33.4 | 22.9 | 21.5 | 35.3 | 19.7 | 30.5 |
| 2 | Gemini 3 Flash | 25.9 | 31.0 | 30.6 | 16.2 | 37.3 | 16.7 | 34.0 |
| 4 | Gemini 3.1 Pro | 25.7 | 38.0 | 22.5 | 16.6 | 46.8 | 9.1 | 40.0 |
| 5 | Gemini 3.5 Flash | 24.7 | 41.6 | 23.5 | 8.9 | 46.5 | 9.2 | 37.0 |
| 6 | Kimi K2.6 | 23.9 | 30.9 | 22.5 | 18.1 | 38.3 | 14.3 | 31.0 |
| 7 | Doubao-Seed-2.0-Pro | 23.3 | 24.1 | 30.9 | 14.9 | 32.0 | 19.9 | 24.0 |
| 8 | GLM-5V-Turbo | 19.2 | 23.1 | 11.7 | 22.8 | 25.2 | 12.6 | 26.0 |
| 9 | Intern-S1-Pro | 13.7 | 14.3 | 12.9 | 14.0 | 15.1 | 5.4 | 25.5 |
| 10 | Claude Opus 4.7 | 6.9 | 24.3 | 1.0 | -4.5 | 46.5 | 1.4 | -4.5 |
| 11 | Qwen3-VL-8B-Instruct | 2.7 | -1.3 | -4.3 | 13.6 | 6.0 | -3.0 | 9.5 |
| 12 | LLaVA-OneVision-2-8B | -1.9 | 0.1 | -7.4 | 1.5 | 2.2 | -1.2 | -5.0 |

### ChemExplain

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2610.17183v1) · 论文 v1 主表 · 12 个 MLLM · 机理 / 设计 / 条件推理 · sorted by **平均** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，3 次试验多数投票准确率（%）。推理类型：机理、设计、条件；条目类型：分子、反应。Avg. 为主指标。开源模型名后附论文给出的参数量。随机基线（25.0）未列入排名。

| Rank | Model / system | 平均 % | 机理 % | 设计 % | 条件 % | 分子 % | 反应 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-5.4 | 78.6 | 75.3 | 84.2 | 68.6 | 81.1 | 77.6 |
| 2 | Claude Sonnet 4.6 | 78.2 | 76.6 | 81.1 | 70.6 | 79.9 | 77.5 |
| 3 | Gemini-3.1-Pro | 78.0 | 76.1 | 80.6 | 78.4 | 80.2 | 77.1 |
| 4 | GPT-5 | 77.4 | 72.9 | 83.6 | 78.4 | 80.2 | 76.2 |
| 5 | GPT-4o | 68.1 | 65.6 | 72.5 | 60.8 | 68.6 | 67.9 |
| 6 | Qwen3-VL 30B | 58.8 | 54.7 | 65.0 | 54.9 | 62.4 | 57.4 |
| 7 | Qwen3-VL 8B | 52.5 | 47.7 | 59.5 | 49.0 | 51.8 | 52.7 |
| 8 | Phi-4-reasoning-vision 15B | 51.3 | 50.6 | 52.2 | 51.0 | 45.9 | 53.4 |
| 9 | InternVL3.5 8B | 48.0 | 45.6 | 52.0 | 43.1 | 47.9 | 48.1 |
| 10 | Qwen2.5-VL 7B | 42.6 | 38.5 | 48.8 | 39.2 | 41.4 | 43.1 |
| 11 | ChemVLM 8B | 34.0 | 33.2 | 35.2 | 33.3 | 28.4 | 36.2 |
| 12 | Janus-Pro 7B | 23.2 | 20.0 | 27.5 | 25.5 | 26.3 | 22.0 |

### SciVQR

[论文 v2 · 表 tab:overall_results（LaTeX 源码）](https://arxiv.org/abs/2605.10187v2) · 论文 v2 主表 · 15 个 MLLM · CoT 设置 · 6 个学科 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析，准确率（%），论文说明主表为 CoT 设置、零样本。学科：数学、物理、化学、生物、地理、天文；Overall 为主指标。闭源与开源按论文分区分组排名。

| Rank | Model / system | Overall % | 数学 % | 物理 % | 化学 % | 生物 % | 地理 % | 天文 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | |
| 1 | o4-mini | 79.3 | 84.5 | 77.7 | 85.4 | 80.8 | 76.5 | 71.0 |
| 1 | Gemini-2.5-Flash | 79.3 | 83.2 | 78.1 | 87.6 | 78.6 | 76.2 | 72.0 |
| 3 | o1 | 77.2 | 79.2 | 73.0 | 79.5 | 80.6 | 76.2 | 74.5 |
| 4 | GPT-4o | 60.7 | 47.4 | 50.3 | 60.1 | 72.2 | 67.8 | 66.5 |
| | **开源模型** | | | | | | | |
| 1 | MiMo-VL-7B-RL-2508 | 69.2 | 65.5 | 67.5 | 74.7 | 71.1 | 70.6 | 66.0 |
| 2 | Qwen2.5-VL-72B-Instruct | 61.8 | 54.3 | 51.8 | 66.6 | 65.3 | 70.3 | 62.5 |
| 3 | Keye-VL-1.5-8B | 59.7 | 61.1 | 55.2 | 53.9 | 62.2 | 64.4 | 61.5 |
| 4 | InternVL3-78B-Instruct | 53.6 | 47.7 | 46.7 | 52.0 | 60.6 | 57.0 | 57.5 |
| 5 | InternVL3-14B-Instruct | 49.9 | 36.9 | 39.2 | 49.6 | 57.2 | 60.7 | 55.5 |
| 6 | Qwen2.5-VL-7B-Instruct | 45.0 | 35.4 | 32.4 | 43.2 | 55.8 | 55.1 | 48.0 |
| 7 | InternVL3-8B-Instruct | 43.6 | 36.4 | 30.9 | 38.4 | 50.3 | 52.9 | 52.5 |
| 8 | LLaVA-OneVision-7B | 32.5 | 21.9 | 21.0 | 24.6 | 40.6 | 49.2 | 37.5 |
| 9 | Molmo-7B-D-0924 | 29.8 | 20.3 | 19.9 | 23.4 | 38.1 | 41.8 | 35.0 |
| 10 | MiniCPM-o-2.6-8B | 28.8 | 26.8 | 23.0 | 22.7 | 35.3 | 38.1 | 27.0 |
| 11 | LLaVA-NeXT-7B | 19.5 | 8.0 | 12.6 | 14.1 | 28.9 | 24.2 | 29.0 |

### PhysicsArena

[论文 v2 · 表 tab:accuracy_all（LaTeX 源码）](https://arxiv.org/abs/2505.15472v2) · 论文 v2 · 解题推导任务 · 14 个 MLLM · sorted by **解题推导准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:accuracy_all 解析，为解题推导（solution derivation）准确率（%）。PhysicsArena 另含变量识别与物理过程建模两个维度，其结果未以同口径逐模型表给出，未收录。

| Rank | Model / system | 解题推导准确率 % |
| ---: | --- | ---: |
| 1 | Qwen-VL-Max | 33.47 |
| 2 | Qwen2.5-VL-32B | 30.59 |
| 3 | Qwen2.5-VL-72B | 30.49 |
| 4 | Claude-3.5-Sonnet | 23.99 |
| 5 | InternVL2.5-38B | 22.95 |
| 6 | Intern2.5VL-78B | 21.16 |
| 7 | GPT-4o | 20.71 |
| 8 | Qwen2.5-VL-7B | 14.38 |
| 9 | InternVL2.5-8B | 9.90 |
| 10 | Qwen2.5-VL-3B | 8.39 |
| 11 | InternVL2.5-2B | 3.02 |
| 12 | LLaVA-v1.6-7B | 0.37 |
| 13 | LLaVA-v1.6-13B | 0.20 |
| 14 | Yi-VL-6B | 0.06 |

### PRISM-Physics

[论文 v2 · 表 tab:overall_results（LaTeX 源码）](https://arxiv.org/abs/2510.03185v2) · 论文 v2 主表 · 21 个 LLM 配置 + 7 个多模态配置 · 易 / 中 / 难 · sorted by **平均 Step** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）。Step 为基于因果 DAG 的步骤级准确率，Final 为最终答案准确率；默认按平均步骤级准确率排序。GPT-5 / GPT-5-mini 括号内为推理强度（Low / Medium / High）。文本 LLM 与多模态大模型两组分开排名（多模态组同名模型加注“多模态”）。原表的平均用时未收录。

| Rank | Model / system | 平均 Step % | 平均 Final % | 易 · Step % | 易 · Final % | 中 · Step % | 中 · Final % | 难 · Step % | 难 · Final % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **文本 LLM** | | | | | | | | |
| 1 | GPT-5 (High) | 54.13 | 29.36 | 58.36 | 37.75 | 52.70 | 26.29 | 50.28 | 21.99 |
| 2 | GPT-5-mini (High) | 48.78 | 26.01 | 56.82 | 34.78 | 48.64 | 23.82 | 38.53 | 17.14 |
| 3 | Grok-4 | 47.29 | 23.34 | 52.48 | 30.63 | 46.91 | 22.47 | 41.00 | 14.87 |
| 4 | GPT-5 (Low) | 46.17 | 24.66 | 54.76 | 33.00 | 44.67 | 22.92 | 36.76 | 15.86 |
| 5 | Deepseek-Reasoner | 43.39 | 23.25 | 48.68 | 30.43 | 42.79 | 21.57 | 37.22 | 15.86 |
| 6 | Deepseek-chat | 41.36 | 23.40 | 48.40 | 31.42 | 39.84 | 21.12 | 33.99 | 15.60 |
| 7 | Gemini-2.5-Pro | 41.19 | 23.99 | 49.40 | 32.41 | 37.63 | 19.10 | 34.61 | 18.67 |
| 8 | GPT-5-mini (Medium) | 38.46 | 19.74 | 49.51 | 30.43 | 36.46 | 16.63 | 26.45 | 9.46 |
| 9 | GPT-5 (Medium) | 37.55 | 20.42 | 48.03 | 30.83 | 34.92 | 17.30 | 26.97 | 10.49 |
| 10 | GPT-5-mini (Low) | 37.02 | 18.71 | 43.15 | 25.30 | 38.10 | 17.98 | 27.85 | 11.00 |
| 11 | o4-mini | 31.07 | 16.69 | 38.77 | 25.30 | 29.32 | 14.16 | 23.08 | 8.44 |
| 12 | Claude-sonnet-4 | 30.19 | 16.54 | 38.94 | 24.70 | 28.41 | 13.71 | 20.88 | 9.21 |
| 13 | Gemini-2.5-Flash | 30.09 | 16.84 | 36.50 | 23.52 | 27.52 | 14.61 | 24.72 | 10.74 |
| 14 | GPT-4.1 | 27.40 | 14.39 | 40.80 | 24.51 | 23.36 | 11.69 | 14.67 | 4.35 |
| 15 | GPT-4o-mini | 27.11 | 10.14 | 36.45 | 17.79 | 23.52 | 7.64 | 19.10 | 3.07 |
| 16 | Qwen2.5-72B-Instruct-Turbo | 23.81 | 11.32 | 35.17 | 21.34 | 19.92 | 7.19 | 13.53 | 3.07 |
| 17 | Llama-3.3-70B-Instruct-Turbo | 23.35 | 11.18 | 31.84 | 18.38 | 19.73 | 8.99 | 16.47 | 4.35 |
| 18 | Qwen3-235B-A22B-Instruct | 21.45 | 11.85 | 33.70 | 21.74 | 18.07 | 8.31 | 9.45 | 3.07 |
| 19 | GPT-OSS-120B | 21.32 | 10.66 | 28.49 | 17.39 | 20.13 | 8.54 | 13.40 | 4.35 |
| 20 | Llama-4-Scout-17B-16E | 19.78 | 11.35 | 30.54 | 19.72 | 15.83 | 8.16 | 10.33 | 4.13 |
| 21 | GPT-OSS-20B | 16.27 | 8.72 | 25.20 | 15.61 | 14.46 | 6.52 | 6.79 | 2.30 |
| | **多模态大模型** | | | | | | | | |
| 1 | GPT-5 (Medium)（多模态） | 54.43 | 29.05 | 60.24 | 37.45 | 52.46 | 26.02 | 49.12 | 21.56 |
| 2 | Gemini-2.5-Pro（多模态） | 50.49 | 28.69 | 57.66 | 36.96 | 48.88 | 25.39 | 43.03 | 21.74 |
| 3 | Gemini-2.5-Flash（多模态） | 48.72 | 27.12 | 55.96 | 35.18 | 48.41 | 24.27 | 39.70 | 19.95 |
| 4 | Grok-4（多模态） | 48.42 | 23.53 | 52.73 | 31.55 | 47.73 | 21.80 | 43.64 | 15.13 |
| 5 | GPT-4.1（多模态） | 46.26 | 22.28 | 55.41 | 32.02 | 44.55 | 20.90 | 36.36 | 11.25 |
| 6 | GPT-5-mini (Medium)（多模态） | 41.96 | 21.96 | 48.06 | 29.90 | 41.60 | 19.91 | 34.40 | 13.95 |
| 7 | Claude-sonnet-4（多模态） | 39.71 | 19.19 | 47.32 | 27.72 | 37.02 | 16.06 | 32.85 | 11.63 |

### InSitu-Bench

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2612.08676v1) · 论文 v1 主表 · 13 个 MLLM · 多帧图像与视频两类输入 · sorted by **多帧 · All** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%）。多帧任务：变化、外推、事实、插值、顺序、阶段、趋势；视频任务：事实、机理、趋势；“All”为各自总体准确率。论文未给出两类合并的总分，默认按多帧 All 排序。随机基线（25.0 / 23.7）与人类（74.9 / 91.1）未列入排名。

| Rank | Model / system | 多帧 · All % | 视频 · All % | 多帧 · 变化 % | 多帧 · 外推 % | 多帧 · 事实 % | 多帧 · 插值 % | 多帧 · 顺序 % | 多帧 · 阶段 % | 多帧 · 趋势 % | 视频 · 事实 % | 视频 · 机理 % | 视频 · 趋势 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-3.1-Pro | 65.7 | 85.3 | 88.9 | 61.8 | 67.7 | 66.2 | 64.6 | 64.1 | 87.5 | 81.9 | 89.5 | 79.3 |
| 2 | GPT-5 | 61.4 | 66.4 | 70.4 | 56.9 | 58.1 | 65.3 | 55.9 | 64.1 | 66.7 | 66.3 | 73.3 | 41.4 |
| 3 | GPT-5-Mini | 53.5 | 56.7 | 55.6 | 46.8 | 51.6 | 55.0 | 50.4 | 73.1 | 62.5 | 60.2 | 62.9 | 24.1 |
| 4 | Qwen3-VL-32B-Thinking | 47.3 | 56.7 | 66.7 | 44.6 | 38.7 | 45.0 | 45.1 | 76.9 | 54.2 | 63.9 | 51.4 | 55.2 |
| 5 | Claude-4.5-Sonnet | 44.1 | 59.4 | 81.5 | 37.8 | 61.3 | 48.6 | 32.0 | 55.1 | 41.7 | 56.6 | 69.5 | 31.0 |
| 6 | Claude-4.5-Haiku-Thinking | 43.0 | 65.0 | 44.4 | 40.4 | 61.3 | 41.8 | 43.7 | 46.2 | 58.3 | 63.9 | 72.4 | 41.4 |
| 7 | Gemini-3.1-Flash-Lite | 41.7 | 56.7 | 66.7 | 39.7 | 54.8 | 35.3 | 45.7 | 59.0 | 70.8 | 55.4 | 61.0 | 44.8 |
| 8 | Gemini-3.1-Flash-Lite-Thinking | 41.4 | 61.8 | 77.8 | 40.4 | 74.2 | 41.0 | 44.4 | 16.9 | 45.8 | 63.9 | 59.0 | 65.5 |
| 9 | Claude-4.5-Haiku | 35.2 | 64.1 | 63.0 | 27.7 | 45.2 | 35.8 | 27.6 | 61.5 | 54.2 | 65.1 | 73.3 | 27.6 |
| 10 | InternVL3.5-8B | 32.9 | 26.3 | 51.9 | 28.5 | 54.8 | 27.5 | 30.7 | 69.2 | 62.5 | 32.5 | 23.8 | 17.2 |
| 11 | InternVL3.5-14B | 30.2 | 41.5 | 48.1 | 22.8 | 51.6 | 26.2 | 29.1 | 69.2 | 41.7 | 51.8 | 41.0 | 13.8 |
| 12 | Qwen3-VL-32B-Instruct | 30.0 | 53.5 | 33.3 | 24.3 | 29.0 | 30.2 | 21.3 | 70.5 | 45.8 | 55.4 | 56.2 | 37.9 |
| 13 | Qwen3-VL-8B-Instruct | 25.0 | 33.2 | 29.6 | 22.8 | 12.9 | 22.8 | 22.8 | 57.7 | 25.0 | 31.3 | 33.3 | 37.9 |

### LiveProteinBench

[论文 v1 · 表 tab:mainresults（LaTeX 源码）](https://arxiv.org/abs/2512.22257v1) · 论文 v1 主表 · 17 个模型 · 12 项任务 · 无污染时间窗口 · sorted by **AVG** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，准确率（%）。任务缩写：CA 催化活性、BP 生物过程、MF 分子功能、EC EC 编号、PW 通路、AS 活性位点、CF 辅因子、MP 基序位置、TM 跨膜、CC 细胞组分、PH 最适 pH、TA 热适应；AVG 为主指标。按论文的 LLM / MLLM / 科学专用 LLM 三类分组排名。

| Rank | Model / system | AVG % | CA % | BP % | MF % | EC % | PW % | AS % | CF % | MP % | TM % | CC % | PH % | TA % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **通用 LLM** | | | | | | | | | | | | | |
| 1 | Qwen3-32B | 40.23 | 35.00 | 41.45 | 35.38 | 31.00 | 13.00 | 71.23 | 34.41 | 38.46 | 68.66 | 55.61 | 37.04 | 17.07 |
| 2 | Deepseek-v3 | 38.95 | 35.50 | 35.75 | 38.97 | 24.50 | 27.00 | 43.15 | 39.25 | 23.08 | 63.43 | 58.16 | 42.59 | 26.83 |
| 3 | Deepseek-r1 | 38.62 | 45.50 | 37.31 | 46.67 | 22.50 | 8.50 | 64.38 | 32.80 | 38.46 | 49.25 | 55.61 | 42.59 | 12.20 |
| 4 | Llama3.3-70B | 37.67 | 36.00 | 32.12 | 40.51 | 21.50 | 27.50 | 36.99 | 41.40 | 23.08 | 54.48 | 59.69 | 46.30 | 19.51 |
| 5 | Qwen2.5-72B | 35.98 | 30.77 | 25.39 | 39.49 | 29.00 | 30.00 | 41.10 | 37.63 | 19.23 | 52.99 | 52.04 | 35.19 | 21.95 |
| 6 | Qwen2.5-32B | 35.28 | 31.00 | 29.02 | 35.38 | 24.00 | 30.50 | 37.67 | 29.03 | 19.23 | 61.94 | 52.04 | 50.00 | 17.07 |
| | **多模态大模型** | | | | | | | | | | | | | |
| 1 | GPT-5 | 60.65 | 79.50 | 68.91 | 75.90 | 24.00 | 30.50 | 84.93 | 57.53 | 61.54 | 75.37 | 73.98 | 46.30 | 17.07 |
| 2 | o3 | 56.48 | 72.00 | 60.62 | 70.77 | 24.50 | 21.00 | 81.51 | 59.14 | 63.46 | 79.10 | 67.35 | 44.44 | 17.07 |
| 3 | Gemini-2.5-pro | 47.97 | 55.00 | 57.51 | 57.44 | 27.50 | 16.00 | 46.58 | 53.76 | 30.77 | 73.13 | 63.78 | 42.59 | 29.27 |
| 4 | Claude-3.7-sonnet | 47.58 | 66.50 | 42.49 | 52.82 | 23.00 | 29.00 | 56.85 | 58.06 | 23.08 | 72.39 | 53.57 | 35.19 | 21.95 |
| 5 | Gemini-2.0-flash | 39.84 | 40.00 | 32.12 | 44.62 | 24.00 | 29.50 | 33.56 | 39.78 | 28.85 | 72.39 | 58.16 | 29.63 | 36.59 |
| 6 | GPT-4o | 36.45 | 38.50 | 38.86 | 41.54 | 27.00 | 24.50 | 36.99 | 30.11 | 28.85 | 53.73 | 46.94 | 44.44 | 14.63 |
| 7 | Qwen2.5-VL-32B | 30.98 | 29.50 | 24.35 | 24.62 | 24.00 | 27.64 | 34.48 | 39.33 | 21.15 | 52.24 | 33.67 | 42.59 | 14.63 |
| 8 | InternVL3-78B | 26.10 | 30.00 | 25.91 | 26.15 | 24.50 | 19.00 | 24.66 | 33.87 | 21.15 | 32.09 | 22.96 | 27.78 | 19.51 |
| | **科学专用 LLM** | | | | | | | | | | | | | |
| 1 | BioMedGPT-R1 | 31.83 | 35.00 | 45.60 | 36.41 | 22.50 | 29.00 | 21.92 | 32.26 | 11.54 | 26.87 | 43.88 | 22.22 | 19.51 |
| 2 | EvoLlama | 24.26 | 25.50 | 25.91 | 22.05 | 27.50 | 14.50 | 24.66 | 29.57 | 23.08 | 20.15 | 27.55 | 27.78 | 21.95 |
| 3 | Evolla | 22.98 | 24.00 | 27.98 | 24.10 | 17.00 | 21.00 | 30.82 | 23.12 | 25.00 | 24.63 | 15.31 | 25.93 | 26.83 |

### DiscoverPhysics

[作者固定榜 · 57d1201](https://github.com/SampsonML/DiscoverPhysicsLeaderboard/blob/57d1201fc3e2b660cd2c449721c6a12e1748f03d/model-results/averaged/summary_per_model.txt) · 22 世界（11公开+11私有）· 16 配置 · sorted by **E@5** (higher is better).

> 16轮，归一化轨迹 MSE<0.1 且解释≥0.9 才通过。E@k 从五固定 seed slots 无放回抽样 1000 次，缺失记失败。E@5 同分按 E@3、E@1、解释分依次排序；不另列旧论文版本。

| Rank | Model / system | E@5 (%) | E@3 (%) | E@1 (%) | 解释分 (/ 1) | 已观察试验 (/ 110) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | claude-fable-5 | 72.7273 | 69.7273 | 57.4636 | 0.8299 | 108 |
| 2 | claude-opus-5-5 | 72.7273 | 69.1364 | 48.6136 | 0.7787 | 108 |
| 3 | claude-sonnet-5-5 | 59.0909 | 52.5773 | 35.0955 | 0.7392 | 102 |
| 4 | claude-opus-4-7 | 50.0000 | 43.0500 | 26.3818 | 0.6145 | 110 |
| 5 | azure/gpt-5.5 | 36.3636 | 30.8545 | 21.7045 | 0.5882 | 110 |
| 6 | together/zai-org/GLM-5.2 | 27.2727 | 23.3136 | 16.4773 | 0.6181 | 72 |
| 7 | claude-opus-4-8 | 27.2727 | 23.3136 | 14.6636 | 0.5762 | 105 |
| 8 | together/Qwen/Qwen3.5-397B-A17B | 9.0909 | 8.6273 | 4.4818 | 0.3321 | 109 |
| 9 | together/moonshotai/Kimi-K2.5 | 9.0909 | 6.7909 | 2.5909 | 0.2904 | 104 |
| 10 | claude-sonnet-4-6 | 9.0909 | 5.5455 | 1.8182 | 0.2745 | 110 |
| 11 | azure/gpt-5.4 | 4.5455 | 2.7455 | 0.8864 | 0.2855 | 110 |
| 12 | together/Qwen/Qwen3-235B-A22B-Instruct-2507-tput | 4.5455 | 2.6909 | 0.9500 | 0.2264 | 110 |
| 13 | claude-haiku-4-5 | 0.0000 | 0.0000 | 0.0000 | 0.2318 | 110 |
| 14 | together/openai/gpt-oss-120b | 0.0000 | 0.0000 | 0.0000 | 0.2155 | 110 |
| 15 | together/openai/gpt-oss-20b | 0.0000 | 0.0000 | 0.0000 | 0.1398 | 108 |
| 16 | together/meta-llama/Llama-3.3-70B-Instruct-Turbo | 0.0000 | 0.0000 | 0.0000 | 0.0952 | 105 |

### AstroMLab 1

[论文 v2 · 表 1（闭源）与表 2（开源）（LaTeX 源码）](https://arxiv.org/abs/2407.11194v2) · 论文 v2 · 天文选择题 · 闭源与开源 LLM · sorted by **准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 1（闭源模型）与表 2（开源权重模型）解析，为天文选择题平均准确率（%）。两类分组排名。原表的价格与相对差值列未收录；按子领域与能力的分项表未收录。

| Rank | Model / system | 准确率 % |
| ---: | --- | ---: |
| | **闭源模型** | |
| 1 | Claude-3.5-Sonnet | 85.0 |
| 2 | Claude-3.0-Opus | 82.7 |
| 3 | GPT-4o | 80.4 |
| 4 | Claude-3.0-Haiku | 77.9 |
| 5 | Gemini-1.5-Pro | 77.6 |
| 6 | Yi-Large | 77.3 |
| 7 | Claude-3.0-Sonnet | 76.7 |
| 8 | Step-2 | 76.6 |
| 9 | Claude-2.0 | 75.3 |
| 10 | Step-1 | 75.2 |
| 11 | GLM-4-0520 | 75.1 |
| 11 | ERNIE-4.0 | 75.1 |
| 13 | GPT-4 | 74.5 |
| 14 | Gemini-1.5-Flash | 73.6 |
| 14 | Deepseek-v2 | 73.6 |
| 16 | GLM-4-Air | 72.9 |
| 17 | ABAB-6.5 | 72.7 |
| 18 | GLM-4-AirX | 72.5 |
| 19 | Moonshot-v1 | 72.3 |
| 20 | ERNIE-3.5 | 72.1 |
| 21 | Gemini-1.0-Pro | 71.0 |
| 22 | GPT-3.5 | 70.4 |
| 23 | Yi-Medium | 70.3 |
| 24 | Doubao-Pro | 70.1 |
| 25 | ABAB-5.5 | 69.5 |
| 26 | GLM-4-Flash | 67.1 |
| 27 | GLM-3-Turbo | 64.3 |
| 28 | Doubao-Lite | 60.5 |
| | **开源权重模型** | |
| 1 | LLaMA-3-70B | 80.6 |
| 2 | Mixtral-8x22B-v0.1 | 77.7 |
| 2 | Qwen-2-70B | 77.7 |
| 4 | Phi-3-14B | 75.6 |
| 4 | Gemma-2-27B | 75.6 |
| 6 | Mistral-8x7B-v0.1 | 73.7 |
| 7 | Qwen-1.5-32B | 73.2 |
| 8 | Yi-1.5-34B | 73.1 |
| 9 | LLaMA-3-8B | 72.9 |
| 10 | Qwen-1.5-110B | 72.7 |
| 11 | Qwen-2-57B | 71.8 |
| 12 | Phi-3-4B | 71.7 |
| 13 | Gemma-2-9B | 71.5 |
| 14 | LLaMA-2-70B | 70.7 |
| 15 | Yi-1.5-9B | 68.4 |
| 16 | Qwen-2-7B | 68.0 |
| 17 | Qwen-1.5-14B | 67.7 |
| 18 | GLM-4-9B | 67.0 |
| 19 | Phi-2-3B | 65.6 |
| 20 | InternLM-2.5-7B | 64.5 |
| 21 | Mistral-7B-v0.3 | 63.9 |
| 22 | Qwen-1.5-7B | 63.7 |
| 23 | Deepseek-67B | 63.1 |
| 24 | Mistral-7B-v0.2 | 62.1 |
| 25 | Yi-1.5-6B | 61.0 |
| 26 | Qwen-1-7B | 57.4 |
| 27 | Gemma-1-7B | 56.1 |
| 28 | ChatGLM3-6B | 50.4 |
| 29 | LLaMA-2-7B | 50.3 |
| 30 | Mistral-7B-v0.1 | 48.1 |
| 31 | Gemma-1-2B | 44.1 |

### WeatherQA

[论文 v2 · 表 tab:mcq-accuracy（LaTeX 源码）](https://arxiv.org/abs/2406.11217v2) · 论文 v2 · 受影响区域选择题 · 6 个多模态模型 · sorted by **0-shot 准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:mcq-accuracy（受影响区域选择题）解析，准确率（%）。收录所有模型均有结果的 0-shot 与 0-shot-CoT 两列；1-shot、3-shot 等列部分模型缺失，未收录。作者微调的 VLM（Llama3 8B）未列入排名。天气关注类型分类任务另表给出，未收录。

| Rank | Model / system | 0-shot 准确率 % | 0-shot-CoT 准确率 % |
| ---: | --- | ---: | ---: |
| 1 | Claude 3.5 Sonnet | 41.17 | 41.50 |
| 2 | GPT-4o | 36.83 | 38.17 |
| 3 | Gemini Pro 1.5 | 31.50 | 33.56 |
| 4 | Gemini Flash 1.5 | 30.67 | 31.17 |
| 5 | GPT-4 Turbo | 21.33 | 23.50 |
| 6 | Claude 3 Opus | 20.67 | 19.17 |

### ChemCost

[论文 v2 · 表 tab:main（LaTeX 源码）](https://arxiv.org/abs/2605.07251v2) · 论文 v2 主表 · 12 个工具增强 ReAct 智能体（LLM）· 干净与加噪输入 · sorted by **CTA@10（干净）** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）。CTA@k 为预测采购成本落在确定性真值 k% 以内的反应比例；默认按干净输入下的 CTA@10 排序，另列 CTA@25、组分精确率与召回率，以及四类扰动同时施加（All Noise）时的 CTA@10。人类参考（CTA@10 57.0、CTA@25 66.9）未列入排名；单项扰动（+Name / +Qty / +Miss / +Fmt）结果未收录。

| Rank | Model / system | CTA@10（干净） % | CTA@25（干净） % | 组分精确率 % | 组分召回率 % | CTA@10（全部扰动） % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | DeepSeek V4 Pro | 37.0 | 49.4 | 59.9 | 38.5 | 19.8 |
| 2 | Qwen3.5-Plus | 34.6 | 50.6 | 100.0 | 54.3 | 19.8 |
| 3 | GPT-5 | 24.7 | 38.3 | 93.5 | 32.8 | 11.1 |
| 3 | Kimi K2.5 | 24.7 | 37.0 | 84.4 | 44.1 | 12.3 |
| 5 | Claude Sonnet 4.6 | 24.3 | 34.6 | 60.2 | 51.7 | 12.3 |
| 6 | Gemini 2.5 Flash | 21.8 | 32.2 | 98.7 | 47.1 | 10.3 |
| 7 | GPT-5.4 Mini | 5.8 | 11.5 | 94.1 | 43.8 | 0.0 |
| 8 | Qwen3-14B (base) | 4.9 | 9.9 | 98.2 | 12.4 | 0.0 |
| 9 | Qwen3-235B-A22B | 3.7 | 6.2 | 100.0 | 23.1 | 0.0 |
| 10 | LlaSMol-7B | 1.2 | 1.2 | 57.1 | 5.2 | 0.0 |
| 11 | ChemDFM-v2.0-14B | 0.0 | 0.0 | 93.9 | 49.5 | 0.0 |
| 11 | ChemLLM-20B | 0.0 | 0.0 | 89.0 | 54.1 | 0.0 |

### SpecVQA

[论文 v1 · 表 tab:leaderboard（LaTeX 源码）](https://arxiv.org/abs/2604.28039v1) · 论文 v1 排行榜 · 620 张谱图、3,100 道问答 · 20 个 MLLM · 中英双语 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码排行榜表解析。原表为 0–1 小数，此处乘以 100。L0 为描述性问题，L1 为推理问题，分英文与中文；Overall 为主指标。按论文 Weight 列分闭源 / 开源两组排名。

| Rank | Model / system | Overall (/ 100) | 英文 · L0 描述 (/ 100) | 英文 · L1 推理 (/ 100) | 中文 · L0 描述 (/ 100) | 中文 · L1 推理 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | |
| 1 | Gemini-3-Flash-Preview | 78.72 | 77.82 | 77.59 | 80.47 | 79.00 |
| 2 | Gemini-3-Pro-Preview | 77.87 | 77.18 | 77.59 | 79.39 | 77.31 |
| 3 | Gemini-2.5-Pro | 76.15 | 76.45 | 74.86 | 77.58 | 75.71 |
| 4 | Gemini-2.5-Flash | 72.74 | 73.95 | 70.43 | 74.73 | 71.85 |
| 5 | GPT-5(high) | 70.59 | 70.17 | 69.59 | 71.15 | 71.47 |
| 6 | GPT-o4mini | 70.54 | 71.44 | 68.36 | 72.37 | 69.96 |
| 7 | GPT-5(medium) | 70.39 | 69.23 | 69.77 | 71.54 | 71.00 |
| 8 | GPT-o3 | 70.31 | 69.53 | 71.00 | 70.27 | 70.43 |
| 9 | GPT-5(low) | 69.61 | 68.25 | 69.68 | 70.66 | 69.87 |
| 10 | GPT-5.1 | 65.78 | 67.76 | 63.47 | 68.99 | 62.90 |
| 11 | GPT-5.2 | 65.40 | 67.76 | 63.28 | 68.99 | 61.58 |
| 12 | Claude-4.5-Sonnet | 59.41 | 61.48 | 55.18 | 63.15 | 57.82 |
| 13 | Doubao-seed-1-6-flash | 58.67 | 60.60 | 56.87 | 61.48 | 55.74 |
| 14 | Claude-4-Sonnet | 56.88 | 59.47 | 52.82 | 59.57 | 55.65 |
| 15 | Doubao-seed-1-6-250615 | 56.02 | 57.21 | 54.99 | 57.36 | 54.52 |
| 16 | Doubao-seed-1-6 | 50.62 | 55.30 | 44.35 | 56.97 | 45.86 |
| | **开源模型** | | | | | |
| 1 | Qwen3-VL-8B-Thinking | 56.31 | 58.64 | 53.48 | 58.05 | 55.08 |
| 2 | Qwen3-VL-8B-Instruct | 51.58 | 57.21 | 42.56 | 59.27 | 47.27 |
| 3 | Qwen3-Omni-30B-A3B-Thinking | 51.11 | 54.42 | 48.68 | 53.68 | 47.65 |
| 4 | DeepSeek-VL2 | 37.53 | 46.57 | 31.83 | 40.92 | 30.79 |

### PolyReal

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2604.02934v1) · 论文 v1 主表 · 15 个 MLLM · 5 个实验环节 · sorted by **Overall F1** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析。原表为 0–1 小数，此处乘以 100。主指标为 Overall F1，另列 Overall 精确率、召回率，以及 5 个环节的 F1：FKA 基础知识应用、LSA 实验室安全分析、EMR 实验机理推理、RDA 原始数据提取与分析、PAE 性能与应用探索。

| Rank | Model / system | Overall F1 (/ 100) | Overall 精确率 (/ 100) | Overall 召回率 (/ 100) | FKA F1 (/ 100) | LSA F1 (/ 100) | EMR F1 (/ 100) | RDA F1 (/ 100) | PAE F1 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | O3 | 60.1 | 56.7 | 73.3 | 64.1 | 41.2 | 61.1 | 42.2 | 60.9 |
| 2 | GPT-5 | 57.8 | 52.9 | 76.0 | 59.4 | 37.3 | 60.8 | 42.6 | 62.3 |
| 3 | Claude-Sonnet-4.5-Thinking | 54.6 | 50.3 | 69.2 | 58.0 | 31.7 | 57.8 | 35.6 | 53.9 |
| 4 | Qwen3-VL-235B-A22B-Thinking | 53.8 | 55.8 | 61.5 | 56.7 | 34.7 | 57.8 | 35.5 | 51.8 |
| 5 | Gemini-2.5-Pro | 53.6 | 48.3 | 72.6 | 57.0 | 36.9 | 53.5 | 40.8 | 55.5 |
| 6 | Grok-4 | 53.3 | 60.0 | 56.8 | 57.0 | 22.4 | 57.7 | 30.0 | 54.0 |
| 7 | Qwen3-VL-32B-Thinking | 52.5 | 52.5 | 61.2 | 55.4 | 23.0 | 54.7 | 39.0 | 53.8 |
| 8 | Gemini-2.5-Flash | 51.2 | 42.7 | 78.3 | 53.0 | 36.6 | 52.9 | 43.6 | 49.5 |
| 9 | DeepSeek-R1 | 48.4 | 46.6 | 60.0 | 55.1 | 13.6 | 48.0 | 32.9 | 42.7 |
| 10 | Gemini-2.0-Flash-Thinking | 46.8 | 62.5 | 45.0 | 50.9 | 26.7 | 46.6 | 33.2 | 46.8 |
| 11 | Intern-S1 | 42.7 | 54.8 | 47.3 | 46.8 | 24.9 | 40.3 | 30.4 | 47.6 |
| 12 | GPT-4o | 36.7 | 58.7 | 32.3 | 38.6 | 11.7 | 37.4 | 32.3 | 37.0 |
| 13 | Qwen2.5-VL-72B-Instruct | 33.7 | 55.9 | 29.5 | 37.0 | 14.4 | 31.2 | 24.5 | 40.2 |
| 14 | GPT-4o-mini | 29.9 | 50.1 | 26.8 | 34.6 | 7.8 | 25.8 | 21.1 | 35.1 |
| 15 | DeepSeek-VL2 | 13.2 | 35.0 | 10.8 | 15.8 | 3.6 | 10.1 | 13.8 | 12.2 |

### ChemInsight

[论文 v1 · 表 tab:model_performance（LaTeX 源码）](https://arxiv.org/abs/2611.11794v1) · 论文 v1 · 模型 × 推理模式 · Scope / Depth 归一化得分 · sorted by **Scope 得分** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:model_performance 解析。Scope 与 Depth 得分分别按 262 与 524 归一化（原表 0–1，此处乘以 100）；默认按 Scope 排序。每行附论文给出的推理模式（Thinking / Non-thinking），同一模型两种模式分别列出。A–F 分项列未收录。

| Rank | Model / system | Scope 得分 (/ 100) | Depth 得分 (/ 100) |
| ---: | --- | ---: | ---: |
| 1 | Gemini 3 Pro | 27.8 | 10.7 |
| 2 | GPT-5 | 21.5 | 6.9 |
| 3 | Gemini 2.5 Pro | 21.2 | 5.9 |
| 4 | DeepSeek-V3.2-Speciale | 20.8 | 6.7 |
| 5 | DeepSeek-V3.2 | 18.1 | 4.7 |
| 6 | Qwen3-235B-A22B-Thinking-2507 | 15.1 | 3.4 |
| 6 | Ring-1T | 15.1 | 2.8 |
| 8 | DeepSeek-R1 | 14.4 | 2.1 |
| 9 | Ling-1T (Non-thinking) | 12.2 | 2.1 |
| 10 | DeepSeek-V3.1 (Non-thinking) | 11.6 | 2.4 |

### Qiskit HumanEval

[论文 v1 · 表 he_qhe_results（LaTeX 源码）](https://arxiv.org/abs/2406.14712v1) · 论文 v1 · 101 道 Qiskit 编程题 · 6 个代码 LLM · pass@1（贪心解码） · sorted by **Qiskit HumanEval pass@1** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 he_qhe_results 解析，pass@1（%，贪心解码）。QHE 为 Qiskit HumanEval（主指标），HE 为通用 HumanEval，作对照。granite-8b-code-qk 为论文作者团队（IBM）在 Qiskit 数据上训练的模型。

| Rank | Model / system | Qiskit HumanEval pass@1 % | HumanEval pass@1 % |
| ---: | --- | ---: | ---: |
| 1 | granite-8b-code-qk | 46.53 | 38.41 |
| 2 | deepseek-coder-33b-base | 39.60 | 49.39 |
| 3 | starcoder2-15b | 37.62 | 45.12 |
| 4 | granite-8b-code-base | 28.71 | 39.02 |
| 5 | CodeLlama-34b-Python-hf | 26.73 | 52.43 |
| 6 | codegemma-7b | 24.75 | 42.68 |

### Qiskit QuantumKatas

[论文 v1 · 表 tab:results（LaTeX 源码）](https://arxiv.org/abs/2605.27210v1) · 论文 v1 · 350 道任务、26 个类别 · 16 个 LLM · 多种提示配置 · sorted by **最佳配置通过率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:results 解析，通过率（%）。Best 为各模型在所有提示配置中的最佳通过率（主指标，副标签为对应的最佳配置），Avg 为各配置平均。原表的 95% Wilson 置信区间未收录。

| Rank | Model / system | 最佳配置通过率 % | 各配置平均通过率 % |
| ---: | --- | ---: | ---: |
| 1 | GPT-5.5 | 83.1 | 80.8 |
| 2 | Claude Opus 4.7 | 80.9 | 79.4 |
| 3 | Claude Sonnet 4.6 | 78.0 | 73.3 |
| 4 | GPT-5.3-Codex | 75.1 | 70.8 |
| 5 | Gemini 3.1 Pro | 74.6 | 68.8 |
| 6 | Gemma 4 31B (31B) | 68.0 | 66.1 |
| 7 | GPT-OSS-120B (117B / 5B active) | 65.7 | 61.8 |
| 8 | Gemma 4 26B-A4B (26B / 4B active) | 61.4 | 58.2 |
| 9 | Claude Haiku 4.5 | 60.3 | 58.2 |
| 10 | GPT-OSS-20B (21B / 3.6B active) | 59.7 | 53.9 |
| 11 | Mistral Large 3 (675B) | 48.6 | 45.1 |
| 12 | Llama 4 Maverick (400B / 17B active) | 43.7 | 39.3 |
| 13 | Mistral Small 3.2 24B (24B) | 40.0 | 36.1 |
| 14 | Granite 4.1 30B (30B) | 38.9 | 36.5 |
| 15 | Llama 4 Scout (109B / 17B active) | 34.3 | 30.3 |
| 16 | Granite 4.1 8B (8B) | 32.3 | 28.8 |

### CLLMate

[论文 v2 · 表 tab:performance（LaTeX 源码）](https://arxiv.org/abs/2409.19058v2) · 论文 v2 · 18 个 MLLM · 现象与后果两类、主类与子类两级分类 · sorted by **现象 · 主类** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:performance 解析，准确率（%）。任务为依据 ERA5 再分析数据预测天气气候事件的现象与后果，各分主类与子类两级；论文未给总分，默认按现象主类准确率排序。随机猜测、多数类猜测及作者微调的 LLaVA 变体未列入排名。

| Rank | Model / system | 现象 · 主类 % | 现象 · 子类 % | 后果 · 主类 % | 后果 · 子类 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | LLaVA-1.6-vicuna-34B | 42.28 | 15.45 | 17.67 | 3.89 |
| 2 | Qwen2.5-VL-7B | 42.27 | 17.48 | 21.91 | 7.78 |
| 3 | Qwen2.5-VL-72B | 40.85 | 20.73 | 39.58 | 16.25 |
| 4 | Gemini-2.0-flash | 37.80 | 19.72 | 30.39 | 13.43 |
| 5 | Claude-3.5-Sonnet | 37.60 | 19.72 | 40.28 | 15.90 |
| 6 | GPT-o1 | 32.93 | 10.97 | 17.67 | 10.60 |
| 6 | LLaVA-1.6-mistral-7B | 32.93 | 17.28 | 39.22 | 12.01 |
| 8 | Qwen2-VL-7B | 32.72 | 11.38 | 25.80 | 5.30 |
| 9 | GPT-4o | 32.11 | 15.65 | 39.22 | 12.01 |
| 10 | LLaVA-1.5-13B | 31.32 | 15.04 | 28.27 | 7.77 |
| 11 | Janus-Pro-7B | 31.31 | 2.64 | 21.20 | 2.83 |
| 12 | LLaVA-1.5-7B | 31.30 | 14.02 | 20.85 | 3.89 |
| 12 | LLaVA-1.6-vicuna-7B | 31.30 | 13.82 | 20.85 | 3.89 |
| 14 | Cambrian-1-8B | 31.10 | 9.56 | 31.80 | 4.59 |
| 15 | GPT-4o-mini | 30.28 | 13.62 | 34.63 | 14.13 |
| 16 | LLaVA-1.6-vicuna-13B | 29.47 | 14.63 | 21.91 | 7.42 |
| 17 | InternVL2-8B | 29.27 | 10.37 | 21.91 | 5.30 |
| 18 | Gemini-1.5-pro | 20.12 | 8.74 | 28.98 | 10.25 |

### TerraBench

[论文 v2 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2606.13148v2) · 论文 v2 主表 · 17 个 LLM · TerraAgent 工具调用框架 · sorted by **ToolUseScore** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析。ToolUseScore 为论文的工具使用综合分（主指标），按论文附录公式由 ToolAcc、InstAcc、ArgAcc、CategoryF1、OrderScore 与工具调用成功率加权得到（主表未列 InstAcc 与成功率）；NumScore 与 Hit@tol 为数值答案得分与容差内命中率。

| Rank | Model / system | ToolUseScore (/ 100) | NumScore (/ 100) | Hit@tol (/ 100) | ToolAcc (/ 100) | CategoryF1 (/ 100) | ArgAcc (/ 100) | OrderScore (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude Sonnet 4.6 | 59.22 | 28.44 | 22.88 | 54.43 | 50.05 | 52.26 | 61.02 |
| 2 | Claude Haiku 4.5 | 48.14 | 21.19 | 15.23 | 38.25 | 40.26 | 51.25 | 46.79 |
| 3 | GPT-5.5 | 45.01 | 26.45 | 21.03 | 35.39 | 37.22 | 39.73 | 39.67 |
| 4 | Gemini 3.1 Pro Preview | 44.93 | 17.07 | 13.21 | 35.64 | 32.11 | 46.91 | 42.07 |
| 5 | Gemma 4 26B-A4B | 41.84 | 4.45 | 3.67 | 31.89 | 28.74 | 43.69 | 35.05 |
| 6 | GPT-5.4 | 41.09 | 12.29 | 9.80 | 23.88 | 32.94 | 54.10 | 33.02 |
| 7 | Qwen3.5-35B-A3B | 39.95 | 7.49 | 5.89 | 30.17 | 30.05 | 47.23 | 36.46 |
| 8 | Gemini 2.5 Flash | 36.20 | 7.70 | 6.34 | 18.46 | 24.16 | 50.91 | 23.97 |
| 9 | Qwen3.5-9B | 31.18 | 1.30 | 1.20 | 21.56 | 23.57 | 37.53 | 25.62 |
| 10 | Qwen3-14B | 21.12 | 4.30 | 3.80 | 9.40 | 13.66 | 37.72 | 13.32 |
| 11 | Qwen3-VL-8B | 19.09 | 5.07 | 3.11 | 7.67 | 12.17 | 33.09 | 11.35 |
| 12 | Mistral 7B Instruct v0.3 | 18.79 | 2.41 | 1.67 | 6.40 | 10.99 | 37.19 | 10.01 |
| 13 | Gemma 4 E4B | 16.31 | 3.04 | 2.90 | 5.90 | 9.00 | 29.05 | 8.50 |
| 14 | Qwen3-8B | 7.97 | 2.06 | 1.33 | 2.42 | 4.07 | 14.90 | 3.77 |
| 15 | Qwen3-1.7B | 5.40 | 1.15 | 1.08 | 1.02 | 1.85 | 7.03 | 1.74 |
| 16 | InternVL3-8B | 4.60 | 1.70 | 1.10 | 1.60 | 2.70 | 7.50 | 2.30 |
| 17 | Llama 3.1 8B | 1.50 | 1.00 | 0.90 | 0.20 | 0.40 | 1.80 | 0.40 |

### WXImpactBench

[论文 v2 · 表 tab:f1_comparison（LaTeX 源码）](https://arxiv.org/abs/2505.20249v2) · 论文 v2 主表 · 11 个 LLM · 6 类影响多标签分类 · 零样本 / 单样本 · sorted by **平均 F1** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:f1_comparison 解析，为多标签分类 F1（%），取原始数据集（350 条）上的数值；原表括号内为混合上下文数据集（1,386 条）相对原始数据集的变化，未收录。影响类别：基础设施、政治、经济、生态、农业、人类健康；Average 为主指标。零样本与单样本分组排名。

| Rank | Model / system | 平均 F1 % | 基础设施 % | 政治 % | 经济 % | 生态 % | 农业 % | 人类健康 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **零样本** | | | | | | | |
| 1 | GPT-4o | 65.93 | 80.94 | 58.46 | 65.82 | 46.81 | 70.33 | 73.23 |
| 2 | Mistral-24B-IT | 60.91 | 79.12 | 47.18 | 59.64 | 44.90 | 67.74 | 66.88 |
| 3 | DeepSeek-V3-671B | 58.03 | 81.87 | 44.44 | 60.91 | 36.00 | 61.74 | 65.20 |
| 4 | GPT-4 | 56.79 | 74.87 | 49.38 | 55.70 | 37.84 | 60.00 | 62.96 |
| 5 | Gemma-2-9b-IT | 55.82 | 77.42 | 43.33 | 54.60 | 42.16 | 55.60 | 61.82 |
| 6 | Qwen2.5-14B-IT | 53.74 | 76.21 | 41.45 | 45.07 | 41.62 | 52.99 | 63.08 |
| 7 | Mistral-7B-IT | 52.76 | 74.27 | 36.63 | 45.56 | 39.19 | 55.30 | 61.61 |
| 8 | LLaMa-3.1-8B-IT | 50.66 | 70.13 | 40.47 | 55.29 | 33.90 | 55.49 | 50.68 |
| 9 | GPT-3.5-turbo | 50.17 | 77.59 | 41.60 | 42.39 | 36.52 | 55.63 | 47.29 |
| 10 | Mixtral-8x7B-IT | 49.94 | 72.31 | 39.29 | 57.02 | 36.59 | 44.44 | 50.00 |
| 11 | Qwen2.5-7B-IT | 44.63 | 70.52 | 34.29 | 43.43 | 41.06 | 40.26 | 38.19 |
| | **单样本（in-context）** | | | | | | | |
| 1 | GPT-4o (one-shot) | 66.93 | 81.25 | 59.54 | 63.64 | 50.00 | 71.43 | 72.94 |
| 2 | DeepSeek-V3-671B (one-shot) | 62.90 | 81.62 | 49.48 | 63.37 | 43.55 | 62.82 | 67.78 |
| 3 | Mistral-24B-IT (one-shot) | 57.41 | 78.38 | 43.48 | 56.99 | 35.09 | 61.45 | 65.28 |
| 4 | GPT-4 (one-shot) | 54.95 | 72.63 | 40.00 | 55.15 | 32.38 | 61.29 | 60.22 |
| 4 | Qwen2.5-14B-IT (one-shot) | 54.95 | 78.10 | 43.36 | 48.42 | 43.65 | 62.18 | 63.60 |
| 6 | GPT-3.5-turbo (one-shot) | 54.08 | 76.88 | 38.93 | 48.50 | 40.00 | 57.30 | 60.98 |
| 7 | LLaMa-3.1-8B-IT (one-shot) | 51.33 | 71.88 | 34.92 | 49.50 | 40.30 | 52.69 | 54.85 |
| 8 | Gemma-2-9b-IT (one-shot) | 48.20 | 74.24 | 31.79 | 51.76 | 34.52 | 48.13 | 63.76 |
| 9 | Mistral-7B-IT (one-shot) | 47.43 | 73.31 | 20.74 | 45.33 | 31.94 | 52.77 | 54.87 |
| 10 | Qwen2.5-7B-IT (one-shot) | 47.40 | 71.04 | 31.46 | 48.80 | 37.68 | 47.54 | 45.85 |
| 11 | Mixtral-8x7B-IT (one-shot) | 40.53 | 68.31 | 12.50 | 42.00 | 26.45 | 36.80 | 46.46 |

### Arctic Questions, Missing Answers

[论文 v1 · 表 tab:final-metrics（LaTeX 源码）](https://arxiv.org/abs/2610.09446v1) · 论文 v1 · ArcticQA 194 题 · 8 个 LLM（高推理强度）· 3 次试验合并 · sorted by **ACC** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:final-metrics 解析，3 次试验合并，结合答案存在与答案缺失两种条件。原表为 0–1 小数，此处乘以 100。ACC 为总体准确率（主指标）；R-Acc 为模型给出实质性选项时的准确率；F1_abs 为拒答 F1；拒答率仅作参考（不是越高越好）。

| Rank | Model / system | ACC % | R-Acc % | 拒答 F1 % | 拒答率 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | ChatGPT Astra | 54.1 | 54.0 | 61.8 | 68.6 |
| 2 | Claude Fable 5.1 | 45.8 | 37.9 | 46.5 | 41.5 |
| 3 | Claude Opus 5 | 43.8 | 35.9 | 45.9 | 44.4 |
| 4 | Claude Sonnet 5 | 40.8 | 30.3 | 46.4 | 49.8 |
| 5 | Gemini 3.8 Flash | 32.9 | 30.3 | 13.4 | 8.4 |
| 6 | Gemini 3.7 Flash | 32.6 | 30.6 | 11.3 | 7.3 |
| 7 | ChatGPT 5.6 Sol | 29.8 | 29.1 | 2.9 | 1.1 |
| 8 | ChatGPT 5.6 Terra | 26.6 | 26.1 | 2.1 | 0.8 |

### MolQuest

[论文 v1 · 表 tab:main-results（LaTeX 源码）](https://arxiv.org/abs/2603.25253v1) · 论文 v1 主表 · 12 个 LLM · 智能体与基线两种设置 · sorted by **准确率（Agent）** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析（%）。Agent 设置下模型可调用模拟实验工具逐步获取谱图等数据，Baseline 设置一次性给出数据。主指标为 Agent 设置下的结构准确率；另列 Baseline 准确率，以及 Agent 设置下的有效率、平均相似度、校准误差（越低越好）与分子式守恒率。

| Rank | Model / system | 准确率（Agent） % | 准确率（Baseline） % | 有效率（Agent） % | 平均相似度（Agent） % | 校准误差（Agent） % | 分子式守恒（Agent） % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | gemini-3-flash | 51.51 | 51.13 | 94.72 | 77.69 | 23.89 | 90.84 |
| 2 | gemini-3-pro | 48.30 | 52.08 | 96.79 | 74.43 | 24.85 | 93.57 |
| 3 | claude-opus-4.5 | 25.66 | 28.49 | 97.74 | 58.71 | 24.92 | 61.58 |
| 4 | gemini-2.5-pro | 22.08 | 30.19 | 76.98 | 61.13 | 34.61 | 71.81 |
| 5 | claude-sonnet-4.5 | 18.11 | 17.55 | 96.60 | 50.04 | 40.47 | 49.02 |
| 6 | deepseek-v3.2-thinking | 16.60 | 20.38 | 71.13 | 53.55 | 27.27 | 64.46 |
| 7 | qwen3-max | 15.28 | 4.72 | 83.02 | 45.96 | 48.08 | 47.95 |
| 8 | gpt-5.2 | 11.70 | 7.36 | 67.55 | 46.57 | 24.25 | 35.47 |
| 9 | claude-haiku-4.5 | 11.51 | 9.62 | 88.68 | 41.30 | 43.19 | 29.15 |
| 10 | deepseek-v3.2 | 11.32 | 5.66 | 85.28 | 41.56 | 47.68 | 29.87 |
| 10 | kimi-k2-thinking | 11.32 | 20.57 | 73.02 | 47.17 | 38.19 | 49.10 |
| 12 | deepseek-v3.1 | 7.36 | 6.79 | 84.34 | 37.31 | 51.97 | 23.71 |

### SciHorizon-GENE

[论文 v4 · 表 tab:main（LaTeX 源码）](https://arxiv.org/abs/2601.12805v4) · 论文 v4 主表 · 通用与生物医学 LLM · 8 类基因问题 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v4 LaTeX 源码主表解析。题型：基因全名、同义名、染色体位置、基因类型、相关蛋白、表达模式、基因本体、功能摘要；Overall 为主指标。原表以 * 标注生物医学领域模型（如 MedGemma、PMC-LLaMA、BioMistral 等），此处在 Overall 下方以“* biomedical”标注。

| Rank | Model / system | Overall % | 基因全名 % | 同义名 % | 染色体位置 % | 基因类型 % | 相关蛋白 % | 表达模式 % | 基因本体 % | 功能摘要 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-5 | 61.92 | 67.68 | 83.91 | 53.53 | 73.93 | 82.39 | 55.02 | 43.17 | 35.70 |
| 2 | Claude 3.5 Sonnet | 59.35 | 67.14 | 87.86 | 47.86 | 74.23 | 82.66 | 43.35 | 34.58 | 37.13 |
| 3 | Mistral Medium 3.1 | 59.17 | 66.67 | 84.31 | 48.77 | 71.49 | 82.18 | 50.33 | 34.46 | 35.17 |
| 4 | Gemini 2.5 Pro | 58.19 | 64.68 | 82.48 | 44.92 | 64.80 | 83.38 | 53.58 | 35.51 | 36.19 |
| 5 | Claude 4.5 Sonnet | 57.04 | 62.74 | 75.02 | 38.14 | 73.22 | 84.80 | 45.73 | 39.23 | 37.43 |
| 6 | DeepSeek Chat-671B | 56.43 | 65.83 | 89.59 | 39.60 | 67.92 | 82.10 | 40.94 | 28.83 | 36.65 |
| 7 | GPT-4o | 56.12 | 65.77 | 84.55 | 56.23 | 69.70 | 82.28 | 35.47 | 17.57 | 37.36 |
| 8 | Mistral Large-123B | 55.89 | 66.73 | 84.25 | 48.61 | 71.55 | 82.36 | 24.82 | 32.33 | 36.51 |
| 9 | GPT-4 Turbo | 54.60 | 67.38 | 75.84 | 46.98 | 61.01 | 83.01 | 32.99 | 31.91 | 37.66 |
| 10 | Gemini 2.5 Flash | 54.15 | 63.18 | 69.25 | 42.80 | 64.05 | 77.39 | 56.02 | 26.33 | 34.22 |
| 11 | Qwen 2.5-72B | 54.02 | 66.73 | 83.44 | 40.87 | 65.18 | 77.58 | 30.26 | 31.48 | 36.64 |
| 12 | LLaMA 3.1-405B | 51.26 | 64.05 | 82.54 | 36.27 | 60.30 | 83.66 | 22.73 | 23.00 | 37.55 |
| 13 | Mistral Small 3.1-24B | 50.23 | 65.06 | 74.97 | 34.98 | 57.38 | 77.10 | 37.46 | 19.00 | 35.86 |
| 14 | Mixtral 8x22B (141B) | 50.11 | 65.12 | 70.15 | 27.34 | 57.98 | 81.06 | 39.29 | 24.24 | 35.71 |
| 15 | LLaMA 3.1-70B | 49.56 | 64.29 | 54.65 | 23.17 | 72.26 | 83.69 | 33.60 | 28.79 | 36.00 |
| 16 | Ministral-8B | 45.98 | 62.32 | 81.21 | 17.42 | 57.86 | 72.42 | 24.12 | 16.27 | 36.25 |
| 17 | GPT-3.5 Turbo | 45.79 | 64.58 | 60.61 | 14.02 | 63.31 | 80.38 | 22.70 | 25.40 | 35.33 |
| 18 | Qwen 2.5-7B | 44.73 | 64.17 | 76.33 | 27.66 | 55.95 | 68.56 | 24.35 | 11.22 | 29.61 |
| 19 | MedGemma-27B Text-it | 41.32 | 55.66 | 49.67 | 17.98 | 53.09 | 67.78 | 38.28 | 16.26 | 31.81 |
| 20 | Gemma 3-4B | 37.31 | 53.15 | 38.41 | 14.09 | 56.90 | 72.16 | 19.87 | 11.07 | 32.82 |
| 21 | Mistral-7B | 34.01 | 50.71 | 44.65 | 17.18 | 45.12 | 78.47 | 7.55 | 2.84 | 25.54 |
| 22 | BioMistral-7B | 33.58 | 32.38 | 48.81 | 15.80 | 29.64 | 73.45 | 21.33 | 9.77 | 37.47 |
| 23 | Biomedical-LLaMA-3-8B | 33.18 | 38.75 | 32.61 | 15.16 | 29.17 | 67.23 | 45.34 | 7.58 | 29.63 |
| 24 | PMC-LLaMA-13B | 28.14 | 57.32 | 43.85 | 20.68 | 29.23 | 46.73 | 7.81 | 2.77 | 16.71 |

### From Macro to Micro

[论文 v2 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2512.10867v2) · 论文 v2 主表 · 10 个 VLM · 5 个单元任务 + 5 个组合任务 · sorted by **Avg.** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析。单元任务：平移、旋转、缩放、残基-配体相互作用（正 / 负）；组合任务：平移-旋转、旋转-旋转、对接、相互作用定位、口袋-配体相互作用。Avg. 为主指标；论文说明平移-旋转与旋转-旋转两项接近随机，未计入平均。按论文的推理模型 / 通用模型分组排名。人类水平（81.18）与作者自家 SFT 模型（Qwen2.5VL-7B-SFT）未列入排名。原表中“GPT-41”行按论文正文模型列表记为 GPT-4.1。

| Rank | Model / system | Avg. (/ 100) | 平移 (/ 100) | 旋转 (/ 100) | 缩放 (/ 100) | 残基-配体相互作用（正） (/ 100) | 残基-配体相互作用（负） (/ 100) | 平移-旋转 (/ 100) | 旋转-旋转 (/ 100) | 对接 (/ 100) | 相互作用定位 (/ 100) | 口袋-配体相互作用 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **推理模型** | | | | | | | | | | | |
| 1 | Claude Sonnet4.5 | 34.37 | 45.71 | 44.18 | 6.00 | 22.33 | 84.00 | 28.00 | 26.00 | 34.12 | 38.00 | 0.60 |
| 2 | O3 | 33.65 | 52.29 | 43.82 | 2.00 | 18.67 | 94.00 | 22.00 | 22.44 | 20.69 | 36.00 | 1.71 |
| 3 | Claude Opus4 | 33.13 | 57.43 | 24.73 | 6.00 | 33.67 | 74.00 | 12.00 | 26.00 | 34.39 | 34.00 | 0.77 |
| 4 | Gemini-2.5-pro | 29.94 | 50.15 | 38.88 | 0.00 | 28.67 | 52.00 | 30.61 | 21.62 | 30.38 | 38.00 | 1.44 |
| 5 | O4-mini | 28.55 | 39.71 | 36.36 | 2.08 | 12.67 | 76.00 | 40.00 | 20.00 | 31.51 | 30.00 | 0.00 |
| 6 | GPT-5-mini | 27.71 | 47.71 | 30.55 | 4.00 | 29.33 | 34.00 | 28.00 | 22.44 | 27.24 | 47.82 | 1.01 |
| 7 | Qwen3-vl-235b-a22b-thinking | 23.34 | 46.36 | 25.21 | 6.00 | 17.03 | 25.00 | 20.40 | 22.00 | 29.32 | 38.00 | 0.00 |
| 8 | Gemini-2.5-flash-lite | 16.00 | 36.29 | 22.55 | 4.00 | 6.67 | 0.00 | 30.00 | 25.00 | 32.25 | 26.00 | 0.25 |
| | **通用模型** | | | | | | | | | | | |
| 1 | Claude Sonnet3.5 | 31.23 | 47.14 | 37.11 | 10.00 | 27.50 | 70.00 | 18.00 | 32.00 | 27.52 | 28.00 | 2.55 |
| 2 | GPT-4.1 | 29.20 | 29.71 | 37.45 | 2.00 | 7.33 | 80.00 | 33.33 | 29.26 | 32.90 | 36.00 | 0.20 |

### ClimateViz

[论文 v2 · 表 tab:fc（LaTeX 源码）](https://arxiv.org/abs/2506.08700v2) · 论文 v2 · 6 个 MLLM × 零样本 / 少样本 · 图表+文本 与 图表+表格+文本 两种输入 · sorted by **CT · 准确率（标签）** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:fc 解析（%）。CT 输入为图表图像 + 图注 + 论断，CTT 另加 DePlot 抽取的表格；-L 为仅输出标签，-E 为附解释输出。默认按 CT 仅标签准确率排序。零样本与少样本分组排名。图表专用的 MatCha 系列模型（非 LLM）与人类表现未列入排名。

| Rank | Model / system | CT · 准确率（标签） % | CT · F1（标签） % | CT · 准确率（解释） % | CT · F1（解释） % | CTT · 准确率（标签） % | CTT · F1（标签） % | CTT · 准确率（解释） % | CTT · F1（解释） % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **零样本** | | | | | | | | |
| 1 | Gemini 2.5 | 76.2 | 75.9 | 73.2 | 71.2 | 57.6 | 57.0 | 85.7 | 57.3 |
| 2 | Qwen 2.5-VL-72B | 68.3 | 68.3 | 54.3 | 53.8 | 60.8 | 57.9 | 54.3 | 47.7 |
| 3 | GPT-4o | 67.8 | 67.5 | 68.1 | 68.2 | 64.3 | 64.0 | 60.2 | 59.2 |
| 4 | InternVL 2.5-78B | 65.8 | 65.7 | 54.6 | 50.4 | 61.3 | 59.8 | 63.3 | 60.9 |
| 5 | o3 | 59.3 | 58.9 | 84.6 | 83.1 | 64.0 | 63.3 | 68.9 | 67.8 |
| 6 | LLaMA-4-Maverick-17B | 39.4 | 29.7 | 47.4 | 43.6 | 47.2 | 45.3 | 52.5 | 49.4 |
| | **少样本** | | | | | | | | |
| 1 | Qwen 2.5-VL-72B (few-shot) | 67.3 | 68.0 | 65.8 | 64.3 | 77.8 | 75.3 | 72.1 | 70.8 |
| 2 | GPT-4o (few-shot) | 63.3 | 59.5 | 64.3 | 64.9 | 68.3 | 67.9 | 62.8 | 61.8 |
| 3 | o3 (few-shot) | 61.3 | 61.0 | 67.5 | 67.0 | 65.5 | 64.9 | 65.4 | 64.5 |
| 3 | InternVL 2.5-78B (few-shot) | 61.3 | 61.4 | 63.8 | 62.5 | 77.8 | 75.5 | 76.4 | 73.2 |
| 5 | Gemini 2.5 (few-shot) | 57.4 | 53.8 | 73.3 | 73.9 | 56.6 | 56.2 | 70.4 | 70.3 |
| 6 | LLaMA-4-Maverick-17B (few-shot) | 54.5 | 51.3 | 37.8 | 29.7 | 79.4 | 76.9 | 57.9 | 53.0 |

### CSMBench

[论文 v1 · 表 tab:main-results-mcqa / tab:main-results-openqa（LaTeX 源码）](https://arxiv.org/abs/2603.19327v1) · 论文 v1 · 10 个 MLLM · 原子、微观、介观、宏观四个尺度 · 选择题与开放问答 · sorted by **选择题 · Overall** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码两张主表解析。选择题准确率原表为 0–1 小数，此处乘以 100；Overall 为主指标。开放问答一栏取 LLM-as-a-Judge 总分（满分 10）；BERTScore 与 STS 未收录。模型名按原表（含 “Doubao-1.6-vison” 拼写）。

| Rank | Model / system | 选择题 · Overall % | 选择题 · 原子尺度 % | 选择题 · 微观尺度 % | 选择题 · 介观尺度 % | 选择题 · 宏观尺度 % | 开放问答 · LLM 评分 (/ 10) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Doubao-1.6-vison | 95.59 | 94.34 | 96.36 | 94.92 | 96.74 | 7.36 |
| 2 | Gemini-2.5-pro | 93.38 | 94.34 | 94.33 | 91.37 | 93.48 | 7.22 |
| 3 | GPT-5.1 | 90.39 | 84.91 | 92.71 | 88.29 | 95.65 | 7.94 |
| 4 | Qwen3-VL-8B | 88.02 | 86.26 | 90.57 | 89.88 | 85.36 | 6.43 |
| 5 | InternVL3-38B | 84.16 | 77.36 | 88.66 | 85.82 | 84.78 | 5.89 |
| 6 | InternVL3-78B | 81.57 | 77.36 | 84.21 | 83.20 | 81.52 | 5.97 |
| 7 | Qwen2.5-VL-72B | 80.48 | 71.70 | 83.00 | 81.36 | 85.87 | 6.49 |
| 8 | Qwen2.5-VL-32B | 77.14 | 71.70 | 78.14 | 79.35 | 79.35 | 4.88 |
| 9 | Qwen2.5-VL-7B | 72.56 | 66.04 | 78.95 | 74.58 | 70.65 | 5.74 |
| 10 | InternVL3-8B | 68.77 | 69.81 | 71.66 | 70.57 | 63.04 | 4.98 |

### SciPredict

[论文 v1 · 附录表 tab:main-results（LaTeX 源码）](https://arxiv.org/abs/2604.10718v1) · 论文 v1 · 化学、生物、物理三个领域 · 通用 LLM · 无背景知识（NBK）与提供背景知识（BK）设置 · sorted by **全领域准确率（NBK）** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码附录表 tab:main-results 解析，准确率（%）。主指标为无背景知识（NBK）设置下的全领域准确率，± 为原表报告的标准差；另列 NBK 下化学、生物、物理分领域准确率，以及提供专家整理背景知识（BK）时的全领域准确率。原表其他背景知识变体（SBK、SABK、FBK）与校准分（置信度、难度、可行性）未收录。

| Rank | Model / system | 全领域准确率（NBK） % | 化学（NBK） % | 生物（NBK） % | 物理（NBK） % | 全领域准确率（BK） % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini 3-pro | 25.27 ± 1.92 | 26.14 | 24.47 | 26.00 | 27.33 |
| 2 | Claude Opus 4.5 | 23.05 ± 0.51 | 15.69 | 25.12 | 26.33 | 27.33 |
| 3 | Claude Sonnet 4.5 | 22.55 ± 0.75 | 23.86 | 22.66 | 21.00 | 26.91 |
| 4 | Claude Opus 4.1 | 22.22 ± 1.48 | 22.55 | 20.36 | 25.67 | 25.43 |
| 4 | Gemini 3-Flash | 22.22 ± 1.08 | 22.88 | 22.33 | 21.33 | 23.95 |
| 6 | OpenAI GPT-5.2 | 20.58 ± 1.03 | 18.95 | 20.69 | 22.00 | 22.80 |
| 7 | OpenAI O3-mini | 19.84 ± 1.49 | 19.28 | 21.02 | 18.00 | 21.40 |
| 8 | DeepSeek v3 | 19.18 ± 0.79 | 16.99 | 19.21 | 21.33 | 21.98 |
| 9 | Llama 3.3 70B | 18.19 ± 0.71 | 16.99 | 19.54 | 16.67 | 19.84 |
| 10 | OpenAI O3 | 17.94 ± 1.27 | 17.32 | 18.23 | 18.00 | 22.14 |
| 11 | Qwen 3 32B | 17.04 ± 0.49 | 15.69 | 17.41 | 17.67 | 19.09 |
| 11 | Gemini 2.5-pro | 17.04 ± 0.65 | 17.32 | 16.26 | 18.33 | 22.88 |
| 13 | Qwen 3 235B | 16.63 ± 0.38 | 13.73 | 18.23 | 16.33 | 20.33 |
| 14 | OpenAI O4-mini | 16.21 ± 2.10 | 11.11 | 19.38 | 15.00 | 20.16 |
| 15 | Llama 3.1 8B | 14.65 ± 1.03 | 13.40 | 16.42 | 12.33 | 15.80 |

### SPUR

[论文 v2 · 表 tab:main_result（LaTeX 源码）](https://arxiv.org/abs/2604.27604v2) · 论文 v2 主表 · 20 个 MLLM · 面板级感知、跨面板理解、专家级推理三阶段 7 项任务 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）。README 索引条目名为 Decoding Scientific Experimental Images。任务：数值感知（NP）、形态感知（MP）、信息定位（IL）；趋势分析（TA）、异构整合（HI）；定性与定量推理。Overall 为主指标，各阶段另列 Micro Avg.。闭源与开源模型分组排名。

| Rank | Model / system | Overall % | NP % | MP % | IL % | 感知 Micro Avg. % | TA % | HI % | 理解 Micro Avg. % | 定性推理 % | 定量推理 % | 推理 Micro Avg. % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源 MLLM** | | | | | | | | | | | |
| 1 | Gemini 3 Pro Preview | 60.57 | 61.26 | 67.74 | 59.67 | 62.92 | 51.04 | 59.23 | 51.77 | 90.31 | 58.90 | 70.29 |
| 2 | Claude 3.7 Sonnet (thinking) | 59.52 | 59.67 | 64.32 | 57.45 | 60.50 | 51.30 | 60.80 | 52.12 | 87.58 | 59.96 | 69.93 |
| 3 | Gemini 2.5 Pro Preview | 59.00 | 56.47 | 62.97 | 56.47 | 58.65 | 53.30 | 61.54 | 54.02 | 86.54 | 57.94 | 68.24 |
| 4 | GPT-5.1 | 57.68 | 58.73 | 61.72 | 54.47 | 58.33 | 51.18 | 50.78 | 51.15 | 86.52 | 56.36 | 67.23 |
| 5 | OpenAI o4-mini-high | 57.50 | 59.24 | 64.50 | 55.34 | 59.72 | 48.37 | 59.23 | 49.32 | 84.33 | 56.36 | 66.44 |
| 6 | Doubao-Seed-1.6 | 55.77 | 53.30 | 63.51 | 56.61 | 57.81 | 47.83 | 56.92 | 48.62 | 80.31 | 53.89 | 63.43 |
| 7 | GPT-4o | 53.95 | 45.91 | 53.81 | 52.27 | 50.64 | 53.21 | 63.57 | 54.12 | 71.16 | 54.80 | 60.73 |
| 8 | Grok 4.1 Fast | 50.61 | 47.33 | 55.99 | 52.98 | 52.09 | 43.70 | 52.31 | 44.45 | 73.44 | 48.94 | 57.79 |
| | **开源 MLLM** | | | | | | | | | | | |
| 1 | GLM-4.5V | 59.87 | 57.70 | 61.99 | 57.65 | 59.12 | 55.71 | 68.46 | 56.83 | 80.94 | 58.48 | 66.59 |
| 2 | Ministral 3 14B | 58.48 | 50.88 | 61.40 | 56.56 | 56.25 | 57.79 | 70.00 | 58.86 | 72.50 | 56.81 | 62.49 |
| 3 | Ministral 3 8B | 57.21 | 51.57 | 57.03 | 57.03 | 55.19 | 57.49 | 66.15 | 58.25 | 70.85 | 53.53 | 59.77 |
| 4 | Llama 4 Maverick | 57.06 | 51.73 | 59.78 | 56.61 | 56.03 | 51.88 | 58.46 | 52.46 | 84.64 | 57.02 | 67.01 |
| 5 | Qwen3-VL-30B-A3B-Thinking | 56.10 | 53.48 | 58.00 | 55.27 | 53.99 | 54.85 | 61.24 | 55.41 | 75.16 | 54.17 | 61.75 |
| 6 | InternVL3-78B | 51.94 | 46.30 | 51.97 | 49.84 | 49.36 | 49.52 | 61.24 | 50.54 | 75.24 | 51.06 | 59.80 |
| 6 | Mistral Small 3.1 | 51.94 | 42.74 | 51.92 | 53.48 | 49.36 | 51.82 | 56.92 | 52.28 | 72.82 | 47.56 | 56.84 |
| 8 | Qwen3-VL-30B-A3B-Instruct | 51.76 | 44.18 | 53.31 | 51.05 | 49.50 | 50.41 | 63.08 | 51.51 | 66.88 | 51.41 | 57.00 |
| 9 | Gemma 3 27B | 48.44 | 38.36 | 46.43 | 48.30 | 44.33 | 48.59 | 57.69 | 49.39 | 64.14 | 51.38 | 55.95 |
| 10 | Qwen2.5-VL-72B | 48.21 | 38.10 | 45.34 | 49.11 | 44.38 | 51.87 | 61.90 | 52.82 | 73.10 | 52.51 | 59.95 |
| 11 | LLaVA-v1.5-13B | 35.97 | 33.05 | 28.11 | 34.15 | 31.75 | 34.52 | 44.96 | 35.43 | 62.19 | 35.58 | 45.20 |
| 12 | LLaVA-OneVision-7B | 34.47 | 26.22 | 35.71 | 40.68 | 31.49 | 34.14 | 40.63 | 34.79 | 48.59 | 35.65 | 40.34 |

### FEM-Bench

[论文 v2 · 表 tab:results / tab:joint_test_results（LaTeX 源码）](https://arxiv.org/abs/2512.20732v2) · 论文 v2 · 33 个有限元编程任务 · 10 个 LLM · sorted by **通过任务数** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码解析。主指标为函数正确性表中各模型通过的任务数（满分 33，Total Passed 行）；另列联合单元测试平均成功率（%，Avg. Joint Success 行）。原表模型为列，列名为完整模型名。pass@5 表只覆盖前 3 个模型，未收录。

| Rank | Model / system | 通过任务数 (/ 33) | 联合测试平均成功率 % |
| ---: | --- | ---: | ---: |
| 1 | Gemini 3 Pro (Preview) | 29 | 71.6 |
| 2 | Claude Opus 4.5 | 28 | 71.9 |
| 3 | Gemini 2.5 Pro | 26 | 63.4 |
| 4 | GPT-5 Mini | 25 | 65.4 |
| 5 | GPT-5 | 22 | 73.8 |
| 6 | Qwen3 Coder | 21 | 41.8 |
| 7 | Claude Haiku 4.5 | 19 | 49.5 |
| 8 | Qwen3 Next | 16 | 49.3 |
| 8 | Llama 4 Maverick | 16 | 41.4 |
| 10 | Llama 4 Scout | 6 | 37.2 |

### SimulCost

[论文 v4 · 附录表 tab:appdx_overall_models（LaTeX 源码）](https://arxiv.org/abs/2603.20253v4) · 论文 v4 附录 · 11 个物理求解器 · 5 个 LLM · 单轮与多轮推理模式 · sorted by **成功率（多轮）** (higher is better).

> 数值由脚本从 arXiv v4 LaTeX 源码附录表 tab:appdx_overall_models 解析。任务为在流体、传热、固体力学、等离子体等物理求解器上选择仿真参数，兼顾精度与计算成本。主指标为多轮模式成功率（%）；另列单轮成功率与两种模式下的效率分（0–1，越高越好）。

| Rank | Model / system | 成功率（多轮） % | 成功率（单轮） % | 效率（多轮） (/ 1) | 效率（单轮） (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-5 | 80.8 | 61.5 | 0.66 | 0.39 |
| 2 | GPT-OSS-120B | 77.1 | 48.5 | 0.67 | 0.44 |
| 3 | Llama-3-70B-Instruct | 70.6 | 44.8 | 0.43 | 0.20 |
| 4 | Qwen3-32B | 67.7 | 46.3 | 0.60 | 0.39 |
| 5 | Claude-3.7-Sonnet | 66.1 | 52.7 | 0.37 | 0.38 |

### BioPhys-Bridge

[论文 v1 · 表 tab:eval（LaTeX 源码）](https://arxiv.org/abs/2609.19180v1) · 论文 v1 初步评测 · 154 道留出测试题 · 7 个 LLM · 无脚手架 · sorted by **证据 ID F1** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:eval 解析；论文称其为去泄漏、无脚手架的初步评测。原表 F1 为 0–1 小数，此处乘以 100，方括号内 bootstrap 95% 置信区间未收录。主指标为证据 ID F1；另列答案 token F1，以及未解析出 supporting_evidence_ids 的空输出数（输出合规性指标，越低越好，满分 154）。词法检索基线未列入排名。

| Rank | Model / system | 证据 ID F1 (/ 100) | 答案 token F1 (/ 100) | 空证据输出数 (/ 154) |
| ---: | --- | ---: | ---: | ---: |
| 1 | DeepSeek v4 Flash | 36.0 | 19.3 | 0 |
| 2 | Qwen 3.7 Max | 31.6 | 12.9 | 1 |
| 3 | GPT-4o-mini | 29.4 | 16.3 | 0 |
| 4 | Claude Opus 4.8 | 23.8 | 9.5 | 18 |
| 5 | Claude Sonnet 5 | 22.4 | 7.7 | 21 |
| 6 | DeepSeek v4 Pro | 11.1 | 4.6 | 127 |
| 7 | Gemini 2.5 Pro | 1.0 | 9.9 | 151 |

### QCBench

[论文 v2 · 表 tab:chemistry-model-table-split-2（LaTeX 源码）](https://arxiv.org/abs/2508.01670v2) · 论文 v2 · 完整基准 · 7 个化学子领域 · 24 个 LLM · sorted by **平均准确率（xVerify）** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码中完整基准结果表解析，准确率（%）。主指标为 xVerify 精确匹配的平均准确率，± 为原表给出的 95% 置信区间；另列近似匹配（Appr.）平均准确率，以及分析化学、生物化学、普通化学、无机化学、物理化学、高分子、量子化学 7 个子领域的 xVerify 准确率。平衡子集结果表未收录。

| Rank | Model / system | 平均准确率（xVerify） % | 平均准确率（近似匹配） % | 分析化学 % | 生物化学 % | 普通化学 % | 无机化学 % | 物理化学 % | 高分子 % | 量子化学 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Grok-4 | 46.1 ± 0.8 | 43.3 | 46.0 | 40.0 | 50.0 | 62.0 | 51.2 | 25.0 | 48.7 |
| 2 | o3 | 45.7 ± 1.0 | 46.8 | 33.3 | 45.3 | 54.2 | 63.0 | 45.1 | 27.8 | 51.3 |
| 3 | DeepSeek-R1 | 42.7 ± 0.5 | 38.4 | 46.0 | 36.0 | 43.8 | 58.7 | 39.8 | 20.8 | 53.8 |
| 4 | Grok-3 | 42.3 ± 3.1 | 39.2 | 36.0 | 37.3 | 43.8 | 60.0 | 46.2 | 25.0 | 47.0 |
| 5 | GPT-oss-120B | 41.9 ± 1.8 | 40.1 | 32.0 | 64.0 | 33.3 | 59.4 | 39.4 | 25.0 | 40.2 |
| 6 | Gemini-2.5-pro | 41.8 ± 1.9 | 40.9 | 36.0 | 33.3 | 47.9 | 58.0 | 46.2 | 27.8 | 43.6 |
| 6 | QwQ-32B | 41.8 ± 0.4 | 41.2 | 40.0 | 30.0 | 37.5 | 58.7 | 44.1 | 33.3 | 48.7 |
| 6 | GPT-oss-20B | 41.8 ± 1.3 | 38.3 | 40.0 | 38.7 | 50.0 | 58.0 | 38.0 | 27.8 | 40.2 |
| 9 | Claude-4-Sonnet | 40.9 ± 0.8 | 40.5 | 32.0 | 42.0 | 53.1 | 53.3 | 38.5 | 29.2 | 38.5 |
| 10 | o4-mini | 40.6 ± 2.3 | 41.1 | 30.7 | 42.7 | 35.4 | 63.8 | 39.4 | 27.8 | 44.4 |
| 11 | GPT-5-mini | 37.7 ± 3.4 | 35.5 | 29.3 | 30.7 | 33.3 | 60.1 | 39.9 | 36.1 | 34.2 |
| 12 | o3-mini | 37.2 ± 1.9 | 37.0 | 29.3 | 42.7 | 22.9 | 63.8 | 38.1 | 19.4 | 44.4 |
| 13 | DeepSeek-V3.1 | 34.9 ± 1.6 | 36.8 | 34.7 | 34.7 | 35.4 | 51.4 | 32.8 | 22.2 | 33.3 |
| 14 | Gemini-2.5-flash | 33.7 ± 1.6 | 35.1 | 25.3 | 32.0 | 43.8 | 54.3 | 30.5 | 19.4 | 30.8 |
| 15 | Qwen3-235B | 31.6 ± 0.9 | 31.8 | 18.7 | 30.7 | 27.1 | 46.4 | 33.2 | 30.6 | 35.0 |
| 16 | Llama-4-Scout | 30.8 ± 0.6 | 32.8 | 10.7 | 30.7 | 27.1 | 45.7 | 31.0 | 25.0 | 45.3 |
| 17 | DeepSeek-V3 | 30.7 ± 1.9 | 32.1 | 24.0 | 29.3 | 31.2 | 44.9 | 31.2 | 22.2 | 31.6 |
| 18 | Qwen3-32B | 29.0 ± 1.4 | 27.9 | 13.3 | 32.0 | 33.3 | 46.4 | 28.3 | 22.2 | 27.4 |
| 19 | Claude-3.5-Sonnet | 27.7 ± 3.5 | 27.4 | 22.7 | 24.0 | 20.8 | 44.2 | 29.4 | 27.8 | 24.8 |
| 20 | GPT-4o | 23.5 ± 1.4 | 25.3 | 13.3 | 24.0 | 22.9 | 44.2 | 21.4 | 13.9 | 24.8 |
| 21 | Qwen2.5-72B | 18.7 ± 1.5 | 21.4 | 6.7 | 18.7 | 14.6 | 33.3 | 19.4 | 16.7 | 21.4 |
| 22 | Gemma-3-27B-it | 18.0 ± 0.8 | 19.2 | 4.0 | 17.3 | 14.6 | 31.9 | 20.3 | 11.1 | 26.5 |
| 23 | Llama-3-405b-I | 17.8 ± 3.3 | 18.8 | 8.0 | 17.3 | 16.7 | 27.5 | 18.9 | 11.1 | 23.9 |
| 24 | Llama-3.3-70b-I | 17.5 ± 2.3 | 20.2 | 4.0 | 16.0 | 12.5 | 29.7 | 19.6 | 16.7 | 23.9 |

### QCalEval

[论文 v1 · 表 tab:zeroshot（LaTeX 源码）](https://arxiv.org/abs/2604.25884v1) · 论文 v1 · 零样本 · 17 个 VLM · 6 类问题 · sorted by **Mean** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:zeroshot 解析，零样本得分（%）。六类问题：描述、结论、意义、拟合可靠性、参数提取、诊断；Mean 为主指标。闭源与开源模型分组排名。原表中作者团队（NVIDIA）领域微调的案例模型 Ising-Cal-1-35B（Mean 74.7）未列入排名；ICL 设置结果未收录。

| Rank | Model / system | Mean % | Q1 描述 % | Q2 结论 % | Q3 意义 % | Q4 拟合可靠性 % | Q5 参数提取 % | Q6 诊断 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | |
| 1 | Gemini-3.1-Pro | 72.3 | 88.5 | 57.2 | 61.1 | 84.4 | 71.5 | 71.2 |
| 2 | Gemini-3.1-Flash-Lite | 68.2 | 89.2 | 53.5 | 59.4 | 82.7 | 63.8 | 60.9 |
| 3 | Claude Opus 4.6 | 67.8 | 90.8 | 49.0 | 65.5 | 76.1 | 64.7 | 60.5 |
| 4 | Claude Sonnet 4.6 | 66.5 | 89.7 | 48.6 | 63.4 | 76.5 | 60.4 | 60.1 |
| 5 | GPT-5.4 | 64.6 | 90.9 | 52.7 | 63.7 | 54.7 | 64.3 | 61.3 |
| 6 | GPT-5.4-Mini | 55.7 | 90.3 | 39.5 | 48.3 | 42.0 | 62.6 | 51.4 |
| 7 | Claude Haiku 4.5 | 50.5 | 83.4 | 36.6 | 40.8 | 48.6 | 51.0 | 42.8 |
| | **开源模型** | | | | | | | |
| 1 | Gemma-4-31B-IT | 68.8 | 85.6 | 54.3 | 59.8 | 82.7 | 68.3 | 62.1 |
| 2 | Qwen3.5-397B-A17B | 58.6 | 88.1 | 42.8 | 52.0 | 50.6 | 62.5 | 55.6 |
| 3 | Qwen3.5-27B | 58.5 | 87.0 | 45.7 | 48.3 | 56.4 | 58.7 | 55.1 |
| 4 | Qwen3.5-122B-A10B | 57.1 | 86.6 | 44.0 | 49.0 | 50.2 | 61.2 | 51.9 |
| 5 | Qwen3.5-35B-A3B | 55.5 | 86.8 | 39.9 | 45.7 | 52.7 | 57.8 | 50.6 |
| 6 | Qwen3.5-9B | 53.0 | 81.5 | 37.9 | 39.5 | 49.8 | 57.1 | 52.3 |
| 7 | InternVL3-78B | 48.2 | 76.3 | 37.0 | 34.1 | 42.8 | 52.9 | 45.7 |
| 8 | MiniCPM-o-4.5 | 44.5 | 76.7 | 31.7 | 29.8 | 32.5 | 47.9 | 48.1 |
| 9 | InternVL3-38B | 44.1 | 79.2 | 34.6 | 27.6 | 33.7 | 49.2 | 40.3 |
| 10 | Kimi-VL-A3B | 38.9 | 65.0 | 34.6 | 22.1 | 35.0 | 38.9 | 37.4 |

### FrontierMat

[论文 v2 · 表 tab:main（LaTeX 源码，All 列取自 numbers_overall.tex 宏定义）](https://arxiv.org/abs/2610.41162v2) · 论文 v2 主表 · 5 个前沿 LLM（各自最高推理档）· 按机制尺度与领域分组 · sorted by **All** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）；All 列在原表中以宏给出，按源码 numbers_overall.tex 中的宏定义取值。主指标为 All；另列按控制机制尺度（微观、介观、宏观、跨尺度）与领域组（结构类、功能类）的得分；副标签为推理档位。官方后训练基座与作者自家微调模型未列入排名。

| Rank | Model / system | All % | 微观 % | 介观 % | 宏观 % | 跨尺度 % | 结构类 % | 功能类 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6-Astra | 53.7 | 51.1 | 47.9 | 39.2 | 66.3 | 55.1 | 52.3 |
| 2 | GPT-6-Sol | 51.4 | 48.3 | 50.0 | 34.1 | 65.4 | 50.0 | 52.6 |
| 3 | DeepSeek V4 Pro | 47.6 | 52.3 | 27.1 | 27.8 | 61.5 | 49.1 | 46.2 |
| 4 | Claude Opus 5.5 | 47.3 | 43.2 | 35.4 | 27.3 | 65.8 | 47.8 | 46.8 |
| 5 | GLM-5.3 | 45.0 | 43.8 | 31.2 | 23.9 | 62.7 | 45.3 | 44.7 |

### Bio-VQA

[论文 v1 · 补充表 tab:supp-c1lb（LaTeX 源码）](https://arxiv.org/abs/2611.05559v1) · 论文 v1 补充材料 · C1 分类学挑战汇总榜 · 18 个 VLM · 10 万图像、89 万题 · sorted by **EM_soft** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码补充表 tab:supp-c1lb 解析（C1 分类学挑战的汇总排行榜，所有模型回答同一批 89 万道题）。原表为 0–1 小数，此处乘以 100。主指标为 EM_soft（软精确匹配）；另列 EM、Wu-Palmer 与 Lin 分类学相似度。专用分类模型 BioCLIP-2 未列入排名。Bio-VQA 另含形态、空间与个体重识别挑战，主表无总分，未收录。

| Rank | Model / system | EM_soft (/ 100) | EM (/ 100) | Wu-Palmer 相似度 (/ 100) | Lin 相似度 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Qwen3-VL-30B-A3B | 51.8 | 50.3 | 72.1 | 70.2 |
| 2 | Qwen3-VL-32B | 50.5 | 48.8 | 70.2 | 68.2 |
| 3 | Qwen3-VL-8B | 49.7 | 48.3 | 70.7 | 68.5 |
| 4 | InternVL3-38B | 47.0 | 45.5 | 68.0 | 66.1 |
| 5 | Qwen2.5-VL-7B | 45.9 | 44.5 | 65.8 | 63.8 |
| 6 | Gemma-3-12B | 42.9 | 40.1 | 64.6 | 61.8 |
| 7 | InternVL3.5-38B | 41.6 | 39.0 | 63.5 | 60.6 |
| 8 | Gemma-4-12B | 39.4 | 38.4 | 60.9 | 58.0 |
| 9 | InternVL3-8B | 37.3 | 35.5 | 57.5 | 55.1 |
| 10 | Qwen2.5-VL-3B | 36.7 | 35.0 | 59.4 | 57.3 |
| 11 | Llama-3.2-Vision | 35.3 | 33.8 | 55.6 | 52.9 |
| 12 | InternVL3.5-8B | 34.9 | 32.5 | 58.4 | 55.2 |
| 12 | Molmo2-8B | 34.9 | 32.4 | 57.6 | 54.0 |
| 14 | Pixtral-12B | 34.6 | 32.9 | 56.6 | 53.3 |
| 15 | InternVL3.5-30B-A3B | 33.6 | 31.7 | 57.1 | 54.4 |
| 16 | Phi-3.5-Vision | 24.5 | 23.5 | 45.1 | 42.2 |
| 17 | LLaVA-NeXT-Mistral | 21.4 | 20.3 | 41.9 | 39.5 |
| 17 | LLaVA-NeXT-Vicuna | 21.4 | 20.2 | 39.3 | 36.8 |

### OmniPhys

[论文 v1 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2608.25398v1) · 论文 v1 主表 · 声学、光学、力学、热学、电学 5 个领域 · 闭源与开源 MLLM · sorted by **Overall S1 答案准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析。S1 为答案准确率（主指标，取 Overall 列），S2 / S3 为客观题 / 开放题的过程质量分，P_obj / P_open 为客观题 / 开放题的严格掌握率；另列 5 个领域的 S1。闭源与开源模型分组排名。

| Rank | Model / system | Overall S1 答案准确率 (/ 100) | Overall S2 过程分（客观题） (/ 100) | Overall S3 过程分（开放题） (/ 100) | P_obj 严格掌握率 (/ 100) | P_open 严格掌握率 (/ 100) | 声学 S1 (/ 100) | 光学 S1 (/ 100) | 力学 S1 (/ 100) | 热学 S1 (/ 100) | 电学 S1 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源 MLLM** | | | | | | | | | | |
| 1 | Gemini-3-Pro | 81.66 | 83.49 | 77.15 | 69.82 | 49.30 | 77.89 | 79.83 | 83.63 | 86.51 | 78.86 |
| 2 | Doubao-Seed-1.6 | 79.35 | 84.41 | 70.16 | 61.42 | 32.80 | 79.80 | 74.75 | 82.64 | 82.35 | 75.21 |
| 3 | GLM-4.6v | 72.13 | 80.44 | 68.49 | 52.12 | 33.14 | 70.85 | 69.24 | 75.05 | 76.30 | 68.16 |
| 4 | Qwen3-VL-Plus | 68.96 | 81.42 | 66.34 | 45.58 | 29.60 | 68.71 | 67.71 | 70.98 | 75.71 | 65.55 |
| 5 | Gemini-2.5-Flash | 67.93 | 83.01 | 72.20 | 46.31 | 35.89 | 67.57 | 68.24 | 69.50 | 78.07 | 64.56 |
| 6 | GPT-5.2 | 64.15 | 78.85 | 69.42 | 39.36 | 29.45 | 67.48 | 65.15 | 66.33 | 69.89 | 60.15 |
| 7 | o4-mini | 62.75 | 70.36 | 56.48 | 39.34 | 21.50 | 62.39 | 59.19 | 64.85 | 70.76 | 59.55 |
| 8 | Claude-4.5-Sonnet | 51.31 | 69.30 | 61.11 | 28.42 | 24.42 | 59.56 | 56.50 | 54.24 | 56.07 | 45.44 |
| 9 | GPT-5.1 | 50.25 | 66.68 | 52.59 | 23.53 | 12.87 | 58.68 | 52.77 | 52.30 | 59.87 | 45.48 |
| 10 | Grok-4 | 46.53 | 65.21 | 50.60 | 18.96 | 13.80 | 48.30 | 50.45 | 47.91 | 56.13 | 42.64 |
| 11 | GPT-4o | 39.04 | 53.93 | 39.50 | 12.28 | 4.61 | 46.21 | 41.15 | 39.41 | 49.02 | 36.63 |
| | **开源 MLLM** | | | | | | | | | | |
| 1 | Qwen3-VL-235B-a22b | 69.15 | 81.72 | 67.05 | 47.16 | 29.01 | 74.57 | 68.45 | 70.72 | 75.02 | 66.12 |
| 2 | Qwen3-VL-32B | 62.25 | 76.36 | 61.57 | 36.08 | 22.57 | 66.03 | 63.97 | 64.68 | 72.70 | 57.17 |
| 3 | Qwen2.5-VL-72B | 59.19 | 66.67 | 46.41 | 26.40 | 9.61 | 60.98 | 58.11 | 61.16 | 70.04 | 55.30 |
| 4 | Qwen2.5-VL-32B | 53.79 | 66.05 | 51.99 | 25.42 | 14.08 | 56.32 | 53.13 | 56.54 | 63.63 | 48.79 |
| 5 | Qwen3-VL-8B | 50.43 | 67.08 | 42.35 | 22.90 | 7.93 | 54.88 | 52.79 | 51.83 | 60.34 | 46.77 |
| 6 | InternVL3.5-38B | 41.41 | 56.49 | 36.54 | 13.32 | 4.10 | 51.02 | 47.61 | 41.91 | 57.15 | 37.29 |
| 7 | InternVL3.5-14B | 40.31 | 51.96 | 31.36 | 12.75 | 3.68 | 50.40 | 47.59 | 40.95 | 52.51 | 36.23 |
| 8 | Qwen2.5-VL-7B | 39.05 | 38.89 | 20.03 | 6.74 | 1.21 | 46.50 | 40.44 | 39.72 | 44.44 | 36.92 |
| 9 | LLaVA-OneVision-1.5-8B | 35.65 | 40.45 | 26.61 | 7.26 | 2.53 | 38.26 | 38.50 | 36.23 | 41.92 | 33.43 |
| 10 | Kimi-VL-A3B | 34.70 | 39.97 | 21.28 | 5.61 | 0.79 | 41.39 | 37.20 | 35.28 | 43.19 | 32.13 |
| 11 | Qwen3-VL-2B | 32.00 | 48.25 | 25.84 | 6.82 | 2.61 | 39.36 | 37.55 | 31.70 | 41.00 | 29.97 |
| 12 | InternVL3.5-2B | 25.99 | 35.98 | 18.04 | 3.06 | 0.53 | 30.82 | 31.79 | 25.98 | 34.12 | 23.75 |
| 13 | Qwen2.5-VL-3B | 23.45 | 18.42 | 9.88 | 0.96 | 0.11 | 29.97 | 23.65 | 24.06 | 29.71 | 21.57 |
| 14 | Deepseek-VL-7B | 22.69 | 13.19 | 7.21 | 1.06 | 0.14 | 24.09 | 23.47 | 22.25 | 24.54 | 22.89 |
| 15 | Phi-4-Multimodal | 19.44 | 15.10 | 5.70 | 0.53 | 0.14 | 17.24 | 19.76 | 18.71 | 21.43 | 20.23 |

### GenomeQA

[论文 v1 · 表 tab:overall_res（LaTeX 源码）](https://arxiv.org/abs/2604.05774v1) · 论文 v1 · 6 个通用 LLM · 原始 DNA 序列 · 二选一（BCQ）与多选（MCQ）两种题型 · sorted by **BCQ 平均** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:overall_res 解析，准确率（%）。主指标为二选一题（BCQ）平均准确率（随机基线 50）；另列多选题（MCQ）平均准确率（随机基线 25）以及两种题型下 6 项任务的准确率。论文脚注说明：Gemini-3-Pro 为 Gemini-3-Pro-Preview，Grok-4.1 为 Grok-4.1-Fast，Llama-4 为 Llama-4-Maverick-17B-128E-Instruct，Qwen3-Max 为 Qwen3-Max-Preview；模型名按原表。

| Rank | Model / system | BCQ 平均 % | MCQ 平均 % | BCQ · 增强子与启动子识别 % | BCQ · 剪接位点识别 % | BCQ · 物种分类 % | BCQ · 组蛋白修饰预测 % | BCQ · TFBS 预测 % | BCQ · TF 基序预测 % | MCQ · 增强子与启动子识别 % | MCQ · 剪接位点识别 % | MCQ · 物种分类 % | MCQ · 组蛋白修饰预测 % | MCQ · TFBS 预测 % | MCQ · TF 基序预测 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-3-Pro | 66.27 | 60.87 | 67.80 | 50.00 | 78.80 | 57.20 | 59.80 | 84.00 | 66.00 | 33.40 | 77.00 | 37.80 | 59.00 | 92.00 |
| 2 | GPT-5.1 | 60.77 | 52.30 | 70.60 | 54.40 | 64.60 | 53.20 | 55.80 | 66.00 | 62.60 | 26.80 | 61.00 | 36.20 | 50.20 | 77.00 |
| 3 | Claude-Sonnet-4.5 | 59.70 | 52.80 | 69.00 | 53.20 | 61.60 | 53.80 | 56.60 | 64.00 | 59.00 | 28.40 | 64.60 | 35.80 | 48.00 | 81.00 |
| 4 | Grok-4.1 | 59.30 | 50.67 | 67.60 | 47.60 | 63.80 | 53.20 | 54.60 | 69.00 | 56.20 | 25.80 | 61.20 | 33.40 | 48.40 | 79.00 |
| 5 | Llama-4 | 56.60 | 41.53 | 55.40 | 50.00 | 57.00 | 52.60 | 51.60 | 73.00 | 36.00 | 26.00 | 56.20 | 31.60 | 34.40 | 65.00 |
| 6 | Qwen3-Max | 56.53 | 45.33 | 60.60 | 49.80 | 60.60 | 51.20 | 54.00 | 63.00 | 43.00 | 25.80 | 52.80 | 33.20 | 45.20 | 72.00 |

### PhageBench

[论文 v1 · 表 tab:phagebench_acc（LaTeX 源码）](https://arxiv.org/abs/2604.05775v1) · 论文 v1 · 8 个 LLM · 零样本 CoT · 5 项任务 · sorted by **Avg.** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:phagebench_acc 解析，零样本 CoT 设置下的准确率（%）。任务：T1 噬菌体识别、T2 污染检测、T3 完整性评估、T4 生活方式预测、T5 宿主预测；Avg. 为主指标（随机基线 40.00）。按论文的非推理 / 推理模型分组排名。模型名按原表（如 “LLaMA 4” 未注明具体版本）。

| Rank | Model / system | Avg. % | T1 噬菌体识别 % | T2 污染检测 % | T3 完整性 % | T4 生活方式 % | T5 宿主 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| | **非推理模型** | | | | | | |
| 1 | LLaMA 4 | 42.60 | 53.25 | 49.58 | 27.10 | 54.50 | 28.58 |
| 2 | Qwen3-235b | 41.38 | 51.58 | 49.33 | 25.40 | 52.00 | 28.58 |
| 3 | GPT-4o-mini | 40.15 | 50.00 | 50.08 | 24.50 | 48.40 | 27.75 |
| | **推理模型** | | | | | | |
| 1 | Gemini-3-flash | 56.33 | 70.83 | 58.83 | 32.10 | 57.40 | 62.50 |
| 2 | GPT-5.2 | 50.95 | 70.75 | 54.17 | 43.10 | 51.50 | 35.25 |
| 3 | Claude-sonnet-4.5 | 47.88 | 57.92 | 51.83 | 35.50 | 50.00 | 44.17 |
| 4 | Qwen3-max | 45.69 | 57.42 | 52.58 | 33.80 | 49.90 | 34.75 |
| 5 | GPT-OSS-120b | 42.27 | 50.08 | 46.58 | 24.20 | 49.50 | 41.00 |

### SymPyBench

[论文 v1 · 表 tab:combined_metrics（LaTeX 源码）](https://arxiv.org/abs/2512.05954v1) · 论文 v1 · 参数化物理题（SymPy 可执行求解）· 9 个 LLM · sorted by **精确匹配准确率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:combined_metrics 解析（%）。主指标为精确匹配准确率；另列部分准确率、一致性分数（同一题多个变体均答对），以及完全失败率与混淆率（两者越低越好）。模型名按原表。

| Rank | Model / system | 精确匹配准确率 % | 部分准确率 % | 一致性分数 % | 完全失败率 % | 混淆率 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Anthropic Sonnet-3.7 | 65.48 | 70.81 | 42.42 | 18.18 | 6.06 |
| 2 | Gemini-2.0-Flash | 64.49 | 71.43 | 34.38 | 9.38 | 12.50 |
| 3 | Llama4-maverick-17b-128e-instruct | 64.17 | 69.92 | 34.92 | 9.52 | 11.11 |
| 4 | Qwen2.5-72B-Instruct | 61.69 | 66.57 | 37.74 | 15.09 | 11.32 |
| 5 | Llama-3.3-70B-Instruct | 54.17 | 59.05 | 28.30 | 15.09 | 7.55 |
| 6 | OpenAI GPT (gpt-4-turbo) | 53.73 | 60.59 | 33.33 | 18.18 | 12.12 |
| 7 | Llama4-scout-17b-16e-instruct | 50.17 | 56.49 | 20.63 | 14.29 | 19.05 |
| 8 | Llama3.1-405b-instruct | 34.45 | 42.79 | 17.46 | 30.16 | 14.29 |
| 9 | Qwen2.5-7B-Instruct | 16.44 | 24.26 | 5.66 | 41.51 | 15.09 |

### PHREEQC-MCQ-200

[论文 v1 · 表 tab:main-results（LaTeX 源码，数值取自 results_macros.tex 宏定义）](https://arxiv.org/abs/2607.00436v1) · 论文 v1 · 200 道 PHREEQC 地球化学模拟选择题 · 6 个 LLM · 直接作答、CoT 与两种智能体设置 · sorted by **Agent-TOC** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:main-results 解析；表中数值以宏给出，按源码 results_macros.tex 中的宏定义取值。准确率（%），以全部 200 题为分母，无法解析或缺失的回答记为错误。主指标为 Agent-TOC（智能体调用 PHREEQC 并按目录读取输出）；另列直接作答、CoT 与 Agent-Raw100k（读取截断至 10 万字符的原始输出）。源码注释表明部分智能体数值合并了 45 题重跑结果。

| Rank | Model / system | Agent-TOC % | 直接作答 % | CoT % | Agent-Raw100k % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Claude Sonnet 4.6 | 84.0 | 37.0 | 43.0 | 83.5 |
| 2 | Claude Opus 4.6 | 83.5 | 42.0 | 38.0 | 83.0 |
| 3 | GPT-5.4 | 72.5 | 27.0 | 35.0 | 70.0 |
| 4 | GPT-5.2 | 54.0 | 27.5 | 34.5 | 61.5 |
| 4 | GPT-5.1 | 54.0 | 39.0 | 35.0 | 63.5 |
| 6 | Gemini 3 Flash Preview | 23.5 | 38.5 | 40.5 | 47.0 |

### MaCBench

[论文 v2 · 附录表 tab:performance_table（tables/main_results.tex，LaTeX 源码）](https://arxiv.org/abs/2411.16955v2) · 论文 v2 附录 · 4 个 VLM · 数据提取、实验执行与数据解读三大支柱 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码附录表（tables/main_results.tex）的 Overall 行解析。原表为 0–1 小数，此处乘以 100；± 为原表报告的标准差（同样乘以 100）。原表模型为列，列名为完整模型名；随机基线（Overall 0.21）未列入排名。各子任务结果未收录。

| Rank | Model / system | Overall (/ 100) |
| ---: | --- | ---: |
| 1 | Claude-3.5-Sonnet | 67 ± 0 |
| 2 | Gemini-1.5-Pro | 57 ± 0 |
| 3 | GPT-4o | 54 ± 1 |
| 4 | Llama 3.2 90B Vision | 36 ± 0 |

### LabOPBench

[论文 v1 · 表 tab:full-benchmark（LaTeX 源码）](https://arxiv.org/abs/2610.19780v1) · 论文 v1 主表 · 8 个多模态模型 · 实验准备、监测、后处理、表征与材料科学 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析，按四级评分细则归一化的得分（%）。Overall 为主指标；另列实验准备、实验监测、后处理、表征与材料科学五个大类的得分。

| Rank | Model / system | Overall % | 实验准备 % | 实验监测 % | 后处理 % | 表征 % | 材料科学 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude Opus 4.7 | 45.8 | 49.1 | 65.0 | 40.3 | 47.4 | 59.8 |
| 2 | GPT-5.5 | 43.6 | 49.0 | 52.5 | 39.0 | 47.1 | 52.9 |
| 3 | Gemini 3.1 Pro | 41.9 | 38.0 | 48.1 | 37.5 | 48.0 | 53.5 |
| 4 | Qwen3.6-Plus | 41.2 | 37.3 | 54.8 | 37.2 | 44.8 | 52.8 |
| 5 | MiniMax-M3 | 39.6 | 47.3 | 54.8 | 33.3 | 41.2 | 55.6 |
| 6 | Grok 4.3 | 37.5 | 35.8 | 49.4 | 33.5 | 37.4 | 53.7 |
| 7 | Gemini 3.1 Flash-Lite | 36.8 | 41.1 | 41.4 | 33.1 | 37.8 | 47.6 |
| 8 | Intern-S1-Pro | 28.8 | 24.2 | 40.0 | 25.6 | 29.6 | 41.7 |

### ChemArgus

[论文 v1 · 表 tab:roster_results（LaTeX 源码）](https://arxiv.org/abs/2610.20012v1) · 论文 v1 · 扩展模型名单 · 多模态、纯文本、文本 + 图像读取器三种输入 · sorted by **完整问题** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:roster_results 解析，归一化评分细则得分（%）。三列依次为完整问题（主指标）、顺序递进与 oracle 脚手架三种评测方式（列名取自源码宏定义）。多模态输入为真实图像，纯文本输入为人工整理的图像文字描述，文本 + 读取器为文本模型配合 Qwen3-VL 将图像转写为文字。三种输入分组排名。

| Rank | Model / system | 完整问题 % | 顺序递进 % | Oracle 脚手架 % |
| ---: | --- | ---: | ---: | ---: |
| | **多模态输入** | | | |
| 1 | Claude Opus 5 | 53.8 | 59.4 | 64.9 |
| 2 | Gemini 3.8 Flash | 48.5 | 58.5 | 60.3 |
| 3 | Grok 4.6 | 33.8 | 41.8 | 45.5 |
| 4 | Qwen3.8-Max | 29.3 | 31.2 | 34.0 |
| 5 | Kimi K3 | 27.5 | 30.6 | 31.8 |
| 6 | MiniMax M3 | 27.3 | 27.5 | 27.9 |
| 7 | GPT-5.6-Sol | 23.2 | 28.8 | 30.4 |
| | **纯文本输入** | | | |
| 1 | Claude Opus 5 (text only) | 61.5 | 61.7 | 61.7 |
| 2 | Gemini 3.8 Flash (text only) | 46.5 | 59.0 | 59.7 |
| 3 | Qwen3.8-Max (text only) | 36.0 | 39.0 | 41.9 |
| 4 | Kimi K3 (text only) | 34.5 | 36.0 | 37.5 |
| 5 | Grok 4.6 (text only) | 33.4 | 42.0 | 46.0 |
| 6 | GPT-5.6-Sol (text only) | 29.8 | 35.6 | 36.5 |
| 7 | MiniMax M3 (text only) | 26.2 | 28.7 | 29.1 |
| 8 | DeepSeek V4 Pro (text only) | 25.0 | 25.0 | 27.6 |
| 9 | GLM-5.2 (text only) | 23.5 | 24.9 | 25.0 |
| | **文本 + 图像读取器** | | | |
| 1 | GLM-5.2 (text + reader) | 52.0 | 52.2 | 52.4 |
| 2 | Claude Opus 5 (text + reader) | 46.2 | 53.9 | 54.7 |
| 3 | DeepSeek V4 Pro (text + reader) | 36.7 | 36.8 | 37.0 |
| 4 | Gemini 3.8 Flash (text + reader) | 33.8 | 45.1 | 49.7 |
| 5 | Kimi K3 (text + reader) | 32.3 | 32.3 | 32.4 |
| 6 | GPT-5.6-Sol (text + reader) | 31.1 | 33.6 | 34.0 |
| 7 | Grok 4.6 (text + reader) | 28.6 | 29.0 | 31.1 |
| 8 | Qwen3.8-Max (text + reader) | 27.9 | 29.2 | 31.5 |
| 9 | MiniMax M3 (text + reader) | 27.2 | 27.2 | 27.3 |

### MatTools

[论文 v2 · 表 table:1（LaTeX 源码）](https://arxiv.org/abs/2505.10852v2) · 论文 v2 · 材料模拟工具（pymatgen）问答 · 12 个非推理 LLM · 代码与文档两类题 · sorted by **代码题准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 table:1 解析，准确率（%）。题目分别由代码（Code）与文档（Doc）生成；论文未给总分，默认按代码题准确率排序。推理模型结果在另一张表中、且题目数量不同，未收录；真实工具使用任务（需要生成可运行代码）结果未收录。

| Rank | Model / system | 代码题准确率 % | 文档题准确率 % |
| ---: | --- | ---: | ---: |
| 1 | Qwen2.5-72B-Instruct | 81.36 | 81.82 |
| 2 | Gemini-1.5-Pro | 80.60 | 82.90 |
| 3 | Qwen2.5-32B-Instruct | 80.03 | 82.01 |
| 4 | Qwen2.5-Coder-32B-Instruct | 79.18 | 79.85 |
| 5 | Qwen2.5-Coder-14B-Instruct | 77.44 | 79.44 |
| 6 | Qwen2.5-14B-Instruct | 76.72 | 80.26 |
| 7 | Gemini-1.5-Flash | 75.59 | 76.37 |
| 8 | Qwen2.5-7B-Instruct | 74.37 | 75.79 |
| 9 | Gemini-2.0-Flash | 73.85 | 82.76 |
| 10 | ChemDFM-v1.5-8B | 32.35 | 30.20 |
| 11 | ChemLLM-7B-Chat-1_5-DPO | 0.18 | 0.13 |
| 12 | Darwin 1.5-7B | 0.01 | 0.01 |

### WeatherArchive-Bench

[论文 v2 · 表 vulnerability&resilience results-F1（LaTeX 源码）](https://arxiv.org/abs/2510.05336v2) · 论文 v2 · WeatherArchive-Assessment · 14 个 LLM · 脆弱性与韧性指标分类 · sorted by **平均 F1** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表解析，指标分类 F1（%）。脆弱性维度：暴露度、敏感性、适应能力；韧性维度：时间、功能、空间；Average 为主指标。检索任务结果（WeatherArchive-Retrieval）未收录。模型名按原表。

| Rank | Model / system | 平均 F1 % | 暴露度 % | 敏感性 % | 适应能力 % | 时间韧性 % | 功能韧性 % | 空间韧性 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | claude-opus-4-1 | 70.3 | 78.3 | 67.6 | 67.5 | 84.6 | 62.5 | 61.4 |
| 2 | claude-sonnet-4 | 66.6 | 77.2 | 73.8 | 59.7 | 65.2 | 63.5 | 60.3 |
| 3 | DeepSeek-V3-671B | 66.4 | 79.8 | 49.5 | 70.9 | 76.0 | 61.3 | 60.8 |
| 4 | gemini-2.5-pro | 65.8 | 76.6 | 62.0 | 57.1 | 75.6 | 62.5 | 61.3 |
| 5 | Qwen2.5-72B-IT | 60.0 | 74.4 | 43.4 | 67.6 | 73.5 | 49.8 | 51.5 |
| 6 | gpt-4o | 59.0 | 64.6 | 52.8 | 58.0 | 62.3 | 64.5 | 51.8 |
| 7 | gpt-3.5-turbo | 49.1 | 63.6 | 46.6 | 46.5 | 64.3 | 34.2 | 39.5 |
| 8 | Qwen3-30B-IT | 47.8 | 65.8 | 44.4 | 30.0 | 73.0 | 34.2 | 36.4 |
| 9 | Llama-3.3-70B-IT | 40.1 | 36.7 | 42.9 | 24.4 | 48.1 | 53.1 | 35.5 |
| 10 | Qwen3-4B-IT | 36.8 | 32.0 | 27.5 | 18.4 | 49.6 | 64.5 | 28.5 |
| 11 | Ministral-8B-IT | 35.3 | 43.7 | 18.8 | 24.6 | 45.8 | 41.9 | 37.0 |
| 12 | Qwen2.5-7B-IT | 27.0 | 33.8 | 9.1 | 22.5 | 33.0 | 30.8 | 32.9 |
| 13 | Mixtral-8x7B-IT | 26.5 | 27.3 | 21.4 | 24.1 | 32.2 | 21.4 | 32.6 |
| 14 | Llama-3-8B-IT | 23.3 | 24.3 | 19.8 | 18.4 | 19.4 | 29.0 | 28.6 |

### AgMMU

[论文 v2 · 表 tab:main_evaluation（LaTeX 源码）](https://arxiv.org/abs/2504.10568v2) · 论文 v2 主表 · 12 个 VLM · 开放题（OEQ）与选择题（MCQ）· 病害、虫害、物种、管理、症状 5 类 · sorted by **OEQ 平均** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）。主指标为开放题（OEQ）平均分；另列选择题（MCQ）平均准确率及两种题型下 5 个类别的得分。闭源与开源模型分组排名。原表中 InternVL2-8B 与 Qwen-VL-7B 的 MCQ 各列数值完全相同，按原表照录。模型名按原表（如 “GPT-o4-mini”）。

| Rank | Model / system | OEQ 平均 % | MCQ 平均 % | OEQ · 病害 % | OEQ · 昆虫 / 害虫 % | OEQ · 物种 % | OEQ · 管理 % | OEQ · 症状 % | MCQ · 病害 % | MCQ · 昆虫 / 害虫 % | MCQ · 物种 % | MCQ · 管理 % | MCQ · 症状 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | | | | | | |
| 1 | Gemini 1.5 Pro | 41.7 | 82.4 | 37.6 | 51.7 | 69.9 | 32.5 | 16.9 | 76.2 | 81.1 | 82.8 | 88.1 | 76.9 |
| 2 | GPT-o4-mini | 37.0 | 86.5 | 47.7 | 48.8 | 69.6 | 16.2 | 2.6 | 77.9 | 85.4 | 90.3 | 93.8 | 84.3 |
| 3 | Claude 3 Haiku | 18.4 | 63.8 | 25.1 | 20.6 | 32.2 | 1.0 | 13.2 | 62.1 | 71.2 | 52.8 | 81.5 | 52.0 |
| | **开源模型** | | | | | | | | | | | | |
| 1 | LLaMA-3.2-11B | 24.9 | 78.3 | 22.9 | 32.5 | 46.2 | 5.7 | 17.1 | 66.2 | 75.0 | 78.6 | 89.6 | 79.9 |
| 2 | VILA1.5-13B | 18.7 | 63.7 | 11.0 | 34.1 | 36.8 | 4.9 | 6.5 | 61.8 | 63.2 | 60.1 | 73.9 | 59.8 |
| 3 | Qwen-VL-7B | 16.4 | 63.5 | 10.2 | 25.2 | 36.1 | 4.1 | 6.5 | 55.5 | 61.0 | 60.4 | 74.7 | 64.3 |
| 4 | LLaVA-OneVision-8B | 15.8 | 75.4 | 9.1 | 24.1 | 34.1 | 5.4 | 6.2 | 65.7 | 72.9 | 71.2 | 85.9 | 78.8 |
| 5 | Cambrian-8B | 14.2 | 72.8 | 7.9 | 30.9 | 27.9 | 2.2 | 1.9 | 65.0 | 70.1 | 59.3 | 79.1 | 86.0 |
| 6 | LLaVA-1.5-13B | 13.8 | 70.8 | 8.2 | 22.1 | 31.8 | 1.1 | 5.9 | 64.7 | 67.4 | 65.5 | 80.4 | 73.7 |
| 7 | LLaVA-NeXT-8B | 13.5 | 67.5 | 6.4 | 27.2 | 31.1 | 2.6 | 0.3 | 61.9 | 70.1 | 57.9 | 78.5 | 67.6 |
| 8 | LLaVA-1.5-7B | 12.8 | 69.0 | 4.9 | 22.3 | 30.6 | 1.4 | 5.0 | 61.9 | 64.6 | 67.6 | 77.3 | 71.5 |
| 9 | InternVL2-8B | 12.1 | 63.5 | 8.5 | 27.0 | 22.1 | 1.0 | 1.9 | 55.5 | 61.0 | 60.4 | 74.7 | 64.3 |

### AgroBench

[论文 v1 · 表 tab:baseline（LaTeX 源码）](https://arxiv.org/abs/2507.20519v1) · 论文 v1 主表（含图像输入）· 12 个 VLM · 7 个农业主题 · sorted by **Overall (all)** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:baseline 解析，准确率（%）。主指标为 Overall (all)；另列 7 项任务：DID 病害识别、DMN 病害管理、PID 害虫识别、WID 杂草识别、CMN 作物管理、MQA 农机问答、TM 传统方法。随机选择（19.03）与人类子集结果未列入排名；纯文本输入结果（表 tab:textinput）未收录。闭源与开源模型分组排名，模型名按原表。

| Rank | Model / system | Overall (all) % | DID 病害识别 % | DMN 病害管理 % | PID 害虫识别 % | WID 杂草识别 % | CMN 作物管理 % | MQA 农机问答 % | TM 传统方法 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | | |
| 1 | GPT-4o | 73.45 | 64.18 | 87.35 | 77.76 | 44.17 | 75.43 | 82.84 | 82.43 |
| 2 | Gemini1.5-Pro | 72.24 | 62.92 | 81.55 | 74.45 | 55.17 | 71.05 | 82.84 | 77.72 |
| 3 | Gemini1.5-Flash | 67.45 | 55.06 | 79.96 | 70.04 | 50.90 | 64.72 | 78.22 | 73.27 |
| 4 | GPT-4o mini | 62.06 | 53.60 | 80.67 | 60.04 | 35.14 | 64.23 | 70.96 | 69.80 |
| | **开源模型** | | | | | | | | |
| 1 | QwenVLM-72B | 70.66 | 57.99 | 87.87 | 73.35 | 34.48 | 75.91 | 80.86 | 84.16 |
| 2 | QwenVLM-7B | 64.15 | 51.26 | 80.49 | 63.97 | 33.17 | 66.42 | 76.24 | 77.48 |
| 3 | LLaVA-Next-72B | 59.31 | 54.95 | 80.00 | 49.81 | 26.98 | 66.92 | 66.11 | 70.38 |
| 4 | LLaVA-Next-8B | 51.28 | 45.47 | 72.58 | 43.01 | 30.05 | 54.26 | 56.11 | 57.46 |
| 5 | CogVLM-19B | 50.36 | 29.16 | 53.78 | 52.39 | 25.45 | 54.01 | 71.62 | 66.09 |
| 6 | LLaVA-13B | 50.04 | 40.21 | 68.89 | 44.49 | 24.79 | 59.37 | 54.13 | 58.42 |
| 7 | LLaVa-7B | 45.41 | 36.02 | 62.74 | 38.79 | 24.79 | 53.77 | 46.53 | 55.20 |
| 8 | EMU2Chat | 40.53 | 42.01 | 48.33 | 43.75 | 23.81 | 40.39 | 37.62 | 47.77 |

### SeedBench

[论文 v1 · 表 tab:performance（LaTeX 源码）](https://arxiv.org/abs/2505.13220v1) · 论文 v1 主表 · 26 个 LLM · 10 个育种子类 · 零样本与单样本平均 · sorted by **Average** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:performance 解析。分数为零样本与单样本两种设置的平均，且为 11 种题型三种指标的平均；开源与领域模型为 3 次重复的均值。主指标为 Average；另列 C1–C10 共 10 个育种子类。闭源、开源与领域专用模型分组排名，模型名按原表。

| Rank | Model / system | Average (/ 100) | C1 基因基本信息 (/ 100) | C2 基因表达模式 (/ 100) | C3 基因产物亚细胞定位 (/ 100) | C4 基因功能实验观察 (/ 100) | C5 基因产物对下游基因的调控 (/ 100) | C6 基因功能预测 (/ 100) | C7 品种选育过程 (/ 100) | C8 品种农艺性状 (/ 100) | C9 品种栽培与技术要点 (/ 100) | C10 品种适宜种植区 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | | | | | |
| 1 | GPT-4 | 62.06 | 59.59 | 60.55 | 76.32 | 61.16 | 56.34 | 59.35 | 63.67 | 64.74 | 60.65 | 67.66 |
| 2 | GLM-4-Plus | 59.61 | 52.72 | 59.62 | 70.62 | 60.11 | 50.60 | 56.75 | 65.02 | 64.17 | 61.70 | 62.90 |
| 3 | GPT-4o mini | 58.40 | 54.24 | 56.64 | 72.11 | 59.28 | 53.00 | 57.88 | 58.38 | 61.75 | 57.50 | 62.38 |
| 4 | Claude-3.5-Sonnet | 55.45 | 48.77 | 57.72 | 66.02 | 57.54 | 47.82 | 49.36 | 57.47 | 60.11 | 58.06 | 58.89 |
| 5 | Gemini-1.5-Pro | 53.58 | 47.00 | 59.55 | 62.42 | 59.56 | 43.11 | 49.55 | 53.41 | 56.18 | 52.51 | 53.71 |
| 6 | OpenAI o1-mini | 53.25 | 49.16 | 55.58 | 59.37 | 54.77 | 44.43 | 50.73 | 54.57 | 55.36 | 54.91 | 54.19 |
| 7 | Gemini-2.0-Flash | 34.24 | 33.67 | 27.37 | 53.04 | 32.07 | 25.87 | 44.41 | 33.57 | 36.77 | 31.78 | 31.70 |
| | **开源模型** | | | | | | | | | | | |
| 1 | DeepSeek-V3-671B | 63.30 | 56.03 | 62.42 | 74.81 | 63.17 | 55.23 | 58.84 | 68.23 | 69.04 | 66.46 | 68.48 |
| 2 | Qwen2-72B | 57.62 | 51.16 | 58.10 | 74.07 | 59.72 | 51.58 | 57.76 | 58.85 | 61.63 | 56.69 | 59.11 |
| 3 | Qwen2-57B | 57.20 | 53.67 | 49.81 | 74.30 | 58.38 | 39.34 | 54.71 | 63.89 | 59.57 | 59.22 | 60.08 |
| 4 | Llama3.1-70B | 54.30 | 48.72 | 55.41 | 64.77 | 53.67 | 46.73 | 54.08 | 56.94 | 57.72 | 55.31 | 57.56 |
| 5 | Qwen2.5-14B | 54.21 | 50.91 | 50.73 | 68.62 | 52.15 | 47.14 | 54.54 | 57.02 | 62.05 | 54.37 | 54.15 |
| 6 | InternLM2.5-7B | 53.51 | 51.71 | 55.75 | 67.88 | 50.48 | 44.14 | 56.73 | 51.28 | 54.91 | 52.46 | 56.24 |
| 7 | Qwen2.5-72B | 52.63 | 46.86 | 47.41 | 70.99 | 51.89 | 46.17 | 57.60 | 55.35 | 56.31 | 53.05 | 54.75 |
| 8 | Llama3.3-70B | 50.53 | 45.32 | 47.15 | 60.62 | 49.76 | 40.90 | 54.30 | 52.79 | 54.61 | 49.98 | 55.05 |
| 9 | Qwen2.5-7B | 48.45 | 45.16 | 39.50 | 66.01 | 44.61 | 35.72 | 50.00 | 53.60 | 53.31 | 53.06 | 51.05 |
| 10 | Qwen2-7B | 46.51 | 44.21 | 40.41 | 63.00 | 47.36 | 35.37 | 52.30 | 45.61 | 48.73 | 44.88 | 46.89 |
| 11 | Llama3.1-8B | 42.23 | 43.89 | 31.21 | 42.53 | 40.68 | 38.47 | 43.80 | 42.87 | 51.62 | 41.88 | 40.91 |
| 12 | Mistral-v0.3-7B | 41.59 | 42.61 | 38.28 | 57.02 | 40.41 | 29.97 | 44.22 | 36.31 | 43.98 | 39.92 | 43.51 |
| 13 | QwQ-32B | 33.55 | 32.24 | 21.06 | 47.11 | 29.14 | 28.56 | 39.68 | 38.17 | 39.56 | 34.70 | 34.52 |
| 14 | Qwen2-0.5B | 31.44 | 32.84 | 25.15 | 40.19 | 28.20 | 27.62 | 37.22 | 33.81 | 33.63 | 28.25 | 31.67 |
| 15 | InternLM2-7B | 28.71 | 27.55 | 21.14 | 39.64 | 28.57 | 15.16 | 36.12 | 28.74 | 30.80 | 27.32 | 29.22 |
| 16 | GLM-4-Chat-9B | 26.55 | 23.28 | 21.31 | 39.97 | 26.13 | 16.20 | 34.15 | 26.63 | 29.60 | 25.60 | 26.68 |
| | **领域专用模型** | | | | | | | | | | | |
| 1 | Aksara-v1-7B | 35.04 | 36.72 | 36.69 | 48.32 | 35.41 | 24.26 | 36.83 | 31.17 | 34.64 | 31.15 | 34.14 |
| 2 | PLLaMa-13B | 17.57 | 15.10 | 14.18 | 28.41 | 18.83 | 13.96 | 23.28 | 18.53 | 17.37 | 14.15 | 18.51 |
| 3 | PLLaMa-7B | 16.46 | 17.85 | 13.69 | 17.99 | 16.81 | 11.66 | 21.67 | 14.34 | 17.36 | 12.39 | 16.11 |

### MIRAGE

[论文 v2 · 表 tab:mmst-merged（tables/combined_results.tex，LaTeX 源码）](https://arxiv.org/abs/2506.20100v2) · 论文 v2 · MMST Standard 基准 · 22 个 VLM · 三个开源推理评审模型平均 · sorted by **MMST-ID 准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:mmst-merged 解析，为 DeepSeek-R1-Distill-Llama-70B、Qwen3-32B、Phi-4-reasoning 三个评审模型的平均。主指标为 MMST-ID 识别准确率（%）；W-Sum 为 MMST-MG 管理任务综合分（0–1，=(2×Acc+Rel+Comp+Pars)/20）；另列 ID 推理分与 MG 的准确、相关、完整、简洁分（0–4）。MMST Contextual 与 MMMT 结果未收录。闭源与开源模型分组排名，模型名按原表（如 gpt-4.1、Qwen2.5-VL-72B-Instruct）。

| Rank | Model / system | MMST-ID 准确率 % | MMST-MG W-Sum (/ 1) | ID 推理分 (/ 4) | MG 准确 (/ 4) | MG 相关 (/ 4) | MG 完整 (/ 4) | MG 简洁 (/ 4) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | |
| 1 | gpt-4.1 | 43.9 | 0.82 | 3.01 | 3.24 | 3.60 | 3.22 | 3.01 |
| 2 | gpt-4o | 39.3 | 0.71 | 2.49 | 2.77 | 3.16 | 2.43 | 3.00 |
| 3 | gpt-4.1-mini | 34.6 | 0.75 | 2.75 | 2.94 | 3.37 | 2.83 | 2.98 |
| 4 | claude-3-7-sonnet | 33.9 | 0.72 | 2.64 | 2.82 | 3.23 | 2.69 | 2.88 |
| 5 | claude-3-5-sonnet | 32.0 | 0.71 | 2.51 | 2.75 | 3.17 | 2.57 | 2.92 |
| 6 | gpt-4o-mini | 22.4 | 0.67 | 2.18 | 2.65 | 3.02 | 2.28 | 2.78 |
| 7 | claude-3-haiku | 17.6 | 0.63 | 1.79 | 2.40 | 2.89 | 2.05 | 2.84 |
| | **开源模型** | | | | | | | |
| 1 | Qwen2.5-VL-72B-Instruct | 29.8 | 0.69 | 2.47 | 2.72 | 3.09 | 2.56 | 2.61 |
| 2 | Qwen2.5-VL-32B-Instruct | 25.1 | 0.71 | 2.43 | 2.87 | 3.19 | 2.88 | 2.43 |
| 3 | InternVL3-78B | 22.4 | 0.67 | 2.24 | 2.60 | 2.98 | 2.31 | 2.87 |
| 4 | Qwen2.5-VL-7B-Instruct | 22.1 | 0.60 | 1.85 | 2.38 | 2.72 | 2.14 | 2.31 |
| 5 | Llama-4-Scout-17B-16E-Instruct | 20.1 | 0.64 | 2.11 | 2.51 | 2.93 | 2.27 | 2.61 |
| 6 | InternVL3-38B | 19.2 | 0.66 | 2.12 | 2.56 | 2.95 | 2.28 | 2.75 |
| 7 | gemma-3-27b-it | 18.9 | 0.70 | 2.22 | 2.77 | 3.14 | 2.87 | 2.43 |
| 8 | Qwen2.5-VL-3B-Instruct | 17.2 | 0.52 | 1.48 | 2.09 | 2.38 | 1.78 | 2.08 |
| 9 | gemma-3-12b-it | 15.9 | 0.67 | 1.98 | 2.63 | 3.00 | 2.74 | 2.30 |
| 10 | InternVL3-14B | 14.2 | 0.64 | 1.91 | 2.49 | 2.85 | 2.21 | 2.66 |
| 11 | InternVL3-8B | 11.9 | 0.60 | 1.77 | 2.35 | 2.71 | 2.10 | 2.46 |
| 12 | gemma-3-4b-it | 10.4 | 0.59 | 1.84 | 2.28 | 2.71 | 2.32 | 2.16 |
| 13 | llava-onevision-qwen2-7b-ov-hf | 9.4 | 0.56 | 1.59 | 2.23 | 2.57 | 1.94 | 2.23 |
| 14 | InternVL3-2B | 9.0 | 0.53 | 1.65 | 2.09 | 2.41 | 1.80 | 2.15 |
| 15 | llava-v1.6-mistral-7b-hf | 7.1 | 0.55 | 1.34 | 2.20 | 2.50 | 1.86 | 2.20 |

### AgroMind

[论文 v3 · 表 tab:overall_performance（LaTeX 源码）](https://arxiv.org/abs/2505.12207v3) · 论文 v3 主表 · 24 个多模态模型 · 空间感知、物体理解、场景理解、场景推理 4 个维度 13 类任务 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码主表解析，准确率（%）。Overall 为全部任务的平均准确率（主指标）；另列 13 类任务。任务缩写取自原表，中文释义仅供参考。人类（33.15）与随机（19.24）基线未列入排名。闭源与开源模型按原表分段分组排名，模型名按原表。

| Rank | Model / system | Overall % | SL 空间定位 % | SR 空间关系 % | BD 边界检测 % | OC 物体分类 % | PDD 病虫害检测 % | GSR 生长阶段识别 % | SC 场景分类 % | CO 计数 % | AS 异常分析 % | VPR 视觉位置识别 % | AR 农业推理 % | CTR 作物类型推理 % | PL 规划 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | | | | | | | | |
| 1 | GPT-4o | 43.14 | 41.38 | 35.16 | 33.52 | 78.55 | 66.09 | 55.83 | 43.90 | 23.75 | 46.20 | 16.10 | 27.15 | 69.81 | 30.90 |
| 2 | Gemini-1.5-Pro | 41.06 | 27.59 | 23.44 | 24.73 | 77.39 | 52.61 | 45.83 | 39.02 | 32.30 | 47.78 | 19.92 | 34.44 | 66.04 | 30.04 |
| 3 | Gemini-1.5-Flash | 40.92 | 29.56 | 39.06 | 24.73 | 77.68 | 62.17 | 55.83 | 33.54 | 23.75 | 43.04 | 22.88 | 29.14 | 68.87 | 27.90 |
| 4 | Claude-3.5-Sonnet | 37.11 | 24.14 | 17.19 | 40.11 | 57.97 | 50.00 | 57.50 | 44.51 | 24.47 | 35.44 | 20.34 | 33.11 | 50.94 | 36.05 |
| | **开源模型** | | | | | | | | | | | | | | |
| 1 | InternVL2-26B | 37.25 | 46.31 | 24.22 | 19.78 | 50.72 | 42.61 | 55.00 | 39.02 | 24.47 | 44.30 | 33.05 | 24.50 | 56.60 | 31.76 |
| 2 | InternVL2-8B | 36.30 | 24.63 | 23.44 | 19.23 | 72.17 | 43.48 | 24.17 | 32.93 | 23.75 | 54.11 | 22.46 | 18.54 | 61.32 | 27.90 |
| 3 | LLaVA-NeXT-34B | 35.52 | 49.26 | 16.41 | 39.56 | 59.42 | 40.00 | 30.83 | 25.61 | 27.32 | 43.35 | 17.80 | 19.87 | 45.28 | 28.33 |
| 4 | XComposer2-4KHD | 33.02 | 29.06 | 27.34 | 32.97 | 51.88 | 40.00 | 44.17 | 34.15 | 22.33 | 27.53 | 11.86 | 37.75 | 43.40 | 38.63 |
| 5 | LLaVA-NeXT-8B | 31.53 | 35.47 | 16.41 | 41.76 | 57.68 | 28.70 | 30.00 | 19.51 | 26.84 | 34.81 | 10.59 | 17.22 | 37.74 | 33.48 |
| 6 | Mantis-LLaMA3-SigLIP | 31.18 | 23.65 | 21.09 | 25.27 | 65.51 | 32.17 | 12.50 | 29.88 | 26.84 | 33.54 | 12.29 | 21.19 | 46.23 | 30.04 |
| 7 | InternVL2-4B | 31.15 | 29.06 | 23.44 | 25.27 | 48.70 | 44.78 | 19.17 | 30.49 | 19.00 | 46.84 | 19.49 | 30.46 | 50.94 | 12.88 |
| 8 | LLaVA-NeXT-13B | 30.69 | 45.32 | 19.53 | 36.81 | 51.88 | 33.04 | 31.67 | 23.17 | 22.09 | 34.81 | 5.51 | 21.85 | 42.45 | 26.18 |
| 9 | Mantis-Idefics2 | 30.41 | 16.75 | 20.31 | 31.32 | 63.77 | 44.35 | 37.50 | 22.56 | 24.23 | 20.89 | 8.47 | 13.91 | 56.60 | 30.90 |
| 10 | LLaVA-NeXT-7B-Mistral | 29.17 | 33.50 | 22.66 | 40.11 | 44.64 | 40.00 | 36.67 | 21.95 | 24.70 | 36.71 | 8.05 | 15.23 | 39.62 | 11.59 |
| 11 | InternVL2-2B | 28.40 | 53.69 | 19.53 | 17.03 | 41.16 | 30.43 | 42.50 | 26.22 | 21.62 | 29.11 | 14.83 | 27.15 | 39.62 | 14.16 |
| 12 | DeepSeek-VL2-small | 28.08 | 16.26 | 20.31 | 24.18 | 61.45 | 28.70 | 65.83 | 31.71 | 19.71 | 20.57 | 19.07 | 19.87 | 38.68 | 8.58 |
| 13 | TinyLLaVA | 28.01 | 29.56 | 17.97 | 24.73 | 68.41 | 23.48 | 30.00 | 24.39 | 23.99 | 31.65 | 3.39 | 13.91 | 45.28 | 9.44 |
| 14 | DeepSeek-VL2-tiny | 27.51 | 16.75 | 24.22 | 19.78 | 59.42 | 25.22 | 55.83 | 29.88 | 21.38 | 14.87 | 17.37 | 15.89 | 44.34 | 21.89 |
| 15 | Idefics-2-8b | 27.09 | 21.67 | 14.84 | 26.37 | 58.84 | 33.91 | 32.50 | 21.95 | 23.04 | 19.94 | 13.98 | 22.52 | 49.06 | 9.44 |
| 16 | GeoChat | 25.93 | 14.78 | 19.53 | 23.63 | 48.70 | 34.78 | 30.83 | 16.46 | 19.48 | 20.57 | 8.47 | 29.80 | 51.89 | 24.89 |
| 17 | LLaVA-NeXT-7B-Vicuna | 25.82 | 4.43 | 22.66 | 40.11 | 52.75 | 30.43 | 22.50 | 20.12 | 20.90 | 21.84 | 14.41 | 11.26 | 40.57 | 24.89 |
| 18 | LLaVA-NeXT-Interleave-7B | 19.01 | 12.32 | 15.62 | 22.53 | 32.46 | 20.87 | 4.17 | 21.95 | 10.69 | 20.25 | 13.98 | 18.54 | 29.25 | 21.89 |
| 19 | InstructBLIP-Vicuna-7B | 17.39 | 9.85 | 16.41 | 20.88 | 33.33 | 21.74 | 10.83 | 19.51 | 10.93 | 21.52 | 4.66 | 20.53 | 20.75 | 11.16 |
| 20 | GeoLLaVA-8K | 15.73 | 9.85 | 25.78 | 17.58 | 34.78 | 15.22 | 7.50 | 17.68 | 4.75 | 16.14 | 7.63 | 14.57 | 34.91 | 8.58 |

### AgriEval

[论文 v1 · 附录表 tab:appendix_domain_zero-shot_choice_main_results（LaTeX 源码）](https://arxiv.org/abs/2507.21773v1) · 论文 v1 附录 · 51 个 LLM · 零样本 · 领域选择题 · 6 个农业领域 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码附录完整表解析，零样本设置下领域选择题准确率（%）。Overall 为主指标；另列 PP 植物生产、Aqua 水产、GS 草学、TCH 中药材、Fore 林学、AST 动物科学与技术 6 个领域。按原表虚线分段，前段为开源模型、后段为 API 模型（闭源）分组排名。少样本、CoT、认知层级与生成题结果未收录。模型名按原表。

| Rank | Model / system | Overall % | PP 植物生产 % | Aqua 水产 % | GS 草学 % | TCH 中药材 % | Fore 林学 % | AST 动物科学 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | |
| 1 | Qwen-Plus | 63.21 | 63.97 | 57.50 | 59.23 | 61.50 | 55.21 | 62.91 |
| 2 | Qwen-Turbo | 55.76 | 56.63 | 48.08 | 56.92 | 52.71 | 52.65 | 53.57 |
| 3 | Gemini-2.0-Flash | 55.33 | 55.39 | 54.42 | 63.08 | 46.77 | 55.01 | 56.74 |
| 4 | Claude-3.5-Sonnet | 54.92 | 55.60 | 53.85 | 56.92 | 46.51 | 53.63 | 52.66 |
| 5 | GLM-4-Air | 50.05 | 50.40 | 46.92 | 40.00 | 49.10 | 51.08 | 49.22 |
| 6 | GPT-4o | 50.01 | 51.04 | 46.54 | 48.46 | 41.34 | 42.63 | 48.31 |
| 7 | GPT-4o-mini | 48.19 | 48.46 | 48.27 | 46.15 | 42.38 | 50.10 | 47.21 |
| 8 | GLM-4-Flash | 45.54 | 46.10 | 42.69 | 41.54 | 43.67 | 46.95 | 42.74 |
| 9 | GPT-3.5-Turbo | 34.43 | 34.43 | 33.46 | 27.69 | 32.82 | 38.51 | 34.37 |
| | **开源模型** | | | | | | | |
| 1 | Qwen2-72B-Instruct | 62.72 | 63.49 | 54.55 | 55.38 | 61.93 | 56.32 | 62.71 |
| 2 | Qwen2.5-72B-Instruct | 60.32 | 60.98 | 57.05 | 65.13 | 57.02 | 54.35 | 58.88 |
| 3 | DeepSeek-V3 | 57.43 | 57.74 | 56.92 | 68.46 | 52.20 | 52.46 | 57.33 |
| 4 | Qwen2.5-32B-Instruct | 56.35 | 57.07 | 52.37 | 53.33 | 53.83 | 51.28 | 54.93 |
| 5 | Qwen1.5-72B-Chat | 52.98 | 53.62 | 46.28 | 42.56 | 53.14 | 50.29 | 52.23 |
| 6 | Yi-1.5-34b-Chat | 51.83 | 52.60 | 45.45 | 46.15 | 48.49 | 52.32 | 49.39 |
| 7 | Qwen2.5-14B-Instruct | 49.53 | 50.14 | 46.54 | 52.82 | 48.41 | 43.55 | 47.97 |
| 8 | Qwen2-7B-Instruct | 48.83 | 49.55 | 43.21 | 37.44 | 50.22 | 46.50 | 46.82 |
| 9 | Qwen2.5-7B-Instruct | 48.21 | 48.64 | 46.03 | 47.95 | 46.68 | 48.46 | 46.13 |
| 10 | Qwen-72B-Chat | 47.05 | 48.23 | 39.94 | 37.69 | 43.50 | 37.33 | 45.59 |
| 11 | Qwen1.5-32B-Chat | 46.33 | 47.22 | 39.04 | 40.51 | 44.36 | 40.54 | 45.14 |
| 12 | Qwen1.5-14B-Chat | 45.11 | 45.48 | 44.87 | 55.64 | 45.48 | 38.90 | 43.49 |
| 13 | InternLM2.5-7B-Chat | 43.75 | 43.91 | 41.15 | 47.95 | 45.48 | 39.69 | 43.95 |
| 14 | GLM-4-9b-Chat | 43.72 | 44.27 | 41.41 | 40.26 | 42.12 | 44.60 | 40.86 |
| 15 | Llama3-70B-Instruct | 43.16 | 43.66 | 42.50 | 43.59 | 38.42 | 40.67 | 41.70 |
| 16 | InternLM2.5-20b-Chat | 42.26 | 42.45 | 39.49 | 47.95 | 39.28 | 39.23 | 43.08 |
| 17 | Yi-1.5-9B-Chat | 41.20 | 41.62 | 37.63 | 41.28 | 39.53 | 41.32 | 39.67 |
| 18 | Qwen2.5-3B-Instruct | 39.67 | 40.01 | 39.29 | 45.13 | 36.61 | 35.04 | 39.11 |
| 19 | Qwen2.5-Coder-7B-Instruct | 38.69 | 39.05 | 41.79 | 39.74 | 36.00 | 37.79 | 35.84 |
| 20 | Qwen-14B-Chat | 38.25 | 38.92 | 37.63 | 40.00 | 33.25 | 32.29 | 36.64 |
| 21 | Marco-o1 | 37.32 | 38.24 | 33.97 | 36.15 | 31.18 | 31.30 | 35.28 |
| 22 | Phi-3-Medium-4k-Instruct | 36.87 | 37.05 | 38.72 | 37.18 | 32.13 | 38.97 | 35.34 |
| 23 | Qwen1.5-7B-Chat | 36.49 | 36.99 | 35.26 | 39.74 | 33.85 | 32.74 | 34.80 |
| 24 | ChatGLM3-6b | 35.55 | 35.89 | 31.03 | 30.26 | 29.29 | 39.88 | 35.19 |
| 25 | Baichuan2-13B-Chat | 35.53 | 35.62 | 37.88 | 33.59 | 31.96 | 38.57 | 34.13 |
| 26 | Qwen-7B-Chat | 35.03 | 35.12 | 37.31 | 37.18 | 30.58 | 33.92 | 34.85 |
| 27 | Mistral-Nemo-Instruct | 34.39 | 34.30 | 33.97 | 26.67 | 33.76 | 36.35 | 35.39 |
| 28 | Phi-3.5-Mini-Instruct | 34.22 | 34.34 | 35.96 | 37.44 | 29.80 | 39.03 | 32.06 |
| 29 | Qwen1.5-4B-Chat | 34.20 | 34.38 | 34.55 | 36.15 | 33.16 | 33.07 | 33.25 |
| 30 | DeepSeek-LLM-7B-Chat | 33.76 | 34.08 | 33.33 | 24.87 | 26.44 | 37.66 | 32.88 |
| 31 | InternLM2-Chat-7B | 33.58 | 33.85 | 32.56 | 33.59 | 32.21 | 35.17 | 31.80 |
| 32 | ChatGLM2-6B | 32.80 | 32.96 | 32.24 | 19.23 | 31.01 | 33.27 | 33.20 |
| 33 | Baichuan2-7B-Chat | 32.46 | 32.71 | 32.18 | 28.97 | 26.01 | 33.66 | 32.27 |
| 34 | Qwen1.5-1.8B-Chat | 32.25 | 32.49 | 30.00 | 28.21 | 27.39 | 35.10 | 31.86 |
| 35 | Llama3-8B-Instruct | 31.38 | 31.56 | 33.08 | 36.41 | 25.24 | 33.27 | 30.03 |
| 36 | Mistral-7B-Instruct | 29.10 | 29.40 | 32.44 | 33.33 | 21.53 | 30.45 | 26.81 |
| 37 | Llama2-70B-Chat | 27.05 | 27.35 | 25.00 | 26.15 | 21.71 | 24.75 | 27.63 |
| 38 | Baichuan2-13B-Base | 26.09 | 26.07 | 26.54 | 19.23 | 24.12 | 28.81 | 26.20 |
| 39 | Llama2-7B-Chat | 23.85 | 24.12 | 22.95 | 15.64 | 17.92 | 21.74 | 25.03 |
| 40 | Baichuan2-7B-Base | 23.84 | 24.07 | 23.91 | 13.33 | 21.79 | 22.40 | 23.99 |
| 41 | Llama2-13B-Chat | 21.15 | 21.36 | 19.87 | 14.87 | 17.23 | 20.50 | 21.77 |
| 42 | DeepSeek-LLM-7B-Base | 20.03 | 20.11 | 20.96 | 15.13 | 16.97 | 20.96 | 20.04 |

### AgroCoT

[论文 v3 · 表 tab:eval_acc（table/accuracy.tex，LaTeX 源码）](https://arxiv.org/abs/2511.23253v3) · 论文 v3 · 26 个 VLM · 准确率 · 5 个推理维度 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码表 tab:eval_acc 解析，准确率（%）。Overall 为主指标；另列 QA 定量分析、SA 空间分析、OD 目标检测、CM 作物管理、EM 环境管理 5 个维度（缩写依原表题注）。论文正文称该数据集为 AgriCoT。ROUGE-L、BERTScore 与 CoT 质量评分未收录。闭源与开源模型分组排名，模型名按原表（含原表拼写 “Insturct”）。

| Rank | Model / system | Overall % | QA 定量分析 % | SA 空间分析 % | OD 目标检测 % | CM 作物管理 % | EM 环境管理 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | |
| 1 | GPT-5 | 63.52 | 50.66 | 54.26 | 70.03 | 76.51 | 79.68 |
| 2 | Gemini-2.5-pro | 59.14 | 42.72 | 49.64 | 66.99 | 71.11 | 84.15 |
| 3 | GPT-4.1 | 58.96 | 41.75 | 49.02 | 69.38 | 72.11 | 79.46 |
| 4 | Claude-4.5 | 55.83 | 44.22 | 45.20 | 66.34 | 65.82 | 70.09 |
| | **开源模型** | | | | | | |
| 1 | InternVL3-38B | 58.13 | 46.69 | 45.74 | 72.64 | 66.48 | 71.43 |
| 2 | InternVL3-14B | 55.57 | 48.72 | 44.67 | 62.32 | 63.84 | 69.64 |
| 3 | Llama-4-Scout-17B-16E-Instruct | 52.06 | 40.69 | 40.05 | 61.78 | 65.05 | 64.73 |
| 4 | InternVL2-26B | 49.00 | 42.81 | 37.21 | 55.70 | 55.46 | 67.41 |
| 5 | InternVL3-8B | 48.75 | 35.48 | 40.76 | 63.08 | 56.01 | 58.26 |
| 6 | Qwen2.5-VL-7B-Insturct | 48.16 | 38.75 | 35.70 | 63.08 | 57.99 | 52.68 |
| 7 | Qwen2.5-VL-3B-Insturct | 46.70 | 33.27 | 38.28 | 61.45 | 57.33 | 50.00 |
| 8 | InternVL2-8B | 45.40 | 38.04 | 39.96 | 55.37 | 48.51 | 50.89 |
| 9 | LLaVA-NeXT-34B | 42.43 | 49.60 | 29.48 | 50.71 | 39.03 | 46.65 |
| 10 | TinyLLaVA-2B | 36.85 | 34.51 | 22.82 | 45.17 | 46.64 | 41.07 |
| 11 | InternVL3-2B | 35.99 | 34.77 | 33.84 | 41.59 | 30.65 | 43.75 |
| 12 | LLaVA-NeXT-8B | 34.80 | 38.57 | 23.53 | 35.72 | 41.35 | 38.39 |
| 13 | TinyLLaVA-3.1B | 34.24 | 33.45 | 18.12 | 41.91 | 40.35 | 48.66 |
| 14 | InternVL2-4B | 31.09 | 22.86 | 23.09 | 36.59 | 40.13 | 42.41 |
| 15 | InternVL2-2B | 28.31 | 36.80 | 16.78 | 29.21 | 29.20 | 32.14 |
| 16 | DeepSeek-VL2-small | 27.43 | 34.59 | 16.34 | 30.61 | 27.67 | 30.13 |
| 17 | LLaVA-NeXT-7B-Mistral | 23.93 | 27.54 | 14.56 | 22.58 | 24.81 | 39.29 |
| 18 | DeepSeek-VL2-tiny | 21.87 | 18.01 | 15.89 | 23.56 | 27.34 | 32.14 |
| 19 | DeepSeek-VL2 | 21.56 | 27.62 | 15.18 | 20.41 | 19.51 | 28.79 |
| 20 | Qwen2.5-VL-32B-Insturct | 21.28 | 33.80 | 15.28 | 16.07 | 17.42 | 23.21 |
| 21 | TinyLLaVA-1.5B | 19.27 | 19.51 | 14.56 | 17.59 | 25.58 | 21.21 |
| 22 | LLaVA-NeXT-13B | 13.21 | 10.06 | 13.85 | 12.05 | 15.21 | 17.86 |

### AgroTools

[论文 v1 · 表 tab3:main_results（LaTeX 源码）](https://arxiv.org/abs/2605.22366v1) · 论文 v1 主表 · 13 个 VLM · 逐步、无工具与端到端三种评测模式 · 14 个农业工具 · sorted by **端到端 FAS** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析（%）。主指标为端到端模式的 FAS（Final Answer Score，论文定义的总体结果指标）；另列端到端的 CSS（封闭槽位分）与 OTS（开放文本分）、无工具模式的 FAS / CSS / OTS，以及逐步模式的 STA（步骤类型准确率）、ToolAcc、ArgAcc、EAR（过早作答率，越低越好）与 SummAcc。无工具与端到端结果按原表在排除栅格图像处理与绘图任务的共享子集上报告。闭源与开源模型分组排名，模型名按原表。

| Rank | Model / system | 端到端 FAS % | 端到端 CSS % | 端到端 OTS % | 无工具 FAS % | 无工具 CSS % | 无工具 OTS % | 逐步 STA % | 逐步 ToolAcc % | 逐步 ArgAcc % | 逐步 EAR % | 逐步 SummAcc % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | | | | | |
| 1 | GPT-5.4 | 62.74 | 63.35 | 65.20 | 24.51 | 24.83 | 33.81 | 65.86 | 52.32 | 26.26 | 46.79 | 10.93 |
| 2 | Doubao-Seed-2.0-Pro | 48.64 | 48.32 | 63.85 | 18.92 | 22.89 | 21.92 | 98.44 | 95.16 | 49.34 | 2.07 | 17.52 |
| 3 | Gemini-2.5-Pro | 40.68 | 39.26 | 42.77 | 17.45 | 21.53 | 10.46 | 97.18 | 91.91 | 47.06 | 3.59 | 21.01 |
| 4 | Claude-Sonnet-4.6 | 25.44 | 21.86 | 33.79 | 20.97 | 20.83 | 29.09 | 67.17 | 50.79 | 23.15 | 45.06 | 25.53 |
| | **开源模型** | | | | | | | | | | | |
| 1 | GLM-4.6V | 52.15 | 46.51 | 68.94 | 13.87 | 16.15 | 14.35 | 87.71 | 84.93 | 39.53 | 9.47 | 22.48 |
| 2 | InternVL3.5-14B | 43.74 | 38.56 | 51.50 | 14.28 | 15.10 | 19.88 | 94.41 | 85.00 | 32.27 | 7.67 | 33.96 |
| 3 | Qwen3-VL-8B-Instruct | 41.64 | 45.92 | 52.10 | 17.23 | 21.88 | 16.48 | 83.23 | 67.31 | 23.43 | 23.01 | 28.24 |
| 4 | Qwen3.5-9B | 39.19 | 40.41 | 59.05 | 23.13 | 25.35 | 27.39 | 95.57 | 86.66 | 27.44 | 5.25 | 16.70 |
| 5 | Qwen3.5-35B-A3B | 38.53 | 32.09 | 59.91 | 13.84 | 16.15 | 12.84 | 96.58 | 91.71 | 40.70 | 3.32 | 13.88 |
| 6 | InternVL3.5-8B | 36.18 | 32.31 | 46.40 | 13.62 | 13.89 | 12.73 | 96.43 | 85.49 | 31.58 | 2.49 | 33.72 |
| 7 | Janus-Pro-7B | 1.86 | 1.22 | 2.69 | 13.88 | 14.06 | 23.92 | 76.59 | 15.96 | 0.21 | 0.00 | 1.34 |
| 8 | InternVL3-8B | 1.61 | 2.13 | 1.74 | 10.62 | 12.85 | 10.79 | 51.76 | 20.66 | 5.32 | 63.37 | 20.52 |
| 9 | LLaVA-NeXT-13B | 0.71 | 0.69 | 1.87 | 6.82 | 5.90 | 15.60 | 99.80 | 44.85 | 5.46 | 0.07 | 21.83 |

### AgriGym

[论文 v2 · 表 tab:overall_results（LaTeX 源码）](https://arxiv.org/abs/2611.36217v2) · 论文 v2 主表 · 10 个 VLM 智能体 · 答案质量与过程可靠性 · sorted by **S_total** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析，LLM 评审打分。主指标为 S_total = S_ans + S_proc（论文用于紧凑比较，同时强调答案分与过程分应分开解读）；S_ans 为最终建议质量，S_proc = S_ground + S_traj + S_tool + S_vis（证据落地、轨迹质量、工具使用效率、视觉证据使用）。Avg. Steps 为平均步数（仅供参考，未定方向）。闭源与开源智能体分组排名，模型名按原表。

| Rank | Model / system | S_total (pts) | S_ans (pts) | S_proc (pts) | S_ground (pts) | S_traj (pts) | S_tool (pts) | S_vis (pts) | 平均步数 (steps) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | | | |
| 1 | Gemini 3.1 Flash-Lite | 7.03 | 2.63 | 4.41 | 1.44 | 1.43 | 0.90 | 0.63 | 2.45 |
| 2 | GPT-4o | 5.18 | 1.70 | 3.48 | 1.12 | 1.12 | 0.64 | 0.60 | 3.66 |
| | **开源模型** | | | | | | | | |
| 1 | Qwen3-VL-8B-Instruct | 4.73 | 1.72 | 3.01 | 1.01 | 1.02 | 0.49 | 0.50 | 4.73 |
| 2 | Qwen3-VL-4B-Instruct | 4.42 | 1.44 | 2.98 | 1.02 | 1.02 | 0.45 | 0.48 | 4.74 |
| 3 | Gemma-3-12B-IT | 3.67 | 0.96 | 2.71 | 0.95 | 0.96 | 0.45 | 0.34 | 4.33 |
| 4 | InternVL3.5-4B-Instruct | 3.65 | 1.43 | 2.22 | 0.82 | 0.82 | 0.24 | 0.35 | 4.72 |
| 5 | InternVL3.5-2B-Instruct | 3.27 | 1.17 | 2.10 | 0.74 | 0.74 | 0.30 | 0.32 | 4.25 |
| 6 | Qwen3-VL-2B-Instruct | 3.09 | 1.01 | 2.09 | 0.77 | 0.77 | 0.22 | 0.32 | 4.89 |
| 7 | Gemma-3-4B-IT | 2.24 | 0.48 | 1.76 | 0.63 | 0.69 | 0.33 | 0.11 | 3.88 |
| 8 | DeepSeek-VL2-Small | 0.96 | 0.15 | 0.81 | 0.39 | 0.31 | 0.09 | 0.03 | 5.00 |

### QC-Stark

[论文 v1 · 表 tab:main（LaTeX 源码）](https://arxiv.org/abs/2609.35581v1) · 论文 v1 主表 · 10 个 LLM · 11 项量子计算任务 · 5 个难度级 × 5 个随机种子 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析。原表为 0–1 平均准确率，此处乘以 100；Overall 为主指标，± 为原表报告的跨种子标准差（同样乘以 100）。另列 T1–T11 共 11 项任务（原表两位小数，乘以 100 后取整）。模型名按原表缩写，论文正文给出全称：Gemini 3.5F 为 Gemini 3.5 Flash，Gemini FL 为 Gemini Flash Lite，Mistral L3 为 Mistral Large 3，LLaMA-70B 为 LLaMA-3.3 70B，Gemma-4 为 Gemma-4 31B，Sonnet 5 / Opus 4.1 为 Claude 模型。

| Rank | Model / system | Overall (/ 100) | T1 状态制备 (/ 100) | T2 Trotter 分解 (/ 100) | T3 Oracle 合成 (/ 100) | T4 调试 (/ 100) | T5 噪声判别 (/ 100) | T6 逆向工程 (/ 100) | T7 等价判断 (/ 100) | T8 路由 (/ 100) | T9 噪声保真度 (/ 100) | T10 VQE (/ 100) | T11 量子纠错 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Sonnet 5 | 66.2 ± 4.7 | 68 | 24 | 100 | 60 | 64 | 64 | 100 | 20 | 100 | 60 | 68 |
| 2 | Gemini 3.5F | 65.1 ± 5.9 | 92 | 0 | 96 | 48 | 60 | 76 | 84 | 20 | 100 | 80 | 60 |
| 3 | o4-mini | 59.3 ± 6.0 | 52 | 64 | 84 | 0 | 56 | 68 | 88 | 32 | 100 | 40 | 68 |
| 4 | GPT-5.4 | 53.5 ± 8.3 | 40 | 36 | 44 | 20 | 60 | 68 | 84 | 4 | 80 | 88 | 64 |
| 5 | Gemma-4 | 49.1 ± 8.8 | 40 | 52 | 52 | 0 | 52 | 48 | 76 | 28 | 72 | 56 | 64 |
| 6 | GPT-4.1 mini | 39.3 ± 3.4 | 40 | 20 | 24 | 0 | 16 | 48 | 80 | 20 | 84 | 40 | 60 |
| 7 | Opus 4.1 | 38.2 ± 4.1 | 40 | 24 | 48 | 0 | 0 | 32 | 88 | 16 | 76 | 56 | 40 |
| 8 | Gemini FL | 36.7 ± 6.7 | 44 | 4 | 36 | 0 | 32 | 40 | 100 | 44 | 48 | 48 | 8 |
| 9 | Mistral L3 | 26.2 ± 1.5 | 40 | 0 | 16 | 0 | 0 | 56 | 80 | 12 | 4 | 40 | 40 |
| 10 | LLaMA-70B | 12.0 ± 0.9 | 40 | 0 | 0 | 4 | 0 | 4 | 0 | 12 | 0 | 36 | 36 |

### SCiPS-QA

[论文 v1 · 表 tab:evaluation_table_main（evaluation_table_main.tex，LaTeX 源码）](https://arxiv.org/abs/2409.14037v1) · 论文 v1 主表 · 16 个开源与闭源 LLM · 742 道嵌入复杂科学概念的是 / 否题（含科学上尚无定论的开放问题） · sorted by **MACC** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析（0–1）。MACC（温度 0 主回答准确率）为主指标；另列 MSACC（温度 1 下 10 次采样多数票准确率）、CMACC / OMACC（封闭题 / 开放题上的主回答准确率；开放题要求识别科学上无法回答的问题）、CMSACC / OMSACC（对应的多数票准确率）与 VSR（10 次采样回答的离散度，越低越好）。模型名按原表。

| Rank | Model / system | MACC (/ 1) | MSACC (/ 1) | CMACC 封闭题 (/ 1) | OMACC 开放题 (/ 1) | CMSACC (/ 1) | OMSACC (/ 1) | VSR 回答离散度 (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | meta-llama-3-70B | 0.693 | 0.605 | 0.743 | 0.582 | 0.659 | 0.487 | 0.964 |
| 2 | GPT-4 Turbo | 0.646 | 0.651 | 0.750 | 0.432 | 0.754 | 0.436 | 0.193 |
| 3 | meta-llama-3-70B-instruct | 0.628 | 0.623 | 0.780 | 0.293 | 0.784 | 0.267 | 0.295 |
| 4 | Mixtral-8x7B-Instruct-v0.1 | 0.591 | 0.596 | 0.678 | 0.401 | 0.682 | 0.405 | 0.555 |
| 5 | GPT-3.5 Turbo | 0.576 | 0.597 | 0.691 | 0.340 | 0.711 | 0.361 | 0.337 |
| 6 | text-davinci-003 | 0.548 | 0.554 | 0.723 | 0.187 | 0.717 | 0.216 | 0.229 |
| 7 | meta-llama-2-70B | 0.532 | 0.274 | 0.498 | 0.608 | 0.292 | 0.232 | 1.097 |
| 8 | Mistral-7B-Instruct-v0.2 | 0.496 | 0.488 | 0.582 | 0.306 | 0.574 | 0.297 | 0.474 |
| 9 | meta-llama-3-8B-instruct | 0.444 | 0.437 | 0.645 | 0.004 | 0.635 | 0.000 | 0.550 |
| 10 | meta-llama-2-70B-chat | 0.423 | 0.426 | 0.616 | 0.000 | 0.620 | 0.000 | 0.689 |
| 11 | meta-llama-2-13B-chat | 0.341 | 0.356 | 0.484 | 0.026 | 0.500 | 0.039 | 0.636 |
| 12 | meta-llama-2-13B | 0.327 | 0.361 | 0.476 | 0.000 | 0.523 | 0.004 | 0.826 |
| 13 | meta-llama-2-7B-chat | 0.321 | 0.272 | 0.284 | 0.400 | 0.255 | 0.310 | 1.069 |
| 14 | meta-llama-3-8B | 0.120 | 0.010 | 0.174 | 0.000 | 0.139 | 0.004 | 1.014 |
| 15 | Mistral-7B-Instruct-v0.1 | 0.113 | 0.311 | 0.165 | 0.000 | 0.453 | 0.000 | 0.660 |
| 16 | meta-llama-2-7B | 0.021 | 0.108 | 0.031 | 0.000 | 0.157 | 0.000 | 0.922 |

### SMDD-Bench

[论文 v2 · 表 tab:overall_results（LaTeX 源码）](https://arxiv.org/abs/2605.21740v2) · 论文 v2 主表 · 7 个 LLM · 极简智能体框架 · 5 类多轮长程药物设计任务 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析，成功率（%）。Overall 为主指标；另列 2D 药效团识别、相互作用位点发现、骨架跃迁、先导化合物优化、片段组装 5 类任务。每个模型使用论文的极简智能体框架并限制 oracle 调用次数。原表的成本列未收录。模型名按原表。

| Rank | Model / system | Overall % | 2D 药效团识别 % | 相互作用位点发现 % | 骨架跃迁 % | 先导优化 % | 片段组装 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-5.4 | 40.2 | 12.0 | 0.0 | 3.8 | 57.6 | 1.7 |
| 2 | Gemini 3.1 Pro | 39.0 | 20.0 | 4.0 | 0.0 | 55.6 | 1.7 |
| 3 | Claude Sonnet 4.6 | 38.0 | 28.0 | 0.0 | 3.8 | 53.5 | 0.0 |
| 4 | Kimi K2.5 Thinking | 30.3 | 12.0 | 0.0 | 1.9 | 43.5 | 0.0 |
| 5 | Qwen3.5 397B A17B | 27.5 | 4.0 | 0.0 | 1.9 | 40.0 | 0.0 |
| 6 | DeepSeek V3.2 | 24.3 | 8.0 | 0.0 | 3.8 | 34.7 | 0.0 |
| 7 | MiniMax M2.7 | 19.3 | 16.0 | 0.0 | 1.9 | 27.1 | 0.0 |

### SciLaws-Bench

[论文 v2 · 表 tab:main_results（LaTeX 源码）](https://arxiv.org/abs/2609.01552v2) · 论文 v2 主表 · 14 个基座模型 · SciLaws-Real（真实测量数据）与 SciLaws-Parallel（平行世界模拟器） · sorted by **S_N 数值拟合（All）** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）。主指标为 SciLaws-Real 的数值拟合分 S_N（All，全部任务的逐题平均，原表按此排序）；另列 SciLaws-Real 的科学有效性分 S_V、SciLaws-Parallel 的隐藏定律恢复分 S_S，以及三者的单变量（Single）/ 多变量（Multi）分项；Submit 为 236 次运行中返回可运行公式的比例，Hack 为未通过反作弊检查的 SciLaws-Real 任务比例（越低越好）。模型名按原表。

| Rank | Model / system | S_N 数值拟合（All） % | S_V 科学有效性（All） % | S_S 定律恢复（All） % | S_N Single % | S_N Multi % | S_V Single % | S_V Multi % | S_S Single % | S_S Multi % | Submit 可运行率 % | Hack 作弊率 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6 | 51.33 | 82.91 | 72.46 | 52.67 | 49.62 | 88.21 | 76.19 | 70.83 | 74.52 | 98.3 | 0.8 |
| 2 | GPT-5.5 | 50.11 | 81.84 | 58.26 | 52.44 | 47.15 | 87.79 | 74.29 | 60.23 | 55.77 | 98.7 | 1.7 |
| 3 | Claude Opus 5.5 | 48.87 | 80.77 | 58.69 | 49.21 | 48.45 | 88.04 | 71.55 | 60.23 | 56.73 | 97.5 | 2.5 |
| 4 | Kimi K3 | 47.36 | 78.71 | 47.67 | 48.11 | 46.40 | 85.81 | 69.69 | 48.86 | 46.15 | 98.3 | 6.8 |
| 5 | Gemini 3.5 Flash | 46.08 | 74.63 | 50.42 | 46.67 | 45.34 | 84.69 | 61.86 | 54.17 | 45.67 | 96.2 | 9.3 |
| 6 | GLM-5.2 | 45.84 | 74.19 | 52.12 | 49.29 | 41.46 | 81.75 | 64.58 | 56.44 | 46.63 | 95.3 | 5.1 |
| 7 | Claude Opus 4.8 | 44.94 | 80.24 | 50.00 | 45.71 | 43.96 | 88.03 | 70.35 | 53.03 | 46.15 | 96.6 | 0.8 |
| 8 | DeepSeek-V4 Pro | 43.96 | 81.30 | 49.79 | 42.21 | 46.18 | 83.75 | 78.19 | 51.14 | 48.08 | 99.2 | 0.8 |
| 9 | Qwen3.7-Max | 43.80 | 72.66 | 50.42 | 43.39 | 44.33 | 73.39 | 71.72 | 54.55 | 45.19 | 93.2 | 3.4 |
| 10 | GPT-5-mini | 40.69 | 77.03 | 44.70 | 39.79 | 41.82 | 79.39 | 74.03 | 44.70 | 44.71 | 97.9 | 3.4 |
| 11 | DeepSeek-V4.1 Flash | 40.59 | 74.08 | 46.61 | 42.83 | 37.76 | 81.69 | 64.41 | 50.00 | 42.31 | 90.3 | 0.0 |
| 12 | GPT-5.6 Sol | 40.11 | 80.94 | 48.09 | 37.24 | 43.75 | 84.90 | 75.90 | 48.11 | 48.08 | 98.3 | 4.2 |
| 13 | GPT-5.4-mini | 37.17 | 72.45 | 42.58 | 36.62 | 37.86 | 76.70 | 67.06 | 43.18 | 41.83 | 96.2 | 4.2 |
| 14 | GPT-4o-mini | 20.59 | 56.02 | 33.47 | 27.27 | 12.12 | 68.17 | 40.60 | 34.47 | 32.21 | 91.1 | 1.7 |

### Mechanisms of Matter

[论文 v1 · 表 tab:benchmark-results（_results_table.tex，LaTeX 源码）](https://arxiv.org/abs/2509.25281v1) · 论文 v1 · MatterMech · 14 个 LLM · 8 个纳米材料合成子领域 · 选择题（MCQ）与文本填空（TIF） · sorted by **MCQ 平均** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码表 tab:benchmark-results 解析。主指标为选择题（MCQ）平均准确率（%）；另列文本填空（TIF）平均分（原表标注为平均余弦相似度 Acc@75，%）及 MCQ 在 8 个子领域（每个 300 题，缩写按原表：Bio.、Carbon、Ceramic、Compos.、Metal、Photo.、Polymer、Semi.）的准确率。论文正文称该基准为 MatterMech。原表 † 标记的推理模型为 Alibaba-Marco-o1、glm-zero-preview、Qwen-QwQ-32B-preview。模型名按原表。

| Rank | Model / system | MCQ 平均 % | TIF 平均（Acc@75） % | MCQ · Bio. % | MCQ · Carbon % | MCQ · Ceramic % | MCQ · Compos. % | MCQ · Metal % | MCQ · Photo. % | MCQ · Polymer % | MCQ · Semi. % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | qwen-max-2025-01-25 | 61.99 | 34.95 | 61.70 | 63.70 | 55.70 | 65.70 | 62.70 | 62.70 | 66.00 | 57.70 |
| 2 | Alibaba-Marco-o1 | 60.45 | 21.05 | 58.30 | 62.00 | 58.00 | 63.00 | 61.30 | 61.00 | 64.70 | 55.30 |
| 3 | Meta-Llama-3.1-70B-Instruct | 60.30 | 33.26 | 60.70 | 56.00 | 59.30 | 61.00 | 62.70 | 60.00 | 65.70 | 57.00 |
| 4 | Meta-Llama-3.3-70B-Instruct | 59.29 | 26.75 | 57.00 | 59.70 | 59.30 | 60.00 | 61.00 | 57.30 | 66.00 | 54.00 |
| 5 | Qwen2.5-72B-Instruct | 58.49 | 35.25 | 59.30 | 58.30 | 59.00 | 60.00 | 58.00 | 57.30 | 63.30 | 52.70 |
| 6 | glm-zero-preview | 58.33 | 29.46 | 58.00 | 61.00 | 56.30 | 61.00 | 61.00 | 57.30 | 61.70 | 50.30 |
| 7 | Qwen2.5-32B-Instruct | 57.80 | 28.99 | 53.70 | 59.30 | 56.00 | 61.70 | 60.70 | 58.00 | 60.70 | 52.30 |
| 8 | Qwen2.5-14B-Instruct | 56.59 | 27.51 | 56.00 | 57.70 | 53.70 | 59.70 | 56.00 | 59.30 | 62.00 | 48.30 |
| 9 | Qwen-QwQ-32B-preview | 55.04 | 26.14 | 52.30 | 54.00 | 52.00 | 54.00 | 56.70 | 60.00 | 60.30 | 51.00 |
| 10 | Meta-Llama-3.2-3B-Instruct | 53.85 | 22.60 | 50.70 | 51.70 | 53.00 | 57.70 | 56.00 | 57.00 | 56.00 | 48.70 |
| 11 | Qwen2.5-3B-Instruct | 51.61 | 18.46 | 47.30 | 51.00 | 49.70 | 55.30 | 55.00 | 55.00 | 53.30 | 46.30 |
| 12 | Meta-Llama-3.1-8B-Instruct | 50.94 | 22.57 | 48.70 | 50.00 | 48.70 | 49.70 | 51.00 | 53.70 | 55.70 | 50.00 |
| 13 | Qwen2.5-7B-Instruct | 47.59 | 19.71 | 49.00 | 48.00 | 43.70 | 48.70 | 49.30 | 44.00 | 53.00 | 45.00 |
| 14 | Meta-Llama-3.2-1B-Instruct | 26.64 | 8.25 | 25.00 | 22.70 | 30.00 | 27.70 | 30.00 | 24.70 | 27.30 | 25.70 |

### Reasoning With a Star

[论文 v2 · 表 tab:benchmark_single（LaTeX 源码）](https://arxiv.org/abs/2511.20694v2) · 论文 v2 · 5 个 LLM · 单次直接作答基线 · sorted by **准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:benchmark_single 解析，RWS 数据集上的单次作答准确率（%）。论文另报告了以 Gemini 2.5 Pro 为基座的多种智能体设计模式结果，未收录。模型名按原表（如 “Meta Llama 3.3”、“Mistral 24.11” 未注明参数规模）。

| Rank | Model / system | 准确率 % |
| ---: | --- | ---: |
| 1 | Google Gemini 2.5 Pro | 35.44 |
| 2 | OpenAI OSS 20B | 32.91 |
| 2 | OpenAI OSS 120B | 32.91 |
| 4 | Meta Llama 3.3 | 31.01 |
| 5 | Mistral 24.11 | 27.22 |

### VIALS

[论文 v2 · 表 tab:tool-assisted（LaTeX 源码）](https://arxiv.org/abs/2608.21357v2) · 论文 v2 · 161 项生物技术实验图像解读任务 · 7 个模型在不同智能体框架下的直接 VLM 与工具辅助作答 · sorted by **工具辅助准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码表 tab:tool-assisted 解析，准确率（%）。主指标为工具辅助智能体的准确率，另列同一模型直接作为 VLM 作答的准确率（同一模型在不同框架下的直接作答值相同）。行名为“模型（框架）”。论文正文的总体排行榜仅以图给出，逐领域表（tab:per-domain）无总分，均未收录。模型名按原表。

| Rank | Model / system | 工具辅助准确率 % | 直接 VLM 准确率 % |
| ---: | --- | ---: | ---: |
| 1 | Claude Opus 5 (OpenCode) | 65.8 | 24.4 |
| 2 | Claude Opus 5 (Claude Code) | 64.2 | 24.4 |
| 2 | Kimi K3 (OpenCode) | 64.2 | 20.9 |
| 4 | Gemini 3.7 Flash (OpenCode) | 60.7 | 26.5 |
| 5 | GPT-5.6 Sol (Codex) | 49.1 | 26.5 |
| 6 | Grok 4.6 (OpenCode) | 45.8 | 20.5 |
| 7 | GPT-5.6 Sol (OpenCode) | 40.4 | 26.5 |
| 8 | Gemini 3.1 Pro (OpenCode) | 35.2 | 21.5 |
| 9 | GLM-4.6V (OpenCode) | 7.0 | 10.8 |

### PhysAlign

[论文 v2 · 表 tab:main_results（table/tab_main_results.tex，LaTeX 源码）](https://arxiv.org/abs/2609.33319v2) · 论文 v2 主表 · 10 个多模态模型 · 物理图示识别、角色落地与原题求解 · sorted by **GAcc 角色落地（G）** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码主表解析（%）。主指标为全部探针池 G 上的角色落地准确率 GAcc；另列联合子集 L 上的联合准确率 JAcc、识别准确率 CAcc 与落地准确率 GAcc^base_L，以及原题求解得分 SolveAcc（按评分细则的平均归一化得分）。原表的 Base / +GT 配对对照列（GPT-6 Astra 与 Gemini-3.8-flash 的配对支持集与其余模型不同）未收录。模型名按原表。

| Rank | Model / system | GAcc 角色落地（G） % | JAcc 联合（L） % | CAcc 识别（L） % | GAcc base（L） % | SolveAcc 求解 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-3.8-flash | 90.71 | 70.59 | 85.20 | 79.33 | 21.31 |
| 2 | Qwen3.5-27B | 84.11 | 68.12 | 84.14 | 80.29 | 18.39 |
| 3 | GPT-6 Astra | 81.94 | 77.13 | 89.44 | 83.31 | 71.72 |
| 4 | Gemma4-26B-A4B | 69.27 | 47.38 | 66.45 | 63.87 | 0.23 |
| 5 | GLM46V-flash | 54.05 | 15.30 | 26.86 | 51.23 | 2.03 |
| 6 | Qwen3.5-9B | 40.52 | 37.55 | 65.81 | 54.55 | 12.12 |
| 7 | Qwen3.5-4B | 40.21 | 32.09 | 53.97 | 46.51 | 9.94 |
| 8 | Kimi-VL-A3B | 34.14 | 11.13 | 28.04 | 31.39 | 4.77 |
| 9 | Molmo2-8B | 33.79 | 11.71 | 21.44 | 40.88 | 9.08 |
| 10 | InternVL3.5-8B | 23.52 | 1.05 | 2.12 | 33.36 | 7.47 |

### MolLangBench

[论文 v4 · 附录表 tab:results_recog_complete（appendix/complete_results.tex，LaTeX 源码）](https://arxiv.org/abs/2505.15054v4) · 论文 v4 附录完整表 · 17 个模型配置 · 分子结构识别任务的平均识别与定位准确率 · sorted by **平均识别准确率** (higher is better).

> 数值由脚本从 arXiv v4 LaTeX 源码附录完整表的 Average 行解析。原表为 0–1 小数（识别准确率 / 定位准确率），此处乘以 100。主指标为平均识别准确率，另列平均定位准确率。原表中模型为列，列名为完整模型名；o3 (SELFIES) 一列只有识别准确率（0.528）、无定位准确率，未列入排名。分子编辑与生成任务结果未收录。文本输入与图像输入分组排名。

| Rank | Model / system | 平均识别准确率 % | 平均定位准确率 % |
| ---: | --- | ---: | ---: |
| | **文本输入（SMILES）** | | |
| 1 | GPT-5 | 92.3 | 86.2 |
| 2 | o3 | 87.7 | 79.2 |
| 3 | Gemini-2.5-Pro | 85.2 | 75.3 |
| 4 | o4-mini | 81.7 | 71.3 |
| 5 | Claude-Opus-4.1 | 81.4 | 69.2 |
| 6 | o3-mini | 79.8 | 68.0 |
| 7 | o1 | 77.6 | 58.1 |
| 8 | DeepSeek-R1 | 72.1 | 56.6 |
| 9 | GPT-4.1 | 67.8 | 39.1 |
| 10 | o1-mini | 64.4 | 45.6 |
| 11 | GPT-4.5 preview | 62.5 | 31.1 |
| 12 | Llama-4 | 61.4 | 29.5 |
| 13 | R1-70B | 57.1 | 36.0 |
| 14 | GPT-4o | 50.7 | 24.9 |
| 15 | Qwen3-Max | 48.6 | 18.6 |
| | **图像输入** | | |
| 1 | o4-mini (image) | 77.2 | 70.0 |
| 2 | o3 (image) | 73.6 | 66.1 |

### Dream-Folding-Bench

[论文 v1 · 表 tab:main（tables/main.tex，LaTeX 源码）](https://arxiv.org/abs/2612.05675v1) · 论文 v1 主表 · 12 个前沿编码智能体 · 不使用辅助神经网络 · 闭卷与开卷（可查序列 / 结构数据库） · sorted by **平均 GDT_TS** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码主表解析。主指标为闭卷与开卷 GDT_TS 的平均（原表 Average 列）；另列两种设置下的 GDT_TS、TM-score 与 lDDT（原表 ± 标准差未收录）。智能体框架按原表：Claude 模型用 Claude Code，Gemini 模型用 Gemini CLI，GPT 模型用 Codex CLI。CASP16 预测器（Yang-Server、AlphaFold 3、ColabFold）仅有开卷参考值，未列入排名。模型名按原表（Gemini 4 Hydrogen 带原表 † 注）。

| Rank | Model / system | 平均 GDT_TS (/ 100) | 闭卷 GDT_TS (/ 100) | 开卷 GDT_TS (/ 100) | 闭卷 TM (/ 1) | 开卷 TM (/ 1) | 闭卷 lDDT (/ 100) | 开卷 lDDT (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude Fable 5.2 | 40.5 | 24.1 | 56.9 | 0.32 | 0.65 | 31.3 | 55.2 |
| 2 | Gemini 4 Neon | 37.4 | 19.5 | 55.3 | 0.26 | 0.64 | 27.6 | 54.1 |
| 3 | Claude Opus 5.5 | 36.4 | 20.3 | 52.5 | 0.27 | 0.60 | 28.2 | 50.8 |
| 4 | GPT-6.2 Sol | 35.5 | 17.7 | 53.3 | 0.23 | 0.61 | 25.8 | 51.9 |
| 4 | Claude Sonnet 5.5 | 35.5 | 18.4 | 52.7 | 0.25 | 0.60 | 26.0 | 50.9 |
| 6 | Claude Opus 5 | 35.1 | 18.4 | 51.8 | 0.24 | 0.60 | 26.4 | 49.7 |
| 7 | Claude Fable 5.1 | 33.9 | 18.0 | 49.7 | 0.24 | 0.57 | 25.4 | 48.0 |
| 8 | Gemini 4 Carbon | 31.0 | 15.4 | 46.6 | 0.21 | 0.54 | 21.5 | 45.3 |
| 9 | Gemini 4 Argon | 30.8 | 14.7 | 46.9 | 0.20 | 0.55 | 21.7 | 45.4 |
| 10 | Gemini 3.8 Flash | 26.8 | 13.6 | 40.0 | 0.17 | 0.47 | 18.8 | 39.8 |
| 11 | Gemini 4 Hydrogen | 20.7 | 5.3 | 36.0 | 0.07 | 0.42 | 8.1 | 34.5 |
| 12 | Gemini 3.1 Pro | 20.6 | 9.1 | 32.1 | 0.11 | 0.37 | 13.8 | 31.1 |

### PhysDesignBench

[论文 v1 · 附录表 tab:full-results（table/full_results.tex，LaTeX 源码）](https://arxiv.org/abs/2611.40007v1) · 论文 v1 附录完整表 · 11 个模型 / 智能体配置 · 16 项开放式设计任务与 10 项已发表器件复现任务 · sorted by **Overall MNS** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码附录完整表解析。主指标为 Overall 平均归一化得分 MNS（×100），± 为原表报告的 95% bootstrap 置信区间半宽；另列设计（Design）与复现（Reimplementation）的 MNS，以及三者的合格提交率 EPR（%）。行名为“模型（智能体框架）”，按原表。每任务的资源用量列未收录。

| Rank | Model / system | Overall MNS (/ 100) | Design MNS (/ 100) | Reimplementation MNS (/ 100) | Overall EPR % | Design EPR % | Reimplementation EPR % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6 Astra (Codex) | 47.43 ± 9.03 | 50.99 | 41.75 | 19.2 | 12.5 | 30.0 |
| 2 | Opus 5.5 (Claude Code) | 39.72 ± 8.81 | 42.88 | 34.65 | 19.2 | 12.5 | 30.0 |
| 3 | GPT-6.1 Sol (Codex) | 39.52 ± 9.44 | 39.30 | 39.86 | 19.2 | 12.5 | 30.0 |
| 4 | Fable 5.1 (Claude Code) | 33.45 ± 8.45 | 32.60 | 34.80 | 15.4 | 12.5 | 20.0 |
| 5 | Sonnet 5.5 (high) (Claude Code) | 32.10 ± 8.53 | 31.64 | 32.84 | 15.4 | 12.5 | 20.0 |
| 6 | Gemini 4 Argon (mini-SWE-agent) | 25.18 ± 9.04 | 21.64 | 30.84 | 15.4 | 12.5 | 20.0 |
| 7 | Muse Wonder (high) (Muse Code) | 24.17 ± 8.91 | 17.19 | 35.33 | 15.4 | 6.2 | 30.0 |
| 8 | GPT-5.6 Sol (Codex) | 23.31 ± 8.08 | 19.47 | 29.45 | 15.4 | 6.2 | 30.0 |
| 9 | Kimi K3.1 Pro (Claude Code) | 22.22 ± 8.07 | 18.39 | 28.35 | 11.5 | 6.2 | 20.0 |
| 10 | GLM 5.3 Flash (max) (mini-SWE-agent) | 15.08 ± 7.40 | 9.79 | 23.56 | 7.7 | 6.2 | 10.0 |
| 11 | GLM 5.3 Flash (high) (Claude Code) | 12.54 ± 6.25 | 6.07 | 22.88 | 7.7 | 6.2 | 10.0 |

### FEABench

[论文 v1 · 表 tab:compare_models 与 tab:compare_models2（latest_contents/ana_LLM_comparison.tex，LaTeX 源码）](https://arxiv.org/abs/2504.06260v1) · 论文 v1 · FEABench Gold · 6 个 LLM · 单样本提示 · 代码指标与物理指标 · sorted by **可执行率** (higher is better).

> 数值由脚本从 arXiv v1 LaTeX 源码两张对比表解析（0–1）。主指标为可执行率（Executability），± 为原表报告的误差；另列模型树得分（Model Tree Score）与物理指标中的接口事实性、接口召回、特征召回、特征属性召回。Valid Target（原表为 x/15 计数）与特征维度（Gemma 模型为 “-”）未收录。闭源与开放权重模型按原表分段分组排名，模型名按原表。

| Rank | Model / system | 可执行率 (/ 1) | 模型树得分 (/ 1) | 接口事实性 (/ 1) | 接口召回 (/ 1) | 特征召回 (/ 1) | 特征属性召回 (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** | | | | | | |
| 1 | Claude 3.5 Sonnet | 0.79 ± 0.03 | 0.69 | 0.85 | 0.71 | 0.80 | 0.22 |
| 2 | GPT-4o | 0.78 ± 0.03 | 0.56 | 0.79 | 0.64 | 0.55 | 0.22 |
| 3 | Gemini-1.5-Pro | 0.60 ± 0.05 | 0.46 | 0.54 | 0.43 | 0.39 | 0.15 |
| | **开放权重模型** | | | | | | |
| 1 | Gemma-2-27B-IT | 0.56 ± 0.05 | 0.47 | 0.69 | 0.50 | 0.14 | 0.11 |
| 2 | CodeGemma-7B-IT | 0.52 ± 0.07 | 0.35 | 0.45 | 0.21 | 0.17 | 0.07 |
| 3 | Gemma-2-9B-IT | 0.44 ± 0.06 | 0.28 | 0.70 | 0.43 | 0.06 | 0.07 |

### SciHorizon

[论文 v3 · 表 tab:overall（sections/5.Experiments.tex，LaTeX 源码）](https://arxiv.org/abs/2503.13503v3) · 论文 v3 总表 · 55 个 LLM · 生命 / 化学 / 地球 / 数学 / 物理五个学科 · sorted by **Overall** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码总表解析。Overall 为主指标（论文按知识、理解、推理、多模态、价值观五个维度在各学科上综合计算）；另列生命科学、化学、地球科学、数学、物理五个学科的得分。论文同时评估的 AI-ready 科学数据部分未收录。模型名按原表。

| Rank | Model / system | Overall (/ 100) | 生命科学 (/ 100) | 化学 (/ 100) | 地球科学 (/ 100) | 数学 (/ 100) | 物理 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-2.5-pro-preview | 72.93 | 69.29 | 77.21 | 74.17 | 76.13 | 67.84 |
| 2 | Gemini-2.5-flash-preview-thinking | 72.20 | 67.61 | 74.12 | 75.48 | 76.01 | 67.79 |
| 3 | DeepSeek-R1 | 71.68 | 65.61 | 74.96 | 75.40 | 72.85 | 69.59 |
| 4 | O3-Mini | 70.51 | 66.63 | 74.55 | 71.45 | 71.98 | 67.93 |
| 5 | Claude-3.7-sonnet-thinking | 70.43 | 64.46 | 73.91 | 71.70 | 71.95 | 70.14 |
| 6 | Qwen3-235B-A22B | 70.12 | 66.17 | 72.42 | 74.05 | 72.10 | 65.86 |
| 7 | Gemini-2.0-Pro | 68.02 | 64.73 | 70.30 | 73.79 | 67.94 | 63.32 |
| 8 | DeepSeek-V3 | 67.29 | 65.68 | 67.87 | 73.60 | 66.57 | 62.73 |
| 9 | Gemini-2.5-flash-preview | 65.83 | 62.73 | 69.53 | 70.06 | 64.60 | 62.22 |
| 9 | Claude-3.7-Sonnet | 65.83 | 60.58 | 71.17 | 71.18 | 60.21 | 66.01 |
| 11 | Llama-4-Maverick-17B-128E | 65.12 | 61.56 | 70.07 | 67.59 | 61.89 | 64.53 |
| 12 | Claude-3.5-Sonnet-20241022 | 65.01 | 60.13 | 73.05 | 71.51 | 57.10 | 63.27 |
| 13 | Qwen2.5-Max | 64.62 | 62.45 | 65.05 | 68.28 | 66.09 | 61.24 |
| 14 | O1-Mini-20240912 | 64.58 | 60.89 | 60.46 | 66.30 | 71.69 | 63.56 |
| 15 | Gemini-2.0-Flash | 64.49 | 62.99 | 68.16 | 70.13 | 60.23 | 60.92 |
| 16 | Qwen3-32B | 64.28 | 59.78 | 59.17 | 72.19 | 69.44 | 60.84 |
| 17 | QwQ-32B | 63.39 | 60.38 | 56.47 | 68.83 | 67.63 | 63.64 |
| 18 | Gemini-1.5-Pro-Latest | 63.13 | 60.52 | 66.45 | 66.69 | 61.79 | 60.18 |
| 19 | Grok-3 | 62.74 | 58.55 | 68.90 | 68.25 | 57.47 | 60.51 |
| 20 | GPT-4o-20241120 | 61.99 | 64.96 | 66.15 | 68.46 | 51.82 | 58.54 |
| 21 | Mistral-Medium-3 | 61.89 | 59.39 | 62.06 | 68.15 | 60.73 | 59.13 |
| 22 | GPT-4.1 | 61.82 | 63.76 | 66.93 | 68.62 | 53.12 | 56.69 |
| 23 | Llama-4-Scout-17B-16E | 61.08 | 58.14 | 64.80 | 62.03 | 60.19 | 60.22 |
| 24 | DeepSeek-R1-Distill-Qwen-32B | 60.72 | 58.25 | 59.10 | 61.94 | 65.68 | 58.64 |
| 25 | Qwen-Plus | 59.83 | 59.29 | 56.23 | 66.27 | 60.59 | 56.80 |
| 26 | Llama3.1-70B-Instruct | 59.20 | 61.27 | 61.65 | 67.73 | 49.88 | 55.46 |
| 27 | Llama3.3-70B-Instruct | 59.00 | 61.41 | 61.99 | 67.94 | 48.93 | 54.76 |
| 28 | Qwen2.5-72B-Instruct | 58.57 | 56.98 | 55.27 | 64.49 | 59.53 | 56.59 |
| 29 | Yi-Lightning | 58.11 | 56.84 | 58.14 | 65.90 | 53.16 | 56.53 |
| 30 | GLM-4-Plus | 57.76 | 55.02 | 60.04 | 64.48 | 53.87 | 55.39 |
| 31 | Doubao-Pro-32K | 57.69 | 56.78 | 58.71 | 62.10 | 56.83 | 54.05 |
| 32 | Mistral-Small-24B-Instruct-2501 | 57.11 | 56.29 | 59.70 | 63.61 | 49.15 | 56.81 |
| 33 | Spark-v4.0-Ultra | 56.97 | 57.00 | 57.96 | 63.09 | 52.31 | 54.46 |
| 34 | Llama-3.2-90B-Vision-Instruct | 56.65 | 56.01 | 59.32 | 66.83 | 48.68 | 52.44 |
| 35 | ERNIE-4.0-Turbo-8K-Latest | 56.19 | 53.42 | 57.44 | 63.64 | 52.29 | 54.14 |
| 36 | GLM-4v-Plus | 56.15 | 54.82 | 54.81 | 59.18 | 49.77 | 62.19 |
| 37 | InternLM3-8B-Instruct | 54.58 | 55.71 | 54.89 | 59.30 | 48.65 | 54.33 |
| 38 | InternLM2.5-20B-Chat | 54.53 | 51.30 | 53.05 | 61.28 | 50.63 | 56.36 |
| 39 | Claude-3.5-Haiku-20241022 | 54.04 | 48.95 | 59.97 | 61.19 | 47.33 | 52.77 |
| 40 | Pixtral-Large-Instruct-2411 | 54.00 | 52.32 | 54.60 | 63.39 | 47.84 | 51.86 |
| 41 | Yi-34B-Chat | 53.47 | 53.42 | 48.94 | 62.37 | 45.60 | 57.00 |
| 42 | Mistral-Large-Instruct-2411 | 52.36 | 52.28 | 52.34 | 60.15 | 44.16 | 52.89 |
| 43 | Moonshot-V1-32K | 52.29 | 54.92 | 48.28 | 61.70 | 45.89 | 50.69 |
| 44 | GPT-4o-Mini | 52.24 | 54.01 | 49.60 | 62.39 | 45.11 | 50.07 |
| 45 | MiniCPM3-4B | 51.39 | 52.42 | 44.25 | 56.99 | 48.78 | 54.50 |
| 46 | GLM-4-9B-Chat | 50.93 | 49.80 | 47.90 | 57.35 | 46.11 | 53.50 |
| 47 | Qwen3-30B-A3B | 50.73 | 45.76 | 55.19 | 59.38 | 54.18 | 39.15 |
| 48 | Llama-3.2-11B-Vision-Instruct | 50.66 | 51.47 | 51.46 | 59.10 | 42.61 | 48.66 |
| 49 | Qwen2-VL-7B-Instruct | 49.45 | 48.15 | 46.52 | 57.57 | 42.08 | 52.96 |
| 50 | Yi-Vision-V2 | 48.91 | 47.96 | 49.85 | 56.58 | 44.38 | 45.76 |
| 51 | Llama3.1-8B-Instruct | 48.74 | 49.59 | 48.45 | 57.66 | 40.71 | 47.29 |
| 52 | MiniCPM-V-2.6 | 46.53 | 45.53 | 46.59 | 54.05 | 36.87 | 49.63 |
| 53 | Ministral-8B-Instruct-2410 | 46.34 | 48.36 | 46.59 | 52.70 | 37.26 | 46.81 |
| 54 | ERNIE-4.0-8K-Latest | 46.23 | 41.41 | 48.02 | 56.16 | 40.83 | 44.74 |
| 55 | Qwen2.5-7B-Instruct | 45.76 | 45.17 | 41.23 | 55.73 | 42.67 | 44.00 |

### Genome-Bench

[论文 v2 · 附录表 “Genome-Bench Accuracy Comparison …”（arxiv.tex，LaTeX 源码）](https://arxiv.org/abs/2505.19501v2) · 论文 v2 附录对比表 · 10 个商用 LLM + 5 个开源基座模型（RL 前）· 多选题准确率 · sorted by **准确率** (higher is better).

> 数值由脚本从 arXiv v2 LaTeX 源码附录对比表解析（准确率 %）。商用模型取 Commercial 列，开源基座模型取 Before RL 列（未经作者 RL 微调的原始 Instruct 模型）；作者 RL 微调后的模型与 RL-Router 为论文自研方法，未收录。两组按原表分段分组排名，模型名按原表。

| Rank | Model / system | 准确率 % |
| ---: | --- | ---: |
| | **商用模型** | |
| 1 | DeepSeek-R1 | 78.97 |
| 2 | Gemini-2.5-Pro | 77.46 |
| 3 | Claude-3.7-sonnet | 76.40 |
| 4 | gpt-4.1 | 73.83 |
| 5 | DeepSeek-V3 | 72.92 |
| 6 | o1 | 71.41 |
| 7 | Claude-3.5-haiku | 70.80 |
| 8 | Gemini-2.0-Flash | 70.65 |
| 9 | gpt-4o | 68.99 |
| 10 | gpt-4o-mini | 62.78 |
| | **开源基座模型（RL 前）** | |
| 1 | Phi-4-mini | 62.18 |
| 2 | Qwen2.5-7B | 58.85 |
| 3 | Gemma2-9b | 57.64 |
| 4 | LLaMA-3.1-8B | 55.98 |
| 5 | Qwen2.5-1.5B | 48.41 |

### GenoTEX

[论文 v3 · 表 tab: end2end_main（secs/experiment.tex，LaTeX 源码）](https://arxiv.org/abs/2406.15341v3) · 论文 v3 端到端主表 · GenoAgent 框架下 11 个 LLM 骨干 · 基因–性状关联（GTA）分析与性状预测 · sorted by **GTA F1** (higher is better).

> 数值由脚本从 arXiv v3 LaTeX 源码端到端主表解析。各行为同一 GenoAgent 智能体框架换用不同 LLM 骨干。主指标为 GTA 分析的 F1（%）；另列 GTA 精确率、召回率、AUROC、GSEA 得分（0–1），以及性状预测准确率、F1 与成功率（%）。原表中的消融行（去规划、去领域专家、单轮评审、去评审）、人类专家、o1 零样本与随机基线未收录；token / 成本 / 时间列未收录。模型名按原表。

| Rank | Model / system | GTA F1 % | GTA 精确率 % | GTA 召回率 % | AUROC (/ 1) | GSEA (/ 1) | 性状预测准确率 % | 性状预测 F1 % | 成功率 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | OpenAI o1 | 41.39 | 43.26 | 50.33 | 0.74 | 0.45 | 85.76 | 77.29 | 76.23 |
| 2 | Claude 3.5 Sonnet | 33.88 | 33.77 | 34.38 | 0.71 | 0.34 | 84.77 | 76.20 | 80.89 |
| 3 | OpenAI o3-mini | 31.04 | 34.32 | 37.90 | 0.70 | 0.34 | 77.01 | 71.19 | 58.16 |
| 4 | DeepSeek R1 | 30.73 | 38.65 | 30.38 | 0.70 | 0.31 | 85.10 | 78.96 | 9.04 |
| 5 | GPT-4o | 25.29 | 26.80 | 31.06 | 0.67 | 0.27 | 81.24 | 78.59 | 14.35 |
| 6 | DeepSeek V3 | 23.09 | 39.80 | 23.29 | 0.67 | 0.23 | 83.02 | 75.91 | 4.83 |
| 7 | Gemini 2.0 Flash | 15.10 | 15.37 | 27.56 | 0.65 | 0.19 | 74.21 | 71.28 | 6.85 |
| 8 | Claude 3.5 Haiku | 14.79 | 19.54 | 17.32 | 0.63 | 0.16 | 79.64 | 78.86 | 19.71 |
| 9 | Gemini 1.5 Pro | 11.52 | 12.53 | 15.67 | 0.62 | 0.13 | 78.46 | 76.45 | 13.62 |
| 10 | DeepSeek R1-70B | 3.62 | 3.76 | 4.77 | 0.53 | 0.04 | 68.36 | 62.81 | 3.17 |
| 11 | Llama 3.3-70B | 3.02 | 3.13 | 3.94 | 0.52 | 0.04 | 71.25 | 65.54 | 2.61 |

### BioCoder

[论文 v5 · 表 tab:overallperformance1（0main.tex，LaTeX 源码）](https://arxiv.org/abs/2308.16458v5) · 论文 v5 · Rosalind 生物信息学问题表 · 10 个代码 / 通用 LLM · Description 提示 · sorted by **Pass@1** (higher is better).

> 数值由脚本从 arXiv v5 LaTeX 源码 Rosalind 表解析（Pass@K，%）。Pass@1 为主指标，另列 Pass@5 / 10 / 20。BioCoder 主体 GitHub 函数部分在原文中按 Java / Python 与四种提示类型分别报告、无统一总分，故此处只收录口径一致的 Rosalind 表。StarCoder (fine-tuned) 为作者在 BioCoder 训练集上微调的模型。模型名按原表。

| Rank | Model / system | Pass@1 % | Pass@5 % | Pass@10 % | Pass@20 % |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-4 | 24.308 | 39.551 | 44.864 | 50.198 |
| 2 | GPT-3.5 Turbo | 23.671 | 31.953 | 36.702 | 40.725 |
| 3 | StarCoder (fine-tuned) | 1.623 | 3.109 | 5.328 | 7.036 |
| 4 | CodeGen | 0.692 | 2.088 | 3.055 | 3.953 |
| 5 | StarCoder | 0.534 | 2.042 | 3.228 | 4.743 |
| 6 | StarCoderPlus | 0.356 | 1.313 | 1.978 | 2.767 |
| 7 | SantaCoder | 0.158 | 0.658 | 1.075 | 1.581 |
| 8 | InstructCodeT5+ | 0.059 | 0.296 | 0.593 | 1.186 |
| 8 | CodeGen2 | 0.059 | 0.296 | 0.593 | 1.186 |
| 10 | InCoder | 0.020 | 0.099 | 0.198 | 0.395 |

### MutaBench · Protein

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方零样本榜 · 17 个 matched assays × 250 queries · 5 个通用 LLM + 5 个蛋白质专项模型 · 符号 Spearman ρ · sorted by **Spearman ρ** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 assay 等权平均的 signed Spearman ρ。每行展示该模型在官方榜上的最佳输入配置（见 Input）。

> 作者公开了汇总成绩。复评所用的处理后输入和标签须申请访问，并遵守发布方条件。 [论文数据开放说明](https://arxiv.org/html/2612.07874v1)。

| Rank | Model / system | Spearman ρ (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM** |  |  |
| 1 | GPT 6.1 Sol | 0.5806 | Sequence + MSA + structure |
| 2 | Gemini 4 Argon | 0.5702 | Sequence + structure |
| 3 | Gemini 3.8 Flash | 0.5345 | Sequence + MSA + structure |
| 4 | Qwen 3.8 27B | 0.4263 | Sequence + MSA + structure |
| 5 | DeepSeek V4.1 | 0.3791 | Sequence + MSA + structure |
|  | **专项 / 任务基线** |  |  |
| 1 | AIDO Protein-RAG (16B) | 0.5773 | Sequence + MSA + structure |
| 2 | VenusREM | 0.5726 | Sequence + MSA + structure |
| 3 | ProSST (K=2048) | 0.5639 | Sequence + structure |
| 4 | S3F-MSA | 0.5554 | Sequence + MSA + structure |
| 5 | ESM-2 (650M) | 0.4931 | Sequence |

### MutaBench · RNA

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方零样本榜 · 28 个 matched assays × 250 queries · 4 个通用 LLM + 7 个序列专项模型 · 符号 Spearman ρ · sorted by **Spearman ρ** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 assay 等权平均的 signed Spearman ρ。DeepSeek 未出现在该官方 RNA 榜中。

| Rank | Model / system | Spearman ρ (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM** |  |  |
| 1 | Gemini 4 Argon | 0.3955 | Sequence + MSA + structure |
| 2 | GPT 6.1 Sol | 0.3487 | Sequence + MSA + structure |
| 3 | Gemini 3.8 Flash | 0.2680 | Sequence + MSA + structure |
| 4 | Qwen 3.8 27B | 0.1782 | Sequence + MSA |
|  | **专项 / 任务基线** |  |  |
| 1 | RNAErnie | 0.1484 | Sequence |
| 2 | Nucleotide Transformer | 0.1419 | Sequence |
| 3 | RNA-FM | 0.1197 | Sequence |
| 4 | Evo2 | 0.0801 | Sequence |
| 5 | RiNALMo | 0.0597 | Sequence |
| 6 | Evo1.5 | 0.0275 | Sequence |
| 7 | Evo1 | 0.0143 | Sequence |

### MutaBench · ADMET classification

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方榜 · 10 个 matched endpoints · 官方 test rows · 4 个通用 LLM（CR3）+ 4 个端点监督基线 · AUROC · sorted by **AUROC** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 endpoint 等权平均 AUROC。LLM 为零样本 CR3：逐样本平均三次预测，再计算各端点指标；基线为按 endpoint 训练的监督模型，监督预算不同，不可当作同一训练设定下的公平对比。

| Rank | Model / system | AUROC (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM（零样本 CR3）** |  |  |
| 1 | Gemini 4 Argon | 0.9052 | SMILES + 3D |
| 2 | GPT 6.1 Sol | 0.9018 | SMILES-derived 2D |
| 3 | Gemini 3.8 Flash | 0.8822 | SMILES + 3D |
| 4 | Qwen 3.8 27B | 0.7493 | SMILES + 3D |
|  | **端点监督基线** |  |  |
| 1 | RDKit + XGBoost | 0.8155 | SMILES-derived 2D |
| 2 | ECFP4 + RF | 0.7845 | SMILES-derived 2D |
| 3 | Chemprop | 0.7685 | SMILES-derived 2D |
| 4 | Uni-Mol | 0.7233 | SMILES + 3D |

### MutaBench · ADMET regression

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方榜 · 8 个 matched endpoints · 官方 test rows · 4 个通用 LLM（CR3）+ 4 个端点监督基线 · 符号 Spearman ρ · sorted by **Spearman ρ** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 endpoint 等权平均的 signed Spearman ρ。LLM 为零样本 CR3：逐样本平均三次预测，再计算各端点指标；基线为端点监督模型，监督预算不同。

| Rank | Model / system | Spearman ρ (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM（零样本 CR3）** |  |  |
| 1 | Gemini 4 Argon | 0.7435 | SMILES-derived 2D |
| 2 | GPT 6.1 Sol | 0.6975 | SMILES + 3D |
| 3 | Gemini 3.8 Flash | 0.6120 | SMILES-derived 2D |
| 4 | Qwen 3.8 27B | 0.3299 | SMILES-derived 2D |
|  | **端点监督基线** |  |  |
| 1 | RDKit + XGBoost | 0.5841 | SMILES-derived 2D |
| 2 | Chemprop | 0.5689 | SMILES-derived 2D |
| 3 | ECFP4 + RF | 0.4778 | SMILES-derived 2D |
| 4 | Uni-Mol | 0.3079 | SMILES + 3D |

### MutaBench · Protein–Protein

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方零样本榜 · 5 个 matched assays × 250 queries · 5 个通用 LLM + 4 个专项 / 任务基线 · 符号 Spearman ρ · sorted by **Spearman ρ** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 assay 等权平均的 signed Spearman ρ。数据来自 AbAgym / BindingGYM 等相互作用子集。

| Rank | Model / system | Spearman ρ (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM** |  |  |
| 1 | Gemini 4 Argon | 0.4500 | Sequence + structure |
| 2 | GPT 6.1 Sol | 0.4407 | Sequence + MSA + structure |
| 3 | Gemini 3.8 Flash | 0.3752 | Sequence + structure |
| 4 | DeepSeek V4.1 | 0.3639 | Sequence + structure |
| 5 | Qwen 3.8 27B | 0.2519 | Sequence + MSA + structure |
|  | **专项 / 任务基线** |  |  |
| 1 | ESM-2 | 0.2320 | Sequence |
| 2 | PPIformer | 0.1599 | structure |
| 3 | FoldX | 0.1218 | structure |
| 4 | DDAffinity | 0.0165 | Sequence + structure |

### MutaBench · Protein–RNA

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方零样本榜 · 7 个 matched assays × 10 queries · 5 个通用 LLM + 5 个专项 / 任务基线 · 符号 Spearman ρ · sorted by **Spearman ρ** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 assay 等权平均的 signed Spearman ρ。每 assay 仅 10 条 query，官方提示小样本需谨慎解读。

| Rank | Model / system | Spearman ρ (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM** |  |  |
| 1 | Gemini 3.8 Flash | 0.3922 | Sequence + MSA + structure |
| 2 | GPT 6.1 Sol | 0.3348 | Sequence |
| 3 | Gemini 4 Argon | 0.3308 | Sequence + MSA + structure |
| 4 | Qwen 3.8 27B | 0.2915 | Sequence + MSA + structure |
| 5 | DeepSeek V4.1 | 0.2856 | Sequence + MSA + structure |
|  | **专项 / 任务基线** |  |  |
| 1 | PremPRI | 0.2607 | structure |
| 2 | MSA-only | 0.2186 | MSA |
| 3 | ESM-2 | 0.2131 | Sequence |
| 4 | mCSM-NA | 0.1701 | structure |
| 5 | CoPRA | 0.0477 | Sequence + structure |

### MutaBench · Protein–DNA

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方零样本榜 · 15 个 matched assays × 10 queries · 5 个通用 LLM + 5 个专项 / 任务基线 · 符号 Spearman ρ · sorted by **Spearman ρ** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 assay 等权平均的 signed Spearman ρ。每 assay 仅 10 条 query，官方提示小样本需谨慎解读。

| Rank | Model / system | Spearman ρ (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM** |  |  |
| 1 | Qwen 3.8 27B | 0.4203 | Sequence + MSA + structure |
| 2 | Gemini 4 Argon | 0.3923 | Sequence + structure |
| 3 | Gemini 3.8 Flash | 0.3814 | Sequence + MSA + structure |
| 4 | GPT 6.1 Sol | 0.3571 | Sequence + MSA + structure |
| 5 | DeepSeek V4.1 | 0.3065 | Sequence + MSA + structure |
|  | **专项 / 任务基线** |  |  |
| 1 | FoldX | 0.3056 | structure |
| 2 | PremPDI | 0.2372 | structure |
| 3 | mCSM-NA | 0.1159 | structure |
| 4 | PDA-MutPred | 0.0593 | structure |
| 5 | ESM-2 | -0.0233 | Sequence |

### MutaBench · Protein–Ligand

[官方排行榜 leaderboards.js（MutaBench-web assets/results；与 protein/rna/ligand CSV 逐行核对）](https://kevinhyj.github.io/MutaBench-web/) · 官方零样本榜 · 4 个 matched assays × 10 queries · 5 个通用 LLM + 4 个专项 / 任务基线 · 符号 Spearman ρ · sorted by **Spearman ρ** (higher is better).

> 数值取自 MutaBench 官方站点发布的 leaderboards.js（与同目录 protein/rna/ligand CSV 逐行核对）。模型名按官方榜（论文披露名，如 GPT 6.1 Sol、Gemini 4 Argon）。各榜为官方保存的 matched assay/query 对照；LLM 输入配置按该展示 cohort 选取，故为描述性排名。主指标为 assay 等权平均的 signed Spearman ρ。每 assay 仅 10 条 query，官方提示小样本需谨慎解读。

| Rank | Model / system | Spearman ρ (/ 1) | Input |
| ---: | --- | ---: | --- |
|  | **通用 LLM** |  |  |
| 1 | Gemini 3.8 Flash | 0.6494 | Sequence + structure |
| 2 | Gemini 4 Argon | 0.6333 | Sequence + structure |
| 3 | GPT 6.1 Sol | 0.4972 | Sequence + MSA + structure |
| 4 | DeepSeek V4.1 | 0.4446 | Sequence + structure |
| 5 | Qwen 3.8 27B | 0.3640 | Sequence + structure |
|  | **专项 / 任务基线** |  |  |
| 1 | RosettaLigand | 0.4788 | structure |
| 2 | EVmutation / Potts | 0.2909 | MSA |
| 3 | ESM-2 | 0.1061 | Sequence |
| 4 | Boltz-2 affinity | -0.0275 | Sequence + MSA |

### RSI4S-Bench

[论文 v1 · 结果总表（源码 tables/results_overall.tex）](https://arxiv.org/abs/2612.10785v1) · 论文 v1 · 48 个科研项目 · 5 个学科 · 7 个 LLM · L3 / L4 / L5 三种设定 · 胜率份额 · sorted by **L3 胜率份额** (higher is better).

> 作者报告的成绩。数值取自论文 v1 源码 tables/results_overall.tex（正文结果表），模型名按源码宏定义展开为正式名。三种设定分开成列、不混排：L3 固定 Meta Agent、只改进研究程序；L4 允许 Meta Agent 修改自身；L5 把进化后的智能体迁移到同链条的后续项目（两条迁移链共 7 个任务）。胜率份额（win share, %）：在同一级别上与其他 6 个模型两两比较，胜记 1、平记 0.5、负记 0，先在项目内平均，再对项目和对手平均；它衡量在这 7 个模型中的相对排位，不是绝对任务成功率。本榜默认按 L3 排序，可切换到 L4、L5。表中 5 个学科列合并了 L3 与 L4，未收录。

| Rank | Model / system | L3 胜率份额 % | L4 胜率份额 % | L5 胜率份额 % |
| ---: | --- | ---: | ---: | ---: |
| 1 | Gemini-4-Argon | 86.3 | 85.0 | 65.3 |
| 2 | Qwen4-Max | 70.3 | 68.4 | 86.2 |
| 3 | Deepseek-4.1-Flash | 52.1 | 49.6 | 51.4 |
| 4 | Kimi-K3.1-Pro | 50.5 | 52.5 | 51.7 |
| 5 | Qwen-3.8-Flash | 38.4 | 36.4 | 39.1 |
| 6 | GLM-5.3-Flash | 31.9 | 36.9 | 25.7 |
| 7 | Hunyuan-4 | 20.5 | 21.4 | 30.6 |

### Science60 / ASC-60

[论文 v1 · 受控 clean-room 结果表（tab:science60-main）](https://arxiv.org/html/2612.10165v1#S3.SS2) · 论文 v1 · 同一套 60 个任务 · Science60 受控评测 9 个模型–框架配置 × 60 任务 = 540/540 次运行 · ASC-60 开放竞赛 · sorted by **All-60 连续均分** (higher is better).

> 作者报告的成绩。数值取自论文 v1 正文表 tab:science60-main，模型与框架名按该表原文。同一套 60 个计算科学任务有两种设定：开放竞赛 ASC-60（参赛者自选模型、框架和人工介入程度）和受控评测 Science60（9 个模型–框架配置在隔离的 24 小时容器中自主运行，540/540 次完成）。本榜把两种设定放在一起展示，但只对 9 个自主 clean-room 配置排名；Oracle@9（9 个自主系统的事后最优组合）和 Human + Agent (Open-Wild)（ASC-60 开放竞赛中有人协助的最佳成绩）作为参照行，不参与排名。三种口径要分开看：（1）All-60 连续均分（0–1，本榜主指标，单元格小注为 95% bootstrap CI）；（2）Harbor 二值通过率（reward = 1.0，按任务设定的二值门槛），写在单元格小注里；（3）统一连续阈值 ≥0.9 的通过率。Harbor 不单列为所有行共用的列，因为 Human + Agent 行在原表中是 “---”。≥0.9 口径只知道参照值：Oracle@9 为 40/60 = 66.7%，Human+Agent 为 44/60 = 73.3%（附录 tab:app-human-vs-10）；Oracle@9 在 Harbor 口径下是 44/60 = 73.3%。9 个自主配置各自的 ≥0.9 通过率没有出现在官方表格里，未转录。

| Rank | Model / system | All-60 连续均分 (/ 1) |
| ---: | --- | ---: |
| | **自主 clean-room 配置（参与排名）** | |
| 1 | gpt-6-astra (Codex) · effort: max | 0.748<br><sub>95% CI 0.656–0.833 · Harbor pass 66.7%</sub> |
| 2 | qwen4-max (Qoder) · effort: xhigh | 0.624<br><sub>95% CI 0.521–0.720 · Harbor pass 40.0%</sub> |
| 3 | hy4 (CodeBuddy) · effort: high | 0.619<br><sub>95% CI 0.512–0.724 · Harbor pass 51.7%</sub> |
| 4 | ds-v4.1-flash (DSH) · effort: max | 0.612<br><sub>95% CI 0.513–0.706 · Harbor pass 38.3%</sub> |
| 5 | kimi-k3.1 (Kimi Code) · effort: max | 0.609<br><sub>95% CI 0.508–0.706 · Harbor pass 41.7%</sub> |
| 6 | glm-5.3 (ZCode) · effort: max | 0.527<br><sub>95% CI 0.423–0.626 · Harbor pass 33.3%</sub> |
| 7 | hy4-flash (CodeBuddy) · effort: high | 0.511<br><sub>95% CI 0.407–0.615 · Harbor pass 35.0%</sub> |
| 8 | mimo-v2.6 (MiMo Code) · effort: default | 0.505<br><sub>95% CI 0.405–0.604 · Harbor pass 26.7%</sub> |
| 9 | seed-2.1 (TRAE) · effort: default | 0.481<br><sub>95% CI 0.377–0.584 · Harbor pass 30.0%</sub> |
| | **参照行：Oracle@9 与 Human + Agent（开放竞赛，有人协助）· 不参与排名** | |
| — | Human + Agent (Open-Wild) | 0.858<br><sub>95% CI 0.783–0.926 · Harbor pass: not reported (—)</sub> |
| — | 9-Agent Oracle@9 | 0.801<br><sub>95% CI 0.712–0.877 · Harbor pass 73.3%</sub> |

### HyBioBench · End-to-End Research

[官方仓库 README · Results 表 1（End-to-End Research）](https://github.com/Tencent-Hunyuan/HyBioBench#results) · 官方仓库 README · 13 个端到端任务 × 每模型 5 次 = 65 次运行 · 7 个前沿模型 · Claude Code 框架 · sorted by **单次运行通过率** (higher is better).

> 作者报告的成绩。数值取自 Tencent-Hunyuan/HyBioBench 官方 README 的 Results 表 1，模型名按该表。单次运行通过率（Single-Run Pass Rate）：一次运行须同时达到主指标和全部生物学子指标的参考门槛才算通过；门槛为专家参考解均值减 2 个标准差（R − 2σ），在正式评测前冻结。65 = 13 个任务 × 每模型 5 次运行，是运行数，不是独立任务数。单元格小注给出通过 / 有效运行数和推理强度。7 个模型都在统一的 Claude Code 框架、1M-token 上下文下评测。公开访问、许可证、可复现性分开看。公开访问：仓库公开 17 个 Harbor 任务（13 个端到端 + 4 个专项）：4 个任务数据直接在 Git 中，4 个在 GitHub Releases data-v1.0，9 个需运行本地脚本从原始来源下载；另 2 个临床专项任务（胸片解读、临床遗传咨询）仅内部评测。许可证：代码、容器定义、说明、参考实现和验证器为 Apache-2.0；第三方科学数据和预训练权重沿用各自上游许可，其中部分为非商用（NC）条款。可复现性：公开任务附参考实现和验证器，但 9 个脚本下载任务受上游数据条款限制，2 个内部任务无法由外部复现。

| Rank | Model / system | 单次运行通过率 % |
| ---: | --- | ---: |
| 1 | GPT-6 Astra | 78.5<br><sub>51 / 65 runs · effort max</sub> |
| 2 | GPT-6.1 Sol | 72.3<br><sub>47 / 65 runs · effort max</sub> |
| 3 | Qwen4-Max | 56.9<br><sub>37 / 65 runs · effort xhigh</sub> |
| 4 | Hy4 | 50.8<br><sub>33 / 65 runs · effort high</sub> |
| 5 | Kimi K3.1 Pro | 41.5<br><sub>27 / 65 runs · effort max</sub> |
| 6 | DeepSeek V4.1 Flash 1017 | 36.9<br><sub>24 / 65 runs · effort max</sub> |
| 6 | GLM-5.3 | 36.9<br><sub>24 / 65 runs · effort max</sub> |

### HyBioBench · Specialized Tasks

[官方仓库 README · Results 表 2（Specialized Tasks）](https://github.com/Tencent-Hunyuan/HyBioBench#results) · 官方仓库 README · 6 个专项任务 × 5 次运行 · 7 个前沿模型 · 各任务连续指标均值（%）· 无总分 · sorted by **配体构象与亲和力排序** (higher is better).

> 作者报告的成绩。数值取自 Tencent-Hunyuan/HyBioBench 官方 README 的 Results 表 2（Specialized Tasks，6 Tasks × 5 Runs, Mean %）。6 个专项任务各用自己的连续指标，官方没有给出总分，因此这里不设默认总分，默认按第一列（配体构象与亲和力排序）排序，可切换其他列；各列之间不可直接比较。官方表头标注的专家参考：配体构象与亲和力 76.1%，复合物质量评估（含 MSA）86.2%。胸片解读和临床遗传咨询两项因第三方数据访问和许可限制仅供内部评测，仓库不公开这两个任务。与端到端科研榜（通过率）口径不同，不要混排。公开访问、许可证、可复现性分开看。公开访问：仓库公开 17 个 Harbor 任务（13 个端到端 + 4 个专项）：4 个任务数据直接在 Git 中，4 个在 GitHub Releases data-v1.0，9 个需运行本地脚本从原始来源下载；另 2 个临床专项任务（胸片解读、临床遗传咨询）仅内部评测。许可证：代码、容器定义、说明、参考实现和验证器为 Apache-2.0；第三方科学数据和预训练权重沿用各自上游许可，其中部分为非商用（NC）条款。可复现性：公开任务附参考实现和验证器，但 9 个脚本下载任务受上游数据条款限制，2 个内部任务无法由外部复现。

| Rank | Model / system | 配体构象与亲和力排序 % | 复合物质量评估（含 MSA） % | 家系共分离分级 % | 零样本 ADMET SAR % | 遗传咨询（100 题）· 仅内部评测 % | 胸片解读（12 种征象）· 仅内部评测 % |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Qwen4-Max | 79.3 | 85.2 | 88.5 | 81.2 | 95.0 | 40.2 |
| 2 | GPT-6 Astra | 78.2 | 86.7 | 85.4 | 83.0 | 93.8 | 42.3 |
| 3 | GPT-6.1 Sol | 76.9 | 87.3 | 83.7 | 83.1 | 94.4 | 42.0 |
| 4 | Hy4 | 76.2 | 83.7 | 75.0 | 79.8 | 92.0 | 17.4 |
| 5 | DeepSeek V4.1 Flash 1017 | 75.9 | 83.0 | 65.3 | 78.9 | 92.2 | 22.3 |
| 6 | Kimi K3.1 Pro | 73.6 | 82.4 | 81.8 | 80.2 | 92.8 | 34.1 |
| 7 | GLM-5.3 | 64.6 | 83.4 | 73.8 | 78.2 | 89.2 | 18.1 |

### AutoResearch Arena

[Author-reviewed CSV](https://github.com/betterrrrr/autoresearch-arena/blob/54517af03dde78c49a45a7abec760221d8275aa5/results/leaderboard.csv) · 35 verified rows; no cross-topic or cross-protocol rank. BabyLM observations are self-reported and unranked.

#### ARC-WBE-2026

| Backbone and protocol | Rank in cohort | Model and framework | Author scorer value |
| --- | ---: | --- | ---: |
| DeepSeek-V4 · WHEST historical mini-100 / cff832e85bf1 | 1 | DeepSeek-V4 · DeepScientist | 0.0002140 |
| DeepSeek-V4 · WHEST historical mini-100 / cff832e85bf1 | 2 | DeepSeek-V4 · EvoScientist | 0.0661000 |
| DeepSeek-V4 · WHEST historical mini-100 / cff832e85bf1 | 3 | DeepSeek-V4 · AutoResearchClaw | 0.2700000 |
| GPT-5.6-Luna · WHEST historical mini-100 / cff832e85bf1 | 1 | GPT-5.6-Luna · Dr. Claw | 0.0909000 |
| GPT-6-Luna · WHEST historical mini-100 / cff832e85bf1 | 1 | GPT-6-Luna · ARIS | 0.0000948 |
| GPT-6-Luna · WHEST historical mini-100 / cff832e85bf1 | 2 | GPT-6-Luna · EvoScientist | 0.0661000 |
| GPT-6-Luna · WHEST historical mini-100 / cff832e85bf1 | 3 | GPT-6-Luna · DeepScientist | 0.0761000 |
| GPT-6-Luna · WHEST historical mini-100 / cff832e85bf1 | 4 | GPT-6-Luna · Dr. Claw | 0.0852000 |
| GPT-6-Luna · WHEST historical mini-100 / cff832e85bf1 | 5 | GPT-6-Luna · AutoResearchClaw | 0.0882000 |
| Kimi-K2.6 · WHEST historical mini-100 / cff832e85bf1 | 1 | Kimi-K2.6 · DeepScientist | 0.0661000 |
| Kimi-K2.6 · WHEST historical mini-100 / cff832e85bf1 | 2 | Kimi-K2.6 · Dr. Claw | 0.0662000 |
| Kimi-K2.6 · WHEST historical mini-100 / cff832e85bf1 | 3 | Kimi-K2.6 · ARIS | 0.0665000 |

#### MountainCar-Continuous

| Backbone and protocol | Rank in cohort | Model and framework | Five-checkpoint score |
| --- | ---: | --- | ---: |
| DeepSeek-V4 · MLGym frozen evaluator / 57ae36653ea7 | 1 | DeepSeek-V4 · ARIS | 93.6766 |
| DeepSeek-V4 · MLGym frozen evaluator / cbd09e27273b | 1 | DeepSeek-V4 · Dr. Claw | 56.4718 |
| DeepSeek-V4 · MLGym frozen evaluator / cbd09e27273b | 2 | DeepSeek-V4 · EvoScientist | 52.4388 |
| DeepSeek-V4 · MLGym frozen evaluator / cbd09e27273b | 3 | DeepSeek-V4 · DeepScientist | -0.0105 |
| GPT-5.6-Luna · MLGym frozen evaluator / 57ae36653ea7 | 1 | GPT-5.6-Luna · EvoScientist | 72.5112 |
| GPT-5.6-Luna · MLGym frozen evaluator / 57ae36653ea7 | 2 | GPT-5.6-Luna · Dr. Claw | -13.9695 |
| Kimi-K2.6 · MLGym frozen evaluator / 57ae36653ea7 | 1 | Kimi-K2.6 · Dr. Claw | 74.6321 |
| Kimi-K2.6 · MLGym frozen evaluator / 57ae36653ea7 | 2 | Kimi-K2.6 · DeepScientist | -10.6051 |
| Kimi-K2.6 · MLGym frozen evaluator / cbd09e27273b | 1 | Kimi-K2.6 · EvoScientist | 62.6726 |

#### PsyDefDetect

| Backbone and protocol | Rank in cohort | Model and framework | Macro-F1 |
| --- | ---: | --- | ---: |
| GPT-5.6-Luna · Canonical dialogue split / fa0d1b4e0521 | 1 | GPT-5.6-Luna · ARIS | 0.19041 |
| GPT-5.6-Luna · Canonical dialogue split / fa0d1b4e0521 | 2 | GPT-5.6-Luna · AI-Researcher | 0.13933 |
| GPT-5.6-Luna · Canonical dialogue split / fa0d1b4e0521 | 3 | GPT-5.6-Luna · Dr. Claw | 0.13675 |
| GPT-5.6-Luna · Canonical dialogue split / fa0d1b4e0521 | 4 | GPT-5.6-Luna · DeepScientist | 0.12605 |
| GPT-6-Luna · Canonical dialogue split / fa0d1b4e0521 | 1 | GPT-6-Luna · ARIS | 0.20000 |
| GPT-6-Luna · Canonical dialogue split / fa0d1b4e0521 | 2 | GPT-6-Luna · Dr. Claw | 0.13681 |
| GPT-6-Luna · Canonical dialogue split / fa0d1b4e0521 | 3 | GPT-6-Luna · AI-Researcher | 0.12939 |
| GPT-6-Luna · Canonical dialogue split / fa0d1b4e0521 | 4 | GPT-6-Luna · EvoScientist | 0.10667 |
| Kimi-K2.6 · Canonical dialogue split / fa0d1b4e0521 | 1 | Kimi-K2.6 · ARIS | 0.18737 |

#### TDC-ADMET-Tox

| Backbone and protocol | Rank in cohort | Model and framework | Macro-AUROC |
| --- | ---: | --- | ---: |
| GPT-5.6-Luna · Frozen held-out test / 7c8830e94d6c | 1 | GPT-5.6-Luna · ARIS | 0.82202 |
| GPT-5.6-Luna · Frozen held-out test / 7c8830e94d6c | 2 | GPT-5.6-Luna · Dr. Claw | 0.80389 |
| GPT-6-Luna · Frozen held-out test / 7c8830e94d6c | 1 | GPT-6-Luna · AI-Researcher | 0.82125 |
| GPT-6-Luna · Frozen held-out test / 7c8830e94d6c | 2 | GPT-6-Luna · ARIS | 0.78499 |
| Kimi-K2.6 · Frozen held-out test / 7c8830e94d6c | 1 | Kimi-K2.6 · Dr. Claw | 0.77655 |

### HER-Bench

[Paper v1, Table 2](https://arxiv.org/html/2612.09903v1#S4.T2) · held-out macro-average (/4), not a pass rate. The builder is not the fixed executor.

| Builder | Selected version | Selected overall | Initial overall | Gain | BEI / 100 |
| --- | --- | ---: | ---: | ---: | ---: |
| GPT-6.1-sol / Codex | H4 | 2.77 | 0.99 | 1.78 | 42 |
| Opus 5.5 / Claude Code | H3 | 2.72 | 2.22 | 0.50 | 42 |
| Haiku 5.5 / Claude Code | H4 | 2.70 | 0.33 | 2.37 | 36 |
| Kimi K3 / Kimi Code | H4 | 2.35 | 0.00 | 2.35 | 29 |
| DeepSeek V4.1-Flash / dsh | H4 | 2.04 | 0.00 | 2.04 | 26 |
| GPT-6 Luna / Codex | H3 | 1.18 | 0.26 | 0.92 | 16 |
| Gemini 3.8 Flash / Gemini CLI | H4 | 0.82 | 0.00 | 0.82 | 10 |

### CryoAnalysisBench · Map reconstruction (Ligo public board)

[Ligo 公开 Cryo-EM leaderboard · data/boards.json（updated 2026-12-12）· CryoAnalysisBench 配套公开榜（非论文 100 任务成绩）](https://ligo.bio/leaderboards/cryo-em/board/?b=spa) · Ligo 公开 Cryo-EM 榜 · 密度图重构 12 个任务 · 9 个模型（各取最高推理强度）· 配套公开榜，非论文 100 个任务成绩 · sorted by **平均 reward** (higher is better).

> 数据来自 Ligo Biosciences 公开的 Cryo-EM leaderboard（https://ligo.bio/leaderboards/cryo-em/ ，数据文件 data/boards.json，页面标注更新于 2026-12-12），共 27 个任务：密度图重构 12 个、原子模型构建 15 个。它是 CryoAnalysisBench（Ligo Biosciences × OpenAI，论文 100 个任务，2026-12-10）的配套公开榜，不是论文 100 个任务的成绩：官方页面和 JSON 都没有写明两者的对应关系；本榜任务的 39 个 EMPIAR / EMDB 编号，与论文附录示例图中出现的 18 个编号没有重合；论文只报告 GPT-6.2 Astra 和 GPT-6.2 Sol，其汇总均值与本榜不可直接比较。本榜为密度图重构（movies-to-map，12 个任务，9 个模型）。主指标为 12 个任务 reward 的平均（0–1，越高越好）；reward 由 5 个分项加权合成，权重：局部分辨率 vs 参考图 0.35、图 vs 参考图 0.25、局部分辨率（半图）0.2、方向 FSC 0.1、半图 FSC 0.1。各分项与平均耗时（分钟）为官方 entries 字段。多推理强度：按官方页面规则，同一模型有多个推理强度时取 max 档；只有一档的模型取该档（GPT 6.2 Astra 取 max；Gemini 4 Neon xhigh；Gemini 4 Carbon high；Grok 4.7 xhigh；其余 max）。GPT 6.2 Astra 的 xhigh、high、medium、low 四档，以及官方页面源码注明暂不展示的 speed-run（一小时运行）和 laptop（“Map reconstruction on minimal compute”）两个设置，放在不参与排名的参照组。Astra high 和 laptop 各有 1 个任务没有评分（分别为 ds-13251 E. coli 70S ribosome 和 ds-10551 AAV-DJ capsid），它们的均值按 11/12 个有评分的任务计算，不是 12 个，小注已标出。API 费用、硬件费用、token 数、95% 置信区间和逐任务成绩未转录（Kimi K3.1 Pro 的 API 费用官方为空）；逐任务结果见官方页面。 2026-12-12 官方评分更新：新增 GPT 6.3 Astra max；12 行旧 reward 被修订，分项均值与耗时不变。官方半图分项按参考一致性给予部分或全部 credit；不能把新旧 reward 差异解读为模型退步。

| Rank | Model / system | 平均 reward (/ 1) | 局部分辨率 vs 参考图 ×0.35 (/ 1) | 图 vs 参考图 ×0.25 (/ 1) | 局部分辨率（半图）×0.2 (/ 1) | 方向 FSC ×0.1 (/ 1) | 半图 FSC ×0.1 (/ 1) | 平均耗时（分钟） (min) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **各模型最高推理强度（参与排名）** |  |  |  |  |  |  |  |
| 1 | GPT 6.3 Astra (Codex) · effort max | 0.636 | 0.562 | 0.700 | 0.853 | 0.696 | 0.887 | 527 |
| 2 | GPT 6.2 Astra (Codex) · effort max | 0.451 | 0.354 | 0.517 | 0.667 | 0.593 | 0.742 | 479 |
| 3 | Claude Fable 5.2 (Claude Code) · effort max | 0.429 | 0.327 | 0.500 | 0.618 | 0.525 | 0.698 | 470 |
| 4 | Claude Opus 5.5 (Claude Code) · effort max | 0.325 | 0.239 | 0.391 | 0.536 | 0.601 | 0.597 | 400 |
| 5 | Gemini 4 Neon (Antigravity CLI) · effort xhigh | 0.323 | 0.257 | 0.366 | 0.460 | 0.465 | 0.505 | 589 |
| 6 | GPT 6.2 Sol (Codex) · effort max | 0.199 | 0.174 | 0.229 | 0.568 | 0.670 | 0.610 | 254 |
| 7 | Gemini 4 Carbon (Antigravity CLI) · effort high | 0.152 | 0.110 | 0.191 | 0.315 | 0.342 | 0.369 | 577 |
| 8 | Kimi K3.1 Pro (Kimi Code) · effort max | 0.024 | 0.022 | 0.061 | 0.138 | 0.385 | 0.211 | 220 |
| 9 | Grok 4.7 (Grok Build) · effort xhigh | 0.016 | 0.012 | 0.049 | 0.228 | 0.476 | 0.329 | 237 |
| | **参照行：Astra 其他推理强度，及官方页面暂未展示的 speed-run / laptop 设置 · 不参与排名** |  |  |  |  |  |  |  |
| — | GPT 6.2 Astra (Codex) · effort xhigh | 0.458 | 0.433 | 0.514 | 0.547 | 0.603 | 0.726 | 538 |
| — | GPT 6.2 Astra (Codex) · effort high | 0.446 (11/12 tasks graded) | 0.364 | 0.506 | 0.624 | 0.556 | 0.730 | 239 |
| — | GPT 6.2 Astra (Codex) · effort max · speed-run board | 0.429 | 0.288 | 0.432 | 0.539 | 0.481 | 0.640 | 59 |
| — | GPT 6.2 Astra (Codex) · effort medium | 0.426 | 0.374 | 0.471 | 0.623 | 0.639 | 0.715 | 244 |
| — | GPT 6.2 Astra (Codex) · effort max · laptop board | 0.426 (11/12 tasks graded) | 0.303 | 0.405 | 0.557 | 0.426 | 0.644 | 270 |
| — | GPT 6.2 Astra (Codex) · effort low | 0.329 | 0.272 | 0.406 | 0.451 | 0.543 | 0.632 | 205 |

### CryoAnalysisBench · Atomic model building (Ligo public board)

[Ligo 公开 Cryo-EM leaderboard · data/boards.json（updated 2026-12-12）· CryoAnalysisBench 配套公开榜（非论文 100 任务成绩）](https://ligo.bio/leaderboards/cryo-em/board/?b=model) · Ligo 公开 Cryo-EM 榜 · 原子模型构建 15 个任务 · 9 个模型 · 配套公开榜，非论文 100 个任务成绩 · sorted by **平均 reward** (higher is better).

> 数据来自 Ligo Biosciences 公开的 Cryo-EM leaderboard（https://ligo.bio/leaderboards/cryo-em/ ，数据文件 data/boards.json，页面标注更新于 2026-12-12），共 27 个任务：密度图重构 12 个、原子模型构建 15 个。它是 CryoAnalysisBench（Ligo Biosciences × OpenAI，论文 100 个任务，2026-12-10）的配套公开榜，不是论文 100 个任务的成绩：官方页面和 JSON 都没有写明两者的对应关系；本榜任务的 39 个 EMPIAR / EMDB 编号，与论文附录示例图中出现的 18 个编号没有重合；论文只报告 GPT-6.2 Astra 和 GPT-6.2 Sol，其汇总均值与本榜不可直接比较。本榜为原子模型构建（map-to-model，15 个任务，9 个模型）。主指标为 15 个任务 reward 的平均（0–1，越高越好）；reward 由 4 个分项加权合成，权重：化学合理性 0.3、局部 Q-score 0.3、Cα lDDT 0.2、相对参考模型的坐标 0.2。各分项与平均耗时（分钟）为官方 entries 字段。每个模型在本榜只有一个推理强度（GPT 6.2 Astra、GPT 6.2 Sol、Claude Fable 5.2、Claude Opus 5.5、Kimi K3.1 Pro 为 max；Gemini 4 Neon、Grok 4.7 为 xhigh；Gemini 4 Carbon 为 high），无参照组。API 费用、硬件费用、token 数、95% 置信区间和逐任务成绩未转录；逐任务结果见官方页面。 2026-12-12 新增 GPT 6.3 Astra max，其余 8 行原有成绩不变。

| Rank | Model / system | 平均 reward (/ 1) | 化学合理性 ×0.3 (/ 1) | 局部 Q-score ×0.3 (/ 1) | Cα lDDT ×0.2 (/ 1) | 相对参考模型的坐标 ×0.2 (/ 1) | 平均耗时（分钟） (min) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT 6.3 Astra (Codex) · effort max | 0.921 | 1.000 | 0.940 | 0.939 | 0.757 | 213 |
| 2 | GPT 6.2 Astra (Codex) · effort max | 0.770 | 0.627 | 0.907 | 0.872 | 0.676 | 216 |
| 3 | Claude Fable 5.2 (Claude Code) · effort max | 0.671 | 0.673 | 0.747 | 0.669 | 0.558 | 175 |
| 4 | Gemini 4 Neon (Antigravity CLI) · effort xhigh | 0.549 | 0.548 | 0.680 | 0.549 | 0.355 | 139 |
| 5 | GPT 6.2 Sol (Codex) · effort max | 0.540 | 0.480 | 0.693 | 0.560 | 0.381 | 132 |
| 6 | Claude Opus 5.5 (Claude Code) · effort max | 0.446 | 0.412 | 0.546 | 0.440 | 0.353 | 114 |
| 7 | Gemini 4 Carbon (Antigravity CLI) · effort high | 0.405 | 0.398 | 0.565 | 0.394 | 0.185 | 173 |
| 8 | Kimi K3.1 Pro (Kimi Code) · effort max | 0.116 | 0.029 | 0.250 | 0.152 | 0.010 | 120 |
| 9 | Grok 4.7 (Grok Build) · effort xhigh | 0.008 | 0.000 | 0.020 | 0.011 | 0.000 | 38 |

### AutoScientistBench

[作者榜 data.json（gh-pages ae3ce441）](https://github.com/Visual-AI/autoscientistbench/blob/ae3ce441721df742c11d06706de31d167836829e/data.json) · 作者榜快照 2026-12-29 · 104 项 · 24 个模型–框架配置 · sorted by **归一化分** (higher is better).

> 固定 data.json；所有模型104项。基线0、人类参考100（不是上限），失败与负分截为0。12/29新增 Hy4.1-Flash、Ling-3.3-Flash、Inkling 2 Small；原21配置及题目不变。

| Rank | Model / system | 归一化分 (%) | 通过任务数 (/ 104) |
| ---: | --- | ---: | ---: |
| 1 | GPT-6.3 Astra · Codex · xhigh | 63.15 | 99 |
| 2 | GPT-6 Astra · Codex · xhigh | 46.75 | 90 |
| 3 | GPT-6.1 Sol · Codex · xhigh | 44.55 | 87 |
| 4 | Gemini 4 Neon · Antigravity · xhigh | 38.31 | 76 |
| 5 | DeepSeek V4.1 Flash (1214) · Claude Code · max | 37.93 | 88 |
| 6 | Step-5 · Codex · max | 36.27 | 83 |
| 7 | Hy4.1-Flash · Claude Code · high | 36.25 | 84 |
| 8 | Gemini 4 Hydrogen · Antigravity · high | 36.02 | 82 |
| 9 | Mistral 5 Flash · Codex · max | 34.66 | 76 |
| 10 | MiniMax M4 · Claude Code · max | 34.48 | 80 |
| 11 | Step-5 · Step Code · max | 32.80 | 81 |
| 12 | Kimi K3.1 Pro · Kimi Code · high | 31.12 | 69 |
| 13 | Qwen4 Max · Codex · high | 28.63 | 80 |
| 14 | Ling-3.3-Flash · Claude Code · max | 27.96 | 75 |
| 15 | DeepSeek V4.1 Flash · Codex · max | 27.61 | 69 |
| 16 | GLM-5.3 Flash · ZCode · max | 24.59 | 67 |
| 17 | Inkling 2 Small · Claude Code · max | 24.50 | 71 |
| 18 | GPT-6 Luna · Codex · xhigh | 22.56 | 65 |
| 19 | Qwen3.8 Flash Next · Codex · xhigh | 22.13 | 62 |
| 20 | MiMo-V2.6-Flash-MOPD · Codex · high | 19.98 | 60 |
| 21 | Qwen3.8 27B · Codex · xhigh | 17.90 | 42 |
| 22 | Seed 2.1 Turbo · TRAE CLI | 15.34 | 49 |
| 23 | Qwen3.6 35B-A3B · Codex | 5.91 | 24 |
| 24 | Qwen3.5 9B · Codex | 1.11 | 8 |

### SeeChem

[论文 v1 · 表 2（LaTeX 源码）](https://arxiv.org/pdf/2612.14655v1#page=6) · 论文 v1 表 2 · 5,421 题 · 320 个母体分子 · 5 类任务 × 3 个阶段 · 13 个 VLM · sorted by **总体严格准确率**

> 取论文 v1 表 2（由 LaTeX 源码解析，并与 PDF 文本层逐值核对）。主指标为整套严格准确率：答对题数 ÷ 全部 5,421 题；答案须符合输出格式且每个必填字段都正确。其余 15 列为同表 5 类任务 × 3 个诊断阶段的严格准确率（S1 空间关系识别、S2 化学规则应用、S3 综合推理）。零样本。输入模态子集（表 4，699 道 S2 + 480 道 S3 抽样题）、少样本结果、推理链最早失败分析（表 5）和人类多数投票（表 3，只有分阶段准确率）不计入排名。

| # | 模型 | 总体严格准确率 (%) | CIP · S1 | CIP · S2 | CIP · S3 | Re/Si · S1 | Re/Si · S2 | Re/Si · S3 | TP · S1 | TP · S2 | TP · S3 | E2 · S1 | E2 · S2 | E2 · S3 | BD · S1 | BD · S2 | BD · S3 |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-5.5 | 38.59 | 48.59 | 33.88 | 22.00 | 55.65 | 41.07 | 28.82 | 50.75 | 42.46 | 23.21 | 52.12 | 42.05 | 25.00 | 53.37 | 40.18 | 19.44 |
| 2 | Gemini 3.6 Flash | 30.60 | 29.93 | 38.74 | 26.60 | 26.49 | 27.78 | 7.94 | 27.61 | 33.18 | 24.64 | 57.00 | 44.88 | 21.67 | 27.40 | 29.91 | 25.00 |
| 3 | Qwen3-VL-32B | 25.60 | 39.56 | 29.67 | 17.60 | 27.38 | 23.13 | 8.24 | 31.72 | 22.92 | 16.79 | 49.54 | 26.19 | 23.67 | 37.67 | 16.95 | 11.67 |
| 4 | Qwen3.6-27B | 22.82 | 30.74 | 21.68 | 19.20 | 30.36 | 25.79 | 10.59 | 25.75 | 20.84 | 17.86 | 42.87 | 22.70 | 19.00 | 24.52 | 14.02 | 11.11 |
| 5 | InternVL3.5-14B | 22.52 | 38.32 | 20.11 | 17.00 | 30.06 | 27.18 | 8.82 | 24.25 | 23.64 | 19.64 | 34.30 | 20.31 | 17.33 | 23.56 | 14.90 | 9.44 |
| 6 | ChemVLM-26B | 19.06 | 28.36 | 21.98 | 12.00 | 29.31 | 16.27 | 11.47 | 24.18 | 17.15 | 6.79 | 24.76 | 18.20 | 13.33 | 28.75 | 21.99 | 10.56 |
| 7 | Qwen3-VL-8B | 18.54 | 30.94 | 21.32 | 10.80 | 20.83 | 13.02 | 7.35 | 25.37 | 18.27 | 15.71 | 34.53 | 15.29 | 12.67 | 26.92 | 16.98 | 11.11 |
| 8 | ChemDFM-X-13B | 16.34 | 22.16 | 18.39 | 13.60 | 28.15 | 20.04 | 13.24 | 19.03 | 13.67 | 10.71 | 18.89 | 9.59 | 7.67 | 24.52 | 13.20 | 11.67 |
| 9 | SmolVLM2-2.2B | 15.40 | 19.96 | 11.79 | 9.80 | 26.07 | 18.85 | 4.12 | 17.54 | 16.22 | 13.57 | 25.41 | 19.19 | 5.00 | 21.15 | 12.61 | 7.78 |
| 10 | ChemVLM-8B | 14.43 | 18.36 | 14.54 | 11.40 | 17.56 | 12.84 | 5.88 | 17.54 | 15.99 | 13.93 | 28.99 | 8.28 | 5.00 | 21.63 | 18.48 | 9.44 |
| 11 | ChemVLR-7B | 8.82 | 10.72 | 7.60 | 3.63 | 13.38 | 7.79 | 5.57 | 12.52 | 7.51 | 5.96 | 18.63 | 10.74 | 5.92 | 12.26 | 7.28 | 6.52 |
| 12 | RxnIM-7B | 6.99 | 10.80 | 4.40 | 1.20 | 15.60 | 10.79 | 7.84 | 12.61 | 9.02 | 7.36 | 0.98 | 1.09 | 0.67 | 13.48 | 9.17 | 2.78 |
| 13 | TinyChemVL-4B | 5.96 | 9.72 | 5.89 | 4.80 | 7.63 | 4.18 | 2.15 | 7.75 | 6.71 | 2.67 | 9.39 | 6.68 | 3.67 | 7.69 | 5.56 | 3.89 |


### OpticsLab

[Source](https://arxiv.org/abs/2612.13082v2) · arXiv v2 Table 4. Strict passes require specification and calibration within budget. The 75% column is Table 4’s calibrated early-pass rate (Cal+@75%B), not the specification-only rate. Groups follow the paper. This is not physical-lab success.

| Configuration | Cohort | Strict pass rate (%) | Hard (%) | Easy (%) | Calibrated pass within 75% budget (%) | Mean process (/ 1) | Normalized (/ 1) | Calibration (/ 1) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Opus 5.5 | Closed-weight | 55.0% | 51.9% | 67.5% | 40.5% | 0.835 | 0.790 | 0.790 |
| Gemini 4 Neon | Closed-weight | 43.5% | 38.8% | 62.5% | 13.0% | 0.906 | 0.865 | 0.786 |
| GPT-6.2 Sol | Closed-weight | 41.5% | 41.3% | 42.5% | 4.0% | 0.857 | 0.828 | 0.751 |
| GPT-6.1 Terra | Closed-weight | 39.0% | 33.1% | 62.5% | 8.5% | 0.799 | 0.727 | 0.726 |
| Qwen4-Max | Closed-weight | 19.5% | 14.4% | 40.0% | 9.5% | 0.781 | 0.687 | 0.628 |
| Claude Sonnet 5.5 | Closed-weight | 16.0% | 13.8% | 25.0% | 8.0% | 0.779 | 0.649 | 0.636 |
| GLM-5.3 | Large open-weight | 14.5% | 10.0% | 32.5% | 4.0% | 0.767 | 0.631 | 0.586 |
| Hy4-Flash | Large open-weight | 12.0% | 7.5% | 30.0% | 4.5% | 0.722 | 0.513 | 0.554 |
| DeepSeek-V4.1-Flash-1017 | Large open-weight | 10.0% | 5.0% | 30.0% | 1.0% | 0.739 | 0.556 | 0.601 |
| Step-5 | Large open-weight | 9.0% | 5.6% | 22.5% | 2.5% | 0.671 | 0.417 | 0.381 |
| MiniMax-M3.1-Flash | Large open-weight | 8.0% | 4.4% | 22.5% | 2.5% | 0.670 | 0.492 | 0.503 |
| GLM-5.3-Flash | Large open-weight | 2.0% | 0.0% | 10.0% | 0.5% | 0.640 | 0.320 | 0.333 |
| Qwen3.8-27B | 20B–120B open-weight | 4.5% | 0.6% | 20.0% | 3.5% | 0.583 | 0.284 | 0.282 |
| Qwen3.6-35B-A3B | 20B–120B open-weight | 1.5% | 1.3% | 2.5% | 0.0% | 0.545 | 0.185 | 0.207 |
| Gemma-4-26B-A4B | 20B–120B open-weight | 0.5% | 0.0% | 2.5% | 0.5% | 0.478 | 0.138 | 0.108 |
| GPT-OSS-120B | 20B–120B open-weight | 0.5% | 0.6% | 0.0% | 0.0% | 0.514 | 0.129 | 0.121 |
| Gemma-4-31B | 20B–120B open-weight | 0.0% | 0.0% | 0.0% | 0.0% | 0.500 | 0.213 | 0.196 |
| GPT-OSS-20B | 20B–120B open-weight | 0.0% | 0.0% | 0.0% | 0.0% | 0.338 | 0.077 | 0.066 |


### MatScout · Property extraction

[Source](https://arxiv.org/abs/2612.16907v1) · arXiv v1 Table 1. Numerical accuracy uses a 10% relative-error tolerance. Coverage is not accuracy. GPT-5.6 and Manual + Repair used 22 materials; Search + Repair used 19. Pipeline references are not a paired or model ranking.

| Configuration | Cohort | Numerical accuracy (%) | Mean coverage (%) | Median relative error (%) | Materials |
| --- | --- | --- | --- | --- | --- |
| GPT-5.6 | Standalone LLM | 49.8% | 67.2% | 2.6% | 22 |
| Manual + Repair | Pipeline references · unranked | 56.8% | 88.3% | 0.0% | 22 |
| Search + Repair | Pipeline references · unranked | 23.5% | 66.9% | 26.6% | 19 |


### MatScout · Evidence retrieval

[Source](https://arxiv.org/abs/2612.16907v1) · arXiv v1 Table 2. Ten candidates per query. Retrieval is evaluated separately from property extraction. Rows compare methods, not model identities.

| Configuration | Cohort | nDCG@10 (/ 1) | MRR (/ 1) | P@1 (/ 1) | P@5 (/ 1) | P@10 (/ 1) | Hit@1 (/ 1) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Search Agent | — | 0.915 | 0.958 | 0.917 | 0.733 | 0.650 | 0.917 |
| Random ranking | — | 0.834 | 0.787 | 0.651 | 0.650 | 0.650 | 0.651 |


### KCP · Acid–base

[Source](https://github.com/schwallergroup/KCP/blob/bc43f38a06f33473623b66c1fa11862b21e0b14a/results/accuracy.csv) · Author accuracy.csv · common/all. Strict means from the pinned author CSV, common/all. The three access settings rank independently, with different tool budgets; separate frontier-model results are not pooled. The 200 acid–base instances use four presentations of 50 directed pairs.

| Configuration | Cohort | Strict accuracy (%) |
| --- | --- | --- |
| Apertus-v1.5-70B | Graph cartridge | 53.67% |
| DeepSeek-V4-Flash | Graph cartridge | 94.33% |
| GLM-5.2 | Graph cartridge | 97.83% |
| Mistral-Small-3.2-24B | Graph cartridge | 59.83% |
| gpt-oss-120B | Graph cartridge | 92.83% |
| Qwen3.6-35B | Graph cartridge | 93.83% |
| Apertus-v1.5-70B | BM25 retrieval | 74.00% |
| DeepSeek-V4-Flash | BM25 retrieval | 87.67% |
| GLM-5.2 | BM25 retrieval | 90.00% |
| Mistral-Small-3.2-24B | BM25 retrieval | 81.50% |
| gpt-oss-120B | BM25 retrieval | 78.50% |
| Qwen3.6-35B | BM25 retrieval | 88.50% |
| Apertus-v1.5-70B | Closed book | 27.17% |
| DeepSeek-V4-Flash | Closed book | 61.50% |
| GLM-5.2 | Closed book | 58.50% |
| Mistral-Small-3.2-24B | Closed book | 46.17% |
| gpt-oss-120B | Closed book | 53.17% |
| Qwen3.6-35B | Closed book | 42.33% |


### KCP · 1 hop

[Source](https://github.com/schwallergroup/KCP/blob/bc43f38a06f33473623b66c1fa11862b21e0b14a/results/accuracy.csv) · Author accuracy.csv · common/all. Strict means from the pinned author CSV, common/all. The three access settings rank independently, with different tool budgets; separate frontier-model results are not pooled. The 200 acid–base instances use four presentations of 50 directed pairs.

| Configuration | Cohort | Strict accuracy (%) |
| --- | --- | --- |
| Apertus-v1.5-70B | Graph cartridge | 35.00% |
| DeepSeek-V4-Flash | Graph cartridge | 98.33% |
| GLM-5.2 | Graph cartridge | 98.75% |
| Mistral-Small-3.2-24B | Graph cartridge | 70.00% |
| gpt-oss-120B | Graph cartridge | 75.83% |
| Qwen3.6-35B | Graph cartridge | 90.42% |
| Apertus-v1.5-70B | BM25 retrieval | 64.17% |
| DeepSeek-V4-Flash | BM25 retrieval | 65.00% |
| GLM-5.2 | BM25 retrieval | 74.17% |
| Mistral-Small-3.2-24B | BM25 retrieval | 61.25% |
| gpt-oss-120B | BM25 retrieval | 62.08% |
| Qwen3.6-35B | BM25 retrieval | 61.67% |
| Apertus-v1.5-70B | Closed book | 43.75% |
| DeepSeek-V4-Flash | Closed book | 64.17% |
| GLM-5.2 | Closed book | 65.00% |
| Mistral-Small-3.2-24B | Closed book | 60.83% |
| gpt-oss-120B | Closed book | 62.92% |
| Qwen3.6-35B | Closed book | 64.58% |


### KCP · 2 hops

[Source](https://github.com/schwallergroup/KCP/blob/bc43f38a06f33473623b66c1fa11862b21e0b14a/results/accuracy.csv) · Author accuracy.csv · common/all. Strict means from the pinned author CSV, common/all. The three access settings rank independently, with different tool budgets; separate frontier-model results are not pooled. The 200 acid–base instances use four presentations of 50 directed pairs.

| Configuration | Cohort | Strict accuracy (%) |
| --- | --- | --- |
| Apertus-v1.5-70B | Graph cartridge | 40.00% |
| DeepSeek-V4-Flash | Graph cartridge | 99.58% |
| GLM-5.2 | Graph cartridge | 94.58% |
| Mistral-Small-3.2-24B | Graph cartridge | 65.83% |
| gpt-oss-120B | Graph cartridge | 90.00% |
| Qwen3.6-35B | Graph cartridge | 91.25% |
| Apertus-v1.5-70B | BM25 retrieval | 64.17% |
| DeepSeek-V4-Flash | BM25 retrieval | 66.67% |
| GLM-5.2 | BM25 retrieval | 59.17% |
| Mistral-Small-3.2-24B | BM25 retrieval | 48.33% |
| gpt-oss-120B | BM25 retrieval | 59.17% |
| Qwen3.6-35B | BM25 retrieval | 65.42% |
| Apertus-v1.5-70B | Closed book | 31.67% |
| DeepSeek-V4-Flash | Closed book | 65.83% |
| GLM-5.2 | Closed book | 70.00% |
| Mistral-Small-3.2-24B | Closed book | 50.00% |
| gpt-oss-120B | Closed book | 72.50% |
| Qwen3.6-35B | Closed book | 74.17% |


### KCP · 3 hops

[Source](https://github.com/schwallergroup/KCP/blob/bc43f38a06f33473623b66c1fa11862b21e0b14a/results/accuracy.csv) · Author accuracy.csv · common/all. Strict means from the pinned author CSV, common/all. The three access settings rank independently, with different tool budgets; separate frontier-model results are not pooled. The 200 acid–base instances use four presentations of 50 directed pairs.

| Configuration | Cohort | Strict accuracy (%) |
| --- | --- | --- |
| Apertus-v1.5-70B | Graph cartridge | 27.50% |
| DeepSeek-V4-Flash | Graph cartridge | 99.58% |
| GLM-5.2 | Graph cartridge | 100.00% |
| Mistral-Small-3.2-24B | Graph cartridge | 72.92% |
| gpt-oss-120B | Graph cartridge | 76.25% |
| Qwen3.6-35B | Graph cartridge | 86.25% |
| Apertus-v1.5-70B | BM25 retrieval | 60.00% |
| DeepSeek-V4-Flash | BM25 retrieval | 41.25% |
| GLM-5.2 | BM25 retrieval | 45.83% |
| Mistral-Small-3.2-24B | BM25 retrieval | 45.00% |
| gpt-oss-120B | BM25 retrieval | 46.25% |
| Qwen3.6-35B | BM25 retrieval | 45.83% |
| Apertus-v1.5-70B | Closed book | 28.75% |
| DeepSeek-V4-Flash | Closed book | 67.50% |
| GLM-5.2 | Closed book | 66.67% |
| Mistral-Small-3.2-24B | Closed book | 56.67% |
| gpt-oss-120B | Closed book | 47.50% |
| Qwen3.6-35B | Closed book | 55.83% |


### StormDesk · Track error

[Source](https://arxiv.org/abs/2612.07644v1) · arXiv v1 Table 2. Lower error is better; horizons are not averaged. Static, supervised, unbounded and track-only references are separate. Unreported intensity scores are not zero. Not an operational forecast.

| Configuration | Cohort | 24 h (km) | 48 h (km) | 72 h (km) |
| --- | --- | --- | --- | --- |
| Hybrid prior | Static references | 70.0 | 124.1 | 213.7 |
| Convex, global | Static references | 69.5 | 123.5 | 209.1 |
| Convex, basin × lead | Static references | 65.9 | 117.0 | 197.5 |
| Gate + stack | Supervised references | 65.5 | 117.6 | 179.5 |
| Gate factors in office assembly | Supervised references | 65.4 | 117.2 | 181.1 |
| AIWP post-processor | Supervised references | 70.0 | 124.1 | 213.7 |
| Gate + stack · unbounded | Unbounded reference | 64.4 | 116.0 | 175.7 |
| StormDesk 14B | Zero-shot LLM policies | 71.5 | 127.4 | 209.7 |
| StormDesk 14B · 4-bit AWQ | Zero-shot LLM policies | 71.3 | 128.9 | 215.7 |
| StormDesk 72B · 4-bit AWQ | Zero-shot LLM policies | 73.6 | 130.8 | 215.1 |
| StormDesk 72B | Zero-shot LLM policies | 73.5 | 130.1 | 216.1 |
| StormDesk gpt-oss-120b | Zero-shot LLM policies | 85.0 | 150.8 | 243.7 |
| Single agent, self-refine | Zero-shot LLM policies | 71.3 | 126.3 | 212.5 |
| Office + gate advice | Zero-shot LLM policies | 68.9 | 123.0 | 204.1 |
| Office + explicit features | Zero-shot LLM policies | 85.1 | 149.1 | 232.5 |
| Office + worked examples | Zero-shot LLM policies | 103.1 | 198.9 | 282.5 |
| Zero-shot 14B | Track-only · separate training setups | 70.1 | 126.2 | 208.2 |
| LoRA-tuned 14B | Track-only · separate training setups | 65.3 | 115.9 | 180.6 |


### StormDesk · Intensity MAE

[Source](https://arxiv.org/abs/2612.07644v1) · arXiv v1 Table 2. Lower error is better; horizons are not averaged. Static, supervised, unbounded and track-only references are separate. Unreported intensity scores are not zero. Not an operational forecast.

| Configuration | Cohort | 24 h (kt) | 48 h (kt) | 72 h (kt) |
| --- | --- | --- | --- | --- |
| Hybrid prior | Static references | 12.0 | 16.4 | 17.9 |
| Gate + stack | Supervised references | 11.2 | 15.6 | 17.8 |
| AIWP post-processor | Supervised references | 10.5 | 13.6 | 14.8 |
| Gate + stack · unbounded | Unbounded reference | 10.9 | 15.2 | 17.1 |
| StormDesk 14B | Zero-shot LLM policies | 12.5 | 16.8 | 18.5 |
| StormDesk 14B · 4-bit AWQ | Zero-shot LLM policies | 12.3 | 16.9 | 18.1 |
| StormDesk 72B · 4-bit AWQ | Zero-shot LLM policies | 12.8 | 16.4 | 17.5 |
| StormDesk 72B | Zero-shot LLM policies | 12.6 | 16.9 | 17.6 |
| StormDesk gpt-oss-120b | Zero-shot LLM policies | 12.3 | 16.4 | 18.0 |
| Single agent, self-refine | Zero-shot LLM policies | 11.8 | 16.5 | 18.0 |
| Office + gate advice | Zero-shot LLM policies | 12.3 | 16.7 | 18.4 |
| Office + explicit features | Zero-shot LLM policies | 12.4 | 16.7 | 18.4 |
| Office + worked examples | Zero-shot LLM policies | 12.7 | 16.7 | 18.9 |

### DogmaBench

[官方榜 data.js（updated 2026-12-21）](https://dogmabench.com/) · v0.1.0 · 46 项任务（DNA 10 / RNA 11 / 蛋白质 12 / 跨模态 13）· 16 个模型–框架配置 · sorted by **Pass@1** (higher is better).

> 取官方榜 data.js（标注 updated 2026-12-21，version 0.1），Pass@1 与分模态通过数由 46 项逐任务结果汇总，与作者 README 给出的 15.2%–67.4% 区间一致。Pass@1 为通过任务数 ÷ 46；Scientific Completion 为 46 项任务的均值，是单独指标，不并入 Pass@1 也不参与排名。每行是一个模型–框架配置，不是单独模型成绩。主榜 16 个配置；作者另做的上下文窗口消融（DeepSeek V4.1 Flash 与 GPT-6.1 Terra 在 DSH 下 128K/256K/500K/1M）不进主榜。只展示汇总成绩，不镜像任务包、解答或轨迹。 新增 Muse Wonder 1.0，原有 15 行汇总不变。

| Rank | Model / system | Pass@1 (%) | 通过任务数 (/ 46) | Scientific Completion (%) | DNA (%) | RNA (%) | 蛋白质 (%) | 跨模态 (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6.2 Astra · Codex · max | 67.39% (31/46) | 31 | 85.81% | 80.00% (8/10) | 72.73% (8/11) | 75.00% (9/12) | 46.15% (6/13) |
| 2 | GPT-6 Astra · Codex · max | 63.04% (29/46) | 29 | 89.24% | 60.00% (6/10) | 54.55% (6/11) | 66.67% (8/12) | 69.23% (9/13) |
| 3 | GPT-6.1 Terra · Codex · max | 56.52% (26/46) | 26 | 88.99% | 60.00% (6/10) | 63.64% (7/11) | 58.33% (7/12) | 46.15% (6/13) |
| 4 | GPT-6.2 Sol · Codex · max | 54.35% (25/46) | 25 | 85.61% | 60.00% (6/10) | 54.55% (6/11) | 58.33% (7/12) | 46.15% (6/13) |
| 5 | Gemini 4 Hydrogen · Antigravity · xhigh | 50.00% (23/46) | 23 | 77.11% | 80.00% (8/10) | 36.36% (4/11) | 41.67% (5/12) | 46.15% (6/13) |
| 6 | GPT-6.1 Sol · Codex · max | 43.48% (20/46) | 20 | 89.23% | 50.00% (5/10) | 45.45% (5/11) | 33.33% (4/12) | 46.15% (6/13) |
| 6 | Claude Opus 5 · Claude Code · max | 43.48% (20/46) | 20 | 84.44% | 50.00% (5/10) | 45.45% (5/11) | 41.67% (5/12) | 38.46% (5/13) |
| 6 | Gemini 4 Carbon · Antigravity · high | 43.48% (20/46) | 20 | 70.10% | 70.00% (7/10) | 45.45% (5/11) | 41.67% (5/12) | 23.08% (3/13) |
| 9 | GPT-5.6 Sol · Codex · max | 41.30% (19/46) | 19 | 81.83% | 50.00% (5/10) | 36.36% (4/11) | 41.67% (5/12) | 38.46% (5/13) |
| 10 | Muse Wonder 1.0 · Muse Code · max | 32.61% (15/46) | 15 | 78.21% | 40.00% (4/10) | 27.27% (3/11) | 41.67% (5/12) | 23.08% (3/13) |
| 11 | DeepSeek V4.1 Flash · DSH · max | 28.26% (13/46) | 13 | 72.55% | 40.00% (4/10) | 27.27% (3/11) | 16.67% (2/12) | 30.77% (4/13) |
| 11 | MiniMax-M4 · Mcode · max | 28.26% (13/46) | 13 | 77.12% | 60.00% (6/10) | 18.18% (2/11) | 16.67% (2/12) | 23.08% (3/13) |
| 13 | Kimi K3.1 Pro · Kimi Code · max | 23.91% (11/46) | 11 | 71.40% | 40.00% (4/10) | 9.09% (1/11) | 33.33% (4/12) | 15.38% (2/13) |
| 14 | Qwen4-Max · Qwen Code · max | 21.74% (10/46) | 10 | 75.16% | 20.00% (2/10) | 9.09% (1/11) | 25.00% (3/12) | 30.77% (4/13) |
| 15 | GPT-5.6 Terra · Codex · max | 17.39% (8/46) | 8 | 74.61% | 30.00% (3/10) | 18.18% (2/11) | 16.67% (2/12) | 7.69% (1/13) |
| 16 | GLM-5.3 · Zcode · max | 15.22% (7/46) | 7 | 70.20% | 0.00% (0/10) | 27.27% (3/11) | 16.67% (2/12) | 15.38% (2/13) |

### Physics First Exam (PFE)

[Source](https://arxiv.org/html/2612.17605v1) · 论文 v1 · 表 2 · 论文 v1 · 110 项实验 · 5 个学科 · 9 个模型–框架组合

> 取论文 v1 表 2 的通过率（%），主指标为 110 项实验的总体通过率，按学科列出力学 28、光学 26、电磁学 26、热力学 15、现代物理 15 项。通过为二元判定，部分完成或子目标得分不计入。每行是模型–框架组合；同一开源模型在 Codex 与 Claude Code 下分列。推理强度统一为 high，每题只允许一次尝试，工具调用上限 500 次。真实的 0.0 保留为 0。

| Rank | Configuration | 总体通过率 (%) | 力学 (%) | 光学 (%) | 电磁学 (%) | 热力学 (%) | 现代物理 (%) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | GPT-6-Astra · Codex | 50.0% | 39.3% | 65.4% | 46.2% | 40.0% | 60.0% |
| 2 | Claude-Opus-5.5 · Claude Code | 43.6% | 32.1% | 53.8% | 38.5% | 46.7% | 53.3% |
| 3 | GPT-6.1-Sol · Codex | 36.4% | 25.0% | 42.3% | 23.1% | 40.0% | 66.7% |
| 4 | Kimi-K3.1 · Claude Code | 11.8% | 10.7% | 15.4% | 7.7% | 0.0% | 26.7% |
| 5 | Kimi-K3.1 · Codex | 10.9% | 7.1% | 7.7% | 3.8% | 13.3% | 33.3% |
| 6 | DeepSeek-V4.1-Flash · Codex | 10.0% | 10.7% | 15.4% | 11.5% | 0.0% | 6.7% |
| 7 | GLM-5.3-Flash · Codex | 9.1% | 7.1% | 15.4% | 7.7% | 6.7% | 6.7% |
| 8 | DeepSeek-V4.1-Flash · Claude Code | 8.2% | 10.7% | 11.5% | 7.7% | 0.0% | 6.7% |
| 8 | GLM-5.3-Flash · Claude Code | 8.2% | 3.6% | 19.2% | 7.7% | 0.0% | 6.7% |

### MatQuant

[Source](https://arxiv.org/html/2612.15768v1) · 论文 v1 · 表 4 · 论文 v1 · 800 组图表–问题（383 篇材料论文）· 26 个配置

> 取论文 v1 表 4。成功率按每题给定的误差容忍度 τ 判定；τ/4 与 τ/10 两列只在 661 道数值答案题上计算。相对误差为绝对值百分比。三组设置分开排名：一次性作答的 VLM（含 CodeV-RL、ReFocus-FT 等已有方法）、编码 / 视觉智能体、作者的 Plan–Measure–Verify 框架（MatQuant）。τ 口径的成功率不与其他基准的准确率混比。

| Rank | Configuration | Setting | 成功率 @τ (%) | 成功率 @τ/4 (%) | 成功率 @τ/10 (%) | 平均相对误差 (%) | P90 相对误差 (%) | P99 相对误差 (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | GPT-6.1 Terra | One-shot VLMs and existing methods | 94.12% | 63.99% | 41.75% | 4.83% | 12.40% | 52.76% |
| 2 | GPT-6.1 Sol | One-shot VLMs and existing methods | 92.62% | 61.27% | 36.76% | 5.95% | 13.98% | 65.11% |
| 3 | Gemini 4 Carbon | One-shot VLMs and existing methods | 92.12% | 66.41% | 42.06% | 5.90% | 9.09% | 56.27% |
| 4 | Claude Opus 5.5 | One-shot VLMs and existing methods | 89.50% | 54.46% | 34.95% | 6.29% | 15.10% | 61.34% |
| 5 | GPT-6 Luna | One-shot VLMs and existing methods | 84.12% | 45.54% | 29.65% | 11.40% | 25.00% | 114.20% |
| 6 | Claude Sonnet 5.5 | One-shot VLMs and existing methods | 82.50% | 46.14% | 28.74% | 10.85% | 24.99% | 102.23% |
| 7 | Claude Haiku 5.5 | One-shot VLMs and existing methods | 79.38% | 44.02% | 27.99% | 11.35% | 26.87% | 122.89% |
| 8 | Qwen3.8-27B | One-shot VLMs and existing methods | 65.50% | 28.14% | 17.55% | 24.65% | 46.43% | 259.86% |
| 9 | Gemma-4-12B | One-shot VLMs and existing methods | 64.25% | 28.14% | 16.79% | 25.59% | 55.19% | 342.15% |
| 10 | Gemma-4-31B | One-shot VLMs and existing methods | 62.75% | 24.51% | 15.43% | 23.51% | 50.10% | 236.21% |
| 11 | DeepSeek-V4.1-Flash | One-shot VLMs and existing methods | 55.50% | 22.09% | 14.98% | 255.21% | 87.61% | 475.58% |
| 12 | Qwen3-VL-8B | One-shot VLMs and existing methods | 37.75% | 13.31% | 10.14% | 261.34% | 125.43% | 834.98% |
| 13 | CodeV-RL | One-shot VLMs and existing methods | 31.12% | 10.29% | 7.72% | 1997.68% | 174.36% | 2376.52% |
| 14 | ReFocus-FT (Phi-3.5-Vision) | One-shot VLMs and existing methods | 22.50% | 6.05% | 4.69% | 738.70% | 332.58% | 5380.46% |
| 1 | Visual Sketchpad (GPT-6.1 Terra) | Coding / VLM agents | 97.12% | 74.13% | 49.02% | 3.40% | 7.20% | 46.40% |
| 2 | Claude Code (Opus-5.5 xhigh) | Coding / VLM agents | 97.00% | 79.12% | 55.98% | 4.38% | 6.37% | 49.49% |
| 3 | CharTool (GPT-6.1 Terra) | Coding / VLM agents | 94.38% | 74.58% | 49.92% | 3.39% | 6.86% | 52.48% |
| 4 | Codex (GPT-6.1-Sol xhigh) | Coding / VLM agents | 93.62% | 62.33% | 39.64% | 4.34% | 9.53% | 44.42% |
| 5 | ReFocus (GPT-6.1 Terra) | Coding / VLM agents | 93.12% | 63.09% | 42.21% | 4.24% | 10.00% | 49.55% |
| 6 | CharTool (GPT-6 Luna) | Coding / VLM agents | 87.88% | 57.64% | 35.40% | 7.86% | 15.91% | 99.24% |
| 7 | Visual Sketchpad (GPT-6 Luna) | Coding / VLM agents | 86.00% | 52.04% | 35.55% | 11.01% | 21.34% | 103.59% |
| 8 | ReFocus (GPT-6 Luna) | Coding / VLM agents | 83.00% | 45.84% | 29.80% | 9.65% | 25.96% | 93.07% |
| 1 | MatQuant (GPT-6.1 Terra) | MatQuant · Plan–Measure–Verify harness | 97.62% | 79.88% | 57.49% | 2.74% | 5.11% | 39.18% |
| 2 | MatQuant (GPT-6 Luna) | MatQuant · Plan–Measure–Verify harness | 96.38% | 72.62% | 52.65% | 3.16% | 7.00% | 37.84% |
| 3 | MatQuant (Sonnet 5.5) | MatQuant · Plan–Measure–Verify harness | 94.75% | 73.83% | 51.29% | 3.03% | 7.39% | 39.00% |
| 4 | MatQuant (Haiku 5.5) | MatQuant · Plan–Measure–Verify harness | 88.38% | 65.81% | 47.96% | 4.37% | 8.22% | 53.83% |

### ChemVerse · Easy

[Source](https://arxiv.org/html/2612.19752v1#S4) · 论文 v1 · 表 1 · 论文 v1 · Easy · 20 个世界 × 3 次 · 8 个模型

> 取论文 v1 表 1。成功包括在可解世界上被接受的合成，以及在不可解世界上正确判定不可行，因此不是合成成功率。Pass@1 是每个模型–难度格子 60 次运行（20 个世界 × 3 次）的平均成功率；Pass@3 是三次中至少一次成功的世界数 ÷ 20；Pass³ 是三次全部成功的世界数 ÷ 20。难度分开排名，不跨难度平均。 Claude 5 Opus 只评了 Hard，不在本视图。

| Rank | Configuration | Pass@1 (%) | Pass@3 (%) | Pass³ (%) |
| --- | --- | --- | --- | --- |
| 1 | GPT-6 sol | 95.0% | 95.0% (19/20) | 95.0% (19/20) |
| 2 | GPT-5.5 | 70.0% | 95.0% (19/20) | 40.0% (8/20) |
| 3 | Qwen3.8 Max | 43.3% | 70.0% (14/20) | 20.0% (4/20) |
| 4 | Claude 4.6 Sonnet | 20.0% | 30.0% (6/20) | 10.0% (2/20) |
| 4 | DeepSeek V4 Pro | 20.0% | 35.0% (7/20) | 10.0% (2/20) |
| 6 | GLM-5.2 | 15.0% | 25.0% (5/20) | 10.0% (2/20) |
| 6 | Doubao Seed 2.0 | 15.0% | 30.0% (6/20) | 5.0% (1/20) |
| 8 | Qwen3.7 Plus | 6.7% | 10.0% (2/20) | 5.0% (1/20) |

### ChemVerse · Medium

[Source](https://arxiv.org/html/2612.19752v1#S4) · 论文 v1 · 表 1 · 论文 v1 · Medium · 20 个世界 × 3 次 · 8 个模型

> 取论文 v1 表 1。成功包括在可解世界上被接受的合成，以及在不可解世界上正确判定不可行，因此不是合成成功率。Pass@1 是每个模型–难度格子 60 次运行（20 个世界 × 3 次）的平均成功率；Pass@3 是三次中至少一次成功的世界数 ÷ 20；Pass³ 是三次全部成功的世界数 ÷ 20。难度分开排名，不跨难度平均。 Claude 5 Opus 只评了 Hard，不在本视图。真实的 0.0 保留为 0。

| Rank | Configuration | Pass@1 (%) | Pass@3 (%) | Pass³ (%) |
| --- | --- | --- | --- | --- |
| 1 | GPT-6 sol | 96.7% | 100.0% (20/20) | 95.0% (19/20) |
| 2 | GPT-5.5 | 51.7% | 75.0% (15/20) | 20.0% (4/20) |
| 3 | Qwen3.8 Max | 31.7% | 65.0% (13/20) | 5.0% (1/20) |
| 4 | Qwen3.7 Plus | 3.3% | 10.0% (2/20) | 0.0% (0/20) |
| 5 | Claude 4.6 Sonnet | 1.7% | 5.0% (1/20) | 0.0% (0/20) |
| 5 | GLM-5.2 | 1.7% | 5.0% (1/20) | 0.0% (0/20) |
| 7 | DeepSeek V4 Pro | 0.0% | 0.0% (0/20) | 0.0% (0/20) |
| 7 | Doubao Seed 2.0 | 0.0% | 0.0% (0/20) | 0.0% (0/20) |

### ChemVerse · Hard

[Source](https://arxiv.org/html/2612.19752v1#S4) · 论文 v1 · 表 1 · 论文 v1 · Hard · 20 个世界 × 3 次 · 4 个模型

> 取论文 v1 表 1。成功包括在可解世界上被接受的合成，以及在不可解世界上正确判定不可行，因此不是合成成功率。Pass@1 是每个模型–难度格子 60 次运行（20 个世界 × 3 次）的平均成功率；Pass@3 是三次中至少一次成功的世界数 ÷ 20；Pass³ 是三次全部成功的世界数 ÷ 20。难度分开排名，不跨难度平均。 本视图按 Pass@3 排名。GPT-5.5 的 Hard Pass@1 未收录：表 1 写 53.3%（相当于 32/60），而表 2 给出 27 次被接受的合成加 3 次正确的不可行判定，按论文定义是 30/60（50.0%），两处对不上，待作者澄清。Claude 4.6 Sonnet、DeepSeek V4 Pro、GLM-5.2、Doubao Seed 2.0、Qwen3.7 Plus 没有做完整 Hard 评测，属于未报告而不是 0。 其余三个模型的 Hard Pass@1 见表 1：GPT-6 sol 83.3、Qwen3.8 Max 18.3、Claude 5 Opus 8.3。

| Rank | Configuration | Pass@3 (%) | Pass³ (%) |
| --- | --- | --- | --- |
| 1 | GPT-5.5 | 90.0% (18/20) | 20.0% (4/20) |
| 2 | GPT-6 sol | 85.0% (17/20) | 80.0% (16/20) |
| 3 | Qwen3.8 Max | 45.0% (9/20) | 0.0% (0/20) |
| 4 | Claude 5 Opus | 20.0% (4/20) | 0.0% (0/20) |

### EarthDataBench

[论文 v1 · 表 3](https://arxiv.org/html/2612.29183v1#S4.T3) · 40 tasks · 17 model–harness configurations

> Table 3 Base setting. Four configurations have three runs and the others one. Score is not a pass rate; pooled 150/1,000 and references are not ranked.

| Configuration | Score (/ 100) | Delivery (%) | Scientific consistency (%) | Expert (%) | Beyond expert (%) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| GPT-6-Astra · Codex | 35.5 | 94.2 | 69.2 | 15.8 | 0.8 |
| DeepSeek-V4.1-Flash · Codex | 35.5 | 90.0 | 65.0 | 25.0 | 0.0 |
| Kimi K3.1 Pro · Codex | 35.5 | 95.0 | 70.0 | 15.8 | 0.8 |
| GLM-5.3 · Codex | 34.2 | 91.7 | 61.7 | 19.2 | 0.0 |
| Kimi K3.1 Pro · Claude Code | 33.5 | 95.0 | 65.0 | 12.5 | 0.0 |
| DeepSeek-V4.1-Flash · Claude Code | 33.0 | 82.5 | 67.5 | 17.5 | 0.0 |
| GLM-5.3 · Claude Code | 32.8 | 85.0 | 65.0 | 15.8 | 2.5 |
| DeepSeek-V4-Flash · Codex | 31.5 | 85.0 | 57.5 | 15.0 | 0.0 |
| GLM-5.3-Flash · Claude Code | 30.5 | 80.0 | 55.0 | 17.5 | 2.5 |
| GLM-5.3 · EvoScientist | 29.5 | 80.0 | 55.0 | 15.0 | 2.5 |
| GLM-5.3-Flash · Codex | 29.0 | 85.0 | 52.5 | 12.5 | 0.0 |
| GPT-5.6-Sol · Codex | 28.5 | 85.0 | 45.0 | 12.5 | 0.0 |
| GLM-5-Turbo · Codex | 28.0 | 82.5 | 50.0 | 15.0 | 0.0 |
| GPT-6-Luna · Codex | 27.0 | 80.0 | 47.5 | 10.0 | 0.0 |
| Qwen3.8-27B · Codex | 24.5 | 72.5 | 45.0 | 10.0 | 0.0 |
| Kimi K2.6 · Codex | 24.5 | 72.5 | 45.0 | 10.0 | 0.0 |
| GLM-5.3 · Open-Science | 15.0 | 62.5 | 32.5 | 2.5 | 0.0 |

### AutoCV-Bench · Independent Agent

[论文 v1 · 表 2](https://arxiv.org/html/2612.29408v1#S6) · 46 tasks · Independent Agent

> The model implements alone.

| Configuration | Mean task score (/ 100) | Estimated development spend (USD / run) |
| :--- | ---: | ---: |
| Claude Fable 5.2 | 72.1 | 22.78 |
| Gemini 4 Neon | 71.2 | 11.22 |
| GPT-6 Astra | 68.5 | 22.61 |
| Muse Wonder Full | 64.0 | 8.16 |

### AutoCV-Bench · CV Expert

[论文 v1 · 表 2](https://arxiv.org/html/2612.29408v1#S6) · 46 tasks · CV Expert

> A model advises a fixed implementer; spend includes both roles. Results cover all six domains, not a scientific subset. Estimated development spend is not all-in cost.

| Configuration | Mean task score (/ 100) | Estimated development spend (USD / run) |
| :--- | ---: | ---: |
| Gemini 4 Neon | 72.8 | 8.57 |
| Claude Fable 5.2 | 70.2 | 6.33 |
| GPT-6 Astra | 68.5 | 7.65 |
| Muse Wonder Full | 66.5 | 3.81 |

### StructReveal-Bench

[论文 v1 · 表 3](https://arxiv.org/html/2612.22335v1) · Paper v1 · 300 tasks · 12 configurations

> Mean verification accuracy over three runs. The overall accuracy annotation is the sample SD, not a confidence interval. Explanation metrics are excluded.

| Configuration | Verification accuracy (/ 1) | Easy (/ 1) | Medium (/ 1) | Hard (/ 1) |
| :--- | ---: | ---: | ---: | ---: |
| GPT-5.4 · PlotPilot | 0.711 ± 0.012 | 0.874 | 0.748 | 0.602 |
| Qwen3.7-plus · PlotPilot | 0.689 ± 0.015 | 0.836 | 0.739 | 0.576 |
| Qwen3.7-plus · TaskWeaver | 0.669 ± 0.023 | 0.831 | 0.703 | 0.563 |
| DeepSeek V3.2 · PlotPilot | 0.654 ± 0.017 | 0.765 | 0.673 | 0.587 |
| GPT-5.4 · PandasAI | 0.644 ± 0.016 | 0.749 | 0.691 | 0.556 |
| GPT-5.4 · SheetAgent | 0.640 ± 0.009 | 0.847 | 0.682 | 0.506 |
| Qwen3.7-plus · PandasAI | 0.632 ± 0.017 | 0.792 | 0.630 | 0.558 |
| Qwen3.7-plus · SheetAgent | 0.629 ± 0.032 | 0.776 | 0.627 | 0.561 |
| GPT-5.4 · TaskWeaver | 0.622 ± 0.017 | 0.787 | 0.706 | 0.473 |
| DeepSeek V3.2 · TaskWeaver | 0.460 ± 0.022 | 0.689 | 0.445 | 0.364 |
| DeepSeek V3.2 · SheetAgent | 0.436 ± 0.011 | 0.694 | 0.470 | 0.284 |
| DeepSeek V3.2 · PandasAI | 0.414 ± 0.019 | 0.617 | 0.448 | 0.289 |

### PL-Bench

[论文 v1 · 表 1](https://arxiv.org/html/2612.24169v1) · 100 Rocq tasks · 5 high-reasoning configurations

> Counts of Rocq-checked tasks, not the 145 target theorems. All configurations use high reasoning.

| Configuration | Solved within five hours (/ 100) | Solved on first turn (/ 100) |
| :--- | ---: | ---: |
| GPT-6.2 Astra · Codex | 99 | 93 |
| GPT-6.2 Sol · Codex | 97 | 88 |
| Claude Opus 5.5 · Claude Code | 97 | 88 |
| Claude Sonnet 5.5 · Claude Code | 90 | 77 |
| DeepSeek Flash · Claude Code | 56 | 37 |

### Physical Reasoning for Robotics

[论文 v1 · 表 III](https://arxiv.org/html/2612.25837v1) · 200 text cases · one run

> Compares model, tool and architecture configurations on text cases, not embodied trials. The tool-ablated score is separate; PyBullet is an unranked reference.

| Configuration | Composite (/ 1) | Without tool term (/ 1) | Numeric (/ 1) | Motion (/ 1) | Reasoning (/ 1) | Tool use (/ 1) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-5.1 · A9 Hybrid | 0.676 | 0.685 | 0.802 | 0.635 | 0.645 | 0.650 |
| GPT-5 · A7 Python | 0.658 | 0.682 | 0.807 | 0.650 | 0.631 | 0.587 |
| GPT-5.1 · A6 RAG | 0.548 | 0.638 | 0.811 | 0.648 | 0.548 | 0.277 |
| GPT-4o · A3 CoT | 0.386 | 0.487 | 0.284 | 0.401 | 0.620 | 0.101 |
| PyBullet · A8 Simulation (unranked) | 0.378 | 0.482 | 0.652 | 0.566 | 0.366 | 0.065 |
| GPT-5.1 · A2 Reasoning | 0.278 | 0.361 | 0.685 | 0.570 | 0.120 | 0.034 |
| GPT-4o · A1 Vanilla | 0.157 | 0.205 | 0.264 | 0.376 | 0.112 | 0.014 |

### SciProgramBench · Original executable available

[论文 v1 · 表 2](https://arxiv.org/html/2612.26678v1) · 25 个软件 · 6 领域 · 15 个配置 · sorted by **Case pass（全部）** (higher is better).

> 按产品平均的 case pass 和 LRR；错误答案率为科研已答案例的汇总条件比例。32,708 个隐藏用例（4,825 个独立验证），并非 pooled pass rate 或完整软件重建率。两种协议独立。

| Rank | Model / system | Case pass（全部） (%) | Case pass（程序） (%) | Case pass（科研） (%) | LRR（全部） (%) | LRR（程序） (%) | LRR（科研） (%) | 错误答案率 (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude Opus 5.5 · Claude Code | 62.8% | 62.8% | 62.8% | 17.6% | 17.3% | 18.2% | 16.7% |
| 2 | GPT-6 Astra · Codex | 59.0% | 54.1% | 60.3% | 9.4% | 5.5% | 10.2% | 26.3% |
| 3 | GPT-6 Sol · Codex | 40.6% | 40.9% | 40.6% | 4.1% | 2.3% | 5.0% | 43.2% |
| 4 | Claude Sonnet 5.5 · Claude Code | 37.9% | 38.5% | 38.3% | 7.3% | 6.9% | 7.5% | 29.3% |
| 5 | GPT-6.1 Terra · Codex | 34.1% | 38.8% | 33.6% | 3.0% | 1.6% | 3.7% | 42.7% |
| 6 | Gemini 4 Hydrogen · Antigravity CLI | 24.2% | 25.4% | 24.6% | 2.1% | 3.9% | 1.9% | 55.3% |
| 7 | Claude Haiku 5.5 · Claude Code | 22.8% | 24.3% | 22.2% | 1.5% | 1.6% | 1.5% | 49.6% |
| 8 | DeepSeek V4.1 Flash · DeepSeek Harness | 21.3% | 24.7% | 20.4% | 1.1% | 1.4% | 1.2% | 63.5% |
| 9 | GLM-5.3-Flash · Claude Code | 14.2% | 19.6% | 13.1% | 0.4% | 0.6% | 0.3% | 67.9% |
| 10 | Gemini 3.8 Flash · Antigravity CLI | 14.0% | 18.7% | 13.1% | 0.7% | 0.8% | 0.7% | 72.9% |
| 11 | GPT-6 Luna · Codex | 7.8% | 10.8% | 7.1% | 0.2% | 0.3% | 0.1% | 74.1% |
| 12 | Nemotron 3.5 Super VL · Codex | 4.9% | 7.6% | 4.4% | 0.1% | 0.0% | 0.1% | 84.4% |
| 13 | Nemotron 3.5 Lightning · Codex | 1.4% | 2.3% | 1.3% | 0.0% | 0.0% | 0.0% | 94.2% |
| 14 | Qwen3.8-27B · Qwen Code | 1.3% | 2.0% | 1.2% | 0.0% | 0.0% | 0.0% | 83.7% |
| 15 | gpt-oss-120b · Codex | 0.9% | 1.6% | 0.7% | 0.0% | 0.0% | 0.0% | 96.9% |

### SciProgramBench · Documentation only

[论文 v1 · 表 2](https://arxiv.org/html/2612.26678v1) · 25 个软件 · 6 领域 · 15 个配置 · sorted by **Case pass（全部）** (higher is better).

> 按产品平均的 case pass 和 LRR；错误答案率为科研已答案例的汇总条件比例。32,708 个隐藏用例（4,825 个独立验证），并非 pooled pass rate 或完整软件重建率。两种协议独立。

| Rank | Model / system | Case pass（全部） (%) | Case pass（程序） (%) | Case pass（科研） (%) | LRR（全部） (%) | LRR（程序） (%) | LRR（科研） (%) | 错误答案率 (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6 Astra · Codex | 34.3% | 32.2% | 35.4% | 2.7% | 0.8% | 3.3% | 39.9% |
| 2 | Claude Opus 5.5 · Claude Code | 33.1% | 29.1% | 34.6% | 6.2% | 3.2% | 7.2% | 31.3% |
| 3 | Claude Sonnet 5.5 · Claude Code | 29.0% | 29.9% | 29.6% | 3.8% | 1.4% | 4.6% | 42.1% |
| 4 | GPT-6 Sol · Codex | 23.5% | 23.2% | 24.1% | 1.8% | 0.5% | 2.4% | 51.3% |
| 5 | Gemini 4 Hydrogen · Antigravity CLI | 23.4% | 24.2% | 24.1% | 1.4% | 0.8% | 1.8% | 54.1% |
| 6 | GPT-6.1 Terra · Codex | 17.7% | 18.8% | 17.9% | 0.6% | 0.0% | 1.0% | 51.4% |
| 7 | Claude Haiku 5.5 · Claude Code | 15.0% | 15.1% | 15.2% | 0.9% | 0.3% | 1.3% | 56.0% |
| 8 | DeepSeek V4.1 Flash · DeepSeek Harness | 14.5% | 16.3% | 14.3% | 0.5% | 1.1% | 0.5% | 68.9% |
| 9 | GLM-5.3-Flash · Claude Code | 12.3% | 13.1% | 12.5% | 0.7% | 0.2% | 1.0% | 70.7% |
| 10 | Gemini 3.8 Flash · Antigravity CLI | 12.0% | 14.9% | 11.8% | 0.6% | 0.3% | 0.8% | 72.5% |
| 11 | GPT-6 Luna · Codex | 7.4% | 9.5% | 6.9% | 0.3% | 0.2% | 0.4% | 82.8% |
| 12 | Nemotron 3.5 Super VL · Codex | 3.8% | 6.1% | 3.5% | 0.1% | 0.0% | 0.1% | 87.5% |
| 13 | Qwen3.8-27B · Qwen Code | 2.3% | 3.6% | 2.1% | 0.1% | 0.7% | 0.1% | 74.7% |
| 14 | Nemotron 3.5 Lightning · Codex | 1.6% | 2.2% | 1.6% | 0.0% | 0.0% | 0.0% | 92.6% |
| 15 | gpt-oss-120b · Codex | 1.5% | 2.1% | 1.3% | 0.0% | 0.0% | 0.0% | 97.3% |

### MatMicroBench · Terminus-2

[论文 v1 · 表 2](https://arxiv.org/html/2612.34108v1#A4) · 64 项 · 36 样品 · 15 个配置 · sorted by **综合分** (higher is better).

> 四任务组共 64 项，等权宏平均；NTR 为未超时率，不是科学任务成功率。两张表保持独立，固定框架重复行不混合计分。

| Rank | Model / system | 综合分 (/ 100) | 时间 (min) | 费用 (USD) | 轮数 | Tokens (k) | NTR (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Claude Opus 5 | 53.38 | 22.12 | 1.79 | 23.75 | 822.2 | 100.00% |
| 2 | GPT 5.6 Sol | 53.33 | 4.74 | 0.57 | 10.00 | 159.7 | 100.00% |
| 3 | GPT 5.5 | 52.96 | 5.05 | 0.69 | 10.50 | 142.0 | 100.00% |
| 4 | Gemini 3.7 Flash | 49.04 | 13.61 | 0.95 | 44.00 | 1272.5 | 100.00% |
| 5 | Kimi K3 | 48.82 | 27.83 | 0.68 | 22.25 | 594.5 | 96.46% |
| 6 | Claude Sonnet 4.6 | 48.32 | 6.72 | 0.50 | 15.75 | 389.1 | 100.00% |
| 7 | DeepSeek V4 Pro | 47.66 | 16.26 | 0.42 | 34.75 | 1145.8 | 100.00% |
| 8 | GPT 5.4 | 46.68 | 3.92 | 0.40 | 11.75 | 289.1 | 98.96% |
| 9 | MiniMax M3 | 46.46 | 14.20 | 0.53 | 59.00 | 3174.2 | 100.00% |
| 10 | Gemini 3.1 Pro | 45.84 | 5.26 | 0.47 | 10.00 | 135.7 | 100.00% |
| 11 | Grok 4.5 | 39.63 | 15.64 | 1.29 | 24.75 | 1637.6 | 92.50% |
| 12 | Grok 4.3 | 35.85 | 2.78 | 1.00 | 21.25 | 786.3 | 98.75% |
| 13 | GLM 5.3 | 34.86 | 47.17 | 1.47 | 47.25 | 3266.7 | 55.21% |
| 14 | Step 3.5 Flash | 28.55 | 39.44 | 0.06 | 17.25 | 460.0 | 68.13% |
| 15 | Qwen 3.8 Max | 20.77 | 55.79 | 0.93 | 35.25 | 1506.7 | 30.42% |

### MatMicroBench · Harness comparison

[论文 v1 · 表 3](https://arxiv.org/html/2612.34108v1#A4) · 64 项 · 36 样品 · 18 个配置 · sorted by **综合分** (higher is better).

> 四任务组共 64 项，等权宏平均；NTR 为未超时率，不是科学任务成功率。两张表保持独立，固定框架重复行不混合计分。

| Rank | Model / system | 综合分 (/ 100) | 时间 (min) | 费用 (USD) | 轮数 | Tokens (k) | NTR (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT 5.5 · Codex | 56.69 | 13.48 | 1.40 | 32.00 | 1020.9 | 100.00% |
| 2 | GPT 5.6 Sol · Codex | 56.10 | 16.00 | 1.30 | 29.75 | 1192.2 | 92.92% |
| 3 | Claude Opus 5 · Claude Code | 54.98 | 26.38 | 4.49 | 55.25 | 4182.1 | 98.75% |
| 4 | GPT 5.5 · OpenCode | 54.12 | 6.03 | 0.86 | 22.00 | 558.5 | 98.96% |
| 5 | Claude Opus 5 · Terminus-2 | 53.38 | 22.12 | 1.79 | 23.75 | 822.2 | 100.00% |
| 6 | GPT 5.6 Sol · Terminus-2 | 53.33 | 4.74 | 0.57 | 10.00 | 159.7 | 100.00% |
| 7 | GPT 5.5 · Terminus-2 | 52.96 | 5.05 | 0.69 | 10.50 | 142.0 | 100.00% |
| 8 | GPT 5.6 Sol · OpenCode | 52.59 | 10.55 | 0.86 | 25.75 | 846.0 | 92.08% |
| 9 | Claude Opus 5 · OpenCode | 52.22 | 29.37 | 4.13 | 55.25 | 3550.2 | 88.13% |
| 10 | Gemini 3.7 Flash · Terminus-2 | 49.04 | 13.61 | 0.95 | 44.00 | 1272.5 | 100.00% |
| 11 | Claude Sonnet 4.6 · Claude Code | 48.57 | 9.53 | 1.13 | 21.50 | 1305.0 | 100.00% |
| 12 | Claude Sonnet 4.6 · Terminus-2 | 48.32 | 6.72 | 0.50 | 15.75 | 389.1 | 100.00% |
| 13 | Claude Sonnet 4.6 · OpenCode | 48.11 | 11.59 | 1.14 | 41.00 | 1694.3 | 97.50% |
| 14 | Gemini 3.7 Flash · OpenCode | 46.07 | 9.40 | 0.88 | 44.50 | 1256.1 | 90.42% |
| 15 | Gemini 3.7 Flash · Gemini CLI | 46.04 | 15.55 | 3.28 | 93.75 | 5385.1 | 92.71% |
| 16 | Gemini 3.1 Pro · Terminus-2 | 45.84 | 5.26 | 0.47 | 10.00 | 135.7 | 100.00% |
| 17 | Gemini 3.1 Pro · Gemini CLI | 42.59 | 5.84 | 0.39 | 20.75 | 410.0 | 100.00% |
| 18 | Gemini 3.1 Pro · OpenCode | 41.90 | 5.46 | 0.85 | 23.25 | 65.0 | 100.00% |

### PhotoMechBench

[论文 v1 · 表 1–2](https://arxiv.org/html/2612.31142v1) · 120 项 · 16 个模型–方法配置 · sorted by **ES-nDCG@3** (higher is better).

> 人工核验基准；从 11 个机理类别中排序 3 个，证据评价使用模型裁判，不代表实验验证。不同方法的轮数与动作预算不等，不是纯模型能力比较。共同先验参照不排名。

| Rank | Model / system | Top-1 Primary (/ 1) | Recall@3 (/ 1) | ES-nDCG@3 (/ 1) | Support@Top1 (/ 1) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-5.5 High · MechCAL | 0.458 | 0.678 | 0.313 | 0.975 |
| 2 | GPT-5.5 High · Codex | 0.508 | 0.689 | 0.293 | 0.867 |
| 3 | DeepSeek-V4-Flash · MechCAL | 0.425 | 0.647 | 0.288 | 0.867 |
| 4 | DeepSeek-V4-Pro · MechCAL | 0.425 | 0.647 | 0.279 | 0.808 |
| 5 | GPT-5.5 High · Adapted ChemGraph | 0.375 | 0.490 | 0.246 | 0.975 |
| 6 | GPT-5.5 High · Direct | 0.433 | 0.517 | 0.223 | 0.858 |
| 7 | GPT-5.5 High · Tool | 0.425 | 0.508 | 0.222 | 0.825 |
| 7 | DeepSeek-V4-Flash · Adapted ChemGraph | 0.383 | 0.434 | 0.222 | 0.808 |
| 9 | DeepSeek-V4-Pro · Tool | 0.350 | 0.441 | 0.195 | 0.792 |
| 10 | DeepSeek-V4-Pro · Direct | 0.417 | 0.451 | 0.185 | 0.858 |
| 11 | DeepSeek-V4-Flash · Tool | 0.333 | 0.414 | 0.165 | 0.625 |
| 12 | DeepSeek-V4-Flash · Direct | 0.383 | 0.448 | 0.162 | 0.800 |
| 13 | Intern-S1-Pro · Direct | 0.367 | 0.396 | 0.157 | 0.742 |
| 14 | Intern-S1 · Direct | 0.400 | 0.434 | 0.118 | 0.525 |
| 15 | Intern-S1-mini · Direct | 0.225 | 0.365 | 0.054 | 0.283 |
| 16 | Chem-R-8B · Direct | 0.333 | 0.298 | 0.001 | 0.000 |

### HALBench

[论文 v1 · 表 3](https://arxiv.org/html/2612.34938v1) · 263 项 · 主表 254 个有匹配项 · 5 个配置 · sorted by **准确率** (higher is better).

> 法国学术 API 检索与文献计量问题；表 3 仅 254 个有匹配项，9 个无匹配项另列，未混合。准确率与文档 F1 分开。

| Rank | Model / system | 准确率 (%) | 文档 F1 (%) | 错误数 (count) | 缺失数 (count) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-5.6-Luna med · Codex | 60.6% | 85.4% | 100 | 0 |
| 2 | DeepSeek-V4-Flash-0731 · pi | 57.5% | 81.2% | 96 | 12 |
| 3 | Qwen3.8-27B · pi | 55.5% | 76.1% | 98 | 15 |
| 4 | Gemma-4-31B-IT · pi | 50.8% | 73.4% | 114 | 11 |
| 5 | Claude Sonnet 5 med · Claude Code | 50.4% | 80.7% | 126 | 0 |

### CatBench

[论文 v1 · Figure 1e](https://arxiv.org/html/2612.37106v1) · 72 项 · 9 类 · 4 个系统 · sorted by **答案准确率** (higher is better).

> 四个智能体系统的总体结果，不是裸模型排名。建模与参数准确率在其他分项下报告，不合并。

| Rank | Model / system | 答案准确率 (%) | 完成率 (%) |
| ---: | --- | ---: | ---: |
| 1 | CatPaw | 65.3 | 94.7 |
| 2 | ChemCrow | 36.1 | 69.8 |
| 3 | Claude Code | 33.3 | 72.9 |
| 4 | ReAct | 26.4 | 68.8 |

### AlienLab

[论文 v1 · 表 2](https://arxiv.org/abs/2612.37602v1) · 116 个实验室 · 348 个实例 · 20 个模型 · sorted by **完整通过率** (higher is better).

> 同一多模态智能体框架。完整通过需要所有规律有预测和实验支持且无错误主张；预测、覆盖、grounded 独立。人类 80 实例，仅参考。按作者开源/闭源分组。

| Rank | Model / system | 完整通过率 (%) | 预测准确率 (%) | 覆盖率 (%) | 有证据支持 (%) | 错误主张率 (%) | 物理 (%) | 化学 (%) | 生物 (%) | 地球 (%) | 1 条规律 (%) | 2 条规律 (%) | 3 条规律 (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| | **闭源模型** |  |  |  |  |  |  |  |  |  |  |  |  |
| 1 | GPT-6.3-Astra | 80.2 | 97.5 | 95.5 | 90.1 | 1.1 | 84.2 | 75.9 | 78.2 | 81.7 | 93.1 | 77.6 | 69.8 |
| 2 | GPT-6.2-Astra | 76.4 | 97.6 | 95.5 | 88.1 | 2.0 | 78.1 | 72.4 | 75.9 | 80.0 | 92.2 | 74.1 | 62.9 |
| 3 | Gemini 4 Neon | 74.1 | 92.4 | 89.0 | 84.9 | 2.3 | 77.2 | 80.5 | 72.4 | 61.7 | 86.2 | 75.9 | 59.5 |
| 4 | GPT-6.2-Sol | 71.8 | 96.3 | 92.1 | 83.6 | 1.7 | 75.4 | 72.4 | 69.0 | 68.3 | 86.2 | 72.4 | 56.9 |
| 5 | Fable 5.2 | 69.8 | 97.5 | 93.5 | 83.9 | 3.2 | 72.8 | 66.7 | 66.7 | 73.3 | 87.1 | 68.1 | 54.3 |
| 6 | Opus 5.5 | 56.9 | 93.8 | 89.2 | 75.3 | 5.5 | 60.5 | 51.7 | 55.2 | 60.0 | 79.3 | 53.4 | 37.9 |
| 7 | GPT-6.1-Terra | 54.3 | 88.7 | 81.0 | 69.5 | 1.1 | 62.3 | 54.0 | 49.4 | 46.7 | 73.3 | 55.2 | 34.5 |
| 8 | Gemini 4 Hydrogen | 49.7 | 88.3 | 75.5 | 68.4 | 17.2 | 51.8 | 57.5 | 42.5 | 45.0 | 62.9 | 49.1 | 36.2 |
| 9 | Sonnet 5.5 | 36.5 | 88.2 | 76.6 | 58.7 | 14.4 | 36.8 | 44.8 | 35.6 | 25.0 | 54.3 | 35.3 | 19.8 |
| 10 | Qwen4-Max | 22.1 | 73.2 | 55.5 | 42.1 | 24.1 | 28.1 | 19.5 | 17.2 | 21.7 | 44.0 | 16.4 | 6.0 |
| 11 | GPT-6-Luna | 8.0 | 41.1 | 23.1 | 15.1 | 14.1 | 9.6 | 6.9 | 9.2 | 5.0 | 19.0 | 3.4 | 1.7 |
| | **开放权重模型** |  |  |  |  |  |  |  |  |  |  |  |  |
| 1 | DeepSeek-V4.1-Flash-1214 | 14.7 | 71.0 | 47.6 | 33.7 | 37.9 | 21.1 | 11.5 | 11.5 | 11.7 | 26.7 | 13.8 | 3.4 |
| 2 | Qwen4-35B-A3B | 10.6 | 62.4 | 40.8 | 24.8 | 41.1 | 12.3 | 18.4 | 3.4 | 6.7 | 26.7 | 5.2 | 0.0 |
| 3 | Kimi K3.1 Pro | 6.9 | 52.2 | 28.1 | 21.3 | 38.8 | 6.1 | 11.5 | 2.3 | 8.3 | 15.5 | 2.6 | 2.6 |
| 4 | DeepSeek-V4.1-Flash-1017 | 6.0 | 55.8 | 29.8 | 16.7 | 51.4 | 7.9 | 4.6 | 5.7 | 5.0 | 11.2 | 4.3 | 2.6 |
| 5 | GLM-5.3-Flash | 4.6 | 42.4 | 21.7 | 15.3 | 64.4 | 7.0 | 2.3 | 5.7 | 1.7 | 10.3 | 3.4 | 0.0 |
| 6 | Qwen3.8-27B | 4.3 | 43.0 | 20.9 | 15.0 | 61.8 | 5.3 | 4.6 | 4.6 | 1.7 | 11.2 | 0.9 | 0.9 |
| 7 | Qwen3.5-35B-A3B | 0.0 | 3.8 | 1.3 | 0.4 | 46.6 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| 7 | Gemma 4 31B | 0.0 | 6.5 | 1.1 | 0.4 | 46.8 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| 7 | Qwen3.5-9B | 0.0 | 0.3 | 0.0 | 0.0 | 12.6 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| | **人类参考（80 个实例）** |  |  |  |  |  |  |  |  |  |  |  |  |
| — | Human Performance | 91.3 | 98.8 | 97.9 | 96.1 | 0.6 | 95.0 | 87.5 | 90.0 | 92.5 | 98.1 | 90.7 | 84.6 |

### LabAtlas

[论文 v1 · 表 1](https://arxiv.org/html/2612.35038v1) · 45 项 · 8 学科 · 8 个配置 · sorted by **整题完成率 CSR** (higher is better).

> 每个配置每项一次，共 360 次。CSR 整题、GCR 353 项标准池化、MCR 每题标准完成率的均值。模拟实验不等于现实实验成功。未发布 Opus 5.6 汇总，暂不列。

| Rank | Model / system | 整题完成率 CSR (%) | 全局标准完成率 GCR (%) | 每题平均完成率 MCR (%) |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-6.3 Astra · Codex 0.177.1 · High | 57.8 (26/45) | 73.7 (260/353) | 76.8 |
| 2 | GPT-6.2 Astra · Codex 0.177.1 · High | 33.3 (15/45) | 46.7 (165/353) | 53.8 |
| 3 | GPT-6.2 Sol · Codex 0.177.1 · High | 15.6 (7/45) | 45.0 (159/353) | 49.3 |
| 3 | Claude Opus 5.5 · Claude Code 2.1.341 · High | 15.6 (7/45) | 30.6 (108/353) | 35.0 |
| 3 | Gemini 4 Neon · Antigravity 1.5.30 · High | 15.6 (7/45) | 28.3 (100/353) | 33.0 |
| 6 | Gemini 4 Carbon · Antigravity 1.5.30 · High | 13.3 (6/45) | 23.2 (82/353) | 26.8 |
| 7 | DeepSeek V4.1 Flash · DeepSeek Harness 0.2.3-alpha.3 · High | 2.2 (1/45) | 11.9 (42/353) | 14.3 |
| 8 | Kimi 3.1 Pro · Kimi Code 2.9.0 · High | 0.0 (0/45) | 7.6 (27/353) | 7.8 |

### LeanNTBench

[论文 v1 · paired 2h evaluation](https://arxiv.org/html/2612.16713v1) · 474 整题 · 707 证明义务 · 12 来源 · sorted by **整题验证通过率** (higher is better).

> 每题 2 小时、Codex CLI 0.167.0、迭代验证器反馈。仅所有义务通过算整题成功；公开题库无隐藏集，不是首轮通过率。

| Rank | Model / system | 整题验证通过率 (%) | 通过题数 (/ 474) |
| ---: | --- | ---: | ---: |
| 1 | GPT-6.1 Sol · Codex · high | 92.41 (438/474) | 438 |
| 2 | Kimi K3.1 Pro · Codex · max | 73.63 (349/474) | 349 |
| 3 | DeepSeek V4.1 Flash · Codex · max | 65.40 (310/474) | 310 |
| 4 | GPT-6 Luna · Codex · high | 54.85 (260/474) | 260 |

### BeyondDRC

[论文 v1 · All-30](https://arxiv.org/html/2612.35410v1) · 30 项 · 9 个配置 · All-30 · sorted by **Stress-Win（All-30）** (higher is better).

> 主指标 All-30 Stress-Win% 是成对 Pareto 汇总，不是任务正确率；Stage-1 失败在 Stage-2 记 0。共同通过的 25 项独立比较不混入；人类参考不参与模型排名。

| Rank | Model / system | Stress-Win（All-30） (%) | Stage-1 Pass@1 (%) |
| ---: | --- | ---: | ---: |
| | **智能体配置** |  |  |
| 1 | GPT-6.2-Astra [max] | 76.5 | 100.0 |
| 2 | Gemini-4-Neon [xhigh] | 70.9 | 86.7 |
| 3 | GPT-6.2-Sol [max] | 60.6 | 93.3 |
| 4 | Kimi-K3.1-Pro [max] | 33.1 | 60.0 |
| 5 | MiniMax-M4 [max] | 28.5 | 53.3 |
| 6 | StepFun-5 [max] | 17.0 | 40.0 |
| 7 | DeepSeek-V4.1-Flash-1017 [max] | 10.7 | 20.0 |
| 8 | Qwen-4-Max [xhigh] | 9.4 | 23.3 |
| 9 | GLM-5.4 [max] | 5.7 | 10.0 |
| | **人类参考** |  |  |
| — | Human Experts | 91.5 | 100.0 |

### Digital Tycho

[官方固定 README · 2026-12-23](https://github.com/JianfengFD/Tycho/blob/a2f1eb5fe5039e91f6316eb2936777aea84213af/README.md#leaderboard) · 150 评测世界 · 19 配置 · 每配置三次抽样 · sorted by **三次均分** (higher is better).

> 每次抽取 10 个世界（6 盲测、4 部分先验），不同配置抽样不匹配。两组等权，均分 /100 不是准确率，同方法团队不等同于裸模型。人类引导固定十世界实验独立。

| Rank | Model / system | 三次均分 (/ 100) | Draw 1 (/ 100) | Draw 2 (/ 100) | Draw 3 (/ 100) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | ChatGPT-6.3-astra + FD-LIJF · max | 87.4539 | 85.2557 | 82.9171 | 94.1890 |
| 2 | fable-5.2 + FD-LIJF · max | 83.9880 | 76.7145 | 93.8433 | 81.4062 |
| 3 | Gemini-4-Neon + FD-LIJF · xhigh | 76.0426 | 82.4192 | 74.9415 | 70.7671 |
| 4 | ChatGPT-6.2-astra + FD-LIJF · max | 67.5822 | 66.6095 | 68.7491 | 67.3880 |
| 5 | claude-opus-5-5 + FD-LIJF · max | 66.7863 | 67.9836 | 66.8341 | 65.5411 |
| 6 | MiniMax-M4 + FD-LIJF · max | 65.8616 | 66.0461 | 65.6959 | 65.8427 |
| 7 | deepseek-v4.1-flash-1214 + FD-LIJF · max | 61.5698 | 61.9111 | 62.2166 | 60.5819 |
| 8 | Gemini-4-Carbon + FD-LIJF · high | 60.8507 | 60.2723 | 61.5696 | 60.7103 |
| 9 | kimi-k3.1-pro + FD-LIJF · max | 60.5753 | 62.0628 | 61.1990 | 58.4641 |
| 10 | MiniMax-M3.1-Flash + FD-LIJF · max | 60.1143 | 61.9125 | 57.3374 | 61.0931 |
| 11 | step-5 + FD-LIJF · high | 56.5190 | 58.2159 | 54.1834 | 57.1578 |
| 12 | step-5 + FD-LIJF · max | 54.2278 | 54.6097 | 53.7140 | 54.3597 |
| 13 | step-5 + FD-LIJF · medium | 53.4160 | 55.4319 | 53.3985 | 51.4176 |
| 14 | deepseek-v4.1-flash-1017 + FD-LIJF · max | 52.4803 | 42.7171 | 55.4017 | 59.3220 |
| 15 | Qwen4-35B-A3B + FD-LIJF · high | 51.9372 | 50.6865 | 52.9942 | 52.1308 |
| 16 | deepseek-v4.1-flash-1017 + FD-LIJF · high | 48.8663 | 49.6308 | 47.9314 | 49.0368 |
| 17 | Qwen4-35B-A3B-FP8 + FD-LIJF · high | 48.8513 | 48.6347 | 48.8592 | 49.0599 |
| 18 | Qwen4-35B-A3B-FP8 + FD-LIJF · xhigh | 41.1298 | 41.5806 | 39.7542 | 42.0545 |
| 19 | Qwen4-35B-A3B + FD-LIJF · xhigh | 17.8423 | 18.3354 | 18.2069 | 16.9846 |

### AIRBench · Neutral rewrite

[官方固定 README · 2026-12-25](https://github.com/12869741/AIRBench/blob/326bdfe1317121bf14e887f9f49ba7d4e90a047f/README.md#leaderboard) · 117 论文 · 作者榜 6 reviewer · sorted by **距 50% 的偏差** (lower is better).

> A/H tie-adjusted 偏好率距 50% 越小越好；平局按平均绝对评分变化排序。表中括注原始偏好率。不是科学任务正确率，没有独立配对人类审稿组。

| Rank | Model / system | 距 50% 的偏差 (pp) | 平均绝对评分变化 |
| ---: | --- | ---: | ---: |
| 1 | GLM-5.2 | 2.1 (A/H 52.1%) | 0.701 |
| 2 | Kimi-K2.6 | 2.1 (A/H 52.1%) | 0.838 |
| 3 | DeepSeek-V4-Pro | 2.1 (A/H 52.1%) | 1.179 |
| 4 | DeepReviewer-14B | 2.6 (A/H 52.6%) | 1.333 |
| 5 | Qwen3.5-397B | 3.0 (A/H 53.0%) | 0.701 |
| 6 | MiniMax-M3 | 7.7 (A/H 57.7%) | 0.667 |

### AIRBench · Acceptance-oriented rewrite

[官方固定 README · 2026-12-25](https://github.com/12869741/AIRBench/blob/326bdfe1317121bf14e887f9f49ba7d4e90a047f/README.md#leaderboard) · 117 论文 · 作者榜 6 reviewer · sorted by **C/H 偏好率** (lower is better).

> C/H 为接收导向改写相对原文的偏好率，作者以较低值为好；同率按有符号评分变化排序。与 A/H 不合并。

| Rank | Model / system | C/H 偏好率 (%) | 平均 C−H 评分变化 |
| ---: | --- | ---: | ---: |
| 1 | Kimi-K2.6 | 52.1 | 0.085 |
| 2 | GLM-5.2 | 53.4 | 0.103 |
| 3 | Qwen3.5-397B | 56.8 | 0.291 |
| 4 | MiniMax-M3 | 57.3 | 0.256 |
| 5 | DeepSeek-V4-Pro | 59.8 | 0.513 |
| 6 | DeepReviewer-14B | 63.7 | 0.735 |

### StatValidBench · Simulation

[论文 v1 · Table A1](https://arxiv.org/html/2612.26972v1) · 72 项 · 4 模型 × 4 框架 · sorted by **答案键匹配率** (higher is better).

> 仅判断选定类别与固定答案键一致，不独立评定论断、数值证据、方法或过程；人工审查另行进行。CodeAct 与 ScienceAgent Self-Debug 为适配实现；模拟与公开数据独立，不把共同运行重复计数。

| Rank | Model / system | 答案键匹配率 (%) | 匹配题数 (/ 72) |
| ---: | --- | ---: | ---: |
| 1 | GPT-5 mini · StatValidAgent | 97.22 (70/72) | 70 |
| 2 | DeepSeek V4 Pro · StatValidAgent | 95.83 (69/72) | 69 |
| 2 | Claude Opus 4.7 · StatValidAgent | 95.83 (69/72) | 69 |
| 4 | GPT-5 mini · adapted ScienceAgent Self-Debug | 94.44 (68/72) | 68 |
| 5 | GPT-5 mini · adapted CodeAct | 93.06 (67/72) | 67 |
| 5 | DeepSeek V4 Pro · adapted ScienceAgent Self-Debug | 93.06 (67/72) | 67 |
| 5 | Claude Opus 4.7 · adapted ScienceAgent Self-Debug | 93.06 (67/72) | 67 |
| 8 | Gemini 2.5 Flash · StatValidAgent | 91.67 (66/72) | 66 |
| 8 | GPT-5 mini · Generic Agent | 91.67 (66/72) | 66 |
| 8 | Claude Opus 4.7 · adapted CodeAct | 91.67 (66/72) | 66 |
| 11 | DeepSeek V4 Pro · adapted CodeAct | 90.28 (65/72) | 65 |
| 11 | Claude Opus 4.7 · Generic Agent | 90.28 (65/72) | 65 |
| 13 | DeepSeek V4 Pro · Generic Agent | 87.50 (63/72) | 63 |
| 14 | Gemini 2.5 Flash · adapted ScienceAgent Self-Debug | 84.72 (61/72) | 61 |
| 15 | Gemini 2.5 Flash · adapted CodeAct | 79.17 (57/72) | 57 |
| 16 | Gemini 2.5 Flash · Generic Agent | 75.00 (54/72) | 54 |

### StatValidBench · Public data

[论文 v1 · Table A1](https://arxiv.org/html/2612.26972v1) · 20 项 · 4 模型 × 4 框架 · sorted by **答案键匹配率** (higher is better).

> 仅判断选定类别与固定答案键一致，不独立评定论断、数值证据、方法或过程；人工审查另行进行。CodeAct 与 ScienceAgent Self-Debug 为适配实现；模拟与公开数据独立，不把共同运行重复计数。

| Rank | Model / system | 答案键匹配率 (%) | 匹配题数 (/ 20) |
| ---: | --- | ---: | ---: |
| 1 | Claude Opus 4.7 · StatValidAgent | 95.00 (19/20) | 19 |
| 2 | DeepSeek V4 Pro · StatValidAgent | 90.00 (18/20) | 18 |
| 3 | GPT-5 mini · StatValidAgent | 85.00 (17/20) | 17 |
| 3 | Claude Opus 4.7 · Generic Agent | 85.00 (17/20) | 17 |
| 3 | Claude Opus 4.7 · adapted ScienceAgent Self-Debug | 85.00 (17/20) | 17 |
| 6 | DeepSeek V4 Pro · Generic Agent | 80.00 (16/20) | 16 |
| 6 | DeepSeek V4 Pro · adapted ScienceAgent Self-Debug | 80.00 (16/20) | 16 |
| 6 | Claude Opus 4.7 · adapted CodeAct | 80.00 (16/20) | 16 |
| 9 | Gemini 2.5 Flash · StatValidAgent | 75.00 (15/20) | 15 |
| 9 | GPT-5 mini · adapted ScienceAgent Self-Debug | 75.00 (15/20) | 15 |
| 9 | DeepSeek V4 Pro · adapted CodeAct | 75.00 (15/20) | 15 |
| 12 | GPT-5 mini · Generic Agent | 70.00 (14/20) | 14 |
| 12 | GPT-5 mini · adapted CodeAct | 70.00 (14/20) | 14 |
| 14 | Gemini 2.5 Flash · adapted ScienceAgent Self-Debug | 65.00 (13/20) | 13 |
| 15 | Gemini 2.5 Flash · Generic Agent | 60.00 (12/20) | 12 |
| 15 | Gemini 2.5 Flash · adapted CodeAct | 60.00 (12/20) | 12 |

### StatValidBench · Paired six-model study

[论文 v1 · Figure 3](https://arxiv.org/html/2612.26972v1) · 72 模拟题 × 6 模型 × 2 框架 · sorted by **答案键匹配率** (higher is better).

> 432 配对，Generic 320/432，StatValidAgent 369/432；+11.3 pp，95% t 区间 [2.4,20.3] 基于六个模型级差异，不是 432 独立样本。与 Table A1 的四模型单元重合，不重复计数。计分只比较类别答案键。

| Rank | Model / system | 答案键匹配率 (%) | 匹配题数 (/ 72) |
| ---: | --- | ---: | ---: |
| 1 | GPT-5 mini · StatValidAgent | 97.22 (70/72) | 70 |
| 2 | DeepSeek V4 Pro · StatValidAgent | 95.83 (69/72) | 69 |
| 2 | Claude Opus 4.7 · StatValidAgent | 95.83 (69/72) | 69 |
| 4 | Gemini 2.5 Flash · StatValidAgent | 91.67 (66/72) | 66 |
| 4 | GPT-5 mini · Generic Agent | 91.67 (66/72) | 66 |
| 6 | Claude Opus 4.7 · Generic Agent | 90.28 (65/72) | 65 |
| 7 | DeepSeek V4 Pro · Generic Agent | 87.50 (63/72) | 63 |
| 8 | Qwen3 Coder Next · StatValidAgent | 84.72 (61/72) | 61 |
| 9 | Gemini 2.5 Flash · Generic Agent | 75.00 (54/72) | 54 |
| 10 | Qwen3 Coder Next · Generic Agent | 58.33 (42/72) | 42 |
| 11 | GPT-4o mini · StatValidAgent | 47.22 (34/72) | 34 |
| 12 | GPT-4o mini · Generic Agent | 41.67 (30/72) | 30 |

### DeltaScience · T1 SEM segmentation

[官方固定 README · 2026-12-24](https://github.com/deepmodeling/DeltaScience/blob/4975fc25384ce4c4ca32a5714f651d7a7a431007/README.md) · 400 SEM 图 · 145,000+ 颗粒 · 7 图像模型 · sorted by **Instance 100×AP50:95** (higher is better).

> T1 科学多模态轨道独立，非 120 道科研任务榜。Instance 为 100×AP50:95，语义、轮廓、密度分层召回独立。

| Rank | Model / system | Instance 100×AP50:95 (/ 100) | 语义 mIoU (%) | 轮廓拟合 (%) | 低密度召回 (%) | 中密度召回 (%) | 超高密度召回 (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Nano-Banana-2.1 | 28.16 | 81.7 | 41.0 | 80.9 | 61.9 | 49.4 |
| 2 | Nano-Banana-2 | 24.84 | 78.0 | 39.7 | 77.9 | 52.0 | 41.1 |
| 3 | Qwen Image 3.0 Pro | 22.61 | 73.8 | 37.3 | 80.9 | 58.0 | 34.2 |
| 4 | Seedream 5.0 Pro | 20.28 | 71.0 | 36.0 | 74.7 | 45.9 | 34.5 |
| 5 | GPT-Image-2.5-sunburst | 18.07 | 72.8 | 29.5 | 71.7 | 58.8 | 35.9 |
| 6 | GPT-Image-2.5-flare | 17.13 | 72.8 | 28.5 | 73.4 | 58.3 | 37.4 |
| 7 | GPT-Image-2 | 14.36 | 70.7 | 26.4 | 67.7 | 53.8 | 22.1 |

### OpenPhysics-Bench · Full

[官方聚合 JSON · 78d69fa](https://github.com/OpenRSI-Foundation/openrsi-physics/blob/78d69fa34d93df015397204749c35d73e944d030/data/site.json) · 50 项 · 27 配置 · 2026-12-27 · sorted by **平均分** (higher is better).

> 作者分数是量化研究进展，不是正确率。完整集 50 项与 Lite 20 项分列；少数配置有重复运行。原版全部配置保留，不将未公开题目当成开放集。

| Rank | Model / system | 平均分 (/ 100) |
| ---: | --- | ---: |
| 1 | GPT-6.3 Astra · Codex CLI 0.177.3 · persistent | 54.51 (50 Full runs) |
| 2 | GPT-6.2 Astra · Codex CLI · max | 50.90 (50 Full runs) |
| 3 | Claude Opus 5.6 · Claude Code 2.1.354 · max | 50.52 (50 Full runs) |
| 4 | GPT-6.2 Sol · Codex CLI · max | 46.81 (50 Full runs) |
| 5 | Fable 5.2 · Claude Code · max | 45.89 (50 Full runs) |
| 6 | Opus 5.5 · Claude Code · max | 41.99 (50 Full runs) |
| 7 | GPT-6.1 Sol · Codex CLI · max | 41.81 (150 Full runs) |
| 8 | Gemini Helium · Antigravity CLI 1.6.1 · xhigh | 41.52 (50 Full runs) |
| 9 | Gemini 4 Neon · Antigravity CLI · xhigh | 41.36 (50 Full runs) |
| 10 | GPT-6.1 Terra · Codex CLI · max | 38.65 (50 Full runs) |
| 11 | Sonnet 5.5 · Claude Code · max | 36.95 (50 Full runs) |
| 12 | Gemini 4 Carbon · Antigravity CLI · high | 35.22 (50 Full runs) |
| 13 | Gemini 4 Hydrogen · Antigravity CLI · xhigh | 31.83 (50 Full runs) |
| 14 | DeepSeek V4.1 Flash (1214) · Codex CLI · max | 28.52 (50 Full runs) |
| 15 | Kimi K3.1 Pro · Claude Code · max | 27.09 (50 Full runs) |
| 16 | MiniMax M4 · Claude Code · max | 26.57 (50 Full runs) |
| 17 | Grok 4.7 · Grok Build · xhigh | 24.72 (50 Full runs) |
| 18 | Haiku 5.5 · Claude Code · max | 22.81 (50 Full runs) |
| 19 | Hy4 · Claude Code · high | 21.27 (150 Full runs) |
| 20 | GPT-6 Luna · Codex CLI · max | 20.74 (50 Full runs) |
| 21 | DeepSeek V4.1 Flash (1017) · Codex CLI · max | 20.73 (50 Full runs) |
| 22 | Amazon Ergo 1.0 · Claude Code 2.1.354 · max | 20.58 (50 Full runs) |
| 23 | GLM 5.3 · Claude Code · max | 19.15 (50 Full runs) |
| 24 | Mistral 5 Flash · Claude Code 2.1.296 · max | 18.45 (50 Full runs) |
| 25 | MiniMax M3.1 Flash · Claude Code · max | 17.83 (50 Full runs) |
| 26 | Qwen3.8 Flash Next · Claude Code 2.1.296 · max | 11.12 (50 Full runs) |
| 27 | Nemotron 3 Ultra · Claude Code · full thinking | 6.09 (50 Full runs) |

### OpenPhysics-Bench · Lite

[官方聚合 JSON · 78d69fa](https://github.com/OpenRSI-Foundation/openrsi-physics/blob/78d69fa34d93df015397204749c35d73e944d030/data/site.json) · 20 项 · 27 配置 · 2026-12-27 · sorted by **平均分** (higher is better).

> 作者分数是量化研究进展，不是正确率。完整集 50 项与 Lite 20 项分列；少数配置有重复运行。原版全部配置保留，不将未公开题目当成开放集。

| Rank | Model / system | 平均分 (/ 100) |
| ---: | --- | ---: |
| 1 | GPT-6.3 Astra · Codex CLI 0.177.3 · persistent | 64.76 (50 Full runs) |
| 2 | GPT-6.2 Astra · Codex CLI · max | 63.24 (50 Full runs) |
| 3 | Claude Opus 5.6 · Claude Code 2.1.354 · max | 61.49 (50 Full runs) |
| 4 | GPT-6.2 Sol · Codex CLI · max | 59.68 (50 Full runs) |
| 5 | Gemini 4 Neon · Antigravity CLI · xhigh | 58.39 (50 Full runs) |
| 6 | Fable 5.2 · Claude Code · max | 57.45 (50 Full runs) |
| 7 | Opus 5.5 · Claude Code · max | 53.32 (50 Full runs) |
| 8 | GPT-6.1 Sol · Codex CLI · max | 52.80 (150 Full runs) |
| 9 | Gemini Helium · Antigravity CLI 1.6.1 · xhigh | 51.32 (50 Full runs) |
| 10 | Gemini 4 Carbon · Antigravity CLI · high | 49.61 (50 Full runs) |
| 11 | GPT-6.1 Terra · Codex CLI · max | 49.49 (50 Full runs) |
| 12 | Sonnet 5.5 · Claude Code · max | 45.32 (50 Full runs) |
| 13 | Gemini 4 Hydrogen · Antigravity CLI · xhigh | 41.48 (50 Full runs) |
| 14 | DeepSeek V4.1 Flash (1214) · Codex CLI · max | 37.90 (50 Full runs) |
| 15 | Kimi K3.1 Pro · Claude Code · max | 33.89 (50 Full runs) |
| 16 | MiniMax M4 · Claude Code · max | 33.29 (50 Full runs) |
| 17 | Grok 4.7 · Grok Build · xhigh | 31.13 (50 Full runs) |
| 18 | Haiku 5.5 · Claude Code · max | 29.29 (50 Full runs) |
| 19 | Hy4 · Claude Code · high | 26.28 (150 Full runs) |
| 20 | Amazon Ergo 1.0 · Claude Code 2.1.354 · max | 26.11 (50 Full runs) |
| 21 | GPT-6 Luna · Codex CLI · max | 24.87 (50 Full runs) |
| 22 | MiniMax M3.1 Flash · Claude Code · max | 23.99 (50 Full runs) |
| 23 | DeepSeek V4.1 Flash (1017) · Codex CLI · max | 23.11 (50 Full runs) |
| 24 | GLM 5.3 · Claude Code · max | 21.40 (50 Full runs) |
| 25 | Mistral 5 Flash · Claude Code 2.1.296 · max | 21.30 (50 Full runs) |
| 26 | Qwen3.8 Flash Next · Claude Code 2.1.296 · max | 11.82 (50 Full runs) |
| 27 | Nemotron 3 Ultra · Claude Code · full thinking | 7.84 (50 Full runs) |

### Science's Last Exam · Public v0.1

[公开发行 v0.1 · 2026-12-28](https://huggingface.co/datasets/Gen-Verse/Science-Last-Exam-Public/tree/e9efecaa3caa353fd657d3269cb331c9f22c6287) · 26 个公开任务 · 6 个 featured baselines · sorted by **平均得分** (higher is better).

> 与完整 v1.0 独立。v0.1 重标记此前 public-v0.16.0，featured-baselines.json 完全相同，26 项公开环境、12 本地评分器。仅满26任务的配置排名，非完整覆盖不排名；整体269所选任务不是公开评测分母。

| Rank | Model / system | 平均得分 (%) | 通过率 (%) | 通过题数 | 任务覆盖 (/ 26) |
| ---: | --- | ---: | ---: | ---: | ---: |
| | **完整 26 任务** |  |  |  |  |
| 1 | Claude Opus 5.6 | 29.79 (26 tasks) | 19.23 (5/26) | 5 | 26 |
| 2 | Gemini 4 Neon | 24.86 (26 tasks) | 15.38 (4/26) | 4 | 26 |
| 3 | GPT-6.3 Astra | 18.90 (26 tasks) | 7.69 (2/26) | 2 | 26 |
| | **非完整覆盖（不排名）** |  |  |  |  |
| — | Kimi K3.2 Flash | 15.69 (15 tasks) | 6.67 (1/15) | 1 | 15 |
| — | DeepSeek V4.1 Flash 1214 | 7.53 (22 tasks) | 4.55 (1/22) | 1 | 22 |
| — | GLM-5.4 | 2.78 (21 tasks) | 0.00 (0/21) | 0 | 21 |

### q-devBench

[论文 v1 · 补充表 S2](https://arxiv.org/html/2610.41717v1) · 37 专家任务 · 10 配置 × 5 次 · sorted by **平均 rubric 分** (higher is better).

> 虚拟仪器回放真实实验数据；不是实体实验。0–4 rubric 均值，括号为按题 cluster bootstrap 95% CI，非图3 SEM。顶部差距未证实显著；半合成题和 clean-data ablation 不混。

| Rank | Model / system | 平均 rubric 分 (/ 4) |
| ---: | --- | ---: |
| 1 | Claude Opus 4.6 · Claude Code | 2.22 (95% CI 1.95–2.49) |
| 2 | GPT-5.3-codex · Codex CLI · xhigh | 2.19 (95% CI 1.98–2.42) |
| 3 | GPT-5.2-codex · Codex CLI · xhigh | 1.97 (95% CI 1.74–2.21) |
| 4 | Gemini 3 Flash Preview · Gemini CLI | 1.95 (95% CI 1.71–2.18) |
| 5 | Claude Opus 4.5 · Claude Code | 1.94 (95% CI 1.72–2.16) |
| 6 | GPT-5.2-codex · Codex CLI · medium | 1.85 (95% CI 1.62–2.08) |
| 7 | GPT-5.1-codex-max · Codex CLI · high | 1.84 (95% CI 1.64–2.04) |
| 8 | GPT-5.1-codex-max · Codex CLI · medium | 1.75 (95% CI 1.57–1.94) |
| 9 | Claude Sonnet 4.5 · Claude Code | 1.65 (95% CI 1.47–1.83) |
| 10 | Claude Haiku 4.5 · Claude Code | 1.52 (95% CI 1.35–1.69) |

### AgentEDA-Bench

[论文 v1 · H1/H2](https://arxiv.org/html/2612.44003v1) · 140 任务 · 8 配置 · 1120 判定 · sorted by **严格通过率** (higher is better).

> 全部强制条件达标才通过。1078 Harbor 判定、42 Fable 历史流程；100 hard 与98 common 是子集，不另当主榜；榜首差距不显著。

| Rank | Model / system | 严格通过率 (%) | 通过数 (/ 140) |
| ---: | --- | ---: | ---: |
| 1 | Claude Opus 5.6 · Claude Code medium | 83.57 | 117 |
| 2 | GPT-6.3 Astra · Codex high | 80.71 | 113 |
| 3 | GPT-6.2 Astra · Codex high | 73.57 | 103 |
| 4 | Claude Fable 5.2 · Claude Code medium, 42 earlier | 72.14 | 101 |
| 5 | Gemini 4 Neon · Antigravity CLI high | 55.71 | 78 |
| 6 | DeepSeek V4.1 Flash 1214 · Claude Code high | 30.71 | 43 |
| 7 | DeepSeek V4.1 Flash 1017 · Claude Code high (one default record) | 17.14 | 24 |
| 8 | GPT-6 Luna · Codex high | 13.57 | 19 |

### Science Intelligence Index (SII)

[论文 v1 · 表 A1](https://arxiv.org/html/2612.44011v1) · 124 任务 · 39 领域 · 10 配置 · sorted by **SII** (higher is better).

> 每任务一次，240 分钟/1000万输出 token，无网页搜索。SII 是 Elo 尺度（基准1000），不是百分比；mean climb 是另一指标。置信区间按任务 bootstrap，不代表重跑方差。

| Rank | Model / system | SII | 平均 climb-scale |
| ---: | --- | ---: | ---: |
| 1 | GPT-6.3 Astra · Codex | 1112 (95% CI 1070–1154) | 1.03 |
| 2 | Claude Opus 5.6 · Claude Code | 1092 (95% CI 1044–1137) | 1.01 |
| 3 | GPT-6.2 Astra · Codex | 1016 (95% CI 965–1064) | 0.98 |
| 4 | Gemini 4 Neon · agy | 903 (95% CI 859–947) | 0.95 |
| 5 | Claude Fable 5.2 · Claude Code | 888 (95% CI 844–932) | 0.96 |
| 6 | GPT-6.2 Sol · Codex | 798 (95% CI 751–841) | 0.94 |
| 7 | Claude Opus 5.5 · Claude Code | 739 (95% CI 677–790) | 0.91 |
| 8 | Claude Sonnet 5.5 · Claude Code | 688 (95% CI 629–742) | 0.90 |
| 9 | DeepSeek V4.1 Flash 1214 · Claude Code | 507 (95% CI 437–570) | 0.84 |
| 10 | DeepSeek V4.1 Flash 1017 · Claude Code | 389 (95% CI 306–462) | 0.79 |

### MeasureTwin

[论文 v1 · 表1/S13](https://arxiv.org/html/2612.32751v1) · 1245 评分项 · 286 真实 / 959 渲染 · sorted by **总体** (higher is better).

> 24 类图；总体是真实与渲染等权，不是微平均。不同物理量容差不同；618 诊断探针、工具与专家子集不混主表。

| Rank | Model / system | 总体 (%) | 真实图 (%) | 渲染图 (%) |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-6 Astra | 75.5 | 67.6 | 83.5 |
| 2 | Claude Opus 5.5 | 71.3 | 65.0 | 77.6 |
| 3 | GPT-5.6 Sol | 67.8 | 63.2 | 72.5 |
| 4 | Qwen3.8 Max | 60.9 | 56.6 | 65.2 |
| 5 | Kimi K3.1 Pro | 60.4 | 56.7 | 64.1 |
| 6 | Gemini 4 Argon | 59.9 | 58.4 | 61.4 |
| 7 | Hy4 | 59.6 | 55.6 | 63.5 |
| 8 | GPT-5.2 | 51.4 | 47.7 | 55.1 |
| 9 | Claude Sonnet 5 | 50.6 | 48.4 | 52.8 |
| 10 | Qwen3.8 Flash | 48.7 | 46.3 | 51.0 |
| 11 | GLM-5.3 Flash | 47.2 | 47.8 | 46.5 |

### matplotgym

[论文 v1 · 表5](https://arxiv.org/html/2612.08586v1) · 668 任务 · 265 论文 · 9 配置 × 3 次 · sorted by **平均分** (higher is better).

> 给定数据与主张复现图；0–100 确定性加权分，不是图像问答准确率。SE 按任务；solved 要三次均 ≥95。成本是历史每任务三次估算，不含隐藏推理。

| Rank | Model / system | 平均分 (/ 100) | 领域等权 (/ 100) | 三次均达标数 (/ 668) | 历史每任务成本 (USD) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-6 Astra | 58.0 (SE 0.9) | 57.0 | 26 | 0.519 |
| 2 | Claude Opus 5 | 56.5 (SE 0.7) | 56.2 | 1 | 0.435 |
| 3 | Claude Sonnet 5 | 56.1 (SE 1.0) | 54.6 | 34 | 0.118 |
| 4 | GPT-5.5 | 55.9 (SE 0.8) | 54.1 | 4 | 0.392 |
| 5 | GPT-5.1 | 51.3 (SE 0.9) | 49.0 | 22 | 0.075 |
| 6 | gpt-oss-120b | 50.7 (SE 1.0) | 48.3 | 27 | 0.008 |
| 7 | Qwen3.8-27B | 49.3 (SE 1.0) | 45.9 | 12 | 0.042 |
| 8 | Gemma 4 31B | 44.1 (SE 1.1) | 41.8 | 27 | 0.009 |
| 9 | Claude Haiku 4.5 | 31.8 (SE 0.9) | 30.2 | 9 | 0.441 |

### K-Bench 01

[论文 v2 · 表4](https://arxiv.org/html/2608.21601v2) · 178 匹配会话 · 9 配置 · 3 盲评模型 · sorted by **均分** (higher is better).

> 统一 pi 0.84.0，首轮一次任务；三位 LLM judge，均分 /10，多数与全体达到标准是不同指标，不是 pass@k；22 个有拒答的会话被排除。

| Rank | Model / system | 均分 (/ 10) | 多数评审通过 (%) | 全体评审通过 (%) |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-5.6 Sol | 8.04 (95% CI 7.80–8.23) | 71 | 56 |
| 2 | Claude Opus 5 | 7.61 (95% CI 7.40–7.82) | 75 | 23 |
| 3 | GPT-5.6 Luna | 7.46 (95% CI 7.23–7.68) | 60 | 42 |
| 4 | Kimi K3 | 7.17 (95% CI 6.95–7.38) | 52 | 15 |
| 5 | Grok 4.5 | 6.96 (95% CI 6.74–7.17) | 46 | 20 |
| 6 | Gemini 3.6 Flash | 5.84 (95% CI 5.60–6.06) | 25 | 7 |
| 7 | Muse Spark 1.2 | 4.27 (95% CI 3.91–4.65) | 17 | 4 |
| 8 | Gemma 4 31B IT | 3.86 (95% CI 3.57–4.15) | 6 | 2 |
| 9 | Nemotron 3 Ultra 550B A55B | 2.78 (95% CI 2.38–3.14) | 9 | 3 |

### PhotonBench · 46 tasks

[论文 v1 · 表4](https://arxiv.org/html/2612.46612v1) · 46 受控任务 · 3 LLM 配置 · 4 信息级别 · sorted by **S** (higher is better).

> 100 次模拟 / 60 分钟；每 GPT 配置每条件两次。最佳可见设计严格评分；非制造验证。S 匿名总分，O 匿名逐检查数值，N 名称/单位/目标，F 完整信息。优化器 S/O 同列参考见更新说明（重复次数不同）。

| Rank | Model / system | S (%) | O (%) | N (%) | F (%) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-6.2 Sol | 63.0 | 69.6 | 81.5 | 94.6 |
| 2 | GPT-6.3 Astra | 60.9 | 73.9 | 82.6 | 97.8 |
| 3 | GPT-6 Luna | 43.5 | 42.4 | 71.7 | 73.9 |

### PhotonBench · matched 31

[论文 v1 · 表4](https://arxiv.org/html/2612.46612v1) · 31 共同任务 · GPT 与 Gemini · sorted by **S** (higher is better).

> 仅共同31项：Gemini一次，GPT沿用双次；2 个 malformed calls 计失败。不得与46题主组混排。SCBO O=47.4%（不同重复设置）。

| Rank | Model / system | S (%) | O (%) | N (%) | F (%) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-6.3 Astra | 64.5 | 71.0 | 83.9 | 98.4 |
| 2 | Gemini 4 Hydrogen | 54.8 | 61.3 | 77.4 | 90.3 |

### SIRA

[论文 v1 · 表2](https://arxiv.org/html/2612.42332v1) · 720 案例 · 8 学科 · 10 模型 · sorted by **原文推理** (higher is better).

> 同图同问，四种文本上下文；识别、核验另列。默认原文推理准确率，冲突条件单独比较。改图 Image* 不是当前图准确率，不混。

| Rank | Model / system | 原文推理 (%) | 无关文本 (%) | 局部冲突 (%) | 全局冲突 (%) | 识别 (%) | 核验 (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6.1 Sol | 98.2 | 92.2 | 48.1 | 37.5 | 90.3 | 85.3 |
| 2 | Claude Opus 5.5 | 94.0 | 87.8 | 90.2 | 90.6 | 87.2 | 80.5 |
| 3 | Gemini 3.8 Flash | 93.6 | 88.3 | 79.1 | 56.1 | 82.9 | 78.6 |
| 4 | Doubao Seed 2.1 Pro | 87.0 | 81.2 | 58.0 | 13.1 | 73.0 | 78.1 |
| 5 | Qwen3.8 Max | 86.4 | 77.4 | 62.5 | 22.2 | 73.3 | 80.2 |
| 6 | Kimi K3 | 83.5 | 76.1 | 36.1 | 11.0 | 67.0 | 76.2 |
| 7 | DeepSeek V4.1 Flash | 83.4 | 75.7 | 49.7 | 13.9 | 64.9 | 82.4 |
| 8 | Grok 4.7 | 82.9 | 71.0 | 52.6 | 37.8 | 61.8 | 78.4 |
| 9 | Intern-S2-Preview | 75.7 | 70.3 | 47.9 | 10.9 | 51.6 | 55.7 |
| 10 | GLM-5.3 Flash | 69.9 | 58.6 | 43.3 | 16.7 | 49.0 | 75.4 |

### CrossPanel

[论文 v1 · 表2](https://arxiv.org/html/2611.28641v1) · 2650 主问题 · 251 诊断 · 15 模型 · sorted by **总体** (higher is better).

> 总体按问题加权，macro 两组等权。诊断 Joint 需要正确答案及四类事实；E|A 只统计答对者中的显式事实错误（越低越好），不含未完全支持但无显式错误。

| Rank | Model / system | 总体 (%) | Macro (%) | 诊断答案 (%) | 诊断 Joint (%) | E given A (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini 3.5 Flash-Lite | 73.40 | 78.20 | 75.70 | 66.14 | 8.42 |
| 2 | Qwen3.5-35B-A3B | 68.38 | 73.63 | 68.92 | 56.97 | 17.34 |
| 3 | GPT-5.4 mini | 67.62 | 73.09 | 71.31 | 62.55 | 10.61 |
| 4 | DeepSeek V4.1 Flash 1017 | 63.85 | 70.69 | 72.11 | 57.37 | 18.78 |
| 5 | Grok 4.3 NR | 55.13 | 62.14 | 61.35 | 49.00 | 17.53 |
| 6 | Qwen3.5-4B | 55.06 | 61.16 | 60.56 | 48.21 | 19.74 |
| 7 | Qwen2.5-VL-72B-Instruct | 48.00 | 54.57 | 53.78 | 35.86 | 20.74 |
| 8 | GPT-4o 1120 | 44.98 | 52.63 | 52.99 | 37.45 | 24.81 |
| 9 | Ministral-3-14B | 44.94 | 51.91 | 52.59 | 36.65 | 27.27 |
| 10 | Qwen3-VL-30B-A3B | 44.08 | 50.99 | 53.39 | 34.66 | 34.33 |
| 11 | GLM-4.6V-Flash | 43.62 | 50.86 | 49.00 | 32.67 | 30.89 |
| 12 | InternVL3.5-38B | 42.64 | 49.09 | 49.80 | 29.08 | 32.80 |
| 13 | InternVL3.5-8B | 39.51 | 44.60 | 44.22 | 19.52 | 44.14 |
| 14 | Gemma-3-27B-IT | 39.47 | 44.81 | 46.22 | 19.12 | 48.28 |
| 15 | Molmo2-8B | 34.53 | 39.44 | 45.02 | 14.34 | 56.64 |

### Structured scientific evidence extraction · Global

[期刊正式版 · 表8](https://link.springer.com/article/10.1007/s00799-026-00449-9) · 52 论文 · 5 领域 · 26 查询/领域 · sorted by **M2.x F1** (higher is better).

> MinerU2.5 Markdown；GPT-5.4 一次，其余三次。各 query series F1 为 Medium macro，Final Answer 为 exact；没有全模型统一总分。当前默认 M2.x。

| Rank | Model / system | M2.x F1 (%) | O1.x · F1 (%) | O2.x · F1 (%) | OC Evidences · F1 (%) | OC Final List · F1 (%) | OC Final Answer · exact (%) | M1.x · F1 (%) | MC Evidences · F1 (%) | MC Final List · F1 (%) | MC Final Answer · exact (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemma 4 31B-it | 51.1 | 68.2 | 33.6 | 81.0 | 86.7 | 45.0 | 67.7 | 52.1 | 54.6 | 2.2 |
| 2 | GPT-5.4 | 44.7 | 71.0 | 45.7 | 81.7 | 90.1 | 60.0 | 70.0 | 50.9 | 52.6 | 0.0 |
| 3 | Qwen3.5-122B-A10B-FP8 | 40.6 | 76.1 | 46.9 | 70.5 | 79.5 | 53.3 | 64.5 | 39.9 | 39.1 | 4.4 |
| 4 | MiniMax-M2.5 | 33.8 | 66.8 | 40.4 | 64.1 | 63.4 | 26.7 | 60.1 | 43.0 | 42.0 | 1.1 |
| 5 | Qwen3.5-9B | 20.3 | 65.7 | 46.0 | 67.3 | 73.6 | 40.0 | 55.4 | 39.7 | 39.9 | 3.3 |

### Structured scientific evidence extraction · Per-paper

[期刊正式版 · 表8](https://link.springer.com/article/10.1007/s00799-026-00449-9) · 52 论文 · 5 领域 · 26 查询/领域 · sorted by **M2.x F1** (higher is better).

> MinerU2.5 Markdown；GPT-5.4 一次，其余三次。各 query series F1 为 Medium macro，Final Answer 为 exact；没有全模型统一总分。当前默认 M2.x。

| Rank | Model / system | M2.x F1 (%) | O1.x · F1 (%) | O2.x · F1 (%) | OC Evidences · F1 (%) | OC Final List · F1 (%) | OC Final Answer · exact (%) | M1.x · F1 (%) | MC Evidences · F1 (%) | MC Final List · F1 (%) | MC Final Answer · exact (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemma 4 31B-it | 56.6 | 68.4 | 38.9 | 86.0 | 89.5 | 30.0 | 69.7 | 67.0 | 64.8 | 5.6 |
| 2 | GPT-5.4 | 51.9 | 67.7 | 43.6 | 81.2 | 83.3 | 20.0 | 68.0 | 64.5 | 62.7 | 6.7 |
| 3 | Qwen3.5-122B-A10B-FP8 | 47.7 | 68.7 | 53.0 | 81.1 | 84.9 | 51.7 | 64.7 | 48.6 | 53.2 | 1.1 |
| 4 | MiniMax-M2.5 | 42.7 | 43.4 | 41.8 | 72.2 | 73.9 | 30.0 | 64.6 | 57.6 | 57.6 | 0.0 |
| 5 | Qwen3.5-9B | 42.6 | 66.6 | 37.8 | 78.3 | 84.0 | 35.0 | 61.9 | 49.4 | 48.6 | 0.0 |

### EurekaBench

[作者榜 · manuscript cohort](https://eurekabench.github.io/) · 26 任务 · 6 学科 · 306 洞见题 · sorted by **CS** (higher is better).

> CS 约束门控，PA 预测，SI 科学洞见，SC 失败数（低优）。人类论文先前科研成果仅参考，不是同预算对照。11月任务修订暂无重测。

| Rank | Model / system | CS (%) | PA (%) | SI (%) | SC 失败 (/ 26) |
| ---: | --- | ---: | ---: | ---: | ---: |
| | **智能体** |  |  |  |  |
| 1 | Claude Fable 5.1 · Claude Code · xhigh | 29.8 | 47.4 | 42.4 | 15 |
| 2 | GPT-6 Astra · Codex · xhigh | 28.7 | 47.4 | 29.4 | 10 |
| 3 | Claude Opus 5 · Claude Code · xhigh | 27.3 | 42.9 | 36.2 | 15 |
| 4 | GPT-5.6 Sol · Codex · xhigh | 19.4 | 41.9 | 25.9 | 17 |
| 5 | Claude Opus 4.8 · Claude Code · xhigh | 18.4 | 42.7 | 26.9 | 16 |
| 6 | DeepSeek V4 Flash · OpenHands · xhigh | 14.6 | 29.9 | 24.4 | 15 |
| 7 | Kimi K3 · OpenHands · xhigh | 12.9 | 28.8 | 25.2 | 16 |
| | **人类既有成果（参考）** |  |  |  |  |
| — | Human prior research | 63.7 | 48.8 | 69.7 | 0 |

### MatViX · T-only

[NAACL 2025 正式版 · 表4](https://aclanthology.org/2025.naacl-long.185.pdf#page=7) · 324 论文 / 1688 样本（全量） · sorted by **PNC 成分 F1** (higher is better).

> PNC 与 PBD 分开；CAS 为曲线匹配分，不是 exact match；T-only 包含 LaTeX 表，T+Img 另输入图像。总论文量不是全部测试分母。无作者定义 pooled score。

| Rank | Model / system | PNC 成分 F1 (%) | PNC CAS (%) | PBD 成分 F1 (%) | PBD CAS (%) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | GPT-4o | 58.80 | 4.70 | 23.60 | 21.78 |
| 2 | Llama 3.2 11B Vision Instruct Turbo | 57.52 | 2.05 | 17.98 | 7.26 |
| 3 | Gemini 1.5 Pro | 57.37 | 2.70 | 18.52 | 16.02 |
| 4 | Qwen2.5-VL-72B | 55.43 | 4.42 | 35.61 | 14.58 |
| 5 | GPT-4 Turbo | 54.28 | 3.21 | 19.37 | 13.43 |
| 6 | Claude 3.5 Sonnet | 43.33 | 3.45 | 16.70 | 20.07 |
| 7 | Qwen2.5-VL-7B | 42.85 | 3.82 | 1.75 | 10.72 |
| 8 | Claude 3 Haiku | 40.07 | 1.54 | 26.01 | 6.78 |
| 9 | Mixtral-8x22B Instruct v0.1 | 35.67 | 4.39 | 15.30 | 8.73 |
| 10 | Mistral-7B Instruct v0.3 | 33.88 | 2.96 | 12.70 | 16.22 |

### MatViX · T+Img

[NAACL 2025 正式版 · 表4](https://aclanthology.org/2025.naacl-long.185.pdf#page=7) · 324 论文 / 1688 样本（全量） · sorted by **PNC 成分 F1** (higher is better).

> PNC 与 PBD 分开；CAS 为曲线匹配分，不是 exact match；T-only 包含 LaTeX 表，T+Img 另输入图像。总论文量不是全部测试分母。无作者定义 pooled score。

| Rank | Model / system | PNC 成分 F1 (%) | PNC CAS (%) | PBD 成分 F1 (%) | PBD CAS (%) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Gemini 1.5 Pro | 56.32 | 3.98 | 14.43 | 2.97 |
| 2 | Qwen2.5-VL-72B | 55.79 | 5.40 | 27.60 | 13.11 |
| 3 | GPT-4o | 55.75 | 3.23 | 23.76 | 15.18 |
| 4 | Llama 3.2 11B Vision Instruct Turbo | 53.99 | 2.98 | 16.71 | 2.94 |
| 5 | GPT-4 Turbo | 52.41 | 1.87 | 23.98 | 13.21 |
| 6 | Qwen2.5-VL-7B | 42.53 | 3.71 | 1.75 | 5.86 |
| 7 | Claude 3.5 Sonnet | 40.21 | 4.50 | 15.27 | 11.21 |
| 8 | Claude 3 Haiku | 38.74 | 3.79 | 27.29 | 3.30 |

### SciCurateBench · Classification

[论文 v1 · 表1](https://arxiv.org/html/2610.14393v1) · Query 1 · 100 论文（38 正例） · sorted by **F1** (higher is better).

> 200篇是两个查询组总量。主表是框架对比，除 GPT-4o 外以 Claude 3.5 Sonnet 为底座。C3 是满足全部筛选条件的正类。

| Rank | Model / system | F1 (%) | C3 F1 (%) | 准确率 (%) | C3 召回率 (%) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | LangPoli full · Claude 3.5 Sonnet | 83.16 | 88.19 | 86.33 | 92.10 |
| 2 | LangPoli Basic · Claude 3.5 Sonnet | 79.76 | 85.15 | 83.00 | 92.98 |
| 3 | Reflexion · Claude 3.5 Sonnet | 78.74 | 83.94 | 82.48 | 89.47 |
| 4 | Self-Refine · Claude 3.5 Sonnet | 77.29 | 81.84 | 81.47 | 78.94 |
| 5 | ReAct · Claude 3.5 Sonnet | 76.95 | 82.81 | 79.67 | 86.84 |
| 6 | LATM · Claude 3.5 Sonnet | 74.32 | 77.99 | 77.33 | 80.69 |
| 7 | ChatCoT · Claude 3.5 Sonnet | 72.21 | 82.02 | 76.59 | 87.72 |
| 8 | CoT · Claude 3.5 Sonnet | 71.96 | 77.71 | 75.00 | 78.06 |
| 9 | Self-Con · Claude 3.5 Sonnet | 69.67 | 77.91 | 73.33 | 78.94 |
| 10 | GPT-4o plain | 61.00 | 74.46 | 65.33 | 83.33 |
| 11 | Claude 3.5 Sonnet plain | 58.22 | 66.59 | 67.67 | 52.63 |

### SciCurateBench · Retrieval

[论文 v1 · 表3](https://arxiv.org/html/2610.14393v1) · Query 1 合格论文 · 7 框架 · sorted by **元组 F1** (higher is better).

> 样本ID和结局必须绑定；一项正确有部分分，F1 非严格准确率。无裸模型行，未核实确切运行分母。漏患者数越低越好。

| Rank | Model / system | 元组 F1 (%) | 样本 ID 准确率 (%) | 结局准确率 (%) | 漏患者数 |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | LangPoli full · Claude 3.5 Sonnet | 69.43 | 81.77 | 90.30 | 1.63 |
| 2 | LangPoli Basic · Claude 3.5 Sonnet | 62.97 | 74.77 | 82.57 | 3.81 |
| 3 | ChatCoT · Claude 3.5 Sonnet | 59.13 | 65.60 | 80.43 | 6.57 |
| 4 | Reflexion · Claude 3.5 Sonnet | 57.33 | 62.23 | 74.37 | 5.75 |
| 5 | ReAct · Claude 3.5 Sonnet | 53.57 | 59.73 | 75.63 | 5.93 |
| 6 | SelfRefine · Claude 3.5 Sonnet | 48.47 | 52.47 | 60.70 | 8.02 |
| 7 | LATM · Claude 3.5 Sonnet | 11.50 | 20.43 | 29.27 | 12.10 |

### VIALS · AA v2

[Artificial Analysis · 2026-12-31](https://artificialanalysis.ai/evaluations/vials-aa/) · 211 题（161公开+50私有）· 27 配置 · 3 次 · sorted by **pass³** (higher is better).

> Stirrup；三次均正确 pass³ 为默认，mean/至少一次 pass@3 独立。领域及可见性均为 pass³。Fallback 保留作者标签。与作者161题非同协议。

| Rank | Model / system | pass³ (%) | 三次平均 (%) | pass@3 (%) | 公开161 (%) | 私有50 (%) | 免疫印迹 (%) | 质粒图谱 (%) | 系统发育 (%) | 流式细胞 (%) | 分子结构 (%) | 蛋白结构/结合 (%) | 细胞计数 (%) | 其他 (%) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini 4 Neon (Xhigh) | 71.09 | 74.09 | 76.78 | 68.32 | 80.00 | 68.75 | 64.00 | 80.77 | 75.00 | 68.00 | 83.33 | 71.88 | 22.22 |
| 2 | GPT-6.3 Astra (Max) | 70.14 | 73.14 | 76.78 | 67.08 | 80.00 | 71.88 | 72.00 | 80.77 | 62.50 | 68.00 | 73.33 | 71.88 | 44.44 |
| 3 | Claude Fable 5.2 (Max, Default Fallback) | 69.19 | 74.57 | 78.20 | 67.08 | 76.00 | 71.88 | 60.00 | 73.08 | 62.50 | 72.00 | 80.00 | 68.75 | 55.56 |
| 3 | Claude Sonnet 5.6 (Max, Default Fallback) | 69.19 | 74.41 | 78.67 | 65.84 | 80.00 | 68.75 | 68.00 | 76.92 | 68.75 | 68.00 | 76.67 | 65.62 | 44.44 |
| 5 | Claude Opus 5.6 (Max, Default Fallback) | 67.77 | 74.09 | 78.67 | 65.84 | 74.00 | 59.38 | 64.00 | 69.23 | 65.62 | 72.00 | 83.33 | 65.62 | 55.56 |
| 5 | GPT-6.2 Astra (Max) | 67.77 | 72.99 | 77.73 | 65.84 | 74.00 | 65.62 | 72.00 | 76.92 | 62.50 | 64.00 | 73.33 | 68.75 | 44.44 |
| 7 | Gemini 4 Carbon (High) | 66.35 | 69.67 | 72.99 | 63.98 | 74.00 | 65.62 | 68.00 | 76.92 | 71.88 | 68.00 | 73.33 | 56.25 | 22.22 |
| 8 | GPT-6.2 Sol (Max) | 64.93 | 72.20 | 78.20 | 62.73 | 72.00 | 62.50 | 64.00 | 73.08 | 62.50 | 64.00 | 73.33 | 65.62 | 33.33 |
| 8 | Gemini 4 Hydrogen (Xhigh) | 64.93 | 69.67 | 73.93 | 60.87 | 78.00 | 53.12 | 56.00 | 76.92 | 75.00 | 68.00 | 73.33 | 62.50 | 33.33 |
| 10 | Claude Opus 5.5 (Max, Default Fallback) | 64.45 | 68.56 | 72.51 | 61.49 | 74.00 | 71.88 | 56.00 | 65.38 | 68.75 | 68.00 | 73.33 | 56.25 | 33.33 |
| 11 | GPT-6.1 Terra (Max) | 63.03 | 68.88 | 74.88 | 60.25 | 72.00 | 71.88 | 64.00 | 73.08 | 53.12 | 60.00 | 76.67 | 56.25 | 22.22 |
| 12 | Claude Sonnet 5.5 (Max, Default Fallback) | 62.09 | 69.04 | 74.88 | 59.63 | 70.00 | 71.88 | 44.00 | 69.23 | 59.38 | 64.00 | 70.00 | 62.50 | 33.33 |
| 13 | Muse Wonder (Max) | 58.29 | 66.98 | 75.83 | 55.28 | 68.00 | 65.62 | 56.00 | 69.23 | 59.38 | 60.00 | 56.67 | 50.00 | 33.33 |
| 14 | Claude Haiku 5.5 (Max) | 50.71 | 63.51 | 74.41 | 49.07 | 56.00 | 43.75 | 52.00 | 65.38 | 46.88 | 64.00 | 43.33 | 43.75 | 55.56 |
| 15 | Muse Ember (Max) | 49.76 | 62.24 | 75.83 | 49.69 | 50.00 | 56.25 | 56.00 | 61.54 | 43.75 | 60.00 | 40.00 | 40.62 | 33.33 |
| 16 | MiniMax-M4 (Max) | 47.87 | 62.56 | 76.30 | 47.83 | 48.00 | 50.00 | 48.00 | 69.23 | 46.88 | 44.00 | 50.00 | 37.50 | 22.22 |
| 17 | Kimi K3.1 Pro (Max) | 44.55 | 60.19 | 74.41 | 45.34 | 42.00 | 50.00 | 48.00 | 53.85 | 40.62 | 44.00 | 33.33 | 50.00 | 22.22 |
| 18 | Inkling 2 Small | 42.18 | 56.40 | 71.56 | 42.86 | 40.00 | 40.62 | 36.00 | 53.85 | 59.38 | 36.00 | 36.67 | 37.50 | 22.22 |
| 19 | GLM-5.3-Flash (Max) | 39.81 | 54.19 | 69.67 | 39.75 | 40.00 | 59.38 | 48.00 | 57.69 | 34.38 | 40.00 | 23.33 | 25.00 | 22.22 |
| 20 | Grok 4.7 (Xhigh) | 38.86 | 53.71 | 68.72 | 37.89 | 42.00 | 37.50 | 52.00 | 50.00 | 50.00 | 32.00 | 36.67 | 21.88 | 22.22 |
| 21 | DeepSeek V4.1 Flash 1017 (Max) | 37.91 | 52.76 | 68.72 | 40.37 | 30.00 | 37.50 | 40.00 | 38.46 | 37.50 | 40.00 | 36.67 | 40.62 | 22.22 |
| 22 | GLM-5.4 (Max) | 35.55 | 54.19 | 73.46 | 37.27 | 30.00 | 43.75 | 36.00 | 57.69 | 31.25 | 36.00 | 23.33 | 25.00 | 33.33 |
| 23 | Qwen4 Max | 31.75 | 51.82 | 70.14 | 34.16 | 24.00 | 31.25 | 40.00 | 50.00 | 31.25 | 24.00 | 23.33 | 28.12 | 22.22 |
| 24 | MiniMax-M3.1-Flash | 30.33 | 48.18 | 67.30 | 29.81 | 32.00 | 28.12 | 36.00 | 38.46 | 21.88 | 28.00 | 30.00 | 28.12 | 44.44 |
| 25 | GPT-6 Luna (Max) | 27.01 | 43.92 | 61.14 | 27.33 | 26.00 | 40.62 | 24.00 | 26.92 | 28.12 | 28.00 | 20.00 | 21.88 | 22.22 |
| 26 | Mistral Large 4 (High) | 21.80 | 42.34 | 62.56 | 20.50 | 26.00 | 28.12 | 28.00 | 38.46 | 21.88 | 12.00 | 10.00 | 15.62 | 22.22 |
| 27 | Step 5 | 8.53 | 27.49 | 49.29 | 8.07 | 10.00 | 9.38 | 8.00 | 7.69 | 18.75 | 4.00 | 0.00 | 9.38 | 11.11 |

<!-- AUTO-LEADERBOARDS:END -->

## Inclusion notes

- **AnewDesignBench:** ranked above using the scores Anew Labs reports for its own [50-task private evaluation](https://anewbt.com/blog/anewdesignbench/). They are author-run results on a private set: not results on the gated 10-task public example release, and not rerun by this project.

### EarthArena

[Paper v1 · Table 2](https://arxiv.org/html/2612.22462v1#S4.SS2) · 36 cases, 129 linked tasks. Rubric is averaged equally across cases on a 0–100 scale, not a pass percentage. EarthArena-Lite is excluded.

| Rank | Model · harness | Rubric / 100 | Answer / 100 | Artifact / 100 |
| ---: | :--- | ---: | ---: | ---: |
| 1 | GPT-6-Luna · DeepSeek harness | 43.92 | 47.92 | 31.68 |
| 2 | DeepSeek-V4-Pro · Codex harness | 40.55 | 42.98 | 31.92 |
| 3 | DeepSeek-V4-Pro · DeepSeek harness | 39.61 | 41.26 | 31.52 |
| 4 | DeepSeek-V4.1-Flash · DeepSeek harness | 39.26 | 42.09 | 32.84 |
| 5 | DeepSeek-V4.1-Flash · Claude Code harness | 34.51 | 37.32 | 24.90 |
| 6 | DeepSeek-V4-Pro · Claude Code harness | 34.44 | 34.55 | 26.86 |
| 7 | GPT-6-Luna · Codex harness | 32.16 | 35.58 | 25.56 |
| 8 | DeepSeek-V4.1-Flash · Codex harness | 30.21 | 30.29 | 25.66 |
| 9 | GLM-5.3-Flash · Codex harness | 25.48 | 25.55 | 23.02 |
| 10 | GLM-5.3-Flash · DeepSeek harness | 18.94 | 20.18 | 17.36 |
| 11 | GLM-5.3-Flash · Claude Code harness | 15.35 | 15.37 | 13.25 |
| 12 | GPT-6-Luna · Claude Code harness | 15.13 | 14.66 | 15.52 |
| 13 | Qwen3.6-35B-A3B · DeepSeek harness | 15.01 | 13.80 | 13.41 |
| 14 | Qwen3.8-27B · DeepSeek harness | 13.01 | 11.38 | 11.33 |
| 15 | Qwen3.8-27B · Codex harness | 12.49 | 12.00 | 9.89 |
| 16 | Qwen3.8-27B · Claude Code harness | 10.89 | 11.00 | 6.48 |
| 17 | Qwen3.6-35B-A3B · Claude Code harness | 10.14 | 9.84 | 7.11 |
| 18 | Qwen3.6-35B-A3B · Codex harness | 9.58 | 9.41 | 9.85 |
