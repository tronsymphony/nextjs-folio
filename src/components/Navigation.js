'use client'
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';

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
    title: 'Integrations & automation',
    links: [
      ['/netsuite/', 'NetSuite integrations'],
      ['/sales-order-automation/', 'Order automation'],
      ['/netsuite/material-handling/', 'Material handling & logistics'],
      ['/netsuite/netsuite-rental-management/', 'Equipment rental'],
      ['/api-integration-services/', 'API integrations'],
      ['/ai-document-processing/', 'AI document processing'],
      ['/netsuite-audit/', 'NetSuite integration audit'],
    ],
  },
];

export const FREE = [
  {
    title: 'Free to use',
    links: [
      ['/sales-order-automation/example/', 'Sales order automation example'],
      ['/tools/netsuite-integration-estimator/', 'Integration cost estimator'],
      ['/tools/llms-txt-checker/', 'llms.txt checker'],
      ['/netsuite/integration-readiness-checklist/', 'Integration readiness checklist'],
      ['/edi/', 'EDI documents explained'],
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
  return (
    <div
      className={`absolute top-full pt-3 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200 ${
        wide ? 'right-0 lg:left-1/2 lg:right-auto lg:-translate-x-1/2' : 'left-1/2 -translate-x-1/2'
      }`}
    >
      <div
        className={`rounded-2xl border border-line bg-surface p-2 shadow-[0_24px_48px_-20px_rgb(20_19_17/0.22)] ${
          wide ? 'grid w-[min(720px,calc(100vw-2.5rem))] grid-cols-3 gap-1' : 'w-[300px]'
        }`}
      >
        {groups.map((g) => (
          <div key={g.title} className="p-2">
            <p className="px-2 pb-2 text-[12px] font-medium text-faint">{g.title}</p>
            <ul>
              {g.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="block rounded-lg px-2 py-1.5 text-[14px] !text-ink hover:bg-canvas hover:!text-accent transition-colors">
                    {label}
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

const Navigation = () => {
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
    `flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors ${
      active ? '!text-ink bg-ink/5' : '!text-ink/70 hover:!text-ink'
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
            href="/call/"
            className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium !text-canvas hover:bg-accent transition-colors"
          >
            Book a call
          </Link>
        </li>
      </ul>

      {/* Mobile toggle */}
      <button
        className="md:hidden relative z-[60] flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[14px] font-medium"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        {open ? 'Close' : 'Menu'}
      </button>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 z-50 overflow-y-auto bg-canvas px-5 pt-24 pb-10 transition-[opacity,visibility] duration-300 ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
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
                  <li key={href}>
                    <Link href={href} className="text-[16px] !text-ink">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/call/" className="mt-8 flex items-center justify-center rounded-full bg-ink px-6 py-4 font-medium !text-canvas">
          Book a free 30-min call
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;
