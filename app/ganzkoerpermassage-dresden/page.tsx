import type { Metadata } from 'next';
import ServicePageView from '@/components/ServicePageView';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  resolveSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import { getServicePageBySlug } from '@/lib/seo-pages';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

const PAGE = getServicePageBySlug('ganzkoerpermassage-dresden')!;

export const metadata: Metadata = {
  title: PAGE.metaTitle,
  description: PAGE.metaDescription,
  alternates: { canonical: `/${PAGE.slug}` },
  openGraph: {
    title: `${PAGE.metaTitle} | Thaihausmassage Dresden`,
    description: PAGE.metaDescription,
    url: `/${PAGE.slug}`,
    images: [{ url: PAGE.heroImage, alt: PAGE.heroImageAlt }],
  },
};

export default async function GanzkoerpermassagePage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildServiceJsonLd(PAGE, settings, siteUrl)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbJsonLd(
              [
                { name: 'Startseite', path: '/' },
                { name: 'Massagen & Preise', path: '/preise' },
                { name: PAGE.shortLabel, path: `/${PAGE.slug}` },
              ],
              siteUrl
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(settings, PAGE.faqs)),
        }}
      />
      <ServicePageView page={PAGE} settings={settings} />
    </>
  );
}
