// About Page
import Footer from "../../components/footer";
import HomeFollow from "../../components/home-follow";
import JsonLd from "../../components/JsonLd";
import About from "../../components/about";
import { ORG_ID, breadcrumbNode, graph, url } from "../../lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode([
            ["Home", "/"],
            ["About", "/about/"],
          ]),
          {
            "@type": "AboutPage",
            "@id": url("/about/#page"),
            url: url("/about/"),
            name: metadata.title,
            description: metadata.description,
            mainEntity: { "@id": ORG_ID },
          },
        )}
      />
      <HomeFollow />
      <About />
      <Footer />
    </>
  );
}

export const metadata = {
  alternates: {
    canonical: "/about/",
  },
  title: "About: NetSuite, AI & Front-End Engineering",
  description:
    "Los Angeles software engineering studio (15 years experience): Oracle NetSuite integrations, AI tools, Next.js storefronts, maps & technical SEO.",
};