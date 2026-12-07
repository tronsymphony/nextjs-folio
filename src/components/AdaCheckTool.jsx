'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, AlertTriangle, ArrowRight, Check, Copy, Globe, Loader2, Mail, ShieldCheck } from 'lucide-react';
import Honeypot from './Honeypot';
import { submitLead } from '../lib/submitLead';

// Interactive California ADA Website Quick-Check UI.
// Calls /api/ada-check, supports shareable ?site= links, and includes an inline outreach form
// so business owners can send their findings directly to Casa Dev without explaining any tech details.

const SAMPLES = [
  { label: 'showroom.totalwarehouse.com', url: 'https://showroom.totalwarehouse.com' },
  { label: 'casa-dev.com', url: 'https://www.casa-dev.com' },
];

export default function AdaCheckTool() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const autoRan = useRef(false);

  // Inline outreach form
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
      setError('Enter your website address first, like yourbusiness.com');
      return;
    }
    setInput(url);
    setLoading(true);
    setError('');
    setLeadSent(false);
    setLeadError('');
    setCopied(false);

    try {
      const res = await fetch('/api/ada-check', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Could not scan that website right now.');
        setResult(null);
      } else {
        setResult(data);
        if (typeof window !== 'undefined' && data?.host) {
          const next = new URL(window.location.href);
          next.searchParams.set('site', data.host);
          window.history.replaceState(null, '', next.pathname + next.search);
        }
      }
    } catch {
      setError('Network hiccup — please try again.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoRan.current || typeof window === 'undefined') return;
    const shared = new URLSearchParams(window.location.search).get('site');
    if (shared) {
      autoRan.current = true;
      runCheck(shared);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onCopyLink = async () => {
    if (!result?.host || typeof window === 'undefined') return;
    const shareUrl = `${window.location.origin}/tools/ada-quick-check/?site=${encodeURIComponent(result.host)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore if clipboard API is restricted.
    }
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
        ? result.checks.filter((c) => c.status !== 'pass').map((c) => `${c.label} (${c.wcag}, ${c.status})`)
        : [error || 'ADA scan error'];
      await submitLead({
        source: 'ada',
        renderedAt: renderedAt.current,
        honeypot,
        email: leadEmail.trim(),
        name: leadName.trim(),
        page: '/tools/ada-quick-check/',
        payload: {
          Website: result?.url || input.trim(),
          'ADA Score': result ? `${result.passed}/${result.total}` : 'Error',
          Findings: issues.length ? issues.join('; ') : 'Passed all 8 quick checks',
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
    <div className="rounded-2xl border-2 border-ink bg-surface p-5 shadow-[0_24px_60px_-30px_rgb(10_10_10/0.22)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
          <span className="h-2 w-2 bg-accent" aria-hidden="true" />
          8-point ADA / WCAG quick-check · Free · No sign-up
        </p>
        <span className="text-[12px] text-faint">Plain-English results · Real code fixes, not overlays</span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCheck();
        }}
        className="mt-4 flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="ada-url-input" className="sr-only">
          Your website address
        </label>
        <div className="relative flex-1">
          <Globe className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-faint" aria-hidden="true" />
          <input
            id="ada-url-input"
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
              Scanning…
            </>
          ) : (
            <>
              Check ADA basics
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

      {error && (
        <p role="alert" className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] font-medium text-red-900">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          {error}
        </p>
      )}

      {result && (
        <div aria-live="polite" className="mt-6 border-t border-line pt-6 motion-safe:animate-[rise_0.35s_ease-out_both]">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-canvas-2 p-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                ADA quick-check · {result.host}
              </p>
              <div className="mt-1.5 flex items-baseline gap-2.5">
                <span className="text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
                  {result.passed}/{result.total}
                </span>
                <span className="text-sm font-medium text-muted">checks passed</span>
              </div>
              <p className="mt-1.5 max-w-xl text-[14px] text-muted">
                {result.failed === 0 && result.passed === result.total
                  ? 'Clean baseline on these 8 automated checks. A quick manual keyboard and contrast check is still recommended for full WCAG 2.1 AA confidence.'
                  : `Spotted ${result.total - result.passed} item${result.total - result.passed === 1 ? '' : 's'} worth fixing — these are the exact code issues automated ADA demand scanners look for first.`}
              </p>
            </div>
            <button
              type="button"
              onClick={onCopyLink}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-[12px] font-semibold text-ink transition-colors hover:border-ink/40 hover:text-accent"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                  Link copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy report link
                </>
              )}
            </button>
          </div>

          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {result.checks.map((c) => (
              <li
                key={c.id}
                className={`rounded-xl border p-4 ${
                  c.status === 'pass'
                    ? 'border-line bg-surface'
                    : c.status === 'warn'
                      ? 'border-amber-200 bg-amber-50/70'
                      : 'border-red-200 bg-red-50/70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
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
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.06em] text-faint">
                    {c.wcag}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-snug text-muted">{c.plain}</p>
                {c.status !== 'pass' && (
                  <p className="mt-2 text-[12px] font-medium text-ink/85">
                    Fix: <span className="font-normal text-muted">{c.fix}</span>
                  </p>
                )}
              </li>
            ))}
          </ul>

          {/* Inline outreach */}
          <div className="mt-6 rounded-xl bg-ink p-5 text-canvas sm:p-6">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#7dd3fc]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Fix the real code — skip the overlay widgets
                </p>
                <p className="mt-2 text-lg font-bold tracking-[-0.02em] text-canvas">
                  Want me to clean up {result.host} for ADA &amp; WCAG 2.1 AA?
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-canvas/75">
                  Accessibility overlay plugins don’t stop California Unruh/ADA demand letters. I fix the underlying HTML, keyboard navigation, contrast, and forms directly — quoted flat-fee after a quick look.
                </p>
              </div>

              <div className="rounded-xl border border-canvas/15 bg-canvas/[0.05] p-4">
                {leadSent ? (
                  <div className="py-2">
                    <p className="flex items-center gap-2 text-[15px] font-semibold text-emerald-300">
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                      Sent — ADA check attached.
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-canvas/75">
                      I got the report for <strong className="text-canvas">{result.host}</strong> and will reply in plain English within 1 business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSendReport} className="space-y-2.5">
                    <Honeypot value={honeypot} onChange={setHoneypot} />
                    <p className="text-[12px] text-canvas/70">
                      Your {result.passed}/{result.total} ADA scan is attached automatically.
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

          <p className="mt-4 text-[12px] leading-relaxed text-faint">
            Note: Automated checks catch common HTML barriers (like missing image descriptions and unlabeled buttons), not everything. Full ADA / WCAG 2.1 AA compliance also involves color contrast, keyboard focus order, and screen-reader testing — and this tool is informational, not legal advice.
          </p>
        </div>
      )}
    </div>
  );
}
