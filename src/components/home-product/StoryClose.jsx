import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WRAP } from "./ProductHero";
import StartFinder from "./StartFinder";
import { OFFERS, PERSON, SITE_NAME, formatUSD } from "../../lib/site";

// Chapter 5: Working together, who you're hiring, interactive starting-step picker, concise FAQs,
// and a compact free-tools strip. Consolidates Month + Start + Local copy + FreeToUse + Questions
// into one cohesive closing chapter.

const STEPS = [
  {
    n: "01",
    title: "A free 30-min call",
    price: "Free · Zero jargon",
    body: "Tell me what’s frustrating you — a slow website, not showing up on Google, or orders your team retypes. You leave knowing the simplest first step worth paying for.",
  },
  {
    n: "02",
    title: "A flat-fee checkup",
    price: `Website & AI apps ${formatUSD(OFFERS.seoAudit.price)} · Order systems ${formatUSD(OFFERS.audit.price)}`,
    body: "A plain-English plan showing what’s broken and what to fix first. Order-system and AI app reviews count toward the cost if you have me build it.",
  },
  {
    n: "03",
    title: "We build it, then I stay on",
    price: `Projects from ${formatUSD(OFFERS.implementationFrom)} · Monthly from ${formatUSD(OFFERS.retainerFrom)}/mo`,
    body: "Clear flat-fee pricing before any work starts. Afterward, keep me on monthly to update your site, watch your orders, and keep bringing in customers.",
  },
];

const FAQS = [
  [
    "I’m not technical at all — is that okay?",
    "Yes. Most clients aren’t. I explain everything in plain English, show you what actually matters for your business, and handle the technical side from start to finish.",
  ],
  [
    "Can I hire you for just one thing, like a website or Google?",
    "Yes. Every step is priced clearly on its own, so you can start with one checkup or one project before committing to anything ongoing.",
  ],
  [
    "We already have a website or software we like. Do we have to start over?",
    "Usually no. Most of the time I improve what you already have — making it faster, easier to find on Google, and connected to the tools your team already uses.",
  ],
  [
    "Do you only work with Los Angeles businesses?",
    "I’m based in Los Angeles and happy to meet in person across LA and Orange County, and I also work with businesses across the U.S. over video calls.",
  ],
];

const FREE_LINKS = [
  ["/tools/ada-quick-check/", "California ADA quick-check"],
  ["/sales-order-automation/example/", "Sales order PO walkthrough"],
  ["/tools/netsuite-integration-estimator/", "Integration cost estimator"],
  ["/tools/llms-txt-checker/", "llms.txt checker"],
  ["/netsuite/integration-readiness-checklist/", "Readiness checklist"],
  ["/edi/", "EDI documents explained"],
];

export default function StoryClose() {
  return (
    <section className="py-16 md:py-28">
      <div className={WRAP}>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
              04 · Getting started
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] heading-sheen">
              Start with a plain-English conversation.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Clear, upfront prices at every step — no confusing retainers or surprise bills.
            </p>
          </div>
          <Link
            href="/pricing/"
            className="font-medium !text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:!text-accent hover:decoration-accent"
          >
            Full pricing
          </Link>
        </div>

        <ol className="mt-10 grid divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] md:mt-12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map(({ n, title, price, body }, i) => (
            <li
              key={n}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` }}
              className="p-6 sm:p-7"
            >
              <span className="font-mono text-xs text-accent">{n}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h3>
              <p className="mt-1 font-mono text-[12px] text-accent">{price}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>

        <StartFinder />

        {/* Who you're hiring + FAQs */}
        <div className="mt-16 grid gap-12 border-t border-line pt-14 md:grid-cols-[1fr_1.45fr] md:gap-16">
          <div data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-faint">
              Who you work with
            </p>
            <div className="mt-4 flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink font-mono text-sm font-semibold text-canvas">
                CD
              </span>
              <div>
                <p className="text-lg font-semibold text-ink">{SITE_NAME}</p>
                <p className="text-sm text-muted">
                  {PERSON.yearsExperience} years building software · Los Angeles
                </p>
              </div>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              The person on your first call is the person designing your site, improving your Google visibility, and connecting your tools — no account managers or junior handoffs. Meet in person across Los Angeles and Orange County, or on video from anywhere in the U.S.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              <Link href="/about/" className="!text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent">
                About
              </Link>
              <Link href="/about/los-angeles/" className="!text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent">
                Los Angeles
              </Link>
              <Link href="/about/irvine/" className="!text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent">
                Orange County
              </Link>
              <a href={PERSON.linkedin} className="!text-muted hover:!text-ink transition-colors">
                LinkedIn
              </a>
              <a href={PERSON.github} className="!text-muted hover:!text-ink transition-colors">
                GitHub
              </a>
            </div>
          </div>

          <div data-reveal style={{ "--reveal-delay": "100ms" }} className="divide-y divide-line border-y border-line">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium text-ink">
                  {q}
                  <span
                    className="text-faint transition-transform group-open:rotate-45 group-open:text-accent"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Compact free tools strip (preserves direct access & SEO links without a 6-card wall) */}
        <div data-reveal className="mt-14 border-t border-line pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-faint">
              Free tools &amp; guides · No sign-up
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {FREE_LINKS.map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 font-medium !text-muted transition-colors hover:!text-accent"
                  >
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
