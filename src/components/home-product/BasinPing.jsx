'use client';

import { useEffect, useState } from 'react';

// When any HeroRun scenario reaches your team (`casa:arrived`), the map pings a Southern California city with
// whether it went through or was held for review. Nothing animates with reduced motion beyond a still label.

const SCENARIO_PING = {
  lead: { city: 'Long Beach', ok: 'New quote request', held: 'Quote held for review' },
  store: { city: 'Irvine', ok: 'Online order saved', held: 'Order held for review' },
  email: { city: 'Burbank', ok: 'Emailed PO saved', held: 'PO held for review' },
  crm: { city: 'Santa Monica', ok: 'Closed deal synced', held: 'Deal held for review' },
};

export default function BasinPing({ coords }) {
  const [ping, setPing] = useState(null);

  useEffect(() => {
    const on = (e) => {
      const id = e.detail?.id;
      const cfg = SCENARIO_PING[id];
      if (!cfg || !coords?.[cfg.city]) return;
      setPing({
        key: Date.now(),
        city: cfg.city,
        at: coords[cfg.city],
        messy: Boolean(e.detail?.messy),
        label: e.detail?.messy ? cfg.held : cfg.ok,
      });
    };
    window.addEventListener('casa:arrived', on);
    return () => window.removeEventListener('casa:arrived', on);
  }, [coords]);

  useEffect(() => {
    if (!ping) return;
    const t = setTimeout(() => setPing(null), 4600);
    return () => clearTimeout(t);
  }, [ping]);

  if (!ping) return null;
  return (
    <span key={ping.key} style={ping.at} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <span className={`absolute -inset-1 rounded-full motion-safe:animate-ping ${ping.messy ? 'bg-amber-400' : 'bg-accent'}`} />
      <span className={`relative block h-3 w-3 rounded-full ring-4 ring-canvas ${ping.messy ? 'bg-amber-400' : 'bg-accent'}`} />
      <span className="absolute right-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/15 bg-[#131722]/95 px-3 py-1.5 text-[12px] shadow-[0_16px_40px_rgb(0_0_0/0.65)] backdrop-blur motion-safe:animate-[rise_0.4s_ease-out_both]">
        <span className={`font-semibold ${ping.messy ? 'text-amber-300' : 'text-accent'}`}>{ping.label}</span>
        <span className="text-muted"> · {ping.city}</span>
      </span>
    </span>
  );
}
