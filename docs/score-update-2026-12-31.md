# Score and catalogue update — 2026-12-31

Intake #63–76. Public aggregates only, no task, article, reference answer or evaluator mirror. All comparisons retain source cohorts; missing scores are not zero. Old same-protocol snapshots remain in Git history, not additional live version cards.

## Newly indexed, not ranked

- [DeepRSI v1.1](https://artificialanalysis.ai/evaluations/deeprsi) / [release](https://artificialanalysis.ai/articles/deeprsi-v1-1): adjacent ML research engineering, 13 private tasks, 11 systems, Stirrup, one run, 48h/3,500 turns, starter Elo 1000. Opus 5.6 Max Default Fallback 1986.6386, Astra 6.3 Max 1793.9284; category Elo is not averaged into a scientific accuracy.
- [AtomisticSkillsBenchmark v0.2](https://github.com/learningmatter-mit/AtomisticSkillsBenchmark/tree/da4e7fdff02fec3f8f6b4398a8d1e73425efce11): 31 workflows, Nov28 version tag. Three rubric revisions and isolation changes. Historical 7-config/558-run regrade (74/92 unweighted means) is not a v0.2 score.
- [ASI-Bench](https://asibench.apexin.ai/data/leaderboard_preview.json): Nov10 aggregate explicit preview=true, publication_status=review-required; 26 configs but exact scored coverage unavailable; 24 three-round, 2 R1-only. Not a final ranking.
- [CrossExam](https://arxiv.org/html/2612.20789v1): 2,000 mixed OCR/math/science test items, 737 science; 14 aggregate rows mixed; strict SA requires correct final and at least one detected premise with all detected correct and exact region localization, omissions allowed. No science-only overall result.

## Scored intake
See linked sources on each score view. q-devBench S2 is task-cluster CI, not SEM; AgentEDA 140-task strict pass (42 Fable historical), 98 common top tie 90/98. SII task bootstrap and flagged-pattern sensitivity do not establish top separation. MeasureTwin 286 real and 959 rendered are equally weighted; no 618 diagnostic probes. matplotgym nine rows, 18,036 episodes, strict solved requires all three ≥95. K-Bench 01 1,602 sessions × three judges, not three independent agent runs.

PhotonBench Table 4 optimizer references under S: Random 17.8, DE 21.5, CMA-ES 31.7, TuRBO 39.1; O: DE-FR 25.4, COBYQA 28.7, SLP 39.1, cBO 43.5, SCBO 51.1. Optimizer repeat policy differs from GPT; four-start SCBO 55.8 is a separate setting. Matched 31 SCBO O=47.4. Table 5 20-simulation F-level submitted design 46/46 not best-visible 97.8. Do not pool information levels or cohorts.
SIRA image-edited answer matching is not accuracy. CrossPanel E|A measures explicit error among correct answers. Tan et al. final published Table 8 (DOI 10.1007/s00799-026-00449-9): 52 papers/5 domains, 26 queries/domain, global vs per-paper; five-model series means not a model ranking; exact final-answer score separate. Gold and queries linked, original paper PDFs/Markdown not mirrored.

## Existing catalogue and verified updates
- [DiscoverPhysics author snapshot](https://github.com/SampsonML/DiscoverPhysicsLeaderboard/blob/57d1201fc3e2b660cd2c449721c6a12e1748f03d/model-results/averaged/summary_per_model.txt), source SHA256 0eadd058d2f0a9e8ce15811be991702ab093b12eb523814b680e897c4dfb57bc. 16 configs, 22 worlds, 5 fixed seed slots, sampled E@k. Dec10 paper v3 reports 13; author board predates paper. E@5 source tie Fable5/Opus5.5 resolved by E@3; E@3 ties further by E@1. Not a new Dec release.
- [AutoScientistBench pinned](https://github.com/Visual-AI/autoscientistbench/blob/ae3ce441721df742c11d06706de31d167836829e/data.json) SHA256 d691a51ae189c42b7b285bafca3d8f4f8e2f6a94f5e986881e955006a5127ba0. Prior 21 configs/cells/tasks identical, three added; exact new scores Hy4.1-Flash 36.25368133272693 (84/104), Ling-3.3-Flash 27.963946694155734 (75/104), Inkling 2 Small 24.504207940401688 (71/104).
- [VIALS-AA v2](https://artificialanalysis.ai/evaluations/vials-aa/) source aggregate SHA256 5ebf3a36728c43fe5cbfc4e4fcb4b62fb3572e6977dd066df417d57c41609b34. 27 configs; 211 tasks, 161 public+50 private, three repeats. AA 161 previous protocol superseded; original author's 161 task accuracy is different. No private task mirror.
- [Terminal-Bench-Science native Harbor](https://hub.harborframework.com/orgs/terminal-bench-science/datasets/terminal-bench-science?leaderboard=v0-1-eval&tab=leaderboard) rev10/v7.0.1, source aggregate SHA256 c1fea4b0ce57ebf678d788d9ddc0a6335b159d0fbb54358abfc2730f49d27bc6. 18 configurations each 210 trials; no AA independent scores. Historical Terra total cost $1,983.92, not prior $7,605.
- [SLE Public v0.1](https://huggingface.co/datasets/Gen-Verse/Science-Last-Exam-Public/tree/e9efecaa3caa353fd657d3269cb331c9f22c6287) release retag; featured-baselines SHA256 f9091d7a250f609b41ad87b3619aa2f60b9f2cc1abba10f4d65c0b05c2b29448 unchanged. 26 public tasks, 12 local graders, not all 269 selected overall.
- [AutoResearch Arena updated matrix](https://github.com/agentos-openlab/autoresearch-arena/blob/e2d6644a61a661ffc2fbdd9370a9ccb682742211/results/leaderboard.csv): 134/160 recorded outcomes; [audit](https://github.com/agentos-openlab/autoresearch-arena/blob/e2d6644a61a661ffc2fbdd9370a9ccb682742211/results/historical-evidence.json) 35 verified, 77 unverified, 13 self-reported, 15 missing of 140 historical entries. Nine VeriLoop additions (DS-V4 / GPT-6-Luna): ARC ↓0.0658/0.0657; MountainCar 93.19/-11.30; Psy missing/0.1616; TDC mean AUROC 0.7996/0.8644; BabyLM 40.3326/125.0713, framework-specific. No corresponding audit entries; do not mix or rank. AIDE adapter not full ninth row.
- [DeltaScience commit](https://github.com/deepmodeling/DeltaScience/commit/2f3fafcaedfd231e1fbc91ade83cf2973339244e) modifies task README in two languages + manifest; 433 other hashes unchanged. No new scores or question bytes established.
- [ResearchClawBench v6](https://arxiv.org/html/2606.07591v6) Table 5 identical to v5. [SCI-AGENT-EXAM](https://github.com/SKYLENAGE-AI/Sci-Agent-Exam) five released examples only. SEE full comparable aggregate unavailable; SciFigBench earlier scores not matched updated QA. No speculative replacement.
- [EurekaBench](https://eurekabench.github.io/) existing index, seven author agent rows, prior human research unranked. [MatViX final Table 4](https://aclanthology.org/2025.naacl-long.185.pdf#page=7), separate input modality tracks, no final-score pooling. PBD test 47 papers/159 samples (93/292 full). Final published Claude 3 Haiku recall discrepancy versus preprint not corrected; use F1/CAS as printed. [SciCurateBench](https://arxiv.org/html/2610.14393v1) existing index, separate classification and retrieval tasks, main 11 and 7 configurations respectively; partial credit on tuple components, Table 11 base-model ablation and Table 5 variants separate. No complete corpus reuse terms established.
- [SR-Cert](https://arxiv.org/html/2612.46862v1) independent study of 240 tasks (111 Transform + 129 Synth) vs official LLM-SRBench 239 (111+128). Manifest discrepancy unresolved, official card retained. Matched 200k-token/900s comparison: Terra 147/240 vs 125/240 (+9.2 pp, 4.4% baseline recorded tokens); Luna 112/240 vs 72/240 (+16.7 pp, 6.8%). Main Table 1 different horizons. 221/232 accepted precision, 232/480 coverage, 221/480 correct acceptance yield, 259/480 symbolic recovery; no combined new rank.

## Public source aggregate reference (index-only, not ranked on science site)

DeepRSI v1.1, reported Elo, 13 private tasks; [official source](https://artificialanalysis.ai/evaluations/deeprsi).

| Configuration | Overall Elo | Speed | Training | Algorithms | Estimators |
|---|---:|---:|---:|---:|---:|
| Claude Opus 5.6 (Max, Default Fallback) | 1986.6386 | 1348.8744 | 2248.7469 | 2333.6527 | 2626.3055 |
| GPT-6.3 Astra (Max) | 1793.9284 | 1381.8770 | 1712.8875 | 2609.4692 | 2428.9572 |
| Claude Opus 5.5 (Max, Default Fallback) | 1693.5804 | 1398.8873 | 1712.8875 | 1789.9885 | 2091.1932 |
| Claude Fable 5.2 (Max, Default Fallback) | 1690.3216 | 1222.1598 | 1684.1953 | 2003.4409 | 2273.6160 |
| Gemini 4 Carbon (High) | 1648.6631 | 1560.4832 | 1698.4298 | 1674.6762 | 1740.4807 |
| Gemini 4 Neon (Xhigh) | 1642.3453 | 1316.8129 | 1698.4298 | 1487.0231 | 2135.5357 |
| GPT-6.2 Sol (Max) | 1570.4398 | 1253.8339 | 1561.0491 | 1789.9885 | 1915.6606 |
| Muse Wonder Full (Max) | 1448.9934 | 1300.9982 | 1492.4244 | 1405.8429 | 1539.3854 |
| MiniMax-M4 (Max) | 1411.7563 | 1238.0509 | 1358.8705 | 1513.6445 | 1696.5480 |
| DeepSeek V4.1 Flash 1214 (Max) | 1272.1075 | 1044.4153 | 1325.9734 | 1290.7905 | 1368.8600 |
| Kimi K3.1 Pro (Max) | 1250.6636 | 1156.5073 | 1291.2487 | 1124.4425 | 1315.0147 |

ASI-Bench author preview, read-only source notes, not a validated final board. Exact scored task coverage unavailable. [Official preview](https://asibench.apexin.ai/data/leaderboard_preview.json).

| Agent / Model / effort | Rounds | Overall /100 | B1 | B2 | B3 | B4 |
|---|---|---:|---:|---:|---:|---:|
| Codex / GPT-6.1 Sol / effort: ultra | R1,R2,R3 | 63.897436 | 75.504692 | 62.004649 | 60.1028 | 57.977605 |
| Codex / GPT-6 Astra / effort: ultra | R1,R2,R3 | 62.22879 | 76.170885 | 59.98144 | 55.938811 | 56.824023 |
| Claude Code / Gemini 4 Argon / effort: Max | R1,R2,R3 | 56.607763 | 72.45614 | 52.076344 | 52.033736 | 49.864832 |
| Codex / GPT-5.6 Sol / effort: ultra | R1,R2,R3 | 55.839063 | 71.777907 | 49.571252 | 51.601536 | 50.405558 |
| Claude Code / DeepSeek V4.1 Flash 1017 / effort: Max | R1,R2,R3 | 52.726812 | 72.971531 | 48.126242 | 44.959794 | 44.849681 |
| Claude Code / Claude Opus 5 / effort: Max | R1 | 50.293465 | 72.289992 | 45.795545 | 40.69682 | 42.391503 |
| Codex / GPT-5.6 Sol / effort: xhigh | R1,R2,R3 | 46.8279 | 62.750406 | 42.956356 | 40.863653 | 40.741186 |
| Claude Code / Gemini 3.8 Flash / effort: Max | R1,R2,R3 | 43.19205825 | 61.329626 | 39.13069 | 37.790812 | 34.517105 |
| Claude Code / GLM-5.3 / effort: Max | R1,R2,R3 | 41.65 | 63.05 | 35.45 | 33.09 | 35.01 |
| Claude Code / Qwen3.8-Max / effort: Max | R1 | 38.8707 | 59.1396 | 32.5127 | 29.3692 | 34.4612 |
| Codex / GPT-5.5 / effort: xhigh | R1,R2,R3 | 38.148096 | 57.56538 | 35.277419 | 29.292428 | 30.457157 |
| Claude Code / Qwen3.8 Flash / effort: Max | R1,R2,R3 | 37.753806 | 62.252563 | 33.651845 | 26.362477 | 28.748337 |
| Claude Code / Claude Opus 4.8 / effort: Max | R1,R2,R3 | 37.510679 | 52.484436 | 36.246044 | 31.726061 | 29.586176 |
| Claude Code / Kimi K3 / effort: Max | R1,R2,R3 | 37.093778 | 55.792914 | 35.238419 | 27.776043 | 29.567735 |
| Kimi Code / Kimi K3 / unspecified | R1,R2,R3 | 36.223462 | 56.159426 | 34.050744 | 28.15057 | 26.533106 |
| Claude Code / GLM-5.2 / effort: Max | R1,R2,R3 | 35.594938 | 54.011574 | 30.808005 | 30.287913 | 27.27226 |
| Claude Code / GLM-5.3-Flash / effort: Max | R1,R2,R3 | 33.5151 | 49.2701 | 28.6619 | 30.696 | 25.4326 |
| Claude Code / DeepSeek V4 Flash 0731 / effort: Max | R1,R2,R3 | 31.898955 | 51.852722 | 26.489727 | 24.841111 | 24.412259 |
| OpenHands / DeepSeek V4 Flash 0731 / unspecified | R1,R2,R3 | 30.595226 | 50.5975 | 24.885742 | 21.905146 | 24.992518 |
| Claude Code / Kimi K2.7 / effort: Max | R1,R2,R3 | 27.341237 | 44.432448 | 23.842686 | 19.754168 | 21.335645 |
| Claude Code / MiniMax M3 / effort: Max | R1,R2,R3 | 26.551629 | 43.531308 | 20.855684 | 20.60754 | 21.211983 |
| Claude Code / DeepSeek V4 Pro / effort: Max | R1,R2,R3 | 24.976984 | 42.970251 | 18.79353 | 19.202041 | 18.942115 |
| Claude Code / MiMo V2.5 Pro / effort: Max | R1,R2,R3 | 23.253673 | 41.704369 | 18.485578 | 16.493012 | 16.331732 |
| OpenHands / DeepSeek V4 Pro / unspecified | R1,R2,R3 | 21.626406 | 37.783279 | 16.660502 | 15.783049 | 16.278792 |
| Kimi Code / Kimi K2.7 / unspecified | R1,R2,R3 | 19.716881 | 29.989376 | 17.005006 | 15.648631 | 16.224512 |
| MiMo Code / MiMo V2.5 Pro / unspecified | R1,R2,R3 | 16.166198 | 27.731267 | 11.330185 | 11.49581 | 14.10753 |

CrossExam mixed test aggregate, not science-only; final answer / strict support percentages, [paper](https://arxiv.org/html/2612.20789v1).

Claude Opus 5.5 88.07/49.77; GPT-6 Astra 82.43/42.71; Gemini 3.1 Pro 83.20/41.73; Qwen3.5-397B-A17B 80.06/32.10; Qwen3.5-35B-A3B 74.80/27.87; GLM-5.3-Flash 66.25/23.38; Qwen3.5-27B 68.92/24.66; Gemma-4-31B 61.42/21.56; Qwen3.5-122B-A10B 68.14/23.00; DeepSeek-V4.1-Flash 56.50/18.75; Intern-S2-Preview-35B-A3B 53.95/14.37; Gemma-4-26B-A4B 52.28/13.39; Ministral-14B-2512 30.16/5.12; Ministral-8B-2512 29.71/5.05.
