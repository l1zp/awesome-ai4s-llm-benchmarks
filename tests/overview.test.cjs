'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {buildOverview, modelProvider} = require('../website/overview.js');
const src = f => fs.readFileSync(path.join(__dirname,'../website',f),'utf8');
const scores = vm.runInNewContext(src('data.js')+'\nSCORES');

test('provider aliases are conservative; developer is not inferred from harness alone', () => {
  for (const [name,p] of [
    ['OpenAI o3-mini','OpenAI'],['GPT-4o','OpenAI'],['Claude3.5-Sonnet','Anthropic'],['Gemini 3.1 Pro','Google'],
    ['Llama3-8B','Meta'],['Grok-4.6','xAI'],['Qwen3.8-Max','Alibaba'],['DeepSeek-V4-Pro','DeepSeek'],
    ['Seed2.1 Pro','ByteDance'],['Kimi K3.1 Pro','Moonshot'],['GLM-5.3','Zhipu'],
    ['MiniMax-M3','MiniMax'],['Phi-4','Microsoft'],['Nemotron-3.5','NVIDIA'],
    ['ResearchHarness',null],['Codex CLI',null],['GPT-5 + Claude Code',null],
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
    location:{hash},history:{replaceState(){}},addEventListener(){}};
  vm.runInNewContext(['data.js','app.js','overview.js'].map(src).join('\n'),ctx);
  return {el,tab:key=>el('tabs').children.find(e=>e.dataset.id===key).onclick()};
}
test('live data matrix renders all columns and filters model, benchmark and provider', () => {
  const {el}=page('#rxn');
  assert.equal(el('ov-head').children[0].children.length,scores.length+1);
  const providers = buildOverview(scores).models.reduce((n,m)=>n.set(m.provider,(n.get(m.provider)||0)+1),new Map());
  assert.equal(el('ov-body').children.length,[...providers.values()].reduce((n,count)=>n+Math.min(2,count),0));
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
