import { describe, expect, it } from 'vitest';
import { GET } from './route';
import { TECH_ARTICLES } from '@/data/articles.data';

describe('GET /rss.xml', () => {
  it('returns valid RSS 2.0 XML with Atom self-link and all RFD articles', async () => {
    const response = GET();
    const xml = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('application/rss+xml; charset=utf-8');
    expect(xml).toContain('<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">');
    expect(xml).toContain(
      '<atom:link href="https://glastor.es/rss.xml" rel="self" type="application/rss+xml" />',
    );

    for (const article of TECH_ARTICLES) {
      expect(xml).toContain(`[${article.rfdId}]`);
      expect(xml).toContain(`https://glastor.es/recursos/${article.id}`);
    }
  });

  it('orders the newest RFD (RFD-007) before older articles', async () => {
    const xml = await GET().text();
    const rfd007Index = xml.indexOf('[RFD-007]');
    const rfd001Index = xml.indexOf('[RFD-001]');

    expect(rfd007Index).toBeGreaterThan(-1);
    expect(rfd001Index).toBeGreaterThan(-1);
    expect(rfd007Index).toBeLessThan(rfd001Index);
  });
});
