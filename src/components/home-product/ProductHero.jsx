import Link from "next/link";
import { ArrowRight, Network, Search, Sparkles } from "lucide-react";
import BasinMap from "./BasinMap";
import HeroRun from "./HeroRun";
import { OFFERS, PERSON, formatUSD } from "../../lib/site";

// The homepage's first screen (reworded 2026-12-03, "More customers from your website" was generic; Nitya chose the
// "three hires in one" direction, since the work is design, marketing and development, not engineering alone): one
// person who connects the parts a business runs on, with two doors for the two kinds
// of client (on NetSuite; built an app with AI), beside a dot map of the Los Angeles basin (BasinMap), then a new
// customer or an order the visitor can run through the checks (HeroRun).
// Links take ! colours: globals.css's unlayered `a { color: inherit }` beats Tailwind's layered utilities.

export const WRAP = "mx-auto max-w-[1200px] px-5 sm:px-8";

export function Button({ href, children, quiet = false, size = "" }) {
  return (
    <Link
      href={href}
      className={
        quiet
          ? `inline-flex items-center justify-center rounded-full border border-line bg-surface px-6 py-3 font-medium !text-ink hover:border-ink/40 transition-colors ${size}`
          : `inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 font-medium !text-canvas shadow-[0_6px_20px_rgb(11_13_18/0.18)] hover:bg-accent transition-colors ${size}`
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
    <section className="relative overflow-hidden pt-24 md:pt-28 pb-16 md:pb-20">
      <div className={`${WRAP} relative`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-10 w-[140%] opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_60%_45%,black,transparent)] sm:-right-10 sm:w-[110%] lg:hidden"
        >
          <BasinMap id="basin-bg" labels={false} />
        </div>
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-[13px] font-medium text-muted backdrop-blur">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>Design · Marketing · Development<span className="hidden sm:inline"> · Los Angeles</span></span>
            </p>
            <h1 className="mt-5 text-[clamp(2.3rem,4.4vw,3.8rem)] font-semibold leading-[1.0] tracking-[-0.045em] [text-wrap:balance]">
              Your developer, designer and marketer,{" "}
              <span className="text-accent">without three full-time hires.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-muted md:text-lg lg:mx-0">
              I connect the parts your business runs on: the website, the
              marketing, NetSuite, the app someone built with AI. Start with a
              fixed-price audit from {formatUSD(cheapestAudit)}, then keep me on
              monthly.
            </p>
            <ul className="mx-auto mt-6 grid max-w-2xl gap-2.5 text-left sm:mt-7 sm:grid-cols-3 sm:gap-3 lg:mx-0">
              {DOORS.map(({ href, Icon, who, line }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-surface/90 p-3.5 !text-ink sm:p-4 shadow-[0_10px_30px_-20px_rgb(11_13_18/0.35)] backdrop-blur transition-colors hover:border-accent"
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap text-[13px] font-semibold text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {who}
                      <ArrowRight
                        className="ml-auto h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1.5 flex-1 font-medium leading-snug tracking-[-0.01em] sm:mt-2 sm:text-[15px]">
                      {line}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start">
              <Button href="/call/" size="max-sm:px-5 max-sm:text-[15px]">
                Book a free 30-min call
              </Button>
              <Link
                href="/work/"
                className="font-medium !text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent"
              >
                See the work
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="-mr-10 [mask-image:radial-gradient(ellipse_70%_65%_at_55%_45%,black_55%,transparent)]">
              <BasinMap />
            </div>
          </div>
        </div>
        <div className="mt-8 md:mt-10">
          <HeroRun />
        </div>
        <p className="mt-8 text-center text-sm text-faint">
          {PERSON.yearsExperience} years building software · Monthly support
          from {formatUSD(OFFERS.retainerFrom)} · Meet in person across
          Southern California · Audits from {formatUSD(cheapestAudit)}
        </p>
        <p className="mt-10 text-center text-sm text-faint">
          Works with the tools you already run on
        </p>
        <ul className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2 text-base font-medium text-ink/45">
          {SYSTEMS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
