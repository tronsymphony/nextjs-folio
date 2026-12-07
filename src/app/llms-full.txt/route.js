import { publishedCaseStudies } from '../../data/caseStudies';
import { publishedTopics } from '../../data/netsuiteTopics';
import { publishedGuides } from '../../data/appAuditGuides';
import { ediDocuments, ediSlug } from '../../data/ediDocuments';
import { INDUSTRIES } from '../../data/industries';
import { OFFERS, PERSON, SITE_NAME, SITE_URL, formatUSD } from '../../lib/site';

// Expanded plain-text reference for LLM ingestion (llmstxt.org convention).
// Built from the same site data modules as the pages and /llms.txt so it never drifts.
export const dynamic = 'force-static';

export function GET() {
  const { audit, appAudit, seoAudit, implementationFrom, retainerFrom } = OFFERS;
  const price = (n, suffix = '') => (n ? `${formatUSD(n)}${suffix}` : 'quoted on request');

  const lines = [
    `# ${SITE_NAME} — Full Site Reference`,
    '',
    `> ${SITE_NAME} is a ${PERSON.location}-based software engineering studio with ${PERSON.yearsExperience} years of experience. It builds websites, live inventory showrooms, interactive data products and maps, technical SEO & AI search foundations, custom AI integrations (MCP servers, document & order automation), and Oracle NetSuite / ERP / CRM / EDI integrations.`,
    '',
    `Website: ${SITE_URL}/`,
    `Summary index: ${SITE_URL}/llms.txt`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `Location: ${PERSON.location} (serving Los Angeles, Orange County, Long Beach, Inland Empire, California, and nationwide US clients)`,
    `Phone: ${PERSON.telephone}`,
    `LinkedIn: ${PERSON.linkedin}`,
    `GitHub: ${PERSON.github}`,
    `Core expertise: ${PERSON.knowsAbout.join(', ')}`,
    '',
    '## Pricing & Engagement Ladder',
    '',
    `- Free 30-minute review (${SITE_URL}/call/): initial walkthrough of your site, integration, or AI workflow with no obligation.`,
    `- ${audit.name} (${SITE_URL}/netsuite-audit/): ${price(audit.price)}, fixed-scope ${audit.durationDays}-business-day review of every system connected to NetSuite, delivered as a written findings report and prioritized remediation plan.${audit.creditedOnProceed ? ' Credited toward implementation.' : ''}`,
    `- ${appAudit.name} (${SITE_URL}/ai-app-audit/): ${price(appAudit.price)}, fixed-scope ${appAudit.durationDays}-business-day security and production-readiness review of apps built with AI coding tools (Lovable, Bolt, Cursor, Replit, v0, Claude Code).${appAudit.creditedOnProceed ? ' Credited toward fixes.' : ''}`,
    `- ${seoAudit.name} (${SITE_URL}/seo/technical-seo-audit/): ${price(seoAudit.price)}, fixed-scope review of crawling, indexing, rendering, structured data, sitemaps, speed, and AI crawler access, traced to code with a ranked fix list.`,
    `- Fixed-scope implementation (${SITE_URL}/pricing/): starts from ${price(implementationFrom)} for websites, showrooms, AI workflows, and NetSuite integrations.`,
    `- Monthly retainer (${SITE_URL}/pricing/): starts from ${price(retainerFrom, ' per month')} for ongoing engineering, SEO, and integration support.`,
    '',
    '## Core Services',
    '',
    `### AI Integration & Custom MCP Servers`,
    `- AI for business hub: ${SITE_URL}/ai/`,
    `- AI integration: ${SITE_URL}/ai-integration/ — Connects ChatGPT, Claude, and AI agents to Shopify, HubSpot, QuickBooks, NetSuite, or internal databases via MCP or APIs, scoped strictly to permitted data and actions.`,
    `- MCP server development: ${SITE_URL}/mcp-server-development/ — Custom Model Context Protocol servers with job-specific tools, read-only-first rollout, and per-user permissions.`,
    `- AI document processing: ${SITE_URL}/ai-document-processing/ — Reads emailed purchase orders, invoices, and forms with AI, validates every field against business systems in deterministic code, and saves drafts for human approval.`,
    `- Sales order automation: ${SITE_URL}/sales-order-automation/ — Converts emailed, EDI, storefront, or portal purchase orders into checked sales orders in NetSuite, QuickBooks, or Shopify (verifying duplicates, customer, SKU, price, unit, ship-to, credit, and stock). Worked example: ${SITE_URL}/sales-order-automation/example/.`,
    '',
    `### Systems Integration, NetSuite & EDI`,
    `- API integration services: ${SITE_URL}/api-integration-services/ — Custom integrations between stores, CRMs, ERPs, 3PLs, and EDI partners with retries, logs, and alerts. Client owns the code and mappings.`,
    `- NetSuite overview: ${SITE_URL}/netsuite/ — Choosing between connectors, middleware, and custom SuiteScript/SuiteQL/RESTlet integrations, portals, and storefronts.`,
    `- Material handling & logistics on NetSuite: ${SITE_URL}/netsuite/material-handling/ — Equipment dealer showrooms, rental engines, and industrial distribution platforms.`,
    `- EDI transaction sets reference: ${SITE_URL}/edi/`,
    '',
    `### SEO, AI Search & Data Products`,
    `- SEO & AI search: ${SITE_URL}/seo/ — Technical SEO, AI search optimization, programmatic/data-driven pages, content planned from Google Search Console and Semrush, and lead capture implemented directly in code.`,
    `- AI search optimization: ${SITE_URL}/seo/ai-search-optimization/ — Getting cited in ChatGPT, Claude, Perplexity, and Google AI Overviews via crawler access, server-rendered HTML, structured data, and answer-first pages.`,
    `- Data products and maps: ${SITE_URL}/data-products/ — Turning public records or internal datasets into fast interactive maps, searchable pages, and data studies (proof: Safe Streets Map).`,
    '',
    '## Industries Served',
    '',
    ...INDUSTRIES.flatMap((ind) => [
      `### ${ind.shortName} (${SITE_URL}/industries/${ind.slug}/)`,
      `${ind.headline} — ${ind.subhead}`,
      `Region: ${ind.regionNote}`,
      `Key deliverables:`,
      ...ind.deliverables.map((d) => `- ${d}`),
      '',
    ]),
    '## Case Studies',
    '',
    ...publishedCaseStudies().flatMap((cs) => [
      `### ${cs.client}: ${cs.title} (${SITE_URL}/work/${cs.slug}/)`,
      cs.summary,
      ...(cs.integrations?.length ? [`Systems / Stack: ${cs.integrations.join(', ')}`] : []),
      '',
    ]),
    '## Free Tools & Checklists',
    '',
    `- AI Tools for Business Directory (${SITE_URL}/ai/tools/): curated plain-English guide to business AI tools grouped by job.`,
    `- llms.txt Checker & Generator (${SITE_URL}/tools/llms-txt-checker/): validates llms.txt against llmstxt.org, checks AI crawler access in robots.txt, and drafts llms.txt from a sitemap.`,
    `- California ADA Website Quick-Check (${SITE_URL}/tools/ada-quick-check/): checks 8 common ADA / WCAG 2.1 barriers in plain English with no sign-up.`,
    `- NetSuite Integration Cost Estimator (${SITE_URL}/tools/netsuite-integration-estimator/): estimates scope, risks, and cost range for a NetSuite integration.`,
    `- NetSuite Integration Readiness Checklist (${SITE_URL}/netsuite/integration-readiness-checklist/): pre-integration verification checklist.`,
    `- Sales Order Automation Worked Example (${SITE_URL}/sales-order-automation/example/): 3 sample PDFs traced through automated checking and NetSuite CSV export.`,
    `- What is llms.txt? (${SITE_URL}/seo/llms-txt/): guide to adding llms.txt in Next.js or WordPress.`,
    '',
    '## NetSuite Technical Guides',
    '',
    ...publishedTopics().map((t) => `- ${t.h1} (${SITE_URL}/netsuite/${t.slug}/): ${t.lede}`),
    '',
    '## AI-Built App Security & Audit Guides',
    '',
    ...publishedGuides().map((g) => `- ${g.h1} (${SITE_URL}/ai-app-audit/${g.slug}/): ${g.lede}`),
    '',
    '## EDI X12 Reference',
    '',
    ...ediDocuments.map((d) => `- EDI ${d.code} ${d.name} (${SITE_URL}/edi/${ediSlug(d.code)}/): ${d.summary}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
