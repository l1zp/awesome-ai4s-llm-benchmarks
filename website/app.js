'use strict';
const el=id=>document.getElementById(id);
const make=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const boardById=new Map(SCORES.map(board=>[board.id,board]));
const rememberedBoards=new Map();
const visibleSuiteBoards=suite=>suiteChildIds(suite).map(id=>boardById.get(id)).filter(board=>board&&inSubject(board,activeSubject));
const availableBoard=suite=>{
  const boards=visibleSuiteBoards(suite);
  return boards.find(board=>board.id===rememberedBoards.get(suite.id))||boards[0];
};
const target=()=>{
  const id=location.hash.slice(1);
  const suite=BENCH_SUITES.find(s=>s.id===id);
  return boardById.get(id)||(suite&&(availableBoard(suite)||suiteChildIds(suite).map(k=>boardById.get(k)).find(Boolean)));
};
let view=target()||SCORES[4], metric=view.metric, reverseOrder=false;
const zh={Biology:'生物学',Chemistry:'化学',Physics:'物理学',Astronomy:'天文学','Earth science':'地球科学',Engineering:'工程'};
const lowerIsBetter=(d,i)=>d.lower?.[i]===true;
const metricPreference=(d,i)=>lowerIsBetter(d,i)?T('越小越好','Lower is better'):T('越大越好','Higher is better');
const isApprox=(d,m)=>Array.isArray(d.approx)?!!d.approx[m]:!!d.approx;
const fmt=(d,v,m)=>(isApprox(d,m)?'≈':'')+v.toFixed(d.dec?d.dec[m]:d.id==='stem'?3:d.id==='rxn'?2:1)+(d.units[m]==='%'?'%':'');
const scaleEnd=(d,m,max)=>d.scale&&d.scale[m]?d.scale[m]:/^\/ \d+$/.test(d.units[m])&&+d.units[m].slice(2)<=10?+d.units[m].slice(2):d.id==='stem'?4:d.id==='rxn'?Math.ceil(max/5)*5||5:Math.ceil(max/20)*20||20;
function choose(d,updateHash=true,restoreFocus){
  view=d;metric=d.metric;reverseOrder=false;el('query').value='';
  const member=suiteMember(d.id);
  if(member) rememberedBoards.set(member.suite.id,d.id);
  if(updateHash)history.replaceState(null,'','#'+d.id);
  refreshCatalogue();
  renderSuiteNav(restoreFocus);
  renderBenchProfile();
  draw();
}
function renderBenchProfile(){
  const d=view;
  el('bench-subjects').replaceChildren(...tagsFor(d).map(key=>make('span',subjectLabel(key))));
  el('track-title').textContent=d.name;el('track-scope').textContent=translated(d,'scope');
  const s=el('source');s.href=d.url;s.textContent=T('官方来源','Official source');s.title=T(d.source,'Original benchmark source');
  const info=localizedProfile(d);
  el('bench-focus').textContent=info.focus||translated(d,'category');
  el('bench-data').textContent=info.scope||translated(d,'scope');
  el('bench-access').textContent=info.access||T('本页未单独核实数据获取条件，请参考官方来源。','Data access conditions were not separately verified. See the official source.');
  el('note').textContent=translated(d,'note');
  el('metric').replaceChildren(...translated(d,'metrics').map((label,i)=>{const n=make('option',label+(lowerIsBetter(d,i)?' ↑':' ↓'));n.value=i;return n;}));
}
function inputLabel(input){
  const zhInputs={
    'Sequence + MSA + structure':'序列 + 多序列比对 + 结构',
    'Sequence + structure':'序列 + 结构',
    'Sequence':'序列',
    'Sequence + MSA':'序列 + 多序列比对',
    'SMILES + 3D':'SMILES + 三维信息',
    'SMILES-derived 2D':'从 SMILES 提取的二维表示',
    'structure':'结构',
    'MSA':'多序列比对',
  };
  return input ? T(zhInputs[input]||input,input) : '—';
}
function draw(){
  const d=view,q=el('query').value.trim().toLowerCase();
  const unit=d.units[metric], metrics=translated(d,'metrics');
  el('bench-metric').textContent=T('所选指标：','Selected metric: ')+metrics[metric]+(unit?' · '+unit:'')+' · '+metricPreference(d,metric);
  const ascending=reverseOrder!==lowerIsBetter(d,metric);
  const compareMetric=(a,b,i)=>(lowerIsBetter(d,i)?1:-1)*(a[1][i]-b[1][i]);
  const tie=d.tie?d.tie[metric]:null;
  const groups=d.groups||[{key:undefined}];
  const gIdx=r=>Math.max(0,groups.findIndex(g=>g.key===r[4]));
  const cmp=(a,b)=>(gIdx(a)-gIdx(b))||compareMetric(a,b,metric)||(tie!=null?compareMetric(a,b,tie):0);
  const same=(a,b)=>gIdx(a)===gIdx(b)&&a[1][metric]===b[1][metric]&&(tie==null||a[1][tie]===b[1][tie]);
  const sorted=[...d.rows].sort(cmp);
  const ranks=new Map(sorted.map(r=>{const g=groups[gIdx(r)];if(g.ranked===false)return [r,'—'];const inG=sorted.filter(o=>gIdx(o)===gIdx(r));return [r,1+inG.findIndex(o=>same(o,r))];}));
  let filtered=sorted.filter(r=>!q||[r[0],rowLabel(r[0]),zh[r[0]],...r[2]].filter(Boolean).some(s=>s.toLowerCase().includes(q)));
  if(reverseOrder)filtered=[...filtered].sort((a,b)=>(gIdx(a)-gIdx(b))||-cmp(a,b));
  el('metric').value=metric;el('direction').textContent=ascending?T('分数从低到高','Score: low to high'):T('分数从高到低','Score: high to low');el('count').textContent=T('显示 ','Showing ')+filtered.length+' / '+d.rows.length+T(' 项',' entries');
  const head=make('tr');const th=(x,c)=>{let n=make('th',x,c);n.scope='col';head.append(n);return n;};
  th(T('名次','Rank'));
  th(T('模型','Model')+(d.id==='delta'?T(' + 框架',' + harness'):''));
  metrics.forEach((name,i)=>{
    const h=th(undefined,'num');
    const active=i===metric, arrowUp=active?ascending:lowerIsBetter(d,i);
    if(active)h.setAttribute('aria-sort',ascending?'ascending':'descending');
    const b=make('button',name,'metric-sort');
    const preference=metricPreference(d,i);
    const badge=make('span',(arrowUp?'↑ ':'↓ ')+preference,'metric-order');
    badge.setAttribute('aria-hidden','true');
    b.setAttribute('aria-label',name+', '+preference+'. '+(active?T('反转排序','Reverse sort'):T('按此指标从好到坏排序','Sort best to worst by this metric')));
    b.append(badge);
    b.type='button';
    b.onclick=()=>{reverseOrder=active?!reverseOrder:false;metric=i;draw();el('head').querySelectorAll('button')[i].focus();};
    h.append(b);
  });
  if(d.inputColumn)th(T('输入配置','Input configuration'));
  if(d.id==='delta')th(T('95% 置信区间','95% confidence interval'),'num');
  el('head').replaceChildren(head);
  let lastG=null;
  let rows=filtered.flatMap(r=>{const out=[];if(d.groups&&gIdx(r)!==lastG){lastG=gIdx(r);const gt=make('tr','', 'group-row'),gd=make('td',groupLabel(groups[lastG]),'group-cell');gd.colSpan=head.children.length;gt.append(gd);out.push(gt);}
    const tr=make('tr');tr.append(make('td',String(ranks.get(r)),ranks.get(r)===1?'rank winner':'rank'));
    const name=make('th',rowLabel(r[0]),'model');name.scope='row';tr.append(name);
    r[1].forEach((v,i)=>{const td=make('td',fmt(d,v,i),'num'+(i===metric&&ranks.get(r)===1?' winner':''));if(r[2][i])td.append(make('span',r[2][i],'subval'));if((d.id==='sciexam'||d.pm)&&i===0&&r[3])td.append(make('span','± '+r[3]+(d.pmLabel===undefined?' SE':d.pmLabel),'subval'));tr.append(td);});
    if(d.inputColumn)tr.append(make('td',inputLabel(r[5])));
    if(d.id==='delta')tr.append(make('td',r[3],'num'));out.push(tr);return out;});
  if(!rows.length){const tr=make('tr'),td=make('td',T('没有匹配项，换个关键词试试。','No matching results. Try a different search.'),'empty');td.colSpan=head.children.length;tr.append(td);rows=[tr];}
  el('rows').replaceChildren(...rows);
  const c=el('chart');c.replaceChildren();const top=make('div',undefined,'chart-top'), chartRows=make('div',undefined,'bars');
  const chartGroup=groups.findIndex((g,i)=>g.ranked!==false&&filtered.some(r=>gIdx(r)===i));
  const best=sorted.filter(r=>filtered.includes(r)&&gIdx(r)===chartGroup).slice(0,3);
  if(!best.length){c.append(make('div',filtered.length?T('匹配结果不参与排名。','The matching results are unranked.'):T('没有可显示的成绩。','No scores to display.')));return;}
  // A negative CSS width is invalid. Show signed values without bars when
  // the displayed leaders include negatives; do not imply a zero-based scale.
  if(best.some(r=>r[1][metric]<0)){
    top.append(make('span',metrics[metric]+(d.groups?' · '+groupLabel(groups[chartGroup],true):''),'chart-title'));
    c.append(top,chartRows);
    for(const r of best)chartRows.append(make('div',rowLabel(r[0])+' · '+fmt(d,r[1][metric],metric),'bar-value'));
    return;
  }
  const max=scaleEnd(d,metric,Math.max(...best.map(r=>r[1][metric])));
  top.append(make('span',metrics[metric]+' · '+T('前 3 项','Top 3')+(d.groups?' · '+groupLabel(groups[chartGroup],true):''),'chart-title'),make('span','0–'+max+(d.units[metric]==='%'?'%':''),'scale'));c.append(top,chartRows);
  for(const r of best){const line=make('div',undefined,'bar-line'),lbl=make('span',rowLabel(r[0]),'bar-label'),tr=make('div',undefined,'track'),fill=make('div',undefined,'bar-fill');lbl.title=lbl.textContent;fill.style.width=(Math.min(r[1][metric]/max,1)*100)+'%';tr.setAttribute('aria-hidden','true');tr.append(fill);line.append(lbl,tr,make('span',fmt(d,r[1][metric],metric),'bar-value'));chartRows.append(line);}
}
const catalogueButtons=new Map();
const catalogueQuery=el('catalogue-query'), catalogueToggle=el('catalogue-toggle');
const catalogueResults=el('catalogue-results'), catalogueSubject=el('catalogue-subject');
let catalogueMatches=[];
// Match both languages and punctuation variants, including a suite's individual
// children. Do not pool their scores or make extra cards for the same suite.
const searchKey=text=>text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const catalogueIndex=new Map(SCORES.map(board=>{
  const member=suiteMember(board.id);
  const names=[board.id,board.name];
  if(member)names.push(member.suite.id,member.suite.name,...member.label,
    ...member.label.map(label=>member.suite.name+' '+label));
  const fields=[...names,board.category,BENCH_EN[board.id]?.[0],
    ...tagsFor(board).flatMap(key=>[key,...(SUBJECTS[key]||UNCLASSIFIED)])];
  if(member)fields.push(...member.suite.subtitle,...member.group.label);
  return [board.id,{searchable:fields.filter(Boolean).map(searchKey).join(' '),
    exact:new Set(names.map(searchKey))}];
}));
function syncCatalogueSubjects(){
  // Use the same counts and order as the desktop subject chips on small screens.
  catalogueSubject.replaceChildren(...Array.from(el('subject-chips').children,chip=>{
    const option=make('option',chip.textContent);
    option.value=chip.dataset.subject;
    return option;
  }));
  catalogueSubject.value=activeSubject;
}
syncCatalogueSubjects();
catalogueSubject.addEventListener('change',()=>selectSubject(catalogueSubject.value));
for(const board of SCORES){
  const id=suiteCardId(board.id);
  if(catalogueButtons.has(id))continue;
  const suite=suiteMember(board.id)?.suite;
  const button=make('button',suite?.name||board.name,'tab');
  button.type='button';button.dataset.id=id;
  const caption=make('small');
  button.append(caption);
  const entry={button,caption,board,suite};
  button.onclick=()=>{
    if(!entry.selected)return;
    catalogueResults.hidden=true;
    catalogueQuery.value='';
    choose(entry.selected);
    catalogueToggle.focus();
  };
  catalogueButtons.set(id,entry);
  el('tabs').append(button);
}
function refreshCatalogue(){
  const terms=catalogueQuery.value.trim().split(/\s+/).map(searchKey).filter(Boolean);
  const needle=searchKey(catalogueQuery.value);
  const exact=[],partial=[],hidden=[];
  for(const [id,entry] of catalogueButtons){
    const {button,caption,board,suite}=entry;
    const allowed=suite?visibleSuiteBoards(suite):inSubject(board,activeSubject)?[board]:[];
    const matches=allowed.filter(d=>terms.every(term=>catalogueIndex.get(d.id).searchable.includes(term)));
    const exactBoards=needle?matches.filter(d=>catalogueIndex.get(d.id).exact.has(needle)):[];
    const picks=exactBoards.length?exactBoards:matches;
    entry.selected=(suite&&picks.find(d=>d.id===rememberedBoards.get(id)))||picks[0];
    button.hidden=!entry.selected;
    if(button.hidden){hidden.push(entry);continue;}
    (exactBoards.length?exact:partial).push(entry);
    button.setAttribute('aria-pressed',String(id===suiteCardId(view.id)));
    if(!suite)caption.textContent=translated(board,'category');
    else if(matches.length<allowed.length){
      const hit=suiteMember(entry.selected.id);
      caption.textContent=T(...hit.group.label)+' · '+T(...hit.label);
    }else caption.textContent=T(allowed.length+' 个子榜',allowed.length+' sub-benchmarks')+' · '+T(...suite.subtitle);
  }
  catalogueMatches=[...exact,...partial];
  const count=catalogueMatches.length;
  const tabs=el('tabs');
  const ordered=[...catalogueMatches,...hidden].map(entry=>entry.button);
  if(ordered.some((button,i)=>tabs.children[i]!==button))tabs.replaceChildren(...ordered);
  el('hero-catalogue-count').textContent=String(catalogueButtons.size);
  el('hero-score-count').textContent=T('含子榜共 '+SCORES.length+' 个成绩视图',SCORES.length+' score views incl. sub-benchmarks');
  catalogueToggle.setAttribute('aria-expanded',String(!catalogueResults.hidden));
  catalogueToggle.textContent=catalogueResults.hidden?T('浏览 '+count+' 项','Browse '+count):T('收起目录','Close list');
  el('catalogue-count').textContent=count?T(count+' 项基准',count+(count===1?' benchmark':' benchmarks')):T('未找到匹配的基准，请换个关键词或学科。','No matches. Try another name or subject.');
  el('catalogue-clear').hidden=!catalogueQuery.value;
  el('tabs').hidden=!count;
}
function showCatalogue(open){
  catalogueResults.hidden=!open;
  if(!open)catalogueQuery.value='';
  el('tabs').scrollTop=0;
  refreshCatalogue();
}
catalogueToggle.addEventListener('click',()=>showCatalogue(catalogueResults.hidden));
catalogueQuery.addEventListener('input',()=>showCatalogue(true));
el('catalogue-clear').addEventListener('click',()=>{
  catalogueQuery.value='';
  showCatalogue(true);
  catalogueQuery.focus();
});
el('catalogue').addEventListener('keydown',event=>{
  if(event.isComposing)return;
  if(event.key==='Escape'&&!catalogueResults.hidden){
    event.preventDefault();
    showCatalogue(false);
    catalogueToggle.focus();
  }else if(event.target===catalogueQuery&&(event.key==='Enter'||event.key==='ArrowDown')){
    event.preventDefault();
    showCatalogue(true);
    const first=catalogueMatches[0];
    if(event.key==='Enter'&&searchKey(catalogueQuery.value)&&catalogueMatches.length===1){
      first.button.onclick();
    }else if(first){
      // Focus is a suggestion, not a selection; a second Enter activates the focused card.
      first.button.focus();
    }
  }
});
function renderSuiteNav(restoreFocus){
  const nav=el('suite-nav');
  const member=suiteMember(view.id);
  nav.hidden=!member;
  if(!member){nav.replaceChildren();return;}
  const {suite,group}=member;
  const groups=make('div',undefined,'suite-options');
  const children=make('div',undefined,'suite-options suite-children');
  groups.setAttribute('role','group');
  groups.setAttribute('aria-label',T('子榜分组','Sub-benchmark groups'));
  children.setAttribute('role','group');
  children.setAttribute('aria-label',T('子榜','Sub-benchmarks'));
  const allowed=new Set(visibleSuiteBoards(suite).map(board=>board.id));
  function control(label,id,pressed,target,reFocus){
    const button=make('button',label);
    button.type='button';button.dataset.id=id;
    button.setAttribute('aria-pressed',String(pressed));
    button.addEventListener('click',()=>choose(boardById.get(target),true,reFocus));
    return button;
  }
  for(const g of suite.groups){
    const first=g.children.find(([id])=>allowed.has(id));
    if(!first)continue;
    groups.append(control(T(...g.label),g.id,g===group,g===group?view.id:first[0],'group'));
  }
  for(const [id,zh,en] of group.children){
    if(allowed.has(id))children.append(control(T(zh,en),id,id===view.id,id,'child'));
  }
  const label=make('strong',suite.name+' · '+T(allowed.size+' 个子榜',allowed.size+' sub-benchmarks'),'suite-label');
  nav.replaceChildren(label,groups,children);
  if(restoreFocus){
    const controls=restoreFocus==='group'?groups:children;
    const selected=restoreFocus==='group'?group.id:view.id;
    Array.from(controls.children).find(b=>b.dataset.id===selected)?.focus();
  }
}
el('query').addEventListener('input',draw);
el('metric').addEventListener('change',e=>{metric=+e.currentTarget.value;reverseOrder=false;draw();});
el('direction').onclick=()=>{reverseOrder=!reverseOrder;draw();};
function jumpWithinPage(control, section, keepBoard=false){
  el(control).addEventListener('click',event=>{
    if(event.button>0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(keepBoard && location.hash!=='#'+view.id)history.replaceState(null,'','#'+view.id);
    const destination=el(section);
    destination.tabIndex=-1;
    destination.focus({preventScroll:true});
    destination.scrollIntoView({block:'start'});
  });
}
jumpWithinPage('jump-results','track-results',true);
jumpWithinPage('jump-board','board');
jumpWithinPage('jump-overview','overview');
// Benchmark fragments are logical IDs, not DOM anchors. Bring their
// selected panel into view after the matrix above it has finished rendering.
function revealSharedBoard(){
  if(target())el('catalogue').scrollIntoView({block:'start'});
}
addEventListener('load',revealSharedBoard,{once:true});
addEventListener('hashchange',()=>{
  const d=target();
  if(!d)return; // In-page links such as #track-results must not reset the board.
  if(!inSubject(d,activeSubject))selectSubject('all');
  catalogueResults.hidden=true;
  catalogueQuery.value='';
  choose(d,false);
  revealSharedBoard();
});
choose(view,false);

document.addEventListener?.('ai4s-language',()=>{syncCatalogueSubjects();refreshCatalogue();renderSuiteNav();renderBenchProfile();draw();});
document.addEventListener?.('ai4s-subject',()=>{
  catalogueSubject.value=activeSubject;
  el('tabs').scrollTop=0;
  if(!inSubject(view,activeSubject)){
    const suite=suiteMember(view.id)?.suite;
    const first=(suite&&availableBoard(suite))||SCORES.find(d=>inSubject(d,activeSubject));
    if(first){choose(first);return;}
  }
  refreshCatalogue();renderSuiteNav();
});
