import { ArrowDownRight } from "lucide-react";
import HeroBeforeAfter from "./HeroBeforeAfter";
import SiteCheckup from "./SiteCheckup";
import { Button, WRAP } from "./ProductHero";
import { PERSON } from "../../lib/site";

// Chapter 1: Utility-first Swiss fold. Leads with the free 10-point Website Checkup as the centerpiece
// (similar to Safe Streets' map and Curb Reader's lookup) so visitors immediately see how Casa Dev can help,
// followed cleanly by the interactive Before -> After transformation.

export default function StoryHero() {
  return (
    <section className="relative overflow-hidden bg-canvas pt-24 pb-16 md:pt-32 md:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-craft-grid [mask-image:radial-gradient(ellipse_80%_70%_at_50%_15%,black_20%,transparent_80%)]"
      />

      <div className={`${WRAP} relative`}>
        {/* Centered editorial headline leading straight into the free utility */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2.5 border border-ink/15 bg-canvas px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            <span>Los Angeles · {PERSON.yearsExperience} years · Plain English</span>
          </p>

          <h1 className="mt-6 text-[clamp(2.4rem,4.9vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.03em] text-ink [text-wrap:balance]">
            See why your website isn’t bringing in more customers{" "}
            <span className="text-accent">— in 5 seconds.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[18px] leading-relaxed text-muted md:text-[19px]">
            Run a free 12-point checkup on your site. See how Google, ChatGPT, and phone visitors actually experience it — then decide if you want one partner to fix it and connect your orders.
          </p>
        </div>

        {/* Centerpiece utility */}
        <div className="mx-auto mt-8 max-w-4xl md:mt-10">
          <SiteCheckup />
        </div>

        {/* Direct CTA + trust bar */}
        <div className="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-between gap-4 border-b border-line pb-12">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button href="/call/" size="max-sm:px-5 max-sm:text-[15px]">
              Book a free 30-min call
            </Button>
            <a
              href="#the-problem"
              className="inline-flex items-center gap-1.5 text-[15px] font-medium !text-ink transition-colors hover:!text-accent"
            >
              See how I help
              <ArrowDownRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </a>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-faint">
            1 dedicated partner · Los Angeles &amp; remote · No tech jargon
          </p>
        </div>

        {/* Visual Before -> After transformation right below */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
              What the upgrade looks like
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink [text-wrap:balance]">
              From buried &amp; manual to modern &amp; automatic.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              Drag the slider to compare what most businesses live with against a fast, connected website that shows up on Google and ChatGPT and saves quote requests automatically.
            </p>
          </div>
          <HeroBeforeAfter />
        </div>
      </div>
    </section>
  );
}
