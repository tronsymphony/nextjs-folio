import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WRAP } from "./ProductHero";

// Chapter 2: The tension. Names the exact handoff breakdown between agencies, SEO firms, ERP consultants, and
// half-finished AI apps — and contrasts it with one builder owning the whole chain.

const HANDOFFS = [
  {
    n: "01",
    role: "Your website",
    broken: "A web company builds it and disappears — then it’s slow on phones and simple updates take weeks.",
    mine: "A clean, fast website or online store that looks great on phones and is easy to keep up to date.",
    href: "/services/",
    link: "Websites & stores",
  },
  {
    n: "02",
    role: "Getting found",
    broken: "A marketing agency sends confusing reports full of buzzwords while your phone still isn’t ringing.",
    mine: "Clear pages built around what your customers actually search on Google and ask ChatGPT — tied to real calls and inquiries.",
    href: "/seo/",
    link: "Google & AI search",
  },
  {
    n: "03",
    role: "Orders & busywork",
    broken: "Your website, email, and back-office software don’t talk, so your team wastes hours retyping orders.",
    mine: "Orders from your store, inbox, and sales team flow straight into QuickBooks, NetSuite, or your books automatically.",
    href: "/netsuite/",
    link: "Order automation",
  },
  {
    n: "04",
    role: "AI apps & tools",
    broken: "Someone tried building an app with AI (Lovable, Bolt or Cursor), got stuck, and now it isn’t safe for real customers.",
    mine: "Finished, secured, connected to payments and real data, and looked after so it doesn’t break.",
    href: "/ai-app-audit/",
    link: "Finish an AI app",
  },
];

export default function StoryTension() {
  return (
    <section id="the-problem" className="scroll-mt-24 border-y border-line bg-canvas-2 py-16 md:py-28">
      <div className={WRAP}>
        <div data-reveal className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
              01 · Why it feels so hard
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance] heading-sheen">
              You shouldn’t need to speak “tech” to grow your business.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted">
            Most business owners end up paying three separate companies who all point fingers when something breaks. Having one person own the whole picture saves money, time, and headaches.
          </p>
        </div>

        <div className="mt-12 border-t border-line">
          <div className="hidden grid-cols-[90px_1fr_1fr_170px] gap-6 border-b border-line py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-faint lg:grid">
            <span>Area</span>
            <span>What usually happens</span>
            <span className="text-accent">With Casa Dev</span>
            <span className="text-right">Learn more</span>
          </div>

          <ol className="divide-y divide-line">
            {HANDOFFS.map(({ n, role, broken, mine, href, link }, i) => (
              <li
                key={n}
                data-reveal
                style={{ "--reveal-delay": `${i * 70}ms` }}
                className="grid gap-4 py-7 lg:grid-cols-[90px_1fr_1fr_170px] lg:items-baseline lg:gap-6 lg:py-8"
              >
                <span className="font-mono text-xs text-faint">
                  {n} <span className="ml-2 text-ink/70 lg:hidden">· {role}</span>
                </span>
                <div>
                  <p className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-faint lg:block">
                    {role}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted line-through decoration-ink/25 lg:no-underline">
                    {broken}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent lg:hidden">
                    With one builder
                  </p>
                  <p className="mt-1 text-[16px] font-medium leading-relaxed text-ink">
                    {mine}
                  </p>
                </div>
                <div className="lg:text-right">
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium !text-ink/85 transition-colors hover:!text-accent"
                  >
                    {link}
                    <ArrowRight
                      className="h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
