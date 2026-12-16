import type { MetadataRoute } from 'next';
import { TECH_ARTICLES } from '@/data/articles.data';
import { EN_TECH_ARTICLES } from '@/data/articles.en.data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://glastor.es';

  // Rutas activas de Glastor (Consultora e Ingeniería de Software en Rust)
  const routes = [
    { route: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { route: '/en', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/servicios', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/proyectos', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/nosotros', priority: 0.8, changeFrequency: 'monthly' as const },
    { route: '/arquitectura', priority: 0.8, changeFrequency: 'monthly' as const },
    { route: '/recursos', priority: 0.8, changeFrequency: 'weekly' as const },
    { route: '/en/resources', priority: 0.85, changeFrequency: 'weekly' as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map(
    ({ route, priority, changeFrequency }) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString().split('T')[0],
      changeFrequency,
      priority,
      ...(route === '' || route === '/en'
        ? {
            alternates: {
              languages: {
                es: `${baseUrl}/`,
                en: `${baseUrl}/en`,
              },
            },
          }
        : {}),
    }),
  );

  const articleEntries: MetadataRoute.Sitemap = TECH_ARTICLES.map((article) => ({
    url: `${baseUrl}/recursos/${article.id}`,
    lastModified: article.isoDate,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const enArticleEntries: MetadataRoute.Sitemap = EN_TECH_ARTICLES.map((article) => ({
    url: `${baseUrl}/en/resources/${article.id}`,
    lastModified: article.isoDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${baseUrl}/en/resources/${article.id}`,
        es: `${baseUrl}/recursos/${article.esSlug}`,
      },
    },
  }));

  return [...staticEntries, ...articleEntries, ...enArticleEntries];
}
