import type { Metadata } from 'next';
import { getAdminAuthStatus } from '@/lib/admin-auth';
import AdminSettingsClient from '@/components/AdminSettingsClient';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export const metadata: Metadata = {
  title: 'Studio Settings · Thaihausmassage Dresden',
  description: 'Manage WhatsApp, online booking status, calendar, and pricing.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminSettingsPage() {
  const authStatus = await getAdminAuthStatus();
  return <AdminSettingsClient initialAuthStatus={authStatus} />;
}
