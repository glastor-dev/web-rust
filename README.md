<div align="center">
  <img src="https://img.shields.io/badge/Architecture-Next.js%2016%20%2B%20Rust-00ff66?style=for-the-badge" alt="Architecture" />
  <img src="https://img.shields.io/badge/Lighthouse-100%20A11y%20%7C%20SEO%20%7C%20BP-00ff66?style=for-the-badge" alt="Lighthouse 100" />
  <img src="https://img.shields.io/badge/Version-1.1.0-black?style=for-the-badge" alt="Version 1.1.0" />
  <img src="https://img.shields.io/badge/Status-Production-success?style=for-the-badge" alt="Status" />
</div>

<br />

<div align="center">
  <h1 align="center">GLASTOR® Web Platform</h1>
  <p align="center">
    <strong>Plataforma B2B de ingeniería de software en Rust y escaparate del ecosistema open-source <a href="https://github.com/glastor-core">@glastor-core</a>.</strong>
  </p>
</div>

---

## Arquitectura Dual-Core

Este monorepo impulsa **glastor.es**, combinando estética brutalista dark-tech con rigor técnico verificable en Rust:

1. **Frontend Static-First (`/frontend`)**: Next.js 16 (App Router + Turbopack), React 19, TypeScript estricto y Tailwind CSS v4. Pre-renderizado estático (SSG) para todas las rutas públicas y RFDs técnicos, con WebGL diferido (`next/dynamic`), *smooth scrolling* inercial (Lenis) y accesibilidad WCAG AAA (100/100 en Lighthouse).
2. **Ecosistema Open-Source (`@glastor-core`)**: Integración directa con crates reales publicados en `crates.io` y harness reproducible de benchmarks:
   - [`hyper64`](https://crates.io/crates/hyper64) — Motor Base64 SIMD `#![no_std]` (AVX-512 / ARM NEON, 10–25 GiB/s).
   - [`byte-gauge`](https://crates.io/crates/byte-gauge) — Auditor estático SIMD de binarios ELF/PE/Mach-O/Wasm (`checksec`, CycloneDX 1.5, SARIF).
   - [`glastor-aria-core`](https://crates.io/crates/glastor-aria-core) — Primitivas determinísticas WAI-ARIA 1.2 en Rust puro.
   - [`glastor-core/benchmarks`](https://github.com/glastor-core/benchmarks) — Harness reproducible (`k6` / `wrk` / Docker) comparando Rust (Axum), Go (Gin), Node.js (Fastify) y Python (FastAPI).
3. **Core Backend (`/backend`)**: Servicio en **Rust** (Tokio + PostgreSQL) reservado para operaciones backend/API cuando se habilitan.

---

## Funcionalidades Principales

- **RFDs y Deep-Dives Técnicos (`/recursos/[slug]` + `/rss.xml`):** 7 artículos técnicos SSG (`RFD-001` a `RFD-007`, incluyendo `pii-veil`) con feed RSS 2.0/Atom, código Rust real, diagramas de arquitectura, checklist de producción y JSON-LD `TechArticle`.
- **Playground Interactivo `pii-veil` en Vivo:** Sandbox 100% local en navegador (Home, `/proyectos` y `/en`) demostrando anonimización reversible de PII/secretos en microsegundos con vault de tokens.
- **Oferta de Entrada Cerrada (Auditoría Rust 5 Días):** Bloque de conversión B2B (€2.500 precio fijo + Discovery técnico de 20 min en Cal.com) y **Manifiesto del Fundador** en primera persona.
- **Landing Internacional (`/en`):** Versión ejecutiva en inglés con `hreflang` (`es` / `en` / `x-default`) y selector `ES / EN` en el header.
- **Configurador de Arquitectura B2B (`/arquitectura`):** Estimación modular interactiva en **EUR** con conversión en vivo a **Pesos Argentinos (ARS — Euro Oficial venta)** vía DolarAPI/Bluelytics + caché local, descuentos automáticos por bundle y exportación de **Statement of Work (SOW) en PDF**.
- **Casos de Éxito Verificables (`/proyectos`):** Pruebas técnicas reproducibles con comandos copiables (`cargo add`, `cargo install`, `run-all.sh`) y enlaces directos a `crates.io` y GitHub.
- **Calculadora de ROI (`/servicios`):** Comparativa interactiva de ahorro cloud y latencia Rust vs. Node.js.
- **Versionado Automático:** El footer inyecta automáticamente `v.<SemVer>+<git-sha>` en cada build y despliegue a DigitalOcean.
- **SEO & GEO (`llms.txt`):** `sitemap.xml` dinámico, `robots.ts`, `/rss.xml`, cabeceras de seguridad HTTP (`HSTS 1 año`, `X-Frame-Options`, `nosniff`, `Permissions-Policy`, sin `X-Powered-By`) y `public/llms.txt` actualizado para motores generativos.

---

## Stack Tecnológico

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript estricto
- **Bundler & Runtime:** Turbopack + Node.js 22 LTS / Bun
- **Estilos & Tipografía:** Tailwind CSS v4 + Familia oficial **Red Hat** (`Display`, `Text`, `Mono`)
- **Iconografía (0 deps npm):** Google Material Symbols Outlined (con subsetting `&icon_names=...`) + SVGs vectoriales de `thesvg.org` (`src/components/ui/Icon.tsx`)
- **Animación & 3D:** Motion + Lenis + React Three Fiber (WebGL diferido)
- **Calidad & Seguridad:** Oxlint (`--deny-warnings`), Biome, Vitest, Husky v10, `check:orphans`

---

## Desarrollo Local y Verificación

### Requisitos Previos
- [Node.js](https://nodejs.org/) (v22 LTS+) y [Bun](https://bun.sh/)
- [Rust](https://rustup.rs/) (opcional, solo para `/backend`)

### Comandos Frontend

```bash
cd frontend
bun install
bun run dev            # Servidor local en http://localhost:3000
bun run lint           # Oxlint (--deny-warnings) sobre todo src/
bun run test           # Tests unitarios con Vitest
bun run check:orphans  # Auditoría automática de componentes huérfanos
bun run build          # Build de producción (standalone SSG)
```

---

## Despliegue Automático (DigitalOcean)

Cada `push` a la rama protegida `master` dispara [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que ejecuta el quality gate completo (`lint`, `test`, `check:orphans`, `build`), empaqueta el build standalone sobre `node:22-alpine` y despliega en producción hacia **https://glastor.es**.

---

## Dirección de Arte

Paleta estricta `#050505` (fondo base) + `#00ff66` (Glastor Green), tipografía fluida `clamp()`, contraste WCAG AAA (`>= text-zinc-400`) y micro-interacciones respetando `prefers-reduced-motion`.

---

© 2010-2026 Andrés Antonio Cardoso — GLASTOR®. Todos los derechos reservados. Contacto directo: `founder@glastor.es`.
