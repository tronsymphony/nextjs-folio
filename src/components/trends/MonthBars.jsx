'use client';

import { useState } from 'react';

// One series of monthly counts as thin bars, in the accent. Hovering or focusing a bar shows its month and count;
// the month still under way (`partialMonth`) is drawn lighter and labelled "so far". The same numbers are in a table
// on the page, so nothing depends on the chart.

const W = 720;
const H = 260;
const PAD = { top: 16, right: 8, bottom: 28, left: 52 };
const fmt = (n) => n.toLocaleString('en-US');
const monthName = (ym, style = 'long') =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: style, year: 'numeric' });

// Gridlines at round numbers: 3–5 of them up to the top bar.
function ticks(max) {
  const step = [1, 2, 2.5, 5, 10].map((m) => m * 10 ** Math.floor(Math.log10(max || 1))).find((s) => max / s <= 5);
  const out = [];
  for (let v = 0; v <= max; v += step) out.push(v);
  return out;
}

export default function MonthBars({ months, partialMonth, label }) {
  const [active, setActive] = useState(null);
  const max = Math.max(...months.map(([, n]) => n));
  const grid = ticks(max);
  const top = Math.max(max, grid.at(-1));
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const slot = plotW / months.length;
  const barW = Math.max(4, Math.min(28, slot - 6));
  const y = (v) => PAD.top + plotH - (v / top) * plotH;
  const shown = active == null ? null : months[active];

  return (
    <figure className="w-full">
      <div className="flex items-baseline justify-between gap-4 mb-3 min-h-[1.75rem]">
        <figcaption className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{label}</figcaption>
        <p className="text-[15px] text-ink tabular-nums" aria-live="polite">
          {shown ? (
            <>
              {monthName(shown[0])}: <strong className="font-medium">{fmt(shown[1])}</strong>
              {shown[0] === partialMonth && <span className="text-muted"> so far</span>}
            </>
          ) : (
            <span className="text-faint">Hover or tap a month</span>
          )}
        </p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={`${label}, by month`} onMouseLeave={() => setActive(null)}>
        {grid.map((v) => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} stroke="var(--color-line)" strokeWidth="1" />
            <text x={PAD.left - 8} y={y(v)} dy="0.32em" textAnchor="end" className="fill-[var(--color-muted)] text-[11px] tabular-nums">
              {fmt(v)}
            </text>
          </g>
        ))}
        {months.map(([ym, n], i) => {
          const x = PAD.left + i * slot + (slot - barW) / 2;
          const h = Math.max(1, y(0) - y(n));
          const partial = ym === partialMonth;
          return (
            <g key={ym}>
              <path
                d={`M${x},${y(0)} v${-(h - Math.min(4, h))} q0,-${Math.min(4, h)} ${Math.min(4, barW / 2)},-${Math.min(4, h)} h${barW - 2 * Math.min(4, barW / 2)} q${Math.min(4, barW / 2)},0 ${Math.min(4, barW / 2)},${Math.min(4, h)} v${h - Math.min(4, h)} z`}
                fill="var(--color-accent)"
                opacity={partial ? 0.35 : active == null || active === i ? 1 : 0.55}
              />
              {(i % 3 === 0 || i === months.length - 1) && (
                <text x={x + barW / 2} y={H - 8} textAnchor="middle" className="fill-[var(--color-muted)] text-[11px]">
                  {monthName(ym, 'short')}
                </text>
              )}
              <rect
                x={PAD.left + i * slot}
                y={PAD.top}
                width={slot}
                height={plotH}
                fill="transparent"
                tabIndex={0}
                aria-label={`${monthName(ym)}: ${fmt(n)}${partial ? ' so far' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="outline-none focus-visible:stroke-[var(--color-accent)]"
              />
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
