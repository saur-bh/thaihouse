import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gift, Heart } from 'lucide-react';
import SubpageShell from '@/components/SubpageShell';
import { MASSAGE_SERVICES, SHOP_PRODUCTS } from '@/lib/data';
import { buildBreadcrumbJsonLd, resolveSiteUrl, serializeJsonLd } from '@/lib/seo';
import { SERVICE_PAGES } from '@/lib/seo-pages';
import { STATUS_COPY } from '@/lib/site-settings';
import { readStudioSettings } from '@/lib/site-settings-server';
import { TRANSLATIONS } from '@/lib/translations';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Thai Massage Dresden Preise | Übersicht',
  description:
    'Alle Preise bei Thaihausmassage Dresden-Pieschen: Thai-Massage ab 59 €, Sportmassage 59 €, Ölmassage 55 €, Rücken & Kopf ab 35 €, Paarmassage & Gutscheine.',
  alternates: { canonical: '/preise' },
  openGraph: {
    title: 'Thai Massage Dresden Preise | Thaihausmassage Dresden',
    description:
      'Transparente Preisliste für Thai-Massage, Sportmassage, Ölmassage, Rückenmassage, Paarmassage & Gutscheine in Dresden-Pieschen.',
    url: '/preise',
  },
};

const SERVICE_SLUG_BY_ID: Record<(typeof MASSAGE_SERVICES)[number]['id'], string> = {
  thaimassage: 'thaimassage-dresden',
  'thai-oil': 'oelmassage-dresden',
  oil: 'oelmassage-dresden',
  sport: 'sportmassage-dresden',
  'neck-back': 'rueckenmassage-dresden',
  'face-head': 'kopfmassage-dresden',
};

export default async function PreisePage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();
  const tDe = TRANSLATIONS.de;
  const statusDe = STATUS_COPY.de;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbJsonLd(
              [
                { name: 'Startseite', path: '/' },
                { name: 'Preise', path: '/preise' },
              ],
              siteUrl
            )
          ),
        }}
      />
      <SubpageShell settings={settings} activePath="/preise">
        <section className="py-10 md:py-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3 max-w-2xl">
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                Preisliste · Bürgerstraße 33, Dresden-Pieschen
              </p>
              <h1 className="font-display text-[36px] leading-[42px] sm:text-[44px] sm:leading-[50px] font-semibold text-deep-dark-olive">
                Massagen &amp; Preise in Dresden-Pieschen
              </h1>
              <p className="text-[16px] leading-[26px] text-on-surface-muted">
                Transparente Preise ohne versteckte Kosten — inklusive kurzem Vorgespräch zur gewünschten Druckstärke (sanft, mittel oder kräftig).
              </p>
              {!settings.pricing.pricesConfirmed && (
                <p className="text-xs font-semibold text-gold-text">
                  {statusDe.pricesProvisionalNote}
                </p>
              )}
            </div>

            {/* Einzelmassagen */}
            <div className="rounded-xl bg-surface-container-low border border-outline-variant overflow-hidden">
              <div className="px-6 py-4 border-b border-outline-variant bg-soft-olive-sage/60">
                <h2 className="font-headline text-[24px] font-semibold text-deep-dark-olive">
                  Einzelmassagen
                </h2>
              </div>
              <div className="divide-y divide-outline-variant">
                {MASSAGE_SERVICES.map((service) => {
                  const info = tDe.massages.items[service.id];
                  const opts = settings.pricing.massages[service.id] ?? service.options;
                  return (
                    <div
                      key={service.id}
                      className="px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex flex-col gap-1 max-w-xl">
                        <Link
                          href={`/${SERVICE_SLUG_BY_ID[service.id]}`}
                          className="font-title text-[22px] font-semibold text-deep-dark-olive hover:text-earthy-olive-green transition-colors w-fit"
                        >
                          {info.name}
                        </Link>
                        <p className="text-sm text-on-surface-muted">
                          {info.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 shrink-0">
                        <div className="flex flex-wrap items-center gap-3 tabular-nums">
                          {opts.map((opt) => (
                            <span
                              key={opt.minutes}
                              className="px-3 py-1.5 rounded-lg bg-warm-alabaster-cream border border-outline-variant text-sm font-semibold text-deep-dark-olive"
                            >
                              {opt.minutes} Min. ·{' '}
                              <span className="text-earthy-olive-green">
                                {opt.priceEur} €
                              </span>
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/${SERVICE_SLUG_BY_ID[service.id]}`}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-earthy-olive-green hover:text-deep-dark-olive whitespace-nowrap"
                        >
                          Details
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Paarmassage & Gutscheine getrennt */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl bg-soft-olive-sage/60 border border-outline-variant p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2 text-earthy-olive-green">
                    <Heart className="w-5 h-5" aria-hidden="true" />
                    <h2 className="font-headline text-[26px] font-semibold text-deep-dark-olive">
                      Paarmassagen
                    </h2>
                  </div>
                  <div className="flex flex-col divide-y divide-outline-variant/80 text-sm">
                    {(['couple-neck-30', 'couple-oil-60', 'couple-oil-90'] as const).map(
                      (id) => {
                        const opt = settings.pricing.coupleVouchers[id];
                        return (
                          <div
                            key={id}
                            className="py-2.5 flex items-center justify-between gap-3"
                          >
                            <span className="text-deep-dark-olive font-medium">
                              {tDe.massages.voucher.options[id]}
                            </span>
                            <span className="font-semibold text-earthy-olive-green tabular-nums shrink-0">
                              {opt.priceEur} €
                            </span>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>
                <Link
                  href="/paarmassage-dresden"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-dark-olive hover:text-earthy-olive-green w-fit"
                >
                  Mehr zur Paarmassage
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-xl bg-gold-tint border border-muted-antique-gold p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2 text-on-muted-antique-gold">
                    <Gift className="w-5 h-5" aria-hidden="true" />
                    <h2 className="font-headline text-[26px] font-semibold text-on-muted-antique-gold">
                      Geschenkgutscheine
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-on-muted-antique-gold/90">
                    Erhältlich für jede Einzelmassage ab 35 €, Paarmassagen ab 70 € oder als frei wählbarer Wertgutschein zur Abholung im Studio in der Bürgerstraße 33.
                  </p>
                </div>
                <Link
                  href="/massage-gutschein-dresden"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-dark-olive hover:text-earthy-olive-green w-fit"
                >
                  Gutschein entdecken
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Boutique overview */}
            <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-7 flex flex-col gap-4">
              <h2 className="font-headline text-[24px] font-semibold text-deep-dark-olive">
                Studio-Boutique (vor Ort erhältlich)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                {SHOP_PRODUCTS.map((product) => {
                  const info = tDe.shop.items[product.id];
                  const price = settings.pricing.shopProducts[product.id];
                  return (
                    <div
                      key={product.id}
                      className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4 flex flex-col gap-1"
                    >
                      <p className="font-semibold text-deep-dark-olive">{info.name}</p>
                      <p className="text-xs text-on-surface-muted">{info.meta}</p>
                      <p className="text-sm font-semibold text-earthy-olive-green pt-1 tabular-nums">
                        {price > 0 ? `${price} €` : 'Preis vor Ort'}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick links to all service pages */}
            <div className="flex flex-wrap items-center gap-2.5">
              {SERVICE_PAGES.map((p) => (
                <Link
                  key={p.slug}
                  href={`/${p.slug}`}
                  className="px-4 h-9 inline-flex items-center rounded-full border border-outline-variant bg-warm-alabaster-cream hover:bg-soft-olive-sage text-xs font-semibold text-deep-dark-olive transition-colors"
                >
                  {p.shortLabel}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
