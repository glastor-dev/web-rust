import { getEnglishArticleBySlug } from '@/data/articles.en.data';
import { OG_CONTENT_TYPE, OG_SIZE, renderGlastorOgCard } from '@/lib/ogCard';

export const alt = 'GLASTOR® Engineering RFD';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getEnglishArticleBySlug(slug);

  if (!article) {
    return renderGlastorOgCard({
      badge: 'GLASTOR® RFD LABS',
      title: 'Rust Systems Engineering & Benchmarks',
      subtitle: 'Reproducible p99 benchmarks, cloud FinOps, and AI privacy.',
      metrics: [
        { label: 'p99 Latency', value: '1.8 ms' },
        { label: 'Cloud Savings', value: '-45% to -70%' },
        { label: 'PII DLP', value: '165 µs' },
      ],
    });
  }

  return renderGlastorOgCard({
    badge: `${article.rfdId} · ${article.toolchain.split('·')[0].trim()}`,
    title: article.title,
    subtitle: article.subtitle,
    metrics: article.metrics.map((m) => ({ label: m.label, value: m.value })),
    footerRight: `glastor.es/en/resources/${article.id}`,
  });
}
