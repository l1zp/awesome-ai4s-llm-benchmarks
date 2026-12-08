# AI4S Leaderboard website

A build-free static dashboard for the 192 benchmark tracks in [LEADERBOARD.md](../LEADERBOARD.md). The scores in `data.js` are a snapshot of publicly reported results, not independent reruns or a cross-benchmark aggregate. No question sets or benchmark datasets are included.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory website
```

Open <http://127.0.0.1:8000/>. No JavaScript dependencies, API keys, or sign-in are required for a local preview.

- `index.html`: page structure
- `style.css`: layout and styles
- `app.js`: filtering, sorting, and charts
- `data.js`: benchmark descriptions, score tables, and source links

Update `data.js` alongside the Markdown leaderboard when revising scores, keeping the benchmark version and evaluation setup explicit. The [public GitHub Pages site](https://l1zp.github.io/awesome-ai4s-llm-benchmarks/) deploys automatically when changes here reach `main`. The deployment publishes only the four frontend files listed above; it does not publish benchmark datasets or private archives.

## Cross-benchmark matrix

The “大厂模型总览” in `overview.js` reads the same `SCORES` array as the individual leaderboards. Update `data.js` once; the matrix recalculates coverage and uses each board's configured default metric. The matrix does **not** calculate a combined score or infer missing results.

- Provider recognition is conservative and source labels are retained (model snapshot, effort, and harness are not assumed equivalent). Ambiguous multi-provider labels are omitted. For a shorthand documented by a specific benchmark, add an exact entry under its board ID in `SOURCE_MODEL_IDENTITIES`; that identity is used only for provider and release lookup.
- Rows sort newest-first by the model’s verified public release date (UTC), independent of score, leaderboard coverage, benchmark publication, and the harness date. The default range is a rolling six calendar months, inclusive of both endpoints. Older and undated configurations remain available under “全部”; unresolved dates sort last.
- Add model aliases, ISO dates and official first-release sources to `releases.js`. Do not guess a date from a name suffix or substitute a later rollout, benchmark entry or data-file timestamp. Distinct variants and dated snapshots need separate evidence; effort and harness suffixes can share the base model’s date.
- A missing cell is not zero. Multiple results for one label are expandable; no best result is cherry-picked. Oracle-only rows are excluded; STEMBench120 has a column and source drill-down but no matrix scores because its launch snapshot is a list of domain leaders rather than a full model table.
- Serving on GitHub Pages requires `releases.js` and `overview.js` alongside the other assets. Validate the matrix with `node --test tests/overview.test.cjs`.

## Benchmark profiles

Each benchmark card opens a short task description, evaluation scope, access caveat and score interpretation before the results. The general profiles come from the root README catalogue; selected benchmarks have Chinese editorial notes in `scripts/build-bench-details.cjs`. If access is not verified in a profile, the UI says so rather than inferring availability from a paper or code link.

After editing the catalogue or adding a scored benchmark, run `node scripts/build-bench-details.cjs` from the repo root. GitHub Pages regenerates the metadata before its tests and deploy. If a score board uses a short label, map its stable board ID to the exact catalogue row in the generator's aliases.

## Language switch

Chinese is the default. The English/中文 control saves the preference in browser storage without resetting the selected benchmark, metric or filters. A shared URL can initialize the locale with `?lang=en` or `?lang=zh`; benchmark hashes still work. Proper names, dataset IDs, citations and scores are not translated.

UI labels live in `website/index.html` (with `data-en*` equivalents), and the behavior is in `website/i18n.js`. Each scored benchmark needs a complete English entry in `website/bench-locales.js`; profile localization is generated from the root catalogue and the bilingual generator. Run the generator and regression tests before committing benchmark changes.

## Subject filters

The matrix and benchmark cards share the same subject selection. General means broad or cross-disciplinary evaluation, not the same as All subjects. A benchmark can have multiple subjects; counts are per subject, so their sum can exceed the number of distinct boards. Score methodology and benchmark names do not change when filtering. If a benchmark only reports a pooled score (e.g. HLE-Diamond), its matrix column may be limited to General and All even if its profile is discoverable under several disciplines.

When adding a board, edit the stable board ID’s space-separated tags in `website/subjects.js`. Unknown boards fall under Unclassified rather than being guessed into a subject. The profile shows the assigned tags. Subject labels follow the page language.

The matrix hides columns and rows with no scores after all filters have been applied. Numeric zero is a recorded value, not missing. Individual benchmark cards remain available even when the matrix has no comparable scores for them.
