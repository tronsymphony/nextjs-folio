'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Bell, Check, FileText, Handshake, Mail, RotateCcw, Search, ShoppingCart, UserPlus } from 'lucide-react';
import { SCENARIOS, money, runOf } from './runScenarios';
import { pulse } from '../home/demoUi';

// The homepage hero the visitor drives, written for business owners rather than developers: pick how business
// arrives (a new customer from Google, an online order, an emailed order, a closed sale), watch it be read, checked
// and saved, and flip "What if it's messy?" to see it held with the reasons. Each step is a small picture of something
// familiar (a search result, a form, an email, a phone alert); item codes are small print. Fictional customers and
// orders; the results come from the real checks (see runScenarios.js). Plays once when it first comes into view;
// with reduced motion it shows the finished result at once.

const ICONS = { lead: UserPlus, store: ShoppingCart, email: Mail, crm: Handshake };
const STEP_MS = 850;
const LAST = 4; // 0 waiting, 1 arrived, 2 read, 3 checked, 4 saved

const card = 'rounded-xl border border-line bg-canvas/70 p-3';
const small = 'text-[11px] text-faint';

function Stage({ n, step, title, children, stageRef }) {
  const state = step > n ? 'done' : step === n ? 'now' : 'wait';
  return (
    <div
      ref={stageRef}
      className={`relative flex w-[82%] min-w-0 shrink-0 snap-center flex-col rounded-2xl border bg-surface p-4 md:w-auto md:shrink transition-[opacity,border-color,box-shadow,transform] duration-500 ${
        state === 'wait'
          ? 'border-line opacity-45'
          : state === 'now'
            ? 'border-accent/70 shadow-[0_16px_40px_-18px_rgb(12_102_156/0.35)] -translate-y-0.5'
            : 'border-line'
      }`}
    >
      <p className="flex items-center gap-2 text-[13px] font-semibold">
        <span
          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold transition-colors ${
            step > n ? 'bg-ink text-canvas' : step === n ? 'bg-accent text-white' : 'bg-canvas-2 text-faint'
          }`}
        >
          {step > n ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /> : n}
        </span>
        {title}
      </p>
      <div className="mt-3 flex-1">{step >= n ? children : <p className="text-[13px] text-faint">Waiting…</p>}</div>
    </div>
  );
}

// The line between two stages, with a dot that runs along it as the work moves on.
function Joint({ live }) {
  return (
    <div aria-hidden="true" className="relative hidden md:block md:h-px md:w-full md:self-center md:bg-ink/15">
      {live && (
        <span className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(12_102_156/0.18)] motion-safe:animate-[runX_0.8s_ease-in-out_both]" />
      )}
    </div>
  );
}

// Step 1: where it starts, as the customer or your team would see it.
function Start({ scenario, run }) {
  const { read } = run;
  if (scenario.kind === 'lead') {
    return (
      <div className="space-y-2">
        <p className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] shadow-sm">
          <Search className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
          {scenario.search}
        </p>
        <div className={card}>
          <p className={small}>yoursite.com › rentals</p>
          <p className="text-[13px] font-semibold text-accent">Forklift rentals by the week</p>
          <span className="mt-2 inline-flex rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-canvas">Get a quote</span>
        </div>
      </div>
    );
  }
  const Icon = ICONS[scenario.id];
  return (
    <div className={`${card} space-y-1.5 text-[13px]`}>
      <p className="flex items-center gap-2 font-semibold">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent/10 text-accent">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        {scenario.from}
      </p>
      <p className="text-muted">{read.customer_name}</p>
      {scenario.id === 'email' ? (
        <p className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2 py-1 text-[12px]">
          <FileText className="h-3.5 w-3.5 text-red-500" aria-hidden="true" />
          Order {read.customer_po_number}.pdf
        </p>
      ) : (
        <p className="text-[12px] text-muted">
          {read.lines.length} items{scenario.id === 'crm' && <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-800 ring-1 ring-emerald-200">Won</span>}
        </p>
      )}
    </div>
  );
}

// Step 2: what was asked for, read and matched to what you sell.
function Read({ scenario, run }) {
  if (scenario.kind === 'lead') {
    const { read, checked } = run;
    return (
      <div className={`${card} space-y-1.5 text-[12px]`}>
        <p className="font-semibold">
          {read.name} · {read.company}
        </p>
        <p className="text-muted">{read.email}</p>
        <ul className="space-y-1 border-t border-line pt-1.5">
          {checked.lines.map((l, i) => (
            <li key={i} className="flex justify-between gap-2 motion-safe:animate-[rise_0.4s_ease-out_both]" style={{ animationDelay: `${i * 120}ms` }}>
              <span className="truncate">{l.label}</span>
              {l.item ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={3} aria-label="on your price list" />
              ) : (
                <span className="shrink-0 text-amber-800">can’t price</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <ul className="space-y-2">
      {run.checked.lines.map((l, i) => (
        <li key={i} className="motion-safe:animate-[rise_0.4s_ease-out_both] text-[12px]" style={{ animationDelay: `${i * 120}ms` }}>
          <span className="flex items-center justify-between gap-2">
            <span className="truncate font-medium">{l.item ? l.item.name.split(',')[0] : l.description}</span>
            {l.item ? <span className="shrink-0 text-muted">× {l.quantity}</span> : <span className="shrink-0 text-amber-800">not found</span>}
          </span>
          {l.sku && (
            <span className={`block truncate font-mono ${small}`}>
              {l.matchedBy === 'customer part number' ? `their code ${l.sku} → ${l.item.sku}` : l.sku}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

function Checked({ run }) {
  return (
    <ul className="space-y-1.5">
      {run.checks.map((c, i) => (
        <li key={c.label} className="motion-safe:animate-[rise_0.4s_ease-out_both] text-[12px]" style={{ animationDelay: `${i * 120}ms` }}>
          <span className="flex items-center gap-1.5">
            {c.ok ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
            ) : (
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
            )}
            <span className={c.ok ? '' : 'font-medium text-amber-900'}>{c.label}</span>
          </span>
          {!c.ok && (
            <span className="mt-0.5 block pl-5 text-[11px] leading-snug text-muted">
              {c.reason}
              {c.more ? ` (+${c.more} more)` : ''}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

// Step 4: what lands with you, as a phone alert.
function Alert({ scenario, run }) {
  const { checked, holds, read } = run;
  const lead = scenario.kind === 'lead';
  const held = checked.held;
  const title = held ? 'Needs a look first' : lead ? 'New quote request' : 'Order saved';
  const body = held
    ? holds[0].message
    : lead
      ? `${read.name}, ${read.company}: ${checked.lines.map((l, i) => (i ? l.label[0].toLowerCase() + l.label.slice(1) : l.label)).join(' + ')}.`
      : `${checked.customer?.name}, ready to pick and ship.`;
  return (
    <div className="space-y-2">
      <div className="rounded-2xl bg-ink p-3 text-canvas shadow-[0_12px_30px_-12px_rgb(20_19_17/0.55)]">
        <p className="flex items-center justify-between text-[11px] text-canvas/60">
          <span className="flex items-center gap-1.5">
            <span className={`grid h-4 w-4 place-items-center rounded ${held ? 'bg-amber-400 text-ink' : 'bg-accent text-white'}`}>
              <Bell className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
            {lead ? 'Sales' : 'Orders'}
          </span>
          now
        </p>
        <p className="mt-1.5 text-[13px] font-semibold text-canvas">{title}</p>
        <p className="mt-0.5 text-[12px] leading-snug text-canvas/75">{body}</p>
        {!held && <p className="mt-2 text-lg font-semibold tracking-[-0.03em] text-canvas">{money(checked.total)}</p>}
      </div>
      <p className="text-[11px] leading-snug text-muted">
        {held
          ? `${holds.length} ${holds.length === 1 ? 'thing' : 'things'} to check. Nothing is saved until you say so.`
          : lead
            ? 'Priced from your list, and you know Google and your rentals page brought them.'
            : 'In your books (NetSuite or your own), and nobody typed it.'}
      </p>
    </div>
  );
}

export default function HeroRun() {
  const [id, setId] = useState(SCENARIOS[0].id);
  const [messy, setMessy] = useState(false);
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(0);
  const box = useRef(null);
  const stages = useRef([]);
  const row = useRef(null);
  const started = useRef(false);

  const scenario = SCENARIOS.find((s) => s.id === id);
  const run = runOf(scenario, messy);

  const play = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(LAST);
      return;
    }
    setStep(0);
    setRound((r) => r + 1);
  }, []);

  // Advance one stage at a time while a round is playing.
  useEffect(() => {
    if (!round || step >= LAST) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 250 : STEP_MS);
    return () => clearTimeout(t);
  }, [round, step]);

  useEffect(() => {
    if (step > 0) pulse(stages.current[step - 1]);
  }, [step]);

  // Tell the hero's map when a run reaches your team (BasinMap pings where the customer is).
  useEffect(() => {
    if (step === LAST) window.dispatchEvent(new CustomEvent('casa:arrived', { detail: { id, messy } }));
  }, [step, id, messy]);

  // On phones the stages are a row to swipe: bring the one playing into view, moving the row only, never the page.
  useEffect(() => {
    const r = row.current;
    const el = stages.current[step - 1];
    if (!r || !el || r.scrollWidth <= r.clientWidth || !round) return;
    const left = r.scrollLeft + el.getBoundingClientRect().left - r.getBoundingClientRect().left - (r.clientWidth - el.clientWidth) / 2;
    r.scrollTo({ left, behavior: 'smooth' });
  }, [step, round]);

  // Play once when the demo first comes into view.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        play();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  const choose = (next) => {
    setId(next);
    started.current = true;
    play();
  };
  const toggleMessy = () => {
    setMessy((m) => !m);
    started.current = true;
    play();
  };

  const stage = (i) => (el) => (stages.current[i] = el);

  return (
    <figure ref={box} className="rounded-[28px] border border-line bg-surface/90 p-3 shadow-[0_28px_70px_-36px_rgb(20_19_17/0.2)] backdrop-blur md:p-4">
      <p className="px-1 pb-2 text-[11px] font-mono uppercase tracking-[0.08em] text-faint md:px-2">
        Interactive demo · Pick how business arrives
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-3 md:px-2">
        <div role="tablist" aria-label="What comes in" className="inline-flex max-w-full overflow-x-auto rounded-full bg-canvas-2 p-1">
          {SCENARIOS.map((s) => {
            const Icon = ICONS[s.id];
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === id}
                onClick={() => choose(s.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-3.5 sm:text-[13px] ${
                  s.id === id ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sm:hidden">{s.short}</span>
                <span className="hidden sm:inline">{s.tab}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={messy}
            onClick={toggleMessy}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${
              messy ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-line bg-surface text-ink hover:border-amber-300'
            }`}
          >
            <span className={`relative h-4 w-7 rounded-full transition-colors ${messy ? 'bg-amber-500' : 'bg-ink/20'}`} aria-hidden="true">
              <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-[left] ${messy ? 'left-3.5' : 'left-0.5'}`} />
            </span>
            What if it’s messy?
          </button>
          <button type="button" onClick={play} className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-muted hover:text-ink" aria-label="Play it again">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="px-1 pb-3 text-left text-[15px] text-ink/80 md:px-2" aria-live="polite">
        {messy ? scenario.messyNote : scenario.how}
      </p>

      <div
        ref={row}
        className="-mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 py-1 text-left [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)_28px_minmax(0,1fr)_28px_minmax(0,1fr)] md:gap-0 md:overflow-visible md:px-0 md:py-0 [&::-webkit-scrollbar]:hidden"
      >
        <Stage n={1} step={step} title={scenario.steps[0]} stageRef={stage(0)}>
          <Start scenario={scenario} run={run} />
        </Stage>
        <Joint live={step === 2} key={`a${round}${step === 2}`} />
        <Stage n={2} step={step} title={scenario.steps[1]} stageRef={stage(1)}>
          <Read scenario={scenario} run={run} />
        </Stage>
        <Joint live={step === 3} key={`b${round}${step === 3}`} />
        <Stage n={3} step={step} title={scenario.steps[2]} stageRef={stage(2)}>
          <Checked run={run} />
        </Stage>
        <Joint live={step === 4} key={`c${round}${step === 4}`} />
        <Stage n={4} step={step} title={scenario.steps[3]} stageRef={stage(3)}>
          <Alert scenario={scenario} run={run} />
        </Stage>
      </div>
      <ol className="mt-3 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className={`h-1.5 rounded-full transition-all ${step === n ? 'w-5 bg-accent' : step > n ? 'w-1.5 bg-ink/40' : 'w-1.5 bg-ink/15'}`} />
        ))}
      </ol>

      <figcaption className="px-1 pt-3 text-left text-[12px] text-faint md:px-2">
        Made-up customers and orders for a sample supplier; the checks are real code, as in the{' '}
        <Link href="/sales-order-automation/example/" className="!text-muted underline decoration-ink/20 underline-offset-2 hover:!text-ink">
          worked example
        </Link>
        .
      </figcaption>
    </figure>
  );
}
