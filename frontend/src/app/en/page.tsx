import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  Cpu,
  ExternalLink,
  GithubIcon,
  Layers,
  Mail,
  Package,
  ShieldCheck,
  Terminal,
  Zap,
} from '@/components/ui/Icon';
import { ClientTestimonialsSection } from '@/components/sections/ClientTestimonialsSection';
import { FounderManifestoSection } from '@/components/sections/FounderManifestoSection';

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
    absolute: 'Glastor | Rust Systems Engineering & Cloud Optimization',
  },
  description:
    'Independent Rust backend consultancy (EU / US / LATAM). Cut cloud bills up to 76%, eliminate p99 spikes, and ship AI privacy (pii-veil).',
  alternates: {
    canonical: 'https://glastor.es/en',
    languages: {
      es: 'https://glastor.es/',
      'es-AR': 'https://glastor.es/argentina',
      en: 'https://glastor.es/en',
      'x-default': 'https://glastor.es/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://glastor.es/en',
    title: 'Glastor | Rust Systems Engineering & @glastor-core Open-Source',
    description:
      'Dual-Core Architecture: verifiable open-source Rust crates on crates.io and mission-critical B2B backend engineering.',
    siteName: 'Glastor',
    images: [
      {
        url: '/images/glastor-logo.webp',
        width: 1200,
        height: 630,
        alt: 'Glastor — Rust Systems Engineering Boutique',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glastor | Rust Systems Engineering & @glastor-core',
    description:
      'Sub-millisecond Rust backends, 165 µs LLM PII redaction (pii-veil), and 5-day fixed-price architecture audits.',
    images: ['/images/glastor-logo.webp'],
  },
};

const CRATES = [
  {
    name: 'pii-veil',
    metric: '165 µs · 212x Presidio',
    tag: 'AI Privacy & MCP DLP',
    desc: 'Reversible PII and secret anonymizer in Rust for LLMs, MCP agents, and SSE streams. SDKs in Rust, Python, Node, and Go + WASM demo.',
    github: 'https://github.com/glastor-core/pii-veil',
    demo: 'https://pii-veil.glastor.es',
    crates: 'https://crates.io/crates/pii-veil',
    marketplace:
      'https://github.com/marketplace/actions/glastor-pii-veil-ultrafast-pii-secret-dlp-gatekeeper',
  },
  {
    name: 'hyper64',
    metric: '25.4 GiB/s · #![no_std]',
    tag: 'SIMD Base64 Engine',
    desc: 'Zero-allocation AVX-512 / ARM NEON Base64 codec engineered for high-throughput network gateways and serialization hot paths.',
    github: 'https://github.com/glastor-core/hyper64',
    crates: 'https://crates.io/crates/hyper64',
  },
  {
    name: 'byte-gauge',
    metric: '< 8 ms · CycloneDX 1.5',
    tag: 'Binary Security Auditor',
    desc: 'SIMD static auditor for ELF, PE, Mach-O, and Wasm binaries. Automated checksec hardening verification and SARIF 2.1.0 output.',
    github: 'https://github.com/glastor-core/byte-gauge',
    crates: 'https://crates.io/crates/byte-gauge',
    marketplace:
      'https://github.com/marketplace/actions/glastor-byte-gauge-rust-simd-binary-artifact-auditor',
  },
  {
    name: 'glastor-aria-core',
    metric: 'WAI-ARIA 1.2 · Zero-GC',
    tag: 'Deterministic UI Core',
    desc: 'Pure Rust state machines for accessible enterprise interfaces, compiled natively or to WebAssembly.',
    github: 'https://github.com/glastor-core/glastor-aria-core',
    crates: 'https://crates.io/crates/glastor-aria-core',
  },
];

const CAPABILITIES = [
  {
    icon: Zap,
    title: 'Sub-Millisecond Rust Backends',
    desc: 'Tokio, Axum, SQLx, and lock-free pipelines replacing Node.js/Java bottlenecks with deterministic p99 latency and up to 76% lower cloud bills.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise AI Privacy & MCP DLP',
    desc: 'Zero-leakage LLM gateways powered by pii-veil: reversible PII redaction in microseconds with full GDPR compliance and streaming SSE restoration.',
  },
  {
    icon: Layers,
    title: 'Legacy Strangler-Fig Migrations',
    desc: 'Zero-downtime incremental replacement of Oracle, Java, or monolithic services using shadow traffic and strict contract testing.',
  },
  {
    icon: Cpu,
    title: 'DevSecOps & Supply-Chain Hardening',
    desc: '15 MB distroless Docker images, RustSec/SBOM CI gates, and binary hardening audited automatically on every pull request.',
  },
];

export default function EnglishHomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Glastor',
    url: 'https://glastor.es/en',
    description:
      'Independent Rust systems engineering consultancy based in Buenos Aires (Remote Global) and creators of the @glastor-core open-source ecosystem.',
    inLanguage: 'en',
    sameAs: ['https://github.com/glastor-core', 'https://github.com/glastor-dev'],
    areaServed: ['Europe', 'United States', 'Latin America'],
  };

  return (
    <div
      lang="en"
      className="min-h-screen bg-[#050505] text-white font-sans selection:bg-brand selection:text-black"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-36 pb-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-white/10">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/30 text-brand font-mono text-[11px] tracking-widest uppercase">
              <Terminal className="w-3.5 h-3.5" />
              <span>BUENOS AIRES · REMOTE GLOBAL · RUST SYSTEMS BOUTIQUE</span>
            </div>
            <a
              href="https://github.com/marketplace/actions/glastor-byte-gauge-rust-simd-binary-artifact-auditor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-500/10 border border-sky-400/40 text-sky-300 hover:bg-sky-400 hover:text-black font-mono text-[11px] font-bold tracking-widest uppercase transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>GitHub Marketplace Verified · 5 Actions</span>
            </a>
          </div>

          <h1 className="text-[clamp(2.5rem,7vw,5.25rem)] font-black tracking-tighter uppercase leading-[0.88] text-white mb-6">
            WE ENGINEER <span className="text-brand">UNBREAKABLE</span> RUST SYSTEMS.
          </h1>

          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
            No junior handoffs. No slideware. We are the engineers behind{' '}
            <a
              href="https://github.com/glastor-core"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-brand underline-offset-4 hover:text-brand transition-colors"
            >
              @glastor-core
            </a>
            — helping CTOs cut cloud spend by up to 76%, eliminate GC latency spikes, and ship
            production Rust &amp; AI privacy infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://cal.com/glastor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-7 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_24px_rgba(0,255,102,0.25)] transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book 20-Min Discovery</span>
            </a>

            <Link
              href="/arquitectura"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 border border-white/20 text-white font-mono text-xs font-bold uppercase tracking-widest hover:border-brand hover:text-brand transition-all"
            >
              <span>B2B Configurator &amp; SOW</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <a
              href="mailto:founder@glastor.es"
              className="inline-flex items-center justify-center gap-2 h-12 px-5 text-zinc-400 hover:text-brand font-mono text-xs uppercase tracking-widest transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>founder@glastor.es</span>
            </a>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-10 border-t border-white/10">
          {[
            { value: '25.4 GiB/s', label: 'hyper64 SIMD Throughput' },
            { value: '165 µs', label: 'pii-veil LLM Redaction' },
            { value: '0.42 ms', label: 'Deterministic p99 Latency' },
            { value: '-76%', label: 'Average Cloud Cost Drop' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-3xl md:text-4xl font-black font-display tracking-tight text-brand">
                {stat.value}
              </div>
              <div className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-mono tracking-widest uppercase text-brand mb-3">
            // CORE ENGINEERING PRACTICE
          </p>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-black tracking-tighter uppercase leading-[0.95] text-white">
            Built for Teams Where Downtime Costs Millions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="border border-white/10 bg-[#080808] p-8 hover:border-brand/40 transition-colors"
              >
                <Icon className="w-6 h-6 text-brand mb-5" />
                <h3 className="text-xl font-bold text-white mb-3">{cap.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Open Source Proof */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-brand mb-3">
              // VERIFIABLE PROOF ON CRATES.IO
            </p>
            <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-black tracking-tighter uppercase leading-[0.95] text-white">
              Open-Source Foundations (<span className="text-brand">@glastor-core</span>)
            </h2>
          </div>
          <a
            href="https://github.com/glastor-core/benchmarks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-300 hover:text-brand transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Reproducible Benchmarks Harness</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CRATES.map((crate) => (
            <div
              key={crate.name}
              className="border border-white/10 bg-[#080808] p-6 flex flex-col justify-between gap-6 hover:border-brand/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                    {crate.tag}
                  </span>
                  <span className="text-[11px] font-mono text-brand bg-brand/10 border border-brand/30 px-2 py-0.5">
                    {crate.metric}
                  </span>
                </div>
                <h3 className="text-2xl font-black font-display text-white mb-2">{crate.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{crate.desc}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-widest">
                <a
                  href={crate.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex flex-wrap items-center gap-2">
                  {'marketplace' in crate && crate.marketplace && (
                    <a
                      href={crate.marketplace}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-sky-500/15 border border-sky-400/50 text-sky-300 hover:bg-sky-400 hover:text-black font-bold transition-colors"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>Marketplace</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {crate.demo && (
                    <a
                      href={crate.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 hover:bg-emerald-400 hover:text-black font-bold transition-colors"
                    >
                      <span>WASM Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={crate.crates}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand/10 border border-brand/40 text-brand hover:bg-brand hover:text-black font-bold transition-colors"
                  >
                    <Package className="w-3 h-3" />
                    <span>crates.io</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Live Sandbox */}
      <PiiVeilPlayground lang="en" />

      {/* FinOps Cloud ROI Calculator */}
      <RustRoiCalculator lang="en" />

      {/* 5-Day Fixed-Price Audit */}
      <RustAuditOfferSection lang="en" />

      {/* B2B Engineering Outcomes */}
      <ClientTestimonialsSection lang="en" />

      {/* Founder Manifesto */}
      <FounderManifestoSection lang="en" />

      {/* RFDs & RSS Footer Banner */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-brand mb-2">
              // ENGINEERING RFDs &amp; RSS
            </p>
            <p className="text-zinc-400 text-sm">
              Deep-dives on zero-copy Rust, 15 MB Docker builds, SQLx 100k RPS, and LLM privacy.
            </p>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-widest">
            <Link
              href="/en/resources"
              className="px-4 py-2 border border-white/15 text-white hover:border-brand hover:text-brand transition-colors"
            >
              Read English RFDs
            </Link>
            <a
              href="/rss.xml"
              className="px-4 py-2 border border-brand/40 text-brand hover:bg-brand hover:text-black transition-colors"
            >
              RSS Feed
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
