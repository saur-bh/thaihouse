import type { Metadata } from 'next';
import PrivacyPolicyClient from '@/components/PrivacyPolicyClient';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung',
  description:
    'Informationen zum Datenschutz gemäß DSGVO und TDDDG für Thai Hause Massage (Inh. Ladda Sinpichai), Bürgerstraße 33, 01127 Dresden.',
  alternates: { canonical: '/datenschutz' },
};

export default async function DatenschutzPage() {
  const settings = await readStudioSettings();
  return <PrivacyPolicyClient settings={settings} />;
}
