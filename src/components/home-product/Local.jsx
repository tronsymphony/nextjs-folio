import Link from 'next/link';
import { Coffee, MapPin, UserRound } from 'lucide-react';
import { WRAP } from './ProductHero';
import { SectionTitle } from './ProductSections';
import MAP from '../../data/socalMap.json';

// The homepage's local section (asked 2026-12-03: "target los angeles and southern cali"): where the work is based
// and which counties it serves, beside a dot map of Southern California drawn from the Census Bureau's county
// outlines (scripts/build-socal-map.mjs). The map is plain SVG, server-rendered: dots on land, Los Angeles County in
// the accent colour, a pulse at City Hall. The facts repeat /about/los-angeles/ (Pacific time, the person on the first
// call writes the code); meeting clients in person was confirmed by Nitya on 2026-12-03. No client-location claims.

const POINTS = [
  {
    Icon: MapPin,
    title: 'Here in Los Angeles',
    body: 'Working with businesses from Santa Barbara to San Diego: LA, Orange County, Ventura and the Inland Empire.',
  },
  {
    Icon: Coffee,
    title: 'Meet in person',
    body: 'Sit down together to walk through your site and how orders move, or meet on video, on Pacific time like you.',
  },
  {
    Icon: UserRound,
    title: 'One person, start to finish',
    body: 'The person on your first call is the person building your site and connecting your systems.',
  },
];

const LINKS = [
  ['/about/los-angeles/', 'Working with Los Angeles businesses'],
  ['/about/irvine/', 'Irvine and Orange County'],
];

function SoCalMap() {
  const { width, height, counties, home } = MAP.region;
  const la = counties.find((c) => c.fips === '06037');
  const pct = ([x, y]) => ({ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` });
  return (
    <figure className="rounded-3xl border border-line bg-surface p-3 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.06)] md:p-5">
      <div className="relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" role="img" aria-label="Map of Southern California's counties, with Los Angeles County highlighted">
          <defs>
            <pattern id="socal-land" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="2.5" className="fill-white/22" />
            </pattern>
            <pattern id="socal-home" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="5" cy="5" r="2.9" className="fill-accent" />
            </pattern>
            <clipPath id="socal-land-clip">
              {counties.map((c) => (
                <path key={c.fips} d={c.d} />
              ))}
            </clipPath>
            <clipPath id="socal-la-clip">
              <path d={la.d} />
            </clipPath>
          </defs>
          <rect width={width} height={height} fill="url(#socal-land)" clipPath="url(#socal-land-clip)" />
          <rect width={width} height={height} fill="url(#socal-home)" clipPath="url(#socal-la-clip)" />
          {counties.map((c) => (
            <path key={c.fips} d={c.d} fill="none" className="stroke-surface" strokeWidth="3" strokeLinejoin="round" />
          ))}
          <circle cx={home.at[0]} cy={home.at[1]} r="9" className="fill-white" />
          <circle cx={home.at[0]} cy={home.at[1]} r="9" fill="none" className="stroke-accent motion-safe:animate-[homePing_2.4s_ease-out_infinite]" strokeWidth="2.5" style={{ transformOrigin: `${home.at[0]}px ${home.at[1]}px`, transformBox: 'view-box' }} />
        </svg>
        {counties
          .filter((c) => c.label)
          .map((c) => (
            <span
              key={c.fips}
              aria-hidden="true"
              style={pct(c.at)}
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-1.5 text-[10px] font-medium sm:text-[12px] ${
                c.fips === '06037' ? 'bg-accent text-white shadow-[0_0_16px_rgb(94_129_255/0.5)]' : 'border border-white/10 bg-canvas/90 text-muted'
              } ${['Imperial', 'Santa Barbara'].includes(c.label) ? 'max-sm:hidden' : ''}`}
            >
              {c.label}
            </span>
          ))}
        <span style={pct(home.at)} aria-hidden="true" className="pointer-events-none absolute ml-3 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-canvas px-2 py-0.5 font-mono text-[10px] font-medium text-ink shadow-lg sm:ml-4 sm:text-[11px]">
          Based here
        </span>
      </div>
      <figcaption className="mt-3 px-1 text-[12px] text-faint">
        Southern California’s counties, from the U.S. Census Bureau’s 2024 boundary files. The dot is downtown Los Angeles.
      </figcaption>
    </figure>
  );
}

export default function Local() {
  return (
    <section className="py-14 md:py-24">
      <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16`}>
        <div data-reveal>
          <SectionTitle eyebrow="Los Angeles & Southern California" title="Based in LA, building for Southern California.">
            Websites, search and integrations for businesses across the region, from one engineer in Los Angeles.
          </SectionTitle>
          <ul className="mt-8 space-y-5">
            {POINTS.map(({ Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold tracking-[-0.02em]">{title}</p>
                  <p className="mt-1 leading-relaxed text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-[15px]">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="font-medium !text-accent underline-offset-4 hover:underline">
                {label} →
              </Link>
            ))}
          </p>
        </div>
        <div data-reveal style={{ '--reveal-delay': '120ms' }}>
          <SoCalMap />
        </div>
      </div>
    </section>
  );
}
