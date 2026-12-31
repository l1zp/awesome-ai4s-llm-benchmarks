'use strict';

// First verified public model release (including a public preview), not a
// benchmark date or a later rollout. Date is UTC ISO calendar day. Aliases are
// normalized names, not broad model families: a renamed model needs evidence.
const MODEL_RELEASES = [
  ['2026-12-26','https://developer.ant-ling.com/en/docs/getting-started/changelog','ling 3.3 flash'],
  ['2026-12-24','https://github.com/Tencent-Hunyuan/Hy4.1-flash','hy4.1 flash'],
  ['2026-11-05','https://thinkingmachines.ai/model-card/inkling-2-small/','inkling 2 small'],

  ['2026-12-21','https://www.kimi.com/code/docs/en/kimi-code/whats-new.html','kimi k3.2 flash'],
  ['2026-12-18','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/','gemini helium'],
  ['2026-12-14','https://api-docs.deepseek.com/news/news261214/','deepseek v4.1 flash 1214'],
  ['2026-12-01','https://aws.amazon.com/cn/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/','amazon ergo 1.0'],
  ['2026-11-23','https://z.ai/blog/glm-5.4?lang=en','glm 5.4'],
  ['2026-09-27','https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD','mimo v2.6 flash mopd'],

  ['2026-12-21','https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6','claude opus 5.6','claude sonnet 5.6'],
  ['2026-12-17','https://mistral.ai/news/mistral-5/','mistral 5 flash'],

  ['2026-12-03','https://platform.minimax.io/docs/release-notes/models','minimax m4'],
  ['2026-12-01','https://www.stepfun.com/news/step-5','step 5'],
  ['2026-11-18','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/','gemini 4 neon'],
  ['2026-12-11','https://help.openai.com/en/articles/9624314-model-release-notes','gpt 6.3 astra'],
  ['2026-11-17','https://openai.com/index/introducing-gpt-6-2-astra-sol/','gpt 6.2 astra','gpt 6.2 sol'],
  ['2026-11-16','https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/','hy4 flash','hunyuan 4 flash'],
  ['2026-11-16','https://docs.qwencloud.com/developer-guides/getting-started/latest-model?date=2026-11-16','qwen4 max','qwen 4 max'],
  ['2026-11-12','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/','gemini 4 hydrogen'],
  ['2026-11-09','https://www.anthropic.com/claude-fable-and-mythos-5-2','claude fable 5.2','claude mythos 5.2'],
  ['2026-11-04','https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/','hy4','hunyuan 4'],
  ['2026-10-28','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/','gemini 4 carbon'],
  ['2026-10-23','https://www.kimi.com/code/docs/en/kimi-code/whats-new.html','kimi k3.1 pro'],
  ['2026-10-13','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/','gemini 4 argon'],
  ['2026-10-12','https://research.meta.ai/blog/muse-wonder','muse wonder','muse wonder full'],
  ['2026-10-07','https://www.anthropic.com/news/models','claude haiku 5.5'],
  ['2026-09-29','https://openai.com/index/introducing-gpt-6-sol-and-luna/','gpt 6.1 sol','gpt 6 1 sol'],
  ['2026-09-28','https://www.anthropic.com/news/models','claude sonnet 5.5','claude sonnet 5 5'],
  ['2026-09-22','https://www.anthropic.com/claude-opus-5-5','claude opus 5.5','claude opus 5 5'],
  ['2026-09-22','https://openai.com/index/introducing-gpt-6-sol-and-luna/','gpt 6 sol','gpt 6 luna'],
  ['2026-09-21','https://x.ai/news/grok-4-7','grok 4.7','grok 4 7'],
  ['2026-09-15','https://www.anthropic.com/news/models','claude fable 5.1','claude fable 5 1','claude mythos 5.1'],
  ['2026-09-10','https://api-docs.deepseek.com/news/news260910/','deepseek v4.1 flash'],
  ['2026-09-03','https://openai.com/index/gpt-6-astra/','gpt 6 astra'],
  ['2026-08-28','https://huggingface.co/zai-org/GLM-5.3/blob/7cda81930d6e4cef42f48555de830aa32ecdde28/README.md','glm 5.3'],
  ['2026-08-26','https://z.ai/blog/glm-5.3-flash','glm 5.3 flash'],
  ['2026-08-26','https://github.com/QwenLM/Qwen3.8-Flash-Next/blob/a2d8b7b6ebc9/README.md','qwen3.8 flash next','qwen 3.8 flash next'],
  ['2026-08-14','https://github.com/QwenLM/Qwen3.8/blob/2ea10dc72582/README.md','qwen3.8 27b','qwen 3.8 27b'],
  ['2026-08-11','https://developer.nvidia.com/blog/nvidia-nemotron-3-5-lightning-delivers-fast-accurate-specialized-task-execution-for-long-running-agents/','nemotron 3.5 lightning'],
  ['2026-08-03','https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen3-8-max','qwen3.8 max','qwen 3.8 max'],
  ['2026-07-31','https://www.minimax.io/blog/minimax-h3','minimax h3'],
  ['2026-07-24','https://www.anthropic.com/news/models','claude opus 5'],
  ['2026-07-21','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/','gemini 3.6 flash'],
  ['2026-07-16','https://www.kimi.com/en/help/agent/agent-overview','kimi k3'],
  ['2026-06-30','https://www.anthropic.com/news/claude-sonnet-5','claude sonnet 5'],
  ['2026-06-26','https://openai.com/index/previewing-gpt-5-6-sol/','gpt 5.6 sol','gpt 5 6 sol'],
  ['2026-06-23','https://seed.bytedance.com/en/blog/seed2-1-officially-released-advancing-ai-productivity','seed2.1 pro','seed 2.1 pro','doubao seed2.1 pro','doubao seed 2.1 pro','seed2.1 turbo','seed 2.1 turbo','doubao seed2.1 turbo','doubao seed 2.1 turbo'],
  ['2026-06-09','https://www.anthropic.com/news/models','claude fable 5','claude mythos 5'],
  ['2026-06-01','https://www.minimax.io/blog/minimax-m3','minimax m3'],
  ['2026-05-28','https://www.anthropic.com/news/models','claude opus 4.8'],
  ['2026-05-19','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/','gemini 3.5 flash'],
  ['2026-04-24','https://api-docs.deepseek.com/news/news260424/','deepseek v4 pro','deepseek v4 flash'],
  ['2026-04-23','https://openai.com/index/introducing-gpt-5-5/','gpt 5.5','gpt 5.5 pro'],
  ['2026-04-22','https://github.com/QwenLM/Qwen3.6/blob/0886e34d/README.md','qwen3.6 27b','qwen 3.6 27b'],
  ['2026-04-16','https://github.com/QwenLM/Qwen3.6/blob/0886e34d/README.md','qwen3.6 35b a3b','qwen 3.6 35b a3b'],
  ['2026-03-02','https://github.com/QwenLM/Qwen3.6/blob/0886e34d/README.md','qwen3.5 9b','qwen 3.5 9b'],
  ['2026-02-19','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/','gemini 3.1 pro'],
  ['2026-02-05','https://www.anthropic.com/news/claude-opus-4-6','claude opus 4.6','claude opus 4 6'],
  ['2025-12-02','https://docs.mistral.ai/resources/release-notes/2025-12-02-mistral-large-3-and-ministral-3-release','mistral large 3'],
  ['2025-10-21','https://github.com/QwenLM/Qwen3-VL/blob/96588727e44c/README.md','qwen3 vl 32b'],
  ['2025-10-15','https://github.com/QwenLM/Qwen3-VL/blob/96588727e44c/README.md','qwen3 vl 8b'],
  ['2025-10-15','https://www.anthropic.com/news/claude-haiku-4-5','claude haiku 4.5','claude haiku 4 5'],
  ['2025-08-05','https://www.anthropic.com/news/claude-opus-4-1','claude opus 4.1','claude opus 4 1'],
  ['2025-02-24','https://www.anthropic.com/news/claude-3-7-sonnet','claude 3.7 sonnet','claude 3 7 sonnet'],
];

const normalizeModel = name => name.normalize('NFKC').toLowerCase().replace(/[-_‐‑–—]+/g,' ').replace(/\s+/g,' ').trim();
const RELEASE_PATTERNS = MODEL_RELEASES.flatMap(([date,url,...aliases]) => aliases.map(alias => {
  const words = alias.split('.').join('\\.');
  // Only match a complete model name. Keep variants and named snapshots
  // unknown unless they have their own entry above.
  const re = new RegExp('(?:^|[^\\w.])' + words + '(?=$|[^\\w.])(?! (?:preview|exp|experimental|full|pro|flash|mini|nano|lite|vision|max|plus|highspeed|latest|\\d+(?:\\.\\d+)*)(?:$|[^\\w.]))','i');
  return {re,date,url};
}));
function findModelRelease(name) {
  const label = normalizeModel(name);
  const found = RELEASE_PATTERNS.filter(x => x.re.test(label));
  if (!found.length || new Set(found.map(x => x.date+' '+x.url)).size > 1) return null;
  const {date,url} = found[0];
  return {date,url};
}

function sixMonthsBefore(now = new Date()) {
  const y = now.getUTCFullYear(), m = now.getUTCMonth() - 6, day = now.getUTCDate();
  const last = new Date(Date.UTC(y,m+1,0)).getUTCDate();
  return new Date(Date.UTC(y,m,Math.min(day,last))).toISOString().slice(0,10);
}

if (typeof module !== 'undefined') module.exports = {MODEL_RELEASES,findModelRelease,sixMonthsBefore};
