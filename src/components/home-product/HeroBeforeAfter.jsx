'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { AlertCircle, Bell, Check, Clock, Mail, MoveHorizontal, Search, Sparkles } from 'lucide-react';

// Interactive Before -> After showcase for the hero fold.
// Drag the handle (or click Before / After) to compare a typical outdated business site + manual inbox
// against a modern, fast, connected showroom (real Total Warehouse screenshot) that brings in leads automatically.

export default function HeroBeforeAfter() {
  const [pos, setPos] = useState(36); // percentage of "Before" visible from the left
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef(null);

  const updateFromClientX = (clientX) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  };

  const onPointerDown = (e) => {
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => setDragging(false);

  return (
    <div className="relative">
      {/* Quick toggle bar above the showcase */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-muted">
          Drag the handle to compare
        </p>
        <div className="inline-flex rounded-full border border-line bg-surface p-0.5 text-[12px] shadow-xs">
          <button
            type="button"
            onClick={() => setPos(86)}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              pos > 60 ? 'bg-ink text-canvas' : 'text-muted hover:text-ink'
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setPos(14)}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              pos < 40 ? 'bg-accent text-white' : 'text-muted hover:text-ink'
            }`}
          >
            After Casa Dev
          </button>
        </div>
      </div>

      {/* Interactive split-screen frame */}
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-ink/15 bg-surface shadow-[0_24px_60px_-28px_rgb(10_10_10/0.28)] touch-none sm:aspect-[16/11]"
      >
        {/* AFTER LAYER (bottom, full width — modern connected site) */}
        <div className="absolute inset-0 flex flex-col bg-surface">
          {/* Modern browser top bar */}
          <div className="flex items-center justify-between border-b border-line bg-canvas/80 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              <span className="ml-2 rounded-md border border-line bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted">
                showroom.totalwarehouse.com
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
              <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              After · Casa Dev
            </span>
          </div>

          {/* Real client showroom screenshot */}
          <div className="relative flex-1 overflow-hidden bg-canvas-2">
            <Image
              src="/images/totalwarehouse-showroom.webp"
              alt="Modern online equipment showroom built by Casa Dev"
              fill
              priority
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover object-top"
              draggable={false}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
            />

            {/* Floating Google & ChatGPT visibility badge */}
            <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-surface/95 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-md ring-1 ring-ink/10 backdrop-blur sm:right-4 sm:top-4 sm:text-[12px]">
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Found on Google &amp; ChatGPT
            </div>

            {/* Floating live quote alert */}
            <div className="pointer-events-none absolute bottom-3 right-3 max-w-[260px] rounded-2xl bg-ink/95 p-3 text-canvas shadow-xl ring-1 ring-white/15 backdrop-blur sm:bottom-4 sm:right-4 sm:p-3.5">
              <p className="flex items-center justify-between text-[10px] text-canvas/60">
                <span className="flex items-center gap-1.5 font-medium text-canvas/85">
                  <span className="grid h-4 w-4 place-items-center rounded bg-accent text-white">
                    <Bell className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  New quote request
                </span>
                just now
              </p>
              <p className="mt-1 text-[12px] font-semibold leading-snug text-canvas">
                Forklift rental · Long Beach
              </p>
              <p className="mt-0.5 text-[11px] text-emerald-300">
                ✓ Saved to your system automatically
              </p>
            </div>
          </div>
        </div>

        {/* BEFORE LAYER (clipped to left `pos%` — typical outdated site & manual busywork) */}
        <div
          className="absolute inset-0 flex flex-col bg-[#e7e5df]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          {/* Dated browser bar */}
          <div className="flex items-center justify-between border-b border-ink/15 bg-[#dbd8d0] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
              <span className="ml-2 rounded bg-white/70 px-2.5 py-0.5 text-[11px] text-muted">
                your-old-site.com
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-300">
              <AlertCircle className="h-3 w-3" aria-hidden="true" />
              Before
            </span>
          </div>

          {/* Dated, frustrating site layout */}
          <div className="relative flex flex-1 flex-col justify-between p-4 sm:p-6">
            <div>
              {/* Slow speed warning */}
              <div className="inline-flex items-center gap-1.5 rounded-md bg-red-100/90 px-2.5 py-1 text-[11px] font-medium text-red-800 ring-1 ring-red-200">
                <Clock className="h-3 w-3" aria-hidden="true" />
                Slow on phones · 5.8s load time
              </div>

              {/* Clunky outdated hero block */}
              <div className="mt-3 rounded-lg border border-ink/15 bg-[#f2f0eb] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-faint">
                  Basic hardcoded page
                </p>
                <p className="mt-1 font-serif text-xl text-ink/75 sm:text-2xl">
                  Out-of-date listings &amp; manual quotes
                </p>
                <p className="mt-2 max-w-xs text-[12px] leading-relaxed text-muted">
                  Hardcoded product info that drifts out of sync — buyers have to call the office just to see what’s actually in stock.
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="rounded border border-ink/20 bg-white px-2.5 py-1 text-[11px] text-muted">
                    Call for availability &amp; pricing
                  </span>
                </div>
              </div>

              {/* Buried on Google */}
              <div className="mt-3 flex items-center gap-2.5 rounded-lg border border-ink/12 bg-white/75 px-3 py-2 text-[12px] text-muted">
                <Search className="h-3.5 w-3.5 shrink-0 text-faint" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink/80">Google:</strong> Page 3 ·{' '}
                  <strong className="font-semibold text-ink/80">ChatGPT:</strong> Recommends competitors
                </span>
              </div>
            </div>

            {/* Stressed inbox pill */}
            <div className="mt-3 flex items-center gap-2.5 self-start rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-[12px] text-amber-950 shadow-sm">
              <Mail className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <span>
                <strong>14 emailed orders</strong> waiting to be retyped by hand
              </span>
            </div>
          </div>
        </div>

        {/* Draggable divider line + circular handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_16px_rgb(20_19_17/0.5)]"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/15 bg-surface text-ink shadow-[0_8px_24px_rgb(20_19_17/0.3)]">
            <MoveHorizontal className="h-4 w-4" />
          </span>
        </div>

        {/* Accessible range input for keyboard users */}
        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after website"
          className="sr-only"
        />
      </div>

      <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-faint">
        <span>Illustrative “Before” vs. real finished showroom (Total Warehouse · 1,700+ machines live)</span>
        <span>Built &amp; connected in Los Angeles</span>
      </p>
    </div>
  );
}
