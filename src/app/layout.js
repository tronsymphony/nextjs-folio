import './globals.css';
import ConversionEvents from '../components/ConversionEvents';

import { IBM_Plex_Mono, Manrope, Syne } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { PostHogProvider } from '../providers/providers';
import JsonLd from '../components/JsonLd';
import RevealObserver from '../components/ui/RevealObserver';
import { GA_ID, SITE_NAME, SITE_URL } from '../lib/site';
import { graph, organizationNode, personNode, websiteNode } from '../lib/schema';

const body = Manrope({ subsets: ['latin'], variable: '--font-body' });
const heading = Syne({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-heading' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-label' });

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Casa Dev: Websites, NetSuite & AI Integrations (LA)',
    template: '%s | Casa Dev',
  },
  description:
    'Websites, NetSuite integrations, AI tools, and technical SEO from a Los Angeles engineer with 15 years of experience. Free 30-min call.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} ${mono.variable}`}>
      <body className="font-sans bg-canvas text-ink">
        <RevealObserver />
        <JsonLd data={graph(websiteNode(), organizationNode(), personNode())} />
        {/* Production builds only, so local runs stay out of the numbers */}
        {process.env.NODE_ENV === 'production' && <GoogleAnalytics gaId={GA_ID} />}
        <ConversionEvents />
        <PostHogProvider>
          <main data-scroll-container>{children}</main>
        </PostHogProvider>
      </body>
    </html>
  );
}
