import Link from "next/link";
import { ArrowRight, Network, Search, Sparkles } from "lucide-react";
import BasinMap from "./BasinMap";
import HeroRun from "./HeroRun";
import { OFFERS, PERSON, formatUSD } from "../../lib/site";

// The homepage's first screen: one person who connects the parts a business runs on, beside a dot map of the Los
// Angeles basin (BasinMap), with the primary CTA directly under the pitch, three doors for the three kinds of client,
// and an interactive order/lead flow (HeroRun) the visitor can run through real checks.
// Links take ! colours: globals.css's unlayered `a { color: inherit }` beats Tailwind's layered utilities.

export const WRAP = "mx-auto max-w-[1200px] px-5 sm:px-8";

export function Button({ href, children, quiet = false, size = "" }) {
  return (
    <Link
      href={href}
      className={
        quiet
          ? `inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-3 font-medium !text-ink hover:border-ink/40 transition-colors ${size}`
          : `inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 font-medium !text-canvas shadow-[0_8px_24px_-8px_rgb(20_19_17/0.35)] hover:bg-accent hover:!text-white transition-colors ${size}`
      }
    >
      {children}
    </Link>
  );
}

export const cheapestAudit = Math.min(
  OFFERS.seoAudit.price,
  OFFERS.appAudit.price,
  OFFERS.audit.price,
);

// The three kinds of business the work is for (asked 2026-12-03): one that wants more customers from its site, one
// running on NetSuite whose website and systems need connecting and looking after, and one that built an app with AI
// and needs it finished and kept running (naming the tools, so the owner sees their own case).
const DOORS = [
  {
    href: "/seo/",
    Icon: Search,
    who: "More customers",
    line: "Found on Google and in AI answers, with a site that turns visits into calls.",
  },
  {
    href: "/netsuite/",
    Icon: Network,
    who: "We run NetSuite",
    line: "When your website and NetSuite don’t talk, I fix that. Then I stay.",
  },
  {
    href: "/ai-app-audit/",
    Icon: Sparkles,
    who: "Built with AI",
    line: "Made in Lovable, Bolt or Cursor? Finished, secured and kept running.",
  },
];

const SYSTEMS = [
  "Shopify",
  "Next.js",
  "NetSuite",
  "Salesforce",
  "HubSpot",
  "QuickBooks",
  "Search Console",
  "EDI partners",
];

export default function ProductHero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 pb-16 md:pb-24">
      {/* Subtle architectural grid + cobalt atmospheric spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-craft-grid [mask-image:radial-gradient(ellipse_80%_70%_at_50%_15%,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-[560px] bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgb(94_129_255/0.22),transparent_72%)]"
      />

      <div className={`${WRAP} relative`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-10 w-[140%] opacity-45 [mask-image:radial-gradient(ellipse_60%_55%_at_60%_45%,black,transparent)] sm:-right-10 sm:w-[110%] lg:hidden"
        >
          <BasinMap id="basin-bg" labels={false} />
        </div>
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted backdrop-blur shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_#5e81ff]"
                aria-hidden="true"
              />
              <span>Design · Marketing · Engineering<span className="hidden sm:inline"> · Los Angeles</span></span>
            </p>
            <h1 className="mt-6 text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[0.98] tracking-[-0.045em] [text-wrap:balance]">
              <span className="heading-sheen">Your developer, designer and marketer, </span>
              <em className="font-serif italic font-normal tracking-[-0.01em] text-accent">
                without three full-time hires.
              </em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:text-lg lg:mx-0">
              I connect the parts your business runs on: the website, the
              marketing, NetSuite, the app someone built with AI. Start with a
              fixed-price audit from {formatUSD(cheapestAudit)}, then keep me on
              monthly.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
              <Button href="/call/" size="max-sm:px-5 max-sm:text-[15px]">
                Book a free 30-min call
              </Button>
              <Link
                href="/work/"
                className="font-medium !text-ink/85 underline decoration-white/25 underline-offset-4 hover:!text-accent hover:decoration-accent transition-colors"
              >
                See the work
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="-mr-10 [mask-image:radial-gradient(ellipse_72%_66%_at_55%_45%,black_55%,transparent)]">
              <BasinMap />
            </div>
          </div>
        </div>

        {/* Hairline-divided 3-column entry bar instead of separate boxed cards */}
        <ul className="relative mt-10 grid divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/80 text-left backdrop-blur shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-12">
          {DOORS.map(({ href, Icon, who, line }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col p-5 !text-ink transition-colors hover:bg-white/[0.03]"
              >
                <span className="flex items-center gap-2 whitespace-nowrap font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-accent">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {who}
                  <ArrowRight
                    className="ml-auto h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2.5 flex-1 text-[15px] leading-snug text-ink/90">
                  {line}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 md:mt-10">
          <HeroRun />
        </div>
        <p className="mt-8 text-center font-mono text-[12px] tracking-[0.02em] text-faint">
          {PERSON.yearsExperience} years building software · Monthly support
          from {formatUSD(OFFERS.retainerFrom)} · Meet in person across
          Southern California · Audits from {formatUSD(cheapestAudit)}
        </p>
        <div className="mt-10 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
            Works with the tools you already run on
          </p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {SYSTEMS.map((s) => (
              <li
                key={s}
                className="rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[13px] font-medium text-muted"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
