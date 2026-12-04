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
    'Conoce la evolución, liderazgo y el núcleo operativo de Glastor. Expertos en infraestructura de alto rendimiento.',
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
