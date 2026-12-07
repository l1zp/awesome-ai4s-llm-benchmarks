# Awesome AI4S LLM Benchmarks

A curated index of benchmarks for evaluating large language models, vision-language models, and LLM-based agents on scientific work. It distinguishes scientific reasoning and extraction from workflow execution and open-ended research. Scores from different tasks and protocols are not directly comparable.

[**Open the interactive leaderboard**](https://l1zp.github.io/awesome-ai4s-llm-benchmarks/) · [Markdown scores](LEADERBOARD.md) · [Website source](website/)

## Benchmarks

| Benchmark | Focus | Scope | Official links and access |
| :--- | :--- | :--- | :--- |
| **FantasticML** | Frontier ML research, including AI for Science | 48 expert-verified research tasks across seven areas; AI for Science is one area, not the entire suite. | [Paper (v1)](https://arxiv.org/abs/2612.03329v1) · [Task index](https://fantastic-ml.com/tasks/) · [Code](https://github.com/imbernoulli/fantastic-ml) |
| **DeltaScience** | Scientific agent workflows and deliverables | Platform v1.0 evaluates 65 private tasks across seven discipline groups. The report and platform are public; the evaluation tasks are not. | [Report (arXiv v2)](https://arxiv.org/abs/2611.35868v2) · [Platform code](https://github.com/deepmodeling/DeltaScience) |
| **SCI-AGENT-EXAM** | End-to-end scientific research workflows | 120 expert-curated tasks across 11 fields and seven task types. Agents produce both executable and written artifacts. | [Paper (v1)](https://arxiv.org/abs/2610.32441v1) · [Author code and data](https://github.com/SKYLENAGE-AI/Sci-Agent-Exam) |
| **STEMBench** | Research progress across six STEM domains | STEMBench120 v1.0.0 keeps its 120 tasks private. STEMBench-small v1.0.2 is a separate public release of 60 tasks, not a subset of the private benchmark. | [Official benchmark](https://www.ulam.ai/stembench) · [Release notes](https://www.ulam.ai/introducing-stembench) · [Public small release](https://github.com/ulamai/STEMBench-small) |
| **RxnExBench** | Multimodal extraction from chemistry papers | 3,565 annotated reactions in screening tables and substrate-scope figures. Tests structured extraction rather than enzyme kinetics or reaction prediction. | [Findings of EMNLP](https://aclanthology.org/2026.findings-emnlp.628/) · [Preprint (v1)](https://arxiv.org/abs/2610.32221v1) · [Author release pointer; availability not verified](https://github.com/opendatalab/RxnExBench) |
| **AnewDesignBench** | General-purpose LLM agents for 3D therapeutic design | Anew Labs reports a 50-task internal evaluation. The Hugging Face release is a separate 10-task example set, not the full evaluation. | [Official report (2026-12-03)](https://anewbt.com/blog/anewdesignbench/) · [Gated 10-task release](https://huggingface.co/datasets/AnewLabs/AnewDesignBench) (CC BY-NC-ND 4.0; access conditions apply) |

## Inclusion and versioning

- Include evaluations of LLMs, VLMs or LLM agents on explicit scientific tasks. A model release or a leaderboard score change alone is not a benchmark release.
- Distinguish paper revisions from benchmark or data releases. Prefer official tags, versioned DOIs or commit hashes when available. Keep older references when the tasks, labels or splits change.
- Distinguish publicly accessible tasks from private evaluations. A public paper or code repository does not imply that the task data is public.

This repository is an index, not a mirror. It does not redistribute papers, supplementary materials, code, or datasets. Third-party materials remain subject to their upstream licenses and terms.
