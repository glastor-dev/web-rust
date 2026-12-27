import { OG_CONTENT_TYPE, OG_SIZE, renderGlastorOgCard } from '@/lib/ogCard';

export const alt = 'Glastor Open Source | @glastor-core Crates & GitHub Marketplace Actions';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderGlastorOgCard({
    badge: 'OPEN SOURCE · @GLASTOR-CORE',
    title: 'Crates en Rust & 5 GitHub Marketplace Verified Actions',
    subtitle:
      'Código abierto auditable bajo licencias MIT/Apache-2.0: pii-veil, hyper64, byte-gauge, specter-cli y benchmarks reproducibles.',
    metrics: [
      { label: 'Crates & Repos', value: '6+ OSS' },
      { label: 'GitHub Actions', value: '5 Verified' },
      { label: 'Licencia Core', value: 'MIT / Apache' },
    ],
    footerRight: 'glastor.es/open-source',
  });
}
