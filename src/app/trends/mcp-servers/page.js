import HomeFollow from '../../../components/home-follow';
import Footer from '../../../components/footer';
import JsonLd from '../../../components/JsonLd';
import MonthBars from '../../../components/trends/MonthBars';
import { Accent, PrimaryCta, SecondaryCta } from '../../../components/ui/Cta';
import { Block, Callout, DataTable, FaqList, LinkRows, PageHero, Prose, formatDay } from '../../../components/ui/Page';
import { breadcrumbNode, faqNode, graph } from '../../../lib/schema';
import data from '../../../data/trends/mcpRegistry.json';

// ROADMAP.md item 3. Numbers come from the official MCP registry's own list (scripts/mcp-registry/count.mjs, then
// scripts/trends/publish.mjs into src/data/trends/mcpRegistry.json); nothing here is typed by hand. What the registry
// checks is from its README and docs/reference/server-json/official-registry-requirements.md (read 2026-12-02):
// namespace and package ownership; it calls itself a lightweight metadata service and leaves curation to clients.

const { latest } = data;
const fmt = (n) => n.toLocaleString('en-US');
const pct = (n, of) => `${Math.round((n / of) * 1000) / 10}%`;
const monthName = (ym) => new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' });

const partialMonth = latest.date.slice(0, 7);
const months = Object.entries(latest.firstPublishedByMonth);
const publisherMonths = Object.entries(latest.newPublishersByMonth);
const fullMonths = months.filter(([ym]) => ym !== partialMonth);
const [lastYm, lastServers] = fullMonths.at(-1);
const lastPublishers = latest.newPublishersByMonth[lastYm];
const sixBack = fullMonths.at(-7);
const active = latest.active;
const deprecated = latest.byStatus.deprecated || 0;

const REGISTRY_NAMES = { npm: 'npm', pypi: 'PyPI', oci: 'Docker / OCI image', mcpb: 'MCP bundle (.mcpb)', nuget: 'NuGet', cargo: 'Cargo (crates.io)' };

export const metadata = {
  title: 'How Many MCP Servers Are There? The Official Registry, Month by Month',
  description: `The official MCP registry listed ${fmt(latest.servers)} MCP servers from ${fmt(latest.publishers)} publishers on ${formatDay(latest.date)}, with ${fmt(lastServers)} first published in ${monthName(lastYm)}. Counted weekly from the registry's own list: growth by month, remote vs installed servers, and who publishes them.`,
  alternates: { canonical: '/trends/mcp-servers/' },
};

const faqs = [
  {
    q: 'How many MCP servers are there?',
    a: `The official MCP registry listed ${fmt(latest.servers)} servers on ${formatDay(latest.date)}, from ${fmt(latest.publishers)} publishers; ${fmt(active.count)} were active and ${fmt(deprecated)} deprecated. Servers that exist only on GitHub or inside a company aren’t in the registry, so the true number is higher.`,
  },
  {
    q: 'What is the MCP registry?',
    a: 'The official list of publicly available MCP servers, run by the Model Context Protocol project at registry.modelcontextprotocol.io. Publishers list their servers there; MCP clients and marketplaces read the list. It launched as a preview in September 2025.',
  },
  {
    q: 'Does the registry check that a server is good or safe?',
    a: 'No. It checks that publishers own the name they publish under and the packages they point to. It doesn’t test what a server does or rank servers; its design leaves choosing and curating to the marketplaces and clients built on it. Check a server yourself before connecting it to your systems.',
  },
  {
    q: 'What’s the difference between a remote and an installed MCP server?',
    a: 'A remote server runs at a web address, and an assistant such as Claude or ChatGPT connects to it over the internet. An installed one is a package (npm, PyPI, a Docker image…) that runs on your own machine or server. Some servers offer both.',
  },
];

export default function McpServerTrendsPage() {
  return (
    <>
      <HomeFollow />
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['MCP server development', '/mcp-server-development/'],
            ['MCP servers by month', '/trends/mcp-servers/'],
          ]),
          faqNode(faqs)
        )}
      />
      <div className="bg-canvas">
        <PageHero
          size="md"
          back={['/mcp-server-development/', 'MCP server development']}
          eyebrow="Trends · Updated weekly"
          title={<>How many MCP servers are there? <Accent>{fmt(latest.servers)} in the official registry.</Accent></>}
          lede={`Counted from the official MCP registry’s own list on ${formatDay(latest.date)}: every server and every version it lists, by the month each server first appeared.`}
          facts={[
            ['Servers listed', fmt(latest.servers)],
            ['Publishers', fmt(latest.publishers)],
            [`First published in ${monthName(lastYm)}`, fmt(lastServers)],
            ['Read on', formatDay(latest.date)],
          ]}
        />

        <Block index="01" label="By month" title={<>New servers each month, <Accent>since the registry opened.</Accent></>} wide>
          <Prose
            paragraphs={[
              `${fmt(lastServers)} servers were first published in ${monthName(lastYm)}, against ${fmt(sixBack[1])} in ${monthName(sixBack[0])}. ${fmt(lastPublishers)} publishers put up their first server that month.`,
              'A few accounts publish hundreds or thousands of servers each, so the second chart counts publishers, each once, in the month of their first server.',
            ]}
          />
          <div className="mt-12 grid gap-14">
            <MonthBars months={months} partialMonth={partialMonth} label="Servers first published" />
            <MonthBars months={publisherMonths} partialMonth={partialMonth} label="New publishers" />
          </div>
          <details className="mt-10 group">
            <summary className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.18em] text-muted hover:text-ink">The numbers as a table</summary>
            <div className="mt-6">
              <DataTable
                columns={['Month', 'Servers first published', 'New publishers']}
                rows={months.map(([ym, n]) => [
                  `${monthName(ym)}${ym === partialMonth ? ' (so far)' : ''}`,
                  fmt(n),
                  fmt(latest.newPublishersByMonth[ym] || 0),
                ])}
              />
            </div>
          </details>
        </Block>

        <Block index="02" label="How they run" title={<>Most are remote: <Accent>a web address an assistant connects to.</Accent></>}>
          <DataTable
            columns={['Active servers', 'Count', 'Share']}
            rows={[
              ['Remote only', fmt(active.remoteOnly), pct(active.remoteOnly, active.count)],
              ['Installed package only', fmt(active.packageOnly), pct(active.packageOnly, active.count)],
              ['Both', fmt(active.both), pct(active.both, active.count)],
              ['Neither listed', fmt(active.neither), pct(active.neither, active.count)],
            ]}
          />
          <p className="mt-12 mb-6 text-lg text-muted max-w-3xl">Where the installed ones come from (a server can offer several):</p>
          <DataTable
            columns={['Package type', 'Active servers']}
            rows={Object.entries(active.packageRegistries)
              .sort((a, b) => b[1] - a[1])
              .map(([key, n]) => [REGISTRY_NAMES[key] || key, fmt(n)])}
          />
        </Block>

        <Block index="03" label="Who publishes">
          <DataTable
            columns={['Published under', 'Active servers', 'Share']}
            rows={[
              ['A GitHub account (io.github.…)', fmt(active.namespaces.github || 0), pct(active.namespaces.github || 0, active.count)],
              ['A domain the publisher proved it owns', fmt(active.namespaces.domain || 0), pct(active.namespaces.domain || 0, active.count)],
            ]}
          />
          <p className="mt-8 text-lg text-muted leading-relaxed max-w-3xl">
            The largest publisher lists {fmt(latest.largestPublisherServers)} servers, and the 20 largest together list{' '}
            {latest.top20PublisherShare}% of all servers. To publish under a GitHub name you sign in as that account; to publish under a
            domain you prove you own it.
          </p>
        </Block>

        <Block index="04" label="What it means">
          <Callout label="What the count is">
            A count of listings, not of servers in use. The registry checks that a publisher owns the name and packages it lists; it
            doesn’t test what a server does, and it leaves curation to the marketplaces and clients that read it. Many servers,
            including private ones inside companies, are never listed.
          </Callout>
        </Block>

        <Block index="05" label="How it’s counted">
          <Prose
            paragraphs={[
              `Every week we read the whole list at registry.modelcontextprotocol.io (${fmt(latest.versions)} versions this time) and count each server once, under the date its first version was published. Status, transport and packages come from its latest version. Deprecated servers stay in the monthly counts; a server its publisher deletes leaves the list, so earlier months can still change a little.`,
              'The registry is still a preview, and its own README says data resets may occur; if one happens, this page will say so.',
            ]}
          />
        </Block>

        <Block index="06" label="Related">
          <LinkRows
            items={[
              { href: '/mcp-server-development/', tag: 'Service', title: 'Custom MCP servers', body: 'Your systems inside Claude and ChatGPT, read-only first.' },
              { href: '/ai-integration/', tag: 'Service', title: 'AI integration', body: 'Assistants and automations connected to your business tools.' },
            ]}
          />
          <div className="mt-10 flex flex-wrap gap-3">
            <PrimaryCta href="/call/">Book a free 30-min call</PrimaryCta>
            <SecondaryCta href="/mcp-server-development/">MCP server development</SecondaryCta>
          </div>
        </Block>

        <Block index="07" label="Questions">
          <FaqList faqs={faqs} />
        </Block>
      </div>
      <Footer />
    </>
  );
}
