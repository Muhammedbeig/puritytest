# Real Rice Purity Test

An independent tribute to the 1924 Rice Thresher survey: the classic 100-question Rice Purity Test plus clean, couples, gamer and campus editions, a stateless compare tool, and an opt-in anonymous score report.

Built with Next.js 16 (App Router, Cache Components, Partial Prerendering), React 19, TypeScript and Tailwind CSS v4.

## Run locally

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000. For a production check:

```powershell
npm run build; if ($?) { npm run start }
```

## Configuration

Copy `.env.example` to `.env.local`. Every variable is optional; the site works without them.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonicals, sitemaps, OG and JSON-LD |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact address shown on the site (placeholder by default) |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL`, `KV_REST_API_TOKEN`) | Storage for anonymous score histograms. Without them the poll is accepted but not stored |
| `RATE_LIMIT_SALT` | Secret for the hashed, daily-rotating rate-limit key |
| `NEXT_PUBLIC_ADSENSE_CLIENT`, `NEXT_PUBLIC_AD_SLOT_RESULT`, `NEXT_PUBLIC_AD_SLOT_GUIDE` | AdSense. Slots reserve fixed height and never sit above question 1 or beside questions 50 to 100 |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | Cloudflare Web Analytics |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console verification meta tag |

## Deploy

- **Vercel (recommended):** import the repo, add the env vars, deploy. Add an Upstash Redis integration from the Marketplace to turn on the live averages.
- **Any Node host:** `npm run build` then `npm run start` behind a reverse proxy. Static export is not supported because the app uses Cache Components, route handlers and a proxy.

After the first deploy, submit `https://<domain>/sitemap.xml` (an index of `sitemap-core.xml`, `sitemap-guides.xml` and `sitemap-colleges.xml`) in Search Console and Bing Webmaster Tools.

## Project map

| Path | What it is |
|---|---|
| `src/app/` | Routes: 15 blueprint pages, 4 campus editions, legal pages, `api/submit`, `api/stats`, `og`, sitemaps, robots, manifest |
| `src/proxy.ts` | Returns a real 404 for unknown `/college/*` slugs before streaming starts |
| `src/data/site.ts` | Page registry: paths, titles, descriptions, sitemap groups |
| `src/data/quizzes/` | Question sets, tiers, categories and archetypes for every edition |
| `src/components/quiz/` | Quiz engine, result card, radar, receipt, percentile, timeline |
| `src/components/compare/` | Compare tool with hash-encoded links and Reveal Mode |
| `src/lib/` | Scoring, share encoding, local storage, receipt canvas, stats, metadata helpers |
| `docs/seo/` | SEO research, keyword clusters, meta copy, schema and linking strategy |

## Privacy model

Answers never leave the browser. Progress and history live in `localStorage` under `rpt:v1:`. Compare links put only the total and four category numbers after `#`, which browsers never send to the server. The optional poll sends a score, an age bracket and an optional major, nothing else.
