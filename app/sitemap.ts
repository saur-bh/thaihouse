import type { MetadataRoute } from 'next';
import { resolveSiteUrl } from '@/lib/seo';
import { SERVICE_PAGES } from '@/lib/seo-pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = resolveSiteUrl();
  const lastModified = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/preise', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/kontakt', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/ueber-uns', changeFrequency: 'monthly', priority: 0.75 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/impressum', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/datenschutz', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((page) => ({
    url: `${siteUrl}/${page.slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: page.sitemapPriority,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceRoutes,
  ];
}
