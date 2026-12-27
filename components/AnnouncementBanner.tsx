'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarOff, Megaphone, Sparkles, X } from 'lucide-react';
import {
  sanitizeBannerLinkUrl,
  type BannerTone,
  type StudioBannerSettings,
} from '@/lib/site-settings';

interface AnnouncementBannerProps {
  banner: StudioBannerSettings;
  preview?: boolean;
}

const TONE_STYLES: Record<
  BannerTone,
  {
    wrapper: string;
    icon: string;
    title: string;
    message: string;
    link: string;
    dismiss: string;
  }
> = {
  offer: {
    wrapper: 'bg-gold-tint border-muted-antique-gold/60 text-deep-dark-olive',
    icon: 'text-gold-text',
    title: 'text-deep-dark-olive',
    message: 'text-on-muted-antique-gold',
    link: 'border-muted-antique-gold text-deep-dark-olive hover:bg-warm-alabaster-cream/70',
    dismiss: 'text-deep-dark-olive/70 hover:text-deep-dark-olive hover:bg-warm-alabaster-cream/60',
  },
  notice: {
    wrapper: 'bg-soft-olive-sage/85 border-earthy-olive-green/35 text-deep-dark-olive',
    icon: 'text-earthy-olive-green',
    title: 'text-deep-dark-olive',
    message: 'text-deep-dark-olive/90',
    link: 'border-earthy-olive-green/60 text-deep-dark-olive hover:bg-warm-alabaster-cream/70',
    dismiss: 'text-deep-dark-olive/70 hover:text-deep-dark-olive hover:bg-warm-alabaster-cream/60',
  },
  holiday: {
    wrapper: 'bg-deep-dark-olive border-earthy-olive-green text-on-deep-dark-olive',
    icon: 'text-muted-antique-gold',
    title: 'text-on-deep-dark-olive',
    message: 'text-soft-olive-sage',
    link: 'border-soft-olive-sage/50 text-on-deep-dark-olive hover:bg-earthy-olive-green',
    dismiss: 'text-soft-olive-sage hover:text-on-deep-dark-olive hover:bg-earthy-olive-green/70',
  },
};

function BannerIcon({ tone, className }: { tone: BannerTone; className: string }) {
  if (tone === 'offer') {
    return <Sparkles className={className} aria-hidden="true" />;
  }
  if (tone === 'holiday') {
    return <CalendarOff className={className} aria-hidden="true" />;
  }
  return <Megaphone className={className} aria-hidden="true" />;
}

export default function AnnouncementBanner({
  banner,
  preview = false,
}: AnnouncementBannerProps) {
  const signature = `${banner.tone}|${banner.title}|${banner.message}`;
  const [dismissedSig, setDismissedSig] = useState<string | null>(null);

  useEffect(() => {
    if (preview || !banner.dismissible) return;
    const id = window.setTimeout(() => {
      try {
        const saved = window.sessionStorage.getItem('thaihaus_dismissed_banner');
        if (saved === signature) {
          setDismissedSig(saved);
        }
      } catch {
        // Ignore restricted sessionStorage.
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [banner.dismissible, preview, signature]);

  const hasContent = Boolean(banner.title.trim() || banner.message.trim());
  if (!preview && (!banner.enabled || !hasContent)) return null;
  if (!preview && banner.dismissible && dismissedSig === signature) return null;

  const styles = TONE_STYLES[banner.tone] ?? TONE_STYLES.notice;
  const safeUrl = sanitizeBannerLinkUrl(banner.linkUrl);
  const showLink = Boolean(safeUrl && banner.linkLabel.trim());
  const isInternalLink =
    safeUrl.startsWith('/') || safeUrl.startsWith('#');

  const handleDismiss = () => {
    if (preview) return;
    setDismissedSig(signature);
    try {
      window.sessionStorage.setItem('thaihaus_dismissed_banner', signature);
    } catch {
      // ignore
    }
  };

  return (
    <div
      role={preview ? undefined : 'region'}
      aria-label={preview ? undefined : banner.title || 'Studio notice'}
      className={`w-full border-b ${preview ? 'rounded-lg border' : ''} ${styles.wrapper}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <BannerIcon tone={banner.tone} className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${styles.icon}`} />
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline gap-x-2.5 gap-y-0.5 min-w-0 text-sm leading-snug">
            {banner.title.trim() && (
              <span className={`font-semibold ${styles.title}`}>
                {banner.title}
              </span>
            )}
            {banner.message.trim() && (
              <span className={styles.message}>{banner.message}</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {showLink &&
            (isInternalLink ? (
              safeUrl.startsWith('#') ? (
                <a
                  href={safeUrl}
                  className={`inline-flex items-center px-3.5 h-8 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap ${styles.link}`}
                >
                  {banner.linkLabel}
                </a>
              ) : (
                <Link
                  href={safeUrl}
                  className={`inline-flex items-center px-3.5 h-8 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap ${styles.link}`}
                >
                  {banner.linkLabel}
                </Link>
              )
            ) : (
              <a
                href={safeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center px-3.5 h-8 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap ${styles.link}`}
              >
                {banner.linkLabel}
              </a>
            ))}

          {banner.dismissible && !preview && (
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close announcement"
              className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors shrink-0 ${styles.dismiss}`}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
