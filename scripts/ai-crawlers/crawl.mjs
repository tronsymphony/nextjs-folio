// The weekly AI crawler check (ROADMAP.md, "AI crawler access tracker"): for every site in src/data/aiCrawlerSites.json,
// reads robots.txt and llms.txt and records what robots.txt says to each tracked AI crawler and whether llms.txt is
// there, then reads the home page for what it's built with and which marketing tools it loads (src/lib/siteTech.js;
// the HTML isn't kept). Three requests a site, as CasaDevBot; llms.txt and the home page are skipped where robots.txt
// asks us to stay off them.
//
//   node scripts/ai-crawlers/crawl.mjs [--out=scripts/.cache/ai-crawlers] [--limit=N] [--concurrency=32]
//
// Writes <out>/<date>.json.gz (every site's row) and <out>/<date>.summary.json, then rewrites <out>/weeks.json, the
// list of every summary in <out>, which is what the pages will read. Each site's row is also appended to
// <out>/<date>.partial.jsonl as it's checked, so a stopped run started again the same day picks up where it left off.

import { appendFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { safeFetch } from '../../src/lib/safeFetch.js';
import { TECH, detectTech, homeOutcome, summarizeTech } from '../../src/lib/siteTech.js';
import { CRAWLERS, crawlerVerdicts, llmsVerdict, pathAllowed, robotsOutcome, summarize, LLMS } from '../../src/lib/aiCrawlers.js';

const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const OUT = path.resolve(arg('out', 'scripts/.cache/ai-crawlers'));
const LIMIT = Number(arg('limit', 0));
const CONCURRENCY = Number(arg('concurrency', 32));
const TOKEN = 'CasaDevBot';
const USER_AGENT = `${TOKEN}/1.0 (+https://www.casa-dev.com/seo/llms-txt/)`;
const SITE_BUDGET_MS = 45000; // a site that trickles is given up on, not waited for

const list = JSON.parse(await readFile(new URL('../../src/data/aiCrawlerSites.json', import.meta.url), 'utf8'));
const sites = LIMIT ? list.sites.slice(0, LIMIT) : list.sites;

const get = (url, maxBytes) => safeFetch(url, { timeoutMs: 10000, maxBytes, userAgent: USER_AGENT });
const withBudget = (promise) =>
  Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('site budget')), SITE_BUDGET_MS))]);

// The site's robots.txt at the bare domain, or at www when the bare domain doesn't answer at all.
async function fetchRobots(domain) {
  for (const host of [domain, `www.${domain}`]) {
    try {
      return await get(`https://${host}/robots.txt`, 512 * 1024);
    } catch {
      // try the next host
    }
  }
  return null;
}

// Row: [domain, robots outcome, crawler verdicts, llms letter, home outcome, tech ids].
async function checkSite(domain) {
  const robots = await fetchRobots(domain);
  const outcome = robotsOutcome(robots);
  if (outcome === 'error') return [domain, 'error', '', LLMS.error, 'error', []];
  const text = outcome === 'ok' ? robots.body : '';
  const verdicts = outcome === 'ok' ? crawlerVerdicts(text) : 'N'.repeat(CRAWLERS.length);
  const origin = new URL(robots.url).origin;
  const fetchOrNull = (url, maxBytes) => get(url, maxBytes).catch(() => null);

  let llms = LLMS.skipped;
  if (pathAllowed(text, TOKEN, '/llms.txt')) llms = llmsVerdict(await fetchOrNull(`${origin}/llms.txt`, 256 * 1024));

  let home = 'skipped';
  let tech = [];
  if (pathAllowed(text, TOKEN, '/')) {
    const res = await fetchOrNull(`${origin}/`, 1536 * 1024);
    home = homeOutcome(res);
    if (home === 'ok') tech = detectTech(res);
  }
  return [domain, outcome, verdicts, llms, home, tech];
}

async function pool(items, size, work, onRow) {
  let next = 0;
  let done = 0;
  const worker = async () => {
    while (next < items.length) {
      const item = items[next++];
      await onRow(await work(item).catch(() => [item, 'error', '', LLMS.error, 'error', []]));
      if (++done % 500 === 0) console.log(`${done} / ${items.length}`);
    }
  };
  await Promise.all(Array.from({ length: size }, worker));
}

await mkdir(OUT, { recursive: true });
const date = new Date().toISOString().slice(0, 10);
const partial = path.join(OUT, `${date}.partial.jsonl`);
const found = new Map();
const previous = await readFile(partial, 'utf8').catch(() => '');
for (const line of previous.split('\n').filter(Boolean)) {
  const row = JSON.parse(line);
  found.set(row[0], row);
}
const startedAt = found.size ? JSON.parse(await readFile(`${partial}.start`, 'utf8')) : new Date().toISOString();
if (!found.size) await writeFile(`${partial}.start`, JSON.stringify(startedAt));
else console.log(`Resuming: ${found.size} sites already checked today.`);

const todo = sites.filter((d) => !found.has(d));
await pool(todo, CONCURRENCY, (domain) => withBudget(checkSite(domain)), async (row) => {
  found.set(row[0], row);
  await appendFile(partial, `${JSON.stringify(row)}\n`);
});
const rows = sites.map((d) => found.get(d));
const snapshot = {
  date,
  startedAt,
  finishedAt: new Date().toISOString(),
  tranco: list.tranco,
  userAgent: USER_AGENT,
  crawlers: CRAWLERS.map((c) => c.token),
  tech: TECH.map((t) => t.id),
  rows,
};
const summary = { date: snapshot.date, startedAt, finishedAt: snapshot.finishedAt, tranco: list.tranco, ...summarize(snapshot), tech: summarizeTech(rows) };

await writeFile(path.join(OUT, `${snapshot.date}.json.gz`), gzipSync(JSON.stringify(snapshot)));
await writeFile(path.join(OUT, `${snapshot.date}.summary.json`), `${JSON.stringify(summary, null, 2)}\n`);
const weeks = [];
for (const name of (await readdir(OUT)).filter((n) => n.endsWith('.summary.json')).sort()) {
  weeks.push(JSON.parse(await readFile(path.join(OUT, name), 'utf8')));
}
await writeFile(path.join(OUT, 'weeks.json'), `${JSON.stringify(weeks)}\n`);
await rm(partial);
await rm(`${partial}.start`);

const top = summary.crawlers.toSorted((a, b) => b.blocked - a.blocked).slice(0, 5);
console.log(`${summary.answered} of ${summary.sites} sites answered; ${summary.anyAiBlockedShare}% block at least one AI crawler.`);
console.log(top.map((c) => `${c.token} ${c.blockedShare}%`).join(', '));
console.log(`llms.txt: ${summary.llms.yes} of ${summary.llms.answered} (${summary.llms.yesShare}%).`);
console.log(`Home pages read: ${summary.tech.answered}.`);
console.log(summary.tech.tools.filter((t) => t.count).toSorted((a, b) => b.count - a.count).map((t) => `${t.name} ${t.share}%`).join(', '));
