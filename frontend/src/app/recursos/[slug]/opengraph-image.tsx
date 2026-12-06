import { ImageResponse } from 'next/og';
import { TECH_ARTICLES, getArticleBySlug } from '@/data/articles.data';

export const alt = 'GLASTOR® Technical RFD';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export function generateStaticParams() {
  return TECH_ARTICLES.map((article) => ({
    slug: article.id,
  }));
}

interface OgImageProps {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: OgImageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  const rfdId = article?.rfdId ?? 'RFD';
  const tech = (article?.tech ?? 'rust').toUpperCase();
  const readTime = article?.readTime ?? '8 min';
  const title = article?.title ?? 'GLASTOR® Technical Engineering RFDs';
  const subtitle =
    article?.subtitle ??
    'Arquitectura de sistemas en Rust, rendimiento determinístico y código verificable.';
  const metrics = article?.metrics.slice(0, 2) ?? [];

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#050505',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 64px',
        borderTop: '6px solid #00ff66',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Top Meta Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              display: 'flex',
              padding: '8px 16px',
              backgroundColor: 'rgba(0, 255, 102, 0.12)',
              border: '1px solid rgba(0, 255, 102, 0.45)',
              color: '#00ff66',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            {rfdId}
          </div>
          <div
            style={{
              display: 'flex',
              padding: '8px 14px',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              color: '#d4d4d8',
              fontSize: '18px',
              letterSpacing: '0.1em',
            }}
          >
            {tech}
          </div>
          <div
            style={{
              display: 'flex',
              color: '#a1a1aa',
              fontSize: '18px',
              letterSpacing: '0.08em',
            }}
          >
            {readTime}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: '24px',
            fontWeight: 900,
            letterSpacing: '0.12em',
            color: '#ffffff',
          }}
        >
          GLASTOR
          <span style={{ color: '#ffffff', marginLeft: '2px' }}>®</span>
        </div>
      </div>

      {/* Main Headline & Subtitle */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          maxWidth: '1040px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 68 ? '44px' : '52px',
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            color: '#ffffff',
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '22px',
            lineHeight: 1.4,
            color: '#a1a1aa',
          }}
        >
          {subtitle.length > 150 ? `${subtitle.slice(0, 147)}...` : subtitle}
        </div>
      </div>

      {/* Bottom Metrics + Domain */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.14)',
        }}
      >
        <div style={{ display: 'flex', gap: '20px' }}>
          {metrics.map((metric) => (
            <div
              key={metric.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 16px',
                backgroundColor: '#0b0b0b',
                border: '1px solid rgba(255, 255, 255, 0.14)',
              }}
            >
              <span style={{ color: '#00ff66', fontSize: '22px', fontWeight: 800 }}>
                {metric.value}
              </span>
              <span style={{ color: '#a1a1aa', fontSize: '16px' }}>{metric.label}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            color: '#00ff66',
            fontSize: '18px',
            letterSpacing: '0.08em',
          }}
        >
          glastor.es/recursos · @glastor-core
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
