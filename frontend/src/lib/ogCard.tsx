import { ImageResponse } from 'next/og';

export interface OgCardProps {
  badge: string;
  title: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  footerRight?: string;
}

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export function renderGlastorOgCard({
  badge,
  title,
  subtitle,
  metrics,
  footerRight = 'glastor.es · @glastor-core',
}: OgCardProps) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#050505',
        color: '#ffffff',
        padding: '54px 64px',
        fontFamily: 'sans-serif',
        border: '2px solid rgba(0, 255, 102, 0.25)',
        backgroundImage:
          'radial-gradient(circle at 88% 18%, rgba(0, 255, 102, 0.14), transparent 45%)',
      }}
    >
      {/* Top Row: Brand + Badge */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '14px',
              height: '14px',
              backgroundColor: '#00ff66',
              borderRadius: '2px',
            }}
          />
          <span
            style={{
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: '0.18em',
              color: '#ffffff',
            }}
          >
            GLASTOR®
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            padding: '8px 16px',
            border: '1px solid rgba(0, 255, 102, 0.45)',
            backgroundColor: 'rgba(0, 255, 102, 0.08)',
            color: '#00ff66',
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          {badge}
        </div>
      </div>

      {/* Main Title & Subtitle */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '1040px' }}>
        <div
          style={{
            fontSize: title.length > 58 ? 44 : 54,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            color: '#ffffff',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 22,
            lineHeight: 1.4,
            color: '#a1a1aa',
            maxWidth: '960px',
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Bottom Metrics + Footer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
        <div style={{ display: 'flex', gap: '18px', width: '100%' }}>
          {metrics.slice(0, 3).map((m) => (
            <div
              key={m.label}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                padding: '16px 20px',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                backgroundColor: '#0a0a0a',
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  color: '#a1a1aa',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '6px',
                }}
              >
                {m.label}
              </span>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  color: '#00ff66',
                }}
              >
                {m.value}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '14px',
            fontSize: 16,
            color: '#a1a1aa',
          }}
        >
          <span>Rust Systems Engineering · Latencia Submilisegundo · AI Privacy</span>
          <span style={{ color: '#00ff66', fontWeight: 700 }}>{footerRight}</span>
        </div>
      </div>
    </div>,
    { ...OG_SIZE },
  );
}
