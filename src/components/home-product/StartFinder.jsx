'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, Network, Search, Sparkles } from 'lucide-react';
import { OFFERS, formatUSD } from '../../lib/site';

// Interactive "Where should I start?" picker inside the Start section.
// Every price and timeline comes from OFFERS in lib/site.js.

const OPTIONS = [
  {
    id: 'seo',
    Icon: Search,
    label: 'I want more customers from Google',
    offer: 'Website & Google Checkup',
    price: formatUSD(OFFERS.seoAudit.price),
    note: 'Flat-fee plain-English report',
    summary:
      'I review your website, why it isn’t showing up on Google or ChatGPT, and give you a clear, step-by-step plan of what to fix first — no jargon.',
    href: '/seo/technical-seo-audit/',
    linkLabel: 'See what the checkup covers',
  },
  {
    id: 'netsuite',
    Icon: Network,
    label: 'My team wastes time retyping orders',
    offer: 'Order & Software Connection Review',
    price: formatUSD(OFFERS.audit.price),
    note: `${OFFERS.audit.durationDays} days · credited if we build it`,
    summary:
      'I look at how orders currently move between your website, emails, and NetSuite or accounting software, then map out how to automate it with a fixed quote.',
    href: '/netsuite-audit/',
    linkLabel: 'See how the review works',
  },
  {
    id: 'ai-app',
    Icon: Sparkles,
    label: 'We started an app with AI & got stuck',
    offer: 'AI App Safety & Launch Review',
    price: formatUSD(OFFERS.appAudit.price),
    note: `${OFFERS.appAudit.durationDays} days · credited toward fixes`,
    summary:
      'Started an app in Lovable, Bolt or Cursor? I check that customer data, logins, and payments are actually safe, then give you a plain-English list to get it launched.',
    href: '/ai-app-audit/',
    linkLabel: 'See the AI app review',
  },
  {
    id: 'monthly',
    Icon: CalendarCheck,
    label: 'I want one person to handle everything',
    offer: 'Monthly partner plan',
    price: `From ${formatUSD(OFFERS.retainerFrom)}/mo`,
    note: 'Dedicated monthly hours · updates · monitoring',
    summary:
      'One person on call every month to update your website, keep your orders flowing smoothly, and keep growing your visibility on Google.',
    href: '/pricing/',
    linkLabel: 'See pricing details',
  },
];

export default function StartFinder() {
  const [selected, setSelected] = useState(OPTIONS[0].id);
  const current = OPTIONS.find((o) => o.id === selected) || OPTIONS[0];

  return (
    <div
      data-reveal
      className="mt-12 rounded-3xl border border-line bg-canvas p-5 sm:p-7 md:mt-14"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
            Not sure where to start?
          </p>
          <p className="mt-1 text-lg font-semibold tracking-[-0.02em]">
            Pick what’s slowing you down most to see the simplest first step.
          </p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Pick your main bottleneck"
        className="mt-5 flex flex-wrap gap-2"
      >
        {OPTIONS.map(({ id, Icon, label }) => {
          const active = id === selected;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${
                active
                  ? 'border-ink bg-ink text-canvas shadow-sm'
                  : 'border-line bg-surface text-muted hover:border-ink/35 hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-5 grid gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:grid-cols-[1.4fr_1fr] lg:items-center"
      >
        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">{current.offer}</h3>
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-sm font-semibold text-accent">
              {current.price}
            </span>
          </div>
          <p className="mt-1 font-mono text-[12px] text-faint">{current.note}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{current.summary}</p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:items-end">
          <Link
            href="/call/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium !text-canvas transition-colors hover:bg-accent"
          >
            Talk this through on a free call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={current.href}
            className="text-sm font-medium !text-ink underline decoration-ink/20 underline-offset-4 hover:!text-accent"
          >
            {current.linkLabel} →
          </Link>
        </div>
      </div>
    </div>
  );
}
