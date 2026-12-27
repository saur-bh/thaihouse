import type { Metadata } from 'next';
import { readStudioSettings } from '@/lib/site-settings-server';
import AdminSettingsClient from '@/components/AdminSettingsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Studio Settings · Thaihausmassage Dresden',
  description: 'Manage WhatsApp, online booking status, banner notices, and pricing.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminSettingsPage() {
  const settings = await readStudioSettings();
  return <AdminSettingsClient initialSettings={settings} />;
}
