import Link from 'next/link';
import { BarChart3, MousePointerClick, Search } from 'lucide-react';
import { WRAP } from './ProductHero';
import { SectionTitle } from './ProductSections';
import SearchChart from './SearchChart';
import { OFFERS, formatUSD } from '../../lib/site';

// The homepage's online marketing section (asked 2026-12-03: "creating site marketing and generating leads"): the
// three steps of a site that brings in customers, beside Safe Streets Map's real search growth. The steps follow
// what /seo/ offers; no client lead numbers are claimed, since none are on file.

const STEPS = [
  {
    Icon: Search,
    title: 'Get found',
    body: 'Pages built for what your customers search, fast and readable to Google and to AI assistants like ChatGPT, so they show up when someone is looking.',
    links: [
      ['/seo/', 'SEO services'],
      ['/seo/ai-search-optimization/', 'Showing up in AI answers'],
    ],
  },
  {
    Icon: MousePointerClick,
    title: 'Give them a reason to reach out',
    body: 'Calculators, free tools, checklists and clear calls to action, so a visitor who isn’t ready to call still leaves a way to follow up.',
    links: [
      ['/tools/netsuite-integration-estimator/', 'Like this site’s cost estimator'],
    ],
  },
  {
    Icon: BarChart3,
    title: 'See which pages bring leads',
    body: 'Search Console and analytics set up so every form and call button is counted, and a monthly look at what to build, retitle or drop next.',
    links: [['/seo/technical-seo-audit/', `Start with a ${formatUSD(OFFERS.seoAudit.price)} audit`]],
  },
];

export default function Marketing() {
  return (
    <section className="py-14 md:py-24">
      <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
        <div data-reveal>
          <SectionTitle eyebrow="Online marketing" title="A site that brings in customers, not just visitors.">
            Marketing sites and the pages around them, planned from what people search, and built to turn a visit into an inquiry.
          </SectionTitle>
          <ol className="mt-8 space-y-6 md:mt-10">
            {STEPS.map(({ Icon, title, body, links }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg font-semibold tracking-[-0.02em]">{title}</p>
                  <p className="mt-1 leading-relaxed text-muted">{body}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4 text-[15px]">
                    {links.map(([href, label]) => (
                      <Link key={href} href={href} className="font-medium !text-accent hover:underline underline-offset-4">
                        {label} →
                      </Link>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal style={{ '--reveal-delay': '120ms' }}>
          <SearchChart />
        </div>
      </div>
    </section>
  );
}
