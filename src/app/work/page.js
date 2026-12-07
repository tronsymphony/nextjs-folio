import Footer from '../../components/footer';
import HomeFollow from '../../components/home-follow';
import JsonLd from '../../components/JsonLd';
import { WorkGrid } from '../../components/section/FeaturedProjects';
import { Accent } from '../../components/ui/Cta';
import { PageHero, WRAP } from '../../components/ui/Page';
import { publishedCaseStudies } from '../../data/caseStudies';
import { breadcrumbNode, graph, url } from '../../lib/schema';

export const metadata = {
  title: 'NetSuite Case Studies & Front-End Work',
  description:
    'Case studies from Casa Dev: a NetSuite-connected digital showroom for Total Warehouse, data platforms, and headless commerce builds.',
  alternates: { canonical: '/work/' },
};

export default function WorkPage() {
  const projects = publishedCaseStudies();
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ['Home', '/'],
            ['Work', '/work/'],
          ]),
          {
            '@type': 'CollectionPage',
            '@id': url('/work/#collection'),
            name: metadata.title,
            description: metadata.description,
            url: url('/work/'),
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: projects.map((cs, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: `${cs.client}: ${cs.title}`,
                url: url(`/work/${cs.slug}/`),
              })),
            },
          },
        )}
      />
      <HomeFollow />
      <div className="bg-canvas">
        <PageHero
          back={['/', 'Home']}
          eyebrow={`${projects.length} case studies`}
          title={<>Selected work, <Accent>start to finish.</Accent></>}
          lede="NetSuite-connected showrooms, public data platforms, and headless storefronts. Each case study covers the problem, the approach, and what was built."
        />
        <section className={`${WRAP} pb-28 md:pb-40`}>
          <div className="border-t border-line pt-14">
            <WorkGrid projects={projects} />
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
