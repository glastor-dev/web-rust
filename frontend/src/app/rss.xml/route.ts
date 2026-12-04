import { TECH_ARTICLES } from '@/data/articles.data';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function GET() {
  const siteUrl = 'https://glastor.es';
  const sorted = [...TECH_ARTICLES].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  const latestDate = sorted[0]?.isoDate
    ? new Date(`${sorted[0].isoDate}T12:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const items = sorted
    .map((article) => {
      const url = `${siteUrl}/recursos/${article.id}`;
      const pubDate = new Date(`${article.isoDate}T12:00:00Z`).toUTCString();
      const categories = [
        article.rfdId,
        article.tech,
        ...article.tags.map((t) => t.replace(/^#/, '')),
      ]
        .map((cat) => `      <category>${escapeXml(cat)}</category>`)
        .join('\n');

      return `    <item>
      <title>${escapeXml(`[${article.rfdId}] ${article.title}`)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>founder@glastor.es (${escapeXml(article.author.name)})</author>
      <description>${escapeXml(`${article.subtitle} — ${article.excerpt}`)}</description>
${categories}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>GLASTOR® Labs — RFDs e Ingeniería de Sistemas en Rust</title>
    <link>${siteUrl}/recursos</link>
    <description>RFDs técnicos, arquitecturas críticas en Rust, SIMD, Kubernetes zero-downtime, AI Privacy (pii-veil) y benchmarks reproducibles del equipo GLASTOR®.</description>
    <language>es-ES</language>
    <lastBuildDate>${latestDate}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
