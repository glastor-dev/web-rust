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
- **HUD Rail & Command Palette (`Header.tsx`, `CommandPalette.tsx`):** Rediseño del header como HUD Rail compacto (`h-14`) con barra de progreso de lectura (`#00ff66`), píldora activa animada (`layoutId`), controles `h-9` unificados, objetivos táctiles WCAG `44×44px` en móvil y paleta de comandos bilingüe (`⌘K` / `Ctrl+K`) con navegación por teclado (`↑↓`/`↵`/`ESC`) y búsqueda instantánea sobre rutas, los 7 RFDs, crates `@glastor-core` y acciones rápidas.
- **Consentimiento de Cookies RGPD/AEPD (`CookieConsentBanner.tsx`):** Banner brutalista bilingüe en esquina inferior izquierda sin *dark patterns* (`Solo esenciales` y `Aceptar analítica` con igual peso visual + enlace a `/legales#cookies`), gating estricto de `PostHogProvider.tsx` bajo `glastor_cookie_consent === 'analytics'`.
- **Observabilidad de Errores Opt-In (`PostHogProvider.tsx`):** Habilitado PostHog Exception Autocapture (`capture_exceptions`) y helper `captureClientException()` conectado al generador PDF SOW (`/arquitectura`) y formulario de `/arrepentimiento`.
- **Landing Internacional (`/en`):** Versión ejecutiva en inglés con etiquetas contextuales en Header, `hreflang` (`es`/`en`/`x-default`), selector `ES / EN` y alternancias en `sitemap.ts`.
- **Feed RSS 2.0 / Atom (`/rss.xml`):** Distribución estática de los 7 RFDs (`RFD-001`..`RFD-007`) con enlace `<link rel="alternate">` en `layout.tsx` y cobertura de tests unitarios (`route.test.ts`).
- **Playground Interactivo `pii-veil` (`PiiVeilPlayground.tsx`, `piiVeilEngine.ts`):** Sandbox local en navegador (0% red) en Home, `/proyectos` y `/en` con anonimización reversible en microsegundos, vault de tokens y suite unitaria dedicada (`piiVeilEngine.test.ts`).
- **Auditoría Rust & Latencia en 5 Días (`RustAuditOfferSection.tsx`):** Oferta B2B de entrada cerrada (€2.500 fijo) + CTA directo de Discovery 20 min en Cal.com.
- **Manifiesto del Fundador & Testimonios B2B (`FounderManifestoSection.tsx`, `ClientTestimonialsSection.tsx`):** Bloque en primera persona en Home, `/en` y posición #2 de `/nosotros`, junto a sección bilingüe de testimonios verificables.
- **Versión y Fecha Automática en `/legales`:** Inyección en build-time de `NEXT_PUBLIC_BUILD_DATE` (`resolveBuildDate()` en `next.config.ts`) junto a `NEXT_PUBLIC_APP_VERSION`, reemplazando la fecha fija `"Julio 2026"`.
- **Calidad, Dead-Code & Accesibilidad Automatizada:** Integración de `knip` (`frontend/knip.json`, `bun run check:deadcode`), `@axe-core/playwright` (`frontend/e2e/a11y.spec.ts`, `bun run test:a11y`), 6 nuevos tests unitarios (total 9/9 en Vitest) y `backend/deny.toml` (`cargo-deny`).
- **Healthcheck & Graceful Shutdown en Rust (`backend/src/main.rs`):** Endpoint `GET /api/health` y apagado ordenado (`with_graceful_shutdown` para `Ctrl+C` y `SIGTERM` + `db_pool.close().await`).

### Changed
- **Escaparate `@glastor-core` Expandible (`GlastorCoreEcosystemSection.tsx`):** Muestra inicialmente los 4 repos flagship en grilla simétrica 1×4 con botón `Ver ecosistema completo (+6 repos)` / `Mostrar menos`.
- **Home Optimizada para Conversión (`page.tsx`):** Reducida de 10 a 8 secciones de alto impacto (eliminando bloques redundantes `NavigationTeasersGrid` y `WhyGlastorSection`) y garantizando estrictamente un único `<h1>` por página.
- **SEO Técnico 10/10:** Añadidos `alternates.canonical` y `openGraph` dedicados en `/servicios`, `/proyectos`, `/arquitectura`, `/nosotros`, `/recursos` y `/recursos/[slug]`, además de `alternates.languages` (`es`/`en`) en `sitemap.ts` y actualización completa de `public/llms.txt`.
- **Docker & Build Rust de Producción (`backend/Dockerfile`, `backend/Cargo.toml`):** Migración a build multi-stage con `cargo-chef`, usuario *non-root* (`appuser`), features mínimos de `tokio` y perfil `[profile.release]` (`lto = "thin"`, `codegen-units = 1`, `strip = true`, `panic = "abort"`).
- **CI/CD Condicional y Endurecido (`.github/workflows/deploy.yml`):** Detección condicional de cambios en `backend/` para ejecutar `cargo clippy --all-targets -- -D warnings`, `cargo test` y `cargo-deny-action@v2`, junto a `check:deadcode` en frontend, `permissions: { contents: read }`, `concurrency`, `timeout-minutes: 20` y `persist-credentials: false`.
- **Archivo de Tienda Legacy (`archive/store-v1`):** Rutas `/tienda`, `/checkout`, `/cuenta` y `/glastor-sys-admin` archivadas en la rama `archive/ecommerce-store` y tag `archive/store-v1`, consolidación en `bun.lock` único y limpieza de 5 dependencias npm sin uso + `meilisearch-sdk` y 3 binarios seed del backend, conservando intactos `/arrepentimiento` y `DATAWEB` de AFIP.

### Removed
- Eliminada ruta redundante `/home` y componentes redundantes `NavigationTeasersGrid.tsx` y `WhyGlastorSection.tsx`.
- Eliminadas 5 dependencias npm sin uso (`framer-motion`, `@calcom/embed-react`, `@chenglou/pretext`, `@radix-ui/react-avatar`, `@radix-ui/react-accordion`) y `meilisearch-sdk` en `backend`.

### Fixed
- **UX de Inputs y Notificaciones:** Restaurado `cursor: text !important` sobre `input, textarea, select, [contenteditable="true"]` en `index.css`; reemplazados los últimos 3 `alert()` nativos en `/arquitectura` y `/legales` por toasts de `sonner`; elevado contraste residual de etiquetas en `/legales` de `text-zinc-500` a `text-zinc-400`.
- **Marquee `TrustBar.tsx`:** Envuelto `<img>` en contenedor `shrink-0` fijo para eliminar el solapamiento con `<Sparkles />` en responsive (`/servicios`).
- **Coherencia de Sede & Footer:** Eliminado el sello decorativo `ISO 27001` en `FooterSocial.tsx` y unificada la sede `Madrid, España · Remoto Global`.

### Security
- **Hardening Frontend & Headers:** Añadida política `Content-Security-Policy` y `poweredByHeader: false` en `next.config.ts`, HSTS 12 meses (`max-age=31536000`) en Cloudflare, `overrides` de seguridad en `frontend/package.json` y **0/0 alertas Dependabot abiertas**.
- **Hardening Backend Rust (`auth.rs`, `customers.rs`, `forms.rs`, `main.rs`):** Eliminados secretos fallback hardcodeados (`JWT_SECRET`, `ADMIN_PASSWORD`), añadida comparación *constant-time* vía SHA-256 XOR y errores tipados (`AuthError` con `thiserror`), hashing `bcrypt` movido a `tokio::task::spawn_blocking`, escape HTML (`escape_html`) y sanitización de nombres de archivo/CR-LF (`sanitize_filename`) en correos Resend, timeouts explícitos en `reqwest` (10s / 5s connect) y CORS estricto limitado a localhost solo en desarrollo.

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

- [README.md](README.md) - Documentación Principal
- [.agents/AGENTS.md](.agents/AGENTS.md) - Reglas de Diseño y Arquitectura
