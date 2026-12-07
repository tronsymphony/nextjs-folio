// node --test tests/mcpRegistry.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { serversFrom, summarizeRegistry, namespaceKind } from '../src/lib/mcpRegistry.js';

const entry = (name, publishedAt, isLatest, server = {}, status = 'active') => ({
  server: { name, ...server },
  _meta: { 'io.modelcontextprotocol.registry/official': { status, publishedAt, isLatest } },
});

test('namespaces: GitHub sign-in or a domain', () => {
  assert.equal(namespaceKind('io.github.someone/tool'), 'github');
  assert.equal(namespaceKind('com.stripe/mcp'), 'domain');
});

test('versions fold into one server: first publish date, latest version decides the rest', () => {
  const servers = serversFrom([
    entry('com.a/x', '2026-03-05T00:00:00Z', false, { packages: [{ registryType: 'npm' }] }),
    entry('com.a/x', '2025-11-01T00:00:00Z', false),
    entry('com.a/x', '2026-06-01T00:00:00Z', true, { remotes: [{ type: 'streamable-http' }] }),
  ]);
  assert.equal(servers.length, 1);
  assert.deepEqual(servers[0], { name: 'com.a/x', first: '2025-11-01T00:00:00Z', versions: 3, status: 'active', remote: true, packages: [], namespace: 'domain' });
});

test('summary counts active servers by how they run; months count every server', () => {
  const servers = serversFrom([
    entry('com.a/x', '2025-11-01T00:00:00Z', true, { remotes: [{}] }),
    entry('io.github.b/y', '2025-11-20T00:00:00Z', true, { packages: [{ registryType: 'npm' }, { registryType: 'npm' }] }),
    entry('com.c/z', '2026-01-02T00:00:00Z', true, { remotes: [{}], packages: [{ registryType: 'pypi' }] }),
    entry('com.d/old', '2026-01-03T00:00:00Z', true, {}, 'deprecated'),
  ]);
  const s = summarizeRegistry(servers);
  assert.equal(s.servers, 4);
  assert.deepEqual(s.byStatus, { active: 3, deprecated: 1 });
  assert.equal(s.active.remoteOnly, 1);
  assert.equal(s.active.packageOnly, 1);
  assert.equal(s.active.both, 1);
  assert.deepEqual(s.active.packageRegistries, { npm: 1, pypi: 1 });
  assert.deepEqual(s.active.namespaces, { domain: 2, github: 1 });
  assert.deepEqual(s.firstPublishedByMonth, { '2025-11': 2, '2026-01': 2 });
  assert.equal(s.publishers, 4);
  assert.equal(s.top20PublisherShare, 100);
});

test('a publisher counts once, in the month of its first server, whatever the case', () => {
  const s = summarizeRegistry(serversFrom([
    entry('com.a/one', '2026-02-01T00:00:00Z', true),
    entry('com.A/two', '2026-01-15T00:00:00Z', true),
    entry('com.b/one', '2026-02-10T00:00:00Z', true),
  ]));
  assert.equal(s.publishers, 2);
  assert.equal(s.largestPublisherServers, 2);
  assert.deepEqual(s.newPublishersByMonth, { '2026-01': 1, '2026-02': 1 });
});
