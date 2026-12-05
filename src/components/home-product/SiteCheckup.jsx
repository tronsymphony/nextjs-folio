'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  Globe,
  Loader2,
  Mail,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import Honeypot from '../Honeypot';
import { submitLead } from '../../lib/submitLead';

// Centerpiece free Website Checkup (10 plain-English audits in 3 categories).
// Calls /api/site-checkup (SSRF-safe) so any business owner can test their real site in seconds.

const SAMPLES = [
  { label: 'showroom.totalwarehouse.com', url: 'https://showroom.totalwarehouse.com' },
  { label: 'bulletproof.com', url: 'https://bulletproof.com' },
  { label: 'casa-dev.com', url: 'https://www.casa-dev.com' },
];

const GROUPS = [
  {
    id: 'found',
    Icon: Sparkles,
    title: 'Getting found',
    preview: 'Google listing, ChatGPT access, sitemap & link share preview',
  },
  {
    id: 'convert',
    Icon: Smartphone,
    title: 'Winning customers',
    preview: 'Phone & quote links, mobile sizing, speed & plugin bloat',
  },
  {
    id: 'trust',
    Icon: ShieldCheck,
    title: 'Trust, tracking & ADA',
    preview: 'Lead tracking, HTTPS padlock, image ADA & page health',
  },
];

export default function SiteCheckup() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  // Inline outreach state so owners can reach out directly from their report with results attached.
  const renderedAt = useRef(Date.now());
  const [leadEmail, setLeadEmail] = useState('');
  const [leadName, setLeadName] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [sendingLead, setSendingLead] = useState(false);
  const [leadError, setLeadError] = useState('');
  const [leadSent, setLeadSent] = useState(false);

  const runCheck = async (targetUrl) => {
    const url = (targetUrl ?? input).trim();
    if (!url) {
      setError('Type your website address first, like yourbusiness.com');
      return;
    }
    setInput(url);
    setLoading(true);
    setError('');
    setLeadSent(false);
    setLeadError('');

    try {
      const res = await fetch('/api/site-checkup', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Could not check that website right now.');
        setResult(null);
      } else {
        setResult(data);
      }
    } catch {
      setError('Network hiccup — please try again.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    runCheck();
  };

  const onSendReport = async (e) => {
    e.preventDefault();
    if (!leadEmail.trim()) {
      setLeadError('Enter your email address so I know where to reply.');
      return;
    }
    setSendingLead(true);
    setLeadError('');
    try {
      const issues = result
        ? result.checks.filter((c) => c.status !== 'pass').map((c) => `${c.label} (${c.status})`)
        : [error || 'Site checkup error'];
      await submitLead({
        source: 'checkup',
        renderedAt: renderedAt.current,
        honeypot,
        email: leadEmail.trim(),
        name: leadName.trim(),
        page: '/',
        payload: {
          Website: result?.url || input.trim(),
          Score: result ? `${result.passed}/${result.total}` : 'Could not load',
          Issues: issues.length ? issues.join('; ') : 'Passed all 12 checks',
        },
      });
      setLeadSent(true);
    } catch (err) {
      setLeadError(err?.message || 'Could not send right now — try booking a free call instead.');
    } finally {
      setSendingLead(false);
    }
  };

  return (
    <div id="free-checkup" className="scroll-mt-24">
      <div className="rounded-2xl border-2 border-ink bg-surface p-5 shadow-[0_28px_70px_-32px_rgb(10_10_10/0.25)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            12-point free website checkup · No sign-up
          </p>
          <span className="text-[12px] font-medium text-faint">Plain-English results in ~3 seconds</span>
        </div>

        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="site-checkup-url" className="sr-only">
            Your website address
          </label>
          <div className="relative flex-1">
            <Globe className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" aria-hidden="true" />
            <input
              id="site-checkup-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="Enter your website, e.g. yourbusiness.com"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-xl border border-ink/20 bg-canvas-2 py-3.5 pl-12 pr-4 text-[16px] text-ink placeholder:text-faint focus:border-ink focus:bg-surface focus:outline-none transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Checking 12 items…
              </>
            ) : (
              <>
                Run free checkup
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-faint">
          <span>Try a real site:</span>
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => runCheck(s.url)}
              className="cursor-pointer font-medium text-muted underline decoration-ink/25 underline-offset-4 hover:text-accent hover:decoration-accent"
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Before running a check: show the 3 audit pillars so visitors immediately see how you help */}
        {!result && !error && (
          <ul className="mt-6 grid gap-3 border-t border-line pt-5 sm:grid-cols-3">
            {GROUPS.map(({ id, Icon, title, preview }) => (
              <li key={id} className="flex items-start gap-3 rounded-xl bg-canvas-2/75 p-3.5">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface text-accent ring-1 ring-ink/10">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-ink">{title}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-muted">{preview}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {error && (
          <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-900">
            <span className="flex items-center gap-2 font-medium">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              {error}
            </span>
            <Link
              href="/call/"
              className="shrink-0 font-semibold !text-red-900 underline decoration-red-400 underline-offset-4 hover:!text-accent"
            >
              Need help fixing this? Book a free call →
            </Link>
          </div>
        )}

        {result && (
          <div aria-live="polite" className="mt-6 border-t border-line pt-6 motion-safe:animate-[rise_0.35s_ease-out_both]">
            {/* Score + live Google preview */}
            <div className="grid gap-4 lg:grid-cols-[1fr_1.45fr] lg:items-center">
              <div className="rounded-xl border border-line bg-canvas-2 p-4 sm:p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                  Plain-English report · {result.host}
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
                    {result.passed}/{result.total}
                  </span>
                  <span className="text-sm font-medium text-muted">checks passed</span>
                </div>
                <p className="mt-2 text-[14px] leading-snug text-muted">
                  {result.passed >= 9
                    ? 'Strong basics — your site is clean, fast, and easy for Google and AI tools to read.'
                    : result.passed >= 6
                      ? 'Solid start, with a few specific fixes that can bring in more calls and clicks.'
                      : 'Several high-impact issues are likely holding back your Google visibility and phone leads.'}
                </p>
              </div>

              <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
                <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                  <Search className="h-3 w-3" aria-hidden="true" />
                  How Google shows your homepage
                </p>
                <p className="mt-2 truncate text-[12px] text-muted">{result.url}</p>
                <p className="mt-0.5 line-clamp-1 text-[17px] font-semibold text-[#1a0dab]">
                  {result.googlePreview.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted">
                  {result.googlePreview.description}
                </p>
              </div>
            </div>

            {/* 10 checks grouped by the 3 plain-English categories */}
            <div className="mt-6 space-y-6">
              {GROUPS.map(({ id, Icon, title }) => {
                const items = result.checks.filter((c) => c.group === id);
                const groupPassed = items.filter((c) => c.status === 'pass').length;
                return (
                  <div key={id}>
                    <div className="mb-2.5 flex items-center justify-between">
                      <p className="flex items-center gap-2 text-[14px] font-bold text-ink">
                        <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                        {title}
                      </p>
                      <span className="font-mono text-[11px] text-faint">
                        {groupPassed}/{items.length} passed
                      </span>
                    </div>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {items.map((c) => (
                        <li
                          key={c.id}
                          className={`rounded-xl border p-3.5 ${
                            c.status === 'pass'
                              ? 'border-line bg-surface'
                              : c.status === 'warn'
                                ? 'border-amber-200 bg-amber-50/70'
                                : 'border-red-200 bg-red-50/70'
                          }`}
                        >
                          <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                            {c.status === 'pass' ? (
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                              </span>
                            ) : c.status === 'warn' ? (
                              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                            ) : (
                              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                            )}
                            {c.label}
                          </p>
                          <p className="mt-1.5 text-[13px] leading-snug text-muted">{c.plain}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Tailored "How I can help" + instant inline outreach form */}
            <div className="mt-6 rounded-xl bg-ink p-5 text-canvas sm:p-6">
              <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ff5e40]">
                    {result.topFixes.length > 0
                      ? `Want me to fix these for ${result.host}?`
                      : `${result.host} passed the basics — ready to grow?`}
                  </p>
                  <p className="mt-2 text-lg font-bold tracking-[-0.02em] text-canvas">
                    {result.topFixes.length > 0
                      ? 'Send me your email and I’ll reply with a plain-English fix plan.'
                      : 'Want more calls, automated orders, or a sharper design?'}
                  </p>
                  {result.topFixes.length > 0 ? (
                    <ul className="mt-3 space-y-1.5 text-[13px] text-canvas/80">
                      {result.topFixes.map((f) => (
                        <li key={f.label}>
                          <strong className="font-semibold text-canvas">{f.label}:</strong> {f.fix}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-[14px] text-canvas/75">
                      Drop your email or grab a free 30-minute call — I’ll look at your site and tell you the highest-impact upgrade.
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-canvas/15 bg-canvas/[0.05] p-4">
                  {leadSent ? (
                    <div className="py-2">
                      <p className="flex items-center gap-2 text-[15px] font-semibold text-emerald-300">
                        <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                        Got it — checkup attached.
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-canvas/75">
                        I received the report for <strong className="text-canvas">{result.host}</strong> and will reply in plain English within 1 business day.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={onSendReport} className="space-y-2.5">
                      <Honeypot value={honeypot} onChange={setHoneypot} />
                      <p className="text-[12px] text-canvas/70">
                        Your {result.passed}/{result.total} report is attached automatically — no need to explain tech details.
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          type="email"
                          required
                          placeholder="Your email"
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          className="w-full rounded-lg border border-canvas/20 bg-canvas/10 px-3 py-2 text-[14px] text-canvas placeholder:text-canvas/45 focus:border-canvas focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Your name (optional)"
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          className="w-full rounded-lg border border-canvas/20 bg-canvas/10 px-3 py-2 text-[14px] text-canvas placeholder:text-canvas/45 focus:border-canvas focus:outline-none"
                        />
                      </div>
                      {leadError && (
                        <p role="alert" className="text-[12px] text-amber-300">
                          {leadError}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="submit"
                          disabled={sendingLead}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-canvas hover:text-ink disabled:opacity-70"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          {sendingLead ? 'Sending…' : 'Send me a fix plan'}
                        </button>
                        <Link
                          href="/call/"
                          className="text-[13px] font-medium !text-canvas/80 underline decoration-canvas/30 underline-offset-4 hover:!text-canvas"
                        >
                          Or book a free call →
                        </Link>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
