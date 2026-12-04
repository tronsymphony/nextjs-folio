'use client';

import { useState } from 'react';
import { SEARCH_SOURCE, SEARCH_WEEKS, searchTotals } from '../../data/searchProof';

// Safe Streets Map's weekly Google impressions as bars, with the week's clicks on hover or focus. Real Search
// Console figures from data/searchProof.js; the last week is 6 days and says so.

const fmt = (n) => n.toLocaleString('en-US');
const day = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export default function SearchChart() {
  const last = SEARCH_WEEKS.length - 1;
  const [active, setActive] = useState(last);
  const max = Math.max(...SEARCH_WEEKS.map((w) => w.impressions));
  const totals = searchTotals();
  const w = SEARCH_WEEKS[active];

  return (
    <figure className="rounded-3xl border border-line bg-surface p-5 shadow-[0_30px_70px_-40px_rgb(11_13_18/0.35)] md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Safe Streets Map in Google search</p>
          <p className="text-[13px] text-muted">My own product, designed, built and grown in search</p>
        </div>
        <div className="text-right" aria-live="polite">
          <p className="text-[13px] text-muted">
            Week of {day(w.week)}
            {w.days < 7 ? ` (${w.days} days)` : ''}
          </p>
          <p className="text-2xl font-semibold tracking-[-0.03em]">
            {fmt(w.impressions)} <span className="text-sm font-normal text-muted">impressions</span>
          </p>
          <p className="text-sm text-accent">{fmt(w.clicks)} clicks</p>
        </div>
      </div>

      <div className="mt-6 flex h-48 items-end gap-1.5 md:gap-2" onMouseLeave={() => setActive(last)}>
        {SEARCH_WEEKS.map((wk, i) => (
          <button
            key={wk.week}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            aria-label={`Week of ${day(wk.week)}: ${fmt(wk.impressions)} impressions, ${fmt(wk.clicks)} clicks`}
            className="group relative flex h-full flex-1 items-end"
          >
            <span
              className={`w-full rounded-t-md transition-colors ${i === active ? 'bg-accent' : 'bg-accent/25 group-hover:bg-accent/50'}`}
              style={{ height: `${Math.max(2, (wk.impressions / max) * 100)}%` }}
            />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[12px] text-faint">
        <span>{day(SEARCH_WEEKS[0].week)}</span>
        <span>{day(SEARCH_WEEKS[last].week)}</span>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
        <div>
          <dt className="text-[13px] text-muted">Impressions in 90 days</dt>
          <dd className="text-2xl font-semibold tracking-[-0.03em]">{fmt(totals.impressions)}</dd>
        </div>
        <div>
          <dt className="text-[13px] text-muted">Clicks in 90 days</dt>
          <dd className="text-2xl font-semibold tracking-[-0.03em]">{fmt(totals.clicks)}</dd>
        </div>
      </dl>
      <figcaption className="mt-4 text-[12px] text-faint">{SEARCH_SOURCE}.</figcaption>
    </figure>
  );
}
