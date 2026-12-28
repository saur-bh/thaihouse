import type { Metadata } from 'next';
import Link from 'next/link';
import SubpageShell from '@/components/SubpageShell';
import { STUDIO_CONTACT } from '@/lib/data';
import { buildBreadcrumbJsonLd, resolveSiteUrl, serializeJsonLd } from '@/lib/seo';
import { readStudioSettings } from '@/lib/site-settings-server';
import { TRANSLATIONS } from '@/lib/translations';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Impressum',
  description:
    'Impressum und Anbieterkennzeichnung für Thai Hause Massage (Inh. Ladda Sinpichai), Bürgerstraße 33, 01127 Dresden.',
  alternates: { canonical: '/impressum' },
};

export default async function ImpressumPage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();
  const tDe = TRANSLATIONS.de;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbJsonLd(
              [
                { name: 'Startseite', path: '/' },
                { name: 'Impressum', path: '/impressum' },
              ],
              siteUrl
            )
          ),
        }}
      />
      <SubpageShell settings={settings} activePath="/impressum">
        <section className="py-10 md:py-14">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 flex flex-col gap-6">
            <h1 className="font-display text-[36px] leading-[42px] font-semibold text-deep-dark-olive">
              Impressum
            </h1>
            <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 flex flex-col gap-4 text-sm leading-relaxed text-on-surface-muted">
              <div className="flex flex-col gap-1 text-deep-dark-olive">
                <p className="font-semibold text-base">
                  Thai Hause Massage · Thaihausmassage Dresden
                </p>
                <p>Inhaberin: Ladda Sinpichai</p>
                <p>
                  {STUDIO_CONTACT.street}
                  <br />
                  {STUDIO_CONTACT.city}
                  <br />
                  Deutschland
                </p>
              </div>

              <div className="flex flex-col gap-1 tabular-nums">
                <p>
                  <strong className="text-deep-dark-olive">Telefon:</strong>{' '}
                  <a
                    href={settings.contact.phoneHref}
                    className="hover:underline text-earthy-olive-green"
                  >
                    {settings.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <strong className="text-deep-dark-olive">E-Mail:</strong>{' '}
                  <a
                    href="mailto:info@linlada-thai-massage.de"
                    className="hover:underline text-earthy-olive-green"
                  >
                    info@linlada-thai-massage.de
                  </a>
                </p>
              </div>

              {tDe.legal.imprintBody.map((line, i) => (
                <p key={i}>
                  {line.replaceAll('0351 / 27806674', settings.contact.phoneDisplay)}
                </p>
              ))}

              <p className="pt-2 border-t border-outline-variant">
                Informationen zur Verarbeitung personenbezogener Daten finden Sie in unserer{' '}
                <Link
                  href="/datenschutz"
                  className="font-semibold text-earthy-olive-green hover:underline"
                >
                  Datenschutzerklärung
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
