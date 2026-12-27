'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  COUPLE_VOUCHER_OPTIONS,
  MASSAGE_SERVICES,
  TIME_SLOTS,
  buildBookingIcsContent,
  buildGoogleCalendarUrl,
  type MassageService,
} from '@/lib/data';
import {
  buildConfiguredWhatsAppHref,
  isBookingActive,
  sanitizeCalendarEmbedUrl,
  sanitizeSafeUrl,
  type CALENDAR_COPY,
  type STATUS_COPY,
  type StudioSettings,
} from '@/lib/site-settings';
import type { TranslationDict } from '@/lib/translations';

export interface BookingRecord {
  id: string;
  mode: 'single' | 'couple';
  treatmentName: string;
  durationMinutes: number;
  priceEur: number;
  date: string;
  time: string;
  customerName: string;
  contact: string;
  note: string;
  createdAt: string;
}

interface BookingModalProps {
  open: boolean;
  initialMode: 'single' | 'couple';
  initialServiceId: MassageService['id'];
  settings: StudioSettings;
  statusCopy: (typeof STATUS_COPY)[keyof typeof STATUS_COPY];
  calendarCopy: (typeof CALENDAR_COPY)[keyof typeof CALENDAR_COPY];
  t: TranslationDict;
  onClose: () => void;
  onSaved: (record: BookingRecord) => void;
}

function getNextBusinessDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function buildBookingRecord(params: {
  mode: 'single' | 'couple';
  treatmentName: string;
  durationMinutes: number;
  priceEur: number;
  date: string;
  time: string;
  customerName: string;
  contact: string;
  note: string;
}): BookingRecord {
  const now = new Date();
  return {
    id: `booking-${now.getTime()}`,
    ...params,
    createdAt: now.toISOString(),
  };
}

function BookingModalContent({
  initialMode,
  initialServiceId,
  settings,
  statusCopy,
  calendarCopy,
  t,
  onClose,
  onSaved,
}: Omit<BookingModalProps, 'open'>) {
  const [mode, setMode] = useState<'single' | 'couple'>(initialMode);
  const [serviceId, setServiceId] = useState<MassageService['id']>(initialServiceId);
  const [durationIdx, setDurationIdx] = useState<number>(0);
  const [coupleOptionId, setCoupleOptionId] = useState<
    (typeof COUPLE_VOUCHER_OPTIONS)[number]['id']
  >('couple-oil-60');
  const [date, setDate] = useState<string>(() => getNextBusinessDate());
  const [time, setTime] = useState<string>('11:00');
  const [name, setName] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);
  const [showAvailability, setShowAvailability] = useState<boolean>(false);

  const activeCalendarId =
    settings.calendar.enabled && settings.calendar.calendarId
      ? settings.calendar.calendarId
      : '';
  const safeScheduleUrl =
    settings.calendar.enabled && settings.calendar.appointmentScheduleUrl
      ? sanitizeSafeUrl(settings.calendar.appointmentScheduleUrl, '')
      : '';
  const safeEmbedUrl =
    settings.calendar.enabled && settings.calendar.showAvailabilityInModal
      ? sanitizeCalendarEmbedUrl(settings.calendar.embedUrl)
      : '';
  const bookingActive = isBookingActive(settings);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const currentService =
    MASSAGE_SERVICES.find((s) => s.id === serviceId) ?? MASSAGE_SERVICES[0];
  const currentServiceOptions =
    settings.pricing.massages[currentService.id] ?? currentService.options;
  const safeDurationIdx =
    durationIdx < currentServiceOptions.length ? durationIdx : 0;
  const selectedSingleOption = currentServiceOptions[safeDurationIdx];
  const selectedCoupleOption =
    settings.pricing.coupleVouchers[coupleOptionId] ??
    settings.pricing.coupleVouchers['couple-oil-60'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !date.trim()) {
      setError(t.modal.validationError);
      return;
    }
    setError('');
    const record = buildBookingRecord(
      mode === 'single'
        ? {
            mode: 'single',
            treatmentName: t.massages.items[currentService.id].name,
            durationMinutes: selectedSingleOption.minutes,
            priceEur: selectedSingleOption.priceEur,
            date,
            time,
            customerName: name.trim(),
            contact: contact.trim(),
            note: note.trim(),
          }
        : {
            mode: 'couple',
            treatmentName: t.massages.voucher.options[coupleOptionId],
            durationMinutes: selectedCoupleOption.minutes,
            priceEur: selectedCoupleOption.priceEur,
            date,
            time,
            customerName: name.trim(),
            contact: contact.trim(),
            note: note.trim(),
          }
    );

    onSaved(record);
    setConfirmed(record);
  };

  const whatsappMessage = confirmed
    ? `Hallo Thaihausmassage, ich möchte gerne einen Termin anfragen:\n• ${confirmed.treatmentName} (${confirmed.durationMinutes} Min. · ${confirmed.priceEur} €)\n• Wunschtermin: ${confirmed.date} um ${confirmed.time} Uhr\n• Name: ${confirmed.customerName}\n• Kontakt: ${confirmed.contact}${confirmed.note ? `\n• Hinweis: ${confirmed.note}` : ''}`
    : '';

  const calendarDetails = confirmed
    ? `${confirmed.treatmentName} (${confirmed.durationMinutes} Min. · ${confirmed.priceEur} €)\nName: ${confirmed.customerName}\nKontakt: ${confirmed.contact}${confirmed.note ? `\nHinweis: ${confirmed.note}` : ''}`
    : '';

  const calendarUrl = confirmed
    ? buildGoogleCalendarUrl({
        title: `Thaihausmassage — ${confirmed.treatmentName}`,
        date: confirmed.date,
        time: confirmed.time,
        durationMinutes: confirmed.durationMinutes,
        details: calendarDetails,
        calendarId: activeCalendarId || undefined,
        timezone: settings.calendar.timezone,
      })
    : '';

  const handleDownloadIcs = () => {
    if (!confirmed) return;
    const ics = buildBookingIcsContent({
      uid: confirmed.id,
      title: `Thaihausmassage — ${confirmed.treatmentName}`,
      date: confirmed.date,
      time: confirmed.time,
      durationMinutes: confirmed.durationMinutes,
      details: calendarDetails,
      calendarId: activeCalendarId || undefined,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thaihausmassage-${confirmed.date}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl bg-warm-alabaster-cream border border-outline-variant p-6 sm:p-8 text-on-warm-alabaster-cream shadow-xl"
    >
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline-variant">
        <div>
          <h2
            id="booking-modal-title"
            className="font-headline text-2xl sm:text-3xl font-semibold text-deep-dark-olive"
          >
            {confirmed ? t.modal.confirmedTitle : t.modal.title}
          </h2>
          <p className="mt-1 text-sm text-on-surface-muted">
            {confirmed ? t.modal.confirmedText : t.modal.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.closeBtn}
          className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant text-deep-dark-olive hover:bg-soft-olive-sage transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {confirmed ? (
        <div className="pt-6 flex flex-col gap-5">
          <div className="rounded-lg bg-soft-olive-sage/60 border border-outline-variant p-5 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-earthy-olive-green font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{confirmed.treatmentName}</span>
            </div>
            <p className="text-sm text-deep-dark-olive tabular-nums">
              {confirmed.durationMinutes} {t.massages.minSuffix} · {confirmed.priceEur} €
            </p>
            <p className="text-sm text-on-surface-muted tabular-nums">
              {confirmed.date} · {confirmed.time} · {confirmed.customerName}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {settings.contact.whatsappEnabled ? (
              <a
                href={buildConfiguredWhatsAppHref(settings, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.modal.sendWhatsappBtn}</span>
              </a>
            ) : (
              <a
                href={settings.contact.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 h-11 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold whitespace-nowrap tabular-nums"
              >
                <span>{settings.contact.phoneDisplay}</span>
              </a>
            )}
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 h-11 rounded-full border border-earthy-olive-green text-deep-dark-olive hover:bg-soft-olive-sage transition-colors text-sm font-semibold whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>{t.modal.addCalendarBtn}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full border border-outline-variant text-xs font-semibold text-deep-dark-olive hover:bg-soft-olive-sage transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{calendarCopy.downloadIcsBtn}</span>
            </button>
            {activeCalendarId && (
              <p className="text-xs text-on-surface-muted text-center">
                {calendarCopy.invitedCalendarNote}{' '}
                <span className="font-semibold text-deep-dark-olive">
                  {activeCalendarId}
                </span>
              </p>
            )}
          </div>

          {!settings.contact.whatsappEnabled && (
            <p className="text-xs text-center text-on-surface-muted">
              {statusCopy.whatsappPending}
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            className="self-center px-4 py-2 text-sm text-on-surface-muted hover:text-deep-dark-olive transition-colors"
          >
            {t.modal.closeBtn}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="pt-6 flex flex-col gap-5">
          {!bookingActive && (
            <p className="rounded-lg bg-gold-tint border border-muted-antique-gold px-4 py-2.5 text-xs text-on-muted-antique-gold">
              {statusCopy.bookingPendingNote}
            </p>
          )}

          {safeScheduleUrl && (
            <a
              href={safeScheduleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-full border border-earthy-olive-green bg-soft-olive-sage/40 text-deep-dark-olive hover:bg-soft-olive-sage transition-colors text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>{calendarCopy.openScheduleBtn}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          )}

          {safeEmbedUrl && (
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setShowAvailability((v) => !v)}
                className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-earthy-olive-green hover:underline underline-offset-4"
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {showAvailability
                    ? calendarCopy.availabilityToggleHide
                    : calendarCopy.availabilityToggleShow}
                </span>
              </button>
              {showAvailability && (
                <div className="rounded-lg border border-outline-variant overflow-hidden bg-white">
                  <iframe
                    src={safeEmbedUrl}
                    title={calendarCopy.availabilityTitle}
                    sandbox="allow-scripts allow-same-origin"
                    className="w-full h-[260px] border-0"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          )}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-surface-container-low border border-outline-variant">
            <button
              type="button"
              onClick={() => setMode('single')}
              className={`h-10 rounded-md text-sm font-semibold transition-colors whitespace-nowrap ${
                mode === 'single'
                  ? 'bg-deep-dark-olive text-on-deep-dark-olive'
                  : 'text-on-surface-muted hover:text-deep-dark-olive'
              }`}
            >
              {t.modal.modeSingle}
            </button>
            <button
              type="button"
              onClick={() => setMode('couple')}
              className={`h-10 rounded-md text-sm font-semibold transition-colors whitespace-nowrap ${
                mode === 'couple'
                  ? 'bg-deep-dark-olive text-on-deep-dark-olive'
                  : 'text-on-surface-muted hover:text-deep-dark-olive'
              }`}
            >
              {t.modal.modeCouple}
            </button>
          </div>

          {mode === 'single' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>{t.modal.serviceLabel}</span>
                <select
                  value={serviceId}
                  onChange={(e) => {
                    setServiceId(e.target.value as MassageService['id']);
                    setDurationIdx(0);
                  }}
                  className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                >
                  {MASSAGE_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {t.massages.items[service.id].name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
                <span>{t.modal.durationLabel}</span>
                <select
                  value={safeDurationIdx}
                  onChange={(e) => setDurationIdx(Number(e.target.value))}
                  className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive tabular-nums focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
                >
                  {currentServiceOptions.map((opt, idx) => (
                    <option key={`${opt.minutes}-${idx}`} value={idx}>
                      {opt.minutes} {t.massages.minSuffix} — {opt.priceEur} €
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : (
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
              <span>{t.modal.serviceLabel}</span>
              <select
                value={coupleOptionId}
                onChange={(e) =>
                  setCoupleOptionId(
                    e.target.value as (typeof COUPLE_VOUCHER_OPTIONS)[number]['id']
                  )
                }
                className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive tabular-nums focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
              >
                {COUPLE_VOUCHER_OPTIONS.map((opt) => {
                  const cfg = settings.pricing.coupleVouchers[opt.id];
                  return (
                    <option key={opt.id} value={opt.id}>
                      {t.massages.voucher.options[opt.id]} — {cfg.priceEur} €
                    </option>
                  );
                })}
              </select>
            </label>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
              <span>{t.modal.dateLabel}</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive tabular-nums focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
              <span>{t.modal.timeLabel}</span>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive tabular-nums focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="text-xs text-on-surface-muted -mt-2">
            {t.modal.sundayNote}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
              <span>{t.modal.nameLabel}</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.modal.namePlaceholder}
                className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive placeholder:text-outline focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
              <span>{t.modal.contactLabel}</span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t.modal.contactPlaceholder}
                className="h-11 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-sm font-normal text-deep-dark-olive placeholder:text-outline focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5 text-sm font-semibold text-deep-dark-olive">
            <span>{t.modal.noteLabel}</span>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.modal.notePlaceholder}
              className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2.5 text-sm font-normal text-deep-dark-olive placeholder:text-outline focus:border-earthy-olive-green focus:outline-none focus:ring-2 focus:ring-earthy-olive-green/20 resize-none"
            />
          </label>

          {error && (
            <p className="text-sm font-medium text-[#7A2323]" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="h-12 w-full rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-earthy-olive-green focus-visible:ring-offset-2"
          >
            {t.modal.submitBtn}
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default function BookingModal({
  open,
  initialMode,
  initialServiceId,
  settings,
  statusCopy,
  calendarCopy,
  t,
  onClose,
  onSaved,
}: BookingModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-dark-olive/60 p-4 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <BookingModalContent
            key={`${initialMode}-${initialServiceId}`}
            initialMode={initialMode}
            initialServiceId={initialServiceId}
            settings={settings}
            statusCopy={statusCopy}
            calendarCopy={calendarCopy}
            t={t}
            onClose={onClose}
            onSaved={onSaved}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
