'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, CheckCircle2, Globe, Layers, Network, Search } from 'lucide-react';
import BasinMap from './BasinMap';

// Interactive hero visual over BasinMap: lets the visitor flip between "3 separate vendors" (broken handoffs)
// and "1 senior builder" (connected chain from Google/AI -> Site -> Orders/NetSuite), and click any stage
// to inspect real proof from Casa Dev's work.

const NODES = [
  {
    id: 'search',
    Icon: Search,
    label: 'Getting found online',
    vendor: 'Marketing company',
    broken: 'Sends confusing reports every month — while your phone still isn’t ringing.',
    fixed: 'Your business shows up when customers search Google or ask ChatGPT.',
    proof: 'Safe Streets Map · ~14,000 Google views in 4 weeks',
    href: '/seo/',
    city: 'Santa Monica',
  },
  {
    id: 'site',
    Icon: Globe,
    label: 'Your website',
    vendor: 'Web company',
    broken: 'Looks outdated, loads slowly on phones, and simple edits take weeks.',
    fixed: 'Clean, fast on phones, and built to turn visitors into calls and quotes.',
    proof: 'Total Warehouse · ~1,700 machines browsable online',
    href: '/work/total-warehouse-netsuite-digital-showroom/',
    city: 'Long Beach',
  },
  {
    id: 'systems',
    Icon: Network,
    label: 'Orders & paperwork',
    vendor: 'Software consultant',
    broken: 'Tools don’t talk to each other, so staff wastes hours retyping emails.',
    fixed: 'New orders and quote requests go straight into your system automatically.',
    proof: 'Works with Shopify, QuickBooks, NetSuite & email',
    href: '/netsuite/',
    city: 'Irvine',
  },
];

export default function HeroDiagram() {
  const [mode, setMode] = useState('connected'); // 'connected' | 'fragmented'
  const [active, setActive] = useState('site');
  const [pulseIndex, setPulseIndex] = useState(0);

  // Subtle automatic pulse traveling through the 3 connected stages when in "connected" mode.
  useEffect(() => {
    if (mode !== 'connected') return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setPulseIndex((i) => (i + 1) % NODES.length), 2400);
    return () => clearInterval(id);
  }, [mode]);

  const current = NODES.find((n) => n.id === active) || NODES[0];
  const isBroken = mode === 'fragmented';

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0b0d13]/90 p-4 shadow-[0_32px_90px_-30px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl sm:p-5">
      {/* Subtle BasinMap glowing behind the interactive diagram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 opacity-40 [mask-image:radial-gradient(ellipse_80%_75%_at_65%_35%,black_20%,transparent_80%)]"
      >
        <BasinMap id="hero-card-basin" labels={false} />
      </div>

      <div className="relative">
        {/* Top bar: interactive mode toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                isBroken
                  ? 'bg-amber-400 shadow-[0_0_10px_rgb(251_191_36/0.7)]'
                  : 'bg-emerald-400 shadow-[0_0_10px_rgb(52_211_153/0.7)]'
              }`}
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              {isBroken ? '3 separate companies' : '1 partner, all connected'}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Compare setups"
            className="inline-flex rounded-full border border-line bg-canvas/90 p-0.5 text-[12px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isBroken}
              onClick={() => setMode('fragmented')}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                isBroken
                  ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
                  : 'text-muted hover:text-ink'
              }`}
            >
              3 agencies
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isBroken}
              onClick={() => setMode('connected')}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                !isBroken
                  ? 'bg-accent text-white shadow-[0_0_16px_rgb(94_129_255/0.5)]'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Casa Dev
            </button>
          </div>
        </div>

        {/* Interactive 3-node pipeline */}
        <div className="mt-4 space-y-2.5">
          {NODES.map((node, i) => {
            const Icon = node.Icon;
            const selected = node.id === active;
            const pulsing = !isBroken && pulseIndex === i;

            return (
              <div key={node.id}>
                <button
                  type="button"
                  onClick={() => setActive(node.id)}
                  className={`group flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                    selected
                      ? isBroken
                        ? 'border-amber-400/50 bg-[#181410]/90 shadow-[0_0_30px_-12px_rgb(251_191_36/0.35)]'
                        : 'border-accent/65 bg-[#121726]/95 shadow-[0_0_32px_-12px_rgb(94_129_255/0.5)]'
                      : 'border-white/8 bg-canvas/75 hover:border-white/20 hover:bg-surface/90'
                  }`}
                >
                  <span
                    className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors ${
                      isBroken
                        ? 'border-amber-400/30 bg-amber-500/10 text-amber-300'
                        : selected || pulsing
                          ? 'border-accent/50 bg-accent/20 text-accent'
                          : 'border-line bg-surface text-muted'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                        {isBroken ? node.vendor : node.label}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] ${
                          isBroken
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {isBroken ? (
                          <>
                            <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" />
                            Disconnected
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                            Connected
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-muted">
                      {isBroken ? node.broken : node.fixed}
                    </p>
                  </div>
                </button>

                {/* Connector line between nodes */}
                {i < NODES.length - 1 && (
                  <div aria-hidden="true" className="flex items-center justify-center py-1">
                    {isBroken ? (
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-amber-400/80">
                        ✕ nobody owns the gap
                      </span>
                    ) : (
                      <div className="relative h-3.5 w-px bg-accent/40">
                        <span
                          className={`absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent transition-opacity ${
                            pulsing ? 'opacity-100 shadow-[0_0_8px_#5e81ff]' : 'opacity-30'
                          }`}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live inspector footer for the selected node */}
        <div
          aria-live="polite"
          className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-canvas/85 px-3.5 py-2.5 text-[12px]"
        >
          <span className="flex items-center gap-2 text-muted">
            <Layers className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span className="text-ink/90">{current.proof}</span>
          </span>
          <Link
            href={current.href}
            className="inline-flex items-center gap-1 font-medium !text-accent hover:underline underline-offset-4"
          >
            See how
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
