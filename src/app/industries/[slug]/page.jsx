import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import HomeFollow from '../../../components/home-follow';
import Footer from '../../../components/footer';
import ClosingCall from '../../../components/ClosingCall';
import JsonLd from '../../../components/JsonLd';
import SiteCheckup from '../../../components/home-product/SiteCheckup';
import { Button, WRAP } from '../../../components/home-product/ProductHero';
import { INDUSTRIES, getIndustry } from '../../../data/industries';
import { getCaseStudy } from '../../../data/caseStudies';
import { ORG_ID, breadcrumbNode, graph, url } from '../../../lib/schema';

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: industry.seoTitle,
    description: industry.seoDescription,
    alternates: {
      canonical: `/industries/${industry.slug}/`,
    },
    openGraph: {
      title: `${industry.seoTitle} | Casa Dev`,
      description: industry.seoDescription,
      url: `/industries/${industry.slug}/`,
      type: 'website',
    },
  };
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const totalWarehouse = getCaseStudy('total-warehouse-netsuite-digital-showroom');
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['Industries', '/industries/'],
            [industry.shortName, `/industries/${industry.slug}/`],
          ]),
          {
            '@type': 'Service',
            '@id': url(`/industries/${industry.slug}/#service`),
            name: industry.seoTitle,
            serviceType: `${industry.shortName} web development, SEO, and NetSuite integration`,
            description: industry.seoDescription,
            url: url(`/industries/${industry.slug}/`),
            provider: { '@id': ORG_ID },
          },
        )}
      />
      <HomeFollow />
      <div className="bg-canvas">
        {/* Hero + Embedded Free Checkup / Competitor Compare Tool */}
        <section className="relative overflow-hidden bg-canvas pt-24 pb-16 md:pt-28 md:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-craft-grid [mask-image:radial-gradient(ellipse_80%_70%_at_50%_15%,black_20%,transparent_80%)]"
          />
          <div className={`${WRAP} relative`}>
            <div className="mx-auto max-w-4xl text-center">
              <Link
                href="/industries/"
                className="inline-flex items-center gap-2 border border-ink/15 bg-canvas px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] !text-ink hover:border-accent"
              >
                <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                {industry.eyebrow}
              </Link>

              <h1 className="mt-5 text-[clamp(2.1rem,4.3vw,3.6rem)] font-bold leading-[1.0] tracking-[-0.03em] text-ink [text-wrap:balance]">
                {industry.headline}
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
                {industry.subhead}
              </p>
            </div>

            <div className="mx-auto mt-7 max-w-4xl">
              <SiteCheckup />
            </div>

            <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-between gap-4">
              <Button href="/call/" size="py-2.5 px-5 text-[15px]">
                Book a free 30-min call
              </Button>
              <p className="text-[13px] text-muted">{industry.regionNote}</p>
            </div>
          </div>
        </section>

        {/* Industry-specific pains vs. what I build */}
        <section className="border-y border-line bg-canvas-2 py-16 md:py-24">
          <div className={WRAP}>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                  What usually holds {industry.shortName.toLowerCase()} back
                </p>
                <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink">
                  Where leads and staff hours quietly leak out.
                </h2>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {industry.pains.map((p, i) => (
                    <li key={p.title} className="py-5">
                      <p className="flex items-baseline gap-3 text-[17px] font-bold text-ink">
                        <span className="font-mono text-xs text-accent">0{i + 1}</span>
                        {p.title}
                      </p>
                      <p className="mt-1.5 pl-7 text-[15px] leading-relaxed text-muted">{p.body}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                  What I build for you
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-ink">
                  One partner for your site, Google visibility, and back-office sync.
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {industry.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-[15px] leading-snug text-ink">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-white">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-line pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                    Related proof &amp; guides
                  </p>
                  <ul className="mt-3 space-y-2 text-[15px]">
                    {industry.relatedLinks.map(([href, label]) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="inline-flex items-center gap-1.5 font-medium !text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent hover:decoration-accent"
                        >
                          {label}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Real Industrial Proof: Total Warehouse */}
        {totalWarehouse && (
          <section className="bg-ink py-16 text-canvas md:py-24">
            <div className={WRAP}>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#7dd3fc]">
                Proof in the field · Total Warehouse
              </p>
              <Link
                href={`/work/${totalWarehouse.slug}/`}
                className="group mt-5 grid gap-8 overflow-hidden rounded-2xl border border-canvas/15 bg-canvas/[0.04] p-5 !text-canvas transition-colors hover:border-canvas/30 sm:p-7 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-canvas/10 ring-1 ring-canvas/10">
                  <Image
                    src={totalWarehouse.heroImage}
                    alt={`${totalWarehouse.client}: ${totalWarehouse.title}`}
                    fill
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-3.5 py-1 text-[13px] text-canvas ring-1 ring-canvas/15 backdrop-blur">
                    <strong className="font-semibold">About 1,700</strong> units read live from NetSuite
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold leading-snug tracking-[-0.025em] text-canvas sm:text-3xl">
                    {totalWarehouse.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-canvas/75">
                    {totalWarehouse.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-canvas transition-colors group-hover:text-[#7dd3fc]">
                    Read the full Total Warehouse case study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}

        {/* Other industries */}
        <section className="py-14 md:py-20">
          <div className={WRAP}>
            <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-faint">
              Other industries I work with
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/industries/${o.slug}/`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 !text-ink transition-colors hover:border-ink"
                  >
                    <div>
                      <p className="font-semibold text-ink group-hover:text-accent">{o.shortName}</p>
                      <p className="mt-1.5 text-[14px] leading-snug text-muted">{o.headline}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink">
                      View page
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ClosingCall />
      </div>
      <Footer cta={false} />
    </>
  );
}
