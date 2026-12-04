import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';

// Small pictures for the three "What I do" cards. Each shows something true: a real storefront screenshot, the
// checks the SEO audit page lists, and the systems the integrations connect. No invented rankings or results.

export function BrowserShot({ src, url }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_12px_32px_-12px_rgb(11_13_18/0.18)]">
      <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="ml-3 truncate rounded-md bg-surface px-2 py-0.5 text-[11px] text-faint">{url}</span>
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
    <ul className="space-y-2 rounded-xl border border-line bg-surface p-4 shadow-[0_12px_32px_-12px_rgb(11_13_18/0.18)]">
      {CHECKS.map((c) => (
        <li key={c} className="flex items-center gap-2.5 text-[13px]">
          <span className="grid h-4 w-4 place-items-center rounded-full bg-accent text-canvas">
            <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
          </span>
          {c}
        </li>
      ))}
    </ul>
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

// NetSuite in the middle, the other systems round it, joined by lines.
export function SyncMap() {
  return (
    <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 sm:grid-cols-3 gap-y-3 rounded-xl border border-line bg-surface p-3 sm:gap-x-6 sm:p-5 shadow-[0_12px_32px_-12px_rgb(11_13_18/0.18)]">
      <ul className="space-y-3">
        {EDGES.slice(0, 3).map(([href, e]) => (
          <li key={e} className="relative after:absolute after:left-full after:top-1/2 after:h-px after:w-4 after:bg-ink/20 sm:after:w-6">
            <Link href={href} className={chip}>
              {e}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/netsuite/"
        className="rounded-xl bg-ink px-2 py-5 text-center sm:px-3 text-sm font-semibold !text-canvas shadow-[0_8px_24px_-8px_rgb(11_13_18/0.5)] hover:bg-accent transition-colors"
      >
        NetSuite
        <span className="mt-1 block text-[11px] font-normal text-canvas/60">or your ERP</span>
      </Link>
      <ul className="space-y-3">
        {EDGES.slice(3).map(([href, e]) => (
          <li key={e} className="relative before:absolute before:right-full before:top-1/2 before:h-px before:w-4 before:bg-ink/20 sm:before:w-6">
            <Link href={href} className={chip}>
              {e}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
