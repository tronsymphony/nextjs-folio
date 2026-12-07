import Footer from '../../components/footer';
import HomeFollow from '../../components/home-follow';
import JsonLd from '../../components/JsonLd';
import Pricing from '../../components/pricing';
import { OFFERS, formatUSD } from '../../lib/site';
import { appAuditServiceNode, auditServiceNode, breadcrumbNode, graph, seoAuditServiceNode } from '../../lib/schema';

const { audit, appAudit, seoAudit } = OFFERS;

export const metadata = {
  title: `Pricing: Free Review, Audits From ${formatUSD(Math.min(audit.price, appAudit.price, seoAudit.price))}`,
  description: `Free 30-min review, fixed-price audits (NetSuite ${formatUSD(audit.price)}, AI apps ${formatUSD(appAudit.price)}, SEO ${formatUSD(seoAudit.price)}), fixed-scope builds from ${formatUSD(OFFERS.implementationFrom)}, and monthly retainers.`,
  alternates: { canonical: '/pricing/' },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['Pricing', '/pricing/'],
          ]),
          auditServiceNode(),
          appAuditServiceNode(),
          seoAuditServiceNode(),
        )}
      />
      <HomeFollow />
      <Pricing />
      <Footer />
    </>
  );
}
