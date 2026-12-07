// Weekly reading of the official MCP registry (ROADMAP.md, "MCP registry growth"): pages through every version it
// lists and writes the counts (src/lib/mcpRegistry.js) plus every server's name and first publish date.
//
//   node scripts/mcp-registry/count.mjs [--out=scripts/.cache/mcp-registry]
//
// Writes <out>/<date>.json (counts), <out>/<date>.servers.json.gz (one row per server, for "new this week") and
// rewrites <out>/weeks.json (every reading's counts, without the month table, which only the latest needs).

import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { serversFrom, summarizeRegistry } from '../../src/lib/mcpRegistry.js';

const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const OUT = path.resolve(arg('out', 'scripts/.cache/mcp-registry'));
const API = 'https://registry.modelcontextprotocol.io/v0/servers';

async function page(cursor) {
  const url = `${API}?limit=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`;
  // A dropped connection or an error answer is tried again, up to 5 times, waiting longer each time.
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'CasaDevBot/1.0 (+https://www.casa-dev.com/mcp-server-development/)' } });
      if (res.ok) return await res.json();
      if (attempt === 5) throw new Error(`${res.status} for ${url}`);
    } catch (err) {
      if (attempt === 5) throw err;
    }
    await new Promise((r) => setTimeout(r, 3000 * attempt));
  }
}

const entries = [];
let cursor = null;
do {
  const { servers, metadata } = await page(cursor);
  entries.push(...servers);
  cursor = metadata?.nextCursor || null;
} while (cursor);

const servers = serversFrom(entries);
const date = new Date().toISOString().slice(0, 10);
const reading = { date, read: new Date().toISOString(), source: API, versions: entries.length, ...summarizeRegistry(servers) };

await mkdir(OUT, { recursive: true });
await writeFile(path.join(OUT, `${date}.json`), `${JSON.stringify(reading, null, 2)}\n`);
const rows = servers.map((s) => [s.name, s.first, s.status, s.remote ? 1 : 0, s.packages.join(' ')]);
await writeFile(path.join(OUT, `${date}.servers.json.gz`), gzipSync(JSON.stringify(rows)));
const weeks = [];
for (const name of (await readdir(OUT)).filter((n) => /^\d{4}-\d{2}-\d{2}\.json$/.test(n)).sort()) {
  const { firstPublishedByMonth, newPublishersByMonth, ...rest } = JSON.parse(await readFile(path.join(OUT, name), 'utf8'));
  weeks.push(rest);
}
await writeFile(path.join(OUT, 'weeks.json'), `${JSON.stringify(weeks)}\n`);

console.log(`${reading.servers} servers (${reading.versions} versions) from ${reading.publishers} publishers; active ${reading.active.count}; top 20 publishers ${reading.top20PublisherShare}%.`);
console.log('By status:', reading.byStatus);
console.log('Active:', reading.active);
console.log('First published by month:', reading.firstPublishedByMonth);
console.log('New publishers by month:', reading.newPublishersByMonth);
