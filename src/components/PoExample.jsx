'use client';

import { useMemo, useState } from 'react';
import PoExampleResult from './PoExampleResult';
import { checkOrder, toCsv } from '../lib/poReader/check';
import { SAMPLES } from '../lib/poReader/samples';

// The worked example on /sales-order-automation/example/: pick a sample order and see it as it arrived, what the
// reading step takes off it (a transcription written for the example, said so on the page), then the checks and the
// CSV, which run here in the browser. Only which sample was opened goes to analytics.

const track = (sample) => import('posthog-js').then(({ default: posthog }) => posthog.capture('po_example_view', { sample })).catch(() => {});

const Step = ({ n, title, children }) => (
  <div className="mt-10">
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Step {n}</p>
    <p className="mt-1 text-xl font-semibold tracking-tight text-ink">{title}</p>
    <div className="mt-4">{children}</div>
  </div>
);

function Document({ sample }) {
  const text = sample.text || sample.pdfLines.map(([line]) => line).join('\n');
  return (
    <div>
      <pre className="max-h-[420px] overflow-auto rounded-2xl border border-line bg-white p-5 font-mono text-[12.5px] leading-relaxed text-ink whitespace-pre-wrap">
        {text}
      </pre>
      {sample.file && (
        <a href={sample.file} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm !text-accent underline">
          Open the PDF
        </a>
      )}
    </div>
  );
}

const show = (v) => (v == null || v === '' ? <span className="text-faint">not on the order</span> : v);

function Read({ read }) {
  const fields = [
    ['Customer', read.customer_name],
    ['PO number', read.customer_po_number],
    ['Order date', read.order_date],
    ['Ship by', read.requested_date],
    ['Ship to', read.ship_to],
  ];
  return (
    <div className="space-y-4">
      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[10rem_1fr] text-[15px]">
        {fields.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-muted">{k}</dt>
            <dd className="text-ink">{show(v)}</dd>
          </div>
        ))}
      </dl>
      <ul className="border-t border-line text-[15px]">
        {read.lines.map((l, i) => (
          <li key={i} className="py-2 border-b border-line">
            <span className="font-mono text-sm">{l.sku || '(no item number)'}</span> · {l.description} · qty {show(l.quantity)} · price{' '}
            {show(l.unit_price)}
            {(l.rental_start || l.rental_end) && ` · ${l.rental_start || '?'} to ${l.rental_end || '?'}`}
          </li>
        ))}
      </ul>
      {read.unclear.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-ink">Questions a person would have to ask</p>
          <ul className="mt-1 list-disc pl-5 text-[15px] text-muted">
            {read.unclear.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function PoExample() {
  const [id, setId] = useState(SAMPLES[0].id);
  const sample = SAMPLES.find((s) => s.id === id);
  const result = useMemo(() => {
    const checked = checkOrder(sample.read);
    return { extracted: sample.read, checked, csv: toCsv(sample.read, checked) };
  }, [sample]);

  return (
    <div className="rounded-3xl border border-line bg-canvas p-6 md:p-10">
      <div className="grid gap-3 md:grid-cols-3" role="tablist" aria-label="Sample orders">
        {SAMPLES.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.id === id}
            onClick={() => {
              setId(s.id);
              track(s.id);
            }}
            className={`rounded-2xl border p-4 text-left transition-colors ${s.id === id ? 'border-ink bg-canvas-2' : 'border-line hover:bg-canvas-2'}`}
          >
            <span className="block font-semibold text-ink">{s.label}</span>
            <span className="mt-1 block text-sm text-muted">{s.note}</span>
          </button>
        ))}
      </div>

      <Step n={1} title={sample.text ? 'The order, as it arrived by email' : 'The order, as it arrived as a PDF'}>
        <Document sample={sample} />
      </Step>

      <Step n={2} title="What the reading step takes off it">
        <p className="mb-4 text-sm text-faint max-w-3xl">
          In a live setup an AI model does this step, copying only what the order says. For this example it’s a transcription written by hand in the same
          form, so you can see what the checks get.
        </p>
        <Read read={sample.read} />
      </Step>

      <Step n={3} title="Checked against the supplier’s records">
        <p className="text-sm text-faint max-w-3xl">
          These checks run in your browser against a made-up supplier’s items, prices and customers. In a real setup they come from your NetSuite.
        </p>
        <PoExampleResult result={result} />
      </Step>
    </div>
  );
}
