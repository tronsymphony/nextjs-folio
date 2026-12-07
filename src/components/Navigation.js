'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  FileCheck2,
  FileText,
  Globe,
  ListChecks,
  Scale,
  ScanSearch,
  ShieldCheck,
} from 'lucide-react';

// Main navigation (rebuilt 2026-12-03 with the broadened homepage): Services in three groups, Work, AI (the /ai/ hub), Free tools,
// Pricing, About and the call. It keeps every link the old menu had (NetSuite, material handling, rental, the audit,
// the estimator, EDI, order automation, SEO, all capabilities), since search engines follow them.
// Links take ! colours: globals.css's unlayered `a { color: inherit }` beats Tailwind's layered utilities.

export const SERVICES = [
  {
    title: 'Design & development',
    links: [
      ['/services/', 'All capabilities'],
      ['/ai-integration/', 'AI integration'],
      ['/mcp-server-development/', 'MCP server development'],
      ['/data-products/', 'Data products & maps'],
      ['/ai-app-audit/', 'AI-built app security'],
    ],
  },
  {
    title: 'Search & marketing',
    links: [
      ['/seo/', 'SEO & AI search'],
      ['/seo/technical-seo-audit/', 'Technical SEO audit'],
      ['/seo/ai-search-optimization/', 'AI search optimization'],
      ['/seo/llms-txt/', 'llms.txt guide'],
    ],
  },
  {
    title: 'Integrations & industries',
    links: [
      ['/industries/', 'Industries (LA & SoCal)'],
      ['/industries/forklift-material-handling-dealers/', 'Forklift & material handling'],
      ['/industries/industrial-equipment-rental/', 'Equipment rental'],
      ['/industries/wholesale-distributors/', 'Wholesale distributors'],
      ['/industries/warehouse-3pl-logistics/', '3PL & warehousing'],
      ['/netsuite/', 'NetSuite integrations'],
      ['/sales-order-automation/', 'Order automation'],
      ['/netsuite/material-handling/', 'Material handling on NetSuite'],
      ['/netsuite/netsuite-rental-management/', 'Equipment rental on NetSuite'],
      ['/api-integration-services/', 'API integrations'],
      ['/ai-document-processing/', 'AI document processing'],
      ['/netsuite-audit/', 'NetSuite integration audit'],
    ],
  },
];

export const FREE = [
  {
    title: 'Website & Google tools',
    links: [
      ['/#free-checkup', '12-Point Website Checkup', 'Check Google, ChatGPT, phones & speed in 5s', Globe],
      ['/#free-checkup', 'Competitor Comparison', 'Score your site side-by-side against a rival', Scale],
      ['/tools/ada-quick-check/', 'California ADA Quick-Check', '8-point WCAG & accessibility scan', ShieldCheck],
      ['/tools/llms-txt-checker/', 'llms.txt & AI Checker', 'See if ChatGPT & AI crawlers can read your site', ScanSearch],
    ],
  },
  {
    title: 'Orders & NetSuite tools',
    links: [
      ['/tools/netsuite-integration-estimator/', 'Integration Cost Estimator', 'Get a scope outline & budget range in 2 minutes', Calculator],
      ['/sales-order-automation/example/', 'Sales Order PO Walkthrough', 'Watch 3 emailed PDF orders get checked automatically', FileCheck2],
      ['/netsuite/integration-readiness-checklist/', 'Readiness Checklist', 'What to settle before connecting your store or 3PL', ListChecks],
      ['/edi/', 'EDI Documents Guide', '850, 855, 856 & 810 explained in plain English', FileText],
    ],
  },
];

const ITEMS = [
  { label: 'Services', groups: SERVICES },
  { href: '/work/', label: 'Work' },
  { href: '/ai/', label: 'AI' },
  { label: 'Free tools', groups: FREE },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/about/', label: 'About' },
];

const linkIn = (groups, pathname) => groups.some((g) => g.links.some(([href]) => pathname?.startsWith(href)));

function Menu({ groups }) {
  const wide = groups.length > 1;
  const isTools = groups.some((g) => g.links.some((item) => item.length > 2));
  return (
    <div
      className={`absolute top-full pt-3 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200 ${
        wide ? 'right-0 lg:left-1/2 lg:right-auto lg:-translate-x-1/2' : 'left-1/2 -translate-x-1/2'
      }`}
    >
      <div
        className={`rounded-2xl border border-line bg-surface p-2.5 shadow-[0_24px_48px_-20px_rgb(10_10_10/0.24)] ${
          isTools
            ? 'grid w-[min(640px,calc(100vw-2.5rem))] grid-cols-2 gap-2'
            : wide
              ? 'grid w-[min(720px,calc(100vw-2.5rem))] grid-cols-3 gap-1'
              : 'w-[300px]'
        }`}
      >
        {groups.map((g) => (
          <div key={g.title} className="p-2">
            <p className="px-2 pb-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-faint">{g.title}</p>
            <ul className={isTools ? 'space-y-1' : ''}>
              {g.links.map(([href, label, desc, Icon]) => (
                <li key={`${href}-${label}`}>
                  <Link
                    href={href}
                    className={`group/item flex items-start gap-2.5 rounded-xl px-2.5 py-2 !text-ink transition-colors hover:bg-canvas-2 hover:!text-accent ${
                      isTools ? '' : 'text-[14px]'
                    }`}
                  >
                    {Icon && (
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line bg-surface text-accent group-hover/item:border-accent/40">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                    <span className="block">
                      <span className="block text-[14px] font-medium leading-tight">{label}</span>
                      {desc && <span className="mt-0.5 block text-[12px] leading-snug text-muted">{desc}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const Navigation = ({ darkHero = false }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  const itemClass = (active) =>
    `flex items-center gap-1 rounded-lg px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors ${
      darkHero
        ? active
          ? '!text-white bg-white/10'
          : '!text-white/85 hover:!text-white'
        : active
          ? '!text-ink bg-ink/5'
          : '!text-ink/75 hover:!text-ink'
    }`;

  return (
    <nav aria-label="Main">
      {/* Desktop */}
      <ul className="hidden md:flex items-center gap-0.5">
        {ITEMS.map(({ href, label, groups }) => (
          <li key={label} className="group relative">
            {groups ? (
              <>
                <button type="button" className={itemClass(linkIn(groups, pathname))} aria-haspopup="true">
                  {label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:rotate-180" aria-hidden="true" />
                </button>
                <Menu groups={groups} />
              </>
            ) : (
              <Link href={href} className={itemClass(pathname?.startsWith(href))}>
                {label}
              </Link>
            )}
          </li>
        ))}
        <li className="ml-3">
          <Link
            href="/contact/"
            className={`group inline-flex items-center gap-2.5 rounded-lg py-1.5 pl-4 pr-1.5 text-[14px] font-semibold transition-colors ${
              darkHero
                ? 'bg-[#e6f4fc] !text-[#062236] hover:bg-white'
                : 'bg-ink !text-white hover:bg-accent'
            }`}
          >
            Get Started
            <span
              className={`grid h-7 w-7 place-items-center rounded-md transition-transform group-hover:translate-x-0.5 ${
                darkHero ? 'bg-[#06253b] text-[#7dd3fc]' : 'bg-white/15 text-white'
              }`}
              aria-hidden="true"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </li>
      </ul>

      {/* Mobile toggle */}
      <button
        className={`md:hidden relative z-[60] flex items-center gap-2 rounded-lg border px-4 py-2 text-[14px] font-medium ${
          darkHero && !open
            ? 'border-white/25 bg-white/10 text-white'
            : 'border-line bg-surface text-ink'
        }`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        {open ? 'Close' : 'Menu'}
      </button>

      {/* Mobile overlay — mounted only when open so SSR HTML doesn't duplicate every nav link */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-0 z-50 overflow-y-auto bg-canvas px-5 pt-24 pb-10"
          style={{ height: '100dvh' }}
        >
          <ul className="space-y-1">
            {[
              ['/work/', 'Work'],
              ['/ai/', 'AI for business'],
              ['/pricing/', 'Pricing'],
              ['/about/', 'About'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="block py-2 text-3xl font-semibold tracking-[-0.03em] !text-ink">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-6 border-t border-line pt-6">
            {[...SERVICES, ...FREE].map((g) => (
              <div key={g.title}>
                <p className="text-[13px] font-medium text-faint">{g.title}</p>
                <ul className="mt-2 grid grid-cols-1 gap-y-1.5 sm:grid-cols-2">
                  {g.links.map(([href, label]) => (
                    <li key={`${href}-${label}`}>
                      <Link href={href} className="text-[16px] !text-ink">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/contact/" className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-ink px-6 py-4 font-semibold !text-canvas">
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
