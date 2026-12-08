'use strict';
const el=id=>document.getElementById(id);
const make=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const target=()=>SCORES.find(d=>d.id===location.hash.slice(1))||SCORES[4];
let view=target(), metric=view.metric, asc=false;
const zh={Biology:'生物学',Chemistry:'化学',Physics:'物理学',Astronomy:'天文学','Earth science':'地球科学',Engineering:'工程'};
const fmt=(d,v,m)=>(d.approx?'≈':'')+v.toFixed(d.dec?d.dec[m]:d.id==='stem'?3:d.id==='rxn'?2:1)+(d.units[m]==='%'?'%':'');
const scaleEnd=(d,m,max)=>d.scale&&d.scale[m]?d.scale[m]:/^\/ \d+$/.test(d.units[m])&&+d.units[m].slice(2)<=10?+d.units[m].slice(2):d.id==='stem'?4:d.id==='rxn'?Math.ceil(max/5)*5||5:Math.ceil(max/20)*20||20;
function choose(d,updateHash=true){
  view=d;metric=d.metric;asc=false;el('query').value='';
  if(updateHash)history.replaceState(null,'','#'+d.id);
  for(const btn of el('tabs').children)btn.setAttribute('aria-pressed',String(btn.dataset.id===d.id));
  el('track-title').textContent=d.name;el('track-scope').textContent=d.scope;
  const s=el('source');s.href=d.url;s.textContent='官方来源';s.title=d.source;
  el('note').textContent=d.note;
  el('metric').replaceChildren(...d.metrics.map((label,i)=>{const n=make('option',label);n.value=i;return n;}));
  draw();
}
function draw(){
  const d=view,q=el('query').value.trim().toLowerCase();
  const low=!!(d.lower&&d.lower[metric]);
  const sorted=[...d.rows].sort((a,b)=>low?a[1][metric]-b[1][metric]:b[1][metric]-a[1][metric]);
  const ranks=new Map(sorted.map((r,i)=>[r,1+sorted.findIndex(o=>o[1][metric]===r[1][metric])]));
  let filtered=sorted.filter(r=>!q||[r[0],zh[r[0]],...r[2]].filter(Boolean).some(s=>s.toLowerCase().includes(q)));
  if(asc)filtered=[...filtered].reverse();
  el('metric').value=metric;el('direction').textContent=(asc!==low)?'分数从低到高':'分数从高到低';el('count').textContent='显示 '+filtered.length+' / '+d.rows.length+' 项';
  const head=make('tr');const th=(x,c)=>{let n=make('th',x,c);n.scope='col';head.append(n);return n;};
  if(d.id!=='stem')th('名次');
  th(d.id==='stem'?'学科':'模型'+(d.id==='delta'?' + 框架':''));
  d.metrics.forEach((name,i)=>{const h=th(undefined,'num');if(i===metric)h.setAttribute('aria-sort',asc?'ascending':'descending');const b=make('button',name+(i===metric?(asc?' ↑':' ↓'):''));b.type='button';b.onclick=()=>{asc=i===metric?!asc:false;metric=i;draw();el('head').querySelectorAll('button')[i].focus();};h.append(b);});
  if(d.id==='delta')th('95% 置信区间','num');
  el('head').replaceChildren(head);
  let rows=filtered.map(r=>{const tr=make('tr');if(d.id!=='stem')tr.append(make('td',String(ranks.get(r)),ranks.get(r)===1?'rank winner':'rank'));
    const name=make('th',zh[r[0]]||r[0],'model');name.scope='row';tr.append(name);
    r[1].forEach((v,i)=>{const td=make('td',fmt(d,v,i),'num'+(i===metric&&ranks.get(r)===1?' winner':''));if(r[2][i])td.append(make('span',r[2][i],'subval'));if((d.id==='sciexam'||d.pm)&&i===0&&r[3])td.append(make('span','± '+r[3]+(d.pmLabel===undefined?' SE':d.pmLabel),'subval'));tr.append(td);});
    if(d.id==='delta')tr.append(make('td',r[3],'num'));return tr;});
  if(!rows.length){const tr=make('tr'),td=make('td','没有匹配项，换个关键词试试。','empty');td.colSpan=head.children.length;tr.append(td);rows=[tr];}
  el('rows').replaceChildren(...rows);
  const c=el('chart');c.replaceChildren();const top=make('div',undefined,'chart-top'), chartRows=make('div',undefined,'bars');
  const best=sorted.filter(r=>filtered.includes(r)).slice(0,3);
  if(!best.length){c.append(make('div','没有可显示的成绩。'));return;}
  const max=scaleEnd(d,metric,Math.max(...best.map(r=>r[1][metric])));
  top.append(make('span',d.metrics[metric]+' · '+(d.id==='stem'?'前三学科':'前 3 项'),'chart-title'),make('span','0–'+max+(d.units[metric]==='%'?'%':''),'scale'));c.append(top,chartRows);
  for(const r of best){const line=make('div',undefined,'bar-line'),lbl=make('span',zh[r[0]]||r[0],'bar-label'),tr=make('div',undefined,'track'),fill=make('div',undefined,'bar-fill');lbl.title=lbl.textContent;fill.style.width=(Math.min(r[1][metric]/max,1)*100)+'%';tr.setAttribute('aria-hidden','true');tr.append(fill);line.append(lbl,tr,make('span',fmt(d,r[1][metric],metric),'bar-value'));chartRows.append(line);}
}
for(const d of SCORES){const b=make('button',d.name,'tab');b.type='button';b.dataset.id=d.id;b.append(make('small',d.category));b.onclick=()=>choose(d);el('tabs').append(b);}
el('query').addEventListener('input',draw);el('metric').addEventListener('change',e=>{metric=+e.currentTarget.value;asc=false;draw();});el('direction').onclick=()=>{asc=!asc;draw();};addEventListener('hashchange',()=>choose(target(),false));choose(view,false);
