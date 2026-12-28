import type { Metadata } from 'next';
import ThaihausApp from '@/components/ThaihausApp';
import {
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  resolveSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import { ALL_STUDIO_FAQS, HOMEPAGE_FAQ_INDEXES } from '@/lib/seo-pages';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Thai Massage Dresden-Pieschen | Thaihausmassage' },
  description:
    'Traditionelle Thai-Massage in Dresden-Pieschen. Ganzkörpermassage, Sportmassage, Ölmassage und Rückenmassage ab 35 €. Jetzt online Termin buchen!',
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();
  const homeFaqs = HOMEPAGE_FAQ_INDEXES.map((idx) => ALL_STUDIO_FAQS[idx]);

  const localBusinessJson = serializeJsonLd(
    buildLocalBusinessJsonLd(settings, siteUrl)
  );
  const faqJson = serializeJsonLd(buildFaqJsonLd(settings, homeFaqs));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: localBusinessJson }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJson }}
      />
      <ThaihausApp initialSettings={settings} />
    </>
  );
}
