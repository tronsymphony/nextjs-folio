// What a site's home page is built with and which marketing tools it loads (ROADMAP.md, "Web and marketing trends"),
// from the HTML and headers it sends to a plain request. No Node APIs, so it can be tested on its own. Rules are
// kept to markers that only that product leaves (its own CDN host, its own globals, its own headers), so a match is
// close to certain; a miss can mean the tool loads later from a script, so counts are floors and the pages say so.
//
// The ids are stored in snapshots: only append, never rename.

const html = (re) => (page) => re.test(page.html);
const header = (name, re) => (page) => re.test(String(page.headers?.[name] ?? ''));
const any = (...tests) => (page) => tests.some((t) => t(page));

export const TECH = [
  // Site builders and CMSs
  { id: 'wordpress', name: 'WordPress', group: 'cms', test: any(html(/\/wp-(content|includes)\//), html(/<meta[^>]+generator[^>]+WordPress/i)) },
  { id: 'shopify', name: 'Shopify', group: 'cms', test: any(html(/cdn\.shopify\.com|Shopify\.theme/), header('x-shopid', /./), header('powered-by', /Shopify/i)) },
  { id: 'wix', name: 'Wix', group: 'cms', test: any(html(/static\.wixstatic\.com|static\.parastorage\.com/), header('x-wix-request-id', /./)) },
  { id: 'squarespace', name: 'Squarespace', group: 'cms', test: html(/static1\.squarespace\.com|<!-- This is Squarespace\. -->/) },
  { id: 'webflow', name: 'Webflow', group: 'cms', test: any(html(/data-wf-(page|site)=/), html(/(assets|cdn\.prod)\.website-files\.com/)) },
  { id: 'drupal', name: 'Drupal', group: 'cms', test: any(html(/<meta[^>]+generator[^>]+Drupal/i), header('x-generator', /Drupal/i), html(/Drupal\.settings|drupalSettings/)) },
  { id: 'hubspot-cms', name: 'HubSpot CMS', group: 'cms', test: html(/<meta[^>]+generator[^>]+HubSpot/i) },
  { id: 'ghost', name: 'Ghost', group: 'cms', test: html(/<meta[^>]+generator[^>]+Ghost/i) },
  { id: 'adobe-aem', name: 'Adobe Experience Manager', group: 'cms', test: html(/\/etc\.clientlibs\//) },

  // JavaScript frameworks
  { id: 'nextjs', name: 'Next.js', group: 'framework', test: any(html(/__NEXT_DATA__|\/_next\/static\//), header('x-powered-by', /Next\.js/i)) },
  { id: 'nuxt', name: 'Nuxt', group: 'framework', test: html(/__NUXT__|\/_nuxt\//) },
  { id: 'gatsby', name: 'Gatsby', group: 'framework', test: html(/id="___gatsby"/) },
  { id: 'astro', name: 'Astro', group: 'framework', test: any(html(/<astro-island/), html(/<meta[^>]+generator[^>]+Astro/i)) },
  { id: 'sveltekit', name: 'SvelteKit', group: 'framework', test: html(/data-sveltekit-|__sveltekit_/) },
  { id: 'remix', name: 'Remix / React Router', group: 'framework', test: html(/window\.__remixContext|window\.__reactRouterContext/) },
  { id: 'angular', name: 'Angular', group: 'framework', test: html(/\sng-version="/) },
  { id: 'jquery', name: 'jQuery', group: 'framework', test: html(/jquery[.-][\d.]*(min\.)?js|\/jquery(\.min)?\.js/i) },

  // Hosting and CDN, from response headers
  { id: 'cloudflare', name: 'Cloudflare', group: 'hosting', test: any(header('server', /^cloudflare/i), header('cf-ray', /./)) },
  { id: 'vercel', name: 'Vercel', group: 'hosting', test: any(header('server', /^Vercel/i), header('x-vercel-id', /./)) },
  { id: 'netlify', name: 'Netlify', group: 'hosting', test: any(header('server', /^Netlify/i), header('x-nf-request-id', /./)) },
  { id: 'cloudfront', name: 'Amazon CloudFront', group: 'hosting', test: header('x-amz-cf-id', /./) },
  { id: 'akamai', name: 'Akamai', group: 'hosting', test: any(header('server', /AkamaiGHost|AkamaiNetStorage/i), header('x-akamai-transformed', /./)) },
  { id: 'fastly', name: 'Fastly', group: 'hosting', test: any(header('x-fastly-request-id', /./), header('fastly-debug-digest', /./)) },

  // Analytics and tag managers
  { id: 'ga4', name: 'Google Analytics (gtag.js)', group: 'analytics', test: html(/googletagmanager\.com\/gtag\/js/) },
  { id: 'gtm', name: 'Google Tag Manager', group: 'analytics', test: html(/googletagmanager\.com\/gtm\.js|googletagmanager\.com\/ns\.html/) },
  { id: 'adobe-analytics', name: 'Adobe Experience Platform tags', group: 'analytics', test: html(/assets\.adobedtm\.com/) },
  { id: 'segment', name: 'Segment', group: 'analytics', test: html(/cdn\.segment\.com\/analytics\.js/) },
  { id: 'hotjar', name: 'Hotjar', group: 'analytics', test: html(/static\.hotjar\.com/) },
  { id: 'clarity', name: 'Microsoft Clarity', group: 'analytics', test: html(/www\.clarity\.ms\/tag/) },
  { id: 'posthog', name: 'PostHog', group: 'analytics', test: html(/posthog\.init\(|\.posthog\.com\/static\/array\.js|-assets\.i\.posthog\.com/) },
  { id: 'plausible', name: 'Plausible', group: 'analytics', test: html(/plausible\.io\/js\//) },

  // Ads and marketing
  { id: 'meta-pixel', name: 'Meta Pixel', group: 'marketing', test: html(/connect\.facebook\.net\/[^"']*\/fbevents\.js/) },
  { id: 'linkedin-insight', name: 'LinkedIn Insight Tag', group: 'marketing', test: html(/snap\.licdn\.com\/li\.lms-analytics/) },
  { id: 'tiktok-pixel', name: 'TikTok Pixel', group: 'marketing', test: html(/analytics\.tiktok\.com\/i18n\/pixel/) },
  { id: 'google-ads', name: 'Google Ads tag', group: 'marketing', test: html(/googleadservices\.com\/pagead\/conversion|gtag\/js\?id=AW-/) },
  { id: 'hubspot', name: 'HubSpot tracking', group: 'marketing', test: html(/js\.hs-scripts\.com|js\.hs-analytics\.net|js\.hsforms\.net/) },
  { id: 'klaviyo', name: 'Klaviyo', group: 'marketing', test: html(/static\.klaviyo\.com/) },
  { id: 'marketo', name: 'Marketo', group: 'marketing', test: html(/munchkin\.marketo\.net/) },
  { id: 'intercom', name: 'Intercom', group: 'marketing', test: html(/widget\.intercom\.io|js\.intercomcdn\.com/) },
  { id: 'zendesk-chat', name: 'Zendesk widget', group: 'marketing', test: html(/static\.zdassets\.com\/ekr\/snippet\.js/) },
  { id: 'drift', name: 'Drift', group: 'marketing', test: html(/js\.driftt\.com/) },

  // Consent banners
  { id: 'onetrust', name: 'OneTrust', group: 'consent', test: html(/cdn\.cookielaw\.org|optanon/i) },
  { id: 'cookiebot', name: 'Cookiebot', group: 'consent', test: html(/consent\.cookiebot\.com/) },

  // Markup for search and sharing
  { id: 'json-ld', name: 'Structured data (JSON-LD)', group: 'markup', test: html(/<script[^>]+type=["']?application\/ld\+json/i) },
  { id: 'open-graph', name: 'Open Graph tags', group: 'markup', test: html(/<meta[^>]+property=["']og:(title|image)/i) },
];

// A bot check or an error page instead of the home page: Cloudflare's challenge, a 403/429/5xx, or a page too small
// to be one. These count as "didn't answer" that week, never as a site without the tools.
export function homeOutcome(res) {
  if (!res || res.status >= 400 || res.status !== 200) return 'error';
  if (/challenge/i.test(String(res.headers?.['cf-mitigated'] ?? ''))) return 'error';
  const body = String(res.body || '');
  if (/<title>\s*(Just a moment|Attention Required|Access denied)/i.test(body)) return 'error';
  if (!/<html|<head|<body/i.test(body) || body.length < 500) return 'error';
  return 'ok';
}

export const detectTech = (res) => TECH.filter((t) => t.test({ html: String(res.body || ''), headers: res.headers || {} })).map((t) => t.id);

// Each tool's count and share among the home pages that answered (rows: [..., home outcome, tech ids]).
export function summarizeTech(rows) {
  const answered = rows.filter((r) => r[4] === 'ok');
  const counts = Object.fromEntries(TECH.map((t) => [t.id, 0]));
  for (const r of answered) for (const id of r[5]) counts[id] = (counts[id] || 0) + 1;
  return {
    answered: answered.length,
    tools: TECH.map(({ id, name, group }) => ({
      id,
      name,
      group,
      count: counts[id],
      share: answered.length ? Math.round((counts[id] / answered.length) * 1000) / 10 : null,
    })),
  };
}
