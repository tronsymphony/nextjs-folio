import { checkOrder } from '../../lib/poReader/check.js';
import { ITEMS } from '../../lib/poReader/catalog.js';
import { SAMPLES } from '../../lib/poReader/samples.js';
import { checkLead } from '../../lib/leadCheck.js';

// What the homepage's interactive hero plays: one way business arrives per tab, each in a clean and a messy
// version. All customers, items and numbers are the fictional demo company's (lib/poReader/catalog.js); the results
// come from the real checks in lib/poReader/check.js and lib/leadCheck.js, so a hold here is what the code would do.
// The words are for business owners, not developers: the order checks' messages are reworded here (PLAIN), and item
// codes only show as small print.

const sample = (id) => SAMPLES.find((s) => s.id === id).read;

const line = (sku, description, quantity, unit, unit_price, rental = {}) => ({
  sku,
  description,
  quantity,
  unit,
  unit_price,
  rental_start: rental.start || null,
  rental_end: rental.end || null,
});

const webOrder = (lines) => ({
  document_type: 'purchase_order',
  customer_name: 'Bayside Produce Co.',
  customer_po_number: 'WEB-1042',
  order_date: '2026-12-02',
  requested_date: '2026-12-04',
  ship_to: null,
  lines,
  unclear: [],
});

const crmDeal = (lines) => ({
  document_type: 'purchase_order',
  customer_name: 'Arroyo Brewing',
  customer_po_number: 'Q-2210',
  order_date: '2026-12-02',
  requested_date: '2026-12-09',
  ship_to: null,
  lines,
  unclear: [],
});

// A quote request from the website form. Google passes the site no search words, so the source is what the visit
// itself records: where it came from and the page it landed on. The search in the first step is the customer's side
// of it, an example.
const lead = (fields) => ({
  name: 'Dana Ruiz',
  company: 'Pier Nine Freight',
  email: 'dana@piernine.example',
  phone: '(562) 555-0142',
  source: { from: 'Google search', page: '/rentals/forklifts/' },
  asks: [
    { label: 'Forklift, 2 weeks', sku: 'RENT-FL5K-WK', quantity: 2 },
    { label: 'Delivery to Long Beach', sku: 'DLV-LOCAL', quantity: 1 },
  ],
  ...fields,
});

const ORDER_STEPS = ['Read for you', 'Checked for you', 'Saved, no typing'];

export const SCENARIOS = [
  {
    id: 'lead',
    kind: 'lead',
    tab: 'A new customer',
    short: 'Customer',
    steps: ['Finds you on Google', 'Asks for a quote', 'Checked for you', 'Reaches your team'],
    search: 'forklift rental near me',
    how: 'Someone looking for a forklift finds your page on Google and asks for a quote.',
    clean: lead({}),
    messy: lead({
      name: 'Mike',
      company: 'Arroyo Brewing',
      email: 'mike@arroyo',
      source: { from: null, page: '/rentals/forklifts/' },
      asks: [{ label: 'Something bigger', sku: null, quantity: 1 }],
    }),
    messyNote: 'Someone who’s already a customer, a half-typed email, a request you can’t price, and no way to tell where they came from.',
  },
  {
    id: 'store',
    kind: 'order',
    tab: 'An online order',
    short: 'Online',
    steps: ['Orders on your site', ...ORDER_STEPS],
    from: 'Your online store',
    how: 'A customer orders on your website, and it goes into your books without anyone typing it in.',
    clean: webOrder([
      line('PJ-5500', 'Pallet jack, 5,500 lb', 2, 'EA', 489),
      line('SW-18-80', 'Stretch wrap, 18 in', 12, 'RL', 29.5),
    ]),
    messy: webOrder([
      line('PJ-5500', 'Pallet jack, 5,500 lb', 2, 'EA', 489),
      line('SW-18-60', 'Stretch wrap, 18 in, 60 gauge', 12, 'RL', 27),
    ]),
    messyNote: 'Your website still sells a wrap you stopped carrying.',
  },
  {
    id: 'email',
    kind: 'order',
    tab: 'An emailed order',
    short: 'Email',
    steps: ['Emails you an order', ...ORDER_STEPS],
    from: 'Email with a PDF',
    how: 'A customer emails an order as a PDF, in their own format and with their own product codes.',
    clean: sample('clean'),
    messy: sample('messy'),
    messyNote: 'An old price, a product code nobody knows, and no delivery address.',
  },
  {
    id: 'crm',
    kind: 'order',
    tab: 'A closed sale',
    short: 'Sale',
    steps: ['Your team wins a deal', ...ORDER_STEPS],
    from: 'Deal marked won',
    how: 'Your sales team closes a rental deal, and nobody types it in a second time.',
    clean: crmDeal([
      line('RENT-FL5K-WK', 'Forklift rental, per week', 2, 'WK', 425, { start: '2026-12-09', end: '2026-12-23' }),
      line('DLV-LOCAL', 'Local delivery', 1, 'EA', 95),
    ]),
    messy: crmDeal([
      line('RENT-FL5K-WK', 'Forklift rental, per week', 2, 'WK', 380),
      line('DLV-LOCAL', 'Local delivery', 1, 'EA', 95),
    ]),
    messyNote: 'A discount nobody approved, and no rental dates to bill from.',
  },
];

// The four checks each kind lists, in plain words, passed or failed by the codes the real checks return.
const CHECKS = {
  order: [
    { label: 'A customer you know', codes: ['unknown_customer', 'not_an_order', 'no_po_number'] },
    { label: 'Every product found', codes: ['unknown_item', 'no_quantity', 'no_lines'] },
    { label: 'Prices are right', codes: ['price_differs'] },
    { label: 'Address and dates there', codes: ['no_ship_to', 'rental_dates', 'unclear'] },
  ],
  lead: [
    { label: 'A real email', codes: ['no_contact', 'bad_email'] },
    { label: 'A new customer', codes: ['existing_customer'] },
    { label: 'Something you sell', codes: ['unknown_request', 'no_request'] },
    { label: 'You know where they came from', codes: ['no_source'] },
  ],
};

export const money = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const listPrice = (l) => ITEMS.find((i) => i.sku === l.item?.sku)?.price;

// The order checks' messages are written for the people who run the import; these say the same thing plainly.
const PLAIN = {
  unknown_item: (l) => `“${l.description || l.sku}” isn’t one of your products, under any name this customer uses.`,
  price_differs: (l) => `The order says ${money(l.unit_price)}; your price list says ${money(listPrice(l))}.`,
  rental_dates: () => 'A rental needs start and end dates before it can be billed.',
  no_quantity: (l) => `No quantity for “${l.description}”.`,
  no_ship_to: () => 'No delivery address, on the order or on file.',
  no_po_number: () => 'No order number, so a resent copy could be saved twice.',
};

const plainOrderHolds = (checked) => [
  ...checked.flags.filter((f) => f.level === 'hold').map((f) => ({ ...f, message: PLAIN[f.code]?.() || f.message })),
  ...checked.lines.flatMap((l) => l.flags.filter((f) => f.level === 'hold').map((f) => ({ ...f, message: PLAIN[f.code]?.(l) || f.message }))),
];

function summarize(list, holds) {
  return list.map((c) => {
    const failed = holds.filter((f) => c.codes.includes(f.code));
    return { label: c.label, ok: failed.length === 0, reason: failed[0]?.message || null, more: Math.max(0, failed.length - 1) };
  });
}

export function runOf(scenario, messy) {
  const read = messy ? scenario.messy : scenario.clean;
  if (scenario.kind === 'lead') {
    const checked = checkLead(read);
    return { read, checked, holds: checked.flags, checks: summarize(CHECKS.lead, checked.flags) };
  }
  const checked = checkOrder(read);
  const holds = plainOrderHolds(checked);
  return { read, checked, holds, checks: summarize(CHECKS.order, holds) };
}
