import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import HeroSection from '@/components/HeroSection';
import { IronCoreSection } from '@/components/sections/IronCoreSection';
import { RustBenchmarksSection } from '@/components/sections/RustBenchmarksSection';
import { GlastorCoreEcosystemSection } from '@/components/sections/GlastorCoreEcosystemSection';
import { FounderManifestoSection } from '@/components/sections/FounderManifestoSection';
import { ClientTestimonialsSection } from '@/components/sections/ClientTestimonialsSection';

const PiiVeilPlayground = dynamic(() =>
  import('@/components/sections/PiiVeilPlayground').then((m) => m.PiiVeilPlayground),
);
const RustRoiCalculator = dynamic(() =>
  import('@/components/sections/RustRoiCalculator').then((m) => m.RustRoiCalculator),
);
const RustAuditOfferSection = dynamic(() =>
  import('@/components/sections/RustAuditOfferSection').then((m) => m.RustAuditOfferSection),
);

export const metadata: Metadata = {
  title: {
    absolute: 'Glastor | Ingeniería de Software en Rust & Creadores de @glastor-core',
  },
  description:
    'Consultora de ingeniería de software en Rust. Creadores del ecosistema open-source GLASTOR® Core: motores SIMD (hyper64), runtimes de sub-milisegundo y arquitecturas backend de misión crítica.',
  alternates: {
    canonical: 'https://glastor.es/',
    languages: {
      es: 'https://glastor.es/',
      en: 'https://glastor.es/en',
      'x-default': 'https://glastor.es/',
    },
  },
  openGraph: {
    title: 'Glastor | Ingeniería de Software en Rust & Ecosistema GLASTOR® Core',
    description:
      'Arquitectura Dual-Core: Fundaciones open-source en Rust (@glastor-core) e ingeniería backend B2B de alto rendimiento.',
    url: 'https://glastor.es/',
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050505] font-sans selection:bg-brand selection:text-black">
      <HeroSection />
      <IronCoreSection />
      <RustBenchmarksSection />
      <GlastorCoreEcosystemSection />
      <PiiVeilPlayground />
      <RustRoiCalculator />
      <RustAuditOfferSection />
      <ClientTestimonialsSection />
      <FounderManifestoSection />
    </main>
  );
}
