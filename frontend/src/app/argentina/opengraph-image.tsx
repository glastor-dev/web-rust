import { OG_CONTENT_TYPE, OG_SIZE, renderGlastorOgCard } from '@/lib/ogCard';

export const alt = 'Glastor Argentina | Consultora Rust, Latencia p99 & Ley 25.326';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderGlastorOgCard({
    badge: 'ARGENTINA · BUENOS AIRES (ART)',
    title: 'Consultoría Backend en Rust para Empresas en Argentina',
    subtitle:
      'Fintech de baja latencia, recorte de costes cloud en USD y cumplimiento Ley 25.326 (DNI / CUIT-CUIL) con pii-veil.',
    metrics: [
      { label: 'Latencia p99', value: '1.8 ms' },
      { label: 'Ley 25.326 DLP', value: '165 µs' },
      { label: 'Cotización', value: 'ARS / EUR' },
    ],
    footerRight: 'glastor.es/argentina',
  });
}
