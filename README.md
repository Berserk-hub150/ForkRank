# ForkRank

**Global fork leaderboard**

Discover the most starred public forks on GitHub. Real repositories, real stars, one podium.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000. Requires internet access for public GitHub data and avatars; no token, backend or tracking. External font requests use Google Fonts, with system font fallback.

## Features

- Responsive dark dashboard with an original CSS 3D podium, crowns and confetti.
- Real public GitHub data, sorted by stars; paginated requests, local search and language filters.
- Clearly labeled fictional design demo, never used automatically as real data.
- Global search using fork:only, with up to 1,000 indexed matches per query. Language filters perform a new API search.

## Accuracy and limits

GitHub search may omit forks or return incomplete results. The global board is a ranking of GitHub Search indexed results, not an exhaustive census of every fork. Repositories with zero stars are excluded. Search API caps each query at 1,000 results. The UI labels how many entries have been loaded and whether more are available. Ties among loaded entries use repository name. Filtering changes ranks within the selected loaded results. The browser uses the unauthenticated GitHub API, with IP-based limits. No weekly or monthly star growth is fabricated; historical rankings require future snapshot storage. Refresh fetches current data.

## Tests

```bash
npm test
```

## Deploy on GitHub Pages

Create an empty public repository named ForkRank, push this folder to main, then open Settings → Pages → Build and deployment → Source → GitHub Actions. Run the Test and deploy workflow manually if necessary. The workflow tests the project and deploys the static site.

Expected URL after successful deployment: https://berserk-hub150.github.io/ForkRank/

MIT license.
