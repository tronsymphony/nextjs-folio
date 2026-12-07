// Checks what the model read off a purchase order against the company's own records, the way an order-entry
// integration should before it saves anything: every line matched to an item by SKU or the customer's part number
// (never guessed from the description), prices compared with the price list, the customer and ship-to found, rental
// lines given dates. A line or order with a blocking flag is held for a person. Pure functions, no I/O: the
// browser and the tests use them as they are.

import { CUSTOMERS, ITEMS } from './catalog.js';

const PRICE_TOLERANCE = 0.005; // half a percent: rounding on the customer's side, not a different price

export const normalizeCode = (s) => (s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const normalizeName = (s) => (s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').replace(/\b(inc|llc|co|corp|company|the)\b/g, '').trim();

export function findCustomer(name, customers = CUSTOMERS) {
  const n = normalizeName(name);
  if (!n) return null;
  return customers.find((c) => normalizeName(c.name) === n) || null;
}

// The item a line names: our SKU as written, or the customer's own part number through their cross-reference
export function findItem(code, customer, items = ITEMS) {
  const n = normalizeCode(code);
  if (!n) return null;
  const own = items.find((i) => normalizeCode(i.sku) === n);
  if (own) return { item: own, via: 'sku' };
  const mapped = Object.entries(customer?.partNumbers || {}).find(([theirs]) => normalizeCode(theirs) === n);
  if (mapped) {
    const item = items.find((i) => i.sku === mapped[1]);
    if (item) return { item, via: 'customer part number' };
  }
  return null;
}

const money = (n) => `$${n.toFixed(2)}`;

// Flags: { code, level: 'hold' | 'note', message }. 'hold' stops the line (and so the order) from saving.
export function checkLine(line, customer, items = ITEMS) {
  const flags = [];
  const found = findItem(line.sku, customer, items);
  const item = found?.item || null;

  if (!item) {
    flags.push({
      code: 'unknown_item',
      level: 'hold',
      message: line.sku ? `“${line.sku}” isn’t an item number or one of this customer’s part numbers.` : 'No item number on the line; a person picks the item.',
    });
  }
  if (!(line.quantity > 0)) flags.push({ code: 'no_quantity', level: 'hold', message: 'No quantity on the line.' });

  let rate = null;
  if (item) {
    rate = item.price;
    if (line.unit_price == null) {
      flags.push({ code: 'price_missing', level: 'note', message: `No price on the PO; the price list’s ${money(item.price)} is used.` });
    } else if (Math.abs(line.unit_price - item.price) > item.price * PRICE_TOLERANCE) {
      flags.push({ code: 'price_differs', level: 'hold', message: `PO says ${money(line.unit_price)}; the price list says ${money(item.price)}.` });
      rate = line.unit_price;
    }
    if (item.rental && !(line.rental_start && line.rental_end)) {
      flags.push({ code: 'rental_dates', level: 'hold', message: 'A rental line needs a start and an end date to bill.' });
    }
  }
  return { ...line, item: item ? { sku: item.sku, name: item.name, unit: item.unit } : null, matchedBy: found?.via || null, rate, flags };
}

export function checkOrder(extracted, { customers = CUSTOMERS, items = ITEMS } = {}) {
  const customer = findCustomer(extracted.customer_name, customers);
  const flags = [];
  if (extracted.document_type === 'not_an_order') {
    flags.push({ code: 'not_an_order', level: 'hold', message: 'This doesn’t look like an order.' });
  }
  if (!customer) {
    flags.push({
      code: 'unknown_customer',
      level: 'hold',
      message: extracted.customer_name ? `“${extracted.customer_name}” isn’t a customer on file.` : 'No customer name found.',
    });
  }
  if (!extracted.customer_po_number) flags.push({ code: 'no_po_number', level: 'hold', message: 'No PO number, so a resend couldn’t be told from a new order.' });

  const shipTo = extracted.ship_to || customer?.shipTo || null;
  if (!shipTo) flags.push({ code: 'no_ship_to', level: 'hold', message: 'No ship-to address on the PO or on file.' });
  else if (!extracted.ship_to) flags.push({ code: 'ship_to_on_file', level: 'note', message: 'No ship-to on the PO; the address on file is used.' });
  if (!extracted.requested_date) flags.push({ code: 'no_date', level: 'note', message: 'No requested ship date.' });
  for (const u of extracted.unclear || []) flags.push({ code: 'unclear', level: 'hold', message: u });

  const lines = (extracted.lines || []).map((l) => checkLine(l, customer, items));
  if (!lines.length) flags.push({ code: 'no_lines', level: 'hold', message: 'No order lines found.' });

  const held = flags.some((f) => f.level === 'hold') || lines.some((l) => l.flags.some((f) => f.level === 'hold'));
  const total = lines.every((l) => l.rate != null && l.quantity > 0) ? lines.reduce((s, l) => s + l.rate * l.quantity, 0) : null;
  return { customer: customer ? { id: customer.id, name: customer.name } : null, shipTo, flags, lines, held, total };
}

const CSV_COLUMNS = ['External ID', 'Customer', 'PO #', 'Date', 'Ship Date', 'Ship To', 'Item', 'Quantity', 'Rate', 'Rental Start', 'Rental End', 'Needs Review'];

const cell = (v) => {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// One row per line, for NetSuite's CSV Import Assistant (its columns are mapped to fields once, then saved as a
// mapping). The external ID is the customer and PO number, so importing the same order twice updates it instead
// of adding a second order. Lines that need a person say why in the last column.
export function toCsv(extracted, checked) {
  const externalId = [checked.customer?.id, extracted.customer_po_number].filter(Boolean).join('-');
  const orderReview = checked.flags.filter((f) => f.level === 'hold').map((f) => f.message);
  const rows = checked.lines.map((l) => [
    externalId,
    checked.customer?.name || extracted.customer_name || '',
    extracted.customer_po_number || '',
    extracted.order_date || '',
    extracted.requested_date || '',
    checked.shipTo || '',
    l.item?.sku || l.sku || l.description,
    l.quantity ?? '',
    l.rate ?? '',
    l.rental_start || '',
    l.rental_end || '',
    [...orderReview, ...l.flags.filter((f) => f.level === 'hold').map((f) => f.message)].join(' '),
  ]);
  return [CSV_COLUMNS, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';
}
