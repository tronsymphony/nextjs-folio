// node --test tests/poReader.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkOrder, findItem, toCsv } from '../src/lib/poReader/check.js';
import { CUSTOMERS } from '../src/lib/poReader/catalog.js';

const bayside = CUSTOMERS.find((c) => c.id === 'C-1042');
const order = (over = {}) => ({
  document_type: 'purchase_order',
  customer_name: 'Bayside Produce Co.',
  customer_po_number: '88213',
  order_date: '2026-12-01',
  requested_date: '2026-12-08',
  ship_to: '1200 Example Way, Dock 4, Commerce, CA 90040',
  lines: [{ sku: 'SW-18-80', description: 'Stretch wrap', quantity: 12, unit: 'RL', unit_price: 29.5, rental_start: null, rental_end: null }],
  unclear: [],
  ...over,
});
const codes = (flags) => flags.map((f) => f.code);

test('a clean order matches and is not held', () => {
  const r = checkOrder(order());
  assert.equal(r.held, false);
  assert.equal(r.customer.id, 'C-1042');
  assert.equal(r.lines[0].item.sku, 'SW-18-80');
  assert.equal(r.total, 354);
});

test('items match on SKU ignoring case and punctuation, or the customer part number, never the description', () => {
  assert.equal(findItem('sw 18 80', null).item.sku, 'SW-18-80');
  assert.deepEqual(findItem('BP-WRAP18', bayside), { item: findItem('SW-18-80', null).item, via: 'customer part number' });
  assert.equal(findItem('BP-WRAP18', null), null, 'another customer’s part numbers do not apply');
  const r = checkOrder(order({ lines: [{ sku: null, description: 'Stretch wrap 18 inch', quantity: 2, unit_price: 29.5 }] }));
  assert.deepEqual(codes(r.lines[0].flags), ['unknown_item']);
  assert.equal(r.held, true);
});

test('a price off the price list holds the line; rounding does not', () => {
  assert.deepEqual(codes(checkOrder(order({ lines: [{ sku: 'SW-18-80', quantity: 1, unit_price: 27 }] })).lines[0].flags), ['price_differs']);
  assert.deepEqual(checkOrder(order({ lines: [{ sku: 'SW-18-80', quantity: 1, unit_price: 29.6 }] })).lines[0].flags, []);
  const noPrice = checkOrder(order({ lines: [{ sku: 'SW-18-80', quantity: 1, unit_price: null }] }));
  assert.deepEqual(codes(noPrice.lines[0].flags), ['price_missing']);
  assert.equal(noPrice.held, false, 'a missing price uses the price list and is only a note');
});

test('rental lines need both dates; missing quantity holds', () => {
  const r = checkOrder(order({ customer_name: 'Arroyo Brewing', lines: [{ sku: 'RENT-FL5K-WK', quantity: 2, unit_price: 425, rental_start: '2026-12-08', rental_end: null }, { sku: 'DLV-LOCAL', quantity: null, unit_price: 95 }] }));
  assert.deepEqual(codes(r.lines[0].flags), ['rental_dates']);
  assert.deepEqual(codes(r.lines[1].flags), ['no_quantity']);
  assert.equal(r.total, null);
});

test('order-level holds: unknown customer, no PO number, no ship-to anywhere, anything the reader found unclear', () => {
  const r = checkOrder(order({ customer_name: 'Someone Else LLC', customer_po_number: null, ship_to: null, unclear: ['Line 2 says “same as last time”.'] }));
  assert.deepEqual(codes(r.flags).sort(), ['no_po_number', 'no_ship_to', 'unclear', 'unknown_customer']);
  const onFile = checkOrder(order({ ship_to: null }));
  assert.deepEqual(codes(onFile.flags), ['ship_to_on_file']);
  assert.equal(onFile.held, false);
});

test('the CSV has one row per line, an external ID that makes reimports updates, and quoted commas', () => {
  const ex = order({ lines: [{ sku: 'SW-18-80', quantity: 12, unit_price: 29.5 }, { sku: 'XX-1', description: 'Mystery, large', quantity: 1, unit_price: 5 }] });
  const csv = toCsv(ex, checkOrder(ex)).trim().split('\n');
  assert.equal(csv.length, 3);
  assert.match(csv[1], /^C-1042-88213,Bayside Produce Co\.,88213,2026-12-01,2026-12-08,"1200 Example Way, Dock 4, Commerce, CA 90040",SW-18-80,12,29\.5,,,$/);
  assert.match(csv[2], /XX-1,1,,,,“XX-1” isn’t an item number/);
});
