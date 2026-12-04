import { CUSTOMERS, ITEMS } from './poReader/catalog.js';
import { findCustomer } from './poReader/check.js';

// Checks a quote request from a website form before it goes to sales, the way the homepage hero's "Website lead"
// tab shows it: real contact details, a new company rather than an existing customer, a request that matches
// something on the price list, and a known source so the page that brought it gets the credit. Against the same
// fictional demo company as the purchase order example (poReader/catalog.js).

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const hold = (code, message) => ({ level: 'hold', code, message });

export function checkLead(lead, { customers = CUSTOMERS, items = ITEMS } = {}) {
  const flags = [];
  if (!EMAIL.test(lead.email || '') && !lead.phone) flags.push(hold('no_contact', 'No email or phone that works'));
  else if (!EMAIL.test(lead.email || '')) flags.push(hold('bad_email', `“${lead.email}” isn’t a full email address`));

  const customer = findCustomer(lead.company, customers);
  if (customer) flags.push(hold('existing_customer', `${customer.name} is already a customer: goes to whoever looks after them, not in as a new lead`));

  const lines = (lead.asks || []).map((a) => {
    const item = items.find((i) => i.sku === a.sku) || null;
    if (!item) flags.push(hold('unknown_request', `“${a.label}” isn’t something on your price list`));
    return { ...a, item, amount: item ? item.price * (a.quantity || 1) : 0 };
  });
  if (!lines.length) flags.push(hold('no_request', 'The form doesn’t say what they need'));

  if (!lead.source?.from || !lead.source?.page) flags.push(hold('no_source', 'The visit didn’t record where they came from, so you can’t tell which page brought them'));

  const total = Math.round(lines.reduce((s, l) => s + l.amount, 0) * 100) / 100;
  return { held: flags.length > 0, flags, customer, lines, total };
}
