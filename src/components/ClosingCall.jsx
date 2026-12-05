import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { OFFERS, formatUSD } from '../lib/site';

// The deep forest emerald closing CTA band with Zaelab-style arrow-box button straight to /contact/.

const cheapestAudit = Math.min(OFFERS.seoAudit.price, OFFERS.appAudit.price, OFFERS.audit.price);

export default function ClosingCall() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl bg-[#06253b] px-6 py-14 text-white shadow-[0_28px_70px_-30px_rgb(6_34_54/0.45)] md:px-14 md:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_55%_0%,rgb(14_116_168/0.55),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(125_211_252/0.2)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_70%_90%_at_100%_100%,black,transparent)]"
          />
          <div className="relative">
            <h2 className="max-w-2xl text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
              Ready to make your website actually bring in business?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-sky-100/75">
              Tell me what you’re working on — a slow site, Google visibility, or orders your team retypes. Plain English, clear upfront pricing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact/"
                className="group inline-flex items-center gap-3 rounded-lg bg-[#e6f4fc] py-2 pl-5 pr-2 font-semibold !text-[#062236] transition-colors hover:bg-white"
              >
                Get Started
                <span className="grid h-8 w-8 place-items-center rounded-md bg-[#06253b] text-[#7dd3fc] transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/pricing/"
                className="inline-flex items-center justify-center rounded-lg border border-sky-200/25 px-5 py-3 font-medium !text-white hover:border-sky-200/60 transition-colors"
              >
                Or start with a checkup, from {formatUSD(cheapestAudit)}
              </Link>
            </div>
            <p className="mt-5 text-sm text-sky-100/60">
              Prefer a live video walkthrough?{' '}
              <Link href="/call/" className="!text-[#bae6fd] underline decoration-[#7dd3fc]/40 underline-offset-4 hover:!text-white">
                Book a free 30-min call →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
