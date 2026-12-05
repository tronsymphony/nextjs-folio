import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import BasinMap from "./BasinMap";
import HeroBeforeAfter from "./HeroBeforeAfter";
import SiteCheckup from "./SiteCheckup";
import { WRAP } from "./ProductHero";
import { PERSON } from "../../lib/site";

// Chapter 1: Deep Pacific Blue hero with an animated Los Angeles Basin dot-map and soft drifting ocean light,
// straight-to-the-point left/right split with primary CTA going straight to /contact/, followed immediately by
// the 3-tab Free Analysis tool and Before -> After showcase.

const BADGES = [
  `${PERSON.yearsExperience} Years Experience`,
  "NetSuite & Shopify",
  "Google & ChatGPT Search",
  "Los Angeles & Southern California",
];

const SYSTEMS = [
  "NetSuite",
  "Shopify",
  "Next.js",
  "Salesforce",
  "HubSpot",
  "QuickBooks",
  "EDI",
];

export default function StoryHero() {
  return (
    <>
      {/* Above-the-fold deep Pacific blue hero with animated LA map */}
      <section className="relative flex min-h-[84vh] flex-col justify-between overflow-hidden bg-[#06253b] pt-28 pb-10 text-white md:min-h-[88vh] md:pt-36">
        {/* Animated ocean-blue light ribbons */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-[12%] top-[16%] h-[62%] w-[78%] rounded-full bg-[radial-gradient(ellipse_at_center,rgb(14_116_168/0.55),rgb(10_78_120/0.22)_55%,transparent_75%)] blur-3xl will-change-transform motion-safe:animate-[heroDriftA_16s_ease-in-out_infinite]" />
          <div className="absolute -right-[10%] -bottom-[15%] h-[72%] w-[72%] rounded-full bg-[radial-gradient(ellipse_at_center,rgb(56_189_248/0.35),rgb(12_102_156/0.18)_52%,transparent_75%)] blur-3xl will-change-transform motion-safe:animate-[heroDriftB_20s_ease-in-out_infinite]" />
          <div className="absolute left-[34%] top-[34%] h-[44%] w-[44%] rounded-full bg-[radial-gradient(ellipse_at_center,rgb(125_211_252/0.2),transparent_70%)] blur-3xl will-change-transform motion-safe:animate-[heroDriftC_13s_ease-in-out_infinite]" />
        </div>

        {/* Animated Los Angeles Basin dot-map with pulsing SoCal city beacons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 w-[125%] opacity-55 [mask-image:radial-gradient(ellipse_74%_70%_at_58%_45%,black_30%,transparent_80%)] sm:-right-12 sm:w-[88%] lg:right-[-4%] lg:top-6 lg:w-[62%] lg:opacity-70"
        >
          <BasinMap id="hero-la-map" labels={false} dark />
        </div>

        <div className={`${WRAP} relative my-auto w-full py-10 md:py-16`}>
          <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            {/* Left: badge, punchy headline, 1-liner, 4 proof pills */}
            <div>
              <p className="inline-flex items-center gap-2 rounded-md border border-[#7dd3fc]/35 bg-[#083350]/70 pr-3 font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#bae6fd] backdrop-blur">
                <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-[#7dd3fc] text-[#062236]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Websites · Google · Orders
              </p>

              <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.35rem)] font-bold leading-[1.0] tracking-[-0.03em] text-white [text-wrap:balance]">
                Websites &amp; Systems Built to Bring Customers.
              </h1>

              <p className="mt-4 text-[16px] text-sky-100/75">
                Websites, Google visibility, and order automation in plain English — {PERSON.yearsExperience} years in Los Angeles.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {BADGES.map((b) => (
                  <li
                    key={b}
                    className="inline-flex items-center gap-1.5 rounded-md border border-sky-200/15 bg-[#06253b]/55 px-3 py-1.5 text-[12px] font-medium text-sky-50/90 backdrop-blur"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7dd3fc]" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: straight-to-the-point paragraph + dual arrow-box CTAs */}
            <div className="lg:pb-1">
              <p className="max-w-md text-[17px] leading-relaxed text-sky-50/90 md:text-[18px]">
                Casa Dev connects your website, Google &amp; ChatGPT search, and back-office orders into one reliable system — handled by one dedicated partner so you stop juggling agencies.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/"
                  className="group inline-flex items-center gap-3 rounded-lg bg-[#e6f4fc] py-2 pl-5 pr-2 text-[15px] font-semibold !text-[#062236] transition-colors hover:bg-white"
                >
                  Talk to Casa Dev
                  <span
                    className="grid h-8 w-8 place-items-center rounded-md bg-[#06253b] text-[#7dd3fc] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>

                <a
                  href="#free-checkup"
                  className="group inline-flex items-center gap-3 rounded-lg border border-sky-200/30 bg-[#06253b]/50 py-2 pl-5 pr-2 text-[15px] font-semibold !text-white backdrop-blur transition-colors hover:border-sky-200/60 hover:bg-white/10"
                >
                  Start Free Analysis
                  <span
                    className="grid h-8 w-8 place-items-center rounded-md bg-[#e6f4fc] text-[#062236] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean bottom trust strip */}
        <div className={`${WRAP} relative w-full border-t border-sky-200/15 pt-6`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-sky-100/50">
              Works with
            </span>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[14px] font-semibold tracking-[-0.01em] text-sky-50/80">
              {SYSTEMS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Free 3-tab Website Analysis + Before/After directly below the fold */}
      <section className="bg-canvas py-14 md:py-20">
        <div className={WRAP}>
          <div className="mx-auto max-w-4xl">
            <SiteCheckup />
          </div>

          <div className="mt-14 grid items-center gap-8 border-t border-line pt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                What the upgrade looks like
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink [text-wrap:balance]">
                From basic &amp; manual to modern &amp; automatic.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">
                Drag the slider to compare a basic hardcoded site against a live showroom that shows up on Google and ChatGPT and saves quote requests automatically.
              </p>
            </div>
            <HeroBeforeAfter />
          </div>
        </div>
      </section>
    </>
  );
}
