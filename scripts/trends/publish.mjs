// Copies the latest trend readings from the script caches into src/data/trends/, which the pages read
// (ROADMAP.md). Run after a reading, check the diff, commit.
//
//   node scripts/trends/publish.mjs [--mcp=scripts/.cache/mcp-registry]

import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const MCP = path.resolve(arg('mcp', 'scripts/.cache/mcp-registry'));

const readings = (await readdir(MCP)).filter((n) => /^\d{4}-\d{2}-\d{2}\.json$/.test(n)).sort();
if (!readings.length) throw new Error(`No MCP registry readings in ${MCP}`);
const latest = JSON.parse(await readFile(path.join(MCP, readings.at(-1)), 'utf8'));
const weeks = JSON.parse(await readFile(path.join(MCP, 'weeks.json'), 'utf8'));
const out = new URL('../../src/data/trends/mcpRegistry.json', import.meta.url);
await writeFile(out, `${JSON.stringify({ latest, weeks }, null, 2)}\n`);
console.log(`MCP registry: ${latest.date}, ${latest.servers} servers, ${weeks.length} weekly readings.`);
