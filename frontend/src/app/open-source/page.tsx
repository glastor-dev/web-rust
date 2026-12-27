import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GithubIcon,
  Layers,
  Package,
  ShieldCheck,
  Terminal,
  Zap,
} from '@/components/ui/Icon';
import { FinalCTA } from '@/components/sections/FinalCTA';

export const metadata: Metadata = {
  title: {
    absolute: 'Glastor Open Source | @glastor-core Crates & GitHub Actions',
  },
  description:
    'Ecosistema open-source @glastor-core en Rust: crates en crates.io (pii-veil, hyper64, byte-gauge), 5 GitHub Actions verificadas y modelo Dual-Core B2B.',
  alternates: {
    canonical: 'https://glastor.es/open-source',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: ['es_AR', 'en_US'],
    url: 'https://glastor.es/open-source',
    title: 'Glastor Open Source | Ecosistema @glastor-core en Rust',
    description:
      'Código abierto auditable en Rust bajo licencias MIT/Apache-2.0: privacidad IA (pii-veil), SIMD (hyper64), auditoría binaria (byte-gauge) y 5 GitHub Marketplace Verified Actions.',
    siteName: 'Glastor',
  },
};

const OPEN_SOURCE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': 'https://glastor.es/open-source#collection',
  name: 'GLASTOR® Open Source — @glastor-core',
  url: 'https://glastor.es/open-source',
  description:
    'Catálogo oficial de crates open-source en Rust, benchmarks reproducibles y GitHub Actions verificadas desarrolladas por GLASTOR® (@glastor-core).',
  publisher: { '@id': 'https://glastor.es/#organization' },
};

const CORE_CRATES = [
  {
    name: 'pii-veil',
    badge: 'AI PRIVACY · DLP',
    metric: '165 µs · < 15 MB RAM',
    license: 'MIT / Apache-2.0',
    description:
      'Anonimizador reversible de PII y secretos en Rust para LLMs, agentes MCP y streams SSE. Incluye validadores matemáticos (Luhn, IBAN Mod-97, DNI Mod-23, CUIT/CUIL Mod-11) y compilación WebAssembly.',
    github: 'https://github.com/glastor-core/pii-veil',
    crateUrl: 'https://crates.io/crates/pii-veil',
    demoUrl: 'https://pii-veil.glastor.es',
  },
  {
    name: 'hyper64',
    badge: 'SIMD · #![no_std]',
    metric: '10–25 GiB/s · 0 allocs',
    license: 'MIT / Apache-2.0',
    description:
      'Motor Base64 SIMD zero-allocation en Rust puro con aceleración AVX-512, AVX2 y ARM NEON para pipelines de alta concurrencia y sistemas embebidos.',
    github: 'https://github.com/glastor-core/hyper64',
    crateUrl: 'https://crates.io/crates/hyper64',
  },
  {
    name: 'byte-gauge',
    badge: 'DEVSECOPS · SBOM',
    metric: 'ELF / PE / Mach-O / Wasm',
    license: 'MIT',
    description:
      'Auditor estático SIMD de binarios compilados con verificación checksec (PIE, RELRO, NX, stack canaries), generación de SBOM CycloneDX 1.5 y salida SARIF para GitHub Code Scanning.',
    github: 'https://github.com/glastor-core/byte-gauge',
    crateUrl: 'https://crates.io/crates/byte-gauge',
  },
  {
    name: 'specter-cli',
    badge: 'AST · SEMVER GATE',
    metric: 'Políglota · CI/CD',
    license: 'MIT',
    description:
      'Analizador AST de contratos de API que detecta breaking changes antes de mergear a producción, protegiendo despliegues zero-downtime.',
    github: 'https://github.com/glastor-core/specter',
    crateUrl: 'https://crates.io/crates/specter-cli',
    demoUrl: 'https://specter.glastor.es',
  },
  {
    name: 'glastor-aria-core',
    badge: 'WAI-ARIA 1.2 · RUST',
    metric: '0 deps Node · Determinista',
    license: 'MIT / Apache-2.0',
    description:
      'Primitivas deterministas de accesibilidad WAI-ARIA 1.2 compilables a WebAssembly para interfaces críticas con estándares WCAG AAA.',
    github: 'https://github.com/glastor-core/glastor-aria-core',
    crateUrl: 'https://crates.io/crates/glastor-aria-core',
  },
  {
    name: 'benchmarks',
    badge: 'OPEN HARNESS · K6/WRK2',
    metric: 'Rust vs Go vs Node vs Python',
    license: 'MIT',
    description:
      'Suite Docker reproducible apples-to-apples con CPU pinning y carga open-loop para auditar latencia p99, consumo RSS y densidad de pods en infraestructura real.',
    github: 'https://github.com/glastor-core/benchmarks',
  },
];

const VERIFIED_ACTIONS = [
  {
    name: 'Glastor PII-Veil DLP Gatekeeper',
    role: 'Bloquea secretos y PII en CI/CD en microsegundos',
    href: 'https://github.com/marketplace/actions/glastor-pii-veil-ultrafast-pii-secret-dlp-gatekeeper',
  },
  {
    name: 'Glastor Byte-Gauge Binary Auditor',
    role: 'Audita hardening binario + SBOM CycloneDX + SARIF',
    href: 'https://github.com/marketplace/actions/glastor-byte-gauge-rust-simd-binary-artifact-auditor',
  },
  {
    name: 'Glastor Specter AST SemVer Gatekeeper',
    role: 'Detecta rupturas de contrato de API en Pull Requests',
    href: 'https://github.com/marketplace/actions/glastor-specter-polyglot-ast-api-contract-semver-gatekeeper',
  },
  {
    name: 'Vortex AST Predictive CI Test Splitter',
    role: 'Particiona y acelera suites de tests en CI mediante AST',
    href: 'https://github.com/marketplace/actions/vortex-ast-predictive-ci-test-splitter',
  },
  {
    name: 'Nemesis Security Hygiene Auditor',
    role: 'Auditoría universal de higiene de seguridad y compliance',
    href: 'https://github.com/marketplace/actions/nemesis-universal-security-hygiene-compliance-auditor',
  },
];

const PRINCIPLES = [
  {
    icon: Terminal,
    title: 'Evidencia antes que promesas',
    body: 'Cualquier CTO puede leer nuestro código Rust, correr cargo bench en su propia máquina y verificar cómo diseñamos sistemas antes de firmar un contrato.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad y Supply-Chain por defecto',
    body: 'Todos nuestros repos aplican auditoría de dependencias (cargo-deny / RustSec), acciones fijadas por SHA de commit y cero telemetría oculta.',
  },
  {
    icon: Cpu,
    title: 'Modelo Dual-Core (Open Source + Enterprise)',
    body: 'El núcleo de nuestras herramientas es abierto bajo licencias permisivas (MIT / Apache-2.0). Financiamos el mantenimiento mediante consultoría B2B, auditorías de 5 días y despliegues on-premise.',
  },
  {
    icon: Layers,
    title: 'Sin vendor lock-in para tu equipo',
    body: 'Cuando desarrollamos sistemas a medida, entregamos código idiomático, documentado y mantenible por tus propios ingenieros, sin cajas negras propietarias.',
  },
];

export default function OpenSourcePage() {
  return (
    <div className="min-h-screen bg-[#050505] pt-28 sm:pt-36 pb-20 selection:bg-brand selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(OPEN_SOURCE_SCHEMA) }}
      />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-20 border-b border-white/10">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 border border-brand/30 bg-brand/5 text-brand font-mono text-[11px] uppercase tracking-widest mb-8">
          <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>@glastor-core · GitHub Marketplace Verified Creator · MIT / Apache-2.0</span>
        </div>

        <h1 className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-black tracking-tighter text-white uppercase leading-[0.9] max-w-5xl mb-6">
          Ingeniería <span className="text-brand">Open Source</span> Auditable en Rust
          <span className="text-brand">.</span>
        </h1>

        <p className="text-zinc-300 text-lg sm:text-xl leading-relaxed max-w-3xl mb-10">
          En <strong className="text-white">GLASTOR®</strong> no pedimos confianza ciega:
          construimos y mantenemos piezas críticas de infraestructura abiertas en{' '}
          <strong className="text-white">crates.io</strong> y{' '}
          <strong className="text-white">GitHub Marketplace</strong> para que tu equipo de
          ingeniería evalúe nuestro estándar real de latencia, memoria y seguridad.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/glastor-core"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest px-6 py-4 hover:bg-white transition-colors"
          >
            <GithubIcon className="w-4 h-4" aria-hidden="true" />
            <span>Explorar @glastor-core</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            href="/recursos/benchmarking-reproducible-latencia-p99"
            className="inline-flex items-center gap-2 border border-white/20 text-white font-mono text-xs font-bold uppercase tracking-widest px-6 py-4 hover:border-brand hover:text-brand transition-colors"
          >
            <Zap className="w-4 h-4" aria-hidden="true" />
            <span>Ver Benchmarks Reproducibles</span>
          </Link>

          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 border border-white/10 text-zinc-300 font-mono text-xs uppercase tracking-widest px-5 py-4 hover:border-brand/50 hover:text-white transition-colors"
          >
            <span>Soporte Enterprise & Auditorías</span>
          </Link>
        </div>
      </section>

      {/* Manifiesto / Modelo Open-Source */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-b border-white/10">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-brand block mb-2">
            // MODELO DUAL-CORE GLASTOR®
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-black tracking-tighter text-white uppercase leading-none">
            Por qué construimos en abierto
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="border border-white/10 bg-[#0a0a0a] p-6 flex flex-col justify-between"
              >
                <div>
                  <Icon className="w-5 h-5 text-brand mb-4" aria-hidden="true" />
                  <h3 className="text-base font-black text-white uppercase tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Catálogo de Crates y Repositorios */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-b border-white/10">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-brand block mb-2">
            // CRATES & REPOSITORIOS PÚBLICOS
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-black tracking-tighter text-white uppercase leading-none">
            Ecosistema @glastor-core
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_CRATES.map((crate) => (
            <article
              key={crate.name}
              className="border border-white/10 bg-[#0a0a0a] p-6 flex flex-col justify-between hover:border-brand/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-brand/30 bg-brand/5 text-brand">
                    {crate.badge}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    {crate.license}
                  </span>
                </div>

                <h3 className="text-xl font-black font-mono text-white mb-2 flex items-center gap-2">
                  <Package className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                  <span>{crate.name}</span>
                </h3>

                <div className="font-mono text-xs text-brand mb-3">{crate.metric}</div>

                <p className="text-sm text-zinc-300 leading-relaxed mb-6">{crate.description}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 font-mono text-xs">
                <a
                  href={crate.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-brand transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {crate.crateUrl && (
                  <a
                    href={crate.crateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-brand transition-colors"
                  >
                    <span>crates.io</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                {crate.demoUrl && (
                  <a
                    href={crate.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand hover:underline"
                  >
                    <span>Demo Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5 GitHub Marketplace Verified Actions */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-brand block mb-2">
            // GITHUB MARKETPLACE VERIFIED CREATOR
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-black tracking-tighter text-white uppercase leading-none mb-4">
            5 GitHub Actions verificadas en producción
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base max-w-2xl">
            Automatización DevSecOps lista para conectar en cualquier pipeline GitHub Actions bajo
            la organización verificada <span className="font-mono text-brand">@glastor-core</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VERIFIED_ACTIONS.map((action) => (
            <a
              key={action.href}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-white/10 bg-[#0a0a0a] p-5 flex items-start justify-between gap-4 hover:border-brand/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-mono text-sm font-bold text-white group-hover:text-brand transition-colors">
                    {action.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">{action.role}</p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-zinc-400 group-hover:text-brand shrink-0 mt-0.5"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
