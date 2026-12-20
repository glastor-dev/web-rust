'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, MaterialIcon, ShieldCheck } from '@/components/ui/Icon';
import { trackEvent } from '@/providers/PostHogProvider';

interface AuditDeliverableModalProps {
  open: boolean;
  onClose: () => void;
  lang?: 'es' | 'en';
}

type TabId = 'latency' | 'security' | 'roadmap';

const CONTENT = {
  es: {
    eyebrow: 'RFD-AUDIT-042 · MUESTRA ANONIMIZADA (CLIENTE BAJO NDA)',
    title: 'Entregable Real — Día 5: Auditoría Rust & Latencia',
    subtitle:
      'Caso de referencia: Pasarela de pagos B2B (45.000 RPS pico · AWS EKS · Stack original Node.js + Python).',
    closeLabel: 'Cerrar vista previa del informe',
    tabs: [
      { id: 'latency' as const, label: '1. Profiling & Latencia p99', icon: 'speed' },
      { id: 'security' as const, label: '2. Seguridad & Supply Chain', icon: 'shield' },
      { id: 'roadmap' as const, label: '3. Plan 30 Días & ROI', icon: 'trending_up' },
    ],
    latencyMetrics: [
      { metric: 'Latencia p50', before: '18.4 ms', after: '0.31 ms', delta: '-98.3%' },
      { metric: 'Latencia p99 (cola)', before: '142.0 ms', after: '0.84 ms', delta: '-99.4%' },
      { metric: 'Memoria RAM / Pod', before: '1.45 GB', after: '28 MB', delta: '-98.1%' },
      { metric: 'Pods EKS en pico', before: '36 pods', after: '6 pods', delta: '-83.3%' },
    ],
    latencyNote:
      'Cuello de botella raíz detectado con perf + flamegraph: el 61% del tiempo de CPU se consumía en serialización JSON + pausas GC V8 durante validación de webhooks y redacción PII hacia LLMs.',
    securityFindings: [
      {
        sev: 'CRÍTICO',
        sevClass: 'text-red-300 border-red-400/40 bg-red-500/10',
        area: 'AI Privacy / DLP',
        finding: 'IBANs y emails enviados sin anonimizar a API de LLM externo en logs de soporte.',
        fix: 'Inyección de pii-veil en middleware Axum (165 µs, cero fugas, reversible en SSE).',
      },
      {
        sev: 'ALTO',
        sevClass: 'text-amber-300 border-amber-400/40 bg-amber-500/10',
        area: 'Supply Chain',
        finding: '3 dependencias transitivas con CVEs abiertos y sin generación de SBOM.',
        fix: 'Gate CI con cargo-deny + byte-gauge (CycloneDX 1.5 + SARIF 2.1.0 bloqueante).',
      },
      {
        sev: 'MEDIO',
        sevClass: 'text-sky-300 border-sky-400/40 bg-sky-500/10',
        area: 'Contenedores',
        finding: 'Imagen Docker de 1.18 GB corriendo como root con shell expuesto.',
        fix: 'Multi-stage Rust estático sobre distroless non-root: 14.8 MB totales.',
      },
    ],
    roadmapSteps: [
      {
        week: 'SEMANA 1',
        title: 'Strangler-Fig Proxy & Shadow Traffic',
        detail:
          'Desplegar gateway Axum en paralelo recibiendo tráfico espejo (0% impacto en producción) para validar paridad bit-a-bit.',
      },
      {
        week: 'SEMANA 2–3',
        title: 'Migración del Hot-Path (Webhooks + PII DLP)',
        detail:
          'Reemplazar únicamente el 15% del código que consume el 80% de la factura AWS. El resto del monolito sigue intacto.',
      },
      {
        week: 'SEMANA 4',
        title: 'Cutover progresivo + Handover al equipo',
        detail:
          'Rollout canary 5% → 25% → 100%, runbooks de observabilidad OpenTelemetry y capacitación práctica del equipo interno.',
      },
    ],
    roiSummary: {
      before: '€14.200 / mes',
      after: '€3.650 / mes',
      annualSaving: '€126.600 / año',
      payback: 'Repago de la auditoría: < 8 días',
    },
    tableHeaders: {
      metric: 'Métrica',
      before: 'Antes (Legacy)',
      after: 'Después (Rust Hot-Path)',
      impact: 'Impacto',
    },
    roiLabels: {
      spend: 'Cloud Spend (Antes → Después)',
      annual: 'Ahorro Anual Estimado',
      financial: 'ROI Financiero',
    },
    footerNote:
      'Todos los informes incluyen repositorio privado de benchmarks reproducibles (Criterion) + sesión de 60 min con tu equipo.',
    cta: 'Agendar mi Auditoría de 5 Días',
  },
  en: {
    eyebrow: 'RFD-AUDIT-042 · REDACTED SAMPLE (CLIENT UNDER NDA)',
    title: 'Real Day-5 Deliverable — Rust & Latency Audit',
    subtitle:
      'Reference case: B2B Payments Gateway (45,000 peak RPS · AWS EKS · Legacy Node.js + Python stack).',
    closeLabel: 'Close sample report preview',
    tabs: [
      { id: 'latency' as const, label: '1. Profiling & p99 Latency', icon: 'speed' },
      { id: 'security' as const, label: '2. Security & Supply Chain', icon: 'shield' },
      { id: 'roadmap' as const, label: '3. 30-Day Plan & ROI', icon: 'trending_up' },
    ],
    latencyMetrics: [
      { metric: 'p50 Latency', before: '18.4 ms', after: '0.31 ms', delta: '-98.3%' },
      { metric: 'p99 Tail Latency', before: '142.0 ms', after: '0.84 ms', delta: '-99.4%' },
      { metric: 'RAM / Pod', before: '1.45 GB', after: '28 MB', delta: '-98.1%' },
      { metric: 'Peak EKS Pods', before: '36 pods', after: '6 pods', delta: '-83.3%' },
    ],
    latencyNote:
      'Root cause identified via perf + flamegraphs: 61% of CPU cycles were burned on JSON serialization + V8 GC pauses during webhook validation and outbound LLM PII scrubbing.',
    securityFindings: [
      {
        sev: 'CRITICAL',
        sevClass: 'text-red-300 border-red-400/40 bg-red-500/10',
        area: 'AI Privacy / DLP',
        finding:
          'Unredacted IBANs and customer emails leaking to external LLM APIs in support workflows.',
        fix: 'Inline pii-veil Axum middleware (165 µs, zero leakage, reversible SSE streaming).',
      },
      {
        sev: 'HIGH',
        sevClass: 'text-amber-300 border-amber-400/40 bg-amber-500/10',
        area: 'Supply Chain',
        finding: '3 transitive dependencies with active CVEs and no automated SBOM generation.',
        fix: 'Blocking CI gate via cargo-deny + byte-gauge (CycloneDX 1.5 + SARIF 2.1.0).',
      },
      {
        sev: 'MEDIUM',
        sevClass: 'text-sky-300 border-sky-400/40 bg-sky-500/10',
        area: 'Containers',
        finding: '1.18 GB Docker image running as root with interactive shell exposed.',
        fix: 'Static multi-stage Rust build on non-root distroless: 14.8 MB total.',
      },
    ],
    roadmapSteps: [
      {
        week: 'WEEK 1',
        title: 'Strangler-Fig Proxy & Shadow Traffic',
        detail:
          'Deploy Axum sidecar receiving mirrored production traffic (0% user impact) to prove bit-for-bit contract parity.',
      },
      {
        week: 'WEEK 2–3',
        title: 'Hot-Path Extraction (Webhooks + PII DLP)',
        detail:
          'Rewrite only the 15% of code responsible for 80% of AWS spend. The rest of your monolith remains untouched.',
      },
      {
        week: 'WEEK 4',
        title: 'Canary Cutover & Engineering Handover',
        detail:
          '5% → 25% → 100% progressive rollout, OpenTelemetry runbooks, and hands-on ownership transfer to your team.',
      },
    ],
    roiSummary: {
      before: '€14,200 / mo',
      after: '€3,650 / mo',
      annualSaving: '€126,600 / yr',
      payback: 'Audit payback: < 8 days',
    },
    tableHeaders: {
      metric: 'Metric',
      before: 'Before (Legacy)',
      after: 'After (Rust Hot-Path)',
      impact: 'Impact',
    },
    roiLabels: {
      spend: 'Cloud Spend (Before → After)',
      annual: 'Estimated Annual Savings',
      financial: 'Financial ROI',
    },
    footerNote:
      'Every audit includes a private reproducible Criterion benchmark repo + a 60-min walkthrough with your engineering team.',
    cta: 'Book My 5-Day Audit',
  },
} as const;

export function AuditDeliverableModal({ open, onClose, lang = 'es' }: AuditDeliverableModalProps) {
  const [activeTab, setActiveTab] = useState<TabId>('latency');
  const [mounted, setMounted] = useState(false);
  const t = CONTENT[lang];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-sample-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-brand/40 bg-[#050505] shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#080808] border-b border-white/10 p-5 sm:p-6 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-brand mb-1.5 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.eyebrow}</span>
                </p>
                <h3
                  id="audit-sample-title"
                  className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white"
                >
                  {t.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">{t.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeLabel}
                className="p-2 border border-white/15 text-zinc-300 hover:border-brand hover:text-brand transition-colors cursor-pointer shrink-0"
              >
                <MaterialIcon name="close" className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div
              role="tablist"
              className="grid grid-cols-1 sm:grid-cols-3 border-b border-white/10 bg-[#070707]"
            >
              {t.tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`audit-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`audit-panel-${tab.id}`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      trackEvent('audit_sample_tab_viewed', { tab: tab.id, lang });
                    }}
                    className={`px-4 py-3.5 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-colors cursor-pointer ${
                      isActive
                        ? 'border-brand text-brand bg-brand/5 font-bold'
                        : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/[0.02]'
                    }`}
                  >
                    <MaterialIcon name={tab.icon} className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 space-y-6">
              {activeTab === 'latency' && (
                <div
                  role="tabpanel"
                  id="audit-panel-latency"
                  aria-labelledby="audit-tab-latency"
                  className="space-y-6"
                >
                  <div className="overflow-x-auto border border-white/10">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 bg-[#0a0a0a] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-400">
                          <th className="p-2.5 sm:p-3.5">{t.tableHeaders.metric}</th>
                          <th className="p-2.5 sm:p-3.5">{t.tableHeaders.before}</th>
                          <th className="p-2.5 sm:p-3.5">{t.tableHeaders.after}</th>
                          <th className="p-2.5 sm:p-3.5 text-right">{t.tableHeaders.impact}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                        {t.latencyMetrics.map((row) => (
                          <tr key={row.metric} className="hover:bg-white/[0.02]">
                            <td className="p-2.5 sm:p-3.5 font-medium text-white">{row.metric}</td>
                            <td className="p-2.5 sm:p-3.5 font-mono text-zinc-400">{row.before}</td>
                            <td className="p-2.5 sm:p-3.5 font-mono text-brand font-bold">
                              {row.after}
                            </td>
                            <td className="p-2.5 sm:p-3.5 font-mono text-right text-brand whitespace-nowrap">
                              {row.delta}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="border border-brand/30 bg-brand/5 p-4 text-sm text-zinc-300 leading-relaxed">
                    <span className="font-mono text-xs uppercase tracking-widest text-brand block mb-1">
                      // FLAMEGRAPH ROOT CAUSE
                    </span>
                    {t.latencyNote}
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div
                  role="tabpanel"
                  id="audit-panel-security"
                  aria-labelledby="audit-tab-security"
                  className="space-y-4"
                >
                  {t.securityFindings.map((item) => (
                    <div
                      key={item.area}
                      className="border border-white/10 bg-[#080808] p-4 sm:p-5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`px-2 py-0.5 border font-mono text-[10px] font-bold uppercase tracking-widest ${item.sevClass}`}
                        >
                          {item.sev}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
                          {item.area}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-300">{item.finding}</p>
                      <p className="text-xs font-mono text-brand flex items-start gap-2 pt-1">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{item.fix}</span>
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'roadmap' && (
                <div
                  role="tabpanel"
                  id="audit-panel-roadmap"
                  aria-labelledby="audit-tab-roadmap"
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {t.roadmapSteps.map((step) => (
                      <div
                        key={step.week}
                        className="border border-white/10 bg-[#080808] p-4 space-y-2"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-widest text-brand">
                          {step.week}
                        </span>
                        <h4 className="text-base font-bold text-white">{step.title}</h4>
                        <p className="text-xs text-zinc-400 leading-relaxed">{step.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-brand/30 bg-brand/5 p-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                        {t.roiLabels.spend}
                      </span>
                      <span className="font-mono text-base text-white font-bold">
                        {t.roiSummary.before} →{' '}
                        <span className="text-brand">{t.roiSummary.after}</span>
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                        {t.roiLabels.annual}
                      </span>
                      <span className="font-mono text-lg text-brand font-black">
                        {t.roiSummary.annualSaving}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                        {t.roiLabels.financial}
                      </span>
                      <span className="font-mono text-sm text-white font-bold">
                        {t.roiSummary.payback}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-white/10 bg-[#080808] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-xs text-zinc-400 max-w-xl">{t.footerNote}</p>
              <a
                href="https://cal.com/glastor"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors shrink-0"
              >
                <MaterialIcon name="calendar_today" className="w-4 h-4" />
                <span>{t.cta}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
