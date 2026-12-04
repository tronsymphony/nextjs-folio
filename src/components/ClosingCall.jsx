import Link from 'next/link';
import { OFFERS, formatUSD } from '../lib/site';

// The dark "bring one problem to a free call" band: the homepage's ending, and the footer's band on other pages.
// No data imports beyond OFFERS, so the client footer can use it without pulling in page data.

const cheapestAudit = Math.min(OFFERS.seoAudit.price, OFFERS.audit.price);

export default function ClosingCall() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-canvas md:px-14 md:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.13)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_90%_at_100%_100%,black,transparent)]"
          />
          <div className="relative">
            <h2 className="max-w-2xl text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">Bring one problem to a free call.</h2>
            <p className="mt-4 max-w-xl text-lg text-canvas/70">
              A slow site, a page that doesn’t rank, an order someone retypes. Thirty minutes, and you leave knowing the smallest fix worth paying for.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/call/"
                className="inline-flex items-center justify-center rounded-full bg-canvas px-6 py-3 font-medium !text-ink hover:bg-accent hover:!text-canvas transition-colors"
              >
                Book a free 30-min call
              </Link>
              <Link
                href="/pricing/"
                className="inline-flex items-center justify-center rounded-full border border-canvas/25 px-6 py-3 font-medium !text-canvas hover:border-canvas/60 transition-colors"
              >
                Or start with an audit, from {formatUSD(cheapestAudit)}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
