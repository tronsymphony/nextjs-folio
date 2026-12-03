import HomeFollow from "../components/home-follow";
import HomeMain from "../components/home-main";
import Footer from "../components/footer";

export default function Home() {
  return (
    <>
      <HomeFollow></HomeFollow>
      <HomeMain></HomeMain>
      <Footer></Footer>
    </>
  );
}

// The OG image comes from src/app/opengraph-image.jsx.
export const metadata = {
  title: {
    absolute: "Casa Dev: NetSuite Integrations, Order Automation & AI",
  },
  description:
    "NetSuite connected to Shopify, BigCommerce, Salesforce, HubSpot and EDI partners; emailed purchase orders entered by AI; equipment rental on NetSuite. From a Los Angeles engineer with 15 years of experience; it starts with a free call.",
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
    title: "Every order entered once",
    description:
      "NetSuite integrations, order-entry automation and rental on NetSuite for businesses that move goods, from one senior engineer. It starts with a free call.",
    url: "/",
    type: "website",
  },
};
