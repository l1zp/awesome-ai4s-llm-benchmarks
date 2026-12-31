'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {buildOverview, modelProvider, releaseOrder, releaseFilter, compactMatrix} = require('../website/overview.js');
const {BENCH_SUITES,suiteMember,suiteCardId}=require('../website/suites.js');
const {MODEL_RELEASES, findModelRelease, sixMonthsBefore} = require('../website/releases.js');
const src = f => fs.readFileSync(path.join(__dirname,'../website',f),'utf8');
const scores = vm.runInNewContext(src('data.js')+'\nSCORES');

test('provider aliases are conservative; developer is not inferred from harness alone', () => {
  for (const [name,p] of [
    ['OpenAI o3-mini','OpenAI'],['GPT-4o','OpenAI'],['Claude3.5-Sonnet','Anthropic'],['Gemini 3.1 Pro','Google'],
    ['Llama3-8B','Meta'],['Grok-4.6','xAI'],['Qwen3.8-Max','Alibaba'],['DeepSeek-V4-Pro','DeepSeek'],
    ['Seed2.1 Pro','ByteDance'],['Kimi K3.1 Pro','Moonshot'],['GLM-5.3','Zhipu'],
    ['MiniMax-M3','MiniMax'],['Phi-4','Microsoft'],['Nemotron-3.5','NVIDIA'],
    ['Claude Code / Kimi K3','Moonshot'],['ResearchHarness',null],['Codex CLI',null],['GPT-5 + Claude Code','OpenAI'],['GPT-5 + Claude Opus 5',null],
  ]) assert.equal(modelProvider(name),p,name);
});
test('all board columns survive; keep zero, settings, duplicate evidence and blanks distinct', () => {
  const result=buildOverview([
    {id:'a',metric:0,rows:[
      ['GPT-5 xhigh',[0]],['GPT-5 xhigh',[1]],['GPT-5 medium',[2]],['GPT-5',[null]],
      ['GPT-4o (Oracle)',[10]],['Gemini 3.1 Pro',[10],[],null,'oracle'],
    ],groups:[{key:'oracle',ranked:false}]},
    {id:'b',metric:0,rows:[['gpt-5 xhigh',[3]],['Claude Sonnet 4.6',[4]]]},
    {id:'stem',metric:0,rows:[['GPT-5',[10]]]},
  ]);
  assert.equal(result.columns.length,3);
  assert.equal(result.columns[2].board.id,'stem');
  assert.equal(result.models.length,4);
  const g=result.models.find(x=>x.name==='GPT-5 xhigh'), c=result.models.find(x=>x.provider==='Anthropic');
  assert.equal(g.cells.get('a').length,2);
  assert.equal(g.cells.get('a')[0].row[1][0],0);
  assert.equal(g.cells.get('b')[0].row[1][0],3);
  assert.equal(c.cells.has('a'),false);
  assert.equal(result.models.find(x=>x.name==='GPT-5').cells.get('stem')[0].row[1][0],10);
});
class E {
  constructor(){this.children=[];this.dataset={};this.style={};this.attrs={};this.textContent='';this.value='';this.checked=false;this.on={};}
  append(...xs){this.children.push(...xs.flatMap(x=>x.fragment?x.children:[x]));}
  replaceChildren(...xs){this.children=[];this.append(...xs);}
  setAttribute(k,v){this.attrs[k]=v;}
  getAttribute(k){return this.attrs[k];}
  addEventListener(k,f){this.on[k]=f;}
  querySelectorAll(){return this.children[0].children.flatMap(x=>x.children).filter(x=>x.onClick || x.onclick);}
  focus(){} scrollIntoView(){}
}
const flat=e=>String(e.textContent)+e.children.map(flat).join(' ');
function page(hash,search='',storage=new Map()) {
  const elements={};const el=k=>elements[k]??=new E;
  const handlers={};
  const label=el('ov-title');label.textContent='大厂模型总览';label.dataset.en='Major model providers';
  const ctx={document:{getElementById:el,documentElement:el('root'),querySelectorAll:()=>[label],
    addEventListener:(name,cb)=>(handlers[name]??=[]).push(cb),dispatchEvent:event=>(handlers[event.type]||[]).forEach(cb=>cb()),
    createElement:()=>new E,createDocumentFragment:()=>Object.assign(new E,{fragment:true})},
    URLSearchParams,URL,Event:class {constructor(type){this.type=type}},
    localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},
    Option:class extends E {constructor(t,v){super();this.textContent=t;this.value=v;}},
    Date:class extends Date {constructor(...a){super(...(a.length?a:['2026-12-08T12:00:00Z']));}},
    location:{hash,search,href:'https://example.test/'+search+hash},history:{replaceState(_state,_title,next){ctx.location.hash=next;}},addEventListener(){}};
  vm.runInNewContext(['data.js','bench-details.js','bench-locales.js','i18n.js','suites.js','subjects.js','app.js','releases.js','overview.js'].map(src).join('\n'),ctx);
  const clickCatalogue=key=>el('tabs').children.find(e=>e.dataset.id===key).onclick();
  const clickGroup=key=>el('suite-nav').children[1].children.find(e=>e.dataset.id===key).on.click();
  const clickChild=key=>el('suite-nav').children[2].children.find(e=>e.dataset.id===key).on.click();
  const tab=key=>{
    const member=suiteMember(key);
    clickCatalogue(suiteCardId(key));
    if(member){clickGroup(member.group.id);clickChild(key);}
  };
  return {el,tab,clickCatalogue,clickGroup,clickChild,hash:()=>ctx.location.hash};
}
test('live data matrix renders all columns and filters model, benchmark and provider', () => {
  const {el}=page('#rxn');
  const expected = buildOverview(scores).models.filter(m=>releaseFilter(m,'recent','2026-06-08','2026-12-08'));
  assert.equal(el('ov-body').children.length,expected.length);
  const expectedColumns=new Set(expected.flatMap(m=>[...m.cells.keys()].map(suiteCardId)));
  assert.equal(el('ov-head').children[0].children.length,expectedColumns.size+1);
  assert.equal(el('ov-body').children[0].children[0].textContent,expected[0].name);
  assert.match(el('ov-period-note').textContent,/2026-06-08/);
  el('ov-period').value='all';el('ov-period').on.change();
  assert.equal(el('ov-body').children.length,buildOverview(scores).models.length);
  el('ov-model').value='GPT-4o';el('ov-model').on.input();
  el('ov-bench').value='rxnexbench';el('ov-bench').on.input();
  assert.equal(el('ov-head').children[0].children.length,2);
  assert.match(flat(el('ov-body')),/0\.00%/);
  const button=el('ov-body').children[0].children[1].children[0];
  button.on.click();assert.match(flat(el('ov-detail')),/RxnExBench.*GPT-4o/);
  el('ov-provider').value='Anthropic';el('ov-provider').on.change();
  assert.equal(el('ov-window').hidden,true);
});
test('direction and ARIA agree for crash rates; chart falls back to a ranked group only', () => {
  const {el,tab}=page('#astrovis');
  el('metric').on.change({currentTarget:{value:1}});
  const active=()=>el('head').children[0].children.find(e=>e.attrs['aria-sort']);
  assert.equal(active().attrs['aria-sort'],'ascending');
  assert.match(flat(active()),/↑/);
  el('direction').onclick();assert.equal(active().attrs['aria-sort'],'descending');
  tab('rcbench');el('query').value='ResearchHarness';el('query').on.input();
  assert.match(flat(el('chart')),/Claude-Opus-4\.7/);
  tab('discoverybench');el('query').value='Reflexion';el('query').on.input();
  assert.match(flat(el('chart')),/不参与排名/);
});


test('release registry resolves named models, not later snapshots or configuration dates',()=> {
  assert.equal(findModelRelease('GPT-6.2 Astra + Codex')?.date,'2026-11-17');
  assert.equal(findModelRelease('GPT-6 Astra (Max)')?.date,'2026-09-03');
  assert.equal(findModelRelease('Kimi-K3.1 Pro')?.date,'2026-10-23');
  assert.equal(findModelRelease('Claude Opus 5.5 (Max)*')?.date,'2026-09-22');
  assert.equal(findModelRelease('GLM-5.3-Flash')?.date,'2026-08-26');
  assert.equal(findModelRelease('GPT-5.5 Pro')?.date,'2026-04-23');
  assert.equal(findModelRelease('Gemini 4 Neon 20261201'),null);
  for(const [date,url] of MODEL_RELEASES){
    assert.equal(new Date(date+'T00:00:00Z').toISOString().slice(0,10),date);
    assert.equal(new URL(url).protocol,'https:');
  }
});
test('six calendar months clamp month-end, include boundaries, and put unknown last',()=> {
  assert.equal(sixMonthsBefore(new Date('2026-08-31T12:00:00Z')),'2026-02-28');
  assert.equal(sixMonthsBefore(new Date('2024-08-31T12:00:00Z')),'2024-02-29');
  assert.equal(sixMonthsBefore(new Date('2026-01-10T12:00:00Z')),'2025-07-10');
  const records=[{name:'Unknown',release:null},{name:'Old',release:{date:'2026-06-07'}},{name:'Boundary',release:{date:'2026-06-08'}},{name:'Today',release:{date:'2026-12-08'}},{name:'Future',release:{date:'2026-12-09'}}];
  const select=mode=>records.filter(x=>releaseFilter(x,mode,'2026-06-08','2026-12-08')).sort(releaseOrder).map(x=>x.name);
  assert.deepEqual(select('recent'),['Today','Boundary']);
  assert.deepEqual(select('unknown'),['Unknown']);
  assert.deepEqual(select('all'),['Future','Today','Boundary','Old','Unknown']);
});


test('every board has a profile and selecting tabs updates scope, access and metric', () => {
  const metadata=vm.runInNewContext(src('bench-details.js')+'\nBENCH_DETAILS');
  assert.equal(Object.keys(metadata).length,scores.length);
  const {el,tab}=page('#anew');
  assert.match(el('bench-data').textContent,/50 个私有任务.*10 道/);
  assert.match(el('bench-access').textContent,/不是 10 题示例/);
  tab('rxn');
  assert.match(el('bench-focus').textContent,/提取/);
  assert.match(el('bench-data').textContent,/266 张图/);
  assert.match(el('bench-metric').textContent,/C3/);
  el('metric').on.change({currentTarget:{value:0}});
  assert.match(el('bench-metric').textContent,/C1/);
  tab('curie');
  assert.match(el('bench-access').textContent,/未单独核实/);
  assert.ok(el('bench-focus').textContent.length>10);
});


test('language toggle localizes content without resetting metric, search, date or benchmark',()=>{
  const storage=new Map(), {el,tab}=page('#rxn','',storage);
  assert.equal(el('root').attrs.lang,'zh-CN');
  assert.equal(el('ov-title').textContent,'大厂模型总览');
  el('query').value='doubao';el('query').on.input();
  el('metric').on.change({currentTarget:{value:0}});
  el('ov-period').value='all';el('ov-period').on.change();
  el('lang-en').on.click();
  assert.equal(el('root').attrs.lang,'en');
  assert.equal(el('ov-title').textContent,'Major model providers');
  assert.equal(el('track-title').textContent,'RxnExBench');
  assert.match(el('bench-metric').textContent,/Selected metric: C1 F1/);
  assert.match(el('count').textContent,/Showing 1 \/ 9 entries/);
  assert.equal(el('query').value,'doubao');
  assert.equal(el('ov-period').value,'all');
  assert.match(el('ov-period-note').textContent,/unverified release dates appear last/);
  for(const id of ['ov-head','ov-body','ov-count']) assert.doesNotMatch(flat(el(id)),/\p{Script=Han}/u,id);
  tab('anew');
  assert.match(el('bench-access').textContent,/private 50-task study/);
  assert.match(el('note').textContent,/Seven terminal refusals/);
  assert.equal(page('#stem','',storage).el('root').attrs.lang,'en');
  assert.equal(page('#stem','?lang=zh',storage).el('root').attrs.lang,'zh-CN');
  el('lang-zh').on.click();
  assert.equal(el('ov-title').textContent,'大厂模型总览');
  assert.match(el('bench-data').textContent,/50 个私有任务/);
});

test('all scored benchmarks have complete bilingual labels and English views contain no Chinese prose',()=>{
  const en=vm.runInNewContext(src('bench-locales.js')+'\nBENCH_EN');
  assert.equal(Object.keys(en).length,scores.length);
  const {el,tab}=page('#rxn','?lang=en');
  for(const d of scores){
    assert.equal(en[d.id]?.[2].split('|').length,d.metrics.length,d.id);
    tab(d.id);
    for(const k of ['track-scope','bench-focus','bench-data','bench-access','note','bench-metric','direction','head','rows','chart'])
      assert.doesNotMatch(flat(el(k)),/\p{Script=Han}/u,d.id+' '+k+' '+flat(el(k)).slice(0,100));
  }
});


test('subject mapping covers each scored benchmark without treating General as All',()=>{
  const {tagsFor,inSubject,SUBJECTS}=require('../website/subjects.js');
  for(const d of scores) {
    assert.ok(tagsFor(d).length,d.id);
    assert.ok(tagsFor(d).every(tag=>Object.hasOwn(SUBJECTS,tag)),d.id);
  }
  const lookup=id=>scores.find(d=>d.id===id);
  assert.equal(inSubject(lookup('rxn'),'chemistry'),true);
  assert.equal(inSubject(lookup('rxn'),'general'),false);
  assert.equal(inSubject(lookup('frontier'),'biology'),true);
  assert.equal(inSubject(lookup('frontier'),'chemistry'),true);
  assert.equal(inSubject(lookup('wmdp'),'safety'),true);
  assert.equal(inSubject(lookup('wmdp'),'biology'),false);
  assert.equal(inSubject(lookup('rxn'),'all'),true);
});
test('subject chips and matrix dropdown stay in sync, including after changing language',()=>{
  const {el}=page('#rxn');
  const chip=k=>el('subject-chips').children.find(e=>e.dataset.subject===k);
  chip('biology').on.click();
  assert.equal(el('ov-subject').value,'biology');
  assert.equal(chip('biology').attrs['aria-pressed'],'true');
  assert.equal(el('tabs').children.find(x=>x.dataset.id==='rxn').hidden,true);
  assert.notEqual(el('track-title').textContent,'RxnExBench');
  el('lang-en').on.click();
  assert.match(chip('biology').textContent,/Biology/);
  assert.equal(el('ov-subject').value,'biology');
  assert.match(el('ov-count').textContent,/score views with reported scores/);
  el('ov-subject').value='chemistry';el('ov-subject').on.change();
  assert.equal(chip('chemistry').attrs['aria-pressed'],'true');
  assert.equal(el('tabs').children.find(x=>x.dataset.id==='rxn').hidden,false);
  assert.ok(el('ov-head').children[0].children.length<scores.length+1);
});
test('Meta Muse Wonder Full is a dated configuration with its original FantasticML score',()=>{
  const model=buildOverview(scores).models.find(x=>x.name==='Muse Wonder Full');
  assert.equal(model.provider,'Meta');
  assert.equal(model.release.date,'2026-10-12');
  assert.equal(model.cells.get('fantastic')[0].row[1][0],14.2);
  assert.equal(findModelRelease('Muse Wonder')?.date,'2026-10-12');
  assert.equal(findModelRelease('Muse Wonder Full')?.date,'2026-10-12');
});


test('matrix removes empty rows and columns after combined filters but keeps real zero scores',()=>{
  const {el}=page('#rxn');
  const select=(id,value)=>{el(id).value=value;el(id).on.change();};
  select('ov-provider','Anthropic');
  select('ov-subject','biology');
  const header=el('ov-head').children[0].children.slice(1).map(th=>th.dataset.board);
  // HLE-Diamond remains discoverable under biology, but its full-set score is not a biology score.
  // Batch mutabench adds eight MutaBench zero-shot boards (biology-tagged; no Anthropic rows inside the recent window), so 65 boards are hidden (57 + 8). Issues #7–#9 add four boards (RSI4S-Bench, Science60, HyBioBench ×2; none has Anthropic rows in this view), so 69 were hidden; STEMBench120 is now populated, leaving 68 hidden before AutoScientistBench and CryoAnalysisBench.
  assert.ok(header.length>=13);
  assert.ok(header.includes('cryoanalysisbench'));
  assert.ok(header.includes('ai4scibench'));
  assert.ok(header.includes('vials-suite')&&header.includes('dreamfolding'));
  assert.ok(header.includes('tbscience')&&header.includes('biophysbridge'));
  assert.ok(header.includes('see')&&!header.includes('hlediamond')&&header.includes('frontierexperiment'));
  assert.ok(header.includes('stem')&&!header.includes('frontier'));
  assert.ok(el('ov-body').children.length>=24);
  assert.match(el('ov-count').textContent,/已隐藏 \d+ 套无成绩基准/);
  assert.ok(el('ov-body').children.every(tr=>tr.children.length===header.length+1));
  assert.ok(el('tabs').children.some(e=>e.dataset.id==='frontier'&&!e.hidden));

  select('ov-subject','all');
  select('ov-period','all');
  select('ov-provider','OpenAI');
  el('ov-model').value='GPT-4o';el('ov-model').on.input();
  el('ov-bench').value='rxnexbench';el('ov-bench').on.input();
  assert.deepEqual(el('ov-head').children[0].children.slice(1).map(th=>th.dataset.board),['rxn']);
  assert.match(flat(el('ov-body')),/0\.00%/);
  select('ov-provider','Anthropic');
  assert.equal(el('ov-window').hidden,true);
  assert.equal(el('ov-head').children[0].children.length,1);
  assert.match(el('ov-count').textContent,/没有可显示的成绩/);
});
test('HLE-Diamond pooled results stay in General and All, with discovery tags unchanged',()=>{
  for (const lang of ['zh','en']) {
    const {el}=page('#hlediamond','?lang='+lang);
    const select=(id,value)=>{el(id).value=value;el(id).on.change();};
    const ids=()=>el('ov-head').children[0].children.slice(1).map(th=>th.dataset.board);
    select('ov-provider','Anthropic');
    el('ov-bench').value='HLE-Diamond';el('ov-bench').on.input();
    for (const subject of ['all','general','biology','chemistry','physics','math']) {
      select('ov-subject',subject);
      assert.deepEqual(ids(),['all','general'].includes(subject)?['hlediamond']:[]);
      assert.ok(el('tabs').children.some(e=>e.dataset.id==='hlediamond'&&!e.hidden),subject);
    }
  }
});

test('source-specific model shorthand restores scores without rewriting labels or matching harnesses',()=>{
  const {models}=buildOverview(scores);
  for (const [id,names] of Object.entries({
    qftbench:['Opus-5.5','Sonnet-5.5','Opus-5','Sonnet-5','Opus-4.6','Haiku-4.5'],
    physdesign:['Opus 5.5 (Claude Code)','Fable 5.1 (Claude Code)','Sonnet 5.5 (high) (Claude Code)'],
    sympybench:['Anthropic Sonnet-3.7'],
    qcstark:['Sonnet 5','Opus 4.1'],
  })) for (const name of names) {
    const model=models.find(m=>m.name===name&&m.cells.has(id));
    assert.equal(model?.provider,'Anthropic',name);
    assert.ok(model.release?.date,name);
    assert.equal(model.cells.get(id)[0].row[0],name);
  }
  assert.equal(modelProvider('Opus-5.5'),null);
  assert.equal(modelProvider('Custom model (Claude Code)'),null);
  assert.equal(findModelRelease('Claude Sonnet 5 5')?.date,'2026-09-28');
  assert.equal(findModelRelease('Claude Sonnet 5 6'),null);

  const {el}=page('#qftbench');
  const select=(id,value)=>{el(id).value=value;el(id).on.change();};
  select('ov-provider','Anthropic');
  el('ov-bench').value='qft-bench';el('ov-bench').on.input();
  assert.match(flat(el('ov-body')),/Opus-5\.5.*98\.7%/);
  assert.doesNotMatch(flat(el('ov-body')),/Haiku-4\.5/);
  select('ov-period','all');
  assert.match(flat(el('ov-body')),/Haiku-4\.5.*50\.7%/);
  el('ov-bench').value='physdesignbench';el('ov-bench').on.input();
  assert.match(flat(el('ov-body')),/Opus 5\.5 \(Claude Code\).*39\.72/);
});

test('matching columns respect both candidate order and the retained rows',()=>{
  const columns=['b','a','c'].map(id=>({board:{id}}));
  const a={cells:new Map([['a',[{row:['model',[0]]}]],['nomatch',[{}]]])};
  const b={cells:new Map([['b',[]],['nomatch',[{}]]])};
  const result=compactMatrix(columns,[a,b]);
  assert.deepEqual(result.columns.map(x=>x.board.id),['a']);
  assert.deepEqual(result.models,[a]);
});


test('TB-Science and CritPt preserve published score snapshots and render bilingual profiles',()=>{
  const {el,tab}=page('#tbscience');
  const tb=scores.find(x=>x.id==='tbscience'), cp=scores.find(x=>x.id==='critpt');
  assert.equal(tb.rows.length,18); assert.equal(cp.rows.length,11);
  assert.match(el('bench-data').textContent,/70 项任务/);
  assert.match(flat(el('rows')),/78\.1%/);
  el('lang-en').on.click();
  assert.match(el('bench-metric').textContent,/Resolution rate/);
  assert.match(el('note').textContent,/three independent trials/i);
  tab('critpt');
  assert.match(el('bench-metric').textContent,/Challenge accuracy/);
  assert.match(flat(el('rows')),/83\.1%/);
  assert.match(el('note').textContent,/five runs on each of 70/);
  assert.match(flat(el('bench-subjects')),/Physics/);
  assert.equal(findModelRelease('gpt-6-1-sol')?.date,findModelRelease('GPT-6.1 Sol')?.date);
});

test('MutaBench retains per-row inputs and distinguishes public scores from gated data',()=>{
  const boards=scores.filter(b=>b.id.startsWith('mutabench'));
  assert.equal(boards.length,8);
  assert.equal(boards.reduce((n,b)=>n+b.rows.length,0),75);
  assert.ok(boards.every(b=>b.inputColumn&&b.rows.every(r=>r[5])));
  const {el,tab}=page('#mutabenchadmetcls','?lang=en');
  assert.match(flat(el('head')),/Input configuration/);
  assert.match(flat(el('rows').children.find(r=>flat(r).includes('Gemini 4 Argon'))),/0\.9052.*SMILES \+ 3D/);
  assert.match(el('bench-access').textContent,/scores are public.*require approved access/);
  el('ov-bench').value='mutabenchadmetcls';el('ov-bench').on.input();
  el('ov-model').value='Gemini 4 Argon';el('ov-model').on.input();
  el('ov-head').children[0].children[1].children[0].on.click();
  el('ov-body').children[0].children[1].children[0].on.click();
  assert.match(flat(el('ov-detail')),/Input configuration: SMILES \+ 3D/);
  tab('mutabenchadmetreg');
  assert.match(flat(el('rows').children.find(r=>flat(r).includes('Gemini 4 Argon'))),/0\.7435.*SMILES-derived 2D/);
  tab('fantastic');
  assert.doesNotMatch(flat(el('head')),/Input configuration/);
  const zh=page('#mutabenchprotein').el;
  assert.match(flat(zh('head')),/输入配置/);
  assert.match(flat(zh('rows')),/多序列比对/);
  assert.match(zh('bench-access').textContent,/汇总成绩.*标签须申请访问/);
});

test('suite directory groups eight MutaBench boards into one card with stable deep links',()=>{
  const suite=BENCH_SUITES.find(s=>s.id==="mutabench"), childIds=suite.groups.flatMap(g=>g.children.map(child=>child[0]));
  assert.equal(new Set(childIds).size,8);
  assert.ok(childIds.every(id=>scores.some(b=>b.id===id)));
  const {el,clickCatalogue,clickGroup,clickChild,hash}=page('#mutabenchadmetcls');
  const cards=el('tabs').children.filter(b=>b.dataset.id.startsWith('mutabench'));
  assert.deepEqual(cards.map(b=>b.dataset.id),['mutabench']);
  assert.match(flat(cards[0]),/8 个子榜/);
  assert.equal(cards[0].attrs['aria-pressed'],'true');
  assert.equal(el('track-title').textContent,'MutaBench · ADMET classification');
  assert.match(el('bench-metric').textContent,/AUROC/);
  assert.deepEqual(el('suite-nav').children[2].children.map(b=>b.dataset.id),['mutabenchadmetcls','mutabenchadmetreg']);
  clickChild('mutabenchadmetreg');
  assert.equal(hash(),'#mutabenchadmetreg');
  assert.match(el('bench-metric').textContent,/Spearman/);
  clickGroup('interactions');
  assert.equal(el('suite-nav').children[2].children.length,4);
  clickChild('mutabenchpdna');
  clickCatalogue('fantastic');
  assert.equal(el('suite-nav').hidden,true);
  clickCatalogue('mutabench');
  assert.equal(hash(),'#mutabenchpdna');
  assert.equal(el('suite-nav').hidden,false);
  el('lang-en').on.click();
  assert.match(flat(el('suite-nav')),/Molecular interactions/);
  assert.equal(hash(),'#mutabenchpdna');
  const biology=el('subject-chips').children.find(b=>b.dataset.subject==='biology');
  biology.on.click();
  assert.equal(cards[0].hidden,false);
  el('ov-subject').value='physics';el('ov-subject').on.change();
  assert.equal(cards[0].hidden,true);
  assert.equal(el('suite-nav').hidden,true);
  for(const id of childIds)
    assert.equal(page('#'+id).el('track-title').textContent,scores.find(b=>b.id===id).name);
  assert.equal(page('#mutabench').el('track-title').textContent,'MutaBench · Protein');
});

test('explorer search respects subject filters and routes a matching child through its suite',()=>{
  const {el,hash,clickCatalogue}=page('#mutabenchadmetcls');
  const search=value=>{el('catalogue-query').value=value;el('catalogue-query').on.input();};
  const visible=()=>el('tabs').children.filter(b=>!b.hidden).map(b=>b.dataset.id);
  search('Muta ADMET 回归');
  assert.deepEqual(visible(),['mutabench']);
  assert.equal(hash(),'#mutabenchadmetcls'); // Typing does not alter the current score table.
  el('lang-en').on.click();
  assert.deepEqual(visible(),['mutabench']);
  clickCatalogue('mutabench');
  assert.equal(hash(),'#mutabenchadmetreg');
  assert.match(el('bench-metric').textContent,/Spearman/);
  assert.equal(el('catalogue-results').hidden,true);
  search('muta-bench');
  el('catalogue-subject').value='chemistry';el('catalogue-subject').on.change();
  assert.equal(el('ov-subject').value,'chemistry');
  assert.deepEqual(visible(),[]);
  assert.match(el('catalogue-count').textContent,/No matches/);
  el('ov-subject').value='biology';el('ov-subject').on.change();
  assert.equal(el('catalogue-subject').value,'biology');
  assert.deepEqual(visible(),['mutabench']);
  el('catalogue-clear').on.click();
  assert.ok(visible().length>1);
});

test('search is ordered by exact names and Enter does not silently choose an ambiguous result',()=>{
  const {el,hash}=page('#mutabenchadmetreg');
  const input=el('catalogue-query');
  const key=key=>el('catalogue').on.keydown({key,target:input,preventDefault(){}});
  const results=()=>el('tabs').children.filter(button=>!button.hidden);
  input.value='chem';input.on.input();
  assert.ok(results().length>1);
  key('Enter');
  assert.equal(hash(),'#mutabenchadmetreg');
  assert.equal(el('catalogue-results').hidden,false);
  input.value='rxn';input.on.input();
  assert.ok(results().length>1);
  assert.equal(results()[0].dataset.id,'rxn');
  key('Enter');
  assert.equal(hash(),'#mutabenchadmetreg');
  input.value='ChemBench';input.on.input();
  assert.equal(results().length,1);
  key('Enter');
  assert.equal(hash(),'#chembench');
  assert.equal(el('catalogue-results').hidden,true);
});

test('jump to results keeps a shareable benchmark fragment including on default entry',()=>{
  const pane=page('#mutabenchadmetreg');
  pane.el('jump-results').on.click({preventDefault(){}});
  assert.equal(pane.hash(),'#mutabenchadmetreg');
  assert.equal(page(pane.hash()).el('track-title').textContent,'MutaBench · ADMET regression');
  pane.el('jump-overview').on.click({preventDefault(){}});
  pane.el('jump-board').on.click({preventDefault(){}});
  assert.equal(pane.hash(),'#mutabenchadmetreg');
  const home=page('');
  home.el('jump-results').on.click({preventDefault(){}});
  assert.equal(home.hash(),'#rxn');
  assert.equal(home.el('hero-catalogue-count').textContent,'244');
  assert.match(home.el('hero-score-count').textContent,/276/);
});


test('matrix suite collapses to a coverage count, then shows original child scores',()=>{
  const {el}=page('#mutabenchadmetreg','?lang=en');
  const header=()=>el('ov-head').children[0].children.slice(1);
  const ids=()=>header().map(th=>th.dataset.board);
  el('ov-bench').value='mutabench';el('ov-bench').on.input();
  el('ov-model').value='Gemini 4 Argon';el('ov-model').on.input();
  assert.deepEqual(ids(),['mutabench']);
  assert.match(flat(header()[0]),/Coverage only/);
  assert.equal(el('ov-body').children[0].children[1].textContent,'8 / 8');
  assert.equal(header()[0].children[0].attrs['aria-expanded'],'false');
  header()[0].children[0].on.click();
  assert.equal(ids().length,8);
  assert.equal(header()[0].children[0].attrs['aria-expanded'],'true');
  const cls=ids().indexOf('mutabenchadmetcls');
  const reg=ids().indexOf('mutabenchadmetreg');
  assert.match(flat(el('ov-body').children[0].children[cls+1]),/0\.9052/);
  assert.match(flat(el('ov-body').children[0].children[reg+1]),/0\.7435/);
  header()[0].children[0].on.click();
  assert.deepEqual(ids(),['mutabench']);
  el('ov-bench').value='ADMET';el('ov-bench').on.input();
  assert.equal(el('ov-body').children[0].children[1].textContent,'2 / 2');
  header()[0].children[0].on.click();
  assert.deepEqual(ids(),['mutabenchadmetcls','mutabenchadmetreg']);
  el('ov-provider').value='Anthropic';el('ov-provider').on.change();
  assert.deepEqual(ids(),[]);
});

test('issue #12: shorthand Hy/ds labels resolve per board and MiMo maps to Xiaomi',()=>{
  const {models}=buildOverview(scores);
  const expected={
    science60:{
      'hy4 (CodeBuddy) · effort: high':'Tencent',
      'hy4-flash (CodeBuddy) · effort: high':'Tencent',
      'ds-v4.1-flash (DSH) · effort: max':'DeepSeek',
      'mimo-v2.6 (MiMo Code) · effort: default':'Xiaomi',
    },
    hybiobenche2e:{'Hy4':'Tencent'},
    hybiobenchspecialized:{'Hy4':'Tencent'},
  };
  for (const [id,names] of Object.entries(expected)) for (const [name,provider] of Object.entries(names)) {
    const model=models.find(m=>m.name===name&&m.cells.has(id));
    assert.equal(model?.provider,provider,id+' / '+name);
    assert.equal(model.cells.get(id)[0].row[0],name);
  }
  // Resolve the reported Hy configurations without guessing the unspecified MiMo variant.
  assert.equal(models.find(m=>m.name==='ds-v4.1-flash (DSH) · effort: max').release?.date,'2026-09-10');
  for(const [name,date] of [
    ['hy4 (CodeBuddy) · effort: high','2026-11-04'],
    ['hy4-flash (CodeBuddy) · effort: high','2026-11-16'],
    ['Hy4','2026-11-04'],
  ]) assert.equal(models.find(m=>m.name===name&&m.provider==='Tencent').release?.date,date,name);
  assert.equal(models.find(m=>m.name==='mimo-v2.6 (MiMo Code) · effort: default').release,null);
  assert.equal(findModelRelease('Hy4 experimental'),null);
  assert.equal(findModelRelease('Hunyuan 4 Flash 20261201'),null);
  // Global rules stay conservative: bare shorthand is not classified outside the mapped boards.
  for (const name of ['hy4','Hy4','HY4','hy4-flash','ds-v4.1-flash']) assert.equal(modelProvider(name),null,name);
  assert.equal(modelProvider('MiMo-V2.5'),'Xiaomi');
  assert.equal(modelProvider('MiMo V2.6 Pro · Claude Code'),'Xiaomi');
  assert.equal(modelProvider('MiMo-VL-7B-RL-2508'),'Xiaomi');
  assert.equal(modelProvider('MiMo Audio 7B'),'Xiaomi');
  assert.equal(modelProvider('MiMo Code'),null);
  assert.equal(modelProvider('GPT-5 + MiMo Code'),'OpenAI');
  assert.equal(modelProvider('Grok-4.7 · MiMo Code'),'xAI');

  for (const lang of ['zh','en']) {
    const {el}=page('#science60','?lang='+lang);
    const select=(id,value)=>{el(id).value=value;el(id).on.change();};
    assert.ok(el('ov-provider').children.some(o=>o.value==='Xiaomi'),'provider option Xiaomi');
    // Tencent's dated configurations are visible with the default six-month filter.
    select('ov-provider','Tencent');
    const body=flat(el('ov-body'));
    assert.match(body,/hy4 \(CodeBuddy\)/);
    assert.match(body,/hy4-flash \(CodeBuddy\)/);
    assert.match(body,/Hy4/);
    select('ov-provider','Xiaomi');
    assert.doesNotMatch(flat(el('ov-body')),/mimo-v2\.6 \(MiMo Code\)/);
    select('ov-period','all');
    assert.match(flat(el('ov-body')),/mimo-v2\.6 \(MiMo Code\)/);
    select('ov-provider','DeepSeek');
    assert.match(flat(el('ov-body')),/ds-v4\.1-flash \(DSH\)/);
    if (lang==='en') assert.doesNotMatch(flat(el('ov-body'))+flat(el('ov-head'))+el('ov-count').textContent,/[\u4e00-\u9fff]/);
  }
});

test('AI4Sci-Bench separates fourteen verified configurations and current timeout rules',()=>{
  const b=scores.find(x=>x.id==='ai4scibench');
  assert.equal(b.rows.length,14);
  const v=n=>JSON.parse(JSON.stringify(b.rows.find(r=>r[0]===n)));
  assert.deepEqual(v('GPT-6.3 Astra · Codex CLI · Max')[1],[34,47,22]);
  assert.deepEqual(v('Claude Opus 5.6 · Claude Code · Max')[1],[32.7,47,21]);
  assert.deepEqual(v('Claude Opus 5.6 · Claude Code · High')[1],[29.3,44,19]);
  assert.deepEqual(v('Gemini 4 Neon · Gemini CLI · High')[1],[12.7,25,3]);
  assert.deepEqual(v('Gemini 4 Carbon · Antigravity · High')[1],[11.7,25,1]);
  assert.equal(v('Claude Opus 5.6 · Claude Code · Max')[2][0],'98 / 300');
  assert.equal(v('Claude Opus 5.6 · Claude Code · High')[2][0],'88 / 300');
  assert.ok(b.rows.every(r=>/^[0-9]+ \/ 300$/.test(r[2][0])));
  const m=buildOverview([b]).models;
  assert.equal(m.length,14);
  assert.ok(m.every(x=>x.release));
  for(const lang of ['zh','en']){
    const {el}=page('#ai4scibench','?lang='+lang);
    assert.equal(el('track-title').textContent,'AI4Sci-Bench');
    assert.equal(el('rows').children.length,14);
    assert.deepEqual(el('rows').children.slice(0,2).map(r=>r.children[0].textContent),['1','2']);
    assert.match(flat(el('rows')),/98 \/ 300/);
    assert.match(flat(el('bench-access')),lang==='zh'?/72 个任务包.*28 个可用公开输入.*44 个需要受限输入/:/72 released packages, 28 build with public inputs and 44 need gated inputs/);
    el('metric').on.change({currentTarget:{value:2}});
    assert.match(el('rows').children[0].children[1].textContent,/GPT-6.3 Astra.*Max/);
  }
});

test('STEMBench120 keeps both settings and uses all-response scores in the matrix',()=>{
  const b=scores.find(x=>x.id==='stem');
  assert.equal(b.rows.length,11);
  assert.equal(b.rows.filter(r=>r[4]==='stem-codex').length,2);
  assert.equal(b.rows.filter(r=>r[4]==='stem-api').length,9);
  const {models}=buildOverview([b]);
  assert.equal(models.length,11);
  const hy=models.find(m=>m.name==='Hy4 Preview');
  assert.equal(hy.provider,'Tencent');
  assert.equal(hy.release,null);
  assert.equal(releaseFilter(hy,'all'),true);
  assert.equal(releaseFilter(hy,'recent','2026-06-08','2026-12-08'),false);
  assert.equal(models.find(m=>m.name==='Gemini 4 Argon').cells.get('stem')[0].row[1][0],2.444);
  for (const lang of ['zh','en']){
    const {el}=page('#stem','?lang='+lang);
    assert.equal(el('track-title').textContent,'STEMBench120');
    assert.equal(el('rows').children.length,13);
    assert.match(flat(el('rows')),lang==='en'?/tool-enabled.*closed-book/:/可用工具.*闭卷/);
    assert.match(flat(el('bench-access')),/60/);
    const firstAPI=()=>el('rows').children[4].children[1].textContent;
    assert.equal(firstAPI(),'Muse Wonder');
    el('metric').on.change({currentTarget:{value:7}});
    assert.equal(firstAPI(),'Gemini 4 Argon');
    assert.match(flat(el('rows')),/105 \/ 120/);
  }
});

test('PhiLiveBench preserves 12 candidates, outcome scale, and a real published zero',()=>{
  const b=scores.find(x=>x.id==='philivebench');
  assert.equal(b.rows.length,12);
  assert.deepEqual(Array.from(b.units),Array(5).fill('/ 2'));
  assert.equal(b.rows[0][1][0],0.856);
  assert.equal(b.rows.find(r=>r[0]==='OpenEarthAgent')[1][3],0);
  const results=buildOverview([b]);
  assert.equal(results.models.find(m=>m.name===b.rows[0][0]).provider,'DeepSeek');
  for (const lang of ['zh','en']){
    const {el}=page('#philivebench','?lang='+lang);
    assert.equal(el('track-title').textContent,'PhiLiveBench');
    assert.equal(el('rows').children.length,12);
    assert.match(flat(el('bench-access')),/Apache-2.0/);
    assert.match(flat(el('bench-metric')),lang==='en'?/Overall outcome/:/总结果得分/);
    el('metric').on.change({currentTarget:{value:2}});
    assert.equal(el('rows').children[0].children[1].textContent,'Qwen3.6-27B');
  }
});

test('AutoResearch Arena ranks only verified cohorts, with distinct evaluator hashes and signed scores',()=>{
  const children=scores.filter(b=>b.id.startsWith('arena-'));
  assert.deepEqual(Array.from(children,b=>b.rows.length),[12,9,9,5]);
  assert.equal(suiteCardId('arena-mountaincar'),'autoresearcharena');
  assert.ok(children.every(b=>b.rows.every(r=>Number.isFinite(r[1][0])&&b.groups.some(g=>g.key===r[4]))));
  assert.ok(children[0].lower[0]);
  const {el,clickCatalogue,clickChild}=page('#arena-mountaincar','?lang=en');
  const raw=()=>el('rows').children;
  const a=raw().find(r=>flat(r).includes('DeepSeek-V4 · ARIS'));
  const b=raw().find(r=>flat(r).includes('DeepSeek-V4 · Dr. Claw'));
  assert.match(flat(a),/^1.*93\.6766/);
  assert.match(flat(b),/^1.*56\.4718/);
  assert.match(flat(el('rows')),/57ae36653ea7/);
  assert.match(flat(el('rows')),/cbd09e27273b/);
  el('query').value='-no-hit-';el('query').on.input();
  assert.match(flat(el('rows')),/No matching results/);
  el('query').value='DeepScientist';el('query').on.input();
  assert.match(flat(el('chart')),/-0\.0105/);
  assert.doesNotMatch(flat(el('chart')),/0–/);
  clickCatalogue('autoresearcharena');clickChild('arena-arc');
  assert.match(el('bench-metric').textContent,/Author scorer value/);
  assert.match(flat(el('rows')),/0\.0000948/);
});

test('HER-Bench preserves the published builder tie on BEI without tying final quality',()=>{
  const b=scores.find(b=>b.id==='herbench');
  const lookup=n=>Array.from(b.rows.find(r=>r[0]===n)[1]);
  assert.deepEqual(lookup('Opus 5.5 / Claude Code').slice(0,4),[2.72,2.22,0.5,42]);
  assert.deepEqual(lookup('GPT-6.1-sol / Codex').slice(0,4),[2.77,0.99,1.78,42]);
  assert.equal(b.rows.length,7);
  assert.equal(b.rows.filter(r=>r[1][1]===0).length,3);
  const ov=buildOverview([b]);
  assert.equal(ov.models.length,7);
  assert.equal(ov.models.find(m=>m.name==='Opus 5.5 / Claude Code').provider,'Anthropic');
  const {el}=page('#herbench','?lang=en');
  assert.match(el('track-scope').textContent,/66 held-out tasks/);
  assert.match(el('bench-access').textContent,/MIT.*not verified/);
  assert.match(flat(el('rows')),/GPT-6\.1-sol.*2\.77.*H4/);
});

test('by-model list is lazy, preserves a genuine zero and switches back to the same matrix', () => {
  const {el}=page('#rxn');
  const original=el('ov-body').children.length;
  const list=el('ov-list');
  el('ov-models').on.click();
  assert.equal(el('ov-body').children.length,0);
  assert.equal(list.children.length,12);
  assert.match(el('ov-list-count').textContent,/12 \/ /);
  assert.equal(list.children[0].children.length,2);
  const firstOpen=list.children[0];
  el('ov-more').on.click();
  assert.equal(list.children.length,24);
  assert.equal(list.children[0],firstOpen);
  assert.match(el('ov-list-count').textContent,/24 \/ /);
  el('lang-en').on.click();
  assert.equal(list.children.length,24);
  assert.match(el('ov-list-count').textContent,/Showing 24 of/);
  const second=list.children[1];
  assert.equal(second.children.length,1);
  second.open=true;
  second.on.toggle();
  assert.equal(second.children.length,2);
  el('ov-period').value='all';el('ov-period').on.change();
  el('ov-model').value='GPT-4o';el('ov-model').on.input();
  el('ov-bench').value='rxnexbench';el('ov-bench').on.input();
  const score=list.children[0].children[1].children[0].children[1];
  assert.equal(score.textContent,'0.00%');
  score.on.click();
  assert.match(flat(el('ov-detail')),/RxnExBench.*GPT-4o/);
  el('ov-matrix').on.click();
  assert.equal(list.children.length,0);
  assert.match(flat(el('ov-body')),/0\.00%/);
  el('ov-reset').on.click();
  assert.equal(el('ov-body').children.length,original);
  assert.equal(el('ov-period').value,'recent');
});

test('by-model view groups suite coverage separately from actual child scores in both languages', () => {
  const {el}=page('#rxn');
  el('ov-models').on.click();
  el('ov-bench').value='mutabench';el('ov-bench').on.input();
  el('ov-model').value='Gemini 4 Argon';el('ov-model').on.input();
  const list=el('ov-list');
  assert.match(flat(list),/MutaBench · 8 \/ 8 项有成绩/);
  assert.match(flat(list),/0\.9052/);
  el('lang-en').on.click();
  assert.match(flat(list),/8 \/ 8 covered/);
  assert.doesNotMatch(flat(list),/\p{Script=Han}/u);
  el('ov-model').value='no-such-model';el('ov-model').on.input();
  assert.equal(list.hidden,true);
  assert.equal(el('ov-window').hidden,true);
});


test('CryoAnalysisBench carries Ligo’s public Cryo-EM boards as a companion suite, with unranked reference rows',()=>{
  const spa=scores.find(b=>b.id==='cryoanalysisbenchspa'), mdl=scores.find(b=>b.id==='cryoanalysisbenchmodel');
  assert.equal(spa.rows.length,15); assert.equal(mdl.rows.length,9);
  assert.equal(suiteCardId('cryoanalysisbenchspa'),'cryoanalysisbench');
  assert.equal(suiteCardId('cryoanalysisbenchmodel'),'cryoanalysisbench');
  for(const b of [spa,mdl]){
    assert.ok(b.rows.every(r=>r[1].length===b.metrics.length&&r[1].every(v=>Number.isFinite(v))));
    assert.match(b.note,/27 个任务/); assert.match(b.note,/不是论文 100 个任务的成绩/); assert.match(b.note,/2026-12-12/);
  }
  const ref=spa.groups.find(g=>g.ranked===false).key;
  assert.deepEqual(Array.from(spa.rows.filter(r=>r[4]===ref),r=>r[0].replace(/^GPT 6\.2 Astra \(Codex\) · /,'')),
    ['effort xhigh','effort medium','effort high','effort low','effort max · speed-run board','effort max · laptop board']);
  const partial=spa.rows.filter(r=>/11\/12/.test(r[2][0]));
  assert.deepEqual(Array.from(partial,r=>r[0]),['GPT 6.2 Astra (Codex) · effort high','GPT 6.2 Astra (Codex) · effort max · laptop board']);
  const val=(b,name)=>Array.from(b.rows.find(r=>r[0]===name)[1]);
  assert.deepEqual(val(spa,'GPT 6.2 Astra (Codex) · effort max').slice(0,2),[0.451,0.354]);
  assert.deepEqual(val(mdl,'GPT 6.2 Astra (Codex) · effort max').slice(0,2),[0.77,0.627]);
  assert.equal(val(mdl,'Grok 4.7 (Grok Build) · effort xhigh')[0],0.008);
  // Every model name resolves to one provider and a verified release date; reference rows stay out of the matrix.
  const ov=buildOverview([spa,mdl]);
  assert.equal(ov.models.length,9);
  assert.deepEqual(Array.from(new Set(ov.models.map(m=>m.provider))).sort(),['Anthropic','Google','Moonshot','OpenAI','xAI']);
  assert.ok(ov.models.every(m=>m.release?.date&&m.cells.size===2));
  for(const r of spa.rows.concat(mdl.rows)) assert.ok(modelProvider(r[0]),r[0]);
  const {el,tab}=page('#cryoanalysisbenchspa','?lang=en');
  assert.match(el('track-scope').textContent,/companion public board/);
  assert.match(el('bench-access').textContent,/No public entry/);
  assert.match(flat(el('rows')),/GPT 6\.2 Astra \(Codex\) · effort max.*0\.451/);
  assert.match(flat(el('rows')),/11\/12 tasks graded/);
  tab('cryoanalysisbenchmodel');
  assert.match(flat(el('rows')),/GPT 6\.2 Astra \(Codex\) · effort max.*0\.770/);
});


test('AutoScientistBench keeps recalibrated snapshot, harness rows and pass counts separate',()=>{
  const b=scores.find(x=>x.id==='autoscientistbench');
  assert.equal(b.rows.length,24);
  assert.deepEqual(Array.from(b.metrics),['归一化分','通过任务数']);
  assert.deepEqual(Array.from(b.units),['%','/ 104']);
  assert.match(b.url,/ae3ce441721df742c11d06706de31d167836829e\/data\.json$/);
  const get=n=>Array.from(b.rows.find(r=>r[0]===n)[1]);
  assert.deepEqual(get('Step-5 · Step Code · max'),[32.80,81]);
  assert.deepEqual(get('Step-5 · Codex · max'),[36.27,83]);
  assert.deepEqual(get('GPT-6 Astra · Codex · xhigh'),[46.75,90]);
  assert.deepEqual(get('GPT-6.3 Astra · Codex · xhigh'),[63.15,99]);
  assert.deepEqual(get('DeepSeek V4.1 Flash (1214) · Claude Code · max'),[37.93,88]);
  assert.ok(b.rows.every(r=>r[1].length===2&&Number.isInteger(r[1][1])&&r[1][1]<=104));
  const ov=buildOverview([b]);
  assert.equal(ov.models.length,24);
  assert.equal(ov.models.filter(m=>m.provider==='StepFun').length,2);
  assert.ok(ov.models.filter(m=>m.provider==='StepFun').every(m=>m.release?.date==='2026-12-01'));
  for(const lang of ['zh','en']){
    const {el}=page('#autoscientistbench','?lang='+lang);
    assert.equal(el('track-title').textContent,'AutoScientistBench');
    assert.equal(el('rows').children.length,24);
    assert.match(flat(el('rows')),/Step-5 · Step Code · max.*32\.80.*81/);
    el('metric').on.change({currentTarget:{value:1}});
    assert.match(flat(el('rows').children[0]),/GPT-6.3 Astra/);
  }
});

test('SeeChem ranks whole-suite strict accuracy over 5,421 items for 13 configurations (#25)',()=>{
  const b=scores.find(x=>x.id==='seechem');
  assert.equal(b.rows.length,13);
  assert.equal(b.metric,0);
  assert.equal(b.metrics.length,16);
  assert.ok(!b.groups,'no subset or chain cohort is ranked');
  const get=n=>Array.from(b.rows.find(r=>r[0]===n)[1]);
  assert.equal(get('GPT-5.5')[0],38.59);
  assert.equal(get('Qwen3-VL-32B')[0],25.6);
  assert.equal(get('TinyChemVL-4B')[0],5.96);
  assert.deepEqual(get('RxnIM-7B').slice(10,13),[0.98,1.09,0.67]);
  assert.doesNotMatch(JSON.stringify(b.rows),/GPT-6-Sol/);
  const ov=buildOverview([b]);
  assert.deepEqual(ov.models.map(m=>m.provider).sort(),['Alibaba','Alibaba','Alibaba','Google','OpenAI']);
  assert.ok(ov.models.every(m=>m.release));
  const {el}=page('#seechem','?lang=en');
  assert.equal(el('rows').children.length,13);
  assert.match(el('bench-access').textContent,/not verified/);
  assert.match(el('track-scope').textContent,/5,421/);
});

test('December intake adds seven searchable entries with independent score views',()=>{
  assert.equal(scores.length,276);
  assert.equal(new Set(scores.map(b=>b.id)).size,276);
  for(const [suite,ids] of Object.entries({
    matscout:['matscoutextraction','matscoutretrieval'],
    kcp:['kcpacid','kcp1hop','kcp2hop','kcp3hop'],
    stormdesk:['stormdesktrack','stormdeskintensity'],
    cryoanalysisbench:['cryoanalysisbenchspa','cryoanalysisbenchmodel'],
  })) for(const id of ids){
    assert.equal(suiteCardId(id),suite);
    const {el,hash}=page('#'+id,'?lang=en');
    assert.equal(hash(),'#'+id);
    assert.match(el('track-title').textContent,new RegExp(suite==='cryoanalysisbench'?'CryoAnalysisBench':suite,'i'));
    assert.ok(el('rows').children.length>0);
  }
});

test('OpticsLab keeps all 18 rows, real zeros, and calibrated budget metric',()=>{
  const board=scores.find(x=>x.id==='opticslab');
  assert.equal(board.rows.length,18);
  assert.equal(board.rows.filter(r=>r[1][0]===0).length,2);
  assert.deepEqual(Array.from(board.rows[0][1].slice(0,4)),[55,51.9,67.5,40.5]);
  const ov=buildOverview([board]);
  assert.equal(ov.models.length,18);
  for(const n of ['Hy4-Flash','Step-5']) assert.ok(ov.models.find(m=>m.name===n)?.release?.date);
  assert.match(page('#opticslab','?lang=en').el('note').textContent,/not the specification-only rate/i);
});

test('MatScout, KCP and StormDesk keep unlike evaluation settings separate',()=>{
  const get=id=>scores.find(b=>b.id===id);
  const mat=get('matscoutextraction'),retrieval=get('matscoutretrieval');
  assert.deepEqual(Array.from(mat.rows,r=>r[1][3]),[22,22,19]);
  assert.equal(mat.groups.find(g=>g.key==='ref').ranked,false);
  assert.equal(retrieval.rows[0][1][0],.915);
  const kcp=get('kcp3hop');
  assert.equal(kcp.rows.length,18);
  assert.equal(new Set(kcp.rows.map(r=>r[4])).size,3);
  const mean=k=>kcp.rows.filter(r=>r[4]===k).reduce((s,r)=>s+r[1][0],0)/6;
  assert.ok(Math.abs(mean('cartridge')-77.08)<0.02);
  const tr=get('stormdesktrack'),it=get('stormdeskintensity');
  assert.equal(tr.rows.length,18);
  assert.equal(it.rows.length,13);
  assert.ok(it.rows.every(r=>r[1].length===3&&r[1].every(x=>Number.isFinite(x)&&x>0)));
  assert.deepEqual(Array.from(tr.units),['km','km','km']);
  assert.deepEqual(Array.from(it.units),['kt','kt','kt']);
  assert.ok([...tr.lower,...it.lower].every(Boolean));
  const {el}=page('#stormdeskintensity','?lang=en');
  assert.match(flat(el('rows').children[1]),/Single agent, self-refine.*11\.8/);
  assert.doesNotMatch(flat(el('rows')),/LoRA-tuned/);
});

test('December 15 intake adds issues #33-#37 with separate metrics and settings',()=>{
  const get=id=>scores.find(b=>b.id===id);
  const dogma=get('dogmabench');
  assert.equal(dogma.rows.length,16);
  assert.deepEqual(JSON.parse(JSON.stringify(dogma.rows[0].slice(0,2))),['GPT-6.2 Astra · Codex · max',[67.39,31,85.81,80,72.73,75,46.15]]);
  assert.equal(dogma.metric,0,'ranked by Pass@1, not Scientific Completion');
  assert.ok(!dogma.rows.some(r=>/128K|256K|500K|1M/.test(r[0])),'context ablations stay off the main board');
  const pfe=get('pfe');
  assert.equal(pfe.rows.length,9);
  assert.equal(pfe.rows[0][1][0],50);
  assert.ok(pfe.rows.some(r=>r[1].includes(0)),'genuine zeros kept');
  const mq=get('matquant');
  assert.equal(mq.rows.length,26);
  assert.deepEqual(Array.from(mq.groups.map(g=>g.key)),['oneshot','mqagent','pmv']);
  assert.ok(mq.rows.filter(r=>r[4]==='pmv').every(r=>/^MatQuant/.test(r[0])));
  const easy=get('chemverseasy'),medium=get('chemversemedium'),hard=get('chemversehard');
  assert.equal(easy.rows.length,8);assert.equal(medium.rows.length,8);assert.equal(hard.rows.length,4);
  assert.ok(![...easy.rows,...medium.rows].some(r=>r[0]==='Claude 5 Opus'));
  assert.deepEqual(Array.from(hard.metrics),['Pass@3','Pass³'],'unresolved GPT-5.5 Hard Pass@1 is not imported');
  assert.deepEqual(Array.from(hard.rows.find(r=>r[0]==='GPT-5.5')[1]),[90,20]);
  assert.ok(medium.rows.some(r=>r[0]==='DeepSeek V4 Pro'&&r[1].every(v=>v===0)),'measured zeros kept');
  assert.ok(!scores.some(b=>/orlova|yield/i.test(b.id)),'#37 stays index-only');
  for(const id of ['dogmabench','pfe','matquant','chemverseasy','chemversemedium','chemversehard']){
    for(const lang of ['','?lang=en']) assert.ok(page('#'+id,lang).el('note').textContent.length>20,id+lang);
  }
});

test('EarthArena preserves eighteen model–harness results and uses case-averaged Rubric',()=>{
  const board=scores.find(b=>b.id==='eartharena');
  assert.equal(board.rows.length,18);
  assert.equal(new Set(board.rows.map(r=>r[0])).size,18);
  assert.deepEqual(Array.from(board.rows[0][1]),[43.92,47.92,31.68]);
  assert.deepEqual(Array.from(board.units),['/ 100','/ 100','/ 100']);
  assert.equal(board.metric,0);
  for(const lang of ['', '?lang=en']) {
    const {el}=page('#eartharena',lang);
    assert.equal(el('track-title').textContent,'EarthArena');
    assert.match(el('bench-metric').textContent,/Rubric/);
    assert.match(el('note').textContent,lang ? /not task pass rate/ : /不是任务通过率/);
    assert.match(flat(el('rows').children[0]),/GPT-6-Luna.*DeepSeek harness.*43\.92/);
  }
});

test('MatQuant marks every metric and defaults each group to best-first after a switch',()=>{
  const expectedDirections=['descending','descending','descending','ascending','ascending','ascending'];
  const expectedLeaders=[94.12,66.41,42.06,4.83,9.09,52.76];
  const board=scores.find(b=>b.id==='matquant');
  for(const lang of ['','?lang=en']){
    const {el}=page('#matquant',lang);
    const heads=()=>el('head').children[0].children.slice(2);
    const click=i=>heads()[i].children[0].onclick();
    const first=()=>el('rows').children[1];
    const toNum=(row,i)=>Number.parseFloat(row.children[i+2].textContent);
    heads().forEach((h,i)=>{
      const low=i>=3;
      const preference=lang?(low?'Lower is better':'Higher is better'):(low?'越小越好':'越大越好');
      assert.match(flat(h),new RegExp((low?'↑':'↓')+' '+preference));
      assert.ok(h.children[0].attrs['aria-label'].includes(preference));
      assert.match(el('metric').children[i].textContent,low?/↑$/:/↓$/);
    });
    for(const i of [3,4,5,0,1,2]){
      click(i);
      assert.equal(heads()[i].attrs['aria-sort'],expectedDirections[i]);
      assert.equal(heads().filter(h=>h.attrs['aria-sort']).length,1);
      assert.equal(first().children[0].textContent,'1');
      assert.equal(toNum(first(),i),expectedLeaders[i]);
      const groups=[];
      for(const row of el('rows').children){
        if(row.className==='group-row')groups.push([]);
        else groups.at(-1).push(toNum(row,i));
      }
      assert.deepEqual(groups.map(g=>g.length),[14,8,4]);
      for(const g of groups)assert.deepEqual(g,[...g].sort((a,b)=>i>=3?a-b:b-a));
      click(i);
      assert.equal(heads()[i].attrs['aria-sort'],i>=3?'descending':'ascending');
      assert.notEqual(first().children[0].textContent,'1');
    }
    el('metric').on.change({currentTarget:{value:5}});
    assert.equal(heads()[5].attrs['aria-sort'],'ascending');
    assert.equal(toNum(first(),5),52.76);
    assert.match(flat(el('chart')),/52\.76%/);
    el('query').value='ReFocus-FT';el('query').on.input();
    assert.match(flat(el('chart')),/0–5400%/);
  }
  assert.deepEqual(Array.from(board.lower),[false,false,false,true,true,true]);
});

test('EarthArena matrix retains all source model/harness labels',()=>{
  const b=scores.find(x=>x.id==='eartharena');
  const all=buildOverview([b]).models;
  assert.equal(all.length,18);
  for(const [name,provider] of [['GPT-6-Luna','OpenAI'],['GLM-5.3-Flash','Zhipu'],['Qwen3.6-35B-A3B','Alibaba'],['Qwen3.8-27B','Alibaba']]){
    const entry=all.find(x=>x.name===name+' · DeepSeek harness');
    assert.equal(entry.provider,provider);
    assert.equal(entry.cells.get(b.id)[0].row,b.rows.find(r=>r[0]===entry.name));
  }
});

test('December 21 intake preserves separate tracks and sortable metric directions',()=>{
  assert.equal(suiteCardId('autocvindependent'),'autocvbench');
  assert.equal(suiteCardId('autocvexpert'),'autocvbench');
  const earth=scores.find(b=>b.id==='earthdatabench');
  assert.equal(earth.rows.length,17);
  assert.equal(earth.rows.filter(r=>r[2][0]==='3 × 40').length,4);
  assert.equal(earth.rows.filter(r=>r[1][0]===35.5).length,3);
  for(const lang of ['zh','en']){
    const {el}=page('#autocvexpert','?lang='+lang);
    assert.match(flat(el('rows').children[0]),/Gemini 4 Neon.*72\.8/);
    el('metric').on.change({currentTarget:{value:1}});
    assert.match(flat(el('rows').children[0]),/Muse Wonder Full.*3\.81/);
    assert.match(flat(el('note')),lang==='en'?/fixed implementer/:/固定实现者/);
  }
  assert.equal(scores.find(b=>b.id==='structreveal').rows.length,12);
  assert.equal(scores.find(b=>b.id==='plbench').rows[0][1][0],99);
  assert.equal(scores.find(b=>b.id==='robotphysics').groups.find(g=>g.key==='ref').ranked,false);
  assert.ok(!scores.some(b=>/texagent|codar|scialign/.test(b.id)));
});

test('December 23 updates preserve source snapshots and independent benchmark protocols',()=>{
  const get=id=>scores.find(b=>b.id===id);
  const val=(id,name)=>Array.from(get(id).rows.find(r=>r[0]===name)[1]);
  assert.deepEqual(val('cryoanalysisbenchspa','GPT 6.3 Astra (Codex) · effort max'),[.636,.562,.700,.853,.696,.887,527]);
  assert.deepEqual(val('cryoanalysisbenchmodel','GPT 6.3 Astra (Codex) · effort max'),[.921,1,.940,.939,.757,213]);
  assert.deepEqual(val('dogmabench','Muse Wonder 1.0 · Muse Code · max'),[32.61,15,78.21,40,27.27,41.67,23.08]);
  for(const [id,n,metric,suite] of [['sciprogramwith',15,0,'sciprogrambench'],['sciprogramwithout',15,0,'sciprogrambench'],['matmicrofixed',15,0,'matmicrobench'],['matmicroharness',18,0,'matmicrobench'],['photomechbench',16,2,'photomechbench'],['halbench',5,0,'halbench']]){
    const b=get(id);
    assert.equal(b.rows.length,n);
    assert.equal(b.metric,metric);
    assert.equal(suiteCardId(id),suite);
    assert.equal(b.lower.length,b.metrics.length);
    assert.ok(b.rows.every(r=>r[1].length===b.metrics.length&&r[1].every(Number.isFinite)));
  }
  assert.deepEqual(val('sciprogramwith','Claude Opus 5.5 · Claude Code'),[62.8,62.8,62.8,17.6,17.3,18.2,16.7]);
  assert.equal(get('sciprogramwithout').lower[6],true);
  assert.deepEqual(Array.from(get('matmicroharness').lower),[false,true,true,true,true,false]);
  assert.deepEqual(Array.from(get('halbench').lower),[false,false,true,true]);
});

test('December 28 intake preserves source cohorts, denominators and distinct versions',()=>{
  const get=id=>scores.find(b=>b.id===id);
  assert.equal(get('catbench').rows.length,4);
  assert.equal(get('alienlab').rows.filter(r=>r[4]!=='human').length,20);
  assert.equal(get('alienlab').lower[4],true);
  assert.equal(get('labatlas').rows.length,8);
  assert.equal(get('digitaltycho').rows.length,19);
  assert.equal(get('digitaltycho').rows[0][1][0],87.4539);
  assert.equal(get('leanntbench').rows[0][1][1],438);
  assert.equal(get('beyonddrc').groups.find(g=>g.key==='human').ranked,false);
  assert.deepEqual(Array.from(get('airneutral').lower),[true,true]);
  assert.equal(get('airneutral').tie[0],1);
  assert.equal(get('statvalidsim').rows.length,16);
  assert.equal(get('statvalidpublic').rows.length,16);
  assert.equal(get('statvalidpaired').rows.length,12);
  assert.equal(get('delta').rows.length,13);
  assert.equal(get('delta').lower[6],true);
  assert.ok(!get('deltav11'));
  assert.equal(suiteCardId('deltat1'),suiteCardId('delta'));
  assert.equal(BENCH_SUITES.find(s=>s.id===suiteCardId('delta')).groups.length,2);
  assert.equal(get('openphysicsfull').rows.length,27);
  assert.equal(get('openphysicslite').rows.length,27);
  assert.ok(get('slepublic').groups.some(g=>g.key==='partial'&&!g.ranked));
  assert.ok(!get('frontierphysicsaudit'));
  assert.equal(get('frontierphysics').rows.length,34);
  assert.ok(!scores.some(b=>/omniparse|tabulus|egsciqa|botbench/.test(b.id)));
  for(const lang of ['zh','en']){
    for(const [id,pattern] of [['delta',/57\.8/],['openphysicsfull',/54\.51/],['statvalidpublic',/95\.00/],['digitaltycho',/87\.4539/],['airneutral',/GLM-5.2/],['slepublic',/Claude Opus 5.6/]]){
      const {el}=page('#'+id,'?lang='+lang);
      assert.match(flat(el('rows')),pattern);
      if(lang==='en')assert.doesNotMatch(flat(el('track-scope'))+flat(el('note'))+flat(el('head')),/[\u4e00-\u9fff]/);
    }
  }
});

test('Dec 31 exact cohorts, source-only exceptions and metric direction',()=>{
 const get=id=>scores.find(b=>b.id===id);
 for(const [id,n] of Object.entries({qdevbench:10,agenteda:8,sii:10,measuretwin:11,matplotgym:9,kbench01:9,photonbench:3,photonbench31:2,sira:10,crosspanel:15,tanevidenceglobal:5,tanevidenceperpaper:5,eurekabench:8,matvixtext:10,matviximage:8,scicurateclass:11,scicurateretrieval:7,vialsaa:27,discoverphysics:16,tbscience:18,autoscientistbench:24})){
  const b=get(id);assert.equal(b.rows.length,n,id);
  assert.ok(b.rows.every(r=>r[1].length===b.metrics.length&&r[1].every(Number.isFinite)),id);
  assert.equal(b.units.length,b.metrics.length,id);
  assert.equal(b.lower?.length??b.metrics.length,b.metrics.length,id);
 }
 assert.equal(suiteCardId('vials'),suiteCardId('vialsaa'));
 assert.equal(suiteCardId('matvixtext'),suiteCardId('matviximage'));
 assert.equal(suiteCardId('scicurateclass'),suiteCardId('scicurateretrieval'));
 assert.equal(suiteCardId('photonbench'),suiteCardId('photonbench31'));
 assert.equal(suiteCardId('tanevidenceglobal'),suiteCardId('tanevidenceperpaper'));
 assert.equal(get('vialsaa').rows[0][1][0],100*150/211);
 assert.equal(get('tbscience').rows[0][1][1],164);
 assert.ok(get('tbscience').lower[2]&&get('tbscience').lower[3]);
 assert.ok(get('crosspanel').lower[4]);assert.ok(get('scicurateretrieval').lower[3]);
 assert.ok(get('eurekabench').groups.find(g=>g.key==='ref').ranked===false);
 assert.match(get('slepublic').name,/Public v0.1$/);
 assert.ok(!scores.some(b=>/deeprsi|atomisticskills|asib|crossexam|srcert/i.test(b.id)));
 assert.equal(get('discoverphysics').rows[0][1][0],72.7273);
 assert.equal(get('discoverphysics').rows[1][1][0],72.7273);
 assert.deepEqual(Array.from(get('discoverphysics').tie[0]),[1,2,3]);
 const dp=page('#discoverphysics','?lang=en');
 assert.match(flat(dp.el('rows').children[0]),/claude-fable-5/);
 assert.match(flat(dp.el('rows').children[1]),/claude-opus-5-5/);
 assert.match(flat(dp.el('rows').children[5]),/GLM-5.2/);
 assert.match(flat(dp.el('rows').children[6]),/claude-opus-4-8/);
 for(const [n,provider,date] of [['Hy4.1-Flash','Tencent','2026-12-24'],['Ling-3.3-Flash','Ant Group','2026-12-26'],['Inkling 2 Small','Thinking Machines Lab','2026-11-05']]){
  const m=buildOverview([get('autoscientistbench')]).models.find(m=>m.name.startsWith(n));assert.equal(m.provider,provider);assert.equal(m.release.date,date);
 }
 for(const id of ['photonbench','tanevidenceperpaper','matviximage','scicurateretrieval','vialsaa','sii','crosspanel']){
  const {el}=page('#'+id,'?lang=en');assert.ok(el('rows').children.length>0);assert.doesNotMatch(flat(el('track-scope'))+flat(el('note'))+flat(el('head')),/[\u4e00-\u9fff]/);
 }
});
