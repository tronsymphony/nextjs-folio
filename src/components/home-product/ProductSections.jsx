import Link from 'next/link';
import { LINES } from '../home/heroCopy';
import { WRAP } from './ProductHero';
import { AuditChecklist, BrowserShot, SyncMap } from './PillarVisuals';
import { OFFERS, formatUSD } from '../../lib/site';

// The product homepage's middle: the three parts of the work, each with what breaks today, how it starts and the
// pages that go deeper. The integration symptoms come from heroCopy's LINES so the live homepage says the same.

export function SectionTitle({ eyebrow, title, children, center = false }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance] heading-sheen">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  );
}

const sync = LINES.find((l) => l.id === 'integrations');
const orders = LINES.find((l) => l.id === 'orders');

// No price for design work yet (OFFERS has none), so it says how it's priced rather than a number.
const PILLARS = [
  {
    id: 'design',
    title: 'Design & development',
    body: 'Websites and storefronts on Shopify, headless or custom Next.js: fast on phones, accessible, and easy for your team to update.',
    symptoms: ['The site looks dated and is slow on phones.', 'Every change waits on a developer or a plugin.', 'The store theme can’t do what the business needs.'],
    start: 'Fixed scope, quoted after a call',
    links: [
      ['/work/bulletproof-headless-shopify/', 'Headless Shopify storefront'],
      ['/work/total-warehouse-netsuite-digital-showroom/', 'NetSuite-connected showroom'],
      ['/services/', 'All capabilities'],
    ],
  },
  {
    id: 'search',
    title: 'Search & marketing',
    body: 'Technical SEO, pages built for what your customers search, and being cited in AI answers like ChatGPT and Google’s AI Overviews.',
    symptoms: ['Traffic is flat and nobody can say why.', 'Your products don’t show up for what customers search.', 'AI assistants recommend competitors, not you.'],
    start: `Audit ${formatUSD(OFFERS.seoAudit.price)}`,
    links: [
      ['/seo/', 'SEO & AI search'],
      ['/seo/technical-seo-audit/', 'Technical SEO audit'],
      ['/seo/ai-search-optimization/', 'AI search optimization'],
    ],
  },
  {
    id: 'systems',
    title: 'Integrations & automation',
    body: 'Store, CRM and ERP in sync, and orders from email entered for you: NetSuite, Shopify, Salesforce, HubSpot, QuickBooks and EDI partners.',
    symptoms: [sync.symptoms[0], sync.symptoms[1], orders.symptoms[0]],
    start: `Audit ${formatUSD(OFFERS.audit.price)} · builds from ${formatUSD(OFFERS.implementationFrom)}`,
    links: [
      ['/netsuite/', 'NetSuite integration guides'],
      ['/sales-order-automation/example/', 'See a PO go through it'],
      ['/netsuite/netsuite-rental-management/', 'Equipment rental on NetSuite'],
      ['/netsuite/netsuite-ai/', 'AI in NetSuite'],
    ],
  },
];

function Card({ pillar, visual, className = '', split = false, delay = 0 }) {
  return (
    <article
      data-reveal
      style={{ '--reveal-delay': `${delay}ms` }}
      className={`flex flex-col gap-6 rounded-3xl border border-line bg-canvas p-5 sm:gap-8 sm:p-6 md:p-8 ${split ? 'md:grid md:grid-cols-2 md:items-center md:gap-12' : ''} ${className}`}
    >
      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.03em]">{pillar.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{pillar.body}</p>
        <ul className="mt-5 space-y-1.5 text-[15px]">
          {pillar.symptoms.map((s) => (
            <li key={s} className="flex gap-2.5">
              <span className="mt-[0.55em] h-1 w-3 shrink-0 rounded-full bg-ink/25" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-6 inline-flex rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">{pillar.start}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px]">
          {pillar.links.map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="font-medium !text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-accent hover:!text-accent">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={split ? '' : 'mt-auto'}>{visual}</div>
    </article>
  );
}

export function Pillars() {
  const [design, search, systems] = PILLARS;
  return (
    <section className="py-14 md:py-24 bg-surface border-y border-line">
      <div className={WRAP}>
        <div data-reveal>
          <SectionTitle eyebrow="What I do" title="Three parts of one job.">
            A business that sells online needs its site, its search and its systems to work together. Take one, or all three.
          </SectionTitle>
        </div>
        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-12">
          <Card pillar={design} delay={0} className="md:col-span-7" visual={<BrowserShot src="/images/bulletproof.jpg" url="bulletproof.com" />} />
          <Card pillar={search} delay={100} className="md:col-span-5" visual={<AuditChecklist />} />
          <Card pillar={systems} delay={140} className="md:col-span-12" split visual={<SyncMap />} />
        </div>
      </div>
    </section>
  );
}
