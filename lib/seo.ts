import type { StudioSettings } from './site-settings';
import { HERO_IMAGE, MASSAGE_SERVICES, STUDIO_CONTACT } from './data';
import { ALL_STUDIO_FAQS, type FaqItem, type ServicePageConfig } from './seo-pages';
import { TRANSLATIONS } from './translations';

export const DEFAULT_SITE_URL = 'https://thaihausmassage.com';

export function resolveSiteUrl(): string {
  const envUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    ''
  ).trim();
  if (envUrl) {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fallback to default production domain.
    }
  }
  return DEFAULT_SITE_URL;
}

export function isPreviewDeployment(): boolean {
  return process.env.VERCEL_ENV === 'preview';
}

export const LOCAL_AREA_COPY = {
  de: {
    heading: 'Anfahrt & Nachbarschaft in Dresden-Pieschen',
    neighborhoods:
      'Direkt an der Bürgerstraße — schnell erreichbar aus Pieschen, Mickten, Neustadt, Leipziger Vorstadt, Trachenberge & Kaditz.',
    transit:
      'Tram 13 (Bürgerstraße) · Tram 4 & 9 (Oschatzer Str. / Rathaus Pieschen) · S1 (Bahnhof Pieschen)',
  },
  en: {
    heading: 'Getting here & Dresden-Pieschen neighborhood',
    neighborhoods:
      'Right on Bürgerstraße — easy to reach from Pieschen, Mickten, Neustadt, Leipziger Vorstadt, Trachenberge & Kaditz.',
    transit:
      'Tram 13 (Bürgerstraße) · Tram 4 & 9 (Oschatzer Str. / Rathaus Pieschen) · S1 (Pieschen station)',
  },
  th: {
    heading: 'การเดินทางและย่านใกล้เคียงในเดรสเดิน-พีเชิน',
    neighborhoods:
      'ตั้งอยู่บนถนน Bürgerstraße เดินทางสะดวกจาก Pieschen, Mickten, Neustadt, Trachenberge และ Kaditz',
    transit:
      'รถราง 13 (Bürgerstraße) · รถราง 4 และ 9 (Oschatzer Str. / Rathaus Pieschen) · รถไฟ S1 (Pieschen)',
  },
  cs: {
    heading: 'Doprava a okolí v Drážďanech-Pieschen',
    neighborhoods:
      'Přímo na Bürgerstraße — snadný přístup z Pieschen, Mickten, Neustadt, Trachenberge i Kaditz.',
    transit:
      'Tramvaj 13 (Bürgerstraße) · Tramvaje 4 a 9 (Oschatzer Str. / Rathaus Pieschen) · S1 (Pieschen)',
  },
} as const;

export function buildLocalBusinessJsonLd(
  settings: StudioSettings,
  siteUrl: string
) {
  const deMassages = TRANSLATIONS.de.massages.items;
  const offers = MASSAGE_SERVICES.flatMap((service) => {
    const opts = settings.pricing.massages[service.id] ?? service.options;
    const itemCopy = deMassages[service.id];
    return opts.map((opt) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${itemCopy.name} (${opt.minutes} Min.)`,
        description: itemCopy.description,
        areaServed: 'Dresden-Pieschen',
      },
      price: opt.priceEur,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    }));
  });

  const sameAs = [settings.contact.instagramUrl, settings.contact.mapsUrl].filter(
    (u) => u && (u.startsWith('https://') || u.startsWith('http://'))
  );

  return {
    '@context': 'https://schema.org',
    '@type': ['HealthAndBeautyBusiness', 'DaySpa'],
    '@id': `${siteUrl}/#business`,
    name: 'Thaihausmassage Dresden',
    alternateName: 'Thai Hause Massage Dresden-Pieschen',
    description:
      'Authentische traditionelle Thai-Massage, Ganzkörpermassage, kräftige Sportmassage, warme Ölmassagen, Rücken- & Nackenmassagen sowie Paarmassagen in Dresden-Pieschen (Bürgerstraße 33).',
    url: siteUrl,
    image: `${siteUrl}${HERO_IMAGE}`,
    telephone: settings.contact.phoneHref.replace(/^tel:/, ''),
    email: 'info@linlada-thai-massage.de',
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: STUDIO_CONTACT.street,
      addressLocality: 'Dresden',
      addressRegion: 'Sachsen',
      postalCode: '01127',
      addressCountry: 'DE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.07679,
      longitude: 13.72573,
    },
    hasMap: settings.contact.mapsUrl,
    areaServed: [
      { '@type': 'Neighborhood', name: 'Dresden-Pieschen' },
      { '@type': 'Neighborhood', name: 'Pieschen-Süd' },
      { '@type': 'Neighborhood', name: 'Pieschen-Nord' },
      { '@type': 'Neighborhood', name: 'Dresden-Mickten' },
      { '@type': 'Neighborhood', name: 'Dresden-Neustadt' },
      { '@type': 'Neighborhood', name: 'Leipziger Vorstadt' },
      { '@type': 'Neighborhood', name: 'Dresden-Trachenberge' },
      { '@type': 'Neighborhood', name: 'Dresden-Kaditz' },
      { '@type': 'City', name: 'Dresden' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    knowsLanguage: ['de', 'en', 'th', 'cs'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Thai-Massage & Wellness Angebote Dresden-Pieschen',
      itemListElement: offers,
    },
    sameAs,
  };
}

export function buildServiceJsonLd(
  page: ServicePageConfig,
  settings: StudioSettings,
  siteUrl: string
) {
  let minPrice = page.startingPriceEur;
  if (page.pricingSource.kind === 'massage') {
    const prices = page.pricingSource.ids.flatMap((id) =>
      (settings.pricing.massages[id] ?? []).map((opt) => opt.priceEur)
    );
    if (prices.length > 0) minPrice = Math.min(...prices);
  } else if (page.pricingSource.kind === 'couple') {
    const prices = page.pricingSource.ids.map(
      (id) => settings.pricing.coupleVouchers[id].priceEur
    );
    if (prices.length > 0) minPrice = Math.min(...prices);
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    description: page.metaDescription,
    url: `${siteUrl}/${page.slug}`,
    image: `${siteUrl}${page.heroImage}`,
    provider: {
      '@type': ['HealthAndBeautyBusiness', 'DaySpa'],
      '@id': `${siteUrl}/#business`,
      name: 'Thaihausmassage Dresden',
      telephone: settings.contact.phoneHref.replace(/^tel:/, ''),
      address: {
        '@type': 'PostalAddress',
        streetAddress: STUDIO_CONTACT.street,
        addressLocality: 'Dresden',
        postalCode: '01127',
        addressRegion: 'Sachsen',
        addressCountry: 'DE',
      },
    },
    areaServed: [
      { '@type': 'Neighborhood', name: 'Dresden-Pieschen' },
      { '@type': 'City', name: 'Dresden' },
    ],
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: minPrice,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  siteUrl: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(
  _settings?: StudioSettings,
  faqs: FaqItem[] = ALL_STUDIO_FAQS
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
