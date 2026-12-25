import { getArticleBySlug } from '@/data/articles.data';
import { OG_CONTENT_TYPE, OG_SIZE, renderGlastorOgCard } from '@/lib/ogCard';

export const alt = 'GLASTOR® Technical RFD';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return renderGlastorOgCard({
      badge: 'GLASTOR® RFD LABS',
      title: 'Ingeniería de Sistemas en Rust',
      subtitle: 'Benchmarks reproducibles, latencia p99 y optimización cloud.',
      metrics: [
        { label: 'Latencia p99', value: '1.8 ms' },
        { label: 'Ahorro Cloud', value: '-45% a -70%' },
        { label: 'DLP Rust', value: '165 µs' },
      ],
    });
  }

  return renderGlastorOgCard({
    badge: `${article.rfdId} · ${article.toolchain.split('·')[0].trim()}`,
    title: article.title,
    subtitle: article.subtitle,
    metrics: article.metrics.map((m) => ({ label: m.label, value: m.value })),
    footerRight: `glastor.es/recursos/${article.id}`,
  });
}
