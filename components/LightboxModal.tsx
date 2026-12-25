'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TranslationDict } from '@/lib/translations';

export interface LightboxPhoto {
  src: string;
  alt: string;
  title: string;
  description: string;
  imageClassName?: string;
}

interface LightboxModalProps {
  photos: LightboxPhoto[];
  activeIndex: number | null;
  t: TranslationDict;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function LightboxModal({
  photos,
  activeIndex,
  t,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length, onClose, onNavigate]);

  const current = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-deep-dark-olive/90 p-4 sm:p-8 flex items-center justify-center backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t.lightbox.close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-warm-alabaster-cream/10 border border-warm-alabaster-cream/30 text-warm-alabaster-cream flex items-center justify-center hover:bg-warm-alabaster-cream/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + photos.length) % photos.length);
                }}
                aria-label={t.lightbox.previous}
                className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-warm-alabaster-cream/10 border border-warm-alabaster-cream/30 text-warm-alabaster-cream flex items-center justify-center hover:bg-warm-alabaster-cream/20 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % photos.length);
                }}
                aria-label={t.lightbox.next}
                className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-warm-alabaster-cream/10 border border-warm-alabaster-cream/30 text-warm-alabaster-cream flex items-center justify-center hover:bg-warm-alabaster-cream/20 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <motion.div
            key={current.src + activeIndex}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex flex-col gap-4"
          >
            <div className="relative w-full aspect-[4/3] max-h-[72vh] rounded-xl overflow-hidden border border-muted-antique-gold/60 bg-deep-dark-olive">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                referrerPolicy="no-referrer"
                className={current.imageClassName || 'object-cover object-center'}
              />
            </div>
            <div className="text-center text-warm-alabaster-cream px-2">
              <h3 className="font-headline text-2xl font-semibold">
                {current.title}
              </h3>
              <p className="mt-1 text-sm text-soft-olive-sage max-w-xl mx-auto">
                {current.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
