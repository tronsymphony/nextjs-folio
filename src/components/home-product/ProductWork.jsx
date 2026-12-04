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

function WorkCard({ cs }) {
  const metric = cs.metrics?.[0];
  const own = cs.client.includes('(own product)');
  return (
    <Link href={`/work/${cs.slug}/`} className="group block !text-canvas">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-canvas/10 ring-1 ring-canvas/10">
        <Image
          src={cs.heroImage}
          alt={`${cs.client.replace(' (own product)', '')}: ${cs.title}`}
          fill
          sizes="(min-width: 768px) 560px, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {metric && (
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-[13px] text-canvas backdrop-blur">
            <strong className="font-semibold">{metric.value}</strong> {metric.label.toLowerCase()}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-canvas/55">
            {cs.client.replace(' (own product)', '')} · {own ? 'My own product' : cs.industry}
          </p>
          <h3 className="mt-1 text-xl font-semibold leading-snug tracking-[-0.02em]">{cs.title}</h3>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-canvas/40 transition-colors group-hover:text-canvas" aria-hidden="true" />
      </div>
    </Link>
  );
}

export function Work() {
  return (
    <section className="bg-ink py-14 text-canvas md:py-24">
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8fa6ff]">The work</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em]">Work you can open.</h2>
            <p className="mt-4 text-lg leading-relaxed text-canvas/65">
              The NetSuite showroom I build and run as Total Warehouse’s engineer, a headless storefront, and two products of my own, designed, built and grown in search end to end.
            </p>
          </div>
          <Link href="/work/" className="font-medium !text-canvas underline decoration-canvas/30 underline-offset-4 hover:decoration-canvas">
            All case studies
          </Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-12">
          {WORK.map((cs) => (
            <WorkCard key={cs.slug} cs={cs} />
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
        <SectionTitle eyebrow="Free to use" title="Try it before you call.">
          Tools and guides from the same work, open to anyone. No sign-up.
        </SectionTitle>
        <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {FREE.map(({ href, Icon, kind, title, body }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full gap-4 rounded-2xl border border-line bg-surface p-4 !text-ink sm:flex-col sm:gap-0 sm:p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-18px_rgb(11_13_18/0.25)]"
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
