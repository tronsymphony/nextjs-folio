// Only pass fixed event names and form categories. Never send form values or booking details.
export function trackConversion(event, params = {}) {
  if (process.env.NODE_ENV !== 'production' || typeof window === 'undefined') return;
  window.gtag?.('event', event, params);
}
