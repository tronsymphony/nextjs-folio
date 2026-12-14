'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  Globe,
  Loader2,
  Mail,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import Honeypot from '../Honeypot';
import { submitLead } from '../../lib/submitLead';

// Centerpiece free Website Checkup (12 plain-English audits in 3 categories) + Side-by-Side Competitor Comparison.
// Calls /api/site-checkup (SSRF-safe) so any business owner can test their real site or compare against a rival.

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

function StatusBadge({ status }) {
  if (status === 'pass') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
        Pass
      </span>
    );
  }
  if (status === 'warn') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
        Needs work
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-800 ring-1 ring-red-200">
      <AlertCircle className="h-3 w-3" aria-hidden="true" />
      Missing
    </span>
  );
}

async function fetchCheckup(url) {
  const res = await fetch('/api/site-checkup', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || `Could not check ${url}.`);
  return data;
}

async function fetchAdaCheck(url) {
  const res = await fetch('/api/ada-check', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || `Could not scan ${url}.`);
  return data;
}

export default function SiteCheckup() {
  const [mode, setMode] = useState('single'); // 'single' | 'compare' | 'ada'
  const [input, setInput] = useState('');
  const [competitorInput, setCompetitorInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [competitorResult, setCompetitorResult] = useState(null);
  const [adaResult, setAdaResult] = useState(null);

  // Inline outreach state so owners can reach out directly from their report with results attached.
  const renderedAt = useRef(Date.now());
  const [leadEmail, setLeadEmail] = useState('');
  const [leadName, setLeadName] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [sendingLead, setSendingLead] = useState(false);
  const [leadError, setLeadError] = useState('');
  const [leadSent, setLeadSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const autoRan = useRef(false);

  const runSingle = async (targetUrl) => {
    const url = (targetUrl ?? input).trim();
    if (!url) {
      setError('Type your website address first, like yourbusiness.com');
      return;
    }
    setMode('single');
    setInput(url);
    setLoading(true);
    setError('');
    setLeadSent(false);
    setLeadError('');
    setCopied(false);
    setCompetitorResult(null);
    setAdaResult(null);

    try {
      const data = await fetchCheckup(url);
      setResult(data);
      if (typeof window !== 'undefined' && data?.host) {
        const next = new URL(window.location.href);
        next.searchParams.set('site', data.host);
        next.searchParams.delete('vs');
        next.searchParams.delete('mode');
        window.history.replaceState(null, '', next.pathname + next.search);
      }
    } catch (err) {
      setError(err?.message || 'Could not check that website right now.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const runCompare = async (myUrl, theirUrl) => {
    const u1 = (myUrl ?? input).trim();
    const u2 = (theirUrl ?? competitorInput).trim();
    if (!u1 || !u2) {
      setError('Enter both your website and a competitor’s website to compare them.');
      return;
    }
    setMode('compare');
    setInput(u1);
    setCompetitorInput(u2);
    setLoading(true);
    setError('');
    setLeadSent(false);
    setLeadError('');
    setCopied(false);
    setAdaResult(null);

    try {
      const [mine, theirs] = await Promise.all([fetchCheckup(u1), fetchCheckup(u2)]);
      setResult(mine);
      setCompetitorResult(theirs);
      if (typeof window !== 'undefined' && mine?.host && theirs?.host) {
        const next = new URL(window.location.href);
        next.searchParams.set('site', mine.host);
        next.searchParams.set('vs', theirs.host);
        next.searchParams.delete('mode');
        window.history.replaceState(null, '', next.pathname + next.search);
      }
    } catch (err) {
      setError(err?.message || 'Could not compare those websites right now.');
      setResult(null);
      setCompetitorResult(null);
    } finally {
      setLoading(false);
    }
  };

  const runAda = async (targetUrl) => {
    const url = (targetUrl ?? input).trim();
    if (!url) {
      setError('Type your website address first, like yourbusiness.com');
      return;
    }
    setMode('ada');
    setInput(url);
    setLoading(true);
    setError('');
    setLeadSent(false);
    setLeadError('');
    setCopied(false);
    setResult(null);
    setCompetitorResult(null);

    try {
      const data = await fetchAdaCheck(url);
      setAdaResult(data);
      if (typeof window !== 'undefined' && data?.host) {
        const next = new URL(window.location.href);
        next.searchParams.set('site', data.host);
        next.searchParams.set('mode', 'ada');
        next.searchParams.delete('vs');
        window.history.replaceState(null, '', next.pathname + next.search);
      }
    } catch (err) {
      setError(err?.message || 'Could not run ADA scan right now.');
      setAdaResult(null);
    } finally {
      setLoading(false);
    }
  };

  // Auto-run when opened from a shared `/?site=...`, `/?site=...&vs=...`, or `/?site=...&mode=ada` link.
  useEffect(() => {
    if (autoRan.current || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const shared = params.get('site');
    const vs = params.get('vs');
    const m = params.get('mode');
    if (shared && m === 'ada') {
      autoRan.current = true;
      runAda(shared);
    } else if (shared && vs) {
      autoRan.current = true;
      runCompare(shared, vs);
    } else if (shared) {
      autoRan.current = true;
      runSingle(shared);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    if (mode === 'compare') {
      runCompare();
    } else if (mode === 'ada') {
      runAda();
    } else {
      runSingle();
    }
  };

  const activeReport = adaResult || result;

  const onCopyLink = async () => {
    if (!activeReport?.host || typeof window === 'undefined') return;
    const next = new URL('/', window.location.origin);
    next.searchParams.set('site', activeReport.host);
    if (adaResult) next.searchParams.set('mode', 'ada');
    if (competitorResult?.host) next.searchParams.set('vs', competitorResult.host);
    try {
      await navigator.clipboard.writeText(next.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked in non-HTTPS contexts; ignore silently.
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
      const report = adaResult || result;
      const issues = report
        ? report.checks.filter((c) => c.status !== 'pass').map((c) => `${c.label}${c.wcag ? ` (${c.wcag})` : ''} [${c.status}]`)
        : [error || 'Site checkup error'];
      await submitLead({
        source: adaResult ? 'ada' : 'checkup',
        renderedAt: renderedAt.current,
        honeypot,
        email: leadEmail.trim(),
        name: leadName.trim(),
        page: '/',
        payload: {
          Website: report?.url || input.trim(),
          Score: report ? `${report.passed}/${report.total}` : 'Could not load',
          ...(competitorResult
            ? { Competitor: `${competitorResult.host} (${competitorResult.passed}/${competitorResult.total})` }
            : {}),
          Issues: issues.length ? issues.join('; ') : `Passed all ${report?.total || 12} checks`,
        },
      });
      setLeadSent(true);
    } catch (err) {
      setLeadError(err?.message || 'Could not send right now — try booking a free call instead.');
    } finally {
      setSendingLead(false);
    }
  };

  // Checks where the competitor beats the user's site.
  const gapsVsCompetitor =
    result && competitorResult
      ? result.checks.filter((c, i) => {
          const theirs = competitorResult.checks[i];
          const rank = (s) => (s === 'pass' ? 2 : s === 'warn' ? 1 : 0);
          return theirs && rank(theirs.status) > rank(c.status);
        })
      : [];

  return (
    <div id="free-checkup" className="scroll-mt-24">
      <div className="rounded-2xl border-2 border-ink bg-surface p-4 shadow-[0_24px_60px_-30px_rgb(10_10_10/0.22)] sm:p-5">
        {/* Top bar + Single vs Compare mode switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            12-point free website checkup · No sign-up
          </p>

          <div
            role="tablist"
            aria-label="Checkup mode"
            className="inline-flex rounded-lg border border-line bg-canvas-2 p-0.5 text-[12px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'single'}
              onClick={() => {
                setMode('single');
                setError('');
              }}
              className={`cursor-pointer rounded-md px-3 py-1 font-semibold transition-colors ${
                mode === 'single' ? 'bg-ink text-canvas' : 'text-muted hover:text-ink'
              }`}
            >
              Check my site
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'compare'}
              onClick={() => {
                setMode('compare');
                setError('');
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 font-semibold transition-colors ${
                mode === 'compare' ? 'bg-ink text-canvas' : 'text-muted hover:text-ink'
              }`}
            >
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Compare vs. competitor
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'ada'}
              onClick={() => {
                setMode('ada');
                setError('');
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 font-semibold transition-colors ${
                mode === 'ada' ? 'bg-ink text-canvas' : 'text-muted hover:text-ink'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              California ADA check
            </button>
          </div>
        </div>

        <form onSubmit={onSubmit} className="mt-3 flex flex-col gap-2.5 sm:flex-row">
          <label htmlFor="site-checkup-url" className="sr-only">
            Your website address
          </label>
          <div className="relative flex-1">
            <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden="true" />
            <input
              id="site-checkup-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder={mode === 'compare' ? 'Your website (e.g. yoursite.com)' : 'Enter your website, e.g. yourbusiness.com'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-xl border border-ink/20 bg-canvas-2 py-3 pl-10 pr-4 text-[15px] text-ink placeholder:text-faint focus:border-ink focus:bg-surface focus:outline-none transition-colors"
            />
          </div>

          {mode === 'compare' && (
            <div className="relative flex-1">
              <label htmlFor="site-checkup-competitor" className="sr-only">
                Competitor website address
              </label>
              <Scale className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden="true" />
              <input
                id="site-checkup-competitor"
                type="text"
                inputMode="url"
                autoComplete="url"
                placeholder="Competitor website (e.g. rival.com)"
                value={competitorInput}
                onChange={(e) => setCompetitorInput(e.target.value)}
                className="w-full rounded-xl border border-ink/20 bg-canvas-2 py-3 pl-10 pr-4 text-[15px] text-ink placeholder:text-faint focus:border-ink focus:bg-surface focus:outline-none transition-colors"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-ink disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {mode === 'compare' ? 'Comparing…' : mode === 'ada' ? 'Scanning ADA…' : 'Analyzing…'}
              </>
            ) : (
              <>
                {mode === 'compare' ? 'Compare sites' : mode === 'ada' ? 'Start ADA analysis' : 'Start my free analysis'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-faint">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {mode === 'compare' ? (
              <>
                <span>Try a comparison:</span>
                <button
                  type="button"
                  onClick={() => runCompare('https://bulletproof.com', 'https://showroom.totalwarehouse.com')}
                  className="cursor-pointer font-medium text-muted underline decoration-ink/25 underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  bulletproof.com vs. showroom.totalwarehouse.com
                </button>
              </>
            ) : (
              <>
                <span>Try a real site:</span>
                {SAMPLES.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => (mode === 'ada' ? runAda(s.url) : runSingle(s.url))}
                    className="cursor-pointer font-medium text-muted underline decoration-ink/25 underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {s.label}
                  </button>
                ))}
              </>
            )}
          </div>
          <Link
            href="/tools/ada-quick-check/"
            className="font-medium !text-ink underline decoration-ink/25 underline-offset-4 hover:!text-accent"
          >
            Need a California ADA check? →
          </Link>
        </div>

        {/* Before running a check: show the 3 audit pillars */}
        {!activeReport && !error && (
          <ul className="mt-4 grid gap-2.5 border-t border-line pt-4 sm:grid-cols-3">
            {GROUPS.map(({ id, Icon, title, preview }) => (
              <li key={id} className="flex items-start gap-2.5 rounded-xl bg-canvas-2/75 p-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-surface text-accent ring-1 ring-ink/10">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-ink">{title}</p>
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
              Need help fixing this? Request a free call →
            </Link>
          </div>
        )}

        {/* SIDE-BY-SIDE COMPETITOR COMPARISON REPORT */}
        {result && competitorResult && (
          <div aria-live="polite" className="mt-6 border-t border-line pt-6 motion-safe:animate-[rise_0.35s_ease-out_both]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                Side-by-side comparison · {result.host} vs. {competitorResult.host}
              </p>
              <button
                type="button"
                onClick={onCopyLink}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink transition-colors hover:border-ink/40 hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                    Copied link
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    Copy comparison link
                  </>
                )}
              </button>
            </div>

            {/* Scoreboard */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-ink bg-canvas-2 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">Your site</p>
                <p className="mt-1 truncate text-base font-bold text-ink">{result.host}</p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-[-0.04em] text-ink">
                    {result.passed}/{result.total}
                  </span>
                  <span className="text-sm text-muted">passed · {(result.loadMs / 1000).toFixed(2)}s</span>
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">Competitor</p>
                <p className="mt-1 truncate text-base font-bold text-ink">{competitorResult.host}</p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-[-0.04em] text-ink">
                    {competitorResult.passed}/{competitorResult.total}
                  </span>
                  <span className="text-sm text-muted">passed · {(competitorResult.loadMs / 1000).toFixed(2)}s</span>
                </div>
              </div>
            </div>

            {gapsVsCompetitor.length > 0 && (
              <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-[14px] text-amber-950">
                <strong className="font-semibold">{competitorResult.host}</strong> is currently beating{' '}
                <strong className="font-semibold">{result.host}</strong> on{' '}
                <strong className="font-semibold">{gapsVsCompetitor.length}</strong> check{gapsVsCompetitor.length === 1 ? '' : 's'}:{' '}
                {gapsVsCompetitor.map((g) => g.label).join(', ')}.
              </p>
            )}

            {/* 12-row comparison table */}
            <div className="mt-4 overflow-hidden rounded-xl border border-line">
              <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 border-b border-line bg-canvas-2 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-faint">
                <span>Check</span>
                <span className="truncate">{result.host}</span>
                <span className="truncate">{competitorResult.host}</span>
              </div>
              <ul className="divide-y divide-line bg-surface">
                {result.checks.map((c, i) => {
                  const theirs = competitorResult.checks[i];
                  return (
                    <li key={c.id} className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-2 px-4 py-2.5 text-[13px]">
                      <span className="font-medium text-ink">{c.label}</span>
                      <span><StatusBadge status={c.status} /></span>
                      <span>{theirs && <StatusBadge status={theirs.status} />}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

        {/* SINGLE SITE REPORT */}
        {result && !competitorResult && (
          <div aria-live="polite" className="mt-6 border-t border-line pt-6 motion-safe:animate-[rise_0.35s_ease-out_both]">
            {/* Score + live Google preview */}
            <div className="grid gap-4 lg:grid-cols-[1fr_1.45fr] lg:items-center">
              <div className="rounded-xl border border-line bg-canvas-2 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                    Plain-English report · {result.host}
                  </p>
                  <button
                    type="button"
                    onClick={onCopyLink}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink transition-colors hover:border-ink/40 hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy link
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
                    {result.passed}/{result.total}
                  </span>
                  <span className="text-sm font-medium text-muted">checks passed</span>
                </div>
                <p className="mt-2 text-[14px] leading-snug text-muted">
                  {result.passed >= 10
                    ? 'Strong basics — your site is clean, fast, and easy for Google and AI tools to read.'
                    : result.passed >= 7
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

            {/* 12 checks grouped by the 3 plain-English categories */}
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
          </div>
        )}

        {/* CALIFORNIA ADA REPORT */}
        {adaResult && (
          <div aria-live="polite" className="mt-6 border-t border-line pt-6 motion-safe:animate-[rise_0.35s_ease-out_both]">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-canvas-2 p-4 sm:p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">
                  California ADA quick-check · {adaResult.host}
                </p>
                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
                    {adaResult.passed}/{adaResult.total}
                  </span>
                  <span className="text-sm font-medium text-muted">ADA checks passed</span>
                </div>
                <p className="mt-1.5 max-w-xl text-[14px] text-muted">
                  {adaResult.failed === 0 && adaResult.passed === adaResult.total
                    ? 'Clean baseline on these 8 automated WCAG checks. A quick manual keyboard and contrast pass is still recommended.'
                    : `Spotted ${adaResult.total - adaResult.passed} accessibility item${adaResult.total - adaResult.passed === 1 ? '' : 's'} worth fixing in real code (not an overlay widget).`}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onCopyLink}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-ink/40 hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy link
                    </>
                  )}
                </button>
                <Link
                  href={`/tools/ada-quick-check/?site=${encodeURIComponent(adaResult.host)}`}
                  className="text-[12px] font-medium !text-muted underline decoration-ink/25 underline-offset-4 hover:!text-accent"
                >
                  Open full ADA page →
                </Link>
              </div>
            </div>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {adaResult.checks.map((c) => (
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
                  <p className="mt-1.5 text-[13px] leading-snug text-muted">{c.plain}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] text-faint">
              Automated checks catch common HTML barriers, not everything — informational only, not legal advice.
            </p>
          </div>
        )}

        {/* Shared inline outreach box (shown for single, compare, and ADA reports) */}
        {activeReport && (
          <div className="mt-6 rounded-xl bg-ink p-5 text-canvas sm:p-6">
            <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7dd3fc]">
                  {adaResult
                    ? `Want me to fix these ADA items on ${adaResult.host}?`
                    : competitorResult
                      ? `Want ${result.host} to beat ${competitorResult.host}?`
                      : activeReport.topFixes.length > 0
                        ? `Want me to fix these for ${activeReport.host}?`
                        : `${activeReport.host} passed the basics — ready to grow?`}
                </p>
                <p className="mt-2 text-lg font-bold tracking-[-0.02em] text-canvas">
                  {activeReport.topFixes.length > 0 || gapsVsCompetitor.length > 0
                    ? 'Send me your email and I’ll reply with a plain-English fix plan.'
                    : 'Want more calls, automated orders, or a sharper design?'}
                </p>
                {activeReport.topFixes.length > 0 ? (
                  <ul className="mt-3 space-y-1.5 text-[13px] text-canvas/80">
                    {activeReport.topFixes.map((f) => (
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
                      Got it — report attached.
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-canvas/75">
                      I received the report for <strong className="text-canvas">{activeReport.host}</strong> and will reply in plain English within 1 business day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSendReport} className="space-y-2.5">
                    <Honeypot value={honeypot} onChange={setHoneypot} />
                    <p className="text-[12px] text-canvas/70">
                      Your {activeReport.passed}/{activeReport.total} report{competitorResult ? ` vs. ${competitorResult.host}` : ''} is attached automatically — no need to explain tech details.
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
        )}
      </div>
    </div>
  );
}
