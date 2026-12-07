// MCP registry growth (ROADMAP.md, "MCP registry growth"): counts over every version the official registry
// (registry.modelcontextprotocol.io) lists. No Node APIs, so it can be tested on its own; the reading is
// scripts/mcp-registry/count.mjs.

const OFFICIAL = 'io.modelcontextprotocol.registry/official';

// A server's namespace says how its publisher proved who they are: "io.github.<user>" by GitHub sign-in, a reversed
// domain ("com.stripe") by DNS or an HTTP file on that domain.
export const namespaceKind = (name) => (/^io\.github\./i.test(name) ? 'github' : 'domain');

// Every version listed → one entry per server: when its first version was published, and its latest version's status,
// transports and package registries.
export function serversFrom(entries) {
  const byName = new Map();
  for (const { server, _meta } of entries) {
    const meta = _meta?.[OFFICIAL] || {};
    const seen = byName.get(server.name) || { name: server.name, first: meta.publishedAt, latest: null, versions: 0 };
    seen.versions += 1;
    if (meta.publishedAt && (!seen.first || meta.publishedAt < seen.first)) seen.first = meta.publishedAt;
    if (meta.isLatest) seen.latest = { server, meta };
    byName.set(server.name, seen);
  }
  return [...byName.values()].map(({ name, first, latest, versions }) => ({
    name,
    first,
    versions,
    status: latest?.meta.status || 'unknown',
    remote: Boolean(latest?.server.remotes?.length),
    packages: [...new Set((latest?.server.packages || []).map((p) => p.registryType).filter(Boolean))],
    namespace: namespaceKind(name),
  }));
}

// The publisher is the namespace before the slash: one account or domain can publish many servers.
export const publisherOf = (name) => name.split('/')[0].toLowerCase();

function tally(values) {
  const out = {};
  for (const v of values) out[v] = (out[v] || 0) + 1;
  return out;
}

// The numbers for one reading: totals by status, how the active servers are run (a remote endpoint, a package, both),
// package registries, namespace kinds, and servers and new publishers first published per month (all statuses, so
// the curve doesn't change when a server is later deprecated). A few accounts publish thousands of servers, so the
// publisher counts and the top 20 publishers' share go beside the server counts.
export function summarizeRegistry(servers) {
  const active = servers.filter((s) => s.status === 'active');
  const dated = servers.filter((s) => s.first);
  const months = tally(dated.map((s) => s.first.slice(0, 7)));
  const firstByPublisher = new Map();
  for (const s of dated) {
    const p = publisherOf(s.name);
    if (!firstByPublisher.has(p) || s.first < firstByPublisher.get(p)) firstByPublisher.set(p, s.first);
  }
  const perPublisher = Object.values(tally(servers.map((s) => publisherOf(s.name)))).sort((a, b) => b - a);
  const top20 = perPublisher.slice(0, 20).reduce((a, b) => a + b, 0);
  return {
    servers: servers.length,
    publishers: perPublisher.length,
    largestPublisherServers: perPublisher[0] || 0,
    top20PublisherShare: servers.length ? Math.round((top20 / servers.length) * 1000) / 10 : null,
    byStatus: tally(servers.map((s) => s.status)),
    active: {
      count: active.length,
      remoteOnly: active.filter((s) => s.remote && !s.packages.length).length,
      packageOnly: active.filter((s) => !s.remote && s.packages.length).length,
      both: active.filter((s) => s.remote && s.packages.length).length,
      neither: active.filter((s) => !s.remote && !s.packages.length).length,
      packageRegistries: tally(active.flatMap((s) => s.packages)),
      namespaces: tally(active.map((s) => s.namespace)),
    },
    firstPublishedByMonth: Object.fromEntries(Object.entries(months).sort()),
    newPublishersByMonth: Object.fromEntries(Object.entries(tally([...firstByPublisher.values()].map((d) => d.slice(0, 7)))).sort()),
  };
}
