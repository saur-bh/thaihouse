'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
import type { TranslationDict } from '@/lib/translations';
import type { STATUS_COPY, StudioSettings } from '@/lib/site-settings';

interface LegalModalProps {
  kind: 'imprint' | 'privacy' | null;
  settings: StudioSettings;
  statusCopy: (typeof STATUS_COPY)[keyof typeof STATUS_COPY];
  t: TranslationDict;
  onClose: () => void;
}

export default function LegalModal({
  kind,
  settings,
  statusCopy,
  t,
  onClose,
}: LegalModalProps) {
  useEffect(() => {
    if (!kind) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [kind, onClose]);

  const title = kind === 'imprint' ? t.legal.imprintTitle : t.legal.privacyTitle;
  const rawBody = kind === 'imprint' ? t.legal.imprintBody : t.legal.privacyBody;
  const whatsappText = settings.contact.whatsappEnabled
    ? settings.contact.whatsappDisplay
    : statusCopy.whatsappPending;
  const body = rawBody.map((line) =>
    line
      .replaceAll('0351 / 27806674', settings.contact.phoneDisplay)
      .replaceAll('0176 / 46195584', whatsappText)
  );

  return (
    <AnimatePresence>
      {kind && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-dark-olive/60 p-4 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl bg-warm-alabaster-cream border border-outline-variant p-6 sm:p-8 text-on-warm-alabaster-cream shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
              <h2
                id="legal-modal-title"
                className="font-headline text-2xl font-semibold text-deep-dark-olive"
              >
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.legal.close}
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center border border-outline-variant text-deep-dark-olive hover:bg-soft-olive-sage transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="pt-5 flex flex-col gap-3 text-sm leading-relaxed text-on-surface-muted">
              {kind === 'imprint' && (
                <p className="font-semibold text-deep-dark-olive">
                  Thai Hause Massage · Inh. Ladda Sinpichai · E-Mail: info@linlada-thai-massage.de
                </p>
              )}
              {body.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
              {kind === 'privacy' && (
                <Link
                  href="/privacy-policy"
                  onClick={onClose}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-earthy-olive-green hover:underline underline-offset-4 w-fit"
                >
                  <span>Datenschutzerklärung / Privacy Policy (DSGVO)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
            <div className="pt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 h-10 rounded-full bg-deep-dark-olive text-on-deep-dark-olive hover:bg-earthy-olive-green transition-colors text-sm font-semibold"
              >
                {t.legal.close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
