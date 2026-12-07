import Link from 'next/link';
import HomeFollow from '../../../components/home-follow';
import Footer from '../../../components/footer';
import JsonLd from '../../../components/JsonLd';
import AdaCheckTool from '../../../components/AdaCheckTool';
import { breadcrumbNode, graph, webAppNode } from '../../../lib/schema';

export const metadata = {
  title: 'Free California ADA Website Quick-Check',
  description:
    'Free 5-second California ADA & WCAG 2.1 website check: alt text, form labels, headings, and mobile zoom in plain English. No sign-up.',
  alternates: {
    canonical: '/tools/ada-quick-check/',
  },
  openGraph: {
    title: 'Free California ADA Website Quick-Check | Casa Dev',
    description:
      'Spot common ADA & WCAG website issues in plain English in 5 seconds — no sign-up, no overlay sales pitch.',
    url: '/tools/ada-quick-check/',
    type: 'website',
  },
};

export default function AdaQuickCheckPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['Free California ADA Website Quick-Check', '/tools/ada-quick-check/'],
          ]),
          webAppNode({
            path: '/tools/ada-quick-check/',
            name: 'Free California ADA Website Quick-Check',
            description: metadata.description,
            applicationCategory: 'UtilitiesApplication',
          }),
        )}
      />
      <HomeFollow />
      <div className="bg-canvas pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] !text-muted hover:!text-accent"
          >
            ← Back to Casa Dev
          </Link>

          <h1 className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.03em] text-ink [text-wrap:balance]">
            Free California ADA website <span className="text-accent">quick-check.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-muted">
            Type your website below to check for 8 of the most common accessibility barriers flagged on small-business sites — explained in plain English, with no sign-up.
          </p>

          <div className="mt-8">
            <AdaCheckTool />
          </div>

          <section className="mt-14 grid gap-8 border-t border-line pt-12 md:grid-cols-3">
            <div>
              <h2 className="text-lg font-bold text-ink">Why California businesses check this</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Under California’s Unruh Civil Rights Act and the federal ADA, business websites are expected to be usable by people with vision, hearing, or mobility disabilities. Fixing the basics also helps your Google rankings.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">Why overlay widgets fall short</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                One-line accessibility toolbars rarely fix underlying missing labels, broken forms, or screen-reader structure — and plaintiffs’ automated scanners still flag the real HTML underneath.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">How I fix it</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                I clean up your actual website code — image descriptions, keyboard navigation, forms, headings, and color contrast — quoted clearly upfront with no monthly overlay fee.
              </p>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
