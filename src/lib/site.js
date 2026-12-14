// Single source of truth for site-wide facts, links, and offer pricing.
// Anything set to null is intentionally unset: the UI hides it rather than
// showing a placeholder, so nothing fake ever ships.

export const SITE_URL = 'https://www.casa-dev.com';
export const SITE_NAME = 'Casa Dev';

// Google Analytics measurement ID (public: it ships in every page). Kept here rather than only in a
// Vercel setting, because production lost that setting in April 2026 and recorded nothing for 8 months.
// NEXT_PUBLIC_GOOGLE_ANALYTICS overrides it.
export const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS || 'G-BLRZ2X2X5W';

export const PERSON = {
  name: 'Casa Dev',
  jobTitle: 'Oracle NetSuite & Custom Front-End Engineer',
  yearsExperience: 15,
  location: 'Los Angeles, California',
  telephone: '+1-424-384-9528',
  linkedin: 'https://www.linkedin.com/in/nityananda-h-b5a65080/',
  github: 'https://github.com/tronsymphony',
  knowsAbout: [
    'Oracle NetSuite',
    'SuiteScript',
    'SuiteQL',
    'SuiteCommerce',
    'ERP integration',
    'Next.js',
    'React',
    'Angular',
    'Headless commerce',
    'Technical SEO',
    'Search marketing',
    'Shopify',
    'WordPress',
    'Web accessibility (ADA, WCAG)',
    'IndexedDB',
    'Product development',
    'Mapbox GL',
    'Geospatial data',
    'Three.js',
    'PostgreSQL',
    'Data pipelines',
  ],
};

// Booking. Cal.com username/event slug, e.g. 'nitya/netsuite-fit-call'.
const calPath = (process.env.NEXT_PUBLIC_CAL_LINK || '').trim().replace(/^https:\/\/cal\.com\//i, '').replace(/\/$/, '');
export const CAL_LINK = /^[a-z0-9_-]+\/[a-z0-9_-]+$/i.test(calPath) ? calPath : null;

// Offer ladder. TODO(owner): set real numbers; null hides the figure.
export const OFFERS = {
  audit: {
    name: 'NetSuite Integration Audit',
    price: 995, // USD. Set low on 2026-10-05 to win first clients (leads over margin).
    durationDays: 10,
    stripePaymentLink: null, // e.g. 'https://buy.stripe.com/...'
    creditedOnProceed: true, // audit fee credited toward implementation
  },
  appAudit: {
    name: 'AI-Built App Audit',
    price: 395, // USD. Set low on 2026-10-05 to win first clients.
    durationDays: 5,
    stripePaymentLink: null, // e.g. 'https://buy.stripe.com/...'
    creditedOnProceed: true, // audit fee credited toward the fixes
  },
  seoAudit: {
    name: 'Technical SEO & AI Search Audit',
    price: 395, // USD. Set low on 2026-10-05 to win first clients.
    durationDays: null, // TODO(owner): business days to deliver; null hides the figure
  },
  implementationFrom: 5000, // USD, fixed-scope builds start at (set 2026-12-03)
  retainerFrom: 1000, // USD / month, integration support (set 2026-12-03)
};

export const formatUSD = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
