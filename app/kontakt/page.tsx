import type { Metadata } from 'next';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { LazyMapCard } from '@/components/SiteChrome';
import SubpageShell from '@/components/SubpageShell';
import { STUDIO_CONTACT } from '@/lib/data';
import {
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  LOCAL_AREA_COPY,
  resolveSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import { buildConfiguredWhatsAppHref } from '@/lib/site-settings';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Kontakt & Anfahrt Dresden-Pieschen',
  description:
    'Thaihausmassage Dresden-Pieschen, Bürgerstraße 33, 01127 Dresden. Telefon 0351 / 27806674, Öffnungszeiten Mo–Sa 09–19 Uhr, Anfahrt mit Tram 13, 4, 9 & S1.',
  alternates: { canonical: '/kontakt' },
  openGraph: {
    title: 'Kontakt & Anfahrt | Thaihausmassage Dresden',
    description:
      'Bürgerstraße 33, 01127 Dresden-Pieschen. Nahe Mickten, Neustadt, Trachenberge & Kaditz. Jetzt Termin vereinbaren!',
    url: '/kontakt',
  },
};

export default async function KontaktPage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();
  const localCopy = LOCAL_AREA_COPY.de;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildLocalBusinessJsonLd(settings, siteUrl)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbJsonLd(
              [
                { name: 'Startseite', path: '/' },
                { name: 'Kontakt', path: '/kontakt' },
              ],
              siteUrl
            )
          ),
        }}
      />
      <SubpageShell settings={settings} activePath="/kontakt">
        <section className="py-10 md:py-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3 max-w-2xl">
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                Massage Dresden-Pieschen
              </p>
              <h1 className="font-display text-[36px] leading-[42px] sm:text-[44px] sm:leading-[50px] font-semibold text-deep-dark-olive">
                Kontakt, Öffnungszeiten &amp; Anfahrt
              </h1>
              <p className="text-[16px] leading-[26px] text-on-surface-muted">
                Wir freuen uns auf Ihren Besuch in der Bürgerstraße 33 in Dresden-Pieschen — bequem erreichbar aus Mickten, Neustadt, Leipziger Vorstadt, Trachenberge und Kaditz.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-deep-dark-olive">Adresse</p>
                      <p className="text-on-surface-muted">
                        Thaihausmassage Dresden
                        <br />
                        {STUDIO_CONTACT.street}
                        <br />
                        {STUDIO_CONTACT.city} ({STUDIO_CONTACT.district})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-deep-dark-olive">Telefon</p>
                      <a
                        href={settings.contact.phoneHref}
                        className="text-earthy-olive-green font-semibold hover:underline tabular-nums"
                      >
                        {settings.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  {settings.contact.whatsappEnabled && (
                    <div className="flex items-start gap-3">
                      <MessageCircle className="w-5 h-5 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-deep-dark-olive">WhatsApp</p>
                        <a
                          href={buildConfiguredWhatsAppHref(
                            settings,
                            'Hallo Thaihausmassage, ich möchte gerne einen Termin anfragen.'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-earthy-olive-green font-semibold hover:underline tabular-nums"
                        >
                          {settings.contact.whatsappDisplay}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-deep-dark-olive">E-Mail</p>
                      <a
                        href="mailto:info@linlada-thai-massage.de"
                        className="text-earthy-olive-green hover:underline"
                      >
                        info@linlada-thai-massage.de
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="tabular-nums">
                      <p className="font-semibold text-deep-dark-olive">Öffnungszeiten</p>
                      <p className="text-on-surface-muted">
                        Montag bis Samstag: 09:00–19:00 Uhr
                        <br />
                        Sonntag: nach persönlicher Vereinbarung
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-soft-olive-sage/60 border border-outline-variant p-6 flex flex-col gap-2 text-sm">
                  <h2 className="font-title text-[21px] font-semibold text-deep-dark-olive">
                    Parken &amp; ÖPNV
                  </h2>
                  <p className="text-on-surface-muted leading-relaxed">
                    {localCopy.transit}
                  </p>
                  <p className="text-on-surface-muted leading-relaxed">
                    Öffentliche Parkmöglichkeiten finden Sie in der Bürgerstraße und den umliegenden Seitenstraßen in Pieschen.
                  </p>
                  <a
                    href={settings.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-semibold text-deep-dark-olive hover:text-earthy-olive-green w-fit"
                  >
                    <span>Route in Google Maps öffnen</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5">
                <LazyMapCard mapsUrl={settings.contact.mapsUrl} />
                <div className="rounded-xl bg-gold-tint border border-muted-antique-gold p-5 text-sm text-on-muted-antique-gold">
                  <strong className="font-semibold">Hinweis für Allergiker:</strong> In unserem ruhigen Studio leben freundliche Studio-Katzen. Bei einer Katzenallergie geben Sie uns bitte vorab kurz Bescheid.
                </div>
              </div>
            </div>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
