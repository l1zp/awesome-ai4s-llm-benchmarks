'use strict';

// Provider means the named model developer, not the author of the harness.
// Deliberately classify conservatively. Preserve the source configuration label.
const overviewReleases = typeof module === 'undefined' ? {findModelRelease,sixMonthsBefore} : require('./releases.js');
const MODEL_PROVIDERS = [
  ['OpenAI', /\b(?:gpt[ ._-]*(?:\d+(?:o)?|oss)|o[134]|chatgpt)(?=$|[^\w])/i],
  ['Anthropic', /\bclaude(?=[ ._-]|\d|$)/i],
  ['Google', /\b(?:gemini|gemma|palm)(?=[ ._-]|\d|$)/i],
  ['Meta', /\b(?:llama(?=[ ._-]|\d|$)|muse[ -]wonder\b)/i],
  ['xAI', /\bgrok(?=[ ._-]|\d|$)/i],
  ['Alibaba', /\b(?:qwen|qwq|qvq)(?=[ ._-]|\d|$)/i],
  ['DeepSeek', /\bdeep[ -]?seek(?=[ ._-]|\d|$)/i],
  ['ByteDance', /\b(?:doubao|seed(?:[ ._-]*\d|[- ]think))\b|\bseed(?=[ ._-]*\d)/i],
  ['Moonshot', /\bkimi(?=[ ._-]|\d|$)/i],
  ['Zhipu', /\b(?:glm|chatglm)(?=[ ._-]|\d|$)/i],
  ['MiniMax', /\bminimax(?=[ ._-]|\d|$)/i],
  ['Mistral AI', /\b(?:mistral|mixtral|pixtral|magistral)(?=[ ._-]|\d|$)/i],
  ['Microsoft', /\bphi[ ._-]*[2345]\b/i],
  ['NVIDIA', /\bnemotron(?=[ ._-]|\d|$)/i],
  ['Baidu', /\b(?:ernie|wenxin)(?=[ ._-]|\d|$)/i],
  ['Tencent', /\b(?:hunyuan(?=[ ._-]|\d|$)|hy4\.1[ -]flash\b)/i],
  ['Ant Group', /\bling[ -]3\.3[ -]flash\b/i],
  ['Thinking Machines Lab', /\binkling 2 small\b/i],
  // Match versioned model names, not the MiMo Code harness.
  ['Xiaomi', /\bmimo[ ._-]*(?:v[ ._-]*\d|(?:(?:vl|audio)[ ._-]+)?\d+(?:\.\d+)?b\b)/i],
  ['Amazon', /\b(?:nova[- ](?:pro|lite|micro|premier|act|\d)|amazon ergo(?=[ ._-]|\d|$))/i],
  ['Cohere', /\bcommand[ ._-]*r(?=[ ._+\-]|$)/i],
  // StepFun names start with Step-N / Step-R1; anchor at the start so a
  // phrase such as "step 2" inside another label is never attributed.
  ['StepFun', /^step[ ._-]*(?:\d|r\d)/i],
];

function modelProvider(label) {
  const matches = MODEL_PROVIDERS.filter(([, re]) => re.test(label.replace(/\bclaude[ _-]+code\b/ig,'')));
  return matches.length === 1 ? matches[0][0] : null;
}

// Use source-specific identities for shorthand. Never infer the developer
// from the harness or replace the display label with a canonical model name.
const SOURCE_MODEL_IDENTITIES = {
  beyonddrc:{"StepFun-5 [max]":"Step-5","Qwen-4-Max [xhigh]":"Qwen4-Max"},
  "alienlab":{"Fable 5.2": "Claude Fable 5.2", "Opus 5.5": "Claude Opus 5.5", "Sonnet 5.5": "Claude Sonnet 5.5"},
  "digitaltycho":{"ChatGPT-6.3-astra + FD-LIJF · max": "GPT-6.3-astra", "fable-5.2 + FD-LIJF · max": "Claude fable-5.2", "ChatGPT-6.2-astra + FD-LIJF · max": "GPT-6.2-astra"},
  "openphysicsfull":{"Fable 5.2 · Claude Code · max": "Claude Fable 5.2", "Opus 5.5 · Claude Code · max": "Claude Opus 5.5", "Sonnet 5.5 · Claude Code · max": "Claude Sonnet 5.5", "Haiku 5.5 · Claude Code · max": "Claude Haiku 5.5", "Hy4 · Claude Code · high": "Hunyuan-4"},
  "openphysicslite":{"Fable 5.2 · Claude Code · max": "Claude Fable 5.2", "Opus 5.5 · Claude Code · max": "Claude Opus 5.5", "Sonnet 5.5 · Claude Code · max": "Claude Sonnet 5.5", "Haiku 5.5 · Claude Code · max": "Claude Haiku 5.5", "Hy4 · Claude Code · high": "Hunyuan-4"},
  "delta":{"HY4 + DSH": "Hunyuan-4"},
  "deltat1":{"Nano-Banana-2.1": "Gemini Nano-Banana-2.1", "Nano-Banana-2": "Gemini Nano-Banana-2"},

  // Table 2 names the second component as a harness, not the model provider.
  eartharena: {"GPT-6-Luna · DeepSeek harness":"GPT-6-Luna","GLM-5.3-Flash · DeepSeek harness":"GLM-5.3-Flash","Qwen3.6-35B-A3B · DeepSeek harness":"Qwen3.6-35B-A3B","Qwen3.8-27B · DeepSeek harness":"Qwen3.8-27B"},
  matquant: {"Claude Code (Opus-5.5 xhigh)":"Claude Opus 5.5","MatQuant (Haiku 5.5)":"Claude Haiku 5.5","MatQuant (Sonnet 5.5)":"Claude Sonnet 5.5"},
  opticslab: {"Hy4-Flash":"Hunyuan-4-Flash"},
  stormdesktrack: {"StormDesk 14B":"Qwen2.5-14B-Instruct","StormDesk 14B · 4-bit AWQ":"Qwen2.5-14B-Instruct","StormDesk 72B":"Qwen2.5-72B-Instruct","StormDesk 72B · 4-bit AWQ":"Qwen2.5-72B-Instruct"},
  stormdeskintensity: {"StormDesk 14B":"Qwen2.5-14B-Instruct","StormDesk 14B · 4-bit AWQ":"Qwen2.5-14B-Instruct","StormDesk 72B":"Qwen2.5-72B-Instruct","StormDesk 72B · 4-bit AWQ":"Qwen2.5-72B-Instruct"},
  // QFT-Bench Tables 3–4 list these labels alongside the Anthropic API names.
  qftbench: {
    'Opus-5.5':'Claude Opus 5.5',
    'Sonnet-5.5':'Claude Sonnet 5.5',
    'Opus-5':'Claude Opus 5',
    'Opus-4.6':'Claude Opus 4.6',
    'Sonnet-5':'Claude Sonnet 5',
    'Haiku-4.5':'Claude Haiku 4.5',
  },
  // PhysDesignBench Table 3 explicitly marks these three models Anthropic.
  physdesign: {
    'Opus 5.5 (Claude Code)':'Claude Opus 5.5',
    'Fable 5.1 (Claude Code)':'Claude Fable 5.1',
    'Sonnet 5.5 (high) (Claude Code)':'Claude Sonnet 5.5',
  },
  herbench: {
    'Opus 5.5 / Claude Code':'Claude Opus 5.5',
    'Haiku 5.5 / Claude Code':'Claude Haiku 5.5',
  },
  stem: {'Hy4 Preview':'Hunyuan-4 Preview'},
  sympybench: {'Anthropic Sonnet-3.7':'Claude 3.7 Sonnet'},
  qcstark: {'Sonnet 5':'Claude Sonnet 5','Opus 4.1':'Claude Opus 4.1'},
  // Issue #12: Science60 Table tab:science60-main and the HyBioBench results
  // tables use the developers' shorthand labels. Map them only for these boards.
  science60: {
    'hy4 (CodeBuddy) · effort: high':'Hunyuan-4',
    'hy4-flash (CodeBuddy) · effort: high':'Hunyuan-4-Flash',
    'ds-v4.1-flash (DSH) · effort: max':'DeepSeek-V4.1-Flash',
  },
  hybiobenche2e: {'Hy4':'Hunyuan-4'},
  hybiobenchspecialized: {'Hy4':'Hunyuan-4'},
};

function buildOverview(boards) {
  const models = new Map();
  const columns = boards.map(board => ({board}));
  for (const {board} of columns) {
    for (const row of board.rows) {
      const name = row[0].normalize('NFKC').trim();
      const aliases = SOURCE_MODEL_IDENTITIES[board.id];
      const identity = aliases && Object.hasOwn(aliases,name) ? aliases[name] : name;
      const provider = modelProvider(identity);
      const cohort = board.groups?.find(g => g.key === row[4]);
      if (!provider || cohort?.ranked === false || /\boracle\b/i.test(name) || !Number.isFinite(row[1][board.metric])) continue;
      const key = provider + ':' + name.toLowerCase().replace(/\s+/g, ' ');
      if (!models.has(key)) models.set(key, {name, provider, release: overviewReleases.findModelRelease(identity), cells: new Map()});
      const cells = models.get(key).cells;
      if (!cells.has(board.id)) cells.set(board.id, []);
      cells.get(board.id).push({row, cohort});
    }
  }
  return {
    columns,
    models: [...models.values()].sort((a, b) => releaseOrder(a,b)),
  };
}

function releaseOrder(a,b) {
  const aDate = a.release?.date || '', bDate = b.release?.date || '';
  return bDate.localeCompare(aDate) || a.name.localeCompare(b.name, 'en');
}
function releaseFilter(model, mode, start, today) {
  const date = model.release?.date;
  if (mode === 'all') return true;
  if (mode === 'unknown') return !date;
  return !!date && date >= start && date <= today;
}

function compactMatrix(candidates, models) {
  const ids = new Set(candidates.map(({board})=>board.id));
  const populated = new Set();
  const retained = models.filter(model=>{
    let hasScore=false;
    for(const [id,entries] of model.cells){
      if(ids.has(id) && entries.length){populated.add(id);hasScore=true;}
    }
    return hasScore;
  });
  return {columns:candidates.filter(({board})=>populated.has(board.id)),models:retained};
}

if (typeof module !== 'undefined') module.exports = {modelProvider, buildOverview, releaseOrder, releaseFilter, compactMatrix};

function mountOverview(boards) {
  const ui = id => document.getElementById('ov-' + id);
  if (!ui('table')) return;
  const node = (tag, value, className) => {
    const e = document.createElement(tag);
    if (value !== undefined) e.textContent = value;
    if (className) e.className = className;
    return e;
  };
  const data = buildOverview(boards);
  const providers = [...new Set(data.models.map(model => model.provider))].sort();
  for (const p of providers) ui('provider').append(new Option(p, p));
  const detail = ui('detail');
  function detailLink(board) {
    const link = node('a', T('打开单项榜单','Open benchmark leaderboard'), 'ov-next');
    link.href = '#' + board.id;
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      choose(board);
      const panel = document.getElementById('track-title');
      panel.tabIndex = -1;
      panel.focus();
      panel.scrollIntoView({block: 'start'});
    });
    return link;
  }
  const expandedSuites=new Set();
  let currentCell=null;
  function explain(board, model, entries, focus=true) {
    currentCell={board,model,entries};
    const h = node('strong', board.name + ' · ' + rowLabel(model.name));
    const list = node('ul');
    for (const {row, cohort} of entries) {
      const value = fmt(board, row[1][board.metric], board.metric);
      list.append(node('li', translated(board,'metrics')[board.metric] + T('：',': ') + value +
        (board.units[board.metric] === '%' ? '' : ' ' + (board.units[board.metric] || '')) +
        ' | ' + rowLabel(row[0]) + (cohort ? ' | ' + groupLabel(cohort) : '') +
        (board.inputColumn && row[5] ? T(' | 输入配置：',' | Input configuration: ') + inputLabel(row[5]) : '')));
    }
    detail.replaceChildren(h, list, detailLink(board));
    detail.hidden = false;
    if(focus){detail.focus({preventScroll: true});detail.scrollIntoView({block: 'nearest'});}
  }
  // Keep a single representation in the DOM, particularly for “All dates”.
  const narrow = globalThis.matchMedia?.('(max-width: 700px)');
  const viewport = ui('window'), list = ui('list');
  let byModel = !!narrow?.matches, explicitView = false;
  function view(compact) {
    byModel = compact;
    ui('matrix').setAttribute('aria-pressed',String(!byModel));
    ui('models').setAttribute('aria-pressed',String(byModel));
    render();
  }
  for (const key of ['matrix', 'models']) {
    ui(key).addEventListener('click', () => {
      explicitView = true;
      if (byModel !== (key === 'models')) view(!byModel);
    });
  }
  narrow?.addEventListener?.('change', () => {
    if (!explicitView) view(narrow.matches);
  });

  function updatePages() {
    const end = viewport.scrollWidth - viewport.clientWidth;
    ui('pages').hidden = viewport.hidden || !(end > 1);
    ui('prev').disabled = viewport.scrollLeft <= 1;
    ui('next').disabled = viewport.scrollLeft >= end - 1;
  }
  viewport.addEventListener('scroll', updatePages, {passive: true});
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updatePages).observe(viewport);
  for (const [key, direction] of [['prev',-1], ['next',1]]) {
    ui(key).addEventListener('click', () => {
      const pin = ui('head').querySelector('.ov-pin');
      viewport.scrollLeft += direction * Math.max(1,viewport.clientWidth - pin.offsetWidth - 12);
    });
  }

  function releaseLink(m) {
    if (!m.release) return node('small',T('发布日期待核实','Release date unverified'));
    const link = node('a',m.release.date,'ov-release');
    link.href = m.release.url;link.target = '_blank';link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label',T(m.name+' 发布于 '+m.release.date+'，查看官方来源',rowLabel(m.name)+' released '+m.release.date+'; official source'));
    return link;
  }
  function scoreButton(board, m, entries) {
    const text = entries.length === 1 ? fmt(board, entries[0].row[1][board.metric], board.metric) : entries.length + T(' 条',' results');
    const button = node('button', text);
    button.type = 'button';
    button.setAttribute('aria-label', board.name + ', ' + rowLabel(m.name) + ', ' + text + T('，查看评测设置',', view evaluation settings'));
    button.addEventListener('click', () => explain(board,m,entries));
    return button;
  }
  // Batches keep the by-model list in the page's own scroll, rather than
  // placing hundreds of expandable rows in a second long scroll area.
  const listPageSize=12;
  let listLimit=listPageSize, listState=null;
  function modelItems(models, groups, covered, opened) {
    const fragment = document.createDocumentFragment();
    let firstHeading;
    for (const m of models) {
      const item = node('details',undefined,'ov-config');
      item.dataset.name = m.name;
      const heading = node('summary');
      firstHeading??=heading;
      const title = node('span');
      const meta = node('span',m.provider+' · ','ov-meta');
      meta.append(releaseLink(m));
      title.append(node('strong',rowLabel(m.name)),meta);
      const count = covered(m);
      heading.append(title,node('span',count+T(' 项',count===1?' benchmark':' benchmarks'),'ov-coverage'));
      item.append(heading);
      function fill() {
        if (!item.open || item.children.length > 1) return;
        const scores = node('ul');
        for (const group of groups) {
          const reported = (group.children || [group]).filter(({board})=>m.cells.has(board.id));
          if (!reported.length) continue;
          if (group.suite) {
            scores.append(node('li',group.suite.name+' · '+reported.length+' / '+group.children.length+T(' 项有成绩',' covered'),'ov-subheading'));
          }
          for (const {board} of reported) {
            const row = node('li',undefined,'ov-result');
            const label = node('div'), link = detailLink(board);
            const member = suiteMember(board.id);
            link.textContent = member ? T(...member.group.label)+' · '+T(...member.label) : board.name;
            label.append(link,node('small',translated(board,'metrics')[board.metric]));
            row.append(label,scoreButton(board,m,m.cells.get(board.id)));
            scores.append(row);
          }
        }
        item.append(scores);
      }
      item.addEventListener('toggle',fill);
      if (opened.has(m.name)) {item.open=true;fill();}
      fragment.append(item);
    }
    return {fragment,firstHeading};
  }
  function listControls(){
    const total=listState.models.length, shown=Math.min(total,listLimit);
    ui('list-footer').hidden=total===0;
    ui('list-count').textContent=T('已显示 '+shown+' / '+total+' 个配置','Showing '+shown+' of '+total+' configurations');
    ui('more').hidden=shown===total;
    const more=Math.min(listPageSize,total-shown);
    ui('more').textContent=T('再显示 '+more+' 个','Show '+more+' more');
  }
  function modelList(models, groups, covered, preserve) {
    const opened=preserve ? new Set(Array.from(list.children).filter(el=>el.open).map(el=>el.dataset.name)) :
      new Set(models.length?[models[0].name]:[]);
    listState={models,groups,covered};
    if(!preserve)listLimit=listPageSize;
    const {fragment}=modelItems(models.slice(0,listLimit),groups,covered,opened);
    list.replaceChildren(fragment);
    listControls();
  }
  ui('more').addEventListener('click',()=>{
    if(!listState)return;
    const {models,groups,covered}=listState;
    const next=models.slice(listLimit,listLimit+listPageSize);
    if(!next.length)return;
    const {fragment,firstHeading}=modelItems(next,groups,covered,new Set());
    list.append(fragment);
    listLimit+=next.length;
    listControls();
    firstHeading?.focus({preventScroll:true});
    firstHeading?.scrollIntoView({block:'nearest'});
  });
  function render(keepDetail=false,focusSuite) {
    const modelQ = ui('model').value.trim().toLowerCase();
    const benchQ = ui('bench').value.trim().toLowerCase();
    const p = ui('provider').value;
    const candidates = data.columns.filter(({board}) => {
      if(!inScoreSubject(board,activeSubject))return false;
      const member=suiteMember(board.id);
      const names=[board.name,board.category,translated(board,'category'),board.id];
      if(member)names.push(member.suite.id,member.suite.name,...member.group.label,...member.label);
      return names.some(s=>s.toLowerCase().includes(benchQ));
    });
    let models = data.models.filter(m => (!p || p === m.provider) && [m.name,rowLabel(m.name)].some(n=>n.toLowerCase().includes(modelQ)));
    models=compactMatrix(candidates,models).models;
    const mode = ui('period').value || 'recent';
    const now = new Date(), today = now.toISOString().slice(0,10);
    const cutoff = overviewReleases.sixMonthsBefore(now);
    const undated = models.filter(m=>!m.release).length;
    const compact=compactMatrix(candidates,models.filter(m=>releaseFilter(m,mode,cutoff,today)).sort(releaseOrder));
    const columns=compact.columns; models=compact.models;
    const bySuite=new Map();
    for(const column of columns){
      const member=suiteMember(column.board.id);
      if(member){
        const {suite}=member;
        if(!bySuite.has(suite.id))bySuite.set(suite.id,new Map());
        bySuite.get(suite.id).set(column.board.id,column);
      }
    }
    const used=new Set(),toggles=new Map();
    const groups=columns.flatMap(column=>{
      const member=suiteMember(column.board.id);
      if(!member)return [column];
      const {suite}=member;
      if(used.has(suite.id))return [];
      used.add(suite.id);
      const matching=bySuite.get(suite.id);
      const children=suiteChildIds(suite).map(id=>matching.get(id)).filter(Boolean);
      return [{
        suite, children,
        expanded:expandedSuites.has(suite.id),
      }];
    });
    function toggle(suite,count,expanded){
      const control=node('button', suite.name+' ('+count+') '+(expanded?'▾':'▸'),'ov-suite-toggle');
      control.type='button';
      control.setAttribute('aria-expanded',String(expanded));
      control.setAttribute('aria-label',expanded?T('收起 '+suite.name,'Collapse '+suite.name):T('展开 '+suite.name+' 的 '+count+' 个子榜','Expand '+suite.name+' ('+count+' sub-benchmarks)'));
      control.addEventListener('click',()=>{
        if(expanded)expandedSuites.delete(suite.id);
        else expandedSuites.add(suite.id);
        render(false,suite.id);
      });
      toggles.set(suite.id,control);
      return control;
    }
    const covered = m => columns.filter(({board}) => m.cells.has(board.id)).length;
    ui('period-note').textContent = mode === 'recent' ?
      T('日期范围：'+cutoff+' 至 '+today+'（UTC）。','Date range: '+cutoff+' to '+today+' (UTC).') +
      (undated ? T(undated+' 个匹配配置日期未核实，可切换「全部」查看。',' '+undated+' matching configurations have unverified dates; choose All dates to see them.') : '') :
      mode === 'unknown' ? T('只显示尚未核实发布日期的配置。','Showing only configurations with unverified release dates.') :
      T('全部配置；日期未核实的配置排在末尾。','All configurations; unverified release dates appear last.');
    const empty = !columns.length || !models.length;
    list.hidden = !byModel || empty;
    viewport.hidden = byModel || empty;
    ui('legend').hidden = viewport.hidden;
    ui('hint').hidden = list.hidden;
    ui('reset').hidden = !modelQ && !benchQ && !p && activeSubject==='all' && mode==='recent';
    if (keepDetail!==true && !focusSuite) {
      list.scrollTop = viewport.scrollTop = viewport.scrollLeft = 0;
    }
    if (byModel) {
      ui('head').replaceChildren();
      ui('body').replaceChildren();
      modelList(models,groups,covered,keepDetail===true);
    } else {
      list.replaceChildren();
      listState=null;
      ui('list-footer').hidden=true;
      const displayed=groups.flatMap(column=>column.expanded?
        column.children.map((child,i)=>({...child,suiteToggle:i===0?column:null})): [column]);
      const h = node('tr');
      const modelHeader = node('th', T('模型 / 报告配置','Model / reported configuration'), 'ov-pin'); modelHeader.scope='col';
      modelHeader.append(node('small',T('模型发布日期 ↓','Model release date ↓')));
      h.append(modelHeader);
      for (const {board,suite,children,suiteToggle} of displayed) {
        const th = node('th'); th.scope = 'col';
        if(suite){
          th.dataset.board=suite.id;
          th.append(toggle(suite,children.length,false),node('small',T('仅显示覆盖数','Coverage only')));
          h.append(th);
          continue;
        }
        th.dataset.board=board.id;
        if(suiteToggle)th.append(toggle(suiteToggle.suite,suiteToggle.children.length,true));
        const title = detailLink(board);
        const member=suiteMember(board.id);
        title.textContent=member? T(...member.group.label)+' · '+T(...member.label):board.name;
        th.append(title, node('small', translated(board,'metrics')[board.metric]));
        th.title = translated(board,'scope');
        h.append(th);
      }
      ui('head').replaceChildren(h);
      const fragment = document.createDocumentFragment();
      for (const m of models) {
        const tr = node('tr');
        const name = node('th', rowLabel(m.name), 'ov-pin');name.scope='row';
        name.append(node('small', m.provider + ' · ' + covered(m) + T(' 项',' benchmarks')));
        name.append(releaseLink(m));
        tr.append(name);
        for (const {board,suite,children} of displayed) {
          if(suite){
            const count=children.filter(child=>m.cells.has(child.board.id)).length;
            const coverage=node('td',count?count+' / '+children.length:'·','ov-suite-cell');
            coverage.setAttribute('aria-label',T(count+' / '+children.length+' 个子榜有成绩，不是总分',count+' of '+children.length+' sub-benchmarks have scores; not an aggregate score'));
            tr.append(coverage);
            continue;
          }
          const entries = m.cells.get(board.id);
          const td = node('td', undefined, entries ? 'ov-hit' : 'ov-missing');
          if (entries) {
            td.append(scoreButton(board,m,entries));
          } else {
            td.textContent = '·';
            td.setAttribute('aria-label', T('未收录该配置的可比成绩','No comparable score listed for this configuration'));
          }
          tr.append(td);
        }
        fragment.append(tr);
      }
      ui('body').replaceChildren(fragment);
      if(focusSuite)toggles.get(focusSuite)?.focus();
    }
    updatePages();
    if(keepDetail===true && currentCell){const {board,model,entries}=currentCell;explain(board,model,entries,false);}
    else { detail.hidden = true;currentCell=null; }
    const hiddenColumns=candidates.length-columns.length;
    const recentHint = mode==='recent' && hiddenColumns && !models.length ? T('可切换「全部」查看其他日期的成绩。',' Try All dates to include older and undated results.') : '';
    const hiddenNote=hiddenColumns?T('，已隐藏 '+hiddenColumns+' 套无成绩基准',', '+hiddenColumns+' empty benchmarks hidden'):'';
    const summary=T('显示 '+models.length+' 个配置','Showing '+models.length+' configurations')+' · '+
      T(columns.length+' / '+candidates.length+' 个成绩视图有收录分数',columns.length+' / '+candidates.length+' score views with reported scores')+hiddenNote;
    ui('count').textContent = !candidates.length ? T('没有匹配的基准。','No matching benchmarks.') :
      !models.length ? T('这组筛选下没有可显示的成绩。','No scores match these filters.')+recentHint :
      summary+recentHint;
  }
  for (const key of ['model','bench','provider','period']) ui(key).addEventListener(key==='model'||key==='bench'?'input':'change',render);
  document.addEventListener?.('ai4s-language',()=>render(true));
  document.addEventListener?.('ai4s-subject',()=>render());
  ui('reset').addEventListener('click', () => {
    for (const key of ['model', 'bench', 'provider']) ui(key).value='';
    ui('period').value = 'recent';
    if (activeSubject==='all') render();
    else selectSubject('all');
    ui('model').focus();
  });
  view(byModel);
}
if (typeof document !== 'undefined' && typeof SCORES !== 'undefined') mountOverview(SCORES);
