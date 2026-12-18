import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Recursos, RFDs y Deep-Dives en Rust',
  description:
    'Artículos de ingeniería de sistemas, RFDs técnicos (RFD-001..007), patrones de producción en Rust, Tokio, Axum, SQLx, Docker distroless y pii-veil.',
  alternates: {
    canonical: 'https://glastor.es/recursos',
    languages: {
      es: 'https://glastor.es/recursos',
      en: 'https://glastor.es/en/resources',
      'x-default': 'https://glastor.es/recursos',
    },
  },
  openGraph: {
    title: 'Glastor Labs — RFDs & Deep-Dives en Rust',
    description:
      'RFDs técnicos de ingeniería de sistemas, benchmarks reproducibles y arquitectura Rust en producción.',
    url: 'https://glastor.es/recursos',
  },
};

export default function RecursosLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
