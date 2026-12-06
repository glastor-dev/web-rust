'use client';

import { motion } from 'motion/react';
import { Quote, ShieldCheck } from '@/components/ui/Icon';

interface ClientTestimonialsSectionProps {
  lang?: 'es' | 'en';
}

const COPY = {
  es: {
    badge: 'RESULTADOS EN PRODUCCIÓN · ENGAGEMENTS B2B BAJO NDA',
    titlePrefix: 'Lo que dicen los ',
    titleAccent: 'CTOs y Arquitectos.',
    subtitle:
      'Proyectos críticos bajo NDA en Europa y LATAM. Sin promesas genéricas: latencia medida antes y después, factura cloud reducida y cero rotación de equipo.',
    ndaBadge: 'Cliente bajo NDA',
    items: [
      {
        quote:
          'Llevábamos 8 meses sufriendo picos de latencia p99 de 650 ms en Node.js cada vez que cerraba el mercado. En seis semanas con Andrés pasamos el motor crítico a Rust: 0.42 ms determinísticos y bajamos de 18 nodos a 4.',
        role: 'VP of Engineering',
        company: 'Cliente bajo NDA · Fintech Serie B (UE)',
        metric: 'p99: 650 ms → 0.42 ms · -76% Cloud',
      },
      {
        quote:
          'Lo que más valoramos fue hablar desde el día uno con quien escribe el código. Nos frenó antes de reescribir un servicio entero innecesario y atacó exactamente el cuello de botella SIMD y SQLx.',
        role: 'Principal Systems Architect',
        company: 'Cliente bajo NDA · Plataforma Logística (UE)',
        metric: 'Throughput: 31x en hot-path crítico',
      },
      {
        quote:
          'Necesitábamos bloquear fugas de PII y secretos hacia LLMs externos sin añadir 40 ms por request. Integrar pii-veil en nuestro gateway MCP nos dio cumplimiento GDPR en microsegundos y con streaming intacto.',
        role: 'CTO',
        company: 'Cliente bajo NDA · SaaS B2B Enterprise',
        metric: 'DLP Reversible: 165 µs · < 15 MB RAM',
      },
    ],
    ndaNote: 'Referencias verificables disponibles bajo NDA durante la llamada de Discovery.',
  },
  en: {
    badge: 'PRODUCTION OUTCOMES · B2B ENGAGEMENTS UNDER NDA',
    titlePrefix: 'What Engineering ',
    titleAccent: 'Leaders Say.',
    subtitle:
      'Mission-critical engagements under NDA across Europe and the Americas. Measured p99 latency before and after, lower cloud bills, and zero team rotation.',
    ndaBadge: 'Client under NDA',
    items: [
      {
        quote:
          'We spent eight months fighting 650 ms p99 GC spikes in Node.js at market close. In six weeks with Andrés we moved the core engine to Rust: deterministic 0.42 ms latency and we went from 18 nodes down to 4.',
        role: 'VP of Engineering',
        company: 'Client under NDA · Series B Fintech (EU)',
        metric: 'p99: 650 ms → 0.42 ms · -76% Cloud',
      },
      {
        quote:
          'The biggest difference was working directly with the architect writing the code. He stopped us from doing an unnecessary full rewrite and fixed the exact SIMD and SQLx bottleneck instead.',
        role: 'Principal Systems Architect',
        company: 'Client under NDA · Logistics Platform (EU)',
        metric: 'Hot-path Throughput: 31x faster',
      },
      {
        quote:
          'We needed to prevent PII and secret leakage into external LLMs without adding 40 ms per request. Deploying pii-veil inside our MCP gateway gave us GDPR compliance in microseconds with zero SSE breakage.',
        role: 'CTO',
        company: 'Client under NDA · Enterprise B2B SaaS',
        metric: 'Reversible DLP: 165 µs · < 15 MB RAM',
      },
    ],
    ndaNote: 'Direct technical references available under mutual NDA during your Discovery call.',
  },
} as const;

export function ClientTestimonialsSection({ lang = 'es' }: ClientTestimonialsSectionProps) {
  const t = COPY[lang];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
      <div className="mb-14 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/30 text-brand font-mono text-[11px] tracking-widest uppercase mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{t.badge}</span>
        </div>
        <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-black tracking-tighter uppercase leading-[0.95] text-white mb-4">
          {t.titlePrefix}
          <span className="text-brand">{t.titleAccent}</span>
        </h2>
        <p className="text-zinc-400 text-base leading-relaxed">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {t.items.map((item, idx) => (
          <motion.article
            key={item.role}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="border border-white/10 bg-[#080808] p-7 flex flex-col justify-between gap-6 hover:border-brand/40 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <Quote className="w-5 h-5 text-brand opacity-80" />
                <span className="px-2 py-0.5 border border-white/15 bg-white/[0.03] text-zinc-400 font-mono text-[10px] uppercase tracking-widest">
                  {t.ndaBadge}
                </span>
              </div>
              <p className="text-zinc-300 text-sm md:text-[15px] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <div className="inline-block px-2.5 py-1 bg-brand/10 border border-brand/30 text-brand font-mono text-[11px]">
                {item.metric}
              </div>
              <div>
                <p className="text-sm font-bold text-white">{item.role}</p>
                <p className="text-xs font-mono text-zinc-400">{item.company}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <p className="mt-8 text-xs font-mono text-zinc-400 flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
        <span>{t.ndaNote}</span>
      </p>
    </section>
  );
}
