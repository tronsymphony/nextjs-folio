import Footer from '../../components/footer';
import HomeFollow from '../../components/home-follow';
import JsonLd from '../../components/JsonLd';
import Services from '../../components/services';
import { breadcrumbNode, graph } from '../../lib/schema';

export const metadata = {
  title: 'Services: NetSuite, AI, SEO & Web Engineering',
  description:
    'Oracle NetSuite integrations and portals, $395 AI-built app & technical SEO audits, custom Next.js/React apps, maps, and order automation.',
  alternates: { canonical: '/services/' },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['Services', '/services/'],
          ]),
        )}
      />
      <HomeFollow />
      <Services />
      <Footer />
    </>
  );
}
