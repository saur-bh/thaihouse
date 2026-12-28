import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Cat, Fish, HeartHandshake, ShieldCheck } from 'lucide-react';
import SubpageShell from '@/components/SubpageShell';
import { HERO_IMAGE, STUDIO_GALLERY } from '@/lib/data';
import { buildBreadcrumbJsonLd, resolveSiteUrl, serializeJsonLd } from '@/lib/seo';
import { PET_SHOWCASE_COPY } from '@/lib/site-settings';
import { readStudioSettings } from '@/lib/site-settings-server';
import { TRANSLATIONS } from '@/lib/translations';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Über uns & Studio Dresden-Pieschen',
  description:
    'Lernen Sie Ladda Sinpichai und unser Thai-Massagestudio in der Bürgerstraße 33, Dresden-Pieschen kennen. Ruhige Atmosphäre, erfahrene Therapeutinnen & Hinweise für Allergiker.',
  alternates: { canonical: '/ueber-uns' },
  openGraph: {
    title: 'Über Ladda & das Studio | Thaihausmassage Dresden',
    description:
      'Authentic Thai massage studio in Dresden-Pieschen led by Ladda Sinpichai — calm rooms, experienced female therapists, studio cats & aquarium.',
    url: '/ueber-uns',
    images: [{ url: HERO_IMAGE, alt: 'Thaihausmassage Dresden Empfangsbereich' }],
  },
};

export default async function UeberUnsPage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();
  const tDe = TRANSLATIONS.de;
  const petCopy = PET_SHOWCASE_COPY.de;
  const photoItems = STUDIO_GALLERY.filter((item) => item.kind === 'photo' && item.image);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbJsonLd(
              [
                { name: 'Startseite', path: '/' },
                { name: 'Über uns', path: '/ueber-uns' },
              ],
              siteUrl
            )
          ),
        }}
      />
      <SubpageShell settings={settings} activePath="/ueber-uns">
        <section className="py-10 md:py-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                Über Ladda &amp; das Studio
              </p>
              <h1 className="font-display text-[34px] leading-[40px] sm:text-[42px] sm:leading-[48px] font-semibold text-deep-dark-olive text-balance">
                Herzliche thailändische Gastfreundschaft in Dresden-Pieschen
              </h1>
              <p className="text-[16px] leading-[26px] text-on-surface-muted max-w-prose">
                Geführt von Inhaberin <strong className="text-deep-dark-olive">Ladda Sinpichai</strong> steht Thaihausmassage in der Bürgerstraße 33 für echte Ruhe, sorgfältige Handarbeit und persönliche Betreuung. Jede Behandlung beginnt mit einem kurzen Gespräch über Ihre Wünsche und Verspannungen — ohne Hektik und immer abgestimmt auf Ihre bevorzugte Druckstärke.
              </p>
              <p className="text-[16px] leading-[26px] text-on-surface-muted max-w-prose">
                Alle Massagen werden ausschließlich von weiblichen, erfahrenen Therapeutinnen durchgeführt. Frauen und Männer sind gleichermaßen willkommen.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-sm text-deep-dark-olive">Seriöse Thai-Massage</p>
                    <p className="text-xs text-on-surface-muted">
                      Ausschließlich traditionelle Massage &amp; Entspannung (keine Erotik).
                    </p>
                  </div>
                </div>
                <div className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex items-start gap-3">
                  <HeartHandshake className="w-5 h-5 text-earthy-olive-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-sm text-deep-dark-olive">Persönlicher Druck</p>
                    <p className="text-xs text-on-surface-muted">
                      Sanft, mittel oder kräftig — flexibel während jeder Sitzung.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-muted-antique-gold shadow-sm h-[320px] sm:h-[420px]">
                <Image
                  src={HERO_IMAGE}
                  alt={tDe.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Studio gallery */}
        <section className="bg-soft-olive-sage py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                Einblicke
              </p>
              <h2 className="font-headline text-[30px] sm:text-[36px] font-semibold text-deep-dark-olive">
                Unsere Räume in der Bürgerstraße 33
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {photoItems.map((item) => {
                const info = tDe.studio.items[item.id];
                return (
                  <article
                    key={item.id}
                    className="rounded-xl overflow-hidden border border-outline-variant bg-warm-alabaster-cream flex flex-col"
                  >
                    <div className="relative h-56 w-full">
                      <Image
                        src={item.image!}
                        alt={info.alt || info.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="p-5 flex flex-col gap-1.5">
                      <h3 className="font-title text-[21px] font-semibold text-deep-dark-olive">
                        {info.title}
                      </h3>
                      <p className="text-sm text-on-surface-muted leading-relaxed">
                        {info.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pets & aquarium moved here with allergy notice */}
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="rounded-xl bg-surface-container-low border border-muted-antique-gold p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 text-earthy-olive-green">
                  <Cat className="w-5 h-5" aria-hidden="true" />
                  <Fish className="w-5 h-5" aria-hidden="true" />
                  <span className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                    {petCopy.eyebrow}
                  </span>
                </div>
                <h2 className="font-headline text-[26px] sm:text-[30px] font-semibold text-deep-dark-olive">
                  {petCopy.title}
                </h2>
                <p className="text-sm leading-relaxed text-on-surface-muted">
                  {petCopy.description}
                </p>
                <p className="text-xs font-semibold text-gold-text bg-gold-tint border border-muted-antique-gold/60 rounded-lg px-3.5 py-2.5">
                  Hinweis für Allergiker: Da unsere Katzen im Studio leben, geben Sie uns bei einer Katzenallergie bitte vor Ihrem Termin kurz Bescheid.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-outline-variant">
                  <Image
                    src="/images/studio_cats_cozy_1798198469829.jpg"
                    alt={petCopy.catsAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-outline-variant">
                  <Image
                    src="/images/studio_fishtank_clean_1798199246349.jpg"
                    alt={petCopy.fishAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap gap-4">
              <Link
                href="/preise"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold"
              >
                <span>Massagen &amp; Preise ansehen</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-full border border-outline-variant text-deep-dark-olive hover:bg-soft-olive-sage transition-colors text-sm font-semibold"
              >
                <span>Kontakt &amp; Anfahrt</span>
              </Link>
            </div>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
