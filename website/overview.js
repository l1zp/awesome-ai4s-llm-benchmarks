'use strict';

// Provider means the named model developer, not the author of the harness.
// Deliberately classify conservatively. Preserve the source configuration label.
const MODEL_PROVIDERS = [
  ['OpenAI', /\b(?:gpt[ ._-]*(?:\d+(?:o)?|oss)|o[134]|chatgpt)(?=$|[^\w])/i],
  ['Anthropic', /\bclaude(?=[ ._-]|\d|$)/i],
  ['Google', /\b(?:gemini|gemma|palm)(?=[ ._-]|\d|$)/i],
  ['Meta', /\bllama(?=[ ._-]|\d|$)/i],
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
  ['Tencent', /\bhunyuan(?=[ ._-]|\d|$)/i],
  ['Amazon', /\bnova[- ](?:pro|lite|micro|premier|act|\d)/i],
  ['Cohere', /\bcommand[ ._-]*r(?=[ ._+\-]|$)/i],
];

function modelProvider(label) {
  const matches = MODEL_PROVIDERS.filter(([, re]) => re.test(label));
  return matches.length === 1 ? matches[0][0] : null;
}

function buildOverview(boards) {
  const models = new Map();
  const columns = boards.map(board => ({
    board,
    noteOnly: board.id === 'stem' ? '只公布各学科领先者，未发布可直接横比的模型整表' : '',
  }));
  for (const {board, noteOnly} of columns) {
    if (noteOnly) continue;
    for (const row of board.rows) {
      const name = row[0].normalize('NFKC').trim();
      const provider = modelProvider(name);
      const cohort = board.groups?.find(g => g.key === row[4]);
      if (!provider || cohort?.ranked === false || /\boracle\b/i.test(name) || !Number.isFinite(row[1][board.metric])) continue;
      const key = provider + ':' + name.toLowerCase().replace(/\s+/g, ' ');
      if (!models.has(key)) models.set(key, {name, provider, cells: new Map()});
      const cells = models.get(key).cells;
      if (!cells.has(board.id)) cells.set(board.id, []);
      cells.get(board.id).push({row, cohort});
    }
  }
  return {
    columns,
    models: [...models.values()].sort((a, b) => b.cells.size - a.cells.size || a.name.localeCompare(b.name, 'en')),
  };
}

if (typeof module !== 'undefined') module.exports = {modelProvider, buildOverview};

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
    const link = node('a', '打开单项榜单', 'ov-next');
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
  function explain(board, model, entries) {
    const h = node('strong', board.name + ' · ' + model.name);
    const list = node('ul');
    for (const {row, cohort} of entries) {
      const value = fmt(board, row[1][board.metric], board.metric);
      list.append(node('li', board.metrics[board.metric] + '：' + value +
        (board.units[board.metric] === '%' ? '' : ' ' + (board.units[board.metric] || '')) +
        ' ｜ ' + row[0] + (cohort ? ' ｜ ' + cohort.label : '')));
    }
    detail.replaceChildren(h, list, detailLink(board));
    detail.hidden = false;
    detail.focus({preventScroll: true});
    detail.scrollIntoView({block: 'nearest'});
  }
  function render() {
    const modelQ = ui('model').value.trim().toLowerCase();
    const benchQ = ui('bench').value.trim().toLowerCase();
    const p = ui('provider').value;
    const columns = data.columns.filter(({board}) => [board.name, board.category, board.id].some(s => s.toLowerCase().includes(benchQ)));
    let models = data.models.filter(m => (!p || p === m.provider) && m.name.toLowerCase().includes(modelQ));
    const covered = m => columns.filter(({board}) => m.cells.has(board.id)).length;
    if (benchQ) models = models.filter(m => covered(m));
    models.sort((a,b) => covered(b) - covered(a) || a.name.localeCompare(b.name,'en'));
    const total = models.length;
    if (!ui('all').checked && !p && !modelQ) {
      const picked = new Map();
      models = models.filter(m => {
        const count = picked.get(m.provider) || 0;
        if (count >= 2) return false;
        picked.set(m.provider, count + 1);
        return true;
      });
    }
    const h = node('tr');
    const modelHeader = node('th', '模型 / 报告配置', 'ov-pin'); modelHeader.scope='col';
    h.append(modelHeader);
    for (const {board,noteOnly} of columns) {
      const th = node('th'); th.scope = 'col';
      const title = detailLink(board); title.textContent = board.name;
      th.append(title, node('small', noteOnly ? '无整表' : board.metrics[board.metric]));
      th.title = noteOnly || board.scope;
      h.append(th);
    }
    ui('head').replaceChildren(h);
    const fragment = document.createDocumentFragment();
    for (const m of models) {
      const tr = node('tr');
      const name = node('th', m.name, 'ov-pin');name.scope='row';
      name.append(node('small', m.provider + ' · ' + covered(m) + ' 项'));
      tr.append(name);
      for (const {board,noteOnly} of columns) {
        const entries = m.cells.get(board.id);
        const td = node('td', undefined, entries ? 'ov-hit' : 'ov-missing');
        if (entries) {
          const text = entries.length === 1 ? fmt(board, entries[0].row[1][board.metric], board.metric) : entries.length + ' 条';
          const button = node('button', text);
          button.type = 'button';
          button.setAttribute('aria-label', board.name + '，' + m.name + '，' + text + '，查看评测设置');
          button.addEventListener('click', () => explain(board,m,entries));
          td.append(button);
        } else {
          td.textContent = '·';
          td.setAttribute('aria-label', noteOnly || '未收录该配置的可比成绩');
        }
        tr.append(td);
      }
      fragment.append(tr);
    }
    ui('body').replaceChildren(fragment);
    ui('window').hidden = !columns.length || !models.length;
    detail.hidden = true;
    ui('count').textContent = !columns.length ? '没有匹配的基准。' : !models.length ? '这组筛选没有可展示的模型成绩。' :
      '显示 ' + models.length + ' / ' + total + ' 个匹配配置 · ' + columns.length + ' / ' + data.columns.length + ' 套基准';
  }
  for (const key of ['model','bench','provider','all']) ui(key).addEventListener(key==='model'||key==='bench'?'input':'change',render);
  render();
}
if (typeof document !== 'undefined' && typeof SCORES !== 'undefined') mountOverview(SCORES);
