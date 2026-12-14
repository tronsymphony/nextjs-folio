"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ClosingCall from "./ClosingCall";
import Logo from "./Logo";
import { FREE, SERVICES } from "./Navigation";
import { PERSON, SITE_NAME } from "../lib/site";

// Site footer (rebuilt 2026-12-03 with the broadened homepage): the call band, then every service group, the free
// tools and the studio pages, so each page links to all of them. The columns are the navigation's groups, so the two
// can't drift apart. Links take ! colours: globals.css's unlayered `a { color: inherit }` beats Tailwind's utilities.

// Pages that already end in a booking or contact form, or their own audit call, don't need the band.
const HIDE_CTA_ON = ["/contact/", "/call/", "/netsuite-audit/"];
const hideCta = (pathname) =>
  HIDE_CTA_ON.includes(pathname) || pathname?.startsWith("/ai-app-audit/") || pathname?.startsWith("/seo/");

const STUDIO = {
  title: "Studio",
  links: [
    ["/work/", "Case studies"],
    ["/ai/", "AI for business"],
    ["/pricing/", "Pricing"],
    ["/about/", "About"],
    ["/contact/", "Contact"],
    ["/privacy-policy/", "Privacy policy"],
  ],
};

const COLUMNS = [...SERVICES, ...FREE, STUDIO];

// High-intent technical guides kept one click from every page so internal link equity reaches them.
const POPULAR_GUIDES = [
  ["/netsuite/netsuite-shopify-integration/", "NetSuite + Shopify"],
  ["/netsuite/netsuite-salesforce-integration/", "NetSuite + Salesforce"],
  ["/netsuite/netsuite-hubspot-integration/", "NetSuite + HubSpot"],
  ["/netsuite/netsuite-bigcommerce-integration/", "NetSuite + BigCommerce"],
  ["/netsuite/netsuite-edi-integration/", "NetSuite EDI"],
  ["/netsuite/netsuite-3pl-integration/", "NetSuite + 3PL"],
  ["/netsuite/suiteql-vs-saved-search/", "SuiteQL vs Saved Search"],
  ["/netsuite/netsuite-restlet-vs-rest-api/", "REST API vs RESTlets"],
  ["/ai/tools/", "AI Tools for Business"],
  ["/trends/mcp-servers/", "MCP Registry Trends"],
  ["/ai-app-audit/lovable-app-security/", "Lovable Security Audit"],
  ["/ai-app-audit/cursor-hooks-security/", "Cursor Hooks Security"],
];

const SOCIAL = [
  ["LinkedIn", PERSON.linkedin],
  ["GitHub", PERSON.github],
];

// Los Angeles time, ticking twice a minute. Rendered only in the browser so the
// static HTML never carries a stale time.
function LocalTime() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time ?? "—"}</span>;
}

// cta={false}: the page ends in its own call band (the homepage).
export default function Footer({ cta = true }) {
  const pathname = usePathname();
  const link = "!text-ink/70 hover:!text-ink transition-colors";

  return (
    <>
      {cta && !hideCta(pathname) && <ClosingCall />}

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 md:pt-20">
          <div className="grid gap-12 pb-14 lg:grid-cols-[1fr_3fr] lg:gap-16">
            <div>
              <Link href="/" aria-label="Casa Dev home" className="inline-flex">
                <Logo />
              </Link>
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
                Websites that bring in customers, connected to the tools you already use. Design, marketing and development in Los Angeles.
              </p>
              <Link
                href="/call/"
                className="mt-6 inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium !text-canvas hover:bg-accent transition-colors"
              >
                Request a free 30-min call
              </Link>
              <p className="mt-6 text-sm text-muted">
                <Link href="/about/los-angeles/" className={link}>
                  {PERSON.location}
                </Link>{" "}
                · <LocalTime />
              </p>
              {PERSON.telephone && (
                <p className="mt-1.5 text-sm text-muted">
                  <a href={`tel:${PERSON.telephone}`} className={link}>
                    (424) 384-9528
                  </a>
                </p>
              )}
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
              {COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="mb-4 text-[13px] font-semibold">{col.title}</h3>
                  <ul className="space-y-2.5">
                    {col.links.map(([href, label]) => (
                      <li key={`${href}-${label}`}>
                        <Link href={href} className={`text-[14px] ${link}`}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="border-t border-line py-5">
            <nav aria-label="Popular guides" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">Guides</span>
              {POPULAR_GUIDES.map(([href, label]) => (
                <Link key={href} href={href} className={link}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-line py-6 text-[13px] text-faint sm:flex-row sm:items-center">
            <span>
              © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            </span>
            <div className="flex items-center gap-6">
              {SOCIAL.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="!text-faint hover:!text-ink transition-colors">
                  {label}
                </a>
              ))}
              <a href="#" className="!text-faint hover:!text-ink transition-colors">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
