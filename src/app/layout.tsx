import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Alegreya_Sans_SC } from 'next/font/google';
import { content } from '@/content/invitation';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--f-serif',
  display: 'swap',
});
const sans = Alegreya_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--f-sans',
  display: 'swap',
});

// Absolute URL is needed for the WhatsApp preview image. Vercel provides these at build time;
// set NEXT_PUBLIC_SITE_URL to use a custom domain.
const host = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = host ? (host.startsWith('http') ? host : `https://${host}`) : 'http://localhost:3000';

const { title, description, siteName } = content.seo;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    type: 'website',
    title,
    description,
    siteName,
    locale: 'en_IN',
    url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#3A1010',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
