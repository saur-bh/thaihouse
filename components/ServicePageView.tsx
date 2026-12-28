'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useSiteLang } from '@/hooks/useSiteLang';
import { STUDIO_CONTACT } from '@/lib/data';
import {
  SERVICE_PAGES,
  type ServicePageConfig,
} from '@/lib/seo-pages';
import {
  CALENDAR_COPY,
  STATUS_COPY,
  buildConfiguredWhatsAppHref,
  getEffectiveBookingUrl,
  type StudioSettings,
} from '@/lib/site-settings';
import { TRANSLATIONS } from '@/lib/translations';
import BookingModal from './BookingModal';
import {
  FaqAccordion,
  LazyMapCard,
  MobileStickyBar,
  SiteFooter,
  SiteHeader,
} from './SiteChrome';

interface ServicePageViewProps {
  page: ServicePageConfig;
  settings: StudioSettings;
}

export default function ServicePageView({
  page,
  settings,
}: ServicePageViewProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [lang, handleLangChange] = useSiteLang();
  const tDe = TRANSLATIONS.de;
  const statusDe = STATUS_COPY.de;
  const effectiveBookingUrl = getEffectiveBookingUrl(settings);

  const relatedPages = page.relatedSlugs
    .map((slug) => SERVICE_PAGES.find((p) => p.slug === slug))
    .filter((p): p is ServicePageConfig => Boolean(p));

  const priceRows: Array<{ label: string; duration: string; price: string }> =
    [];
  if (page.pricingSource.kind === 'massage') {
    for (const id of page.pricingSource.ids) {
      const opts = settings.pricing.massages[id] ?? [];
      const name = tDe.massages.items[id].name;
      for (const opt of opts) {
        priceRows.push({
          label: name,
          duration: `${opt.minutes} Min.`,
          price: `${opt.priceEur} €`,
        });
      }
    }
  } else if (page.pricingSource.kind === 'couple') {
    for (const id of page.pricingSource.ids) {
      const opt = settings.pricing.coupleVouchers[id];
      priceRows.push({
        label: tDe.massages.voucher.options[id],
        duration: `${opt.minutes} Min.`,
        price: `${opt.priceEur} €`,
      });
    }
  } else {
    priceRows.push(
      { label: 'Einzelmassage (Kopf, Nacken oder Rücken)', duration: '30 Min.', price: 'ab 35 €' },
      { label: 'Ganzkörper- oder Ölmassage', duration: '60 Min.', price: 'ab 55 €' },
      { label: 'Traditionelle Thai- oder Sportmassage', duration: '60 Min.', price: '59 €' },
      { label: 'Ausführliche Ganzkörpermassage', duration: '90 Min.', price: 'ab 75 €' },
      { label: 'Paarmassage (Nacken & Rücken)', duration: '30 Min.', price: `${settings.pricing.coupleVouchers['couple-neck-30'].priceEur} €` },
      { label: 'Paarmassage (Thailändische Ölmassage)', duration: '60 / 90 Min.', price: `${settings.pricing.coupleVouchers['couple-oil-60'].priceEur} € / ${settings.pricing.coupleVouchers['couple-oil-90'].priceEur} €` }
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-warm-alabaster-cream text-on-warm-alabaster-cream">
      <SiteHeader
        settings={settings}
        onOpenBooking={() => setBookingOpen(true)}
        activePath={`/${page.slug}`}
        lang={lang}
        onLangChange={handleLangChange}
      />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-6 pb-2">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-on-surface-muted"
          >
            <Link
              href="/"
              className="hover:text-deep-dark-olive underline-offset-4 hover:underline"
            >
              Startseite
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/preise"
              className="hover:text-deep-dark-olive underline-offset-4 hover:underline"
            >
              Massagen &amp; Preise
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-dark-olive font-semibold">
              {page.shortLabel}
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="py-8 md:py-12">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-5">
              <p className="font-label text-xs font-semibold tracking-wider text-gold-text">
                {page.eyebrow}
              </p>
              <h1 className="font-display text-[34px] leading-[40px] sm:text-[42px] sm:leading-[48px] font-semibold tracking-[-0.015em] text-deep-dark-olive text-balance">
                {page.h1}
              </h1>
              <p className="font-body text-[17px] leading-[28px] text-on-surface-muted max-w-prose">
                {page.lead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {effectiveBookingUrl ? (
                  <a
                    href={effectiveBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Jetzt Termin buchen</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Jetzt Termin buchen</span>
                  </button>
                )}

                {settings.contact.whatsappEnabled ? (
                  <a
                    href={buildConfiguredWhatsAppHref(
                      settings,
                      `Hallo Thaihausmassage, ich interessiere mich für: ${page.shortLabel}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-earthy-olive-green text-deep-dark-olive hover:bg-soft-olive-sage transition-colors text-sm font-semibold whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-earthy-olive-green" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <a
                    href={settings.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-earthy-olive-green text-deep-dark-olive hover:bg-soft-olive-sage transition-colors text-sm font-semibold tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-earthy-olive-green" aria-hidden="true" />
                    <span>{settings.contact.phoneDisplay}</span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] text-on-surface-muted tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-muted-antique-gold fill-muted-antique-gold" aria-hidden="true" />
                  4,9 bei Google
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-earthy-olive-green" aria-hidden="true" />
                  Mo–Sa 09–19 Uhr
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-earthy-olive-green" aria-hidden="true" />
                  Ab {page.startingPriceEur} €
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-muted-antique-gold shadow-sm bg-surface-container-low h-[300px] sm:h-[400px]">
                <Image
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Description + Pricing Table */}
        <section className="bg-soft-olive-sage py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <h2 className="font-headline text-[30px] leading-[36px] font-semibold text-deep-dark-olive">
                Über die Behandlung
              </h2>
              <div className="flex flex-col gap-4 text-[16px] leading-[26px] text-deep-dark-olive/90 max-w-prose">
                {page.descriptionParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {page.comparisonNote && (
                <div className="rounded-xl bg-warm-alabaster-cream border border-muted-antique-gold p-6 flex flex-col gap-3">
                  <h3 className="font-title text-[22px] font-semibold text-deep-dark-olive">
                    {page.comparisonNote.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {page.comparisonNote.items.map((item) => (
                      <div key={item.label} className="flex flex-col gap-1">
                        <p className="font-label text-sm font-semibold text-earthy-olive-green">
                          {item.label}
                        </p>
                        <p className="text-sm leading-relaxed text-on-surface-muted">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="rounded-xl bg-warm-alabaster-cream border border-outline-variant p-5 flex flex-col gap-3">
                  <h3 className="font-title text-[20px] font-semibold text-deep-dark-olive">
                    Ideal geeignet für
                  </h3>
                  <ul className="flex flex-col gap-2 text-sm text-on-surface-muted">
                    {page.suitableFor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-earthy-olive-green shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-warm-alabaster-cream border border-outline-variant p-5 flex flex-col gap-3">
                  <h3 className="font-title text-[20px] font-semibold text-deep-dark-olive">
                    Druckstärke &amp; Details
                  </h3>
                  <p className="text-sm font-semibold text-earthy-olive-green">
                    {page.pressureLevel}
                  </p>
                  <ul className="flex flex-col gap-2 text-sm text-on-surface-muted">
                    {page.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-muted-antique-gold shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Pricing card */}
            <aside className="lg:col-span-5 rounded-xl bg-warm-alabaster-cream border border-outline-variant p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                  Dauer &amp; Preise
                </p>
                <h2 className="font-headline text-[26px] font-semibold text-deep-dark-olive">
                  Transparente Preise
                </h2>
                {!settings.pricing.pricesConfirmed && (
                  <p className="text-xs text-gold-text">
                    {statusDe.pricesProvisionalNote}
                  </p>
                )}
              </div>

              <div className="flex flex-col divide-y divide-outline-variant/80">
                {priceRows.map((row, idx) => (
                  <div
                    key={`${row.label}-${row.duration}-${idx}`}
                    className="py-3 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-deep-dark-olive truncate">
                        {row.label}
                      </p>
                      <p className="text-xs text-on-surface-muted tabular-nums">
                        {row.duration}
                      </p>
                    </div>
                    <span className="font-label font-semibold text-earthy-olive-green tabular-nums shrink-0">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Jetzt Termin buchen</span>
              </button>

              <p className="text-xs text-on-surface-muted leading-relaxed">
                Studio: {STUDIO_CONTACT.street}, {STUDIO_CONTACT.city} · Tel:{' '}
                <a
                  href={settings.contact.phoneHref}
                  className="font-semibold text-deep-dark-olive hover:underline tabular-nums"
                >
                  {settings.contact.phoneDisplay}
                </a>
                . Hinweis für Allergiker: Im Studio leben ruhige Katzen.
              </p>
            </aside>
          </div>
        </section>

        {/* FAQs */}
        {page.faqs.length > 0 && (
          <section className="py-12 md:py-16">
            <div className="max-w-4xl mx-auto px-5 sm:px-6 flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                  Häufige Fragen
                </p>
                <h2 className="font-headline text-[28px] sm:text-[34px] font-semibold text-deep-dark-olive">
                  Fragen zu {page.shortLabel}
                </h2>
              </div>
              <FaqAccordion items={page.faqs} />
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-earthy-olive-green hover:text-deep-dark-olive w-fit"
              >
                <span>Alle 14 häufigen Fragen ansehen</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}

        {/* Related Massages */}
        <section className="bg-surface-container-low border-y border-outline-variant py-12 md:py-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-6">
            <h2 className="font-headline text-[28px] font-semibold text-deep-dark-olive">
              Weitere Massagen in Dresden-Pieschen
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}`}
                  className="group rounded-xl bg-warm-alabaster-cream border border-outline-variant hover:border-muted-antique-gold p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="flex flex-col gap-1.5">
                    <p className="font-title text-[21px] font-semibold text-deep-dark-olive group-hover:text-earthy-olive-green transition-colors">
                      {rel.shortLabel}
                    </p>
                    <p className="text-xs font-semibold text-gold-text tabular-nums">
                      Ab {rel.startingPriceEur} €
                    </p>
                    <p className="text-sm text-on-surface-muted line-clamp-3">
                      {rel.lead}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-deep-dark-olive">
                    Mehr erfahren
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Directions */}
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                Standort &amp; Anfahrt
              </p>
              <h2 className="font-headline text-[28px] font-semibold text-deep-dark-olive">
                Thaihausmassage Dresden-Pieschen
              </h2>
              <p className="text-sm leading-relaxed text-on-surface-muted">
                Zentral in der Bürgerstraße 33, 01127 Dresden — gut erreichbar
                aus Pieschen, Mickten, Neustadt, Trachenberge &amp; Kaditz.
              </p>
              <div className="flex flex-col gap-1.5 text-sm text-deep-dark-olive tabular-nums pt-1">
                <p className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-earthy-olive-green shrink-0" aria-hidden="true" />
                  <span>Tram 13 (Bürgerstraße) · Tram 4 &amp; 9 · S1 Pieschen</span>
                </p>
                <p className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-earthy-olive-green shrink-0" aria-hidden="true" />
                  <a href={settings.contact.phoneHref} className="hover:underline">
                    {settings.contact.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <LazyMapCard mapsUrl={settings.contact.mapsUrl} lang={lang} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} lang={lang} />
      <MobileStickyBar
        settings={settings}
        onOpenBooking={() => setBookingOpen(true)}
        whatsappText={`Hallo Thaihausmassage, ich interessiere mich für: ${page.shortLabel}.`}
        lang={lang}
      />

      <BookingModal
        open={bookingOpen}
        initialMode={page.bookingMode}
        initialServiceId={page.bookingServiceId}
        settings={settings}
        statusCopy={STATUS_COPY[lang]}
        calendarCopy={CALENDAR_COPY[lang]}
        t={TRANSLATIONS[lang]}
        onClose={() => setBookingOpen(false)}
        onSaved={() => {}}
      />
    </div>
  );
}
