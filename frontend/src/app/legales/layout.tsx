import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aviso Legal y Políticas de Privacidad',
  description: 'Términos y condiciones, políticas de privacidad y aviso legal de Glastor.',
  alternates: {
    canonical: 'https://glastor.es/legales',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function LegalesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
