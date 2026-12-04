'use client';

import { useEffect, useState } from 'react';

// When the hero demo's clean "new customer" run reaches your team (HeroRun sends `casa:arrived`), the map pings where
// that made-up customer wants delivery, Long Beach, and says what arrived. Orders in the other tabs have no place, so
// they don't ping. Nothing shows with reduced motion beyond a still label.

export default function BasinPing({ at }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const on = (e) => {
      if (e.detail?.id === 'lead' && !e.detail.messy) setShown((n) => n + 1);
    };
    window.addEventListener('casa:arrived', on);
    return () => window.removeEventListener('casa:arrived', on);
  }, []);

  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(0), 4200);
    return () => clearTimeout(t);
  }, [shown]);

  if (!shown) return null;
  return (
    <span key={shown} style={at} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
      <span className="absolute -inset-1 rounded-full bg-accent motion-safe:animate-ping" />
      <span className="relative block h-3 w-3 rounded-full bg-accent ring-4 ring-canvas" />
      <span className="absolute right-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-surface px-3 py-1.5 text-[12px] shadow-[0_12px_30px_-12px_rgb(11_13_18/0.4)] ring-1 ring-line motion-safe:animate-[rise_0.4s_ease-out_both]">
        <span className="font-semibold text-accent">New quote request</span>
        <span className="text-muted"> · delivery to Long Beach</span>
      </span>
    </span>
  );
}
