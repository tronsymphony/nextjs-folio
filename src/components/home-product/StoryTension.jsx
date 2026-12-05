import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Forklift,
  Globe,
  Network,
  Search,
  Sparkles,
} from "lucide-react";
import { WRAP } from "./ProductHero";
import { OFFERS, formatUSD } from "../../lib/site";

// Chapter 2: Anchor Group-inspired Specialties Grid + Zaelab-style outcome CTAs,
// framed around replacing three disconnected agencies with one senior partner.

const SPECIALTIES = [
  {
    Icon: Globe,
    tag: "Websites & Stores",
    title: "Websites & Live Showrooms",
    body: "Fast, phone-ready websites, Shopify stores, and live equipment showrooms connected directly to your real inventory — easy for your team to update.",
    forWho: "Best for outdated sites, slow stores & hardcoded catalogs",
    href: "/services/",
    cta: "Explore web & showrooms",
  },
  {
    Icon: Search,
    tag: "Google & AI Search",
    title: "Google & ChatGPT Visibility",
    body: "Clear pages built around what your customers actually search on Google and ask ChatGPT, with clean tracking so you see which pages bring in calls.",
    forWho: `Starts with a ${formatUSD(OFFERS.seoAudit.price)} plain-English checkup`,
    href: "/seo/",
    cta: "Explore Google & AI search",
  },
  {
    Icon: Network,
    tag: "Automation & ERP",
    title: "NetSuite & Order Automation",
    body: "Connect your website, Shopify, CRM, EDI partners, and emailed PDF orders straight into NetSuite or QuickBooks so your staff stops retyping.",
    forWho: `Audits ${formatUSD(OFFERS.audit.price)} · builds from ${formatUSD(OFFERS.implementationFrom)}`,
    href: "/netsuite/",
    cta: "Explore NetSuite & orders",
  },
  {
    Icon: Forklift,
    tag: "Industrial & B2B",
    title: "Equipment Dealers, Rental & 3PLs",
    body: "Live searchable inventory catalogs, job-site quote flows, and local LA & Inland Empire search pages built from real experience with Total Warehouse.",
    forWho: "Forklift dealers, rental yards, distributors & 3PLs",
    href: "/industries/",
    cta: "Explore industrial & B2B",
  },
  {
    Icon: Sparkles,
    tag: "AI App Rescue",
    title: "Finish & Secure AI-Built Apps",
    body: "Started an app in Lovable, Bolt, or Cursor and hit a wall? I lock down customer data and logins, wire up real payments, and get it ready for launch.",
    forWho: `Safety & launch review ${formatUSD(OFFERS.appAudit.price)} (credited to fixes)`,
    href: "/ai-app-audit/",
    cta: "Explore AI app rescue",
  },
  {
    Icon: CalendarCheck,
    tag: "Ongoing Support",
    title: "Your Monthly Web & Tech Partner",
    body: "One person on call every month for site updates, active order-sync monitoring, priority fixes, and monthly Google reviews — without hiring three full-time staff.",
    forWho: `Monthly plans from ${formatUSD(OFFERS.retainerFrom)}/mo`,
    href: "/pricing/",
    cta: "See monthly plans",
  },
];

export default function StoryTension() {
  return (
    <section id="specialties" className="scroll-mt-24 border-y border-line bg-canvas-2 py-16 md:py-24">
      <div className={WRAP}>
        <div data-reveal className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
              01 · Services &amp; specialties
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.4rem)] font-bold leading-[1.0] tracking-[-0.035em] text-ink [text-wrap:balance]">
              Six specialties. One partner who owns the whole chain.
            </h2>
          </div>
          <p className="text-[17px] leading-relaxed text-muted">
            Instead of paying a web agency, an SEO firm, and a software consultant who don’t talk to each other, pick the specialty you need right now — or have one person connect them all.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map(({ Icon, tag, title, body, forWho, href, cta }, i) => (
            <li
              key={title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 70}ms` }}
            >
              <Link
                href={href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 !text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_20px_48px_-24px_rgb(10_10_10/0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-canvas-2 text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-faint">
                      {tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-ink group-hover:text-accent transition-colors">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                    {body}
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-[12px] font-medium text-faint">{forWho}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink group-hover:text-accent transition-colors">
                    {cta}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* Zaelab-style high-contrast bottom action strip */}
        <div
          data-reveal
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink px-6 py-5 text-canvas sm:px-8"
        >
          <div>
            <p className="text-[16px] font-bold text-canvas">
              Not sure which specialty fits your business best?
            </p>
            <p className="mt-0.5 text-[14px] text-canvas/70">
              Tell me what’s slowing your team down on a free 30-minute call — I’ll point you to the smallest fix worth paying for.
            </p>
          </div>
          <Link
            href="/call/"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-3 text-[15px] font-semibold !text-white transition-colors hover:bg-canvas hover:!text-ink"
          >
            Schedule a free consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
