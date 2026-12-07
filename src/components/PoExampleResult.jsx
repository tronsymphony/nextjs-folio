'use client';

// Step 3 of the worked example on /sales-order-automation/example/: ready or held, the order's flags, each line
// matched to the demo company's item (or why not), and the CSV for NetSuite's import.

const usd = (n) => (n == null ? '—' : `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

function Flag({ flag }) {
  const hold = flag.level === 'hold';
  return (
    <li className={`rounded-xl border px-4 py-2.5 text-[15px] leading-relaxed ${hold ? 'bg-amber-50 text-amber-900 border-amber-200' : 'bg-canvas-2 text-muted border-line'}`}>
      <span className="font-semibold">{hold ? 'Hold' : 'Note'}</span>: {flag.message}
    </li>
  );
}

function Line({ line }) {
  return (
    <tr className="border-b border-line align-top">
      <td className="py-3 pr-4">
        <div className="text-ink">{line.description}</div>
        <div className="text-sm text-faint">{line.sku ? `On the PO: ${line.sku}` : 'No item number on the PO'}</div>
      </td>
      <td className="py-3 pr-4">
        {line.item ? (
          <>
            <div className="font-mono text-sm text-ink">{line.item.sku}</div>
            <div className="text-sm text-muted">
              {line.item.name}
              {line.matchedBy === 'customer part number' ? ' · via their part number' : ''}
            </div>
          </>
        ) : (
          <span className="text-sm text-amber-900">Not matched</span>
        )}
      </td>
      <td className="py-3 pr-4 text-right tabular-nums">{line.quantity ?? '—'}</td>
      <td className="py-3 pr-4 text-right tabular-nums">{usd(line.rate)}</td>
      <td className="py-3">
        {line.flags.length ? (
          <ul className="space-y-1.5">
            {line.flags.map((f) => (
              <Flag key={f.code} flag={f} />
            ))}
          </ul>
        ) : (
          <span className="text-sm text-muted">Matches</span>
        )}
      </td>
    </tr>
  );
}

export default function PoExampleResult({ result }) {
  const { extracted, checked, csv } = result;
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `sales-order-${extracted.customer_po_number || 'draft'}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="mt-8 space-y-6">
      <div>
        <p className="text-2xl font-semibold tracking-tight text-ink">
          {checked.held ? 'Held for a person to check' : 'Ready to save as a sales order'}
        </p>
        <p className="mt-1 text-muted">
          {checked.customer ? `${checked.customer.name} (${checked.customer.id})` : extracted.customer_name || 'Customer not found'}
          {extracted.customer_po_number ? ` · PO ${extracted.customer_po_number}` : ''}
          {extracted.requested_date ? ` · ship by ${extracted.requested_date}` : ''}
          {checked.total != null ? ` · ${usd(checked.total)}` : ''}
        </p>
        {checked.shipTo && <p className="mt-1 text-sm text-faint">Ship to: {checked.shipTo}</p>}
      </div>

      {checked.flags.length > 0 && (
        <ul className="space-y-2">
          {checked.flags.map((f, i) => (
            <Flag key={`${f.code}-${i}`} flag={f} />
          ))}
        </ul>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-[15px]">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wider text-faint">
              <th className="py-2 pr-4 font-medium">As written</th>
              <th className="py-2 pr-4 font-medium">Matched item</th>
              <th className="py-2 pr-4 font-medium text-right">Qty</th>
              <th className="py-2 pr-4 font-medium text-right">Rate</th>
              <th className="py-2 font-medium">Check</th>
            </tr>
          </thead>
          <tbody>
            {checked.lines.map((l, i) => (
              <Line key={i} line={l} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={download} className="px-5 py-3 bg-ink !text-canvas font-bold rounded-xl hover:bg-accent transition-colors">
          Download CSV for NetSuite
        </button>
        <p className="text-sm text-muted max-w-xl">
          One row per line for NetSuite’s CSV Import Assistant. Lines that need a person say why in the last column; import those once they’re fixed.
        </p>
      </div>
    </div>
  );
}
