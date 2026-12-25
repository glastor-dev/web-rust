import { OG_CONTENT_TYPE, OG_SIZE, renderGlastorOgCard } from '@/lib/ogCard';

export const alt = 'Glastor | Consultoría Rust, Latencia p99 & Ahorro Cloud';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderGlastorOgCard({
    badge: 'RUST SYSTEMS ENGINEERING',
    title: 'Desarrollo de Backend en Rust & Latencia Submilisegundo',
    subtitle:
      'Reducimos hasta un 76% tu factura cloud AWS/GCP, eliminamos picos p99 y blindamos LLMs con pii-veil.',
    metrics: [
      { label: 'Latencia p99 (Axum)', value: '1.8 ms' },
      { label: 'Ahorro Cloud', value: '-45% a -76%' },
      { label: 'DLP Reversible', value: '165 µs' },
    ],
  });
}
