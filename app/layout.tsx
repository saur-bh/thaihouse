import type { Metadata } from 'next';
import { Cormorant_Garamond, Lato } from 'next/font/google';
import { HERO_IMAGE } from '@/lib/data';
import { resolveSiteUrl } from '@/lib/seo';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

const siteUrl = resolveSiteUrl();
const pageTitle = 'Thaihausmassage Dresden-Pieschen – Thai-Massage & Ölmassage';
const pageDescription =
  'Authentische Thai-Massage & warme Ölmassage in Dresden-Pieschen (Bürgerstraße 33). Nahe Mickten, Neustadt & Rathaus Pieschen. Termin anfragen!';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    'Thai Massage Dresden Pieschen',
    'Traditionelle Thaimassage Bürgerstraße Dresden',
    'Thaimassage Dresden 01127',
    'Thai Massage Dresden Mickten',
    'Thai Massage Dresden Neustadt',
    'Thai Massage Dresden Trachenberge',
    'Thai Massage Dresden Kaditz',
    'Massage Leipziger Straße Dresden',
    'Massage Oschatzer Straße Rathaus Pieschen',
    'Aromaölmassage Dresden Pieschen',
    'Warme Ölmassage Dresden',
    'Rücken und Nackenmassage Dresden Pieschen',
    'Paarmassage Dresden Pieschen',
    'Thaimassage Gutschein Dresden',
    'Seriöse Thaimassage ohne Erotik Dresden',
    'Thai Hause Massage Dresden',
  ],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: 'website',
    url: '/',
    siteName: 'Thaihausmassage Dresden',
    locale: 'de_DE',
    alternateLocale: ['en_US', 'th_TH', 'cs_CZ'],
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 900,
        alt: 'Thaihausmassage Dresden-Pieschen — ruhiges Massagestudio in der Bürgerstraße 33',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [HERO_IMAGE],
  },
  other: {
    'geo.region': 'DE-SN',
    'geo.placename': 'Dresden-Pieschen',
    'geo.position': '51.07679;13.72573',
    ICBM: '51.07679, 13.72573',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`${cormorantGaramond.variable} ${lato.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-warm-alabaster-cream text-on-warm-alabaster-cream font-body antialiased selection:bg-soft-olive-sage selection:text-deep-dark-olive"
      >
        {children}
      </body>
    </html>
  );
}
