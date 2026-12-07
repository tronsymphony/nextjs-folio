import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HomeFollow from '../../components/home-follow';
import Footer from '../../components/footer';
import ClosingCall from '../../components/ClosingCall';
import JsonLd from '../../components/JsonLd';
import { WRAP } from '../../components/home-product/ProductHero';
import { INDUSTRIES } from '../../data/industries';
import { breadcrumbNode, graph, url } from '../../lib/schema';

export const metadata = {
  title: 'Industrial B2B Web, SEO & NetSuite (SoCal)',
  description:
    'Live NetSuite showrooms, B2B websites, Google & ChatGPT visibility, and order automation for SoCal forklift dealers, rentals, wholesale & 3PLs.',
  alternates: {
    canonical: '/industries/',
  },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['Industries', '/industries/'],
          ]),
          {
            '@type': 'CollectionPage',
            '@id': url('/industries/#collection'),
            name: metadata.title,
            description: metadata.description,
            url: url('/industries/'),
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: INDUSTRIES.map((ind, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: ind.shortName,
                url: url(`/industries/${ind.slug}/`),
              })),
            },
          },
        )}
      />
      <HomeFollow />
      <div className="bg-canvas pt-28 pb-16 md:pt-36 md:pb-24">
        <div className={WRAP}>
          <p className="inline-flex items-center gap-2 border border-ink/15 bg-canvas px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            Industries · Los Angeles &amp; Southern California
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.03em] text-ink [text-wrap:balance]">
            Built for equipment dealers, distributors, and <span className="text-accent">operations-heavy businesses.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-muted">
            Modern websites, live inventory showrooms, Google &amp; ChatGPT visibility, and automated order connections for B2B businesses across LA, Orange County, Long Beach, and the Inland Empire.
          </p>

          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}/`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 !text-ink transition-colors hover:border-ink sm:p-7"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                      0{i + 1} · {ind.shortName}
                    </p>
                    <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-[-0.025em] text-ink group-hover:text-accent">
                      {ind.headline}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{ind.subhead}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-accent">
                    Explore &amp; run a free site checkup
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ClosingCall />
      <Footer cta={false} />
    </>
  );
}
