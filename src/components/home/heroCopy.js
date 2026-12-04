// Words and facts shared by the homepage heroes and the homepage's lines of
// work, so every hero variant says the same thing.
import { offers } from "../../data/netsuiteOffers";
import { OFFERS, PERSON, formatUSD } from "../../lib/site";

export const HERO_INTRO =
  "For distributors, rental companies and other businesses that move goods: I keep NetSuite, your store, your CRM and your trading partners in sync, and put AI to work where people retype orders. You work with me directly, from the first call to launch.";

export const heroFacts = [
  [`${PERSON.yearsExperience} yrs`, "Software engineering"],
  ["Free", "30-minute call to start"],
  ["1 engineer", "From first call to launch"],
];

const auditDetail = (o, fallback) =>
  [o.durationDays && `${o.durationDays} business days`, o.price ? `${formatUSD(o.price)} flat` : fallback].filter(Boolean).join(" · ");

// The three lines of work on the homepage (2026-12-03): businesses that move goods, led by the integrations Google
// already finds the site for (NetSuite with Shopify, BigCommerce, Salesforce, HubSpot, EDI), with AI where it removes
// typing (order entry) and rental on NetSuite as the niche. Data products stay as the proof line. The AI-built app
// and SEO audits keep their pages but are no longer offered here.
export const LINES = [
  {
    id: "integrations",
    title: "Store, CRM and ERP in sync",
    body: "NetSuite connected to Shopify, BigCommerce, Salesforce, HubSpot, 3PLs and EDI trading partners, with retries, logs and alerts, so orders, stock, prices and invoices agree everywhere without anyone retyping them.",
    symptoms: [
      "Your storefront shows inventory that doesn't match the ERP.",
      "Sales closes a deal in the CRM and someone re-enters it as an order.",
      "An integration someone built years ago breaks, and nobody wants to touch it.",
    ],
    start: OFFERS.audit.name,
    startDetail: auditDetail(OFFERS.audit, "Fixed fee"),
    links: [
      ["/netsuite/netsuite-shopify-integration/", "Shopify"],
      ["/netsuite/netsuite-salesforce-integration/", "Salesforce"],
      ["/edi/", "EDI"],
    ],
  },
  {
    id: "orders",
    title: "Orders entered for you",
    body: "Customer purchase orders that arrive by email or PDF read by AI, matched to your customers, items and prices, and saved as sales orders once checked, with anything unclear left for a person.",
    symptoms: [
      "Someone spends hours a week retyping orders or invoices from email.",
      "Big customers send POs in their own formats, not EDI.",
      "Typos in order entry turn into wrong shipments and credits.",
    ],
    start: "Free 30-minute call",
    startDetail: "Then a fixed quote for one order flow",
    links: [
      ["/sales-order-automation/example/", "See a PO go through it"],
      ["/sales-order-automation/", "Sales order automation"],
    ],
  },
  {
    id: "rental",
    title: "Equipment rental on NetSuite",
    body: "Rental contracts, availability, period billing, re-rents and the fleet as fixed assets, in NetSuite: a SuiteApp set up for your rate rules, custom records and scripts, or rental software synced in.",
    symptoms: [
      "The counter can't tell which units are out without calling the yard.",
      "Late returns go unbilled, or a week gets billed twice.",
      "Rentals live in a spreadsheet next to NetSuite.",
    ],
    start: "Free 30-minute call",
    startDetail: "Then a fixed quote",
    links: [
      ["/netsuite/netsuite-rental-management/", "Rental management"],
      ["/netsuite/material-handling/", "Material handling"],
    ],
  },
];
// Where each NetSuite offer is explained in depth, by position in `offers`.
const OFFER_LINKS = ["/netsuite/", "/netsuite/netsuite-customer-portal/", "/netsuite/material-handling/"];

// Every service as a row (used by the lab's "Index" hero).
export const services = [
  ...offers.map((o, i) => ({ title: o.title, body: o.body, href: OFFER_LINKS[i] || "/netsuite/" })),
  { title: LINES[1].title, body: LINES[1].body, href: "/sales-order-automation/" },
  { title: LINES[2].title, body: LINES[2].body, href: "/netsuite/netsuite-rental-management/" },
];
