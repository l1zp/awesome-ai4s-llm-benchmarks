'use strict';
const el=id=>document.getElementById(id);
const make=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const target=()=>SCORES.find(d=>d.id===location.hash.slice(1))||SCORES[4];
let view=target(), metric=view.metric, asc=false;
const zh={Biology:'生物学',Chemistry:'化学',Physics:'物理学',Astronomy:'天文学','Earth science':'地球科学',Engineering:'工程'};
const isApprox=(d,m)=>Array.isArray(d.approx)?!!d.approx[m]:!!d.approx;
const fmt=(d,v,m)=>(isApprox(d,m)?'≈':'')+v.toFixed(d.dec?d.dec[m]:d.id==='stem'?3:d.id==='rxn'?2:1)+(d.units[m]==='%'?'%':'');
const scaleEnd=(d,m,max)=>d.scale&&d.scale[m]?d.scale[m]:/^\/ \d+$/.test(d.units[m])&&+d.units[m].slice(2)<=10?+d.units[m].slice(2):d.id==='stem'?4:d.id==='rxn'?Math.ceil(max/5)*5||5:Math.ceil(max/20)*20||20;
function choose(d,updateHash=true){
  view=d;metric=d.metric;asc=false;el('query').value='';
  if(updateHash)history.replaceState(null,'','#'+d.id);
  for(const btn of el('tabs').children)btn.setAttribute('aria-pressed',String(btn.dataset.id===d.id));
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
  el('metric').replaceChildren(...translated(d,'metrics').map((label,i)=>{const n=make('option',label);n.value=i;return n;}));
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
  el('bench-metric').textContent=T('所选指标：','Selected metric: ')+metrics[metric]+(unit?' · '+unit:'');
  const low=!!(d.lower&&d.lower[metric]);
  const ascending=asc!==low;
  const tie=d.tie?d.tie[metric]:null;
  const groups=d.groups||[{key:undefined}];
  const gIdx=r=>Math.max(0,groups.findIndex(g=>g.key===r[4]));
  const cmp=(a,b)=>(gIdx(a)-gIdx(b))||(low?a[1][metric]-b[1][metric]:b[1][metric]-a[1][metric])||(tie!=null?b[1][tie]-a[1][tie]:0);
  const same=(a,b)=>gIdx(a)===gIdx(b)&&a[1][metric]===b[1][metric]&&(tie==null||a[1][tie]===b[1][tie]);
  const sorted=[...d.rows].sort(cmp);
  const ranks=new Map(sorted.map(r=>{const g=groups[gIdx(r)];if(g.ranked===false)return [r,'—'];const inG=sorted.filter(o=>gIdx(o)===gIdx(r));return [r,1+inG.findIndex(o=>same(o,r))];}));
  let filtered=sorted.filter(r=>!q||[r[0],rowLabel(r[0]),zh[r[0]],...r[2]].filter(Boolean).some(s=>s.toLowerCase().includes(q)));
  if(asc)filtered=[...filtered].sort((a,b)=>(gIdx(a)-gIdx(b))||-cmp(a,b));
  el('metric').value=metric;el('direction').textContent=ascending?T('分数从低到高','Score: low to high'):T('分数从高到低','Score: high to low');el('count').textContent=T('显示 ','Showing ')+filtered.length+' / '+d.rows.length+T(' 项',' entries');
  const head=make('tr');const th=(x,c)=>{let n=make('th',x,c);n.scope='col';head.append(n);return n;};
  if(d.id!=='stem')th(T('名次','Rank'));
  th(d.id==='stem'?T('学科','Discipline'):T('模型','Model')+(d.id==='delta'?T(' + 框架',' + harness'):''));
  metrics.forEach((name,i)=>{const h=th(undefined,'num');if(i===metric)h.setAttribute('aria-sort',ascending?'ascending':'descending');const b=make('button',name+(i===metric?(ascending?' ↑':' ↓'):''));b.type='button';b.onclick=()=>{asc=i===metric?!asc:false;metric=i;draw();el('head').querySelectorAll('button')[i].focus();};h.append(b);});
  if(d.inputColumn)th(T('输入配置','Input configuration'));
  if(d.id==='delta')th(T('95% 置信区间','95% confidence interval'),'num');
  el('head').replaceChildren(head);
  let lastG=null;
  let rows=filtered.flatMap(r=>{const out=[];if(d.groups&&gIdx(r)!==lastG){lastG=gIdx(r);const gt=make('tr','', 'group-row'),gd=make('td',groupLabel(groups[lastG]),'group-cell');gd.colSpan=head.children.length;gt.append(gd);out.push(gt);}
    const tr=make('tr');if(d.id!=='stem')tr.append(make('td',String(ranks.get(r)),ranks.get(r)===1?'rank winner':'rank'));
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
  const max=scaleEnd(d,metric,Math.max(...best.map(r=>r[1][metric])));
  top.append(make('span',metrics[metric]+' · '+(d.id==='stem'?T('前三学科','Top 3 disciplines'):T('前 3 项','Top 3'))+(d.groups?' · '+groupLabel(groups[chartGroup],true):''),'chart-title'),make('span','0–'+max+(d.units[metric]==='%'?'%':''),'scale'));c.append(top,chartRows);
  for(const r of best){const line=make('div',undefined,'bar-line'),lbl=make('span',rowLabel(r[0]),'bar-label'),tr=make('div',undefined,'track'),fill=make('div',undefined,'bar-fill');lbl.title=lbl.textContent;fill.style.width=(Math.min(r[1][metric]/max,1)*100)+'%';tr.setAttribute('aria-hidden','true');tr.append(fill);line.append(lbl,tr,make('span',fmt(d,r[1][metric],metric),'bar-value'));chartRows.append(line);}
}
const categoryLabels=new Map();
for(const d of SCORES){const b=make('button',d.name,'tab');b.type='button';b.dataset.id=d.id;const chip=make('small',translated(d,'category'));categoryLabels.set(d,chip);b.append(chip);b.onclick=e=>{choose(d);if(e?.detail>0){const profile=el('track-title');if(profile.getBoundingClientRect().bottom>window.innerHeight)profile.scrollIntoView({block:'start'});}};el('tabs').append(b);}
el('query').addEventListener('input',draw);el('metric').addEventListener('change',e=>{metric=+e.currentTarget.value;asc=false;draw();});el('direction').onclick=()=>{asc=!asc;draw();};addEventListener('hashchange',()=>{const d=target();if(!inSubject(d,activeSubject))selectSubject('all');choose(d,false);});choose(view,false);

document.addEventListener?.('ai4s-language',()=>{for(const [d,chip] of categoryLabels)chip.textContent=translated(d,'category');renderBenchProfile();draw();});

document.addEventListener?.('ai4s-subject',()=>{
  for(const btn of el('tabs').children) btn.hidden=!inSubject(SCORES.find(d=>d.id===btn.dataset.id),activeSubject);
  if(!inSubject(view,activeSubject)){
    const first=SCORES.find(d=>inSubject(d,activeSubject));
    if(first)choose(first);
  }
});
