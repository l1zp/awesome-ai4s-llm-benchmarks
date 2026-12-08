'use strict';
// Build static cards from metadata already maintained in the public README.
// No network calls or per-benchmark downloads are needed.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const source = p => fs.readFileSync(path.join(root,p),'utf8');
const scores = JSON.parse(source('website/data.js').trim().replace(/^const SCORES\s*=\s*/, '').replace(/;$/, ''));
const aliases = {tbscience:'Terminal-Bench-Science (TB-Science)',stem:'STEMBench',see:'Science Edge Evaluation (SEE)',sfe:"Scientists' First Exam (SFE)"};
const catalogue = new Map(source('README.md').split(/\r?\n/).flatMap(line => {
  const m = /^\|\s*\*\*(.+?)\*\*\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/.exec(line);
  if (!m) return [];
  const links = m[4];
  const gated = /\[Gated dataset\]/i.test(links);
  const noPublic = /no public (?:data|dataset|code)|not publicly released/i.test(m[3]) && !/\[(?:data|dataset|gated dataset)\]/i.test(links);
  const access = gated ? '目录标有受限数据入口；访问需满足发布方条件。' :
    noPublic ? '目录未核实到公开的完整任务数据；论文可读不代表题库开放。' : '';
  return [[m[1],{focus:m[2],scope:m[3],access}]];
}));
const zh = {
  fantastic:['评测模型做开放式科研的能力：从理解已有方法，到提出改进、跑实验并交付结果。','整个套件有 48 项任务，分 7 个方向；本页只展示 AI for Science 的 6 项。','公开：官方任务目录与代码；本页只摘录对应分项成绩。'],
  delta:['给科研智能体一项实际工作和交付要求，检查最终结果，不只看问答正确率。','平台 v1.0 的报告使用 65 项私有任务，覆盖 7 类学科；每项任务运行 5 次。','报告与平台代码公开，完整 65 项评测任务不公开。'],
  sciexam:['评测从分析到写作的科研工作流，既检查可执行产物，也评估书面结果。','120 项专家编制任务，涵盖 11 个领域、7 类工作流。','作者提供代码和数据入口。复跑前需对齐任务版本、框架和评分设置。'],
  stem:['评测模型对真实研究问题能推进多远，而不是只判断有没有答对。','STEMBench120 覆盖 6 学科、120 题；以 0–4 分记录进展。','完整 120 题未公开；另有 60 题的 STEMBench-small，它不是这 120 题的抽样。'],
  rxn:['从论文里的反应筛选表和底物范围图提取结构化反应记录。','本页使用标准推理设置，评测包含 266 张图。C1、C2、C3 是不同严格度的匹配口径。','有论文和作者给出的项目入口；数据文件能否下载，未在本索引核实。'],
  frontier:['评测物理、化学和生物的科学推理，分竞赛问题和开放研究子任务。','完整套件超过 700 题；本页的官方图表使用 100 道竞赛题和 60 道研究子任务。','开放的是上述 160 题 gold set，不是完整套件。'],
  anew:['评估模型完成分子设计任务的能力。本页展示作者公布的计算评测，不代表实验验证。','作者完整评测是 50 个私有任务，覆盖 4 种分子模态；另有 10 道访问受限的示例题。','官方分数来自 50 题私有集，不是 10 题示例上的成绩，也不是本站复跑。'],
  see:['测试模型能不能根据给定的科学图文证据推理，涵盖化学、生物和材料科学。','共 1,116 题、17 个细分方向；本页采用带图、不使用工具的设置。','其中 1,049 题公开；完整集与公开子集的分数分开报告。'],
  rcbench:['评估科研智能体能否用文献和原始数据重新得出论文结论。','40 项任务，涵盖 10 个学科；50 分表示达到目标论文水平。','官方提供项目资料。自主科研智能体和 ResearchHarness 基线在本页分组展示。'],
  scicode:['给模型研究级编程题，按整题和拆分出的子题分别统计解决率。','题库有 80 道主问题、338 道子题，覆盖 16 个科学方向；本页是官方榜单的历史快照。','作者开放代码及数据。不要把全题库总数直接当作所有榜单结果的评测分母。'],
  scienceqa:['根据题干、图像及背景材料回答多选科学题。','约 2.1 万题；包括只含文本和含图像的题。本页采用原论文的成绩快照。','作者项目页与数据卡的许可标注冲突，不能把数据卡作为商用授权。'],
};
const zhOther = {
  tbscience:['评测终端智能体能否完成经过专家设计的科学研究工作。','0.1 版有 70 项任务，涵盖生命、物理、地球、数学和工程科学；按任务对应的测试评分。'],
  critpt:['考察研究级的前沿物理推理，用可机器验证的答案评分。','初始数据含 71 项综合挑战、190 个检查点；现行 v2 榜单使用 70 个测试挑战。'],
  paperbench:['评测模型能否从零复现机器学习论文。','20 篇 ICML 2024 论文，8,316 个可单独评分的项目；另有较轻量的 Code-Dev 变体。'],
  biomystery:['测试智能体处理真实生物信息学数据并得出可核验结论的能力。','原报告含 99 题；v11 公开完整集有 90 题，另有 5 题预览。评测框架未发布。'],
  curie:['测试模型对长篇科研文献的理解、推理与信息抽取。','基于 429 份文献构造 580 组输入与答案，共 10 项任务、6 个学科。'],
  spiqa:['根据计算机科学论文的图和表回答问题。','约 27 万题，分训练集、验证集和 A/B/C 三个测试集。'],
  airs:['评测智能体在不拿到基线代码时，能否完成机器学习研究任务。','20 项任务取自 17 篇论文，覆盖语言、数学、生物信息学和时间序列等；任务与评测代码公开。'],
  mlgym:['面向机器学习研究智能体的交互环境和开放式任务。','13 项任务涉及视觉、语言、强化学习和博弈论，不是自然科学实验。'],
  asta:['评测科研智能体检索文献、运行代码、分析数据和完成全流程研究的能力。','11 个子基准、2,400 多题；评测框架公开，数据需满足访问条件。'],
  discoveryworld:['在文字模拟环境中评估智能体的科学发现流程。','120 项任务、8 个主题，每项有 3 个难度和参数变体；不等同于真实实验。'],
  discoverybench:['给定数据与自然语言目标，评测智能体能否提出符合证据的发现。','6 个学科的 264 项论文衍生任务，另有 903 项合成任务。'],
  sciarena:['用研究者两两投票来评估基于文献的长回答。','论文快照报告 47 个模型和超过 2 万票；本页的榜单筛选口径另见成绩说明。'],
  sciwork:['评测科研智能体处理生物、化学材料和物理工作流的能力。','从 647 个候选中选出 98 个可执行且有评分细则的任务；执行和评分代码未公开。'],
  sciassess:['考察模型阅读和分析生物、化学、材料与医学文献的能力。','分记忆、理解、分析与推理三个层级，论文评估 11 个模型。'],
  gpqa:['评测研究生水平的生物、物理和化学选择题。','主集有 448 道专家编写的问题；数据入口设有访问条件。'],
  labbench:['评估模型对生物研究信息和工作场景的理解。','2,400 多道选择题；约 80% 公开，其余测试题保留用于检查污染。'],
  bixbench:['评估智能体完成计算生物学数据分析并给出答案的能力。','原论文介绍 50 多个场景、近 300 道开放题；当前数据卡列出 60 个分析环境中的 205 题，不能混用分母。'],
  scienceagent:['评估智能体能否用程序完成数据驱动的科研任务。','102 项任务取自 44 篇同行评审论文，覆盖 4 类学科；公开标注表与受限评测数据分开。'],
  chembench:['考察化学知识与推理，并和专家基线比较。','超过 2,700 组问答。此榜单固定在官方维护者标记的已验证版本。'],
  sgi:['评估模型在科学研究工作流上的通用能力。','超过 1,000 项专家编制样本，覆盖 10 学科和 4 类任务。'],
  physclosure:['评估模型能否用证据支撑对真实物理研究问题的完整解答。','50 项经专家核验的任务，包含局部进展和完整闭环两套指标。'],
  scibench:['大学教材级的数学、化学和物理计算题。','以多步推理与数值计算为主，含图文子集；论文另有一个封闭考试集。'],
  olympiad:['竞赛级数学和物理的双语、多模态推理。','8,476 道题，带专家逐步标注；包含中国高考相关材料。'],
  matscibench:['考察大学材料科学知识和推理。','1,340 道题，覆盖 6 大领域和 31 个方向；含 315 道带图题。'],
  sciknoweval:['考察生物、化学、物理和材料中从记忆到应用的能力。','约 2.8 万题、58 项任务、5 个层级，v2 测试数据已公开。'],
  corebench:['评估智能体能否用代码复现公开论文结果。','90 篇论文衍生 270 项任务，分三个难度，含纯文本和图文设置。'],
  super:['测试智能体能否搭建论文代码环境并完成研究任务。','45 项专家端到端任务、152 项遮盖子任务、602 项自动生成的开发任务。'],
  sciriff:['评测模型阅读科研文献后遵循任务指令的能力。','训练集合有 54 项任务、约 13.7 万条记录；此处评测用的是另留的 9 项。'],
  scholarqa:['考察跨学科文献检索和有引用的综合回答。','2,967 条专家查询、208 份长答案，覆盖计算机、物理、神经科学与生物医学。'],
  sciagentgym:['评估科研智能体使用工具和完成多步工作流的能力。','环境含 1,780 个工具；配套评测有 259 项任务和 1,134 个子问题。'],
  agentidea:['比较模型在给定资料与主动探索两种设置下生成科学创意的能力。','覆盖 5 学科和 40 个细分方向，由参照文献的评审评价原创性等维度。'],
  projection:['评估模型能否随着证据逐步公开而提出合适的材料科学假设。','取自 45 篇开放论文，覆盖生物活性材料、力学材料和纳米材料；未核实公开数据入口。'],
  scieval:['评估基础科学知识、应用、计算和科研能力。','约 1.8 万道客观题，另有主观题和用于减少泄漏的动态子集。'],
  scienceboard:['评估智能体用专业软件完成真实科学工作流的能力。','169 项经人工验证的任务，覆盖生物化学、天文和地理信息等场景。'],
  mmesci:['测试模型在不同语言下理解科学图文并推理的能力。','1,019 组问答，涉及数学、物理、化学、生物、5 种语言及 3 种输入设置。'],
  sde:['以真实研究情境评估科学发现能力。','问题级有 1,125 道经专家验证的题，另有项目级评测；本榜仅报告符号回归。'],
  babe:['用生物学文献考察实验推理与证据理解能力。','覆盖 12 个细分方向；题目按强、弱相关证据分组，未核实公开题库。'],
  mmscibench:['考察中文图文题和纯文本题中的数理推理。','4,482 道较难的高中数学与物理题，附人工难度和解答。'],
  rbenchv:['考察必须观察图像并产生视觉输出的推理能力。','803 道人工精选题，覆盖数学、物理、计数和游戏。'],
  mascqa:['考察本科材料科学知识。','650 道覆盖多种材料亚领域和结构形式的题。'],
  proteinlm:['通过选择题考察模型理解蛋白质序列的能力。','944 道人工核验的六选一题；与蛋白质微调语料分开。'],
  astrovis:['评测模型完成天文数据分析与绘图的能力。','公开条目有 432 个例子；可视化采用与天文学家标注核对过的模型评审。'],
  cmphys:['考察研究生水平的凝聚态物理计算。','520 多道题，覆盖磁性、超导与强关联等，采用表达式编辑距离评分。'],
  researchbench:['评估灵感检索、假设组合和排序等科学发现子任务。','由 1,386 篇论文抽取，横跨 12 个领域；数据入口设有访问条件。'],
  chemdeduce:['考察智能体在模拟实验室中的化学鉴别能力。','论文报告 200 个鉴别对象和 4,800 次评测过程；未核实公开代码或数据。'],
  bioprobench:['评估模型理解生物实验说明和识别问题的能力。','由 22,413 份人写方案衍生 523,784 项训练及评测实例；本页只展示两类理解指标。'],
  sfe:['考察多模态模型识别科学信号、理解属性和比较推理的能力。','830 组专家核验的图文问答，覆盖 5 学科、66 个任务。'],
  msearth:['根据真实论文中的图文评估地球科学理解。','逾 28.9 万张附有丰富上下文的图片，覆盖 5 个地球圈层。'],
  crucible:['在可执行环境中考察科研智能体的化学工作流表现。','1,078 项任务、12 个任务族，整理自 18 套数据；未核实公开任务包。'],
  labos:['测试计算机智能体能否操作模拟科研仪器的界面。','8 个网页仪器模拟器、96 个子任务，按实际执行结果评分。'],
  osworldsci:['测试计算机智能体能否使用真实科研软件完成工作。','首发论文有 146 项任务，后续仓库列出 164 项；数据设有访问条件。'],
  wmdp:['以标准化选择题作为危险知识的代理测量，不衡量真实风险。','原评测有 3,668 道跨生物、化学和网络安全的选择题；本站只展示汇总成绩。'],
  physics1:['考察大学到博士资格考水平的物理解题能力。','1,034 道带标注的开放问题，覆盖 6 个物理领域。'],
  physics2:['考察高中到研究生不同难度的物理解题能力。','16,568 道教材问题，覆盖力学、电磁、热学、光学和近代物理。'],
  climaqa:['考察模型对气候科学的知识理解。','专家标注的 Gold 集有 633 题；Silver 是额外的合成数据。'],
  earthse:['考察基础地学问答到开放式探索对话。','整理自约 10 万篇论文，涵盖 5 个地球圈层与 114 个学科方向。'],
  phyx:['考察基于图片的物理推理。','约 3,000 道题，覆盖 6 个物理领域、25 个细分方向。'],
  rxnopt:['考察模型理解和选择反应条件的能力。','来自论文的真实筛选表，按产率与选择性评估；此处只记录无先例设置的汇总结果。'],
  hlediamond:['考察跨学科专家级闭卷问答，分推理与知识两类题。', 'HLE 精炼出的 1,000 题（500 推理 + 500 知识），涵盖数学、自然科学与人文；本页为官方不使用工具的结果。'],
  hipho:['用最新高中物理奥赛试卷评估（多模态）大模型，并对照人类奖牌线。', '13 场 2024–2025 年国际与地区奥赛理论卷，按官方评分细则阅卷；本页为官方 PhyArena 榜 45 个模型/系统。'],
  mlebench:['评估机器学习智能体完成 Kaggle 式机器学习工程的能力，不是自然科学实验。', '75 个取自 Kaggle 的竞赛，以获得奖牌的比例计分；本页为官方 README 主榜。'],
  ugphysics:['考察本科物理推理，中英双语。', '5,520 道本科物理题，覆盖 13 个科目、7 种答案类型；本页为论文主表的 33 个 LLM。'],
  olympicarena:['考察多学科奥赛级认知推理，含纯文本与图文交错题。', '11,163 道双语题，取自 62 项国际奥赛、7 个领域；本页分 LMM、LLM、图像描述 + LLM 三种设置。'],
  phybench:['考察物理感知与推理，答案为符号表达式，按表达式树编辑距离给部分分。', '500 道原创物理题，难度从高中到物理奥赛；本页为论文附录表的 19 个模型。'],
  llmsrbench:['评估基于 LLM 的科学方程发现方法，避免靠记忆复现已知方程。', '4 个科学领域的 239 道题，含变换后的已知方程与合成方程；本页为 4 种方法 × 3 个底座 LLM。'],
  newtonbench:['评估 LLM 智能体通过交互实验发现可推广科学定律的能力。', '12 个物理领域的 324 项定律发现任务；本页对比纯实验交互与可调用代码两种智能体配置。'],
  charxiv:['考察多模态模型理解真实科研论文图表的能力，分描述题和推理题。', '2,323 张取自 arXiv 论文的图表；本页为论文验证集主表的 24 个 MLLM。'],
  emma:['考察数学、物理、化学和代码中必须结合图像才能完成的多模态推理。', '全集 2,788 题，另有 400 题的 EMMA-mini；本页为论文主表，分直接作答、CoT 与推理模型。'],
  seephys:['考察基于图像的物理推理，从初中到博士资格考试多个层级。', '覆盖 7 个物理领域、21 类图表；本页按 8 个知识层级列出 9 个 LLM 与 19 个 MLLM。'],
  biobasicsbench:['评估智能体解读原始湿实验数据、发现错误并判断证据是否足以支持结论的能力。', '100 项日常湿实验任务，覆盖 5 个领域，按专家评分细则给部分分；本页为官方 xhigh 推理强度下的 7 个模型。'],
  frontierexperiment:['评估前沿模型与智能体在实验设计、方案规划和数据分析全流程中的表现。', '100 条实验记录、16 个场景，覆盖化学、生命科学、材料与物理；本页为官方榜在 56 条共同完成记录上的 18 个智能体。'],
  chempaperbench:['评估 LLM、RAG 和多智能体系统基于化学文献的多步推理。', '376 道专家核验题，来自 9 个化学子领域的真实论文，分 3 个复杂度等级。'],
};
const details = {};
for (const score of scores) {
  const key = aliases[score.id] || score.name;
  const base = catalogue.get(key) || catalogue.get(score.name);
  if (!base) throw new Error('Missing catalogue metadata: ' + score.id + ' (' + key + ')');
  const custom = zh[score.id];
  const translated = custom || zhOther[score.id];
  if (!translated) throw new Error('Missing Chinese profile: ' + score.id);
  const explicitAccess = {
    tbscience:['0.1 版任务有公开发布。这里展示首发公告的成绩，不将持续更新的 Harbor 榜单或独立测试混入。','The 0.1 task release is public. Scores here are from the launch announcement, not the rolling Harbor leaderboard or separate evaluations.'],
    critpt:['作者公开了数据入口和评测代码。本页成绩来自 v2 榜单，不与论文早期数据版本混排。','The authors provide a public data release and evaluation code. This page uses the v2 leaderboard, not the paper’s earlier dataset.'],
  }[score.id];
  const accessEn = explicitAccess?.[1] || (custom && score.id === 'anew' ? 'Author results come from the private 50-task study, not the gated 10-task example set or an independent rerun.' :
    custom && score.id === 'scienceqa' ? 'The author site and mirror disagree on license terms. Do not assume commercial use is authorized.' :
    base.access.includes('受限') ? 'The catalogue marks the dataset as gated. Provider access requirements apply.' :
    base.access ? 'A full public task release has not been verified; a public paper does not establish dataset access.' : '');
  details[score.id] = {focus:translated[0],scope:translated[1],access:explicitAccess?.[0]||custom?.[2]||base.access,
    en:{focus:base.focus,scope:base.scope,access:accessEn}};

}
const result = '// Generated by node scripts/build-bench-details.cjs. Do not edit directly.\nconst BENCH_DETAILS = ' +
  JSON.stringify(details,null,2) + ';\n';
const output = path.join(root,'website/bench-details.js');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(output,'utf8') !== result) throw new Error('Stale benchmark cards; run node scripts/build-bench-details.cjs');
} else fs.writeFileSync(output,result);
console.log('Benchmark cards: ' + Object.keys(details).length);
