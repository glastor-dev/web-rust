'use client';

import { useMemo, useState } from 'react';
import { Mail, MaterialIcon } from '@/components/ui/Icon';
import { AsyncTriageModal } from './AsyncTriageModal';
import { trackEvent } from '@/providers/PostHogProvider';

interface RustRoiCalculatorProps {
  lang?: 'es' | 'en';
}

type StackId = 'node' | 'python' | 'java' | 'go';

const STACKS: Record<
  StackId,
  {
    label: string;
    computeReduction: number;
    p99Before: string;
    p99After: string;
    ramFactor: string;
  }
> = {
  node: {
    label: 'Node.js / TypeScript',
    computeReduction: 0.68,
    p99Before: '~120 ms',
    p99After: '< 1.2 ms',
    ramFactor: '-82% RAM',
  },
  python: {
    label: 'Python / FastAPI',
    computeReduction: 0.76,
    p99Before: '~185 ms',
    p99After: '< 1.0 ms',
    ramFactor: '-88% RAM',
  },
  java: {
    label: 'Java / JVM',
    computeReduction: 0.62,
    p99Before: '~95 ms',
    p99After: '< 1.4 ms',
    ramFactor: '-79% RAM',
  },
  go: {
    label: 'Go (GC / High-RPS)',
    computeReduction: 0.35,
    p99Before: '~22 ms',
    p99After: '< 0.7 ms',
    ramFactor: '-45% RAM',
  },
};

const COPY = {
  es: {
    eyebrow: '// CALCULADORA FINOPS · ROI DE MIGRACIÓN A RUST',
    titlePrefix: 'Calcula tu ahorro real en ',
    titleAccent: 'Infraestructura Cloud.',
    subtitle:
      'No reescribimos todo tu sistema: aislamos el hot-path (15–30% del código que quema el 80% de tu factura AWS/GCP/DO) y calculamos el repago financiero para tu CFO.',
    stackLabel: '1. Stack actual del hot-path',
    spendLabel: '2. Gasto mensual actual en cómputo (EKS / EC2 / Cloud Run)',
    hotPathLabel: '3. Porcentaje de cómputo concentrado en el hot-path',
    monthlySaving: 'Ahorro mensual estimado',
    annualSaving: 'Ahorro anual proyectado',
    paybackLabel: 'Repago de la Auditoría (€2.500)',
    p99Label: 'Latencia p99 típica',
    daysUnit: 'días',
    disclaimer:
      'Estimación conservadora basada en benchmarks reales de producción (migración Strangler-Fig a Tokio/Axum). Validamos tus números exactos en la auditoría de 5 días.',
    cta: 'Enviar este escenario para diagnóstico 24h (sin reunión)',
  },
  en: {
    eyebrow: '// FINOPS CALCULATOR · RUST HOT-PATH ROI',
    titlePrefix: 'Estimate Your Real ',
    titleAccent: 'Cloud Savings.',
    subtitle:
      'We never rewrite your entire stack: we extract the hot-path (the 15–30% of code burning 80% of your AWS/GCP bill) and give your CFO a concrete payback number.',
    stackLabel: '1. Current hot-path runtime',
    spendLabel: '2. Monthly compute spend (EKS / EC2 / Cloud Run)',
    hotPathLabel: '3. Share of compute spent in the hot-path',
    monthlySaving: 'Estimated monthly savings',
    annualSaving: 'Projected annual savings',
    paybackLabel: '5-Day Audit (€2,500) payback',
    p99Label: 'Typical p99 latency shift',
    daysUnit: 'days',
    disclaimer:
      'Conservative estimate derived from production Strangler-Fig migrations to Tokio/Axum. Exact numbers are verified during the 5-day audit.',
    cta: 'Send this scenario for a 24h written triage (no call)',
  },
} as const;

function fmtEur(n: number, lang: 'es' | 'en') {
  return new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-US', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n);
}

export function RustRoiCalculator({ lang = 'es' }: RustRoiCalculatorProps) {
  const t = COPY[lang];
  const [stack, setStack] = useState<StackId>('node');
  const [monthlySpend, setMonthlySpend] = useState(12000);
  const [hotPathPct, setHotPathPct] = useState(70);
  const [triageOpen, setTriageOpen] = useState(false);

  const metrics = useMemo(() => {
    const profile = STACKS[stack];
    const monthlySavings = Math.round(monthlySpend * (hotPathPct / 100) * profile.computeReduction);
    const annualSavings = monthlySavings * 12;
    const paybackDays =
      monthlySavings > 0 ? Math.max(1, Math.ceil((2500 / monthlySavings) * 30)) : 999;

    return {
      profile,
      monthlySavings,
      annualSavings,
      paybackDays,
    };
  }, [stack, monthlySpend, hotPathPct]);

  const scenarioSummary = useMemo(() => {
    return lang === 'es'
      ? `Simulación FinOps: ${STACKS[stack].label}, gasto cloud ${fmtEur(monthlySpend, lang)}/mes, hot-path ${hotPathPct}% → ahorro proyectado ${fmtEur(metrics.annualSavings, lang)}/año (repago auditoría ~${metrics.paybackDays} días).`
      : `FinOps scenario: ${STACKS[stack].label}, cloud spend ${fmtEur(monthlySpend, lang)}/mo, ${hotPathPct}% hot-path → projected savings ${fmtEur(metrics.annualSavings, lang)}/yr (audit payback ~${metrics.paybackDays} days).`;
  }, [lang, stack, monthlySpend, hotPathPct, metrics.annualSavings, metrics.paybackDays]);

  return (
    <section
      id="calculadora-roi"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10"
    >
      <div className="mb-12 max-w-3xl">
        <p className="text-xs font-mono tracking-widest uppercase text-brand mb-3">{t.eyebrow}</p>
        <h2 className="text-[clamp(1.9rem,4vw,3.15rem)] font-black tracking-tighter uppercase leading-[0.95] text-white mb-4">
          {t.titlePrefix}
          <span className="text-brand">{t.titleAccent}</span>
        </h2>
        <p className="text-zinc-400 text-base md:text-lg leading-relaxed">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Controls */}
        <div className="lg:col-span-7 border border-white/10 bg-[#080808] p-6 md:p-8 space-y-8">
          {/* Stack Selector */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3">
              {t.stackLabel}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {(Object.keys(STACKS) as StackId[]).map((id) => {
                const active = stack === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setStack(id);
                      trackEvent('roi_calculator_updated', { stack: id, lang });
                    }}
                    aria-pressed={active}
                    className={`p-3.5 text-left border font-mono text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-brand bg-brand/10 text-brand font-bold'
                        : 'border-white/10 bg-[#050505] text-zinc-300 hover:border-white/30'
                    }`}
                  >
                    <span className="block">{STACKS[id].label}</span>
                    <span className="block text-[10px] text-zinc-400 mt-0.5">
                      {STACKS[id].ramFactor}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Monthly Spend Slider */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <label
                htmlFor="roi-spend-slider"
                className="text-xs font-mono uppercase tracking-widest text-zinc-400"
              >
                {t.spendLabel}
              </label>
              <span className="font-mono text-lg font-bold text-white">
                {fmtEur(monthlySpend, lang)}
              </span>
            </div>
            <input
              id="roi-spend-slider"
              type="range"
              min={1500}
              max={50000}
              step={500}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              className="w-full accent-[#00ff66] cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] text-zinc-400 mt-1">
              <span>€1.500</span>
              <span>€25.000</span>
              <span>€50.000</span>
            </div>
          </div>

          {/* Hot-Path Share Slider */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <label
                htmlFor="roi-hotpath-slider"
                className="text-xs font-mono uppercase tracking-widest text-zinc-400"
              >
                {t.hotPathLabel}
              </label>
              <span className="font-mono text-lg font-bold text-brand">{hotPathPct}%</span>
            </div>
            <input
              id="roi-hotpath-slider"
              type="range"
              min={20}
              max={100}
              step={5}
              value={hotPathPct}
              onChange={(e) => setHotPathPct(Number(e.target.value))}
              className="w-full accent-[#00ff66] cursor-pointer"
            />
            <div className="flex justify-between font-mono text-[10px] text-zinc-400 mt-1">
              <span>20%</span>
              <span>60%</span>
              <span>100%</span>
            </div>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed border-t border-white/10 pt-4">
            {t.disclaimer}
          </p>
        </div>

        {/* Right: Live Financial Output */}
        <div className="lg:col-span-5 border border-brand/30 bg-[#080808] p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-brand">
              <MaterialIcon name="calculate" className="w-4 h-4" />
              <span>PROYECCIÓN FINOPS · {metrics.profile.label.toUpperCase()}</span>
            </div>

            <div className="border-b border-white/10 pb-5">
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-1">
                {t.annualSaving}
              </p>
              <p className="text-4xl sm:text-5xl font-black font-display tracking-tight text-brand">
                {fmtEur(metrics.annualSavings, lang)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/10 bg-[#050505] p-4">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1">
                  {t.monthlySaving}
                </p>
                <p className="text-xl font-black font-mono text-white">
                  {fmtEur(metrics.monthlySavings, lang)}
                </p>
              </div>
              <div className="border border-white/10 bg-[#050505] p-4">
                <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1">
                  {t.paybackLabel}
                </p>
                <p className="text-xl font-black font-mono text-brand">
                  ~{metrics.paybackDays} {t.daysUnit}
                </p>
              </div>
            </div>

            <div className="border border-white/10 bg-[#050505] p-4 flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                {t.p99Label}
              </span>
              <span className="text-xs font-mono text-white">
                <span className="text-zinc-400">{metrics.profile.p99Before}</span> →{' '}
                <span className="text-brand font-bold">{metrics.profile.p99After}</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              trackEvent('async_triage_opened', {
                source: 'roi_calculator',
                stack,
                annual_saving_eur: metrics.annualSavings,
                lang,
              });
              setTriageOpen(true);
            }}
            className="w-full h-12 px-5 bg-brand text-black hover:bg-white font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{t.cta}</span>
          </button>
        </div>
      </div>

      <AsyncTriageModal
        open={triageOpen}
        onClose={() => setTriageOpen(false)}
        lang={lang}
        initialContext={scenarioSummary}
      />
    </section>
  );
}
