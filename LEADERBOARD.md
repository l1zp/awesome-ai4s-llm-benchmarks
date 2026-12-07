# AI4S LLM Leaderboard

Snapshot checked **2026-12-07** · [Benchmark index](README.md)

A reader-friendly index of **author-reported results**, not an independent rerun. Scores are ranked **within a benchmark and setting only**. No cross-benchmark composite, estimated scores, or assumption that a missing score is zero. Model version, tools, harness, budget, and repeat policy matter.

## At a glance

| Benchmark and track | Leading reported entry in this view | Metric |
| --- | --- | --- |
| FantasticML · AI for Science, 6 tasks | Claude Fable 5.2, **15.8** | Mean task score / 100 |
| DeltaScience v1.0 · 65 tasks | GPT-6.2 Astra + Codex, **61.3** | Five-run continuous mean / 100 |
| SCI-AGENT-EXAM · 120 tasks | GPT-6 Astra (Claude Code), **80.9** | Combined task score / 100 |
| STEMBench120 · chemistry, 20 tasks | GPT-6 Astra xhigh + Codex, **2.777**; closed-book leader: Muse Wonder, **2.703** | Fractional progress / 4 |
| RxnExBench · 266 figures, strict C3 | Gemini 3.1 Pro, **8.86%** | Standard-inference F1, not accuracy |
| FrontierScience · Olympiad / Research | GPT-5.2, **77.1** / **25.2** | Accuracy % (judge-graded) |
| PaperBench · 20 papers | IterativeAgent o1-high (36h limit), **26.0** | Replication score % |
| SciCode · research coding | OpenAI o3-mini-low, **10.8** | Main problem resolve rate % |
| SEE · 1,116 questions, no tools | Gemini 4 Argon, **54.9** | Full-set accuracy % |
| PhysClosureBench · 50 tasks | Claude Opus 5, **6.29** | Mean Atomic Score / 10 |
| ResearchClawBench · 40 tasks | Claude Code (Claude-Opus-4.6), **21.5** | Overall score / 100 |
| SGI-Bench · 4 task families | Gemini-3-Pro, **33.83** | SGI-Score / 100 |

## FantasticML · AI for Science

[Official leaderboard, By area](https://fantastic-ml.com/leaderboard/) · AI for Science is **6 of the 48** FantasticML tasks. The table below orders the six-task subscore, not the full-suite mean. Configurations use each developer's harness and one run per task. The upstream source counts substitute results from other models where a model declined, so these are not pure unassisted per-model scores. Human SOTA reference on the same six tasks: **15.0**.

| Rank | Model | AI for Science score / 100 |
| ---: | --- | ---: |
| 1 | Claude Fable 5.2 | 15.8 |
| 2 | Gemini 4 Carbon | 14.9 |
| 3 | Claude Opus 5.5 | 14.7 |
| 4 | Muse Wonder Full | 14.2 |
| 5 | GPT-6.2 Astra | 13.9 |
| 6 | Kimi K3.1 Pro | 12.9 |
| 7 | Qwen4-Max | 11.0 |

## DeltaScience v1.0

[Technical report v2, Table 5](https://arxiv.org/html/2611.35868v2) · 65 private tasks, five independent trials per task and configuration. Ordered by mean continuous score. The last two columns distinguish passing a task **at least once** from passing it **every time** across the five trials.

| Rank | Model + harness | Mean / 100 | 95% task-bootstrap CI | Pass ≥1/5 | Pass 5/5 |
| ---: | --- | ---: | --- | ---: | ---: |
| 1 | GPT-6.2 Astra + Codex | 61.3 | 51.3–70.6 | 60.0% | 49.2% |
| 2 | GPT-6.2 Sol + Codex | 56.0 | 46.8–65.1 | 53.8% | 36.9% |
| 3 | Qwen4-Max + Qoder | 44.0 | 35.1–52.8 | 49.2% | 20.0% |
| 4 | Kimi K3.1 Pro + Kimi Code | 40.5 | 32.1–48.8 | 50.8% | 15.4% |
| 5 | HY4 + DSH | 38.3 | 30.0–46.9 | 44.6% | 10.8% |
| 6 | DeepSeek V4.1 Flash 1017 + DSH | 32.3 | 25.1–39.9 | 40.0% | 4.6% |
| 7 | HY4 + CodeBuddy | 27.3 | 20.5–34.8 | 29.2% | 4.6% |
| 8 | GLM 5.3 + ZCode | 23.9 | 17.5–30.5 | 36.9% | 3.1% |
| 9 | HY4 Flash + CodeBuddy | 22.2 | 16.5–28.4 | 21.5% | 1.5% |
| 10 | MiMo V2.6 Pro + MiMo Code | 20.5 | 14.2–27.1 | 26.2% | 4.6% |
| 11 | Doubao Seed 2.1 Pro + TRAE | 19.8 | 14.1–26.1 | 24.6% | 1.5% |

## SCI-AGENT-EXAM

[Paper v1, Table 3](https://arxiv.org/html/2610.32441v1) · 120 tasks, Claude Code harness at high effort. The final score combines executable checks and LLM-judged written output. Uncertainty is standard error, not a 95% interval. The right column averages each task’s fraction of runs scoring at least 0.95, weighting tasks equally; it is not a pass count out of 120. The figures also match the [authors’ pinned leaderboard data](https://github.com/SKYLENAGE-AI/Sci-Agent-Exam/blob/81f29be06ad155ce41ac4aa4f671594674ae6836/leaderboard/data/leaderboard.json).

| Rank | Model | Final / 100 (± SE) | Pass@0.95 |
| ---: | --- | ---: | ---: |
| 1 | GPT-6 Astra | 80.9 ± 1.7 | 26.0% |
| 2 | Claude Fable 5 | 67.3 ± 2.0 | 9.7% |
| 3 | Claude Opus 5 | 64.2 ± 2.1 | 10.5% |
| 4 | Qwen3.8 Max | 62.7 ± 1.7 | 7.4% |
| 5 | Kimi K3 | 62.6 ± 1.7 | 6.1% |
| 6 | GPT-5.6 Sol | 59.6 ± 1.8 | 6.9% |
| 7 | Claude Opus 4.8 | 57.1 ± 1.7 | 3.2% |
| 8 | GLM-5.3 | 55.9 ± 2.1 | 5.3% |
| 9 | Grok-4.6 | 52.4 ± 2.4 | 3.1% |
| 10 | DeepSeek-V4-Pro | 50.9 ± 1.6 | 1.9% |

## STEMBench120 · domain leaders

[Official launch snapshot](https://www.ulam.ai/introducing-stembench) · STEMBench120 v1.0.0, 14 Oct 2026 launch audit, 20 tasks per domain. [Live upstream board](https://www.ulam.ai/stembench) has a later audit. This table preserves the verified launch snapshot. Scores measure fractional progress on a 0–4 scale, **not the share solved**. The all-settings column includes tool-enabled runs; the closed-book column does not. No launch run achieved a full-target success. Do not apply these results to the separate public STEMBench-small release.

| Domain | Highest across available settings | Highest closed-book |
| --- | --- | --- |
| Biology | GPT-6 Astra xhigh + Codex · 2.709 | Muse Wonder · 2.615 |
| Chemistry | GPT-6 Astra xhigh + Codex · 2.777 | Muse Wonder · 2.703 |
| Physics | GPT-6 Astra xhigh + Codex · 3.025 | Claude Opus 5.5 · 2.808 |
| Astronomy | Gemini 4 Argon · 2.778 | Gemini 4 Argon · 2.778 |
| Earth science | Claude Opus 5.5 · 2.760 | Claude Opus 5.5 · 2.760 |
| Engineering | GPT-6 Astra xhigh + Codex · 2.894 | Claude Opus 5.5 · 2.872 |

## RxnExBench · standard inference

[Findings of EMNLP paper, Table 3 (PDF)](https://aclanthology.org/2026.findings-emnlp.628.pdf#page=7) · All difficulty levels, **266 figures**. F1 varies by exact-match criterion; rank here is by the strictest criterion (C3), with displayed-score ties preserved. C1 has a different leader: GPT-5.5. Oracle-MolRec results use additional ground-truth information and are not mixed into this table.

| Rank (C3) | Model | C1 F1 | C2 F1 | C3 F1 |
| ---: | --- | ---: | ---: | ---: |
| 1 | Gemini 3.1 Pro | 19.47% | 9.57% | 8.86% |
| 2 | GPT-5.5 | 23.16% | 9.16% | 6.81% |
| 3 | Doubao Seed 2.0 Pro | 19.81% | 6.59% | 5.35% |
| 4 | GLM-5V Turbo | 5.08% | 1.92% | 1.80% |
| 5 | Claude Opus 4.6 | 2.52% | 1.08% | 0.94% |
| 6 | Llama 4 Maverick | 2.27% | 0.86% | 0.86% |
| 7= | Intern-S1 | 2.88% | 0.06% | 0.06% |
| 7= | Qwen3-VL-235B | 1.68% | 0.26% | 0.06% |
| 9 | GPT-4o | 0.09% | 0.00% | 0.00% |

## FrontierScience

[OpenAI official page, chart data](https://openai.com/index/frontierscience/) · Olympiad: 100 questions; Research: 60 research subtasks. Values are read from the chart data embedded in the page and rounded to one decimal; the headline figures (GPT-5.2 77% / 25%) match the [paper](https://arxiv.org/abs/2601.21165). Per the paper's Figure 6 caption, Olympiad scores average 20 independent trials, and Research scores average 30 trials with at least 7/10 rubric points counted as correct. The paper also includes models, such as GPT-5, that are not in this table. Ordered by Olympiad.

| Rank | Model | Olympiad % | Research % |
| ---: | --- | ---: | ---: |
| 1 | GPT-5.2 | 77.1 | 25.2 |
| 2 | Gemini 3 Pro | 76.1 | 12.4 |
| 3 | Claude Opus 4.5 | 71.4 | 17.5 |
| 4 | Grok 4 | 66.2 | 15.9 |
| 5 | OpenAI o3 | 62.9 | 14.1 |
| 6 | OpenAI o4-mini | 61.7 | 8.3 |
| 7 | OpenAI o1 | 42.5 | 3.2 |
| 8 | GPT-4o | 12.3 | 0.4 |

## PaperBench

[Official repository leaderboard](https://github.com/openai/preparedness/blob/main/project/paperbench/README.md) · 20 ICML 2024 papers, 3 runs per entry, all results dated 2025-04-02. They match Tables 4–5 of the [paper](https://arxiv.org/abs/2504.01848). BasicAgent and IterativeAgent are two scaffolds, so the same model scores differently under each. ± is one standard error of the mean over the 3 runs. The PaperBench Code-Dev variant is not included.

| Rank | Agent | Replication score % |
| ---: | --- | ---: |
| 1 | IterativeAgent o1-high (36h limit) | 26.0 ± 0.3 |
| 2 | IterativeAgent o1-high (24h limit) | 24.4 ± 0.7 |
| 3 | BasicAgent claude-3.5-sonnet | 21.0 ± 0.8 |
| 4 | IterativeAgent claude-3.5-sonnet | 16.1 ± 0.1 |
| 5 | BasicAgent o1-high | 13.2 ± 0.3 |
| 6 | IterativeAgent o3-mini-high | 8.5 ± 0.8 |
| 7 | BasicAgent deepseek-r1 | 6.0 ± 0.3 |
| 8 | BasicAgent gpt-4o | 4.1 ± 0.1 |
| 9 | BasicAgent gemini-2.0-flash | 3.2 ± 0.2 |
| 10 | BasicAgent o3-mini-high | 2.6 ± 0.2 |

## SciCode

[Official leaderboard](https://scicode-bench.github.io/leaderboard/) · 20 models, in the page's own order: main-problem resolve rate first, with subproblems breaking ties. The page does not state whether background notes were provided and does not include newer models, so treat it as a historical snapshot.

| Rank | Model | Main problem % | Subproblem % |
| ---: | --- | ---: | ---: |
| 1 | OpenAI o3-mini-low | 10.8 | 33.3 |
| 2 | OpenAI o3-mini-high | 9.2 | 34.4 |
| 2 | OpenAI o3-mini-medium | 9.2 | 33.0 |
| 4 | OpenAI o1-preview | 7.7 | 28.5 |
| 5 | Deepseek-R1 | 4.6 | 28.5 |
| 5 | Claude3.5-Sonnet | 4.6 | 26.0 |
| 5 | Claude3.5-Sonnet (new) | 4.6 | 25.3 |
| 8 | Deepseek-v3 | 3.1 | 23.7 |
| 8 | Deepseek-Coder-v2 | 3.1 | 21.2 |
| 10 | GPT-4o | 1.5 | 25.0 |
| 10 | GPT-4-Turbo | 1.5 | 22.9 |
| 10 | OpenAI o1-mini | 1.5 | 22.2 |
| 10 | Gemini 1.5 Pro | 1.5 | 21.9 |
| 10 | Claude3-Opus | 1.5 | 21.5 |
| 10 | Llama-3.1-405B-Chat | 1.5 | 19.8 |
| 10 | Claude3-Sonnet | 1.5 | 17.0 |
| 10 | Qwen2-72B-Instruct | 1.5 | 17.0 |
| 18 | Llama-3.1-70B-Chat | 0.0 | 17.0 |
| 18 | Mixtral-8x22B-Instruct | 0.0 | 16.3 |
| 18 | Llama-3-70B-Chat | 0.0 | 14.6 |

## SEE (Science Edge Evaluation)

[Paper v2, Table S8](https://arxiv.org/html/2608.06931v2) · 28 multimodal models, standard no-tool evaluation with images. The full set has 1,116 questions; the public subset is the 1,049 released questions. An asterisk marks Claude runs where refusals or safety-filtered non-responses count as incorrect, including 500 refusals for Opus 5.5 (Max). The authors' repository has later additions; this table keeps the paper's fixed snapshot.

| Rank | Model | Full set % | Public subset % |
| ---: | --- | ---: | ---: |
| 1 | Gemini 4 Argon | 54.9 | 54.4 |
| 2 | GPT-6 Astra (Max) | 53.7 | 52.9 |
| 3 | GPT-6.1 Sol (Max) | 53.2 | 52.3 |
| 4 | GPT-5.6-Sol (Max) | 48.7 | 48.0 |
| 5 | Gemini 3.1 Pro | 45.2 | 45.6 |
| 6 | Claude Opus 5 (Max)\* | 44.4 | 44.3 |
| 7 | Kimi K3.1 Pro | 44.2 | 43.6 |
| 8 | Qwen3.8-Max | 41.8 | 41.8 |
| 9 | GPT-5.5 (xhigh) | 41.3 | 41.3 |
| 10 | Kimi K3 | 38.7 | 38.4 |
| 11 | Gemini 3.5 Flash | 38.6 | 39.1 |
| 12 | Grok 4.7 | 37.0 | 37.3 |
| 13 | Qwen3.8 Flash | 36.6 | 36.5 |
| 14 | Claude Opus 4.8 (Max)\* | 36.4 | 35.9 |
| 15 | DeepSeek V4.1 Flash 1017 | 34.9 | 34.4 |
| 16 | Seed2.1 Pro | 33.8 | 33.4 |
| 17 | Intern-S2 | 32.8 | 32.9 |
| 18 | Qwen3.7-Plus | 32.7 | 33.0 |
| 19 | Claude Opus 5.5 (Max)\* | 30.6 | 31.4 |
| 20 | Intern-S2 Preview-397B | 29.0 | 28.8 |
| 21 | Seed2.0 Pro | 28.2 | 28.4 |
| 22 | MiniMax-M3 | 28.1 | 28.8 |
| 23 | Kimi K2.6 | 25.6 | 25.4 |
| 24 | MiMo V2.6 Pro | 25.3 | 25.6 |
| 25 | GLM-5V-Turbo | 23.2 | 23.4 |
| 26 | Intern-S2 Preview-35B | 22.0 | 22.3 |
| 27 | MiMo-V2.5 | 17.6 | 17.6 |
| 28 | Intern-S1 Pro | 16.3 | 16.5 |

## PhysClosureBench

[Paper v1, Table 12](https://arxiv.org/html/2610.21767v1) · 50 expert-verified physics research tasks, 3 independent runs per model. Atomic Score (0–10) measures local accomplishment; RC4 means complete research closure. The RC4 rate is over 150 scored attempts. The last two columns count tasks (out of 50) that reach RC4 in at least one run or in all three runs.

| Rank | Model | Mean Atomic Score / 10 | RC4 rate | ≥1 RC4 (tasks) | All 3 RC4 (tasks) |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Claude Opus 5 | 6.29 | 32.7% | 50.0% | 18.0% |
| 2 | GPT-5.6 Sol | 5.83 | 22.7% | 40.0% | 10.0% |
| 3 | Kimi K3 | 5.17 | 19.3% | 40.0% | 4.0% |
| 4 | DeepSeek-V4.1-Flash | 4.50 | 10.7% | 24.0% | 0.0% |
| 5 | Qwen3.8-Max | 3.46 | 7.3% | 14.0% | 2.0% |
| 6 | GLM-5.3-Flash | 3.28 | 5.3% | 12.0% | 0.0% |
| 7 | Gemini 3.1 Pro | 2.85 | 0.7% | 2.0% | 0.0% |

## ResearchClawBench

[Paper v5, Table 5](https://arxiv.org/html/2606.07591v5) · 40 tasks across 10 domains. The score is out of 100; **50 means target-paper-level re-discovery** and higher scores go beyond the target paper. The first eight rows are full autonomous research agents (underlying model in brackets); the rest are standalone LLMs run through ResearchHarness, which is a different class of system. The official site lists later submissions; this table keeps the paper snapshot.

| Rank | System | Overall / 100 |
| ---: | --- | ---: |
| 1 | Claude Code (Claude-Opus-4.6) | 21.5 |
| 2 | Claude-Opus-4.7 · ResearchHarness | 20.7 |
| 3 | Claude-Opus-4.6 · ResearchHarness | 19.9 |
| 4 | EvoScientist v0.1.1 (GPT-5.4) | 18.8 |
| 5 | Qwen3.7-Max · ResearchHarness | 18.7 |
| 6 | Codex CLI (GPT-5.4) | 18.4 |
| 7 | GLM-5.1 · ResearchHarness | 18.2 |
| 8 | Qwen3.6-Plus · ResearchHarness | 18.0 |
| 8 | Kimi-K2.6 · ResearchHarness | 18.0 |
| 10 | Gemini-3.5-Flash · ResearchHarness | 17.9 |
| 11 | DeepSeek-V4-Pro · ResearchHarness | 17.1 |
| 12 | GPT-5.5 · ResearchHarness | 17.0 |
| 13 | MiMo-V2.5 · ResearchHarness | 16.9 |
| 14 | OpenClaw (GPT-5.4) | 16.6 |
| 15 | ResearchClaw (GPT-5.4) | 16.3 |
| 16 | EvoScientist v0.0.4 (GPT-5.4) | 15.5 |
| 17 | MiMo-V2-Pro · ResearchHarness | 15.3 |
| 17 | GPT-5.4 · ResearchHarness | 15.3 |
| 19 | Qwen3.5-397B-A17B · ResearchHarness | 14.2 |
| 20 | Kimi-K2.5 · ResearchHarness | 14.0 |
| 21 | ARIS Codex (Codex/GPT-5.4) | 13.6 |
| 22 | Grok-4.1 · ResearchHarness | 13.5 |
| 23 | Gemini-3.1-Pro · ResearchHarness | 13.3 |
| 24 | Nanobot (GPT-5.4) | 12.8 |
| 25 | Grok-4.3 · ResearchHarness | 12.4 |

## SGI-Bench

[Paper v1, Table 5](https://arxiv.org/html/2512.16969v1) · Each task uses the paper's strictest metric: exact match for deep research, PassAll@5 for dry experiments and multiple-choice accuracy for experimental reasoning. Idea generation and wet experiments use their own sub-metric averages. SGI-Score is the average of the five. Seven models with a missing entry or an asterisk (mixed model versions) are left out: DeepSeek-V3.2, DeepSeek-R1, Kimi-k2, Qwen3-235B-A22B, Qwen3-Max, Qwen3-8B and Grok-3.

| Rank | Model | Deep research | Idea gen. | Dry exp. | Wet exp. | Exp. reasoning | SGI-Score |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Gemini-3-Pro | 18.48 | 39.68 | 36.64 | 32.45 | 41.92 | 33.83 |
| 2 | Claude-Sonnet-4.5 | 13.84 | 43.20 | 35.79 | 30.15 | 37.80 | 32.16 |
| 3 | GPT-4.1 | 11.32 | 36.49 | 34.32 | 36.63 | 38.49 | 31.45 |
| 4 | GPT-5.2-Pro | 15.72 | 55.03 | 28.04 | 17.50 | 39.18 | 31.09 |
| 5 | GPT-5 | 14.47 | 55.40 | 29.89 | 16.31 | 38.14 | 30.84 |
| 6 | o3 | 12.89 | 46.07 | 31.73 | 30.04 | 32.65 | 30.68 |
| 7 | Claude-Opus-4.1 | 12.93 | 40.29 | 34.69 | 25.38 | 38.83 | 30.42 |
| 8 | o4-mini | 11.95 | 40.78 | 35.79 | 28.86 | 33.33 | 30.14 |
| 9 | GPT-5.1 | 11.64 | 47.12 | 31.00 | 22.77 | 34.02 | 29.31 |
| 10 | Grok-4 | 13.31 | 37.12 | 33.71 | 29.01 | 30.24 | 28.68 |
| 11 | Qwen3-VL-235B-A22B | 11.97 | 39.28 | 28.41 | 30.30 | 31.62 | 28.32 |
| 12 | Gemini-2.5-Pro | 15.09 | 39.95 | 22.51 | 22.05 | 41.24 | 28.17 |
| 13 | Intern-S1 | 15.74 | 38.09 | 28.79 | 29.02 | 28.87 | 28.10 |
| 14 | GPT-4o | 7.86 | 35.95 | 26.94 | 31.31 | 32.30 | 26.87 |
| 15 | Gemini-2.5-Flash | 10.69 | 39.13 | 21.03 | 18.55 | 34.36 | 24.75 |
| 16 | Llama-4-Scout | 7.86 | 29.72 | 20.37 | 21.66 | 25.77 | 21.08 |
| 17 | Intern-S1-mini | 11.06 | 36.04 | 16.97 | 12.42 | 16.84 | 18.67 |

## Catalogued, not ranked here

- **AnewDesignBench:** kept in the benchmark index only. The gated 10-task example release does not cover the [50-task author evaluation](https://anewbt.com/blog/anewdesignbench/). No example-set run or result is claimed.
