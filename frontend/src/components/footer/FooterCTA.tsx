import Link from 'next/link';
import { ArrowUpRight, Calendar } from '@/components/ui/Icon';

export function FooterCTA() {
  return (
    <div className="lg:col-span-5 pr-0 lg:pr-8">
      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
        ¿Listos para Escalar?
      </h2>
      <p className="text-zinc-400 text-sm md:text-base mb-6 max-w-md">
        Tu arquitectura técnica debería ser una ventaja competitiva, no un centro de costos. Cero
        fricción, cero comerciales. Respuesta en menos de 24h.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="https://cal.com/glastor?utm_source=glastor&utm_medium=web&utm_content=footer"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-10 px-5 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
        >
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Discovery 20 min</span>
        </a>
        <Link
          href="/arquitectura"
          className="inline-flex items-center gap-1.5 h-10 px-5 border border-white/15 text-white hover:border-brand hover:text-brand font-mono text-xs font-bold uppercase tracking-widest transition-colors"
        >
          <span>Configurador B2B</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
