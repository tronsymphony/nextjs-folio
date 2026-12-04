import HomeFollow from "../components/home-follow";
import Footer from "../components/footer";
import ProductHero from "../components/home-product/ProductHero";
import { Pillars } from "../components/home-product/ProductSections";
import { FreeToUse, Work } from "../components/home-product/ProductWork";
import Marketing from "../components/home-product/Marketing";
import Local from "../components/home-product/Local";
import Month from "../components/home-product/Month";
import { Closing, Questions, Start } from "../components/home-product/ProductProof";

// The homepage (2026-12-03, from /lab/home/product/): design, marketing and development for businesses that sell
// online. The old studio homepage (components/home-main.jsx) is still used by the /lab/home pages.
// Title broadened the same day: the homepage had 2 search impressions in the 4 weeks to 2026-12-01 (both "casa dev"),
// so its title protected no rankings; the NetSuite pages that get impressions keep theirs.
// Made local the same day (Los Angeles and Southern California): none of the site's 246 queries in the 90 days to
// 2026-12-01 named a place, so no ranking depended on the old wording.

export default function Home() {
  return (
    <>
      <HomeFollow />
      <main className="bg-canvas">
        <ProductHero />
        <Month />
        <Pillars />
        <Local />
        <Work />
        <Marketing />
        <FreeToUse />
        <Start />
        <Questions />
        <Closing />
      </main>
      <Footer cta={false} />
    </>
  );
}

// The OG image comes from src/app/opengraph-image.jsx.
export const metadata = {
  title: {
    absolute: "Web Design, Marketing & NetSuite Development in Los Angeles | Casa Dev",
  },
  description:
    "Your developer, designer and marketer without three full-time hires: your website, marketing, NetSuite integrations and apps built with AI, connected and looked after monthly. Los Angeles and Southern California, 15 years of experience. It starts with a free call.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Your developer, designer and marketer, without three full-time hires.",
    description:
      "Websites, marketing, apps and NetSuite integrations designed, connected and kept running by one person in Los Angeles. It starts with a free call.",
    url: "/",
    type: "website",
  },
};
