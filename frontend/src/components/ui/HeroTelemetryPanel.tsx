'use client';

import { useState } from 'react';
import { ExternalLink, MaterialIcon, ShieldCheck } from '@/components/ui/Icon';
import { trackEvent } from '@/providers/PostHogProvider';

type ModuleId = 'hyper64' | 'pii-veil' | 'axum';

interface TelemetryModule {
  id: ModuleId;
  tab: string;
  eyebrow: string;
  headlineMetric: string;
  headlineUnit: string;
  headlineLabel: string;
  comparisonTitle: string;
  glastorLabel: string;
  glastorValue: string;
  glastorBar: string;
  legacyLabel: string;
  legacyValue: string;
  legacyBar: string;
  subMetrics: { label: string; value: string }[];
  terminalCmd: string;
  terminalOut: string;
  linkHref: string;
  linkLabel: string;
}

const MODULES: TelemetryModule[] = [
  {
    id: 'hyper64',
    tab: '01 · HYPER64',
    eyebrow: 'SIMD BASE64 ENGINE · #![no_std]',
    headlineMetric: '25.4',
    headlineUnit: 'GiB/s',
    headlineLabel: 'Throughput sostenido AVX-512 / NEON sin alocaciones en heap',
    comparisonTitle: 'THROUGHPUT REAL (CRITERION X86_64)',
    glastorLabel: 'hyper64 (Rust SIMD)',
    glastorValue: '25.4 GiB/s',
    glastorBar: 'w-full',
    legacyLabel: 'Base64 estándar (scalar)',
    legacyValue: '1.2 GiB/s',
    legacyBar: 'w-[12%]',
    subMetrics: [
      { label: 'HEAP ALLOCS', value: '0 bytes' },
      { label: 'BINARY FOOTPRINT', value: 'no_std' },
      { label: 'CRATES.IO', value: 'Verificado' },
    ],
    terminalCmd: '$ cargo bench -p hyper64 -- encode_avx512',
    terminalOut: 'PASS · 25.42 GiB/s · 0 allocs · 0 RUSTSEC advisories',
    linkHref: 'https://crates.io/crates/hyper64',
    linkLabel: 'Ver crate en crates.io',
  },
  {
    id: 'pii-veil',
    tab: '02 · PII-VEIL',
    eyebrow: 'AI PRIVACY & MCP DLP · ZERO-EGRESS',
    headlineMetric: '165',
    headlineUnit: 'µs',
    headlineLabel: 'Anonimización PII reversible + restauración SSE para LLMs',
    comparisonTitle: 'LATENCIA POR PROMPT 1 KB (MENOS ES MEJOR)',
    glastorLabel: 'pii-veil (Rust SIMD)',
    glastorValue: '0.165 ms',
    glastorBar: 'w-[8%]',
    legacyLabel: 'Microsoft Presidio (Python)',
    legacyValue: '35.0 ms (212x)',
    legacyBar: 'w-full',
    subMetrics: [
      { label: 'SSE RESTORE', value: '69.6 µs' },
      { label: 'MEMORIA RAM', value: '< 15 MB' },
      { label: 'DETECTORES', value: '18 Checksums' },
    ],
    terminalCmd: '$ pii-veil bench --stream sse --entities 7',
    terminalOut: 'PASS · 165.6 µs redact · 69.6 µs restore · 0 PII leaks',
    linkHref: 'https://pii-veil.glastor.es',
    linkLabel: 'Abrir demo WASM en vivo',
  },
  {
    id: 'axum',
    tab: '03 · AXUM p99',
    eyebrow: 'PRODUCTION RUNTIME · TOKIO + DISTROLESS',
    headlineMetric: '0.42',
    headlineUnit: 'ms',
    headlineLabel: 'Latencia p99 determinista en pasarelas y APIs de misión crítica',
    comparisonTitle: 'LATENCIA DE COLA p99 EN PICO (MENOS ES MEJOR)',
    glastorLabel: 'Glastor Rust (Axum)',
    glastorValue: '0.42 ms',
    glastorBar: 'w-[6%]',
    legacyLabel: 'Stack Legacy (Node / JVM)',
    legacyValue: '142.0 ms (GC)',
    legacyBar: 'w-full',
    subMetrics: [
      { label: 'AHORRO CLOUD', value: '-76%' },
      { label: 'IMAGEN DOCKER', value: '14.8 MB' },
      { label: 'UPTIME SLA', value: '99.99%' },
    ],
    terminalCmd: '$ byte-gauge audit --target glastor-backend --sbom',
    terminalOut: 'PASS · nonroot distroless · CycloneDX 1.5 · 0 CVEs',
    linkHref: 'https://github.com/glastor-core/benchmarks',
    linkLabel: 'Ver benchmarks reproducibles',
  },
];

export function HeroTelemetryPanel() {
  const [activeId, setActiveId] = useState<ModuleId>('hyper64');
  const active = MODULES.find((m) => m.id === activeId) ?? MODULES[0];

  return (
    <div className="relative w-full border border-white/15 bg-[#080808]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden">
      {/* Subtle corner precision brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-brand"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-brand"
      />

      {/* Top HUD Status Bar */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#050505]">
        <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-zinc-300">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse shrink-0" />
          <span>GLASTOR® CORE · LIVE TELEMETRY</span>
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-sky-300">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">5 Verified Actions</span>
          <span className="sm:hidden">Verified</span>
        </div>
      </div>

      {/* Interactive Module Tabs */}
      <div
        role="tablist"
        aria-label="Módulos de telemetría Glastor Core"
        className="grid grid-cols-3 border-b border-white/10 bg-[#060606]"
      >
        {MODULES.map((mod) => {
          const isActive = mod.id === active.id;
          return (
            <button
              key={mod.id}
              id={`telemetry-tab-${mod.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="telemetry-panel"
              onClick={() => {
                setActiveId(mod.id);
                trackEvent('telemetry_tab_selected', { module_id: mod.id });
              }}
              className={`px-3 py-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-brand text-brand bg-brand/5 font-bold'
                  : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              {mod.tab}
            </button>
          );
        })}
      </div>

      {/* Active Module Body */}
      <div
        id="telemetry-panel"
        role="tabpanel"
        aria-labelledby={`telemetry-tab-${active.id}`}
        className="p-5 sm:p-6 space-y-6"
      >
        {/* Eyebrow + Big Hero Metric */}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-brand mb-2">
            {active.eyebrow}
          </p>
          <div className="flex items-baseline gap-2.5">
            <span className="text-5xl sm:text-6xl font-black font-display tracking-tighter text-white leading-none">
              {active.headlineMetric}
            </span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-brand">
              {active.headlineUnit}
            </span>
          </div>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
            {active.headlineLabel}
          </p>
        </div>

        {/* Visual Benchmark Comparison Bars */}
        <div className="border border-white/10 bg-[#050505] p-4 space-y-3.5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
            {active.comparisonTitle}
          </p>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-white font-bold">{active.glastorLabel}</span>
              <span className="text-brand font-bold">{active.glastorValue}</span>
            </div>
            <div className="h-2 w-full bg-white/5 overflow-hidden">
              <div className={`h-full bg-brand transition-all duration-500 ${active.glastorBar}`} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-zinc-400">{active.legacyLabel}</span>
              <span className="text-zinc-400">{active.legacyValue}</span>
            </div>
            <div className="h-2 w-full bg-white/5 overflow-hidden">
              <div
                className={`h-full bg-zinc-600 transition-all duration-500 ${active.legacyBar}`}
              />
            </div>
          </div>
        </div>

        {/* 3 Compact Spec Tiles */}
        <div className="grid grid-cols-3 gap-2.5">
          {active.subMetrics.map((item) => (
            <div key={item.label} className="border border-white/10 bg-[#050505] p-3">
              <span className="block font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                {item.label}
              </span>
              <span className="block font-mono text-xs sm:text-sm font-bold text-white mt-1">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Terminal Verification Line */}
        <div className="border border-white/10 bg-[#040404] p-3.5 font-mono text-[11px] space-y-1">
          <div className="text-zinc-400 truncate flex items-center gap-1.5">
            <MaterialIcon name="terminal" className="w-3.5 h-3.5 text-brand shrink-0" />
            <span className="truncate">{active.terminalCmd}</span>
          </div>
          <div className="text-brand truncate pl-5">{active.terminalOut}</div>
        </div>
      </div>

      {/* Bottom Proof Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-white/10 bg-[#050505] font-mono text-[10px] uppercase tracking-widest">
        <span className="text-zinc-400">RUST 1.85+ · TOKIO · SIMD · WASM</span>
        <a
          href={active.linkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-brand hover:text-white transition-colors font-bold"
        >
          <span>{active.linkLabel}</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
