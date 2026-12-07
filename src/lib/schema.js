import { OFFERS, PERSON, SITE_NAME, SITE_URL } from './site';

// Builders for JSON-LD nodes. Keep every entity fact here so there is exactly
// one place to correct it. Only real, verifiable facts belong in these nodes.

export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const url = (path = '/') => `${SITE_URL}${path}`;

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: url('/'),
    name: SITE_NAME,
    inLanguage: 'en-US',
    publisher: { '@id': ORG_ID },
  };
}

export function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON.name,
    jobTitle: PERSON.jobTitle,
    url: url('/about/'),
    worksFor: { '@id': ORG_ID },
    knowsAbout: PERSON.knowsAbout,
    sameAs: [PERSON.linkedin, PERSON.github],
  };
}

export function organizationNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: url('/images/casa-dev-logo.svg'),
    description:
      'Los Angeles software engineering studio with 15 years of experience: websites and live inventory showrooms, technical SEO and AI search optimization, AI integrations and custom MCP servers, interactive data products and maps, and Oracle NetSuite, CRM, and EDI integrations.',
    founder: { '@id': PERSON_ID },
    telephone: PERSON.telephone,
    areaServed: [
      { '@type': 'City', name: 'Los Angeles', containedInPlace: { '@type': 'State', name: 'California' } },
      ...['Los Angeles', 'Orange', 'Ventura', 'Riverside', 'San Bernardino', 'San Diego', 'Santa Barbara'].map((c) => ({
        '@type': 'AdministrativeArea',
        name: `${c} County`,
        containedInPlace: { '@type': 'State', name: 'California' },
      })),
      { '@type': 'State', name: 'California' },
      { '@type': 'Country', name: 'United States' },
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA', addressCountry: 'US' },
    sameAs: [PERSON.linkedin, PERSON.github],
  };
}

export function auditServiceNode() {
  const { audit } = OFFERS;
  const node = {
    '@type': 'Service',
    '@id': url('/netsuite-audit/#service'),
    name: audit.name,
    serviceType: 'NetSuite integration assessment',
    provider: { '@id': ORG_ID },
    url: url('/netsuite-audit/'),
    description: `A fixed-scope, ${audit.durationDays}-business-day review of how Oracle NetSuite connects to your storefront, portals, and third-party systems, delivered as a written findings report with a prioritized remediation plan.`,
  };
  if (audit.price) {
    node.offers = {
      '@type': 'Offer',
      price: audit.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: url('/netsuite-audit/'),
    };
  }
  return node;
}

export function appAuditServiceNode() {
  const { appAudit } = OFFERS;
  const node = {
    '@type': 'Service',
    '@id': url('/ai-app-audit/#service'),
    name: appAudit.name,
    serviceType: 'Security and production-readiness review',
    provider: { '@id': ORG_ID },
    url: url('/ai-app-audit/'),
    description: `A fixed-scope, ${appAudit.durationDays}-business-day security and production-readiness review of an app built with AI coding tools, delivered as a written findings report with a prioritized fix plan.`,
  };
  if (appAudit.price) {
    node.offers = {
      '@type': 'Offer',
      price: appAudit.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: url('/ai-app-audit/'),
    };
  }
  return node;
}

export function seoAuditServiceNode() {
  const { seoAudit } = OFFERS;
  const node = {
    '@type': 'Service',
    '@id': url('/seo/technical-seo-audit/#service'),
    name: seoAudit.name,
    serviceType: 'Technical SEO and AI search audit',
    provider: { '@id': ORG_ID },
    url: url('/seo/technical-seo-audit/'),
    description:
      'A fixed-scope review of crawling, indexing, rendering, structured data, sitemaps, speed, and AI crawler access, traced to code with a ranked fix list.',
  };
  if (seoAudit.price) {
    node.offers = {
      '@type': 'Offer',
      price: seoAudit.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: url('/seo/technical-seo-audit/'),
    };
  }
  return node;
}

export function webAppNode({ path, name, description, applicationCategory = 'BusinessApplication' }) {
  return {
    '@type': 'WebApplication',
    '@id': url(`${path}#app`),
    name,
    description,
    url: url(path),
    applicationCategory,
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'USD',
    },
    provider: { '@id': ORG_ID },
  };
}

export function breadcrumbNode(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: url(path),
    })),
  };
}

export function faqNode(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function graph(...nodes) {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
}

export function caseStudyNode(cs) {
  return {
    '@type': 'Article',
    '@id': url(`/work/${cs.slug}/#article`),
    headline: cs.title,
    description: cs.summary,
    url: url(`/work/${cs.slug}/`),
    image: url(cs.heroImage),
    datePublished: cs.publishedAt,
    dateModified: cs.updatedAt,
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
    about: { '@type': 'Organization', name: cs.client },
    mentions: cs.integrations.map((name) => ({ '@type': 'SoftwareApplication', name })),
  };
}
