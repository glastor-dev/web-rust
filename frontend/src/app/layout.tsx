import type { Metadata } from 'next';
import { Red_Hat_Text, Red_Hat_Display, Red_Hat_Mono } from 'next/font/google';
import '../index.css';
import { ClientLayout } from './ClientLayout';
import { SEO } from '@/components/SEO';

const redHatText = Red_Hat_Text({
  subsets: ['latin'],
  variable: '--font-red-hat-text',
  display: 'swap',
});

const redHatDisplay = Red_Hat_Display({
  subsets: ['latin'],
  variable: '--font-red-hat-display',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Glastor',
    default: 'Glastor | Consultora e Ingeniería de Software en Rust',
  },
  description:
    'Glastor: Consultora e ingeniería de software especializada en desarrollo backend en Rust, microservicios de alto rendimiento y arquitecturas críticas.',
  metadataBase: new URL('https://glastor.es'),
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: ['es_AR', 'en_US'],
    url: 'https://glastor.es',
    title: 'Glastor | Agencia de Ingeniería de Software en Rust',
    description:
      'Especialistas en backend en Rust, microservicios de ultrabaja latencia y sistemas escalables de misión crítica.',
    siteName: 'Glastor',
    images: [
      {
        url: '/images/glastor-logo.webp',
        width: 1200,
        height: 630,
        alt: 'Glastor Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Glastor | Ingeniería de Software en Rust',
    description:
      'Especialistas en backend en Rust, sistemas de misión crítica y microservicios de alta concurrencia.',
    images: ['/images/glastor-logo.webp'],
    creator: '@glastor_es',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

import { PremiumBackground } from '@/components/ui/PremiumBackground';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import { NonBlockingStylesheet } from '@/components/ui/NonBlockingStylesheet';

const MATERIAL_SYMBOLS_ICONS = [
  'add',
  'alt_route',
  'apartment',
  'arrow_back',
  'arrow_forward',
  'arrow_upward',
  'auto_awesome',
  'bar_chart',
  'bolt',
  'bookmark',
  'calculate',
  'calendar_today',
  'chat_bubble',
  'check',
  'check_circle',
  'chevron_right',
  'close',
  'cloud',
  'cloud_sync',
  'cloud_upload',
  'code',
  'content_copy',
  'database',
  'delete',
  'description',
  'dns',
  'edit',
  'expand_more',
  'favorite',
  'format_bold',
  'format_h1',
  'format_h2',
  'format_italic',
  'format_list_bulleted',
  'format_list_numbered',
  'format_quote',
  'gpp_maybe',
  'group',
  'hub',
  'image',
  'inventory_2',
  'layers',
  'local_fire_department',
  'local_shipping',
  'lock',
  'logout',
  'mail',
  'memory',
  'menu',
  'menu_book',
  'monitor',
  'monitoring',
  'north_east',
  'payments',
  'progress_activity',
  'public',
  'refresh',
  'remove',
  'rocket_launch',
  'save',
  'schedule',
  'search',
  'settings',
  'shield',
  'shopping_cart',
  'speed',
  'star',
  'star_half',
  'strikethrough_s',
  'swap_horiz',
  'terminal',
  'title',
  'trending_up',
  'verified_user',
  'warning',
].join(',');

const MATERIAL_SYMBOLS_URL = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=${MATERIAL_SYMBOLS_ICONS}&display=swap`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`dark ${redHatText.variable} ${redHatDisplay.variable} ${redHatMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="style" href={MATERIAL_SYMBOLS_URL} />
        <noscript>
          <link rel="stylesheet" href={MATERIAL_SYMBOLS_URL} />
        </noscript>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="GLASTOR® RFDs & Ingeniería Rust"
          href="https://glastor.es/rss.xml"
        />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <SEO />
      </head>
      <body className="bg-transparent min-h-screen text-white font-sans overflow-x-hidden selection:bg-brand selection:text-black relative">
        <NonBlockingStylesheet href={MATERIAL_SYMBOLS_URL} />
        <PremiumBackground baseColor="#050505" />
        <NoiseOverlay />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
