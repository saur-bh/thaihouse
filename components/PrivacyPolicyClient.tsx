'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Flower2, ShieldCheck } from 'lucide-react';
import type { StudioSettings } from '@/lib/site-settings';

interface PrivacyPolicyClientProps {
  settings: StudioSettings;
}

export default function PrivacyPolicyClient({
  settings,
}: PrivacyPolicyClientProps) {
  const [lang, setLang] = useState<'de' | 'en'>('de');
  const phone = settings.contact.phoneDisplay;
  const calendarEmail =
    settings.calendar.enabled && settings.calendar.calendarId
      ? settings.calendar.calendarId
      : '';
  const contactEmail = 'info@linlada-thai-massage.de';

  return (
    <div className="min-h-screen bg-warm-alabaster-cream text-on-warm-alabaster-cream flex flex-col">
      <header className="sticky top-0 z-30 bg-warm-alabaster-cream/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Flower2
              className="w-6 h-6 text-muted-antique-gold shrink-0"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="font-title text-lg font-semibold text-deep-dark-olive leading-tight truncate">
                Thaihausmassage Dresden
              </p>
              <p className="text-xs text-on-surface-muted truncate">
                {lang === 'de' ? 'Datenschutzerklärung (DSGVO)' : 'Privacy Policy (GDPR)'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex rounded-full border border-outline-variant bg-surface-container-low p-0.5"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLang('de')}
                aria-pressed={lang === 'de'}
                className={`px-3 h-8 rounded-full text-xs font-semibold transition-colors ${
                  lang === 'de'
                    ? 'bg-deep-dark-olive text-on-deep-dark-olive'
                    : 'text-on-surface-muted hover:text-deep-dark-olive'
                }`}
              >
                DE
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 h-8 rounded-full text-xs font-semibold transition-colors ${
                  lang === 'en'
                    ? 'bg-deep-dark-olive text-on-deep-dark-olive'
                    : 'text-on-surface-muted hover:text-deep-dark-olive'
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 h-9 rounded-full border border-outline-variant text-sm font-semibold text-deep-dark-olive hover:bg-soft-olive-sage transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'de' ? 'Zur Startseite' : 'Back to site'}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-5 sm:px-6 py-10 sm:py-14">
        <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-10 flex flex-col gap-8">
          <div className="flex flex-col gap-3 border-b border-outline-variant pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-earthy-olive-green">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'de'
                  ? 'Datenschutz gemäß DSGVO & TDDDG'
                  : 'Data protection under GDPR & German TDDDG'}
              </span>
            </div>
            <h1 className="font-headline text-3xl sm:text-4xl font-semibold text-deep-dark-olive">
              {lang === 'de' ? 'Datenschutzerklärung' : 'Privacy Policy'}
            </h1>
            <p className="text-sm text-on-surface-muted leading-relaxed">
              {lang === 'de'
                ? 'Wir freuen uns über Ihr Interesse an unserem Massagestudio in Dresden. Nachfolgend informieren wir Sie ausführlich über den Umgang mit Ihren personenbezogenen Daten gemäß der Datenschutz-Grundverordnung (DSGVO) sowie dem Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG).'
                : 'Thank you for visiting our Thai massage studio website in Dresden. Below we explain how personal data is processed in accordance with the EU General Data Protection Regulation (GDPR) and the German TDDDG.'}
            </p>
          </div>

          {lang === 'de' ? (
            <div className="flex flex-col gap-7 text-sm sm:text-[15px] leading-relaxed text-on-warm-alabaster-cream">
              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  1. Verantwortliche Stelle
                </h2>
                <p className="text-on-surface-muted">
                  Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:
                </p>
                <div className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4 text-deep-dark-olive leading-relaxed">
                  <p className="font-semibold">Thai Hause Massage (Thaihausmassage Dresden)</p>
                  <p>Inhaberin: Ladda Sinpichai</p>
                  <p>Bürgerstraße 33, 01127 Dresden (Pieschen), Deutschland</p>
                  <p className="tabular-nums">Telefon: {phone}</p>
                  <p>
                    E-Mail:{' '}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="underline underline-offset-4 hover:text-earthy-olive-green"
                    >
                      {contactEmail}
                    </a>
                  </p>
                  {calendarEmail && (
                    <p>
                      Termin-Kalender:{' '}
                      <a
                        href={`mailto:${calendarEmail}`}
                        className="underline underline-offset-4 hover:text-earthy-olive-green"
                      >
                        {calendarEmail}
                      </a>
                    </p>
                  )}
                </div>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  2. Zugriffsdaten &amp; Server-Logfiles
                </h2>
                <p className="text-on-surface-muted">
                  Beim Aufruf unserer Website erhebt der Hosting-Anbieter automatisch technisch notwendige Zugriffsdaten (z. B. IP-Adresse in gekürzter oder temporärer Form, Datum und Uhrzeit des Zugriffs, Browsertyp, Betriebssystem, Referrer-URL). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der sicheren, fehlerfreien Bereitstellung der Website). Eine Zusammenführung dieser Daten mit anderen Datenquellen erfolgt nicht.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  3. Cookies &amp; lokale Speicherung im Browser (TDDDG)
                </h2>
                <p className="text-on-surface-muted">
                  Diese Website setzt keine Werbe-, Tracking- oder Analyse-Cookies ein. Wir nutzen ausschließlich technisch erforderlichen lokalen Browser-Speicher (<em>localStorage</em> / <em>sessionStorage</em> gemäß § 25 Abs. 2 Nr. 2 TDDDG), um Ihre gewählte Sprache, eine lokale Shop-Reservierungsliste, die letzte Terminübersicht sowie ggf. das Ausblenden eines Hinweis-Banners auf Ihrem eigenen Endgerät zu merken. Sie können diese Daten jederzeit über die Einstellungen Ihres Browsers löschen.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  4. Terminanfragen, Google Kalender &amp; .ics-Dateien
                </h2>
                <p className="text-on-surface-muted">
                  Wenn Sie das Terminanfrage-Formular ausfüllen (z. B. Name, Telefonnummer oder E-Mail, Wunschbehandlung, Datum, Uhrzeit und optionale Hinweise), erfolgt die Verarbeitung zur Vorbereitung eines Termins bzw. vorvertraglicher Maßnahmen gemäß Art. 6 Abs. 1 lit. b DSGVO.
                </p>
                <p className="text-on-surface-muted">
                  Die Daten Ihrer Anfrage werden lokal in Ihrem Browser angezeigt. Erst wenn Sie aktiv auf „In Google Kalender merken“, einen externen Buchungslink oder „Termin (.ics)“ klicken, wird ein Kalendereintrag vorbereitet bzw. an Google Kalender (Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) übergeben.
                </p>
                <p className="text-on-surface-muted">
                  Sofern eine optionale Kalender-Vorschau im Buchungsfenster aktiviert ist, wird diese erst nach Ihrem ausdrücklichen Klick auf „Freie Zeiten im Kalender ansehen“ geladen (Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO). Zuvor werden keine Daten an Google übertragen.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  5. Kontakt per Telefon, E-Mail &amp; WhatsApp
                </h2>
                <p className="text-on-surface-muted">
                  Bei Kontaktaufnahme per Telefon ({phone}) oder E-Mail ({contactEmail}) verarbeiten wir Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b und f DSGVO).
                </p>
                <p className="text-on-surface-muted">
                  Sofern WhatsApp aktiviert ist und Sie aktiv auf einen WhatsApp-Link (<em>wa.me</em>) klicken, verlassen Sie unsere Website und wechseln zu WhatsApp Ireland Limited (4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland). Dort gelten die Datenschutzbestimmungen von WhatsApp. Eine Datenübertragung an WhatsApp erfolgt vor Ihrem Klick nicht.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  6. Externe Links (Google Maps, Instagram)
                </h2>
                <p className="text-on-surface-muted">
                  Unsere Website enthält einfache Links zu Google Maps und Instagram. Beim bloßen Besuch unserer Seite werden keine Daten an diese Anbieter übertragen. Erst durch Ihr Anklicken des jeweiligen Links verlassen Sie unsere Website; ab diesem Zeitpunkt gilt die Datenschutzerklärung des jeweiligen Anbieters.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  7. Speicherdauer
                </h2>
                <p className="text-on-surface-muted">
                  Personenbezogene Daten werden nur so lange gespeichert, wie dies für die Bearbeitung Ihrer Anfrage oder zur Erfüllung gesetzlicher Aufbewahrungspflichten (z. B. nach HGB oder AO) erforderlich ist. Anschließend werden die Daten gelöscht.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  8. Ihre Rechte nach der DSGVO
                </h2>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-on-surface-muted">
                  <li>Auskunft über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO)</li>
                  <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
                  <li>Löschung Ihrer Daten, sofern keine gesetzlichen Pflichten entgegenstehen (Art. 17 DSGVO)</li>
                  <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                  <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
                  <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
                  <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
                </ul>
                <p className="text-on-surface-muted mt-2">
                  Zudem steht Ihnen ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde zu (Art. 77 DSGVO). Für Sachsen zuständig ist:
                </p>
                <div className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4 text-sm text-deep-dark-olive">
                  <p className="font-semibold">
                    Sächsischer Datenschutz- und Transparenzbeauftragter
                  </p>
                  <p>Maternistraße 17, 01067 Dresden, Deutschland</p>
                </div>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  9. SSL-/TLS-Verschlüsselung &amp; Aktualität
                </h2>
                <p className="text-on-surface-muted">
                  Aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte nutzt diese Website eine SSL- bzw. TLS-Verschlüsselung (erkennbar an „https://“ in der Adresszeile Ihres Browsers). Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen.
                </p>
                <p className="text-xs text-on-surface-muted">
                  Hinweis: Diese Datenschutzerklärung enthält Standardangaben für den Betrieb dieser Studio-Website und ersetzt keine individuelle Rechtsberatung.
                </p>
                <p className="text-xs text-on-surface-muted tabular-nums">
                  Stand: Dezember 2026
                </p>
              </section>
            </div>
          ) : (
            <div className="flex flex-col gap-7 text-sm sm:text-[15px] leading-relaxed text-on-warm-alabaster-cream">
              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  1. Data Controller
                </h2>
                <div className="rounded-lg bg-warm-alabaster-cream border border-outline-variant p-4 text-deep-dark-olive leading-relaxed">
                  <p className="font-semibold">Thai Hause Massage (Thaihausmassage Dresden)</p>
                  <p>Owner: Ladda Sinpichai</p>
                  <p>Bürgerstraße 33, 01127 Dresden (Pieschen), Germany</p>
                  <p className="tabular-nums">Phone: {phone}</p>
                  <p>
                    Email:{' '}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="underline underline-offset-4 hover:text-earthy-olive-green"
                    >
                      {contactEmail}
                    </a>
                  </p>
                  {calendarEmail && (
                    <p>
                      Booking calendar:{' '}
                      <a
                        href={`mailto:${calendarEmail}`}
                        className="underline underline-offset-4 hover:text-earthy-olive-green"
                      >
                        {calendarEmail}
                      </a>
                    </p>
                  )}
                </div>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  2. Server Logs &amp; Hosting
                </h2>
                <p className="text-on-surface-muted">
                  When visiting this website, the hosting provider processes technically necessary connection data (such as IP address, timestamp, browser type, OS, and referrer URL) strictly to ensure reliable and secure operation (Art. 6(1)(f) GDPR).
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  3. Cookies &amp; Local Browser Storage
                </h2>
                <p className="text-on-surface-muted">
                  We do not use advertising, analytics, or cross-site tracking cookies. Only technically necessary local storage is used on your device (Section 25(2) No. 2 TDDDG) to remember your chosen language, local shop reservation list, last appointment summary, and dismissed announcement banners. You may clear this at any time in your browser settings.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  4. Appointment Requests &amp; Google Calendar
                </h2>
                <p className="text-on-surface-muted">
                  Details entered in the booking request modal are used solely to prepare your appointment inquiry (Art. 6(1)(b) GDPR). External links to Google Calendar (targeting the studio calendar configured in Settings) or downloadable <code>.ics</code> files are only triggered when you actively click them. Optional calendar availability previews load only after you click &ldquo;View availability calendar&rdquo; (consent under Art. 6(1)(a) GDPR).
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  5. Phone, Email, WhatsApp &amp; External Links
                </h2>
                <p className="text-on-surface-muted">
                  When you call us ({phone}), email us ({contactEmail}), or actively open a WhatsApp, Google Maps, or Instagram link, your data is handled strictly to respond to your inquiry (or under the respective external provider&apos;s privacy policy after leaving our site). No data is transmitted to those providers before you click.
                </p>
              </section>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-xl font-semibold text-deep-dark-olive">
                  6. Your Rights Under the GDPR
                </h2>
                <p className="text-on-surface-muted">
                  You have the right to access (Art. 15), rectify (Art. 16), erase (Art. 17), restrict processing (Art. 18), data portability (Art. 20), object (Art. 21), withdraw consent (Art. 7(3)), and file a complaint with the supervisory authority (Art. 77 GDPR): Sächsischer Datenschutz- und Transparenzbeauftragter, Maternistraße 17, 01067 Dresden, Germany.
                </p>
                <p className="text-xs text-on-surface-muted">
                  Note: This English summary is provided for convenience alongside the German Datenschutzerklärung. It does not replace individual legal counsel.
                </p>
                <p className="text-xs text-on-surface-muted tabular-nums">
                  Last updated: December 2026
                </p>
              </section>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
