import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Configurador Táctico de Arquitectura',
  description:
    'Cotizador B2B transparente en EUR y ARS (Euro Oficial). Calcula inversión, plazos y descarga tu Statement of Work (SOW) en PDF al instante.',
  alternates: {
    canonical: 'https://glastor.es/arquitectura',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Glastor',
    title: 'Configurador B2B & Presupuesto SOW PDF | Glastor',
    description:
      'Estima tu arquitectura en Rust en EUR/ARS en vivo y genera un Statement of Work (SOW) descargable en PDF.',
    url: 'https://glastor.es/arquitectura',
    images: [
      {
        url: '/images/glastor-logo.webp',
        width: 1200,
        height: 630,
        alt: 'Glastor Configurador B2B',
      },
    ],
  },
};

export default function ArquitecturaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
