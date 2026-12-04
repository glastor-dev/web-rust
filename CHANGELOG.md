# Changelog

<p align="center">
  <img src="https://img.shields.io/badge/Format-Keep%20a%20Changelog-blue.svg" alt="Keep a Changelog">
  <img src="https://img.shields.io/badge/Versioning-SemVer%202.0.0-green.svg" alt="Semantic Versioning">
  <img src="https://img.shields.io/badge/Status-Maintained-success.svg" alt="Maintenance Status">
</p>

---

## Acerca de este Changelog

Todos los cambios notables en la **Plataforma Web GLASTOR (React + Rust)** son documentados en este archivo.

Este proyecto se adhiere a:

- **Formato:** [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/)
- **Versionado:** [Semantic Versioning](https://semver.org/spec/v2.0.0.html)

### Categorías de Cambios

- **Added** - Nuevas características o funcionalidades
- **Changed** - Cambios en funcionalidades existentes
- **Deprecated** - Características que serán eliminadas en el futuro
- **Removed** - Características eliminadas en esta versión
- **Fixed** - Correcciones de errores
- **Security** - Correcciones de vulnerabilidades de seguridad

---

## [Unreleased]

### Added
- **Landing Internacional (`/en`):** Versión ejecutiva en inglés con `hreflang` (`es`/`en`/`x-default`), selector `ES / EN` en `Header.tsx` y entrada en `sitemap.ts`.
- **Feed RSS 2.0 / Atom (`/rss.xml`):** Distribución estática de los 7 RFDs (`RFD-001`..`RFD-007`) con enlace `<link rel="alternate">` en `layout.tsx`.
- **Playground Interactivo `pii-veil` (`PiiVeilPlayground.tsx`):** Sandbox local en navegador (0% red) en Home, `/proyectos` y `/en` con anonimización reversible en microsegundos y vault de tokens.
- **Auditoría Rust & Latencia en 5 Días (`RustAuditOfferSection.tsx`):** Oferta B2B de entrada cerrada (€2.500 fijo) + CTA directo de Discovery 20 min en Cal.com.
- **Manifiesto del Fundador (`FounderManifestoSection.tsx`):** Bloque en primera persona en Home y `/en`, protagonismo en posición #2 de `/nosotros` y bio actualizada vinculada a `@glastor-core`.

### Changed
- **Hardening & Seguridad:** `poweredByHeader: false` en `next.config.ts`, HSTS 12 meses (`max-age=31536000`) en Cloudflare, `overrides` de seguridad en `frontend/package.json` (`cross-spawn`, `dompurify`, `vite`), consolidación en `bun.lock` único (eliminando `pnpm-lock.yaml` duplicado) y actualización completa de `public/llms.txt`.
- **Archivo de Tienda Legacy (`archive/store-v1`):** Rutas `/tienda`, `/checkout`, `/cuenta` y `/glastor-sys-admin` archivadas en la rama `archive/ecommerce-store` y tag `archive/store-v1`, dejando `master` 100% estático (22/22 rutas SSG) mientras se conservan intactos `/arrepentimiento` y `DATAWEB` de AFIP.

### Fixed
- **Marquee `TrustBar.tsx`:** Envuelto `<img>` en contenedor `shrink-0` fijo para eliminar el solapamiento con `<Sparkles />` en responsive (`/servicios`).
- **Coherencia de Sede & Footer:** Corregida sede a `Madrid, España · Remoto Global` en `WhyGlastorSection.tsx` y eliminado el sello decorativo `ISO 27001` en `FooterSocial.tsx`.

---

## [1.1.0] - 2026-11-28

**Nombre del Release:** "Arquitectura Dual-Core, RFDs Técnicos, Crates.io, Cotizador EUR/ARS & Lighthouse 100"
**Tipo de Release:** Minor Production Release

### Added

- **Biblioteca de RFDs Técnicos (`/recursos/[slug]`):** 6 artículos técnicos reales generados estáticamente (SSG con `generateStaticParams`, `generateMetadata`, JSON-LD `TechArticle`, índice sticky, diagramas de arquitectura y visor de código copiable `CodeBlockCard`):
  - `RFD-001`: Gestión de memoria en Rust en microservicios críticos.
  - `RFD-002`: Imágenes Docker de 15MB con `cargo-chef` y `distroless`.
  - `RFD-003`: Orquestación Zero-Downtime en Kubernetes con `with_graceful_shutdown`.
  - `RFD-004`: Optimización de SQLx y PostgreSQL para 100k RPS.
  - `RFD-005`: WebSockets a escala masiva con Tokio + Axum.
  - `RFD-006`: Migración de Oracle/ERP Legacy con patrón *Strangler Fig* y tráfico sombra.
- **Integración Oficial con `crates.io` y Benchmarks Reproducibles:**
  - Enlaces directos y badges verificables a [`hyper64`](https://crates.io/crates/hyper64), [`byte-gauge`](https://crates.io/crates/byte-gauge) y [`glastor-aria-core`](https://crates.io/crates/glastor-aria-core) en Home y `/proyectos`.
  - Enlace al harness público reproducible [`glastor-core/benchmarks`](https://github.com/glastor-core/benchmarks) (`k6`, `wrk`, Docker Compose) desde `RustBenchmarksSection`.
- **Cotización EUR → ARS en Vivo (`/arquitectura`):** Hook static-first `useEurToArsRate` consultando Euro Oficial (venta) vía DolarAPI con fallback a Bluelytics y caché de 30 min en React Query + `localStorage`, reflejado en tarjetas (`ModuleGrid`), carrito (`EstimatorCart`) y PDF descargable (`SOWTemplate`).
- **Pruebas Técnicas Reproducibles en `/proyectos`:** Nuevo componente `CaseStudyTechnicalProof` con comandos copiables (`cargo add`, `cargo install`, `run-all.sh`) y salidas de verificación estructuradas.
- **Versionado Automático SemVer + Git SHA:** `next.config.ts` compone `NEXT_PUBLIC_APP_VERSION` automáticamente (`v.1.1.0+<sha>`) desde `package.json` + `GITHUB_SHA` / `git rev-parse --short HEAD`.
- **Auditoría de Huérfanos Automatizada:** Nuevo script `frontend/scripts/check-orphans.mjs` (`bun run check:orphans`) integrado en CI/CD.

### Changed

- **Navbar Híbrido Brutalista Responsive (`Header.tsx`):** Breakpoint de escritorio elevado a `xl` (1280px+) para evitar colisiones en tablets, scroll-lock nativo, soporte para tecla `Escape`, panel móvil HUD con índices `01.-05.` y marca **`GLASTOR®`** alineada a la altura de la `R`.
- **Hero & Orbe 3D (`HeroSection.tsx`):** Flujo vertical `flex-col justify-between` con `ClientMarquee` en flujo normal (evitando superposición con el Orbe en tablet/móvil), pintado instantáneo del `<h1>` LCP y carga diferida de `DataOrb` vía `next/dynamic({ ssr: false })`.
- **Sistema de Iconos Unificado (`Icon.tsx`):** Migrados los 37 archivos de `frontend/src` (incluyendo `ArchitectureDiagram.tsx`, que antes usaba `import * as HugeIcons`) a **Google Material Symbols Outlined** con subsetting alfabético `&icon_names=...` en `layout.tsx` + `GithubIcon` vectorial (`thesvg.org`), logrando **0 dependencias npm de iconos** (`lucide-react` y `hugeicons-react` eliminados de `frontend/package.json`).
- **Footer B2B y CTAs (`FooterCTA.tsx`, `FooterBottom.tsx`, `FinalCTA.tsx`):** Eliminado botón duplicado en footer, refinado el tamaño de los CTAs a `h-12` sin `animate-pulse` y unificada la facturación B2B (`EUR / ARS B2B`, `SEPA · SWIFT`, `Factura A / E`).
- **Liderazgo Directo (`/nosotros`):** `TeamSection` adaptado a formato horizontal *Founder Spotlight* centrado en el fundador real (**Andres A. Cardoso**).
- **Linter & CI/CD:** `npm run lint` migrado de `next lint` a `oxlint -A react/only-export-components --deny-warnings src`, `.husky/pre-commit` actualizado para Husky v10, y `.github/workflows/deploy.yml` actualizado con quality gate (`lint`, `test`, `check:orphans`) y contenedor `node:22-alpine`.
- **GEO (`public/llms.txt`) y Sitemap (`sitemap.ts`):** Actualizados con `https://glastor.es`, los 6 RFDs, los crates en `crates.io` y contacto unificado `founder@glastor.es`.

### Removed

- Eliminado `SplashScreen.tsx` (bloqueo de 3.3s en primera visita) y duplicación de `NoiseOverlay` en `ClientLayout.tsx`.
- Eliminada textura externa `transparenttextures.com` de `layout.tsx` (0 dependencias externas de fondo).
- Eliminados perfiles ficticios en `/nosotros` (*Elena Silva*, *David Torres*) y citas anónimas en `/proyectos` (`CaseStudyTestimonial.tsx`).
- Eliminados **38 componentes huérfanos**, **26 logos/iconos sin uso** en `public/` y el archivo duplicado `public/robots.txt`.
- Desactivadas llamadas legacy `500` al backend antiguo (`/api/analytics/*`, `/api/modules`, `/api/sow/send`) dejando el sitio 100% *static-first*.

### Fixed

- **PDF SOW + Tailwind CSS v4 (`SOWTemplate.tsx`, `arquitectura/page.tsx`):** Resuelto el error `Attempting to parse an unsupported color function "oklab"` de `html2canvas` aislando el template PDF con estilos inline `#hex`/`rgba()` y limpiando hojas de estilo en `onclone`.
- **Totales en `€0` al recargar `/arquitectura` (`configuratorStore.ts`):** Extraído `calculateTotals()` para recalcular precios, descuentos y semanas automáticamente al hidratar desde `localStorage`.
- **SEO `<title>` duplicados (`| Glastor | Glastor`):** Corregidos en 9 páginas/layouts y resuelto el conflicto HTTP `500` de `/robots.txt`.
- **Lighthouse 100/100 en Home, `/servicios` y `/arquitectura`:** Corregidos contrastes WCAG AAA (`text-zinc-400`), jerarquía de encabezados (`heading-order`), `aria-hidden="true"` en borrador PDF, `id`/`name`/`aria-label` en sliders e inputs y dimensiones explícitas en `<img>`.
- **Enlace de Recursos (`/recursos`):** Vinculada la tarjeta *"Hablar con un ingeniero"* a `mailto:founder@glastor.es`.

### Security

- Habilitadas cabeceras HTTP de seguridad globales en `next.config.ts` (`Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) y `ignoreBuildErrors: false`.
- Reparado `.gitignore` en UTF-8 protegiendo `.env`, `deploy_frontend.ps1`, `*.tar.gz` y `*.tsbuildinfo`.
- Activada protección de rama `master` en GitHub (`allow_force_pushes: false`, `allow_deletions: false`, `required_conversation_resolution: true`).

---

## [1.0.0] - 2026-07-05

**Nombre del Release:** "Fundación de Arquitectura y Diseño Awwwards"
**Tipo de Release:** Major Stable Release

### 🎉 Highlights del Release

Versión inicial de producción para el ecosistema completo de la agencia GLASTOR. Establece la arquitectura base del Frontend (Next.js 16, React 19, Tailwind v4, Framer Motion) y las bases del Backend de ultra alto rendimiento en Rust.

### ✨ Added

#### Core Frontend & Estética

- **Motor de Renderizado:** Integración completa de React 19 con Next.js (App Router) para builds ultra-rápidos y SSR/SSG.
- **Diseño Premium (Brutalismo Tecnológico):**
  - Implementación de paleta cromática restringida (`#050505` base, `#00ff66` acento).
  - Tipografía responsiva fluida (Clamp) usando Inter y clases monoespaciadas.
- **Cinemática y Micro-interacciones:**
  - Sistema de _Smooth Scrolling_ con Lenis.
  - Animaciones inerciales, _MaskedReveals_, y transiciones avanzadas mediante Framer Motion.
- **Componentes Estructurales:**
  - `Header` interactivo con efecto de glassmorphism y botón CTA hacia WhatsApp.
  - `Footer` con métodos de pago oficiales (Visa, Mastercard, Tether, Bitcoin) enlazados.
  - Enlace oficial a Data Fiscal AFIP implementado con normativas visuales.
- **Secciones de Negocio:**
  - "Configurador B2B" dinámico para estimación de presupuestos modulares.
  - Integración nativa con Cal.com para agenda de auditorías mediante enlaces HTML puros.
  - "Founders Section" y "Anti-Timeline" para reforzar el storytelling corporativo.

#### SEO Técnico y Accesibilidad (WCAG AAA)

- Inyección de etiquetas `robots.txt` y `sitemap.xml` dinámicos.
- Marcado Schema.org (JSON-LD) para metadatos empresariales.
- Etiquetas Meta Fallback y OpenGraph en `index.html`.
- Contraste visual garantizado superior a 7:1 y anillos de foco de teclado adaptables.

#### Infraestructura y Configuración de Herramientas

- **Linter & Formatter:** Biome (para reemplazo de Prettier/ESLint) y Oxlint configurados.
- **Gestión de dependencias:** Configuración base usando Bun.
- **Monorepo Structure:** Estructura unificada para `/frontend` (React) y `/backend` (Rust).

### 🐛 Fixed

- Resolución de conflictos en hooks de React detectados por Oxlint.
- Refactorización de tipos `any` en TypeScript (`icon: string`) en `PretextMasonryGrid`.
- Redirección forzada nativa para botones de Cal.com evadiendo bloqueadores de anuncios (AdBlockers).
- Limpieza de sub-repositorios anidados en la estructura git inicial (`backend/.git`).

### 🔒 Security

- Reubicación de archivos de variables de entorno `.env` en el `.gitignore`.
- Botones de pagos y enlaces legales ejecutados con atributos `rel="noopener noreferrer"`.
- Cumplimiento de enlace ISO 27001 visual en pie de página.

---

## Enlaces & Recursos

- 📖 [README.md](README.md) - Documentación Principal
- 🛠️ [DESIGN_RULES.md](../DESIGN_RULES.md) - Reglas de Diseño y Arquitectura
