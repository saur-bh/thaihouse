import ThaihausApp from '@/components/ThaihausApp';
import {
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  resolveSiteUrl,
} from '@/lib/seo';
import { readStudioSettings } from '@/lib/site-settings-server';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const settings = await readStudioSettings();
  const siteUrl = resolveSiteUrl();
  const localBusinessJson = JSON.stringify(
    buildLocalBusinessJsonLd(settings, siteUrl)
  ).replace(/</g, '\\u003c');
  const faqJson = JSON.stringify(buildFaqJsonLd(settings)).replace(
    /</g,
    '\\u003c'
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: localBusinessJson }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJson }}
      />
      <ThaihausApp initialSettings={settings} />
    </>
  );
}
