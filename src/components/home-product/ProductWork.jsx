import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Calculator, FileCheck2, FileText, ListChecks, Network, ScanSearch } from 'lucide-react';
import { WRAP } from './ProductHero';
import { SectionTitle } from './ProductSections';
import { getCaseStudy } from '../../data/caseStudies';

// The product homepage's work (a dark band, four projects as large cards) and the free things a visitor can use
// now (the tools and guides, which also keep the old homepage's links to them). Claims come from caseStudies.js.

const WORK = [
  'total-warehouse-netsuite-digital-showroom',
  'safe-streets-map-crash-data-platform',
  'bulletproof-headless-shopify',
  'curb-reader-street-sweeping',
]
  .map(getCaseStudy)
  .filter(Boolean);

function FeaturedWorkCard({ cs }) {
  const metric = cs.metrics?.[0];
  return (
    <Link
      href={`/work/${cs.slug}/`}
      data-reveal
      className="group grid gap-6 overflow-hidden rounded-3xl border border-white/10 bg-surface p-4 !text-ink shadow-[0_24px_70px_-30px_rgb(0_0_0/0.85),inset_0_1px_0_rgb(255_255_255/0.06)] transition-colors hover:border-accent/45 sm:p-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-10"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-canvas-2 ring-1 ring-white/10">
        <Image
          src={cs.heroImage}
          alt={`${cs.client}: ${cs.title}`}
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {metric && (
          <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-[#08090c]/85 px-3.5 py-1 text-[13px] text-ink backdrop-blur">
            <strong className="font-semibold">{metric.value}</strong> {metric.label.toLowerCase()}
          </span>
        )}
      </div>
      <div className="flex flex-col justify-center">
        <p className="flex items-center gap-2 text-sm text-accent">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em]">Featured</span>
          <span aria-hidden="true" className="text-faint">·</span>
          <span className="text-muted">{cs.client} · {cs.industry}</span>
        </p>
        <h3 className="mt-2.5 text-2xl font-semibold leading-snug tracking-[-0.025em] text-ink sm:text-3xl">{cs.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">{cs.summary}</p>
        {cs.stack?.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {[...(cs.integrations || []), ...cs.stack].slice(0, 5).map((tag) => (
              <li key={tag} className="rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
          Read the case study
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function WorkCard({ cs, delay = 0 }) {
  const metric = cs.metrics?.[0];
  const own = cs.client.includes('(own product)');
  return (
    <Link
      href={`/work/${cs.slug}/`}
      data-reveal
      style={{ '--reveal-delay': `${delay}ms` }}
      className="group block !text-ink"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-canvas-2 ring-1 ring-white/10 transition-colors group-hover:ring-accent/45">
        <Image
          src={cs.heroImage}
          alt={`${cs.client.replace(' (own product)', '')}: ${cs.title}`}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 560px, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {metric && (
          <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-[#08090c]/85 px-3 py-1 text-[13px] text-ink backdrop-blur">
            <strong className="font-semibold">{metric.value}</strong> {metric.label.toLowerCase()}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-faint">
            {cs.client.replace(' (own product)', '')} · {own ? 'My own product' : cs.industry}
          </p>
          <h3 className="mt-1 text-lg font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-accent sm:text-xl">{cs.title}</h3>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-faint transition-colors group-hover:text-accent" aria-hidden="true" />
      </div>
    </Link>
  );
}

export function Work() {
  const [featured, ...rest] = WORK;
  return (
    <section className="relative border-y border-line bg-[#050608] py-16 text-ink md:py-24">
      <div className={WRAP}>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">The work</p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] heading-sheen">Work you can open.</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              The NetSuite showroom I build and run as Total Warehouse’s engineer, a headless storefront, and two products of my own, designed, built and grown in search end to end.
            </p>
          </div>
          <Link href="/work/" className="font-medium !text-ink underline decoration-white/25 underline-offset-4 hover:!text-accent hover:decoration-accent transition-colors">
            All case studies
          </Link>
        </div>
        {featured && (
          <div className="mt-8 md:mt-12">
            <FeaturedWorkCard cs={featured} />
          </div>
        )}
        <div className="mt-8 grid gap-x-6 gap-y-10 md:mt-10 md:grid-cols-3 md:gap-y-12">
          {rest.map((cs, i) => (
            <WorkCard key={cs.slug} cs={cs} delay={i * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}

const FREE = [
  { href: '/sales-order-automation/example/', Icon: FileCheck2, kind: 'Walkthrough', title: 'Sales order automation example', body: 'Three sample purchase orders checked line by line, with the CSV NetSuite would import.' },
  { href: '/tools/netsuite-integration-estimator/', Icon: Calculator, kind: 'Tool', title: 'Integration cost estimator', body: 'Describe the systems and the sync you need; get a scope outline, the risks, and a cost and timeline range.' },
  { href: '/tools/llms-txt-checker/', Icon: ScanSearch, kind: 'Tool', title: 'llms.txt checker', body: 'Test a site’s llms.txt and whether robots.txt blocks AI crawlers, or draft one from your sitemap.' },
  { href: '/netsuite/', Icon: Network, kind: 'Guides', title: 'NetSuite integration guides', body: 'Shopify, Salesforce, BigCommerce, EDI and rental on NetSuite: how each connects and what it costs.' },
  { href: '/netsuite/integration-readiness-checklist/', Icon: ListChecks, kind: 'Checklist', title: 'Integration readiness checklist', body: 'What to settle before connecting a store, portal or 3PL to NetSuite: data ownership, failures, cutover.' },
  { href: '/edi/', Icon: FileText, kind: 'Guide', title: 'EDI documents explained', body: 'Purchase orders, acknowledgments, ASNs and invoices in plain words, and how each maps to NetSuite.' },
];

export function FreeToUse() {
  return (
    <section className="py-14 md:py-24">
      <div className={WRAP}>
        <div data-reveal>
          <SectionTitle eyebrow="Free to use" title="Try it before you call.">
            Tools and guides from the same work, open to anyone. No sign-up.
          </SectionTitle>
        </div>
        <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {FREE.map(({ href, Icon, kind, title, body }, i) => (
            <li key={href} data-reveal style={{ '--reveal-delay': `${(i % 3) * 80}ms` }}>
              <Link
                href={href}
                className="group flex h-full gap-4 rounded-2xl border border-line bg-surface p-4 !text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] sm:flex-col sm:gap-0 sm:p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_24px_50px_-18px_rgb(0_0_0/0.85)]"
              >
                <div className="flex shrink-0 items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="hidden rounded-full border border-line px-2.5 py-0.5 text-[12px] text-muted sm:inline">{kind}</span>
                </div>
                <div>
                  <p className="font-semibold tracking-[-0.02em] group-hover:text-accent sm:mt-5 sm:text-lg">{title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted sm:mt-2 sm:text-base">{body}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
