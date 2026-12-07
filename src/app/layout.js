import './globals.css';

import { IBM_Plex_Mono, Manrope, Syne } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { PostHogProvider } from '../providers/providers';
import JsonLd from '../components/JsonLd';
import RevealObserver from '../components/ui/RevealObserver';
import { GA_ID, SITE_NAME, SITE_URL } from '../lib/site';
import { graph, organizationNode, personNode } from '../lib/schema';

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
    default: 'Casa Dev: AI Integrations, Data Products & Systems Integration',
    template: '%s | Casa Dev',
  },
  description:
    'AI assistants connected to your business tools, data turned into maps and pages people search for, and integrations that keep your systems in sync. From a Los Angeles engineer with 15 years of experience; it starts with a free call.',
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
        <JsonLd data={graph(organizationNode(), personNode())} />
        {/* Production builds only, so local runs stay out of the numbers */}
        {process.env.NODE_ENV === 'production' && <GoogleAnalytics gaId={GA_ID} />}
        <PostHogProvider>
          <main data-scroll-container>{children}</main>
        </PostHogProvider>
      </body>
    </html>
  );
}
