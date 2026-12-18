import type { TechArticle } from './articles.data';

export interface EnglishTechArticle extends TechArticle {
  esSlug: string;
}

export const EN_TECH_ARTICLES: EnglishTechArticle[] = [
  {
    id: 'pii-veil-sub-millisecond-llm-anonymizer',
    esSlug: 'pii-veil-sub-millisecond-llm-anonymizer',
    rfdId: 'RFD-007',
    title: 'How We Built a 165 µs Reversible PII Anonymizer for LLMs & MCP Agents in Rust',
    subtitle:
      'Zero-copy SIMD Aho-Corasick architecture, mathematical checksum validation, and live SSE chunk restoration — 212x faster than Microsoft Presidio.',
    excerpt:
      'Stop leaking emails, credit cards, IBANs, national IDs, and API keys to external LLM providers in 0.165 ms and < 15 MB RAM without breaking token streaming.',
    tech: 'rust',
    pillar: 'optimizar',
    readTime: '9 min',
    date: 'Nov 20, 2026',
    isoDate: '2026-11-20',
    toolchain: 'Rust 1.85+ · WASM · MCP · SSE',
    author: {
      name: 'Andrés Antonio Cardoso',
      role: 'Founder & Principal Rust Systems Engineer — GLASTOR®',
    },
    tags: ['#AI-Privacy', '#MCP', '#SIMD', '#GDPR', '#Rust'],
    metrics: [
      { label: '1 KB Prompt Latency', value: '165 µs', detail: '~212x faster than Presidio' },
      { label: 'SSE Restoration', value: '69.6 µs', detail: 'Handles split tokens across chunks' },
      { label: 'Memory Footprint', value: '< 15 MB', detail: 'Distroless vs ~450 MB spaCy' },
    ],
    sections: [
      {
        id: 'llm-dlp-problem',
        heading: '1. The Real Problem: PII Leakage & Split Tokens in SSE Streams',
        paragraphs: [
          'Every time an AI agent, RAG pipeline, or MCP server forwards a prompt to an external LLM, regulated data (GDPR, HIPAA, PCI-DSS) is at risk: customer emails, credit card numbers, IBANs, tax IDs, PostgreSQL URIs, or production API keys.',
          'Legacy options force a painful tradeoff: Python + spaCy pipelines like Microsoft Presidio (~35 ms per prompt and ~450 MB RAM with no native streaming restoration) or cloud DLP APIs like AWS Comprehend (80–250 ms network overhead and > $100 per million requests while shipping raw PII to a third party).',
          'With pii-veil (open-source at github.com/glastor-core/pii-veil with a 100% WebAssembly sandbox at https://pii-veil.glastor.es), we solve both reversible redaction and real-time restoration across Server-Sent Events (SSE), even when a placeholder like [EMAIL_1] arrives split across arbitrary token chunks ([EMA + IL_1]).',
        ],
        callout: {
          type: 'benchmark',
          title: 'Reproducible Criterion Benchmarks (x86_64)',
          body: '1 KB prompt (7 sensitive entities): 165.68 µs [95% CI: 164.40–167.22 µs] · Sustained 1 MB throughput: 20.58 ms (46.33 MiB/s) · SSE chunk restoration: 69.65 µs/chunk · Reproduce via cargo bench -p pii-veil-core --bench bench_throughput.',
        },
      },
      {
        id: 'simd-checksum-architecture',
        heading: '2. Architecture: SIMD Aho-Corasick + 18 Checksum-Validated Detectors',
        paragraphs: [
          'To eliminate 450 MB NLP runtime overhead on structured identifiers, pii-veil combines zero-copy &str slices in Rust, SIMD pre-filtering via aho-corasick, and deterministic mathematical validators (Luhn for cards, ISO 13616 Mod-97 for IBAN, Mod-23/Mod-11 for national tax IDs), driving false positives close to zero.',
        ],
        diagram: {
          title: 'Zero-Egress Reversible Pipeline (pii-veil)',
          subtitle: 'From raw prompt to restored SSE stream in < 0.25 ms total',
          nodes: [
            { step: '01', label: 'SIMD Pre-Filter', detail: 'Aho-Corasick AVX2/NEON over &str' },
            {
              step: '02',
              label: 'Checksum Gate',
              detail: 'Luhn, Mod-97 IBAN, Secret entropy checks',
              highlight: true,
            },
            {
              step: '03',
              label: 'Encrypted Vault',
              detail: 'Semantic placeholders [EMAIL_1] + ephemeral vault',
            },
            {
              step: '04',
              label: 'StreamingRestorer',
              detail: 'Restores split SSE chunks in 69.6 µs',
              highlight: true,
            },
          ],
        },
        code: {
          filename: 'src/middleware/llm_dlp.rs',
          language: 'rust',
          code: `use pii_veil_core::{Anonymizer, Vault};

pub fn scrub_prompt_for_llm(raw_prompt: &str) -> (String, Vault) {
    let engine = Anonymizer::default();
    let result = engine.anonymize(raw_prompt);
    // Outbound prompt contains only [EMAIL_1], [IBAN_1], [SECRET_1]
    (result.text, result.vault)
}`,
          caption:
            'Zero-allocation hot-path redaction before dispatching to OpenAI, Anthropic, or Gemini.',
        },
      },
    ],
    checklist: [
      'Place pii-veil at the egress boundary of every LLM gateway and MCP tool server.',
      'Enable reversible SSE StreamingRestorer so UI token streaming remains jitter-free.',
      'Zeroize ephemeral vaults immediately after response completion.',
      'Gate pull requests with our verified GitHub Marketplace Action (glastor-pii-veil).',
    ],
  },
  {
    id: 'legacy-migration',
    esSlug: 'legacy-migration',
    rfdId: 'RFD-006',
    title: 'Zero-Downtime Strangler-Fig Migration from Node.js / Python to Rust',
    subtitle:
      'How to extract the 15% hot-path burning 80% of your cloud bill using shadow traffic, contract parity tests, and progressive canary cutovers.',
    excerpt:
      'Stop big-bang rewrites that fail after 9 months. Extract latency-critical endpoints into Axum/Tokio microservices with 0% downtime and measurable ROI in week 3.',
    tech: 'rust',
    pillar: 'migrar',
    readTime: '8 min',
    date: 'Oct 14, 2026',
    isoDate: '2026-10-14',
    toolchain: 'Rust · Axum · Tokio · Envoy / NGINX',
    author: {
      name: 'Andrés Antonio Cardoso',
      role: 'Founder & Principal Rust Systems Engineer — GLASTOR®',
    },
    tags: ['#Migration', '#StranglerFig', '#FinOps', '#Rust'],
    metrics: [
      {
        label: 'Cloud Compute Drop',
        value: '-72%',
        detail: 'Typical Node/Python hot-path extraction',
      },
      { label: 'Cutover Downtime', value: '0 ms', detail: 'Shadow traffic + canary rollout' },
      { label: 'p99 Tail Latency', value: '< 1.2 ms', detail: 'Zero GC pauses under load spikes' },
    ],
    sections: [
      {
        id: 'why-big-bang-fails',
        heading: '1. Why Big-Bang Rewrites Fail (and What Works Instead)',
        paragraphs: [
          'Rewriting an entire 300k-LOC Node.js, Python, or Java monolith in Rust is an engineering trap: feature velocity freezes, business logic edge cases regress, and executive sponsorship evaporates.',
          'In 90% of B2B production systems we audit, fewer than 15% of endpoints generate 80% of CPU spend and p99 latency spikes — typically webhook ingestion, PDF/JSON serialization, real-time pricing, auth gateways, or LLM proxies.',
        ],
        callout: {
          type: 'architecture',
          title: 'The 80/20 Hot-Path Rule',
          body: 'Keep your existing monolith for CRUD and admin workflows. Extract only the CPU/latency-bound hot path into a stateless Rust service behind your edge proxy.',
        },
      },
      {
        id: 'shadow-traffic-pattern',
        heading: '2. Shadow Traffic & Bit-for-Bit Contract Parity',
        paragraphs: [
          'Before routing a single live customer to Rust, mirror 100% of production read/idempotent requests asynchronously to the new Axum service and diff JSON payloads, HTTP status codes, and p99 latency histograms.',
        ],
        code: {
          filename: 'nginx/strangler-shadow.conf',
          language: 'nginx',
          code: `location /api/v2/webhooks/ {
    mirror /_rust_shadow;
    mirror_request_body on;
    proxy_pass http://legacy_node_upstream;
}

location = /_rust_shadow {
    internal;
    proxy_pass http://rust_axum_upstream$request_uri;
    proxy_connect_timeout 50ms;
    proxy_read_timeout 200ms;
}`,
          caption:
            'Zero-risk traffic mirroring to validate Rust parity before flipping canary weights.',
        },
      },
    ],
    checklist: [
      'Profile production first (flamegraphs + p99) to rank endpoints by €/ms burned.',
      'Mirror live traffic for 72 hours and assert 0% schema/contract drift.',
      'Shift traffic progressively: 5% -> 25% -> 50% -> 100% with automated rollback.',
      'Decommission excess legacy pods immediately to realize cloud FinOps savings.',
    ],
  },
  {
    id: 'docker-optimization',
    esSlug: 'docker-optimization',
    rfdId: 'RFD-002',
    title: '15 MB Distroless Rust Docker Images & Supply-Chain Hardening',
    subtitle:
      'Cut container size by 98%, eliminate shell/root attack surfaces, and enforce automated RustSec + CycloneDX SBOM gates in CI.',
    excerpt:
      'Step-by-step multi-stage Dockerfile with cargo-chef caching, static musl/distroless non-root runtime, and sub-2-minute CI/CD builds.',
    tech: 'docker',
    pillar: 'optimizar',
    readTime: '7 min',
    date: 'Sep 28, 2026',
    isoDate: '2026-09-28',
    toolchain: 'Docker · cargo-chef · Distroless · cargo-deny',
    author: {
      name: 'Andrés Antonio Cardoso',
      role: 'Founder & Principal Rust Systems Engineer — GLASTOR®',
    },
    tags: ['#Docker', '#DevSecOps', '#Distroless', '#SBOM'],
    metrics: [
      { label: 'Final Image Size', value: '14.8 MB', detail: 'vs 1.1 GB naive rust:latest build' },
      { label: 'Cold Start Time', value: '< 120 ms', detail: 'Instant autoscaling on EKS/DO' },
      { label: 'Shell / Root CVEs', value: '0', detail: 'Non-root distroless runtime' },
    ],
    sections: [
      {
        id: 'multi-stage-cargo-chef',
        heading: '1. Layer Caching with cargo-chef + Non-Root Distroless Runtime',
        paragraphs: [
          'Naive Rust Dockerfiles recompile all crates on every single line change and ship a 1.1 GB Debian image containing gcc, curl, and bash running as root.',
          'By separating dependency compilation with cargo-chef and copying only the stripped release binary into gcr.io/distroless/cc-debian12:nonroot, deploys drop under 90 seconds and container attack surface shrinks to near zero.',
        ],
        code: {
          filename: 'Dockerfile',
          language: 'dockerfile',
          code: `FROM rust:1.85-slim AS builder
WORKDIR /app
COPY . .
RUN cargo build --release --locked && strip target/release/glastor-backend

FROM gcr.io/distroless/cc-debian12:nonroot
COPY --from=builder /app/target/release/glastor-backend /usr/local/bin/app
USER nonroot:nonroot
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/app"]`,
          caption: 'Minimal production image: no shell, no package manager, non-root UID, < 15 MB.',
        },
      },
    ],
    checklist: [
      'Always compile with --locked and strip debug symbols in release profile.',
      'Run containers strictly as nonroot with read-only root filesystem.',
      'Run cargo-deny and byte-gauge in GitHub Actions to emit CycloneDX SBOM + SARIF.',
    ],
  },
];

export function getEnglishArticleBySlug(slug: string): EnglishTechArticle | undefined {
  return EN_TECH_ARTICLES.find((a) => a.id === slug);
}
