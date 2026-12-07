// node --test tests/siteTech.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TECH, detectTech, homeOutcome, summarizeTech } from '../src/lib/siteTech.js';

const page = (body, headers = {}) => ({ status: 200, headers, body: `<!doctype html><html><head></head><body>${body}${' '.repeat(600)}</body></html>` });

test('ids are unique (they are stored in snapshots)', () => {
  assert.equal(new Set(TECH.map((t) => t.id)).size, TECH.length);
});

test('markers in the HTML', () => {
  const found = detectTech(page(`
    <link rel="stylesheet" href="/wp-content/themes/x/style.css">
    <script id="__NEXT_DATA__" type="application/json">{}</script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-ABC"></script>
    <script src="https://connect.facebook.net/en_US/fbevents.js"></script>
    <script type="application/ld+json">{}</script>
    <meta property="og:title" content="x">`));
  assert.deepEqual(found, ['wordpress', 'nextjs', 'ga4', 'meta-pixel', 'json-ld', 'open-graph']);
});

test('markers in the headers', () => {
  const found = detectTech(page('', { server: 'cloudflare', 'cf-ray': 'abc', 'x-vercel-id': 'sfo1::x', 'x-powered-by': 'Next.js' }));
  assert.deepEqual(found, ['nextjs', 'cloudflare', 'vercel']);
});

test('a plain page matches nothing', () => {
  assert.deepEqual(detectTech(page('<p>Hello, jquery fans. We love WordPress and Shopify.</p>')), []);
});

test('bot checks and error pages are not home pages', () => {
  assert.equal(homeOutcome(page('')), 'ok');
  assert.equal(homeOutcome({ status: 403, headers: {}, body: '' }), 'error');
  assert.equal(homeOutcome({ status: 200, headers: { 'cf-mitigated': 'challenge' }, body: page('').body }), 'error');
  assert.equal(homeOutcome({ status: 200, headers: {}, body: `<html><head><title>Just a moment...</title>${' '.repeat(600)}` }), 'error');
  assert.equal(homeOutcome({ status: 200, headers: {}, body: '<html></html>' }), 'error');
  assert.equal(homeOutcome(null), 'error');
});

test('shares count only the home pages read', () => {
  const s = summarizeTech([
    ['a.com', 'ok', '', 'N', 'ok', ['wordpress', 'ga4']],
    ['b.com', 'ok', '', 'N', 'ok', ['ga4']],
    ['c.com', 'ok', '', 'N', 'error', []],
    ['d.com', 'ok', '', 'N', 'skipped', []],
    ['e.com', 'ok', '', 'N'],
  ]);
  assert.equal(s.answered, 2);
  assert.equal(s.tools.find((t) => t.id === 'ga4').share, 100);
  assert.equal(s.tools.find((t) => t.id === 'wordpress').share, 50);
});
