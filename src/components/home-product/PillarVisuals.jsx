import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';

// Small pictures for the three "What I do" cards. Each shows something true: a real storefront screenshot, the
// checks the SEO audit page lists, and the systems the integrations connect. No invented rankings or results.

export function BrowserShot({ src, url }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_20px_50px_-20px_rgb(0_0_0/0.75),inset_0_1px_0_rgb(255_255_255/0.06)]">
      <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-faint">{url}</span>
      </div>
      <div className="relative aspect-[16/9]">
        <Image src={src} alt="" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

// The first checks listed on /seo/technical-seo-audit/.
const CHECKS = ['Crawling and indexing', 'Rendering', 'Structured data', 'Speed and Core Web Vitals', 'AI search access', 'Titles and search demand'];

export function AuditChecklist() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_20px_50px_-20px_rgb(0_0_0/0.75),inset_0_1px_0_rgb(255_255_255/0.06)]">
      <div className="flex items-center justify-between border-b border-line bg-canvas px-4 py-2.5">
        <span className="text-[12px] font-semibold tracking-[-0.01em]">Technical SEO &amp; AI audit</span>
        <span className="font-mono text-[11px] text-faint">{CHECKS.length} checks</span>
      </div>
      <ul className="divide-y divide-line px-4">
        {CHECKS.map((c) => (
          <li key={c} className="flex items-center justify-between gap-3 py-2.5 text-[13px]">
            <span className="flex items-center gap-2.5 font-medium">
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
              {c}
            </span>
            <span className="font-mono text-[11px] text-faint">Included</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Each system links to its guide: the homepage's links to the guides that get the most search impressions
// (Shopify, Salesforce, BigCommerce, HubSpot) live here.
const EDGES = [
  ['/netsuite/netsuite-shopify-integration/', 'Shopify'],
  ['/netsuite/netsuite-bigcommerce-integration/', 'BigCommerce'],
  ['/netsuite/netsuite-salesforce-integration/', 'Salesforce'],
  ['/netsuite/netsuite-hubspot-integration/', 'HubSpot'],
  ['/edi/', 'EDI partners'],
  ['/sales-order-automation/', 'Email POs'],
];

const chip = 'relative block rounded-lg border border-line bg-canvas px-2 py-2 sm:px-3 text-center text-[12px] font-medium !text-ink sm:text-[13px] hover:border-accent hover:!text-accent transition-colors';

// NetSuite in the middle, the other systems round it, joined by a bus line into the hub.
export function SyncMap() {
  return (
    <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-6 gap-y-3 rounded-xl border border-line bg-surface p-3 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.75),inset_0_1px_0_rgb(255_255_255/0.06)] sm:grid-cols-3 sm:gap-x-10 sm:p-5">
      <ul className="relative space-y-3">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-3 top-[18px] bottom-[18px] w-px bg-white/15 sm:-right-5"
        />
        {EDGES.slice(0, 3).map(([href, e]) => (
          <li key={e} className="relative after:absolute after:left-full after:top-1/2 after:h-px after:w-3 after:bg-white/15 sm:after:w-5">
            <Link href={href} className={chip}>
              {e}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/netsuite/"
        className="relative z-10 rounded-xl border border-accent/55 bg-[#131829] px-2.5 py-5 text-center text-sm font-semibold !text-ink shadow-[0_0_32px_-6px_rgb(94_129_255/0.55),inset_0_1px_0_rgb(94_129_255/0.3)] transition-colors hover:bg-accent hover:!text-white before:absolute before:right-full before:top-1/2 before:h-px before:w-3 before:bg-white/15 after:absolute after:left-full after:top-1/2 after:h-px after:w-3 after:bg-white/15 sm:px-3 sm:before:w-5 sm:after:w-5"
      >
        NetSuite
        <span className="mt-1 block text-[11px] font-normal text-muted">or your ERP</span>
      </Link>
      <ul className="relative space-y-3">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 top-[18px] bottom-[18px] w-px bg-white/15 sm:-left-5"
        />
        {EDGES.slice(3).map(([href, e]) => (
          <li key={e} className="relative before:absolute before:right-full before:top-1/2 before:h-px before:w-3 before:bg-white/15 sm:before:w-5">
            <Link href={href} className={chip}>
              {e}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
