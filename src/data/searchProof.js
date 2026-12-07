// Safe Streets Map's Google search traffic, the proof on the homepage's online marketing section. Exported from
// Search Console (sc-domain:safestreetsmap.com, 2026-09-03 to 2026-12-01) with the Safe Streets repo's
// `scripts/gsc.mjs report --days=90`, then summed by week; the last week has 6 days. Re-export to update.

export const SEARCH_SOURCE = 'Google Search Console, safestreetsmap.com, Sep 3 – Dec 1, 2026';

export const SEARCH_WEEKS = [
  { week: '2026-09-03', days: 7, clicks: 0, impressions: 0 },
  { week: '2026-09-10', days: 7, clicks: 0, impressions: 0 },
  { week: '2026-09-17', days: 7, clicks: 0, impressions: 3 },
  { week: '2026-09-24', days: 7, clicks: 12, impressions: 122 },
  { week: '2026-10-01', days: 7, clicks: 74, impressions: 1748 },
  { week: '2026-10-08', days: 7, clicks: 164, impressions: 3967 },
  { week: '2026-10-15', days: 7, clicks: 107, impressions: 2516 },
  { week: '2026-10-22', days: 7, clicks: 113, impressions: 2429 },
  { week: '2026-10-29', days: 7, clicks: 100, impressions: 2071 },
  { week: '2026-11-05', days: 7, clicks: 122, impressions: 2341 },
  { week: '2026-11-12', days: 7, clicks: 151, impressions: 3428 },
  { week: '2026-11-19', days: 7, clicks: 139, impressions: 3637 },
  { week: '2026-11-26', days: 6, clicks: 148, impressions: 4496 },
];

export const searchTotals = () =>
  SEARCH_WEEKS.reduce((t, w) => ({ clicks: t.clicks + w.clicks, impressions: t.impressions + w.impressions }), { clicks: 0, impressions: 0 });
