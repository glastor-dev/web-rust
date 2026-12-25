import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
  Mail,
  ShieldCheck,
  Terminal,
  Zap,
} from '@/components/ui/Icon';
import { FinalCTA } from '@/components/sections/FinalCTA';

export const metadata: Metadata = {
  title: {
    absolute: 'Glastor Argentina | Consultora Rust, Latencia p99 & Ley 25.326',
  },
  description:
    'Consultora de ingeniería backend en Rust desde Buenos Aires, Argentina. Reducimos costes cloud (45–70%), eliminamos picos p99 y protegemos DNI/CUIT en LLMs.',
  alternates: {
    canonical: 'https://glastor.es/argentina',
    languages: {
      es: 'https://glastor.es/',
      'es-AR': 'https://glastor.es/argentina',
      en: 'https://glastor.es/en',
      'x-default': 'https://glastor.es/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    alternateLocale: ['es_ES', 'en_US'],
    url: 'https://glastor.es/argentina',
    title: 'Glastor Argentina | Ingeniería Backend en Rust & AI Privacy',
    description:
      'Boutique de sistemas en Rust con base en Buenos Aires (horario ART). Fintech, alta concurrencia, ahorro AWS/GCP y cumplimiento Ley 25.326 con pii-veil.',
    siteName: 'Glastor',
  },
};

const ARGENTINA_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://glastor.es/argentina#service',
  name: 'GLASTOR® Argentina — Ingeniería Backend en Rust',
  url: 'https://glastor.es/argentina',
  description:
    'Consultoría independiente de ingeniería de software en Rust en Buenos Aires, Argentina. Optimización de latencia p99, reducción de costes cloud AWS/GCP y privacidad IA para Ley 25.326.',
  provider: { '@id': 'https://glastor.es/#organization' },
  areaServed: {
    '@type': 'Country',
    name: 'Argentina',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tristán Suárez',
    addressRegion: 'Buenos Aires',
    postalCode: '1806',
    addressCountry: 'AR',
  },
  availableLanguage: ['Spanish', 'English'],
  priceRange: 'ARS / EUR',
};

const PILLARS_AR = [
  {
    icon: Zap,
    tag: 'FINTECH & MEDIOS DE PAGO',
    title: 'Latencia p99 determinista en picos de cobro',
    description:
      'Diseñamos servicios críticos en Rust (Tokio, Axum, SQLx) para billeteras virtuales, pasarelas de pago y cores financieros en Argentina donde las pausas del Garbage Collector provocan timeouts en días pico.',
    metric: '1.8 ms p99 · 0 GC pauses',
  },
  {
    icon: ShieldCheck,
    tag: 'LEY 25.326 (PDPA) · AI PRIVACY',
    title: 'Anonimización de DNI y CUIT/CUIL para LLMs',
    description:
      'Con nuestro motor open-source pii-veil (Rust + WASM, 165 µs), redactamos y restauramos en streaming DNI, CUIT/CUIL (validación matemática Mod-11), tarjetas e IBAN antes de enviar prompts a OpenAI, Anthropic o Gemini.',
    metric: '165 µs · Validador Mod-11 nativo',
  },
  {
    icon: Cpu,
    tag: 'FINOPS CLOUD (AWS / GCP)',
    title: 'Recorte de 45% a 70% en factura en dólares',
    description:
      'Para equipos argentinos que facturan o pagan infraestructura cloud en USD, extraer el hot-path crítico de Node.js o Python a binarios Rust distroless (14 MB) reduce drásticamente el consumo de nodos EKS/GKE.',
    metric: '4x a 8x menos pods activos',
  },
  {
    icon: Layers,
    tag: 'OPERACIÓN LOCAL · HORARIO ART',
    title: 'Trato directo con el fundador desde Buenos Aires',
    description:
      'Sin intermediarios ni delegación a juniors. Trabajás directamente con Andrés Antonio Cardoso (Buenos Aires, GMT-3), con cotización transparente en ARS (Euro Oficial) o EUR y alcance cerrado.',
    metric: 'GMT-3 · Cotización ARS / EUR',
  },
];

const LOCAL_FAQS = [
  {
    q: '¿Trabajan con empresas y startups de toda Argentina?',
    a: 'Sí. Operamos desde Buenos Aires (horario ART / GMT-3) de forma 100% remota para equipos en CABA, GBA, Córdoba, Rosario, Mendoza y todo el país, además de clientes en Europa y EE.UU.',
  },
  {
    q: '¿Cómo se cotiza y factura un proyecto en Argentina?',
    a: 'Podés estimar el alcance en tiempo real en EUR y en pesos argentinos (ARS, referencia Euro Oficial venta) desde nuestro configurador en /arquitectura. Emitimos facturación formal local (Andrés Antonio Cardoso — CUIT 23-25316566-9) o internacional.',
  },
  {
    q: '¿Pueden auditar nuestro backend actual sin reescribir todo a Rust?',
    a: 'Sí. Nuestra Auditoría Rust & Latencia en 5 Días identifica exactamente qué 2 o 3 endpoints consumen el 80% de tu CPU/RAM o disparan el p99, y define si conviene optimizar PostgreSQL/arquitectura o extraer solo ese hot-path a Rust.',
  },
];

export default function ArgentinaPage() {
  return (
    <div className="min-h-screen bg-[#050505] pt-28 sm:pt-36 pb-20 selection:bg-brand selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARGENTINA_SCHEMA) }}
      />

      {/* Hero Regional Argentina */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-20 border-b border-white/10">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 border border-brand/30 bg-brand/5 text-brand font-mono text-[11px] uppercase tracking-widest mb-8">
          <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Buenos Aires, Argentina · Horario ART (GMT-3) · Remoto Nacional & Global</span>
        </div>

        <h1 className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-black tracking-tighter text-white uppercase leading-[0.9] max-w-5xl mb-6">
          Consultoría Backend en <span className="text-brand">Rust</span> para Empresas en Argentina
          <span className="text-brand">.</span>
        </h1>

        <p className="text-zinc-300 text-lg sm:text-xl leading-relaxed max-w-3xl mb-10">
          Ingeniería de sistemas de latencia submilisegundo, reducción de facturas AWS/GCP en
          dólares y privacidad de datos para IA (<strong className="text-white">Ley 25.326</strong>{' '}
          · DNI / CUIT / CUIL). Liderazgo técnico directo desde Buenos Aires, creadores del
          ecosistema open-source{' '}
          <a
            href="https://github.com/glastor-core"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline font-mono"
          >
            @glastor-core
          </a>
          .
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/arquitectura"
            className="inline-flex items-center gap-2 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest px-6 py-4 hover:bg-white transition-colors"
          >
            <span>Cotizar en ARS / EUR</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href="https://cal.com/glastor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 text-white font-mono text-xs font-bold uppercase tracking-widest px-6 py-4 hover:border-brand hover:text-brand transition-colors"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Discovery 20 min (Horario ART)</span>
          </a>

          <Link
            href="/recursos/benchmarking-reproducible-latencia-p99"
            className="inline-flex items-center gap-2 border border-white/10 text-zinc-300 font-mono text-xs uppercase tracking-widest px-5 py-4 hover:border-brand/50 hover:text-white transition-colors"
          >
            <span>Ver Benchmarks p99</span>
          </Link>
        </div>
      </section>

      {/* 4 Pilares para el mercado argentino */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-b border-white/10">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-brand block mb-2">
            // CAPACIDADES TÉCNICAS PARA EQUIPOS EN ARGENTINA
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-black tracking-tighter text-white uppercase leading-none">
            Ingeniería verificable, sin intermediarios
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS_AR.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.tag}
                className="border border-white/10 bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between hover:border-brand/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-brand">
                      {pillar.tag}
                    </span>
                    <Icon className="w-5 h-5 text-brand shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 font-mono text-xs text-brand uppercase tracking-widest">
                  {pillar.metric}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Pruebas verificables & RFDs clave */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-brand block mb-2">
              // EVIDENCIA ABIERTA
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase mb-4">
              Código auditable y benchmarks reproducibles
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6">
              Antes de contratar una auditoría o migración, tu equipo de ingeniería puede revisar
              nuestro código Rust en producción en crates.io y reproducir cada cifra de latencia en
              sus propios servidores.
            </p>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-1" aria-hidden="true" />
                <span>5 GitHub Actions verificadas en GitHub Marketplace bajo @glastor-core.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Demo interactiva 100% WebAssembly de{' '}
                  <a
                    href="https://pii-veil.glastor.es"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:underline"
                  >
                    pii-veil.glastor.es
                  </a>{' '}
                  con soporte nativo de DNI y CUIT/CUIL argentino.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Contacto directo de ingeniería: founder@glastor.es · +54 9 11 3257-8591.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <Link
              href="/recursos/ley-25326-argentina-anonimizar-dni-cuit-llm-rust"
              className="group block border border-white/10 bg-[#0a0a0a] p-6 hover:border-brand/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="font-mono text-[11px] text-brand uppercase tracking-widest">
                  RFD-010 · LEY 25.326 & AI PRIVACY (AR)
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-400 group-hover:text-brand"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-1">
                Ley 25.326: cómo anonimizar DNI y CUIT/CUIL en LLMs en 165 µs con Rust
              </h3>
              <p className="text-sm text-zinc-400">
                Validación matemática Mod-11, comparativa DLP local vs Presidio/Cloud y restauración
                SSE con pii-veil.
              </p>
            </Link>

            <Link
              href="/recursos/reducir-costes-cloud-backend-rust"
              className="group block border border-white/10 bg-[#0a0a0a] p-6 hover:border-brand/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="font-mono text-[11px] text-brand uppercase tracking-widest">
                  RFD-008 · FINOPS & KUBERNETES
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-400 group-hover:text-brand"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-1">
                Cómo reducir costes cloud (40–70%) migrando rutas críticas a Rust
              </h3>
              <p className="text-sm text-zinc-400">
                Tabla FinOps comparativa en AWS EKS y patrón Strangler-Fig sin downtime.
              </p>
            </Link>

            <Link
              href="/recursos/benchmarking-reproducible-latencia-p99"
              className="group block border border-white/10 bg-[#0a0a0a] p-6 hover:border-brand/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="font-mono text-[11px] text-brand uppercase tracking-widest">
                  RFD-009 · BENCHMARKS REPRODUCIBLES
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-400 group-hover:text-brand"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-1">
                Benchmarking reproducible de latencia p99 en backends críticos
              </h3>
              <p className="text-sm text-zinc-400">
                Metodología open-loop (wrk2 / k6), CPU pinning y comparativa Rust vs Go, Node.js y
                Python.
              </p>
            </Link>

            <Link
              href="/servicios"
              className="group block border border-brand/30 bg-brand/5 p-6 hover:border-brand transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="font-mono text-[11px] text-brand uppercase tracking-widest">
                  ENTRADA DE BAJO RIESGO · PRECIO FIJO
                </span>
                <Mail className="w-4 h-4 text-brand" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight mb-1">
                Auditoría Rust & Latencia en 5 Días (€2.500 o equivalente ARS)
              </h3>
              <p className="text-sm text-zinc-300">
                Profiling real de CPU/RAM, auditoría de seguridad y hoja de ruta ejecutable con tu
                CTO. 100% acreditable si avanzás a implementación.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs locales Argentina */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <span className="font-mono text-xs uppercase tracking-widest text-brand block mb-2">
          // PREGUNTAS FRECUENTES (ARGENTINA)
        </span>
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase mb-10">
          Operación, facturación y alcance local
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LOCAL_FAQS.map((item) => (
            <div key={item.q} className="border border-white/10 bg-[#0a0a0a] p-6">
              <h3 className="text-base font-bold text-white mb-3">{item.q}</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
