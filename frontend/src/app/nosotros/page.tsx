import type { Metadata } from 'next';
import { EvolutionTimeline } from '@/components/sections/Nosotros/EvolutionTimeline';
import { MissionVision } from '@/components/sections/Nosotros/MissionVision';
import { TeamSection } from '@/components/sections/TeamSection';
import PhilosophySection from '@/components/sections/PhilosophySection';

import { CompanyStatsHero } from '@/components/sections/Nosotros/CompanyStatsHero';
import { FinalCTA } from '@/components/sections/FinalCTA';

export const metadata: Metadata = {
  title: 'Nuestra Visión y Evolución',
  description:
    'Conoce a Andrés A. Cardoso (Fundador & Arquitecto de Sistemas Rust) y la trayectoria de GLASTOR® desde 2010. Buenos Aires · Remoto Global.',
  alternates: {
    canonical: 'https://glastor.es/nosotros',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Glastor',
    title: 'Nosotros & Liderazgo Técnico Directo | Glastor',
    description:
      'Boutique de ingeniería Rust liderada directamente por el fundador desde 2010. Sin intermediarios ni delegación a juniors.',
    url: 'https://glastor.es/nosotros',
    images: [
      { url: '/images/glastor-logo.webp', width: 1200, height: 630, alt: 'Glastor Nosotros' },
    ],
  },
};

export default function Nosotros() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <CompanyStatsHero />

      {/* 2. Liderazgo Técnico Directo (Fundador en posición protagonista) */}
      <TeamSection />

      <MissionVision />
      <EvolutionTimeline />
      <PhilosophySection />

      {/* 6. Cierre y Conversión Directa */}
      <FinalCTA />
    </div>
  );
}
