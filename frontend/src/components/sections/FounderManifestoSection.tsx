'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  GithubIcon,
  Mail,
  ShieldCheck,
  Terminal,
  Zap,
} from '@/components/ui/Icon';
import { TEAM_MEMBERS } from '@/lib/constants/aboutData';

interface FounderManifestoSectionProps {
  lang?: 'es' | 'en';
}

const COPY = {
  es: {
    badge: 'MANIFIESTO DEL FUNDADOR · SIN INTERMEDIARIOS',
    headline: 'Quien firma la propuesta es quien escribe el código.',
    quote:
      'Fundé GLASTOR® en 2010 con una regla simple: los sistemas críticos no se delegan a equipos rotativos ni se venden con presentaciones vacías. Cuando trabajas conmigo, hablas directamente con el arquitecto que perfila tus flamegraphs, diseña el runtime en Rust y publica código auditable en @glastor-core.',
    principles: [
      {
        icon: Terminal,
        title: '01 · Sin juniors detrás del telón',
        desc: 'No vendemos seniors en la primera llamada para después pasarte a un equipo sin experiencia. Yo lidero personalmente el diseño y el código crítico.',
      },
      {
        icon: Zap,
        title: '02 · Sin humo comercial',
        desc: 'Si tu sistema no necesita reescribirse en Rust y basta con optimizar PostgreSQL o tu pipeline actual, te lo digo en los primeros 20 minutos.',
      },
      {
        icon: ShieldCheck,
        title: '03 · Código verificable en producción',
        desc: 'Cada afirmación técnica se demuestra en público: crates en crates.io, benchmarks reproducibles y repos abiertos bajo @glastor-core.',
      },
    ],
    role: 'Fundador & Arquitecto de Sistemas Rust',
    location: 'Buenos Aires · Remoto Global (UE / US / LATAM)',
    ctaCal: 'Hablar conmigo (20 min)',
    ctaEmail: 'founder@glastor.es',
    ctaGithub: 'GitHub @glastor-core',
    ctaAbout: 'Historia y trayectoria',
  },
  en: {
    badge: 'FOUNDER MANIFESTO · ZERO MIDDLEMEN',
    headline: 'The engineer signing the scope is the one writing the code.',
    quote:
      'I founded GLASTOR® in 2010 around one rule: mission-critical systems should never be handed off to rotating junior pods or sold with slideware. When you hire Glastor, you work directly with the architect profiling your flamegraphs, writing the Rust runtime, and shipping verifiable code under @glastor-core.',
    principles: [
      {
        icon: Terminal,
        title: '01 · No junior bait-and-switch',
        desc: 'No senior pitch followed by a junior handoff. I personally lead the architecture, critical Rust code, and production profiling.',
      },
      {
        icon: Zap,
        title: '02 · Zero sales theater',
        desc: 'If your bottleneck does not need a Rust rewrite and can be fixed in PostgreSQL or your existing stack, I will tell you in the first 20 minutes.',
      },
      {
        icon: ShieldCheck,
        title: '03 · Verifiable production code',
        desc: 'Every engineering claim is backed by public crates on crates.io, reproducible benchmarks, and open repositories at @glastor-core.',
      },
    ],
    role: 'Founder & Principal Rust Systems Architect',
    location: 'Buenos Aires · Remote Global (EU / US / LATAM)',
    ctaCal: 'Talk to me (20 min)',
    ctaEmail: 'founder@glastor.es',
    ctaGithub: 'GitHub @glastor-core',
    ctaAbout: 'Full story & track record',
  },
} as const;

export function FounderManifestoSection({ lang = 'es' }: FounderManifestoSectionProps) {
  const t = COPY[lang];
  const founder = TEAM_MEMBERS[0];

  return (
    <section
      id="fundador"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="border border-white/10 bg-[#080808] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Founder Portrait & Identity */}
          <div className="lg:col-span-4 bg-[#050505] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
            <div className="relative aspect-4/5 lg:aspect-auto lg:h-full min-h-80 overflow-hidden group">
              <div className="absolute inset-0 bg-brand/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay pointer-events-none" />
              <img
                src={founder.image}
                alt={founder.name}
                width={600}
                height={750}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top filter grayscale contrast-125 opacity-90 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#050505] via-[#050505]/90 to-transparent p-6 pt-16 z-20">
                <p className="text-xl font-black tracking-tight text-white font-display">
                  {founder.name}
                </p>
                <p className="text-xs font-mono uppercase tracking-widest text-brand mt-1">
                  {t.role}
                </p>
                <p className="text-[11px] font-mono text-zinc-400 mt-1">{t.location}</p>
              </div>
            </div>
          </div>

          {/* Right: First-Person Manifesto & 3 Non-Negotiable Principles */}
          <div className="lg:col-span-8 p-8 md:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/30 text-brand font-mono text-[11px] tracking-widest uppercase">
                <Terminal className="w-3.5 h-3.5" />
                <span>{t.badge}</span>
              </div>

              <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-black tracking-tighter uppercase leading-[0.95] text-white">
                {t.headline}
              </h2>

              <blockquote className="text-zinc-300 text-base md:text-lg leading-relaxed border-l-2 border-brand pl-5">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </div>

            {/* 3 Non-Negotiable Principles */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {t.principles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border border-white/10 bg-[#050505] p-5 flex flex-col gap-2.5 hover:border-brand/40 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-brand" />
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Direct Founder Channels */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
              <a
                href="https://cal.com/glastor"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.ctaCal}</span>
              </a>

              <a
                href="mailto:founder@glastor.es"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-zinc-300 hover:border-brand hover:text-brand font-mono text-xs transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{t.ctaEmail}</span>
              </a>

              <a
                href="https://github.com/glastor-core"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-zinc-300 hover:border-brand hover:text-brand font-mono text-xs transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>{t.ctaGithub}</span>
              </a>

              <Link
                href="/nosotros"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-brand transition-colors ml-auto"
              >
                <span>{t.ctaAbout}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
