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
    absolute: 'Glastor | Consultoría Rust, Latencia p99 & Ahorro Cloud',
  },
  description:
    'Consultora de ingeniería backend en Rust. Reducimos hasta un 76% tu factura cloud y eliminamos picos de latencia p99. Creadores de @glastor-core.',
  alternates: {
    canonical: 'https://glastor.es/',
    languages: {
      es: 'https://glastor.es/',
      'es-AR': 'https://glastor.es/argentina',
      en: 'https://glastor.es/en',
      'x-default': 'https://glastor.es/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: ['es_AR', 'en_US'],
    title: 'Glastor | Consultoría Rust, Latencia p99 & Ahorro Cloud',
    description:
      'Reducimos hasta un 76% tu factura cloud y eliminamos picos de latencia p99. Ingeniería backend en Rust y ecosistema @glastor-core.',
    url: 'https://glastor.es/',
    siteName: 'Glastor',
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050505] font-sans selection:bg-brand selection:text-black">
      <HeroSection />
      <IronCoreSection />
      <RustBenchmarksSection />
      <GlastorCoreEcosystemSection />
      <PiiVeilPlayground />
      <RustRoiCalculator />
      <RustAuditOfferSection />
      <ClientTestimonialsSection />
      <FounderManifestoSection />
    </div>
  );
}
