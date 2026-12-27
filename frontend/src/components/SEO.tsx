export type SchemaType = 'Organization' | 'Product' | 'WebSite';

interface SEOProps {
  schemaType?: SchemaType;
  dynamicSchema?: Record<string, unknown>;
}

const SITE_URL = 'https://glastor.es';

const ENTITY_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Glastor',
      alternateName: ['GLASTOR®', 'Glastor Core', 'Glastor Labs', '@glastor-core'],
      description:
        'Consultora independiente de ingeniería de software en Rust y creadores del ecosistema open-source @glastor-core.',
      disambiguatingDescription:
        'Sitio oficial de GLASTOR® (glastor.es), boutique B2B de ingeniería de sistemas en Rust fundada por Andrés Antonio Cardoso en Buenos Aires, Argentina. Sin relación con Glasstor (cristalería/vidrio en Girona) ni con Glassdoor.',
      inLanguage: ['es', 'en'],
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Glastor',
      legalName: 'Andrés Antonio Cardoso — GLASTOR®',
      alternateName: ['GLASTOR®', 'Glastor Core', 'Glastor Labs', '@glastor-core'],
      slogan: 'Ingeniería de Sistemas en Rust, SIMD y Latencia Submilisegundo',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon/android-chrome-512x512.png`,
      },
      foundingDate: '2010',
      founder: { '@id': `${SITE_URL}/#founder` },
      description:
        'Boutique independiente de ingeniería de software B2B especializada en Rust, SIMD (hyper64), AI Privacy & MCP DLP (pii-veil), DevSecOps y sistemas distribuidos de latencia submilisegundo.',
      disambiguatingDescription:
        'GLASTOR® (glastor.es) es una consultora boutique de ingeniería backend en Rust, rendimiento p99, optimización cloud y seguridad de IA con sede en Buenos Aires, Argentina (operación remota global para Europa, EE.UU. y LATAM). Creadora de los crates open-source @glastor-core en GitHub y crates.io. No tiene relación con Glasstor (empresa de vidrio en Girona), Glassdoor ni videojuegos o festivales de nombre similar.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tristán Suárez',
        addressRegion: 'Buenos Aires',
        postalCode: '1806',
        addressCountry: 'AR',
      },
      areaServed: [
        { '@type': 'Country', name: 'Argentina' },
        { '@type': 'Country', name: 'Spain' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'Mexico' },
        { '@type': 'Country', name: 'Chile' },
        { '@type': 'Country', name: 'Colombia' },
        { '@type': 'Country', name: 'Uruguay' },
        { '@type': 'AdministrativeArea', name: 'European Union' },
      ],
      knowsAbout: [
        'Rust Programming Language',
        'Systems Engineering',
        'SIMD Vectorization',
        'AI Privacy & LLM DLP',
        'DevSecOps Supply Chain Security',
        'Distributed Systems',
        'PostgreSQL Optimization',
        'Reproducible p99 Latency Benchmarking',
        'Cloud FinOps & Compute Cost Reduction',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'founder@glastor.es',
        telephone: '+5491132578591',
        availableLanguage: ['Spanish', 'English'],
      },
      sameAs: [
        'https://github.com/glastor-core',
        'https://github.com/glastor-dev',
        'https://github.com/marketplace/actions/glastor-pii-veil-ultrafast-pii-secret-dlp-gatekeeper',
        'https://github.com/marketplace/actions/glastor-byte-gauge-rust-simd-binary-artifact-auditor',
        'https://github.com/marketplace/actions/glastor-specter-polyglot-ast-api-contract-semver-gatekeeper',
        'https://github.com/marketplace/actions/vortex-ast-predictive-ci-test-splitter',
        'https://github.com/marketplace/actions/nemesis-universal-security-hygiene-compliance-auditor',
        'https://crates.io/crates/pii-veil',
        'https://crates.io/crates/hyper64',
        'https://crates.io/crates/byte-gauge',
        'https://crates.io/crates/spec-stream',
        'https://crates.io/crates/specter-cli',
        'https://crates.io/crates/glastor-aria-core',
        'https://pii-veil.glastor.es',
        'https://specter.glastor.es',
        'https://www.youtube.com/@glastor-es',
        'https://wa.me/5491132578591',
        'https://www.instagram.com/glastorgroup/',
        'https://clutch.co/profile/glastor',
      ],
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: 'Andrés Antonio Cardoso',
      jobTitle: 'Founder & Principal Rust Systems Architect',
      url: `${SITE_URL}/nosotros`,
      worksFor: { '@id': `${SITE_URL}/#organization` },
      sameAs: ['https://github.com/glastor-dev', 'https://github.com/glastor-core'],
    },
    {
      '@type': 'SoftwareSourceCode',
      name: 'pii-veil',
      codeRepository: 'https://github.com/glastor-core/pii-veil',
      url: 'https://crates.io/crates/pii-veil',
      programmingLanguage: 'Rust',
      author: { '@id': `${SITE_URL}/#organization` },
      description:
        'Reversible PII and secret anonymizer in Rust (165 µs) for LLMs, MCP agents, and SSE streams.',
    },
    {
      '@type': 'SoftwareSourceCode',
      name: 'hyper64',
      codeRepository: 'https://github.com/glastor-core/hyper64',
      url: 'https://crates.io/crates/hyper64',
      programmingLanguage: 'Rust',
      author: { '@id': `${SITE_URL}/#organization` },
      description:
        'Zero-allocation #![no_std] SIMD Base64 engine in Rust (AVX-512 / AVX2 / ARM NEON).',
    },
    {
      '@type': 'SoftwareSourceCode',
      name: 'byte-gauge',
      codeRepository: 'https://github.com/glastor-core/byte-gauge',
      url: 'https://crates.io/crates/byte-gauge',
      programmingLanguage: 'Rust',
      author: { '@id': `${SITE_URL}/#organization` },
      description:
        'SIMD static security auditor for ELF, PE, Mach-O, and Wasm binaries with CycloneDX 1.5 and SARIF output.',
    },
  ],
};

export function SEO({ schemaType = 'Organization', dynamicSchema }: SEOProps) {
  const schema = dynamicSchema ?? (schemaType === 'Organization' ? ENTITY_GRAPH : null);

  if (!schema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
