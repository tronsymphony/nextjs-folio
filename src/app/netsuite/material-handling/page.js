import HomeFollow from '../../../components/home-follow';
import Footer from '../../../components/footer';
import JsonLd from '../../../components/JsonLd';
import IndustrialLogisticsService from '../../../components/IndustrialLogisticsService';
import { ORG_ID, breadcrumbNode, graph, url } from '../../../lib/schema';

export const metadata = {
  title: 'NetSuite Dealer Portals for Material Handling',
  description:
    'Connect NetSuite inventory to a searchable equipment showroom. Help forklift buyers find a unit, check availability and request a quote from your sales team.',
  keywords: [
    'Material Handling web development',
    'NetSuite ERP portal developer',
    'CoStar lead automation',
    'Forklift equipment rental portal',
    'Industrial B2B ecommerce',
    'Warehouse logistics software integration',
    'Custom RFQ quote builder',
  ],
  alternates: {
    canonical: '/netsuite/material-handling/',
  },
  openGraph: {
    title: 'NetSuite Portals & Integrations for Material Handling & Logistics',
    description:
      'Turn commercial real estate expansion signals into high-ticket equipment deals. Custom NetSuite integrations and B2B portals for industrial leaders.',
    url: '/netsuite/material-handling/',
    siteName: 'Casa Dev',
    type: 'website',
  },
};

export default function IndustrialLogisticsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['NetSuite', '/netsuite/'],
            ['Material Handling & Logistics', '/netsuite/material-handling/'],
          ]),
          {
            '@type': 'Service',
            '@id': url('/netsuite/material-handling/#service'),
            name: metadata.title,
            serviceType: 'NetSuite ERP portal and integration development',
            description: metadata.description,
            url: url('/netsuite/material-handling/'),
            provider: { '@id': ORG_ID },
          },
        )}
      />
      <HomeFollow />
      <IndustrialLogisticsService />
      <Footer />
    </>
  );
}
