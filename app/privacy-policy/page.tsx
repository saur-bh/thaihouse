import type { Metadata } from 'next';
import PrivacyPolicyClient from '@/components/PrivacyPolicyClient';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung | Thaihausmassage Dresden',
  description:
    'Informationen zum Datenschutz gemäß DSGVO und TDDDG für Thai Hause Massage (Inh. Ladda Sinpichai), Bürgerstraße 33, 01127 Dresden.',
};

export default async function PrivacyPolicyPage() {
  const settings = await readStudioSettings();
  return <PrivacyPolicyClient settings={settings} />;
}
