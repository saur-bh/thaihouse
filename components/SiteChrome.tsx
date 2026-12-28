'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Flower2,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  X,
} from 'lucide-react';
import { STUDIO_CONTACT } from '@/lib/data';
import { SERVICE_PAGES, type FaqItem } from '@/lib/seo-pages';
import {
  buildConfiguredWhatsAppHref,
  getEffectiveBookingUrl,
  type StudioSettings,
} from '@/lib/site-settings';

interface SiteHeaderProps {
  settings: StudioSettings;
  onOpenBooking?: () => void;
  activePath?: string;
}

const PRIMARY_LINKS = [
  { href: '/preise', label: 'Massagen & Preise' },
  { href: '/sportmassage-dresden', label: 'Sportmassage' },
  { href: '/paarmassage-dresden', label: 'Paarmassage' },
  { href: '/massage-gutschein-dresden', label: 'Gutscheine' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/faq', label: 'FAQ' },
  { href: '/kontakt', label: 'Kontakt' },
];

export function SiteHeader({
  settings,
  onOpenBooking,
  activePath,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const effectiveBookingUrl = getEffectiveBookingUrl(settings);

  return (
    <header className="sticky top-0 z-40 bg-warm-alabaster-cream/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green rounded-sm"
        >
          <Flower2
            className="w-6 h-6 text-muted-antique-gold shrink-0"
            strokeWidth={1.7}
            aria-hidden="true"
          />
          <span className="font-title text-[21px] font-semibold text-deep-dark-olive tracking-tight whitespace-nowrap">
            {STUDIO_CONTACT.brand}
          </span>
        </Link>

        <nav
          aria-label="Hauptnavigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {PRIMARY_LINKS.map((item) => {
            const active = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-label text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-deep-dark-olive underline underline-offset-4'
                    : 'text-on-surface-muted hover:text-deep-dark-olive'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {effectiveBookingUrl ? (
            <a
              href={effectiveBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Termin buchen
            </a>
          ) : onOpenBooking ? (
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Termin buchen
            </button>
          ) : (
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center px-4 sm:px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors font-label text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Termin buchen
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-deep-dark-olive hover:bg-soft-olive-sage transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-warm-alabaster-cream px-5 py-5 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile Hauptnavigation" className="flex flex-col">
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-base font-semibold text-deep-dark-olive border-b border-outline-variant/60 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 border-t border-outline-variant">
            <p className="font-label text-xs font-semibold uppercase tracking-wider text-gold-text mb-2">
              Alle Massagen
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {SERVICE_PAGES.map((page) => (
                <Link
                  key={page.slug}
                  href={`/${page.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-on-surface-muted hover:text-deep-dark-olive py-1"
                >
                  {page.navLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

interface SiteFooterProps {
  settings: StudioSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  return (
    <footer className="bg-deep-dark-olive text-on-deep-dark-olive pt-14 pb-24 md:pb-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="font-headline text-[24px] leading-[30px] font-semibold text-on-deep-dark-olive hover:text-gold-tint transition-colors w-fit"
            >
              {STUDIO_CONTACT.brand}
            </Link>
            <p className="font-body text-sm leading-relaxed text-soft-olive-sage">
              {STUDIO_CONTACT.street}
              <br />
              {STUDIO_CONTACT.city}
              <br />
              {STUDIO_CONTACT.district}
            </p>
            <div className="flex flex-col gap-1 font-body text-sm text-soft-olive-sage tabular-nums">
              <a
                href={settings.contact.phoneHref}
                className="hover:text-on-deep-dark-olive transition-colors w-fit"
              >
                Tel: {settings.contact.phoneDisplay}
              </a>
              {settings.contact.whatsappEnabled && (
                <a
                  href={buildConfiguredWhatsAppHref(
                    settings,
                    'Hallo Thaihausmassage, ich möchte gerne einen Termin anfragen.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-on-deep-dark-olive transition-colors w-fit"
                >
                  WhatsApp: {settings.contact.whatsappDisplay}
                </a>
              )}
              <span className="text-soft-olive-sage/85">
                Mo–Sa 09:00–19:00 Uhr
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-[19px] font-semibold text-on-deep-dark-olive">
              Massagen
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-soft-olive-sage">
              {SERVICE_PAGES.slice(0, 6).map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/${page.slug}`}
                    className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                  >
                    {page.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-[19px] font-semibold text-on-deep-dark-olive">
              Angebote &amp; Studio
            </h3>
            <ul className="flex flex-col gap-1.5 text-sm text-soft-olive-sage">
              <li>
                <Link
                  href="/paarmassage-dresden"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  Paarmassage Dresden
                </Link>
              </li>
              <li>
                <Link
                  href="/massage-gutschein-dresden"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  Geschenkgutscheine
                </Link>
              </li>
              <li>
                <Link
                  href="/preise"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  Alle Preise
                </Link>
              </li>
              <li>
                <Link
                  href="/ueber-uns"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  Über Ladda &amp; Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  Häufige Fragen (FAQ)
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
                >
                  Kontakt &amp; Anfahrt
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-[19px] font-semibold text-on-deep-dark-olive">
              Folgen &amp; Anfahrt
            </h3>
            <div className="flex flex-col gap-2 text-sm text-soft-olive-sage">
              <a
                href={settings.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-on-deep-dark-olive transition-colors w-fit"
              >
                <span>Google Maps (4,9 ★)</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={settings.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-on-deep-dark-olive transition-colors w-fit"
              >
                <span>Instagram · {settings.contact.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs text-soft-olive-sage/85 leading-relaxed pt-1">
                Seriöse Thai-Massage (keine Erotik). Für Damen &amp; Herren.
                Hinweis für Allergiker: Im Studio leben ruhige Katzen.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-earthy-olive-green flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-[13px] text-soft-olive-sage">
            <Link
              href="/impressum"
              className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
            >
              Impressum
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/datenschutz"
              className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
            >
              Datenschutz
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/admin"
              className="hover:text-on-deep-dark-olive underline-offset-4 hover:underline transition-colors"
            >
              Einstellungen
            </Link>
          </div>
          <p className="font-body text-[13px] text-soft-olive-sage tabular-nums">
            © 2026 Thaihausmassage Dresden · Bürgerstraße 33
          </p>
        </div>
      </div>
    </footer>
  );
}

interface MobileStickyBarProps {
  settings: StudioSettings;
  onOpenBooking?: () => void;
  whatsappText?: string;
}

export function MobileStickyBar({
  settings,
  onOpenBooking,
  whatsappText = 'Hallo Thaihausmassage, ich möchte gerne einen Termin buchen.',
}: MobileStickyBarProps) {
  const effectiveBookingUrl = getEffectiveBookingUrl(settings);

  return (
    <nav
      aria-label="Schnellaktionen"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-warm-alabaster-cream/95 backdrop-blur-sm border-t border-outline-variant px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={settings.contact.phoneHref}
          className="inline-flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-deep-dark-olive text-[11px] font-semibold"
        >
          <Phone className="w-4 h-4 text-earthy-olive-green" aria-hidden="true" />
          <span>Anrufen</span>
        </a>

        {settings.contact.whatsappEnabled ? (
          <a
            href={buildConfiguredWhatsAppHref(settings, whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-deep-dark-olive text-[11px] font-semibold"
          >
            <MessageCircle
              className="w-4 h-4 text-earthy-olive-green"
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>
        ) : (
          <a
            href={settings.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-surface-container-low border border-outline-variant text-deep-dark-olive text-[11px] font-semibold"
          >
            <Navigation
              className="w-4 h-4 text-earthy-olive-green"
              aria-hidden="true"
            />
            <span>Anfahrt</span>
          </a>
        )}

        {effectiveBookingUrl ? (
          <a
            href={effectiveBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-deep-dark-olive text-on-deep-dark-olive text-[11px] font-semibold"
          >
            <Calendar className="w-4 h-4 text-gold-tint" aria-hidden="true" />
            <span>Termin buchen</span>
          </a>
        ) : onOpenBooking ? (
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-deep-dark-olive text-on-deep-dark-olive text-[11px] font-semibold"
          >
            <Calendar className="w-4 h-4 text-gold-tint" aria-hidden="true" />
            <span>Termin buchen</span>
          </button>
        ) : (
          <Link
            href="/kontakt"
            className="inline-flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-deep-dark-olive text-on-deep-dark-olive text-[11px] font-semibold"
          >
            <Calendar className="w-4 h-4 text-gold-tint" aria-hidden="true" />
            <span>Termin buchen</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant bg-warm-alabaster-cream rounded-xl border-x overflow-hidden">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 sm:px-6 py-4 text-left hover:bg-surface-container-low transition-colors">
            <span className="font-title text-[19px] leading-[25px] font-semibold text-deep-dark-olive">
              {item.question}
            </span>
            <ChevronDown
              className="w-5 h-5 text-earthy-olive-green shrink-0 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm leading-[23px] text-on-surface-muted max-w-prose">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}

interface LazyMapCardProps {
  mapsUrl: string;
}

export function LazyMapCard({ mapsUrl }: LazyMapCardProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low min-h-[280px] flex flex-col">
      {loaded ? (
        <iframe
          title="Standort Thaihausmassage Dresden-Pieschen, Bürgerstraße 33"
          src="https://www.google.com/maps?q=B%C3%BCrgerstra%C3%9Fe+33,+01127+Dresden&output=embed"
          className="w-full h-[300px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex-1 p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[280px]">
          <div className="w-12 h-12 rounded-full bg-soft-olive-sage flex items-center justify-center text-earthy-olive-green">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1.5 max-w-sm">
            <h3 className="font-title text-[22px] font-semibold text-deep-dark-olive">
              Bürgerstraße 33, 01127 Dresden
            </h3>
            <p className="text-sm text-on-surface-muted leading-relaxed">
              Karte wird erst nach Klick geladen (Datenschutz &amp; schneller
              Seitenaufbau).
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Karte laden</span>
            </button>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 h-10 rounded-full border border-outline-variant text-deep-dark-olive hover:bg-soft-olive-sage transition-colors text-sm font-semibold"
            >
              <span>In Google Maps öffnen</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
