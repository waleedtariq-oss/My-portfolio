import type { MetadataRoute } from 'next';
import { primaryPageRoutes } from '@/content/navigation';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return primaryPageRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: route === '/' ? 'monthly' : 'yearly',
    priority: route === '/' ? 1 : route === '/contact-us' ? 0.7 : 0.6,
  }));
}
