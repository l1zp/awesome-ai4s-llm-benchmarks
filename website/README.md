# AI4S Leaderboard website

A build-free static dashboard for the five benchmark tracks in [LEADERBOARD.md](../LEADERBOARD.md). The scores in `data.js` are a snapshot of publicly reported results, not independent reruns or a cross-benchmark aggregate. No question sets or benchmark datasets are included.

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

Update `data.js` alongside the Markdown leaderboard when revising scores, keeping the benchmark version and evaluation setup explicit. The hosted deployment is managed separately; commits in this repository do not automatically deploy.
