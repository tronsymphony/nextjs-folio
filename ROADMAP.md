# Roadmap: data pages

Pages built on public data that updates, each answering a question people search, like the crash pages on
Safe Streets Map and the sweeping pages on Curb Reader. Picked 2026-12-02; widened the same day to web development,
marketing and AI trends, as trackers with history rather than news posts, each linking the service it supports
(web dev → audits and builds, marketing → SEO and AI search, AI → AI integration and MCP). Rules: facts with their source and date,
no invented numbers, shares always "of the sites that answered".

## 1. AI crawler access tracker

Which of the most-visited sites tell AI crawlers to stay out (robots.txt) and which publish an llms.txt, week by
week. Supports `/seo/ai-search-optimization/` and `/tools/llms-txt-checker/`. Its value is the history, so the
crawl started before the pages.

- [x] Site set: the top 10,000 of Tranco list JZYLY (2026-12-01), frozen in `src/data/aiCrawlerSites.json` by
  `scripts/ai-crawlers/freeze-sites.mjs`. The same sites every week, so a change in a share is a change on the
  sites. A new list starts a new series; don't mix them on one chart.
- [x] Crawl: `node scripts/ai-crawlers/crawl.mjs [--limit=N] [--out=]` (about 50 minutes at 32 at a time), robots.txt and
  llms.txt only, as `CasaDevBot`, skipping llms.txt where robots.txt asks; rules in `src/lib/aiCrawlers.js`, tests in
  `node --test tests/aiCrawlers.test.mjs`. Writes `<date>.json.gz`, `<date>.summary.json` and `weeks.json`; each row also goes to `<date>.partial.jsonl` as it's checked, so a stopped run started again the same day resumes (the first full run was lost at 1,500 when the session ended).
  Infrastructure domains (akamai.net, cloudfront.net…) and sites that refuse Node clients (baidu.com) don't answer:
  counted nowhere, and the page says how many answered.
- [ ] Weekly on the Pi: `bash scripts/ai-crawlers/pi-setup.sh` (Mondays 3:17, snapshots in `~/data/ai-crawlers`).
  Not run yet: the Pi was unreachable on 2026-12-02.
- [ ] How the summaries reach the site (the Pi has no deploy key for this repo): commit `weeks.json` into
  `src/data/` by hand each week, or have the Pi push it to a branch with its own deploy key.
- [ ] Verify each token in `CRAWLERS` against the vendor's own page before a page says what it's for (training,
  search, fetches for a user); link that page.
- [ ] `/ai-crawlers/`: the share blocking each crawler and the share with llms.txt, week by week; how the sites were
  picked and what counts as blocked; the sites answering, N of 10,000.
- [ ] `/ai-crawlers/[token]/` for the crawlers people search ("block GPTBot", "ClaudeBot robots.txt"): what the
  vendor says it does, how to block or allow it, the share blocking it over time, well-known sites that block it.
- [ ] llms.txt checker: show what a site's robots.txt says to each tracked crawler (it already reads robots.txt).
- [ ] Keyword Planner volumes for those page patterns before writing titles.

## 2. Web and marketing trends (the same crawl)

What the tracked sites' home pages are built with and which marketing tools they load, week by week, from the
same 10,000 sites and the same weekly run (started 2026-12-02; the first full crawl ran before it, so its first week
is the next run).

- [x] Detection: `src/lib/siteTech.js` (`TECH`: CMSs, frameworks, hosting from headers, analytics, ads and
  marketing tags, consent banners, JSON-LD and Open Graph; only markers that product alone leaves; ids are stored,
  so only append), tests in `tests/siteTech.test.mjs`. The crawl reads the home page (up to 1.5 MB, the HTML not
  kept; skipped where robots.txt disallows "/") into each row as `[..., home outcome, tech ids]`; bot checks and
  error pages are "didn't answer". In a 150-site trial 68 of 104 answering sites gave a home page.
- Counts are floors: a tool loaded later by another script, or only for browsers, isn't seen. The pages say it's
  what the home page sends to a plain request.
- [ ] Pages: `/trends/web/` (CMS, framework, hosting shares over time), `/trends/marketing/` (analytics, pixels,
  marketing automation, consent, structured data), one per tool people search ("what percentage of websites use
  WordPress", "Next.js usage"), each with the share among sites that answered. Keyword Planner first.
- [ ] Later: Chrome UX Report / HTTP Archive Core Web Vitals by platform (monthly); Census quarterly e-commerce share
  of retail.

## 3. MCP registry growth

- [x] `node scripts/mcp-registry/count.mjs [--out=]` (about 7 minutes: every version, 100 a page) → counts in
  `src/lib/mcpRegistry.js` (tests `tests/mcpRegistry.test.mjs`): servers by status, how active ones run (remote,
  package, both), package registries, GitHub vs domain namespaces, servers and new publishers first published per
  month (so the curve goes back to the registry's launch, 2025-09), publishers and the top 20's share. On 2026-12-02:
  80,467 servers from 48,999 publishers; one account had 4,295 servers and the top 20 had 19.2%, so pages give
  publishers beside servers. The registry doesn't review servers; say so.
- [ ] Weekly on the Pi with the crawl (same `pi-setup.sh`).
- [x] Page `/trends/mcp-servers/` ("how many MCP servers are there", 2026-12-02; `MonthBars.jsx`), linked from
  `/mcp-server-development/` and in the sitemap. Data: `node scripts/trends/publish.mjs` copies the latest reading
  into `src/data/trends/mcpRegistry.json`; commit it after each reading.

## 4. AI use by businesses (Census BTOS)

- [ ] Check the current Business Trends and Outlook Survey release for AI use by industry and state; pages per
  industry for the buyers (distribution, retail, services).
- [ ] Model releases and API prices over time: a hand-kept list, each entry from the vendor's own page.

## 5. AI connectors and status per business tool

`/ai-connectors/[tool]/` for about 20 tools the buyers run (NetSuite, QuickBooks, Shopify, HubSpot, Salesforce,
Stripe, Slack, Xero, Zendesk…): the vendor's official AI connector or MCP server, the community servers, the
tool's live status and this month's incidents, and a link to `/mcp-server-development/`.

- Official connectors are a hand-kept list, each with the vendor's own page as its source. The MCP registry
  (`registry.modelcontextprotocol.io/v0/servers?search=`) is mostly third-party servers: on 2026-12-02 only Stripe
  (`com.stripe/mcp`) and Notion (`com.notion/mcp`) published under their own verified namespace; Shopify had 52
  entries, none from Shopify. Use the registry for the community count and to notice a vendor's own namespace.
- Status: every tool checked runs Statuspage (`/api/v2/summary.json`, `/api/v2/incidents.json`): NetSuite,
  QuickBooks, HubSpot, OpenAI, Claude (`status.claude.com`), GitHub, Shopify (`www.shopifystatus.com`). Quote
  the vendor's own words; a page with no incidents says "none listed", never "no problems".
- [ ] Build after the trend pages.
