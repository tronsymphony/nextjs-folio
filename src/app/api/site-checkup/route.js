import { NextResponse } from 'next/server';
import { FetchRefused, safeFetch, siteUrl } from '../../../lib/safeFetch';
import { clientIp, createRateLimiter } from '../../../lib/rateLimit';

// Free plain-English Website Checkup API (12 real checks across 3 categories).
// Fetches the public homepage, robots.txt, sitemap.xml, and llms.txt via safeFetch (SSRF-safe).

const checkupLimiter = createRateLimiter({ windowMs: 60 * 60 * 1000, perKey: 25, global: 250 });

const AI_BOTS = ['gptbot', 'oai-searchbot', 'chatgpt-user', 'claudebot', 'perplexitybot'];

function stripTags(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? stripTags(m[1]).slice(0, 140) : '';
}

function extractMeta(html, attr, name) {
  const re1 = new RegExp(`<meta[^>]+${attr}=["']${name}["'][^>]+content=["']([^"']*)["']`, 'i');
  const re2 = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+${attr}=["']${name}["']`, 'i');
  const m = html.match(re1) || html.match(re2);
  return m ? stripTags(m[1]).slice(0, 240) : '';
}

function extractH1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m ? stripTags(m[1]).slice(0, 140) : '';
}

function checkImageAlts(html) {
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const total = imgs.length;
  if (!total) return { total: 0, missing: 0 };
  let missing = 0;
  for (const tag of imgs) {
    if (!/\balt\s*=/i.test(tag)) missing++;
  }
  return { total, missing };
}

function parseBlockedAiBots(robotsText) {
  if (!robotsText) return [];
  const lines = robotsText.split(/\r?\n/);
  const blocked = new Set();
  let currentAgents = [];
  for (const raw of lines) {
    const line = raw.replace(/#.*$/, '').trim();
    if (!line) {
      currentAgents = [];
      continue;
    }
    const [k, ...rest] = line.split(':');
    const key = (k || '').trim().toLowerCase();
    const val = rest.join(':').trim();
    if (key === 'user-agent') {
      currentAgents.push(val.toLowerCase());
    } else if (key === 'disallow' && val === '/') {
      for (const agent of currentAgents) {
        if (agent === '*') {
          AI_BOTS.forEach((b) => blocked.add(b));
        } else if (AI_BOTS.includes(agent)) {
          blocked.add(agent);
        }
      }
    }
  }
  return Array.from(blocked);
}

async function probe(url, maxBytes = 32 * 1024) {
  try {
    const r = await safeFetch(url, { timeoutMs: 3500, maxBytes });
    if (r.status >= 200 && r.status < 300) return r.body || '';
  } catch {
    // Unreachable or missing file is handled as absent.
  }
  return null;
}

export async function POST(request) {
  const ip = clientIp(request);
  if (!checkupLimiter(ip)) {
    return NextResponse.json(
      { error: 'Too many checkups right now — try again in a few minutes.' },
      { status: 429 },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Enter a website address, like yourbusiness.com' }, { status: 400 });
  }

  let target;
  try {
    target = siteUrl(body?.url);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof FetchRefused ? err.message : 'Enter a valid public website address.' },
      { status: 400 },
    );
  }

  const startedAt = Date.now();
  let page;
  try {
    page = await safeFetch(target, { timeoutMs: 8000, maxBytes: 420 * 1024 });
  } catch (err) {
    const msg =
      err instanceof FetchRefused
        ? err.message
        : 'Could not reach that website. Double-check the spelling and make sure it’s online.';
    return NextResponse.json({ error: msg }, { status: 422 });
  }
  const loadMs = Date.now() - startedAt;

  if (page.status >= 400) {
    return NextResponse.json(
      { error: `That website returned an error (status ${page.status}), so visitors and Google may not see it.` },
      { status: 422 },
    );
  }

  const finalUrl = new URL(page.url);
  const [robotsText, sitemapText, llmsText] = await Promise.all([
    probe(new URL('/robots.txt', finalUrl.origin), 48 * 1024),
    probe(new URL('/sitemap.xml', finalUrl.origin), 16 * 1024),
    probe(new URL('/llms.txt', finalUrl.origin), 16 * 1024),
  ]);

  const html = page.body || '';
  const htmlKb = Math.round(Buffer.byteLength(html, 'utf8') / 1024);
  const title = extractTitle(html);
  const description = extractMeta(html, 'name', 'description');
  const h1 = extractH1(html);
  const robotsMeta = extractMeta(html, 'name', 'robots').toLowerCase();
  const hasNoindex = robotsMeta.includes('noindex') || String(page.headers?.['x-robots-tag'] || '').toLowerCase().includes('noindex');
  const ogTitle = extractMeta(html, 'property', 'og:title');
  const ogImage = extractMeta(html, 'property', 'og:image');

  const hasHttps = finalUrl.protocol === 'https:';
  const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
  const hasSchema = /application\/ld\+json/i.test(html);
  const blockedAi = parseBlockedAiBots(robotsText || '');
  const hasSitemap = Boolean(
    (sitemapText && /<(urlset|sitemapindex)\b/i.test(sitemapText)) ||
    (robotsText && /^sitemap:/im.test(robotsText)),
  );
  const hasLlms = Boolean(llmsText && llmsText.trim().length > 20 && !/^<!doctype html/i.test(llmsText.trim()));

  const visibleText = stripTags(html).slice(0, 10000);
  const hasPhoneLink = /href=["']tel:/i.test(html) || /\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/.test(visibleText);
  const hasContactPath = /href=["'][^"']*(contact|quote|book|call|schedule|mailto:)/i.test(html);
  const hasContact = hasPhoneLink || hasContactPath;
  const imgAlts = checkImageAlts(html);

  // Visitor & lead tracking detection (GA4, GTM, PostHog, Plausible, Fathom, Clarity, Meta Pixel)
  const trackingTools = [];
  if (/googletagmanager\.com|gtag\(|G-[A-Z0-9]{6,}/i.test(html)) trackingTools.push('Google Analytics / Tag Manager');
  if (/posthog/i.test(html)) trackingTools.push('PostHog');
  if (/plausible\.io|usefathom\.com|clarity\.ms/i.test(html)) trackingTools.push('Web analytics');
  if (/connect\.facebook\.net|fbq\(/i.test(html)) trackingTools.push('Meta Pixel');
  const hasTracking = trackingTools.length > 0;

  // Third-party & CMS plugin script count on the homepage (excludes first-party framework chunks like /_next/static/).
  const siteHost = finalUrl.hostname.replace(/^www\./, '').toLowerCase();
  const scriptSrcs = [...html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
  const externalScripts = scriptSrcs.filter((src) => {
    try {
      const u = new URL(src, finalUrl.origin);
      const h = u.hostname.replace(/^www\./, '').toLowerCase();
      if (h !== siteHost) return true;
      return /\/(wp-content\/plugins|wp-includes|plugins|widgets)\//i.test(u.pathname);
    } catch {
      return false;
    }
  }).length;

  const checks = [
    // Category 1: Getting found on Google & AI
    {
      id: 'google',
      group: 'found',
      label: 'Clear Google listing',
      status: hasNoindex ? 'fail' : title && description && h1 ? 'pass' : title ? 'warn' : 'fail',
      plain: hasNoindex
        ? 'Alert: this page has a “noindex” tag telling Google NOT to show it in search results.'
        : title && description && h1
          ? 'Google can read your page title, summary, and main headline.'
          : !title
            ? 'Your homepage is missing a page title, so Google has to guess what you do.'
            : !description
              ? 'Your site has a title, but no summary description for Google search results.'
              : 'Your homepage is missing a clear main headline for Google to read.',
      fix: hasNoindex
        ? 'Remove the accidental noindex setting immediately so Google can list your site.'
        : 'Write a clear page title and summary naming what you sell and the area you serve.',
    },
    {
      id: 'ai',
      group: 'found',
      label: 'Open to ChatGPT & AI search',
      status: blockedAi.length > 0 ? 'fail' : hasSchema && hasLlms ? 'pass' : hasSchema || hasLlms ? 'pass' : 'warn',
      plain:
        blockedAi.length > 0
          ? `Your site is blocking AI assistants (${blockedAi.slice(0, 3).join(', ')}) from reading it.`
          : hasSchema && hasLlms
            ? 'AI assistants can read your site, and you have both business info and an AI guide (llms.txt).'
            : hasSchema || hasLlms
              ? 'AI assistants can read your site and find structured info about your business.'
              : 'AI assistants can reach your site, but adding structured business info helps ChatGPT recommend you accurately.',
      fix:
        blockedAi.length > 0
          ? 'Unblock AI search crawlers in your site’s robots.txt so ChatGPT can recommend you.'
          : 'Add structured business info and a short AI summary file (llms.txt) so AI answers cite you.',
    },
    {
      id: 'sitemap',
      group: 'found',
      label: 'Site map for Google',
      status: hasSitemap ? 'pass' : 'warn',
      plain: hasSitemap
        ? 'Found a sitemap so Google can discover all of your service and product pages.'
        : 'No sitemap found at /sitemap.xml — Google may miss newer pages on your site.',
      fix: 'Add an automatic sitemap so every new service or product page gets found by Google.',
    },
    {
      id: 'share',
      group: 'found',
      label: 'Link preview when shared',
      status: ogTitle && ogImage ? 'pass' : ogTitle || ogImage ? 'warn' : 'fail',
      plain:
        ogTitle && ogImage
          ? 'When someone texts or shares your link, it shows a clean title and preview image.'
          : 'Missing a share title or preview image — your link looks bare when texted or shared on LinkedIn/Facebook.',
      fix: 'Add a clean social preview image and headline so referrals look sharp when people share your link.',
    },

    // Category 2: Turning visitors into calls & orders
    {
      id: 'contact',
      group: 'convert',
      label: 'Easy to reach you',
      status: hasPhoneLink && hasContactPath ? 'pass' : hasContact ? 'warn' : 'fail',
      plain:
        hasPhoneLink && hasContactPath
          ? 'Both a phone number and a clear contact or quote link were found on your homepage.'
          : hasContact
            ? 'Found one way to reach you, but having both a clickable phone number and a quote button brings more leads.'
            : 'Couldn’t spot a phone number or clear contact/quote link on your homepage.',
      fix: 'Put a clickable phone number and a clear “Get a quote” or “Book a call” button right near the top.',
    },
    {
      id: 'mobile',
      group: 'convert',
      label: 'Sized for phones',
      status: hasViewport ? 'pass' : 'fail',
      plain: hasViewport
        ? 'Your page scales properly for phone screens instead of shrinking a desktop page.'
        : 'Missing a mobile sizing tag, so your site likely looks tiny or hard to tap on phones.',
      fix: 'Update the layout for phones — most local buyers look you up on their phone first.',
    },
    {
      id: 'speed',
      group: 'convert',
      label: 'Speed & page weight',
      status: loadMs <= 1200 && htmlKb <= 250 ? 'pass' : loadMs <= 2600 ? 'warn' : 'fail',
      plain:
        loadMs <= 1200 && htmlKb <= 250
          ? `Your site answered quickly (${(loadMs / 1000).toFixed(2)}s, ${htmlKb} KB).`
          : loadMs > 1200
            ? `Your site took ${(loadMs / 1000).toFixed(1)}s just to start answering — slow pages lose phone visitors fast.`
            : `Your homepage code is quite heavy (${htmlKb} KB), which can slow down older phones.`,
      fix: 'Trim heavy plugins and oversized images so your site opens almost instantly on cellular data.',
    },
    {
      id: 'bloat',
      group: 'convert',
      label: 'Plugin & script bloat',
      status: externalScripts <= 12 ? 'pass' : externalScripts <= 24 ? 'warn' : 'fail',
      plain:
        externalScripts <= 12
          ? `Light footprint: ${externalScripts} external script${externalScripts === 1 ? '' : 's'} loading on your homepage.`
          : `${externalScripts} external scripts/plugins are loading on your homepage — extra add-ons slow down phones and cause random glitches.`,
      fix: 'Remove unused plugins and third-party widgets so your site loads faster and stays easier to maintain.',
    },

    // Category 3: Trust, tracking & accessibility
    {
      id: 'tracking',
      group: 'trust',
      label: 'Visitor & lead tracking',
      status: hasTracking ? 'pass' : 'warn',
      plain: hasTracking
        ? `Detected ${trackingTools.join(' + ')} so you can measure which pages bring in visits and inquiries.`
        : 'No analytics or visitor tracking detected — right now you can’t tell how many people visit or where calls come from.',
      fix: 'Set up clean analytics so you can see which Google searches and pages actually bring in leads.',
    },
    {
      id: 'security',
      group: 'trust',
      label: 'Safe padlock (HTTPS)',
      status: hasHttps ? 'pass' : 'fail',
      plain: hasHttps
        ? 'Your website uses a secure connection, so browsers won’t warn visitors away.'
        : 'Your site didn’t load over HTTPS, which causes browsers to show a “Not Secure” warning.',
      fix: 'Turn on HTTPS so customers and Google trust your site.',
    },
    {
      id: 'accessibility',
      group: 'trust',
      label: 'Image descriptions (ADA)',
      status: imgAlts.total === 0 || imgAlts.missing === 0 ? 'pass' : imgAlts.missing <= 2 ? 'warn' : 'fail',
      plain:
        imgAlts.total === 0
          ? 'No images checked on the homepage HTML.'
          : imgAlts.missing === 0
            ? `All ${imgAlts.total} homepage images have text descriptions (good for ADA accessibility & Google).`
            : `${imgAlts.missing} of ${imgAlts.total} homepage images are missing descriptions — important for California ADA compliance and Google.`,
      fix: 'Add clear alt descriptions to every image so screen readers and Google know what’s shown.',
    },
    {
      id: 'indexing',
      group: 'trust',
      label: 'Healthy page setup',
      status: !hasNoindex && /<html[^>]+lang=/i.test(html) ? 'pass' : hasNoindex ? 'fail' : 'warn',
      plain: hasNoindex
        ? 'Your page is flagged “noindex”, which hides it from Google.'
        : /<html[^>]+lang=/i.test(html)
          ? 'Page language and indexing settings look clean.'
          : 'Missing a page language tag, which helps screen readers and search engines read your site properly.',
      fix: 'Clean up your page’s basic HTML settings so browsers, screen readers, and Google read it cleanly.',
    },
  ];

  const passed = checks.filter((c) => c.status === 'pass').length;
  const topFixes = checks
    .filter((c) => c.status !== 'pass')
    .sort((a, b) => (a.status === 'fail' ? -1 : 1) - (b.status === 'fail' ? -1 : 1))
    .slice(0, 3)
    .map((c) => ({ label: c.label, fix: c.fix, status: c.status }));

  return NextResponse.json({
    url: finalUrl.href,
    host: finalUrl.hostname.replace(/^www\./, ''),
    loadMs,
    passed,
    total: checks.length,
    googlePreview: {
      title: title || `${finalUrl.hostname} (No title found)`,
      description: description || 'No summary description set — Google will pull random text from your page instead.',
    },
    checks,
    topFixes,
  });
}
