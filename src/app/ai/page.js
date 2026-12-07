import Link from 'next/link';
import { ArrowUpRight, FileSearch, MessageSquareText, PlugZap, ShieldCheck } from 'lucide-react';
import HomeFollow from '../../components/home-follow';
import Footer from '../../components/footer';
import JsonLd from '../../components/JsonLd';
import ClosingCall from '../../components/ClosingCall';
import AiTools from '../../components/ai/AiTools';
import { Button, WRAP } from '../../components/home-product/ProductHero';
import { SectionTitle } from '../../components/home-product/ProductSections';
import { publishedGuides } from '../../data/appAuditGuides';
import { ORG_ID, breadcrumbNode, graph, url } from '../../lib/schema';

// The AI hub (asked 2026-12-03, "a hub for things about ai, using ai in web development and business"): one page that
// gathers the site's AI services, guides and tools for business owners, in plain words, grouped by what AI does for
// the business. Every page it links already exists and keeps its URL (they hold the AI impressions: the app-security
// guides ~420 in 90 days, AI integration and AI search near page one), so the hub only adds links into them.
// The app-audit guides are a section but not pushed: people building apps with AI tools are not the main audience
// (2026-10-11). The rules repeat /ai-integration/'s guardrails.

const TITLE = 'AI for Business: Get Found, Cut Busywork, Build Safely';
const DESCRIPTION =
  'Where AI helps a business today, in plain words: showing up in ChatGPT and Google’s AI answers, ChatGPT and Claude connected to your own tools, emailed orders read for you, and apps built with AI checked before launch. Plus the popular AI tools and what businesses use them for. Guides, free tools and services from a Los Angeles engineer.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ai/' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/ai/' },
};

const PARTS = [
  {
    id: 'found',
    Icon: MessageSquareText,
    kicker: 'Get found',
    title: 'Show up when people ask AI',
    body: 'More people ask ChatGPT, Perplexity or Google’s AI answers what to buy and who to call. Those answers come from pages the AI crawlers can read and trust, so the work is making yours one of them.',
    example: 'Example: someone asks ChatGPT for “forklift rental in Long Beach”, and your rentals page is one it can read and cite.',
    links: [
      ['/seo/ai-search-optimization/', 'AI search optimization', 'Service'],
      ['/seo/llms-txt/', 'What is llms.txt, and do you need one?', 'Guide'],
      ['/tools/llms-txt-checker/', 'llms.txt checker and generator', 'Free tool'],
      ['/seo/technical-seo-audit/', 'Technical SEO audit, AI crawlers included', 'Audit'],
    ],
  },
  {
    id: 'tools',
    Icon: PlugZap,
    kicker: 'Connect',
    title: 'ChatGPT and Claude, inside your own tools',
    body: 'An assistant only knows what someone pastes into it, until it is connected to your store, CRM, books or database. Then it can look up an order, a customer’s history or this month’s invoices, limited to what you allow.',
    example: 'Example: “Which open orders from Bayside Produce ship this week?” answered from NetSuite, in Slack.',
    links: [
      ['/ai-integration/', 'AI integration services', 'Service'],
      ['/mcp-server-development/', 'Custom MCP servers for Claude and ChatGPT', 'Service'],
      ['/netsuite/netsuite-ai/', 'What AI in NetSuite actually does', 'Guide'],
    ],
  },
  {
    id: 'busywork',
    Icon: FileSearch,
    kicker: 'Cut busywork',
    title: 'Emailed orders and invoices, read for you',
    body: 'Purchase orders, invoices and forms that arrive as PDFs get read by AI, then checked by code against your price list and customers, and saved as drafts. Anything that doesn’t match waits for a person with the reason.',
    example: 'Example: a PDF order with an old price and an unknown product code is held, with both reasons, instead of saved.',
    links: [
      ['/ai-document-processing/', 'AI document processing', 'Service'],
      ['/sales-order-automation/', 'Sales order automation', 'Service'],
      ['/sales-order-automation/example/', 'Watch three purchase orders go through', 'Worked example'],
    ],
  },
  {
    id: 'build',
    Icon: ShieldCheck,
    kicker: 'Build safely',
    title: 'Built an app with AI? Check it before launch',
    body: 'Lovable, Bolt, Cursor and Claude Code get an app working fast. What they often leave open is who can read whose data, where the keys are, and what happens when a payment fails.',
    example: 'Example: a table every logged-out visitor can read, found before real customers sign up.',
    links: [
      ['/ai-app-audit/', 'AI-built app audit', 'Audit'],
      ...publishedGuides().map((g) => [`/ai-app-audit/${g.slug}/`, g.h1.charAt(0).toUpperCase() + g.h1.slice(1), 'Guide']),
    ],
  },
];

// Plain questions people ask, each answered on one page.
const QUESTIONS = [
  ['Which AI tools should a small business use?', '/ai/tools/'],
  ['Can ChatGPT recommend my business?', '/seo/ai-search-optimization/'],
  ['How do I connect ChatGPT or Claude to my business systems?', '/ai-integration/'],
  ['Can AI type in the orders we get by email?', '/ai-document-processing/'],
  ['What is MCP, and does my business need it?', '/mcp-server-development/'],
  ['What is llms.txt?', '/seo/llms-txt/'],
  ['What does AI in NetSuite do today?', '/netsuite/netsuite-ai/'],
  ['Is my Lovable app secure?', '/ai-app-audit/lovable-app-security/'],
];

// From /ai-integration/'s limits: how every AI piece here is built.
const RULES = [
  ['Read-only first', 'It starts by reading. Each thing it may change is added on purpose.'],
  ['Drafts, not final records', 'What it creates waits for a person until it has earned trust on real work.'],
  ['Code checks the model', 'Prices, customers and duplicates are checked against your system by code, not by the model’s judgment.'],
  ['Keys stay on the server', 'API keys never reach a browser, a prompt or a shared document.'],
];

const KIND_STYLE = {
  Service: 'bg-ink text-canvas',
  Audit: 'bg-ink text-canvas',
  Guide: 'bg-accent/10 text-accent',
  'Free tool': 'bg-emerald-50 text-emerald-700',
  'Worked example': 'bg-amber-50 text-amber-800',
};

function Part({ part, n }) {
  const { Icon } = part;
  return (
    <article id={part.id} className="scroll-mt-28 rounded-3xl border border-line bg-surface p-5 sm:p-7 md:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-muted">
          <span className="text-faint">0{n} · </span>
          {part.kicker}
        </p>
      </div>
      <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] md:text-[28px]">{part.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{part.body}</p>
      <p className="mt-4 rounded-xl border-l-2 border-accent bg-canvas px-4 py-3 text-[15px] text-ink/80">{part.example}</p>
      <ul className="mt-6 divide-y divide-line border-t border-line">
        {part.links.map(([href, label, kind]) => (
          <li key={href}>
            <Link href={href} className="group flex items-center gap-3 py-3 !text-ink">
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${KIND_STYLE[kind]}`}>{kind}</span>
              <span className="flex-1 font-medium group-hover:text-accent">{label}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function AiHub() {
  const pages = PARTS.flatMap((p) => p.links.map(([href, label]) => [href, label]));
  return (
    <>
      <JsonLd
        data={graph(
          {
            '@type': 'CollectionPage',
            '@id': url('/ai/#page'),
            name: TITLE,
            description: DESCRIPTION,
            url: url('/ai/'),
            publisher: { '@id': ORG_ID },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: pages.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: url(href) })),
            },
          },
          breadcrumbNode([
            ['Home', '/'],
            ['AI for business', '/ai/'],
          ])
        )}
      />
      <HomeFollow />
      <main className="bg-canvas">
        <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
          <div className={WRAP}>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-[13px] font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              AI for business · Los Angeles & Southern California
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.3rem,5vw,4.2rem)] font-semibold leading-[1.0] tracking-[-0.045em] [text-wrap:balance]">
              Put AI to work <span className="text-accent">where your business already runs.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Where AI helps a business today, in plain words: being found when people ask ChatGPT, assistants that can look things up in your own
              tools, orders typed in for you, and apps built with AI checked before launch. Each part has the guides, free tools and service behind it.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/call/">Book a free 30-min call</Button>
              <Button href="/sales-order-automation/example/" quiet>
                See AI read an order
              </Button>
            </div>
            <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2">
              {PARTS.map((p, i) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium !text-ink hover:border-accent hover:!text-accent"
                >
                  <span className="text-faint">0{i + 1}</span>
                  {p.kicker}
                </a>
              ))}
              <a
                href="#ai-tools"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium !text-ink hover:border-accent hover:!text-accent"
              >
                <span className="text-faint">05</span>
                Popular AI tools
              </a>
            </nav>
          </div>
        </section>

        <section className="pb-14 md:pb-24">
          <div className={`${WRAP} grid gap-4 lg:grid-cols-2`}>
            {PARTS.map((p, i) => (
              <Part key={p.id} part={p} n={i + 1} />
            ))}
          </div>
        </section>

        <AiTools />

        <section className="border-y border-line bg-surface py-14 md:py-24">
          <div className={`${WRAP} grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16`}>
            <SectionTitle eyebrow="Start with a question" title="What people ask first.">
              Each one is answered on its own page, in plain words.
            </SectionTitle>
            <ul className="divide-y divide-line border-y border-line">
              {QUESTIONS.map(([q, href]) => (
                <li key={href}>
                  <Link href={href} className="group flex items-center justify-between gap-4 py-4 text-lg font-medium !text-ink">
                    <span className="group-hover:text-accent">{q}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-faint group-hover:text-accent" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 md:py-24">
          <div className={WRAP}>
            <SectionTitle eyebrow="How it’s built" title="AI that can only do what you allow.">
              The same four rules for every assistant, pipeline and feature, so a wrong answer costs a minute of review, not a wrong order.
            </SectionTitle>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RULES.map(([title, body], i) => (
                <li key={title} className="rounded-2xl border border-line bg-surface p-5">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[12px] font-semibold text-canvas">{i + 1}</span>
                  <p className="mt-4 font-semibold tracking-[-0.02em]">{title}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[15px]">
              <Link href="/ai-integration/#limits" className="font-medium !text-accent underline-offset-4 hover:underline">
                All six limits, on the AI integration page →
              </Link>
            </p>
          </div>
        </section>

        <ClosingCall />
      </main>
      <Footer cta={false} />
    </>
  );
}
