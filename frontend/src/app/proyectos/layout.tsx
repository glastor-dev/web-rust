import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Casos de Éxito y Proyectos',
  description:
    'Arquitectura Dual-Core en producción: crates publicados en crates.io (@glastor-core), benchmarks reproducibles y casos de éxito de alta concurrencia en Rust.',
  alternates: {
    canonical: 'https://glastor.es/proyectos',
  },
  openGraph: {
    title: 'Proyectos & Casos de Éxito en Rust | Glastor',
    description:
      'Pruebas técnicas verificables, crates en crates.io (pii-veil, hyper64, byte-gauge) y arquitecturas críticas en producción.',
    url: 'https://glastor.es/proyectos',
  },
};

export default function ProyectosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
