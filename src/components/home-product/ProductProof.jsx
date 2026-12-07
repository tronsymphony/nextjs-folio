import Link from "next/link";
import { WRAP } from "./ProductHero";
import { SectionTitle } from "./ProductSections";
import StartFinder from "./StartFinder";
import { OFFERS, PERSON, SITE_NAME, formatUSD } from "../../lib/site";

// The product homepage's end: how an engagement starts, questions beside who you'd work with, and the closing call.
// Prices come from OFFERS.

export function Start() {
  const steps = [
    [
      "A free call",
      "30 minutes",
      "Bring the problem: a slow site, a page that doesn’t rank, an order someone retypes. You leave knowing the smallest first step worth paying for.",
      "/call/",
    ],
    [
      "An audit",
      `SEO ${formatUSD(OFFERS.seoAudit.price)} · integrations ${formatUSD(OFFERS.audit.price)}`,
      "A written report on what’s wrong and a plan in order of what to fix first. The integration audit is credited toward the build.",
      "/pricing/",
    ],
    [
      "A fixed-scope build",
      "Quoted before work starts",
      `A site, a set of pages or one integration, priced up front. Integration builds from ${formatUSD(OFFERS.implementationFrom)}, support from ${formatUSD(OFFERS.retainerFrom)}/mo.`,
      "/pricing/",
    ],
  ];
  return (
    <section className="py-14 md:py-24 bg-surface border-y border-line">
      <div className={WRAP}>
        <div data-reveal>
          <SectionTitle eyebrow="How it works" title="Start small, then decide.">
            Fixed prices at every step, so you can judge the work before
            committing to more.
          </SectionTitle>
        </div>
        <ol className="relative mt-8 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-3 bottom-3 w-px bg-line md:left-3 md:right-0 md:top-[11px] md:bottom-auto md:h-px md:w-auto"
          />
          {steps.map(([title, price, body, href], i) => (
            <li
              key={title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` }}
              className="relative pl-10 md:pl-0"
            >
              <span className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full bg-ink text-[12px] font-semibold text-canvas ring-4 ring-surface md:static">
                {i + 1}
              </span>
              <p className="text-xl font-semibold tracking-[-0.02em] md:mt-6">
                {title}
              </p>
              <p className="mt-1 font-medium text-accent">{price}</p>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
              <Link
                href={href}
                className="mt-4 inline-block text-sm font-medium !text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent"
              >
                Details
              </Link>
            </li>
          ))}
        </ol>
        <StartFinder />
      </div>
    </section>
  );
}

const FAQS = [
  [
    "Can I hire you for just one part, like SEO?",
    "Yes. Each part is its own fixed scope, so you can start with one audit or one fix.",
  ],
  [
    "Do I need to be on NetSuite?",
    "No. Sites run on Shopify, headless storefronts or custom Next.js, and integrations connect Shopify, Salesforce, HubSpot, QuickBooks and EDI partners as well as NetSuite, which is where the guides go deepest.",
  ],
  [
    "We already have an agency or a NetSuite partner. Does this still make sense?",
    "Often. The audit is a second opinion you can act on with them, your own team or me.",
  ],
  [
    "Do you only work with Los Angeles businesses?",
    "No. I'm based in Los Angeles and work with businesses across Southern California, from Santa Barbara to San Diego, and elsewhere in the U.S. Around Southern California we can meet in person; the rest happens on video calls and shared screens, on Pacific time.",
  ],
  [
    "Who will I work with?",
    "Directly with the founder and senior engineer at Casa Dev. The person on your first call is the person writing your code.",
  ],
];

// Who you'd work with.
function Who() {
  return (
    <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-sm font-semibold text-canvas">CD</span>
        <div>
          <p className="font-semibold">{SITE_NAME}</p>
          <p className="text-sm text-muted">
            {PERSON.yearsExperience} years building software · {PERSON.location.split(",")[0]}
          </p>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">
        Design, front end, NetSuite and search, done by the same person, so nothing is lost between a designer, a developer and an agency.
      </p>
      <div className="mt-4 flex gap-4 text-sm font-medium">
        <Link href="/about/" className="!text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent">About</Link>
        <a href={PERSON.linkedin} className="!text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent">LinkedIn</a>
        <a href={PERSON.github} className="!text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent">GitHub</a>
      </div>
    </div>
  );
}

export function Questions() {
  return (
    <section className="py-14 md:py-24">
      <div className={`${WRAP} grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-16`}>
        <div>
          <SectionTitle eyebrow="Questions" title="Before you book." />
          <Who />
        </div>
        <div className="divide-y divide-line border-y border-line">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                {q}
                <span
                  className="text-faint transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export { default as Closing } from "../ClosingCall";
