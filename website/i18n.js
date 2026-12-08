'use strict';
const languageKey = 'ai4s-language';
function initialLanguage() {
  const requested = new URLSearchParams(location.search || '').get('lang');
  if (requested === 'en' || requested === 'zh') return requested;
  try { return localStorage.getItem(languageKey) === 'en' ? 'en' : 'zh'; }
  catch { return 'zh'; }
}
let language = initialLanguage();
const T = (zh,en) => language === 'en' ? en : zh;
const translated = (board, field) => {
  const ix = {category:0,scope:1,metrics:2,note:3}[field];
  const copy = language === 'en' ? BENCH_EN[board.id]?.[ix] : null;
  return copy == null ? board[field] : field === 'metrics' ? copy.split('|') : copy;
};
const localizedProfile = d => {
  const p = BENCH_DETAILS[d.id];
  return (language === 'en' ? p?.en : p) || {};
};
const EN_GROUPS = {
  agent:['Autonomous research agents (base model in parentheses)','Autonomous research agents'],
  harness:['Models evaluated with ResearchHarness','ResearchHarness models'],
  std:['Standard configurations (no Oracle feedback)','Standard configurations'],
  oracle:['Reflexion (Oracle): receives official HMS after each trial; unranked','Oracle reference'],
};
function groupLabel(group,short=false) {
  return T((short && group.short) || group.label,EN_GROUPS[group.key]?.[+short] || (short ? group.enShort || group.en : group.en) || ((short && group.short) || group.label));
}
function rowLabel(name) {
  if (language === 'zh') return zh[name] || name;
  return name.replaceAll('全部题','All questions').replaceAll('纯文本子集','Text-only subset').replaceAll('微调','fine-tuned')
    .replace(/\s*[（(]纯文本[）)]/g,' (text-only)').replace(/\s*[（(]图像描述 \+ LLM[）)]/g,' (image captions + LLM)').replace(/\s*[（(]代码辅助[）)]/g,' (code-assisted)').replace(/（CoT）/g,' (CoT)').replace(/\s*[（(]完整观测[）)]/g,' (full table)').replace(/\s*[（(]5-shot[）)]/g,' (5-shot)').replace(/\s*[（(]开放题[）)]/g,' (open-ended)').replace(/\s*[（(]多模态[）)]/g,' (multimodal)');
}
const staticTranslations = new WeakMap();
function applyLanguage() {
  document.documentElement?.setAttribute('lang',T('zh-CN','en'));
  document.title = T('AI4S 科研智能体榜单','AI4S Leaderboard');
  document.querySelectorAll?.('[data-en], [data-en-placeholder], [data-en-aria], [data-en-content]').forEach(node => {
    const attrs = [['en',null],['enPlaceholder','placeholder'],['enAria','aria-label'],['enContent','content']];
    if (!staticTranslations.has(node)) staticTranslations.set(node,new Map(attrs.filter(([key])=>node.dataset[key]!=null)
      .map(([key,attr])=>[key,attr?node.getAttribute(attr):node.textContent])));
    for (const [key,attr] of attrs) {
      const original = staticTranslations.get(node);
      if (!original.has(key)) continue;
      const value=T(original.get(key),node.dataset[key]);
      if (attr) node.setAttribute(attr,value); else node.textContent=value;
    }
  });
  for (const code of ['zh','en']) document.getElementById('lang-'+code)?.setAttribute('aria-pressed',String(code===language));
}
function setLanguage(value) {
  if (value!=='zh' && value!=='en') return;
  language=value;
  try { localStorage.setItem(languageKey,value); } catch {}
  // Keep an explicitly shared language override coherent after switching.
  try {
    const url=new URL(location.href);
    if (url.searchParams.has('lang')) {url.searchParams.set('lang',value);history.replaceState(null,'',url.href);}
  } catch {}
  applyLanguage();
  document.dispatchEvent?.(new Event('ai4s-language'));
}
applyLanguage();
for (const code of ['zh','en']) document.getElementById('lang-'+code)?.addEventListener('click',()=>setLanguage(code));
