import type { StudioSettings } from './site-settings';
import { HERO_IMAGE, MASSAGE_SERVICES, STUDIO_CONTACT } from './data';
import { TRANSLATIONS } from './translations';

export const DEFAULT_SITE_URL = 'https://www.thaihausemassage.de';

export function resolveSiteUrl(): string {
  const envUrl = process.env.APP_URL?.trim();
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
    '@type': 'DaySpa',
    '@id': `${siteUrl}/#localbusiness`,
    name: 'Thaihausmassage Dresden',
    alternateName: 'Thai Hause Massage Dresden-Pieschen',
    description:
      'Authentische traditionelle Thai-Massage, warme Ölmassagen, Nacken- & Rückenmassagen sowie Paarmassagen in Dresden-Pieschen (Bürgerstraße 33). Seriöse Behandlungen von erfahrenen Therapeutinnen für Frauen und Männer.',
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

export function buildFaqJsonLd(settings: StudioSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Wo befindet sich Thaihausmassage in Dresden und wie erreiche ich das Studio?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Unser Studio liegt zentral in Dresden-Pieschen in der Bürgerstraße 33, 01127 Dresden — wenige Schritte von der Tram-13-Haltestelle Bürgerstraße sowie nahe Oschatzer Straße, Rathaus Pieschen (Tram 4 & 9) und S-Bahnhof Pieschen (S1). Gut erreichbar aus Mickten, Neustadt, Trachenberge und Kaditz.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wer führt die Massagen durch und sind Frauen sowie Männer willkommen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Alle Behandlungen werden ausschließlich von weiblichen, erfahrenen Therapeutinnen durchgeführt. Frauen und Männer sind gleichermaßen herzlich willkommen. Wir bieten ausschließlich seriöse, traditionelle Thai-Massage und warme Ölmassagen an (keine Erotik).',
        },
      },
      {
        '@type': 'Question',
        name: 'Wie kann ich einen Termin in Dresden-Pieschen vereinbaren?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Sie können Ihren Wunschtermin telefonisch unter ${settings.contact.phoneDisplay} oder über unser Terminanfrage-Formular mit Kalender-Einladung vereinbaren. Öffnungszeiten: Montag bis Samstag 09:00–19:00 Uhr, Sonntag nach Vereinbarung.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Gibt es Gutscheine, Paarmassagen und einen kleinen Studio-Shop?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, wir bieten Geschenkgutscheine und Paarmassagen (z. B. 30, 60 oder 90 Minuten) sowie in unserem Studio-Shop handgefertigte Kerzen, Aromaöle, Kräuterseifen und ausgewählten Schmuck an.',
        },
      },
    ],
  };
}
