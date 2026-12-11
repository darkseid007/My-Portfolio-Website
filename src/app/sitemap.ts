import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mayank.dev';
  const routes = [
    '',
    '/about',
    '/work',
    '/work/krishisetu',
    '/work/finflow',
    '/work/forma',
    '/work/nexus',
    '/services',
    '/experience',
    '/journal',
    '/contact',
    '/resume',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
