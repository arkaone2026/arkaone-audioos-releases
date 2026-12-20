# arkaone-audioOS Download Gateway (Cloudflare Worker)

Routes all `.img.xz` downloads through your own endpoint so direct GitHub Release URLs can remain private, while logging country, city, ISP, referrer, and board to **Cloudflare Workers Analytics Engine**.

## Setup & Deploy

1. Make `arkaone2026/arkaone-audioos-releases` **Private** on GitHub so direct `github.com/.../releases/download/...` URLs are blocked.
2. Create a read-only Fine-Grained GitHub PAT (`Contents: Read`) scoped to `arkaone2026/arkaone-audioos-releases`.
3. Deploy the Worker from `website/worker/`:
   ```bash
   cd /Users/doja/arkaone-audioos/website/worker
   npx wrangler login
   npx wrangler secret put GITHUB_TOKEN
   npx wrangler deploy
   ```
4. Set `DOWNLOAD_PROXY_BASE` in `website/main.js` to your deployed Worker URL (for example `https://dl.arkaone.net` or your `*.workers.dev` URL).

## Querying Download Locations (Analytics Engine SQL)

In the Cloudflare Dashboard (**Workers & Pages → Analytics Engine** or via the Analytics Engine SQL API):

```sql
SELECT
  index1 AS board,
  blob2 AS country,
  blob3 AS city,
  blob6 AS isp,
  SUM(_sample_interval * double1) AS downloads
FROM arkaone_audioos_downloads
WHERE timestamp > NOW() - INTERVAL '30' DAY
GROUP BY board, country, city, isp
ORDER BY downloads DESC
```
