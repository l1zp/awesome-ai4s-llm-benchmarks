'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {buildOverview, modelProvider, releaseOrder, releaseFilter} = require('../website/overview.js');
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
  assert.ok(result.columns[2].noteOnly);
  assert.equal(result.models.length,3);
  const g=result.models.find(x=>x.name==='GPT-5 xhigh'), c=result.models.find(x=>x.provider==='Anthropic');
  assert.equal(g.cells.get('a').length,2);
  assert.equal(g.cells.get('a')[0].row[1][0],0);
  assert.equal(g.cells.get('b')[0].row[1][0],3);
  assert.equal(c.cells.has('a'),false);
  assert.ok(result.models.every(x=>!x.cells.has('stem')));
});
class E {
  constructor(){this.children=[];this.dataset={};this.style={};this.attrs={};this.textContent='';this.value='';this.checked=false;this.on={};}
  append(...xs){this.children.push(...xs.flatMap(x=>x.fragment?x.children:[x]));}
  replaceChildren(...xs){this.children=[];this.append(...xs);}
  setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(k,f){this.on[k]=f;}
  querySelectorAll(){return this.children[0].children.flatMap(x=>x.children).filter(x=>x.onClick || x.onclick);}
  focus(){} scrollIntoView(){}
}
const flat=e=>String(e.textContent)+e.children.map(flat).join(' ');
function page(hash) {
  const elements={};const el=k=>elements[k]??=new E;
  const ctx={document:{getElementById:el,createElement:()=>new E,createDocumentFragment:()=>Object.assign(new E,{fragment:true})},
    Option:class extends E {constructor(t,v){super();this.textContent=t;this.value=v;}},
    Date:class extends Date {constructor(...a){super(...(a.length?a:['2026-12-08T12:00:00Z']));}},
    location:{hash},history:{replaceState(){}},addEventListener(){}};
  vm.runInNewContext(['data.js','bench-details.js','app.js','releases.js','overview.js'].map(src).join('\n'),ctx);
  return {el,tab:key=>el('tabs').children.find(e=>e.dataset.id===key).onclick()};
}
test('live data matrix renders all columns and filters model, benchmark and provider', () => {
  const {el}=page('#rxn');
  assert.equal(el('ov-head').children[0].children.length,scores.length+1);
  const expected = buildOverview(scores).models.filter(m=>releaseFilter(m,'recent','2026-06-08','2026-12-08'));
  assert.equal(el('ov-body').children.length,expected.length);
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
  assert.equal(findModelRelease('GLM-5.3-Flash'),null);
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
