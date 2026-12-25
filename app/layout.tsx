import type { Metadata } from 'next';
import { Cormorant_Garamond, Lato } from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'Thaihausmassage Dresden — Ruhe & echte Entspannung',
  description:
    'Authentische Thai-Massage, warme Ölmassagen und wohltuende Entspannung in Dresden-Pieschen (Bürgerstraße 33).',
  openGraph: {
    title: 'Thaihausmassage Dresden — Ruhe & echte Entspannung',
    description:
      'Authentische Thai-Massage, warme Ölmassagen und wohltuende Entspannung in Dresden-Pieschen (Bürgerstraße 33).',
    type: 'website',
    locale: 'de_DE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thaihausmassage Dresden — Ruhe & echte Entspannung',
    description:
      'Authentische Thai-Massage, warme Ölmassagen und wohltuende Entspannung in Dresden-Pieschen (Bürgerstraße 33).',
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
