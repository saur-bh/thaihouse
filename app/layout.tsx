import type { Metadata } from 'next';
import { Cormorant_Garamond, Lato } from 'next/font/google';
import { HERO_IMAGE } from '@/lib/data';
import { isPreviewDeployment, resolveSiteUrl } from '@/lib/seo';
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
const isPreview = isPreviewDeployment();
const pageTitle = 'Thai Massage Dresden-Pieschen | Thaihausmassage';
const pageDescription =
  'Traditionelle Thai-Massage in Dresden-Pieschen. Ganzkörpermassage, Sportmassage, Ölmassage und Rückenmassage ab 35 €. Jetzt online Termin buchen!';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: '%s | Thaihausmassage Dresden',
  },
  description: pageDescription,
  keywords: [
    'Thai Massage Dresden',
    'Thai Massage Dresden Pieschen',
    'Traditionelle Thaimassage Bürgerstraße Dresden',
    'Ganzkörpermassage Dresden',
    'Sportmassage Dresden',
    'Ölmassage Dresden',
    'Rückenmassage Dresden',
    'Nackenmassage Dresden',
    'Paarmassage Dresden',
    'Massage Gutschein Dresden',
    'Thai Massage Dresden Mickten',
    'Thai Massage Dresden Neustadt',
    'Massage Pieschen 01127',
  ],
  robots: isPreview
    ? {
        index: false,
        follow: false,
      }
    : {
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
    url: siteUrl,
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
