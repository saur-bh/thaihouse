import ThaihausApp from '@/components/ThaihausApp';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const settings = await readStudioSettings();
  return <ThaihausApp initialSettings={settings} />;
}
