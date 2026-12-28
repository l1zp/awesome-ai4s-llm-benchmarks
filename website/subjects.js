'use strict';

// Tags describe the actual scored tasks, not the model provider or scoring style.
// General includes cross-disciplinary evaluations and broad research workflows.
// A board may have multiple tags; no score is copied or modified.
const SUBJECTS = {
  general:['通用 / 跨学科','General / cross-disciplinary'],
  biology:['生物与生命科学','Biology & life sciences'],
  chemistry:['化学','Chemistry'],
  physics:['物理与天文','Physics & astronomy'],
  math:['数学','Mathematics'],
  materials:['材料科学','Materials science'],
  earth:['地球与气候','Earth & climate'],
  computing:['计算机与 AI','Computing & AI'],
  health:['医学与健康','Medicine & health'],
  engineering:['工程与仪器','Engineering & instruments'],
  safety:['安全与风险评估','Safety & risk evaluation'],
};
const SUBJECT_TAGS = {
"catbench":"chemistry materials",
"alienlab":"general physics chemistry biology earth",
"labatlas":"general engineering",
"leanntbench":"math computing",
"beyonddrc":"engineering computing",
"digitaltycho":"physics",
"airneutral":"general",
"airaccept":"general",
"statvalidsim":"general math computing",
"statvalidpublic":"general math computing",
"statvalidpaired":"general math computing",
"deltav11":"general",
"deltat1":"materials",
"openphysicsfull":"physics",
"openphysicslite":"physics",
"slepublic":"general",
"frontierphysicsaudit":"physics",

  sciprogramwith:"general computing",
  sciprogramwithout:"general computing",
  matmicrofixed:"materials",
  matmicroharness:"materials",
  photomechbench:"chemistry",
  halbench:"general",

  eartharena:"earth",
  earthdatabench:"earth",
  autocvindependent:"general computing",
  autocvexpert:"general computing",
  structreveal:"general computing",
  plbench:"computing math",
  robotphysics:"physics engineering",
  dogmabench:"biology",
  pfe:"physics",
  matquant:"materials",
  chemverseasy:"chemistry",
  chemversemedium:"chemistry",
  chemversehard:"chemistry",
  opticslab:"physics engineering",
  matscoutextraction:"materials",
  matscoutretrieval:"materials",
  kcpacid:"chemistry",
  kcp1hop:"chemistry",
  kcp2hop:"chemistry",
  kcp3hop:"chemistry",
  stormdesktrack:"earth",
  stormdeskintensity:"earth",
  tbscience:'general biology physics earth math engineering', critpt:'physics',
  cryoanalysisbenchspa:'biology', cryoanalysisbenchmodel:'biology',
  autoscientistbench:'general computing biology math physics chemistry health earth', seechem:'chemistry',
  'arena-arc':'computing', 'arena-mountaincar':'computing', 'arena-psy':'computing health', 'arena-admet':'computing chemistry health', herbench:'computing',
  ai4scibench:'general biology chemistry materials physics math computing health',
  fantastic:'general computing', delta:'general',
  sciexam:'general',
  philivebench:'earth',
  stem:'general biology chemistry physics earth engineering', rxn:'chemistry',
  frontier:'general biology chemistry physics', paperbench:'computing', scicode:'general biology chemistry physics math materials computing',
  see:'general biology chemistry materials', physclosure:'physics', rcbench:'general biology chemistry physics math materials earth computing engineering',
  sgi:'general biology chemistry physics materials computing engineering',
  anew:'biology chemistry health', curie:'general biology physics materials earth',
  airs:'general computing biology chemistry math', mlgym:'computing', asta:'general computing',
  discoveryworld:'general biology chemistry physics earth', sciarena:'general health engineering',
  sciwork:'general biology chemistry materials physics', gpqa:'general biology chemistry physics',
  labbench:'biology', scienceagent:'general biology chemistry computing health',
  chembench:'chemistry', scibench:'general chemistry math physics', olympiad:'math physics',
  corebench:'general computing health', agentidea:'general biology chemistry physics materials earth',
  babe:'biology', osworldsci:'general biology chemistry physics earth computing engineering',
  cmphys:'physics materials', crucible:'chemistry', chemdeduce:'chemistry',
  labos:'engineering materials', proteinlm:'biology', rbenchv:'general math physics',
  physics2:'physics', physics1:'physics', mascqa:'materials',
  sciassess:'general biology chemistry materials health', scholarqa:'general computing physics biology health',
  sciagentgym:'general biology chemistry physics materials computing',
  projection:'materials', scieval:'general biology chemistry physics',
  scienceboard:'general biology chemistry physics earth engineering', mmesci:'general biology chemistry physics math',
  sde:'general biology chemistry materials physics math', mmscibench:'math physics',
  astrovis:'physics computing', bioprobench:'biology', researchbench:'general',
  sfe:'general biology chemistry physics materials earth', msearth:'earth',
  wmdp:'safety', climaqa:'earth', earthse:'earth',
  phyx:'physics', rxnopt:'chemistry', matscibench:'materials',
  sciknoweval:'general biology chemistry physics materials', sciriff:'general',
  spiqa:'computing', super:'computing', scienceqa:'general',
  biomystery:'biology computing', bixbench:'biology computing',
  discoverybench:'general biology chemistry physics earth',
  hlediamond:'general biology chemistry physics math',
  hipho:'physics',
  mlebench:'computing',
  ugphysics:'physics',
  olympicarena:'general math physics chemistry biology earth computing',
  phybench:'physics',
  llmsrbench:'physics chemistry biology materials',
  newtonbench:'physics',
  charxiv:'general computing',
  emma:'general math physics chemistry computing',
  seephys:'physics',
  biobasicsbench:'biology',
  frontierexperiment:'general chemistry biology materials physics',
  chempaperbench:'chemistry',
  tpbench:'physics',
  abenchphysics:'physics',
  microvqa:'biology',
  physelite:'physics',
  frontierphysics:'physics',
  prlbench:'physics',
  scicueval:'general chemistry biology materials physics',
  atmoscibench:'earth physics',
  matvqa:'materials',
  scida:'general physics chemistry biology math',
  physgym:'physics',
  gravitybench:'physics',
  chemeval:'chemistry',
  fgbench:'chemistry',
  molerr2fix:'chemistry',
  physreason:'physics',
  physunibench:'physics',
  qftbench:'physics',
  tomgbench:'chemistry',
  astrommbench:'physics',
  ainsteinbench:'computing physics chemistry',
  moleculeqa:'chemistry',
  earthverse:'earth',
  scivideobench:'biology chemistry physics health',
  atlas:'general physics chemistry biology',
  multiphysics:'physics',
  rxnbench:'chemistry',
  matcha:'materials',
  sciver:'general computing',
  mac:'general biology',
  matqna:'materials',
  omniearthbench:'earth',
  superchem:'chemistry',
  hydrosebench:'earth engineering',
  feynmanbench:'physics',
  toxreason:'chemistry safety',
  reactbench:'chemistry',
  crystalxrdbench:'materials',
  omnimatbench:'materials',
  nuclearqav2:'physics engineering',
  physfieldbench:'physics',
  chemexplain:'chemistry',
  scivqr:'general math physics chemistry biology earth',
  physicsarena:'physics',
  prismphysics:'physics',
  insitubench:'general chemistry materials',
  liveproteinbench:'biology',
  discoverphysics:'physics',
  astromlab1:'physics',
  weatherqa:'earth',
  chemcost:'chemistry',
  specvqa:'chemistry materials',
  polyreal:'materials chemistry',
  cheminsight:'chemistry',
  qiskithumaneval:'computing physics',
  qiskitquantumkatas:'computing physics',
  cllmate:'earth',
  terrabench:'earth',
  wximpactbench:'earth',
  arcticqa:'earth',
  molquest:'chemistry',
  scihorizongene:'biology',
  macromicro:'chemistry biology',
  climateviz:'earth',
  csmbench:'general',
  scipredict:'chemistry biology physics',
  spur:'general',
  fembench:'engineering physics',
  simulcost:'physics engineering',
  biophysbridge:'biology physics',
  qcbench:'chemistry',
  qcaleval:'physics computing',
  frontiermat:'materials',
  biovqa:'biology',
  omniphys:'physics',
  genomeqa:'biology',
  phagebench:'biology',
  sympybench:'physics',
  phreeqcmcq:'earth chemistry',
  macbench:'chemistry materials',
  labopbench:'chemistry materials',
  chemargus:'chemistry',
  mattools:'materials computing',
  weatherarchive:'earth',
  agmmu:'biology',
  agrobench:'biology',
  seedbench:'biology',
  mirage:'biology',
  agromind:'biology earth',
  agrieval:'biology',
  agrocot:'biology',
  agrotools:'biology',
  agrigym:'biology',
  qcstark:'physics computing',
  scipsqa:'general',
  smddbench:'chemistry',
  scilaws:'general',
  mattermech:'materials chemistry',
  rws:'physics',
  vials:'biology',
  physalign:'physics',
  mollangbench:'chemistry',
  dreamfolding:'biology',
  physdesign:'physics engineering',
  feabench:'physics engineering',
  scihorizon:'general',
  genomebench:'biology',
  genotex:'biology',
  biocoder:'biology computing',
  mutabenchprotein:'biology',
  mutabenchrna:'biology',
  mutabenchadmetcls:'biology',
  mutabenchadmetreg:'biology',
  mutabenchppi:'biology',
  mutabenchprna:'biology',
  mutabenchpdna:'biology',
  mutabenchplig:'biology',
  rsi4sbench:'biology chemistry materials earth health',
  science60:'general physics chemistry materials biology math engineering',
  hybiobenche2e:'biology health',
  hybiobenchspecialized:'biology health',
};
const UNCLASSIFIED = ['待分类','Unclassified'];
function tagsFor(board) { return SUBJECT_TAGS[board.id]?.split(' ') || ['unclassified']; }
function inSubject(board, key) { return key==='all' || tagsFor(board).includes(key); }
// Coverage tags are for discovery. Only the pooled HLE-Diamond scores are
// reported here, so do not present them as discipline-specific matrix results.
const SCORE_SUBJECT_TAGS = {hlediamond:['general']};
function inScoreSubject(board, key) {
  return key==='all' || (SCORE_SUBJECT_TAGS[board.id] || tagsFor(board)).includes(key);
}
function subjectLabel(key) {
  const pair = key==='all' ? ['全部学科','All subjects'] : SUBJECTS[key]||UNCLASSIFIED;
  return T(...pair);
}
let activeSubject='all';
function selectSubject(key) {
  if (key===activeSubject || !(key==='all'||key==='unclassified'||Object.hasOwn(SUBJECTS,key))) return;
  activeSubject=key;
  document.dispatchEvent(new Event('ai4s-subject'));
}
function mountSubjects(boards) {
  const chips=document.getElementById('subject-chips');
  const select=document.getElementById('ov-subject');
  if(!chips||!select) return;
  const keys=['all',...Object.keys(SUBJECTS),'unclassified'].filter(k=>boards.some(b=>inSubject(b,k)));
  const counts=new Map(keys.map(k=>[k,new Set(boards.filter(b=>inSubject(b,k)).map(b=>suiteCardId(b.id))).size]));
  const nodes=new Map(),options=new Map();
  for(const key of keys){
    const btn=document.createElement('button'), opt=document.createElement('option');
    btn.type='button';btn.className='subject-chip';btn.dataset.subject=key;
    btn.addEventListener('click',()=>selectSubject(key));
    opt.value=key;chips.append(btn);select.append(opt);nodes.set(key,btn);options.set(key,opt);
  }
  function refresh(){
    for(const key of keys){
      const label=subjectLabel(key)+' ('+counts.get(key)+')';
      nodes.get(key).textContent=label; options.get(key).textContent=label;
      nodes.get(key).setAttribute('aria-pressed',String(key===activeSubject));
    }
    select.value=activeSubject;
  }
  select.addEventListener('change',()=>selectSubject(select.value));
  document.addEventListener('ai4s-subject',refresh);
  document.addEventListener('ai4s-language',refresh);
  refresh();
}
if(typeof module!=='undefined') module.exports={SUBJECT_TAGS,SUBJECTS,tagsFor,inSubject};
if(typeof document!=='undefined'&&typeof SCORES!=='undefined') mountSubjects(SCORES);
