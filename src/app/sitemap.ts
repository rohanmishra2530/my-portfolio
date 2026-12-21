import type { MetadataRoute } from 'next';
import { getAllWork } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://rohanmishra.in';
  const staticRoutes = ['', '/about', '/experience', '/work', '/connect'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const workRoutes = getAllWork().map((item) => ({
    url: `${baseUrl}/work/${item.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...workRoutes];
}
