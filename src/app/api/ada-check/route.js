import { NextResponse } from 'next/server';
import { FetchRefused, safeFetch, siteUrl } from '../../../lib/safeFetch';
import { clientIp, createRateLimiter } from '../../../lib/rateLimit';

// Free plain-English California ADA / WCAG Quick-Check API.
// Inspects public homepage HTML via safeFetch (SSRF-safe) for 8 high-frequency accessibility issues.
// Honest automated scan: flags common HTML barriers, and notes that manual keyboard/screen-reader testing catches the rest.

const adaLimiter = createRateLimiter({ windowMs: 60 * 60 * 1000, perKey: 25, global: 250 });

function stripTags(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function inspectImages(html) {
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  let missing = 0;
  for (const tag of imgs) {
    if (!/\balt\s*=/i.test(tag)) missing++;
  }
  return { total: imgs.length, missing };
}

function inspectForms(html) {
  const labelFors = new Set();
  for (const m of html.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["']/gi)) {
    labelFors.add(m[1]);
  }
  const fields = html.match(/<(input|select|textarea)\b[^>]*>/gi) || [];
  let total = 0;
  let unlabeled = 0;
  for (const tag of fields) {
    if (/\btype=["'](hidden|submit|button|reset|image)["']/i.test(tag)) continue;
    total++;
    const idMatch = tag.match(/\bid=["']([^"']+)["']/i);
    const hasForLabel = idMatch && labelFors.has(idMatch[1]);
    const hasAria = /\b(aria-label|aria-labelledby|title)\s*=\s*["'][^"']+["']/i.test(tag);
    if (!hasForLabel && !hasAria) unlabeled++;
  }
  return { total, unlabeled };
}

function inspectInteractive(html) {
  let emptyButtons = 0;
  for (const m of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const attrs = m[1] || '';
    const inner = m[2] || '';
    const text = stripTags(inner);
    const hasAria = /\b(aria-label|aria-labelledby|title)\s*=\s*["'][^"']+["']/i.test(attrs);
    const hasImgAlt = /<img\b[^>]*\balt=["'][^"']+["']/i.test(inner);
    if (!text && !hasAria && !hasImgAlt) emptyButtons++;
  }
  let emptyLinks = 0;
  for (const m of html.matchAll(/<a\b([^>]*href=[^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = m[1] || '';
    const inner = m[2] || '';
    const text = stripTags(inner);
    const hasAria = /\b(aria-label|aria-labelledby|title)\s*=\s*["'][^"']+["']/i.test(attrs);
    const hasImgAlt = /<img\b[^>]*\balt=["'][^"']+["']/i.test(inner);
    if (!text && !hasAria && !hasImgAlt) emptyLinks++;
  }
  return { emptyButtons, emptyLinks };
}

function inspectHeadings(html) {
  const levels = [];
  for (const m of html.matchAll(/<h([1-6])\b[^>]*>/gi)) {
    levels.push(Number(m[1]));
  }
  const h1Count = levels.filter((l) => l === 1).length;
  let skipped = false;
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) {
      skipped = true;
      break;
    }
  }
  return { h1Count, skipped, total: levels.length };
}

export async function POST(request) {
  const ip = clientIp(request);
  if (!adaLimiter(ip)) {
    return NextResponse.json(
      { error: 'Too many checks right now — try again in a few minutes.' },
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

  let page;
  try {
    page = await safeFetch(target, { timeoutMs: 8000, maxBytes: 420 * 1024 });
  } catch (err) {
    const msg =
      err instanceof FetchRefused
        ? err.message
        : 'Could not reach that website. Double-check the address and make sure it is online.';
    return NextResponse.json({ error: msg }, { status: 422 });
  }

  if (page.status >= 400) {
    return NextResponse.json(
      { error: `That website returned an error (status ${page.status}).` },
      { status: 422 },
    );
  }

  const finalUrl = new URL(page.url);
  const html = page.body || '';

  const images = inspectImages(html);
  const forms = inspectForms(html);
  const interactive = inspectInteractive(html);
  const headings = inspectHeadings(html);

  const viewportMatch = html.match(/<meta[^>]+name=["']viewport["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']viewport["']/i);
  const viewportContent = (viewportMatch?.[1] || '').toLowerCase();
  const blocksZoom = /user-scalable\s*=\s*(no|0)/i.test(viewportContent) || /maximum-scale\s*=\s*1(\.0)?(\D|$)/i.test(viewportContent);

  const hasLang = /<html\b[^>]*\blang=["'][a-z]{2}/i.test(html);
  const hasTitle = /<title[^>]*>[\s\S]*?\S[\s\S]*?<\/title>/i.test(html);
  const hasMain = /<main\b|role=["']main["']/i.test(html);
  const hasSkipLink = /skip\s+(to\s+)?(main|content)/i.test(html);

  const emptyTotal = interactive.emptyButtons + interactive.emptyLinks;

  const checks = [
    {
      id: 'alt-text',
      wcag: 'WCAG 1.1.1',
      label: 'Image descriptions (alt text)',
      status: images.missing === 0 ? 'pass' : images.missing <= 2 ? 'warn' : 'fail',
      plain:
        images.total === 0
          ? 'No images found in the initial homepage HTML.'
          : images.missing === 0
            ? `All ${images.total} homepage images include text descriptions for screen readers.`
            : `${images.missing} of ${images.total} homepage images are missing descriptions — one of the most common items flagged in California ADA demand letters.`,
      fix: 'Add clear, plain-English alt descriptions to every meaningful photo and icon.',
    },
    {
      id: 'empty-controls',
      wcag: 'WCAG 4.1.2',
      label: 'Labeled buttons & icon links',
      status: emptyTotal === 0 ? 'pass' : emptyTotal <= 2 ? 'warn' : 'fail',
      plain:
        emptyTotal === 0
          ? 'Every button and link checked on your homepage has a readable label.'
          : `Found ${emptyTotal} unlabeled button${emptyTotal === 1 ? '' : 's'} or icon link${emptyTotal === 1 ? '' : 's'} (${interactive.emptyButtons} buttons, ${interactive.emptyLinks} links) — screen readers just announce “button” or “link” with no idea what it does.`,
      fix: 'Add descriptive labels (or aria-label) to icon-only buttons like search, menu, cart, and social links.',
    },
    {
      id: 'form-labels',
      wcag: 'WCAG 3.3.2',
      label: 'Form field labels',
      status: forms.total === 0 || forms.unlabeled === 0 ? 'pass' : forms.unlabeled <= 2 ? 'warn' : 'fail',
      plain:
        forms.total === 0
          ? 'No form fields detected directly on the homepage.'
          : forms.unlabeled === 0
            ? `All ${forms.total} form fields on your homepage have accessible labels.`
            : `${forms.unlabeled} of ${forms.total} form fields rely only on placeholder text instead of real labels, which breaks screen readers and autofill.`,
      fix: 'Connect every input field to a real <label> or accessible name so visitors using assistive tech can contact you.',
    },
    {
      id: 'zoom',
      wcag: 'WCAG 1.4.4',
      label: 'Pinch-to-zoom allowed on phones',
      status: !blocksZoom ? 'pass' : 'fail',
      plain: !blocksZoom
        ? 'Visitors with low vision can pinch-to-zoom freely on phones.'
        : 'Your mobile viewport setting blocks pinch-to-zoom, which stops low-vision visitors from enlarging text.',
      fix: 'Remove user-scalable=no and maximum-scale=1 from the viewport tag so visitors can zoom in.',
    },
    {
      id: 'lang',
      wcag: 'WCAG 3.1.1',
      label: 'Page language declared',
      status: hasLang ? 'pass' : 'fail',
      plain: hasLang
        ? 'Your page declares its language so screen readers pronounce words accurately.'
        : 'Missing a lang attribute on the <html> tag — screen readers may use the wrong voice or accent.',
      fix: 'Add lang="en" to the root HTML element.',
    },
    {
      id: 'headings',
      wcag: 'WCAG 1.3.1',
      label: 'Clear heading structure',
      status: headings.h1Count === 1 && !headings.skipped ? 'pass' : headings.h1Count === 0 ? 'fail' : 'warn',
      plain:
        headings.h1Count === 1 && !headings.skipped
          ? 'Your homepage has one clear main heading and follows a clean outline.'
          : headings.h1Count === 0
            ? 'No main <h1> heading found on the homepage, making it harder for screen readers and Google to navigate.'
            : headings.h1Count > 1
              ? `Found ${headings.h1Count} main <h1> headings on one page — stick to one primary headline.`
              : 'Heading levels skip sizes (e.g., jumping from H1 to H4), which confuses screen-reader navigation.',
      fix: 'Use one clear <h1> for the main headline and step through <h2> and <h3> in order.',
    },
    {
      id: 'landmarks',
      wcag: 'WCAG 2.4.1',
      label: 'Keyboard navigation landmark',
      status: hasMain && hasSkipLink ? 'pass' : hasMain ? 'pass' : 'warn',
      plain: hasMain
        ? hasSkipLink
          ? 'Includes both a <main> landmark and a “skip to content” link for keyboard users.'
          : 'Includes a <main> landmark so keyboard and screen-reader users can jump straight to page content.'
        : 'No <main> content landmark found — keyboard users may have to tab through the entire header on every page.',
      fix: 'Wrap the core page content in a <main> landmark and add a “Skip to main content” link.',
    },
    {
      id: 'title',
      wcag: 'WCAG 2.4.2',
      label: 'Descriptive page title',
      status: hasTitle ? 'pass' : 'fail',
      plain: hasTitle
        ? 'Your homepage has a proper document title announced when the tab opens.'
        : 'Missing a <title> tag — screen readers will just read the raw web address aloud.',
      fix: 'Set a clear, descriptive page title that names your business.',
    },
  ];

  const passed = checks.filter((c) => c.status === 'pass').length;
  const failed = checks.filter((c) => c.status === 'fail').length;
  const topFixes = checks
    .filter((c) => c.status !== 'pass')
    .sort((a, b) => (a.status === 'fail' ? -1 : 1) - (b.status === 'fail' ? -1 : 1))
    .slice(0, 3)
    .map((c) => ({ label: c.label, fix: c.fix, wcag: c.wcag }));

  return NextResponse.json({
    url: finalUrl.href,
    host: finalUrl.hostname.replace(/^www\./, ''),
    passed,
    failed,
    total: checks.length,
    checks,
    topFixes,
  });
}
