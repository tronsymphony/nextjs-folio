import HomeFollow from '../../../../components/home-follow';
import Footer from '../../../../components/footer';
import ProductHero from '../../../../components/home-product/ProductHero';
import { Pillars } from '../../../../components/home-product/ProductSections';
import { Closing, Questions, Start } from '../../../../components/home-product/ProductProof';
import { FreeToUse, Work } from '../../../../components/home-product/ProductWork';

// A product-style homepage to compare with the live one (asked 2026-12-03: the site "feels old"). Broadened the same
// day from NetSuite-only to design, marketing and development for businesses that sell online. The work in the hero,
// one sans-serif, plain section titles; no numbered sections, marquee, serif accent words or word reveals.
// Same navigation and footer as the live site. Not linked, not in the sitemap, kept out of search.

export const metadata = {
  title: 'Lab: product homepage',
  robots: { index: false, follow: false },
};

export default function LabProductHome() {
  return (
    <>
      <HomeFollow />
      <main className="bg-canvas">
        <ProductHero />
        <Pillars />
        <Work />
        <FreeToUse />
        <Start />
        <Questions />
        <Closing />
      </main>
      <Footer cta={false} />
    </>
  );
}
