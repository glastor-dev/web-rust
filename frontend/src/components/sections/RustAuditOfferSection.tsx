'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Zap,
} from '@/components/ui/Icon';
import { Button } from '../reutilizables/button';

interface RustAuditOfferSectionProps {
  lang?: 'es' | 'en';
}

const COPY = {
  es: {
    badge: 'ENTRADA SIN FRICCIÓN · ALCANCE CERRADO',
    titlePrefix: 'Auditoría Rust & Latencia en ',
    titleAccent: '5 Días.',
    subtitle:
      '¿No quieres comprometer €30k en el primer contacto? Empieza con una auditoría quirúrgica de precio fijo sobre tu repositorio o arquitectura actual. Cero comerciales: trabajas directo con el fundador.',
    priceLabel: 'PRECIO FIJO LLAVE EN MANO',
    priceNote: '5 días hábiles · 100% acreditable si avanzamos a implementación',
    deliverablesTitle: 'ENTREGABLES GARANTIZADOS',
    deliverables: [
      'Profiling real de CPU, memoria y latencia p99 (flamegraphs + cuello de botella exacto).',
      'Auditoría de seguridad, bloques unsafe, supply-chain RustSec y SBOM CycloneDX.',
      'Hoja de ruta ejecutable: qué migrar a Rust con mayor ROI y qué optimizar sin reescribir.',
      'Informe RFD privado + sesión técnica de 60 min con tu CTO y equipo de ingeniería.',
    ],
    ctaPrimary: 'Agendar Discovery (20 min)',
    ctaSecondary: 'Configurar proyecto completo',
    guarantee: 'NDA firmado antes del día 1 · Sin permanencia',
  },
  en: {
    badge: 'LOW-FRICTION ENTRY · FIXED SCOPE',
    titlePrefix: '5-Day Rust & Latency ',
    titleAccent: 'Audit.',
    subtitle:
      'Not ready to commit €30k on day one? Start with a surgical, fixed-price audit of your production codebase or architecture. Zero account managers — you work directly with the founder.',
    priceLabel: 'FIXED TURNKEY PRICE',
    priceNote: '5 business days · 100% credited toward full implementation',
    deliverablesTitle: 'GUARANTEED DELIVERABLES',
    deliverables: [
      'Real CPU, memory, and p99 latency profiling (flamegraphs + exact bottleneck map).',
      'Security audit covering unsafe blocks, RustSec advisories, and CycloneDX SBOM.',
      'Actionable ROI roadmap: what to rewrite in Rust vs. what to tune in place.',
      'Private RFD report + 60-min architecture walkthrough with your CTO & engineering team.',
    ],
    ctaPrimary: 'Book 20-Min Technical Discovery',
    ctaSecondary: 'Open B2B Configurator',
    guarantee: 'Mutual NDA before day 1 · Zero lock-in',
  },
} as const;

export function RustAuditOfferSection({ lang = 'es' }: RustAuditOfferSectionProps) {
  const t = COPY[lang];

  return (
    <section id="auditoria-5-dias" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border border-brand/30 bg-[#080808] p-8 md:p-12 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 bg-brand/10 blur-[110px] rounded-full pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Offer & Deliverables */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/30 text-brand font-mono text-[11px] tracking-widest uppercase">
              <Zap className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>

            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-black tracking-tighter uppercase leading-[0.95] text-white">
              {t.titlePrefix}
              <span className="text-brand">{t.titleAccent}</span>
            </h2>

            <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>

            <div className="pt-2">
              <p className="text-[11px] font-mono tracking-widest uppercase text-zinc-400 mb-4">
                {t.deliverablesTitle}
              </p>
              <ul className="space-y-3">
                {t.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Fixed Price Card & Cal.com 20-min CTA */}
          <div className="lg:col-span-5 border border-white/10 bg-[#050505] p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] font-mono tracking-widest uppercase text-zinc-400 mb-2">
                {t.priceLabel}
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl md:text-6xl font-black tracking-tighter text-white font-display">
                  €2.500
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-brand">EUR</span>
              </div>
              <p className="mt-3 text-xs font-mono text-zinc-400 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>{t.priceNote}</span>
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <Button
                asChild
                variant="default"
                className="w-full h-12 px-6 text-xs font-bold uppercase tracking-widest rounded-none bg-brand text-black hover:bg-white hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,255,102,0.2)] transition-all flex items-center justify-center gap-2"
              >
                <a href="https://cal.com/glastor" target="_blank" rel="noopener noreferrer">
                  <Calendar className="w-4 h-4" />
                  <span>{t.ctaPrimary}</span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                className="w-full h-11 px-6 text-xs font-bold uppercase tracking-widest rounded-none border-white/15 text-white hover:border-brand hover:text-brand transition-all flex items-center justify-center gap-2"
              >
                <Link href="/arquitectura">
                  <span>{t.ctaSecondary}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
              <span>{t.guarantee}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
