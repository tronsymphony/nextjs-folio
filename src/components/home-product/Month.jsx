import Link from "next/link";
import { CalendarCheck, Eye, LineChart, Siren, Users } from "lucide-react";
import { WRAP } from "./ProductHero";
import { SectionTitle } from "./ProductSections";
import { OFFERS, formatUSD } from "../../lib/site";

// How a month on the retainer works (asked 2026-12-03, after Designjoy-style sites spell out their mechanics). Only
// what the pricing page already promises (components/pricing.js, the Retainer tier) and the monthly search review
// (Marketing.jsx); no hour count, response time or notice period until Nitya sets them.

const PARTS = [
  {
    Icon: CalendarCheck,
    title: "Hours held for you",
    body: "A set number of hours each month, agreed before we start, for fixes, changes and the next thing on the list.",
  },
  {
    Icon: Eye,
    title: "Watched, not waited on",
    body: "I monitor your integrations and error queues, so a failed order sync gets noticed before a customer calls.",
  },
  {
    Icon: Siren,
    title: "First in line when it breaks",
    body: "Priority response when something stops working, from someone who already knows how your systems fit together.",
  },
  {
    Icon: LineChart,
    title: "A monthly look at search",
    body: "Search Console and analytics each month: what to build, retitle or drop next, so the site keeps bringing in work.",
  },
  {
    Icon: Users,
    title: "In person or on video",
    body: "Check-ins at your office across Southern California, or on a call, whichever suits the week.",
  },
];

export default function Month() {
  return (
    <section id="monthly" className="scroll-mt-28 border-y border-line bg-surface py-14 md:py-20">
      <div className={WRAP}>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle eyebrow="Monthly" title="How a month with me works.">
            Usually after an audit or a build, so I start the month already knowing your systems.
          </SectionTitle>
          <div className="text-left md:text-right">
            <p className="text-3xl font-semibold tracking-[-0.03em]">From {formatUSD(OFFERS.retainerFrom)}</p>
            <p className="text-sm text-muted">a month</p>
          </div>
        </div>
        <ul className="mt-8 grid gap-3 md:mt-10 sm:grid-cols-2 lg:grid-cols-6">
          {PARTS.map(({ Icon, title, body }, i) => (
            <li
              key={title}
              data-reveal
              style={{ "--reveal-delay": `${i * 70}ms` }}
              className={`rounded-2xl border border-line bg-canvas p-5 sm:p-6 ${
                i < 3
                  ? "lg:col-span-2"
                  : i === 3
                    ? "lg:col-span-3"
                    : "sm:col-span-2 lg:col-span-3"
              }`}
            >
              <p className="flex items-center gap-2.5 font-semibold leading-snug tracking-[-0.02em]">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {title}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          <Link href="/pricing/" className="font-medium !text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent">
            See every step and price
          </Link>
        </p>
      </div>
    </section>
  );
}
