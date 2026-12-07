// The worked example on /sales-order-automation/example/ (asked 2026-12-03: no AI API key, so no live reading).
// Three fictional orders to the fictional company in catalog.js, each with `read`: a transcription of what is on the
// document, written for this example in the shape an AI reading step returns. The page says so. The checks and the
// CSV (check.js) run on it live. The PDFs are drawn from `pdfLines` by `node scripts/build-sample-pos.mjs` into
// public/samples/po/; keep `read` in step with them.

export const SAMPLES = [
  {
    id: 'clean',
    label: 'A clean PDF purchase order',
    note: 'Their own part numbers, prices that match: ready to save.',
    file: '/samples/po/bayside-po-88213.pdf',
    pdfLines: [
      ['Bayside Produce Co.', 16],
      ['1200 Example Way, Commerce, CA 90040', 10],
      [''],
      ['PURCHASE ORDER', 14],
      ['PO Number: 88213          Date: 12/01/2026          Deliver by: 12/08/2026'],
      ['Vendor: Example Industrial Supply'],
      ['Ship to: 1200 Example Way, Dock 4, Commerce, CA 90040'],
      [''],
      ['Line   Part #        Description                          Qty   Unit    Price     Amount'],
      ['1      BP-WRAP18     Stretch wrap 18 in x 1500 ft 80 ga    12   RL      29.50     354.00'],
      ['2      BP-GLOVE-L    Nitrile gloves, large (100/bx)        20   BX      11.25     225.00'],
      ['3      PR-33-EX      Propane cylinder 33 lb exchange        6   EA      38.00     228.00'],
      [''],
      ['                                                          Total               807.00'],
      [''],
      ['Please reference our PO number on all invoices.  Buyer: J. Sample, purchasing@example.com'],
    ],
    read: {
      document_type: 'purchase_order',
      customer_name: 'Bayside Produce Co.',
      customer_po_number: '88213',
      order_date: '2026-12-01',
      requested_date: '2026-12-08',
      ship_to: '1200 Example Way, Dock 4, Commerce, CA 90040',
      lines: [
        { sku: 'BP-WRAP18', description: 'Stretch wrap 18 in x 1500 ft 80 ga', quantity: 12, unit: 'RL', unit_price: 29.5, rental_start: null, rental_end: null },
        { sku: 'BP-GLOVE-L', description: 'Nitrile gloves, large (100/bx)', quantity: 20, unit: 'BX', unit_price: 11.25, rental_start: null, rental_end: null },
        { sku: 'PR-33-EX', description: 'Propane cylinder 33 lb exchange', quantity: 6, unit: 'EA', unit_price: 38, rental_start: null, rental_end: null },
      ],
      unclear: [],
    },
  },
  {
    id: 'messy',
    label: 'A messy PDF purchase order',
    note: 'A part number you don’t know, an old price, no address: held for a person.',
    file: '/samples/po/northline-po-4471.pdf',
    pdfLines: [
      ['NORTHLINE BUILDERS', 16],
      ['Purchase Order 4471', 12],
      ['Date: 12/02/2026'],
      ['To: Example Industrial Supply'],
      ['Ship to: deliver to the jobsite, call Mike for the gate code'],
      [''],
      ['Item           Description                     Qty    Each      Total'],
      ['NB-TAPE48      Packing tape 48mm clear cs       4     62.00    248.00'],
      ['FK-42-48       Forks 42x48                      2    689.00   1378.00'],
      ['NB-STRAP-HD    Heavy duty ratchet straps        10    18.00    180.00'],
      ['               Gloves - same as last order'],
      [''],
      ['                                          Order total     1806.00'],
    ],
    read: {
      document_type: 'purchase_order',
      customer_name: 'Northline Builders',
      customer_po_number: '4471',
      order_date: '2026-12-02',
      requested_date: null,
      ship_to: null,
      lines: [
        { sku: 'NB-TAPE48', description: 'Packing tape 48mm clear cs', quantity: 4, unit: null, unit_price: 62, rental_start: null, rental_end: null },
        { sku: 'FK-42-48', description: 'Forks 42x48', quantity: 2, unit: null, unit_price: 689, rental_start: null, rental_end: null },
        { sku: 'NB-STRAP-HD', description: 'Heavy duty ratchet straps', quantity: 10, unit: null, unit_price: 18, rental_start: null, rental_end: null },
        { sku: null, description: 'Gloves - same as last order', quantity: null, unit: null, unit_price: null, rental_start: null, rental_end: null },
      ],
      unclear: [
        'Ship to says “deliver to the jobsite” with no address.',
        '“Gloves - same as last order” needs the last order to know which gloves and how many.',
      ],
    },
  },
  {
    id: 'email',
    label: 'A rental order by email',
    note: 'Two forklifts for a week, one with no dates, and delivery.',
    text: `From: ops@arroyo-brewing.example
Subject: Forklift rental - Arroyo Brewing

Hi team,

We need two of your 5,000 lb forklifts (RENT-FL5K-WK on your quote) for the week of Dec 8, 2026 (pick up Dec 15) for the tank install, and one more by the day (RENT-FL5K-DY) for the trucks coming Thursday - not sure yet which Thursday, I'll confirm.

Add one delivery (DLV-LOCAL). Please deliver to the brewery, same as always. Our PO for this is AB-2291.

Thanks,
Dana
Arroyo Brewing`,
    read: {
      document_type: 'rental_order',
      customer_name: 'Arroyo Brewing',
      customer_po_number: 'AB-2291',
      order_date: null,
      requested_date: '2026-12-08',
      ship_to: null,
      lines: [
        { sku: 'RENT-FL5K-WK', description: '5,000 lb forklift, weekly', quantity: 2, unit: 'week', unit_price: null, rental_start: '2026-12-08', rental_end: '2026-12-15' },
        { sku: 'RENT-FL5K-DY', description: '5,000 lb forklift, by the day', quantity: 1, unit: 'day', unit_price: null, rental_start: null, rental_end: null },
        { sku: 'DLV-LOCAL', description: 'Delivery', quantity: 1, unit: null, unit_price: null, rental_start: null, rental_end: null },
      ],
      unclear: ['The daily forklift is for “Thursday”, and which Thursday isn’t confirmed yet.'],
    },
  },
];
