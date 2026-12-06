'use client';

import Link from 'next/link';
import { ArrowUpIcon } from '@/components/ui/Icon';

export function FooterBottom() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-6 relative">
      {/* Left: Copyright & Legal Info */}
      <div className="text-zinc-400 font-mono tracking-widest flex flex-col gap-1 order-2 lg:order-1 text-[10px] sm:text-xs text-center lg:text-left">
        <span>© 2010-{new Date().getFullYear()} GLASTOR®. Todos los derechos reservados.</span>
        <span>Marca registrada ante el INPI (Reg. 4559568 y 4559567).</span>
        <span>CUIT 23-25316566-9 | Resp. Inscripto | IB: Convenio Multilateral</span>
        <span className="text-zinc-400 mt-2">
          GLASTOR® Core & Enterprise Engineering | v.
          {process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0'}
        </span>
        <span className="mt-2 text-brand font-bold uppercase tracking-widest">
          Exclusivo B2B · Transferencia Bancaria (SEPA / SWIFT / ARS Oficial)
        </span>
      </div>

      {/* Right: Legal & Billing Badges */}
      <div className="flex flex-col items-center lg:items-end gap-3 order-1 lg:order-2 w-full lg:w-auto pr-0 lg:pr-16">
        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4 text-[10px] md:text-xs font-mono tracking-widest">
          <Link href="/legales" className="text-zinc-400 hover:text-brand transition-colors">
            Portal Legal
          </Link>
          <span className="text-white/20" aria-hidden="true">
            /
          </span>
          <Link
            href="/legales#cookies"
            className="text-zinc-400 hover:text-brand transition-colors"
          >
            Cookies
          </Link>
          <span className="text-white/20" aria-hidden="true">
            /
          </span>
          <Link
            href="/arrepentimiento"
            className="text-red-400 hover:text-red-300 font-bold uppercase transition-colors"
          >
            Botón de Arrepentimiento
          </Link>
        </div>

        <div className="flex flex-wrap justify-center lg:justify-end items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-zinc-400">
          <span className="px-2.5 py-1 border border-white/10 bg-white/[0.02]">EUR / ARS B2B</span>
          <span className="px-2.5 py-1 border border-white/10 bg-white/[0.02]">SEPA · SWIFT</span>
          <span className="px-2.5 py-1 border border-white/10 bg-white/[0.02]">Factura A / E</span>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        className="group absolute top-0 right-0 lg:-top-4 lg:-right-4 w-12 h-12 md:w-14 md:h-14 bg-[#050505] border border-white/10 hover:border-brand flex flex-col items-center justify-center text-zinc-400 hover:text-black transition-colors duration-300 overflow-hidden z-20 rounded-md cursor-pointer"
        aria-label="TOP — Volver arriba"
      >
        <span className="absolute inset-0 bg-brand w-full h-full translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        <ArrowUpIcon
          size={16}
          className="relative z-10 mb-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
        />
        <span className="relative z-10 text-[8px] md:text-[9px] font-mono font-bold tracking-widest uppercase">
          TOP
        </span>
      </button>
    </div>
  );
}
