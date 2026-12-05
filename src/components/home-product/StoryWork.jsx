import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WRAP } from "./ProductHero";
import { getCaseStudy } from "../../data/caseStudies";

// Chapter 4: Proof in the wild. Real projects told as "What was broken -> What I built" narratives
// rather than a uniform screenshot grid. Every fact comes straight from data/caseStudies.js.

const FEATURED_SLUGS = [
  "total-warehouse-netsuite-digital-showroom",
  "safe-streets-map-crash-data-platform",
  "bulletproof-headless-shopify",
  "curb-reader-street-sweeping",
];

const STORIES = FEATURED_SLUGS.map(getCaseStudy).filter(Boolean);

function LeadStory({ cs }) {
  const metric = cs.metrics?.[0];
  return (
    <Link
      href={`/work/${cs.slug}/`}
      data-reveal
      className="group grid gap-8 overflow-hidden rounded-3xl border border-canvas/12 bg-canvas/[0.04] p-5 !text-canvas transition-colors hover:border-canvas/25 hover:bg-canvas/[0.06] sm:p-7 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-canvas/10 ring-1 ring-canvas/10">
        <Image
          src={cs.heroImage}
          alt={`${cs.client}: ${cs.title}`}
          fill
          sizes="(min-width: 1024px) 620px, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {metric && (
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-3.5 py-1 text-[13px] text-canvas ring-1 ring-canvas/15 backdrop-blur">
            <strong className="font-semibold">{metric.value}</strong> {metric.label.toLowerCase()}
          </span>
        )}
      </div>

      <div>
        <p className="text-sm font-medium text-[#7dd3fc]">
          Featured client · {cs.client}
        </p>
        <h3 className="mt-2 text-2xl font-semibold leading-snug tracking-[-0.025em] text-canvas sm:text-3xl">
          {cs.title}
        </h3>

        <dl className="mt-5 space-y-4 border-t border-canvas/12 pt-5 text-[15px] leading-relaxed">
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-[0.06em] text-canvas/45">The challenge</dt>
            <dd className="mt-1 text-canvas/70">
              Over 1,700 forklifts and warehouse machines lived in their back-office software with only basic hardcoded listings online, so buyers had to call a rep just to find out what was actually in stock.
            </dd>
          </div>
          <div>
            <dt className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#7dd3fc]">What I built</dt>
            <dd className="mt-1 text-canvas/90">
              An online showroom that updates itself from their real inventory, so customers can search equipment on their phone and request a quote in seconds.
            </dd>
          </div>
        </dl>

        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-canvas transition-colors group-hover:text-[#7dd3fc]">
          Read the full case study
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function SecondaryStory({ cs, index }) {
  const metric = cs.metrics?.[0];
  const own = cs.client.includes("(own product)");
  return (
    <Link
      href={`/work/${cs.slug}/`}
      data-reveal
      style={{ "--reveal-delay": `${index * 90}ms` }}
      className="group flex flex-col rounded-2xl border border-canvas/12 bg-canvas/[0.03] p-4 !text-canvas transition-colors hover:border-canvas/25 hover:bg-canvas/[0.06] sm:p-5"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-canvas/10 ring-1 ring-canvas/10">
        <Image
          src={cs.heroImage}
          alt={`${cs.client.replace(" (own product)", "")}: ${cs.title}`}
          fill
          sizes="(min-width: 1024px) 360px, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {metric && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-ink/85 px-3 py-1 text-[12px] text-canvas ring-1 ring-canvas/15 backdrop-blur">
            <strong className="font-semibold">{metric.value}</strong> {metric.label.toLowerCase()}
          </span>
        )}
      </div>

      <p className="mt-4 text-[12px] font-medium text-canvas/55">
        {cs.client.replace(" (own product)", "")} · {own ? "Own product" : cs.industry}
      </p>
      <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-[-0.02em] text-canvas transition-colors group-hover:text-[#7dd3fc]">
        {cs.title}
      </h3>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-canvas/65">
        {cs.summary}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-canvas/85 transition-colors group-hover:text-[#7dd3fc]">
        Open case study
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

export default function StoryWork() {
  const [lead, ...others] = STORIES;
  return (
    <section className="bg-ink py-16 text-canvas md:py-28">
      <div className={WRAP}>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#7dd3fc]">
              03 · Real work
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-canvas">
              Websites and tools running for real businesses.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-canvas/65">
              Online stores, equipment showrooms, and websites I designed, built, and grew on Google from start to finish.
            </p>
          </div>
          <Link
            href="/work/"
            className="font-medium !text-canvas underline decoration-canvas/30 underline-offset-4 transition-colors hover:decoration-canvas"
          >
            All case studies
          </Link>
        </div>

        {lead && (
          <div className="mt-10 md:mt-12">
            <LeadStory cs={lead} />
          </div>
        )}

        <div className="mt-6 grid gap-5 md:mt-8 md:grid-cols-3">
          {others.map((cs, i) => (
            <SecondaryStory key={cs.slug} cs={cs} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
