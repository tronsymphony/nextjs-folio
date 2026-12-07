// Freezes the sites the AI crawler tracker checks: the top N of one Tranco list (https://tranco-list.eu), saved to
// src/data/aiCrawlerSites.json. The same sites are checked every week, so a change in the shares is a change on the
// sites, not in which sites made the list. Refreeze rarely (a new list starts a new series; ROADMAP.md).
//
//   node scripts/ai-crawlers/freeze-sites.mjs [--date=YYYY-MM-DD] [--top=10000]

import { writeFile } from 'node:fs/promises';

const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
const date = arg('date', yesterday);
const top = Number(arg('top', 10000));

const meta = await fetch(`https://tranco-list.eu/api/lists/date/${date}`).then((r) => r.json());
if (!meta.available) throw new Error(`No Tranco list for ${date}`);
const csv = await fetch(`https://tranco-list.eu/download/${meta.list_id}/${top}`).then((r) => r.text());
const sites = csv
  .split(/\r?\n/)
  .map((line) => line.split(',')[1]?.trim().toLowerCase())
  .filter(Boolean);
if (sites.length !== top) throw new Error(`Expected ${top} sites, got ${sites.length}`);

const out = {
  tranco: { id: meta.list_id, date, url: `https://tranco-list.eu/list/${meta.list_id}/${top}` },
  frozen: new Date().toISOString().slice(0, 10),
  sites,
};
await writeFile(new URL('../../src/data/aiCrawlerSites.json', import.meta.url), `${JSON.stringify(out)}\n`);
console.log(`Froze ${sites.length} sites from Tranco list ${meta.list_id} (${date}).`);
