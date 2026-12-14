import HomeFollow from "../components/home-follow";
import Footer from "../components/footer";
import StoryHero from "../components/home-product/StoryHero";
import StoryTension from "../components/home-product/StoryTension";
import StoryChain from "../components/home-product/StoryChain";
import StoryWork from "../components/home-product/StoryWork";
import StoryClose from "../components/home-product/StoryClose";
import ClosingCall from "../components/ClosingCall";

// The homepage: a tight 5-chapter story built around "One senior builder vs. three disconnected agencies"
// (StoryHero -> StoryTension -> StoryChain -> StoryWork -> StoryClose -> ClosingCall).
// Deep links to all services, NetSuite guides, and free tools stay in the narrative, nav, and footer.

export default function Home() {
  return (
    <>
      <HomeFollow />
      <div className="bg-canvas">
        <StoryHero />
        <StoryTension />
        <StoryChain />
        <StoryWork />
        <StoryClose />
        <ClosingCall />
      </div>
      <Footer cta={false} />
    </>
  );
}

// The OG image comes from src/app/opengraph-image.jsx.
export const metadata = {
  title: {
    absolute: "NetSuite Integrations & Custom Software in LA | Casa Dev",
  },
  description:
    "Connect Shopify, EDI and customer portals to NetSuite with a Los Angeles engineer. Compare project costs, explore real builds or request a free 30-minute review.",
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
    title: "NetSuite Integrations & Custom Software in LA | Casa Dev",
    description:
      "Connect Shopify, EDI and customer portals to NetSuite with a Los Angeles engineer. Compare project costs, explore real builds or request a free 30-minute review.",
    url: "/",
    type: "website",
  },
};
