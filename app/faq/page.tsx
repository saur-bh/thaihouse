import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FaqAccordion } from '@/components/SiteChrome';
import SubpageShell from '@/components/SubpageShell';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  resolveSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import { ALL_STUDIO_FAQS } from '@/lib/seo-pages';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Häufige Fragen (FAQ) | Thaihausmassage Dresden',
  description:
    'Antworten auf die 14 häufigsten Fragen zu Preisen, Ablauf, Kleidung, Paarmassagen, Gutscheinen, Parkplätzen, Bezahlung & Haustieren bei Thaihausmassage Dresden.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'Häufige Fragen (FAQ) | Thaihausmassage Dresden',
    description:
      'Alles Wissenswerte vor Ihrem Besuch in der Bürgerstraße 33, Dresden-Pieschen.',
    url: '/faq',
  },
};

export default async function FaqPage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(settings, ALL_STUDIO_FAQS)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbJsonLd(
              [
                { name: 'Startseite', path: '/' },
                { name: 'FAQ', path: '/faq' },
              ],
              siteUrl
            )
          ),
        }}
      />
      <SubpageShell settings={settings} activePath="/faq">
        <section className="py-10 md:py-14">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text">
                Gut zu wissen
              </p>
              <h1 className="font-display text-[36px] leading-[42px] sm:text-[44px] sm:leading-[50px] font-semibold text-deep-dark-olive">
                Häufige Fragen zur Thai-Massage in Dresden
              </h1>
              <p className="text-[16px] leading-[26px] text-on-surface-muted max-w-prose">
                Ehrliche Antworten zu Preisen, Ablauf, Kleidung, Terminen, Parkmöglichkeiten und unserem Studio in Dresden-Pieschen.
              </p>
            </div>

            <FaqAccordion items={ALL_STUDIO_FAQS} />

            <div className="rounded-xl bg-soft-olive-sage border border-outline-variant p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-title text-[22px] font-semibold text-deep-dark-olive">
                  Noch eine Frage offen?
                </h2>
                <p className="text-sm text-on-surface-muted">
                  Rufen Sie uns einfach an — wir beraten Sie persönlich.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={settings.contact.phoneHref}
                  className="inline-flex items-center px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green text-sm font-semibold tabular-nums"
                >
                  {settings.contact.phoneDisplay}
                </a>
                <Link
                  href="/preise"
                  className="inline-flex items-center gap-1.5 px-5 h-10 rounded-full border border-earthy-olive-green text-deep-dark-olive hover:bg-warm-alabaster-cream text-sm font-semibold"
                >
                  <span>Preise ansehen</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SubpageShell>
    </>
  );
}
