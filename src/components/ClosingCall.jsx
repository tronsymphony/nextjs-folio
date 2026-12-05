import Link from 'next/link';
import { OFFERS, formatUSD } from '../lib/site';

// The dark "bring one problem to a free call" band: the homepage's ending, and the footer's band on other pages.
// No data imports beyond OFFERS, so the client footer can use it without pulling in page data.

const cheapestAudit = Math.min(OFFERS.seoAudit.price, OFFERS.appAudit.price, OFFERS.audit.price);

export default function ClosingCall() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl bg-ink px-6 py-14 text-canvas shadow-[0_28px_70px_-30px_rgb(10_10_10/0.45)] md:px-14 md:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgb(229_57_26/0.28),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_90%_at_100%_100%,black,transparent)]"
          />
          <div className="relative">
            <h2 className="max-w-2xl text-[clamp(2.1rem,4.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-canvas">
              Bring one problem to a free call.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-canvas/70">
              A slow site, a page that doesn’t show up on Google, or orders your team retypes. Thirty minutes in plain English, and you leave knowing the simplest fix worth paying for.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/call/"
                className="inline-flex items-center justify-center rounded-full bg-canvas px-6 py-3 font-medium !text-ink hover:bg-accent hover:!text-white transition-colors"
              >
                Book a free 30-min call
              </Link>
              <Link
                href="/pricing/"
                className="inline-flex items-center justify-center rounded-full border border-canvas/25 px-6 py-3 font-medium !text-canvas hover:border-canvas/60 transition-colors"
              >
                Or start with a checkup, from {formatUSD(cheapestAudit)}
              </Link>
            </div>
            <p className="mt-5 text-sm text-canvas/55">
              Prefer email first?{' '}
              <Link href="/contact/" className="!text-canvas/85 underline decoration-canvas/30 underline-offset-4 hover:!text-canvas">
                Send your website or question instead →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
