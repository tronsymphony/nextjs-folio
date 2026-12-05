import Link from "next/link";
import { WRAP } from "./ProductHero";
import HeroRun from "./HeroRun";
import SearchChart from "./SearchChart";

// Chapter 3: The system in action. Threads HeroRun (how orders/leads move through validation into your books)
// together with SearchChart (real Search Console proof) so they read as one connected chain rather than isolated widgets.

const ACTS = [
  {
    n: "01",
    title: "Customers find you first",
    body: "Clear, fast pages built around what people actually type into Google and ask ChatGPT — so your business shows up when someone is ready to buy.",
    links: [
      ["/seo/", "Getting found on Google"],
      ["/seo/ai-search-optimization/", "Showing up in ChatGPT"],
    ],
  },
  {
    n: "02",
    title: "Your site makes it easy to reach out",
    body: "Product pages, quote forms, and helpful calculators designed for busy buyers on their phones — with every call and form counted so you know what’s working.",
    links: [
      ["/tools/netsuite-integration-estimator/", "Example: interactive estimator"],
    ],
  },
  {
    n: "03",
    title: "Nobody has to retype the order",
    body: "Whether an order comes from your website, an email, or a sales rep, it gets checked for mistakes and saved straight into your books automatically.",
    links: [
      ["/sales-order-automation/example/", "See a sample order walk through"],
      ["/netsuite/", "Connecting your tools"],
    ],
  },
];

export default function StoryChain() {
  return (
    <section className="py-16 md:py-28">
      <div className={WRAP}>
        <div data-reveal className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
            02 · See it in action
          </p>
          <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance] heading-sheen">
            Watch a customer go from Google to your inbox — automatically.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            No tech background needed. Pick a real-world example below to watch how a new customer or order gets handled for you — and flip “What if it’s messy?” to see how mistakes get caught before they cause trouble.
          </p>
        </div>

        <div data-reveal className="mt-10 md:mt-12">
          <HeroRun />
        </div>

        <div className="mt-16 grid items-center gap-12 border-t border-line pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-faint">
              How it all fits together
            </p>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {ACTS.map(({ n, title, body, links }) => (
                <li key={n} className="py-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">{n}</span>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{title}</h3>
                  </div>
                  <p className="mt-2 pl-7 text-[15px] leading-relaxed text-muted">{body}</p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 pl-7 text-sm">
                    {links.map(([href, label]) => (
                      <Link
                        key={href}
                        href={href}
                        className="font-medium !text-ink/85 underline decoration-ink/20 underline-offset-4 transition-colors hover:!text-accent hover:decoration-accent"
                      >
                        {label} →
                      </Link>
                    ))}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal style={{ "--reveal-delay": "120ms" }}>
            <SearchChart />
          </div>
        </div>
      </div>
    </section>
  );
}
