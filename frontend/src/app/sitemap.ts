import type { MetadataRoute } from 'next';
import { TECH_ARTICLES } from '@/data/articles.data';
import { EN_TECH_ARTICLES } from '@/data/articles.en.data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://glastor.es';
  const today = new Date().toISOString().split('T')[0];

  const routes = [
    { route: '/', priority: 1.0, changeFrequency: 'weekly' as const },
    { route: '/argentina', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/en', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/servicios', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/proyectos', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/open-source', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/nosotros', priority: 0.8, changeFrequency: 'monthly' as const },
    { route: '/arquitectura', priority: 0.8, changeFrequency: 'monthly' as const },
    { route: '/recursos', priority: 0.8, changeFrequency: 'weekly' as const },
    { route: '/en/resources', priority: 0.85, changeFrequency: 'weekly' as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map(
    ({ route, priority, changeFrequency }) => {
      const alternates =
        route === '/' || route === '/argentina' || route === '/en'
          ? {
              languages: {
                es: `${baseUrl}/`,
                'es-AR': `${baseUrl}/argentina`,
                en: `${baseUrl}/en`,
                'x-default': `${baseUrl}/`,
              },
            }
          : route === '/recursos' || route === '/en/resources'
            ? {
                languages: {
                  es: `${baseUrl}/recursos`,
                  en: `${baseUrl}/en/resources`,
                  'x-default': `${baseUrl}/recursos`,
                },
              }
            : undefined;

      return {
        url: `${baseUrl}${route}`,
        lastModified: today,
        changeFrequency,
        priority,
        ...(alternates ? { alternates } : {}),
      };
    },
  );

  const enSlugMap = new Map(EN_TECH_ARTICLES.map((a) => [a.esSlug, a.id]));

  const articleEntries: MetadataRoute.Sitemap = TECH_ARTICLES.map((article) => {
    const enId = enSlugMap.get(article.id);
    return {
      url: `${baseUrl}/recursos/${article.id}`,
      lastModified: article.isoDate,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
      ...(enId
        ? {
            alternates: {
              languages: {
                es: `${baseUrl}/recursos/${article.id}`,
                en: `${baseUrl}/en/resources/${enId}`,
                'x-default': `${baseUrl}/recursos/${article.id}`,
              },
            },
          }
        : {}),
    };
  });

  const enArticleEntries: MetadataRoute.Sitemap = EN_TECH_ARTICLES.map((article) => ({
    url: `${baseUrl}/en/resources/${article.id}`,
    lastModified: article.isoDate,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${baseUrl}/en/resources/${article.id}`,
        es: `${baseUrl}/recursos/${article.esSlug}`,
        'x-default': `${baseUrl}/recursos/${article.esSlug}`,
      },
    },
  }));

  return [...staticEntries, ...articleEntries, ...enArticleEntries];
}
