import { tools } from '@/data/tools';

export default function sitemap() {
  const baseUrl = 'https://aireviewer.com';

  // Base routes
  const routes = ['', '/about', '/contact', '/terms'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));

  // Tool routes
  const toolRoutes = tools.map((tool) => ({
    url: `${baseUrl}/reviews/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...routes, ...toolRoutes];
}
