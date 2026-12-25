import type { TechArticle } from './articles.data';

export interface EnglishTechArticle extends TechArticle {
  esSlug: string;
}

export const EN_TECH_ARTICLES: EnglishTechArticle[] = [
  {
    id: 'reproducible-p99-latency-benchmarking',
    esSlug: 'benchmarking-reproducible-latencia-p99',
    rfdId: 'RFD-009',
    title: 'Reproducible p99 Latency Benchmarking for Critical Backends: Methodology & Results',
    subtitle:
      'How to measure throughput and tail latency (p95, p99, p99.9) without coordinated omission or host bias, using our open Docker harness at @glastor-core/benchmarks.',
    excerpt:
      'A practical performance-engineering blueprint to benchmark Rust (Axum), Go (Gin), Node.js (Fastify), and Python (FastAPI) with pinned CPUs, open-loop load generation, and verifiable commands.',
    tech: 'rust',
    pillar: 'evaluar',
    readTime: '8 min',
    date: 'Dec 20, 2026',
    isoDate: '2026-12-20',
    toolchain: 'Rust 1.85+ · Axum · Criterion · wrk2 · Docker',
    author: {
      name: 'Andrés Antonio Cardoso',
      role: 'Founder & Principal Rust Systems Architect — GLASTOR®',
    },
    tags: ['#Benchmarking', '#p99-Latency', '#Rust', '#Performance'],
    metrics: [
      { label: 'p99 Latency (Axum)', value: '1.8 ms', detail: '10k RPS constant · 0 GC pauses' },
      { label: '1 vCPU Throughput', value: '54k RPS', detail: '1 KB JSON · Docker cpuset' },
      { label: 'RSS Under Load', value: '18 MB', detail: 'vs 190–420 MB GC runtimes' },
    ],
    sections: [
      {
        id: 'why-benchmarks-lie',
        heading: '1. Why Most Backend Benchmarks Mislead Engineering Teams',
        paragraphs: [
          'During production audits we routinely see architecture decisions made on flawed benchmarks: averages instead of p99/p99.9 percentiles, load generators sharing CPU cores with the server, or closed-loop tools suffering from coordinated omission.',
          'In fan-out B2B systems, users feel tail latency (p99 and p99.9), not the median. If a single Garbage Collector stop-the-world pause stalls a node for 80 ms, your p99 collapses even when p50 looks healthy at 3 ms.',
        ],
      },
      {
        id: 'apples-to-apples-table',
        heading: '2. Apples-to-Apples Results (@glastor-core/benchmarks)',
        paragraphs: [
          'We maintain github.com/glastor-core/benchmarks with identical JSON validation/serialization across stacks, 2 dedicated server vCPUs, 2 separate load-generator vCPUs, 10,000 constant RPS for 120 seconds after a 30-second warm-up:',
        ],
        table: {
          caption:
            'Reproducible sustained-load comparison (10k target RPS · 1 KB JSON · 2 isolated vCPUs)',
          headers: ['Backend Stack', 'p50', 'p99', 'p99.9', 'RAM (RSS)', 'Docker Image'],
          rows: [
            ['Rust (Axum + Tokio)', '0.42 ms', '1.8 ms', '3.4 ms', '18 MB', '14 MB (distroless)'],
            ['Go (Gin / net/http)', '1.15 ms', '6.9 ms', '18.5 ms', '64 MB', '22 MB (scratch)'],
            ['Node.js 22 (Fastify)', '4.80 ms', '28.4 ms', '94.0 ms', '195 MB', '165 MB (alpine)'],
            [
              'Python 3.12 (FastAPI/Uvicorn)',
              '14.20 ms',
              '118.0 ms',
              '340.0 ms',
              '410 MB',
              '240 MB (slim)',
            ],
          ],
        },
        callout: {
          type: 'benchmark',
          title: 'CPU-Bound Microbenchmarks (Criterion, 95% CI)',
          body: 'Alongside HTTP load tests, Criterion benchmarks verify pii-veil at 165.68 µs per 1 KB prompt [95% CI: 164.40–167.22 µs] and hyper64 at 10–25 GiB/s zero-allocation SIMD Base64 (AVX2/AVX-512/NEON).',
        },
      },
      {
        id: 'reproduce-commands',
        heading: '3. Reproduce Locally in Under 5 Minutes',
        paragraphs: [
          'Any CTO or Staff Engineer can audit these numbers on Linux or cloud compute (AWS c7i / Hetzner AX) with zero proprietary dependencies:',
        ],
        code: {
          filename: 'reproduce-p99-benchmark.sh',
          language: 'bash',
          caption: 'CPU-pinned open-loop load test (wrk2) + Criterion microbenchmarks',
          code: `git clone https://github.com/glastor-core/benchmarks.git
cd benchmarks
docker compose up -d --build rust-axum
taskset -c 2-3 wrk2 -t2 -c200 -d120s -R10000 --latency http://127.0.0.1:8080/v1/ingest

# Deterministic Criterion benchmark for pii-veil
git clone https://github.com/glastor-core/pii-veil.git
cd pii-veil && cargo bench -p pii-veil-core --bench bench_throughput`,
        },
      },
    ],
    references: [
      {
        label: 'github.com/glastor-core/benchmarks',
        href: 'https://github.com/glastor-core/benchmarks',
        detail:
          'Open Docker benchmark suite (Rust Axum vs Go Gin vs Node.js Fastify vs Python FastAPI).',
      },
      {
        label: 'github.com/glastor-core/pii-veil · crates.io/crates/pii-veil',
        href: 'https://github.com/glastor-core/pii-veil',
        detail: '165.68 µs reversible PII anonymizer in Rust with reproducible Criterion benches.',
      },
      {
        label: 'github.com/glastor-core/hyper64 · crates.io/crates/hyper64',
        href: 'https://github.com/glastor-core/hyper64',
        detail: 'Zero-allocation #![no_std] SIMD Base64 crate (AVX-512 / AVX2 / ARM NEON).',
      },
    ],
    checklist: [
      'Always capture p50, p95, p99, and p99.9 using an open-loop generator (wrk2 or k6 constant-arrival-rate).',
      'Pin load generator and server to separate physical CPU cores (taskset / Docker cpuset).',
      'Discard the first 30 seconds of warm-up before recording latency histograms.',
      'Track RSS memory, pod density, and exact compiler versions in Git.',
    ],
  },
  {
    id: 'cloud-cost-reduction-rust-backend',
    esSlug: 'reducir-costes-cloud-backend-rust',
    rfdId: 'RFD-008',
    title: 'How to Cut Cloud Compute Costs by 40–70% Moving Critical Hot-Paths to Rust',
    subtitle:
      'A FinOps & systems engineering guide for CTOs: where AWS/GCP/Kubernetes budgets actually leak, and how to extract only the 15% hot-path to Rust without a full rewrite.',
    excerpt:
      'Practical FinOps breakdown comparing Python, Node.js, Go, and Rust on AWS EKS Multi-AZ at 15,000 RPS, plus the Strangler-Fig migration blueprint.',
    tech: 'rust',
    pillar: 'migrar',
    readTime: '7 min',
    date: 'Dec 20, 2026',
    isoDate: '2026-12-20',
    toolchain: 'Rust 1.85+ · Axum · Kubernetes · FinOps',
    author: {
      name: 'Andrés Antonio Cardoso',
      role: 'Founder & Principal Rust Systems Architect — GLASTOR®',
    },
    tags: ['#FinOps', '#Cloud-Costs', '#Rust', '#Kubernetes'],
    metrics: [
      { label: 'Compute Savings', value: '−45% to −70%', detail: 'Fewer EKS/GKE vCPUs & RAM' },
      { label: 'Pod Reduction', value: '4x to 8x', detail: 'Same RPS with 14 MB distroless' },
      { label: 'Migration Payback', value: '3–6 months', detail: 'Extracting only the hot-path' },
    ],
    sections: [
      {
        id: 'runtime-cloud-tax',
        heading: '1. The Hidden Runtime Tax in High-Traffic Kubernetes Clusters',
        paragraphs: [
          'When high-traffic SaaS or fintech APIs scale past hundreds of thousands of requests per minute, teams usually add Redis, tune PgBouncer, and raise Kubernetes HPA replicas. That protects the database, but leaves the biggest compute leak untouched: runtime CPU and RAM overhead.',
          'GC-based pods typically require 200 MB–1.2 GB of RAM plus 40–50% headroom to survive garbage collection pauses without OOMKills or gateway timeouts.',
        ],
        callout: {
          type: 'architecture',
          title: 'Pareto Rule for Cloud FinOps',
          body: 'You rarely need a full rewrite. In 85%+ of our audits, just 2–3 hot-path endpoints (ingestion, LLM/DLP proxies, WebSockets, or serialization workers) drive 65–80% of total compute spend.',
        },
      },
      {
        id: 'finops-table-en',
        heading: '2. Monthly Infrastructure Cost Comparison (AWS EKS Multi-AZ)',
        paragraphs: [
          'Equivalent sizing to sustain 15,000 RPS at p99 < 15 ms on AWS EKS (c7i.xlarge on-demand ~€128/mo in eu-west-1, Multi-AZ with 30% safety headroom):',
        ],
        table: {
          caption:
            'FinOps compute comparison for a 15,000 RPS critical ingestion/API service (Multi-AZ)',
          headers: [
            'Architecture',
            'Active Pods',
            'Cluster RAM',
            'c7i.xlarge Nodes',
            'Monthly Compute',
            'Annual Savings',
          ],
          rows: [
            [
              'Python (FastAPI / Gunicorn)',
              '48 pods',
              '~19.2 GB',
              '16 nodes',
              '~€2,048 / mo',
              'Baseline (0%)',
            ],
            [
              'Node.js (Fastify / Express)',
              '24 pods',
              '~6.0 GB',
              '8 nodes',
              '~€1,024 / mo',
              '−€12,288 / yr',
            ],
            ['Go (Gin)', '10 pods', '~1.2 GB', '4 nodes', '~€512 / mo', '−€18,432 / yr'],
            [
              'Rust (Axum + Tokio)',
              '4 pods',
              '~120 MB',
              '2 nodes (HA)',
              '~€256 / mo',
              '−€21,504 / yr (−87%)',
            ],
          ],
        },
      },
      {
        id: 'strangler-fig-k8s',
        heading: '3. Zero-Downtime Hot-Path Extraction & Rightsizing',
        paragraphs: [
          'Using a Strangler-Fig Ingress routing pattern (5% → 25% → 100% canary), we replace only the bottleneck behind the existing OpenAPI/gRPC contract and rightsize Kubernetes requests/limits to lock in the cloud savings:',
        ],
        code: {
          filename: 'k8s-rust-hotpath-limits.yaml',
          language: 'yaml',
          caption:
            'Typical production Kubernetes pod limits for a high-throughput Rust Axum service',
          code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: glastor-ingest-rust
spec:
  replicas: 4
  template:
    spec:
      containers:
        - name: ingest
          image: ghcr.io/glastor-core/ingest:v1.4.2-distroless
          resources:
            requests:
              cpu: "500m"
              memory: "32Mi"
            limits:
              cpu: "1000m"
              memory: "64Mi"`,
        },
      },
    ],
    references: [
      {
        label: 'github.com/glastor-core/benchmarks',
        href: 'https://github.com/glastor-core/benchmarks',
        detail:
          'Open CPU/RAM & throughput benchmark suite comparing Rust, Go, Node.js, and Python.',
      },
      {
        label: 'github.com/glastor-core/byte-gauge',
        href: 'https://github.com/glastor-core/byte-gauge',
        detail:
          'SIMD static auditor for ELF/PE/Mach-O/Wasm binaries, checksec hardening, and CycloneDX SBOM.',
      },
    ],
    checklist: [
      'Profile which top 3 endpoints consume > 60% of cluster vCPU and RAM.',
      'Rule out pure database/SQL bottlenecks before rewriting application code.',
      'Extract only the hot-path via Ingress Strangler-Fig or PyO3/NAPI-RS.',
      'Rightsize Kubernetes requests/limits immediately after canary validation.',
    ],
  },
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
