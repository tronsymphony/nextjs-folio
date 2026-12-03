// The demo company the worked example on /sales-order-automation/example/ checks against: a fictional industrial
// supply distributor with equipment rental, its price list, its customers and their own part numbers. Every name,
// number and address here is made up, and the page says so. A real setup reads these from NetSuite (items, price
// levels, customers, ship-to addresses, customer item cross-references) instead.

export const DEMO_COMPANY = 'Example Industrial Supply (fictional)';

// unit: EA each, RL roll, BX box, CS case, WK week, DY day
export const ITEMS = [
  { sku: 'PJ-5500', name: 'Pallet jack, 5,500 lb', unit: 'EA', price: 489 },
  { sku: 'SW-18-80', name: 'Stretch wrap, 18 in x 1,500 ft, 80 gauge', unit: 'RL', price: 29.5 },
  { sku: 'GL-NIT-L', name: 'Nitrile gloves, large, box of 100', unit: 'BX', price: 11.25 },
  { sku: 'TP-48-CLR', name: 'Packing tape, 48 mm x 100 m, clear, case of 36', unit: 'CS', price: 62 },
  { sku: 'PR-33-EX', name: 'Propane cylinder, 33 lb, exchange', unit: 'EA', price: 38 },
  { sku: 'FK-42-48', name: 'Forklift fork, 42 in x 48 in', unit: 'EA', price: 715 },
  { sku: 'RENT-FL5K-WK', name: 'Forklift rental, 5,000 lb, per week', unit: 'WK', price: 425, rental: true },
  { sku: 'RENT-FL5K-DY', name: 'Forklift rental, 5,000 lb, per day', unit: 'DY', price: 145, rental: true },
  { sku: 'DLV-LOCAL', name: 'Local delivery', unit: 'EA', price: 95 },
];

export const CUSTOMERS = [
  {
    id: 'C-1042',
    name: 'Bayside Produce Co.',
    shipTo: '1200 Example Way, Dock 4, Commerce, CA 90040',
    // The customer's own part numbers, as their purchasing system prints them
    partNumbers: { 'BP-WRAP18': 'SW-18-80', 'BP-GLOVE-L': 'GL-NIT-L' },
  },
  { id: 'C-2210', name: 'Northline Builders', shipTo: null, partNumbers: { 'NB-TAPE48': 'TP-48-CLR' } },
  { id: 'C-3307', name: 'Arroyo Brewing', shipTo: '88 Sample Ave, Vernon, CA 90058', partNumbers: {} },
];
