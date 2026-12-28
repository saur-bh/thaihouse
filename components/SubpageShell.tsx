'use client';

import { useState, type ReactNode } from 'react';
import {
  CALENDAR_COPY,
  STATUS_COPY,
  type StudioSettings,
} from '@/lib/site-settings';
import { TRANSLATIONS } from '@/lib/translations';
import BookingModal from './BookingModal';
import { MobileStickyBar, SiteFooter, SiteHeader } from './SiteChrome';

interface SubpageShellProps {
  settings: StudioSettings;
  activePath: string;
  children: ReactNode;
}

export default function SubpageShell({
  settings,
  activePath,
  children,
}: SubpageShellProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-warm-alabaster-cream text-on-warm-alabaster-cream">
      <SiteHeader
        settings={settings}
        onOpenBooking={() => setBookingOpen(true)}
        activePath={activePath}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
      <MobileStickyBar
        settings={settings}
        onOpenBooking={() => setBookingOpen(true)}
      />
      <BookingModal
        open={bookingOpen}
        initialMode="single"
        initialServiceId="thaimassage"
        settings={settings}
        statusCopy={STATUS_COPY.de}
        calendarCopy={CALENDAR_COPY.de}
        t={TRANSLATIONS.de}
        onClose={() => setBookingOpen(false)}
        onSaved={() => {}}
      />
    </div>
  );
}
