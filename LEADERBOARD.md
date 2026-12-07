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

## Catalogued, not ranked here

- **AnewDesignBench:** kept in the benchmark index only. The gated 10-task example release does not cover the [50-task author evaluation](https://anewbt.com/blog/anewdesignbench/). No example-set run or result is claimed.
