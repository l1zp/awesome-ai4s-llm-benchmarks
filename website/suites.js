'use strict';

// Navigation only. Child boards keep their own scores, metrics and URL fragments.
const BENCH_SUITES = [
  {"id": "photonbench-suite", "name": "PhotonBench", "subtitle": ["完整题组与共同子集", "Full and matched cohorts"], "groups": [{"id": "tracks", "label": ["独立协议", "Evaluation tracks"], "children": [["photonbench", "46 任务", "46 tasks"], ["photonbench31", "31 共同任务", "Matched 31"]]}]},
  {"id": "tanevidence", "name": "Structured scientific evidence extraction", "subtitle": ["全局与逐篇上下文", "Global and per-paper context"], "groups": [{"id": "tracks", "label": ["独立协议", "Evaluation tracks"], "children": [["tanevidenceglobal", "全局", "Global"], ["tanevidenceperpaper", "逐篇", "Per-paper"]]}]},
  {"id": "matvix", "name": "MatViX", "subtitle": ["输入模态", "Input modality"], "groups": [{"id": "tracks", "label": ["独立协议", "Evaluation tracks"], "children": [["matvixtext", "文本+表格", "Text + tables"], ["matviximage", "文本+表格+图像", "Text + tables + images"]]}]},
  {"id": "scicuratebench", "name": "SciCurateBench", "subtitle": ["论文筛选与元组提取", "Paper screening and tuple retrieval"], "groups": [{"id": "tracks", "label": ["独立协议", "Evaluation tracks"], "children": [["scicurateclass", "论文筛选", "Classification"], ["scicurateretrieval", "元组提取", "Retrieval"]]}]},
  {"id": "vials-suite", "name": "VIALS", "subtitle": ["作者协议与 AA 独立评测", "Author protocol and independent AA evaluation"], "groups": [{"id": "tracks", "label": ["独立协议", "Evaluation tracks"], "children": [["vials", "作者 161题", "Author 161 tasks"], ["vialsaa", "AA v2 211题", "AA v2 211 tasks"]]}]},

  {"id": "deltascience", "name": "DeltaScience", "subtitle": ["科研工作流与独立多模态轨道", "Scientific workflows and distinct multimodal track"], "groups": [{"id": "main", "label": ["科研工作流", "Scientific workflows"], "children": [["delta", "120 项 · v1.1", "120 tasks · v1.1"]]}, {"id": "multi", "label": ["多模态", "Multimodal"], "children": [["deltat1", "T1 电镜分割", "T1 SEM segmentation"]]}]},
  {"id": "statvalidbench", "name": "StatValidBench", "subtitle": ["答案键匹配 · 独立协议", "Categorical key-match · separate protocols"], "groups": [{"id": "comparisons", "label": ["框架比较", "Scaffold comparison"], "children": [["statvalidsim", "模拟题", "Simulation"], ["statvalidpublic", "公开数据", "Public data"]]}, {"id": "paired", "label": ["六模型配对", "Six-model paired study"], "children": [["statvalidpaired", "72 模拟题", "72 simulation tasks"]]}]},
  {"id": "airbench", "name": "AIRBench", "subtitle": ["科研评审偏差", "Scientific peer-review bias"], "groups": [{"id": "rewrite", "label": ["改写类型", "Rewrite condition"], "children": [["airneutral", "中性改写", "Neutral rewrite"], ["airaccept", "接收导向", "Acceptance-oriented"]]}]},
  {"id": "openphysicsbench", "name": "OpenPhysics-Bench", "subtitle": ["物理研究进展", "Physics research progress"], "groups": [{"id": "split", "label": ["测试集", "Test split"], "children": [["openphysicsfull", "Full · 50 项", "Full · 50 tasks"], ["openphysicslite", "Lite · 20 项", "Lite · 20 tasks"]]}]},


  {
    id:'mutabench', name:'MutaBench',
    subtitle:['分子变体与性质预测','Molecular variants and properties'],
    groups:[
      {id:'variants', label:['单分子变体','Single-molecule variants'], children:[
        ['mutabenchprotein','蛋白质','Protein'],
        ['mutabenchrna','RNA','RNA'],
      ]},
      {id:'admet', label:['分子性质（ADMET）','Molecular properties (ADMET)'], children:[
        ['mutabenchadmetcls','分类','Classification'],
        ['mutabenchadmetreg','回归','Regression'],
      ]},
      {id:'interactions', label:['分子相互作用','Molecular interactions'], children:[
        ['mutabenchppi','蛋白质–蛋白质','Protein–protein'],
        ['mutabenchprna','蛋白质–RNA','Protein–RNA'],
        ['mutabenchpdna','蛋白质–DNA','Protein–DNA'],
        ['mutabenchplig','蛋白质–配体','Protein–ligand'],
      ]},
    ],
  },
  {
    id:'autoresearcharena', name:'AutoResearch Arena',
    subtitle:['计算研究 · 按协议独立排名','Computational research · protocol-specific ranks'],
    groups:[
      {id:'computation', label:['计算建模','Computational modeling'], children:[
        ['arena-arc','ARC-WBE-2026','ARC-WBE-2026'],
        ['arena-mountaincar','连续控制','MountainCar-Continuous'],
      ]},
      {id:'applied', label:['应用机器学习','Applied machine learning'], children:[
        ['arena-psy','PsyDefDetect','PsyDefDetect'],
        ['arena-admet','TDC-ADMET-Tox','TDC-ADMET-Tox'],
      ]},
    ],
  },
  {
    id:'cryoanalysisbench', name:'CryoAnalysisBench',
    subtitle:['冷冻电镜智能体 · Ligo 公开榜（27 个任务，非论文 100 任务）','Cryo-EM agents · Ligo public board (27 tasks, not the paper’s 100)'],
    groups:[
      {id:'map', label:['密度图重构（12 个任务）','Map reconstruction (12 tasks)'], children:[
        ['cryoanalysisbenchspa','平均 reward','Mean reward'],
      ]},
      {id:'model', label:['原子模型构建（15 个任务）','Atomic model building (15 tasks)'], children:[
        ['cryoanalysisbenchmodel','平均 reward','Mean reward'],
      ]},
    ],
  },
  {
    id:'hybiobench', name:'HyBioBench',
    subtitle:['生命科学科研智能体','Life-science research agents'],
    groups:[
      {id:'e2e', label:['端到端科研（13 个任务）','End-to-end research (13 tasks)'], children:[
        ['hybiobenche2e','单次运行通过率','Single-run pass rate'],
      ]},
      {id:'specialized', label:['专项任务（6 个任务）','Specialized tasks (6 tasks)'], children:[
        ['hybiobenchspecialized','各任务连续指标','Per-task continuous metrics'],
      ]},
    ],
  },
  {"id":"autocvbench","name":"AutoCV-Bench","subtitle":["应用视觉工程 · 两套协议","Applied computer vision · two protocols"],"groups":[{"id":"protocol","label":["评测协议","Evaluation protocol"],"children":[["autocvindependent","独立开发","Independent Agent"],["autocvexpert","专家指导","CV Expert"]]}]},
  {"id":"chemverse","name":"ChemVerse","subtitle":["模拟化学世界中的科学发现","Scientific discovery in simulated chemistry worlds"],"groups":[{"id":"difficulty","label":["难度","Difficulty"],"children":[["chemverseasy","Easy","Easy"],["chemversemedium","Medium","Medium"],["chemversehard","Hard · 按 Pass@3","Hard · ranked by Pass@3"]]}]},
  {"id":"matscout","name":"MatScout","subtitle":["材料属性与证据检索","Materials properties and retrieval"],"groups":[{"id":"tracks","label":["子榜","Tracks"],"children":[["matscoutextraction","属性抽取","Property extraction"],["matscoutretrieval","文献检索","Evidence retrieval"]]}]},
  {"id":"kcp","name":"KCP","subtitle":["化学本体问答","Chemical ontology QA"],"groups":[{"id":"tracks","label":["子榜","Tracks"],"children":[["kcpacid","酸碱","Acid–base"],["kcp1hop","一跳","1 hop"],["kcp2hop","二跳","2 hops"],["kcp3hop","三跳","3 hops"]]}]},
  {"id":"stormdesk","name":"StormDesk","subtitle":["热带气旋预报","Tropical-cyclone forecasting"],"groups":[{"id":"tracks","label":["子榜","Tracks"],"children":[["stormdesktrack","路径误差","Track error"],["stormdeskintensity","强度误差","Intensity MAE"]]}]},
  {"id":"sciprogrambench","name":"SciProgramBench","subtitle":["科研软件重建 · 两套协议","Scientific software reconstruction · two protocols"],"groups":[{"id":"protocol","label":["评测协议","Evaluation protocol"],"children":[["sciprogramwith","可运行原软件","Original executable available"],["sciprogramwithout","仅文档","Documentation only"]]}]},
  {"id":"matmicrobench","name":"MatMicroBench","subtitle":["材料显微图像分析","Materials microscopy"],"groups":[{"id":"protocol","label":["评测协议","Evaluation protocol"],"children":[["matmicrofixed","固定框架","Terminus-2"],["matmicroharness","框架比较","Harness comparison"]]}]},
];
const SUITE_MEMBERS = new Map(BENCH_SUITES.flatMap(suite=>suite.groups.flatMap(group=>
  group.children.map(([id,zh,en])=>[id,{suite,group,label:[zh,en]}])
)));
const suiteMember = id => SUITE_MEMBERS.get(id);
const suiteCardId = id => suiteMember(id)?.suite.id || id;
const suiteChildIds = suite => suite.groups.flatMap(group=>group.children.map(([id])=>id));
if(typeof module!=='undefined') module.exports={BENCH_SUITES,suiteMember,suiteCardId,suiteChildIds};
