import type { NextConfig } from 'next';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('./package.json', 'utf8'));

function resolveAppVersion(): string {
  const baseVersion: string = pkg.version || '1.0.0';
  const envSha = process.env.GITHUB_SHA || process.env.VERCEL_GIT_COMMIT_SHA;
  if (envSha) {
    return `${baseVersion}+${envSha.slice(0, 7)}`;
  }
  try {
    const sha = execSync('git rev-parse --short HEAD', {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    if (sha) {
      return `${baseVersion}+${sha}`;
    }
  } catch {
    // Fallback to base SemVer when git metadata is unavailable
  }
  return baseVersion;
}

function resolveBuildDate(): string {
  const formatted = new Intl.DateTimeFormat('es-ES', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date());
  return formatted.charAt(0).toUpperCase() + formatted.slice(1).replace(' de ', ' ');
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_APP_VERSION: resolveAppVersion(),
    NEXT_PUBLIC_BUILD_DATE: resolveBuildDate(),
  },
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    loader: 'custom',
    loaderFile: './src/lib/cloudinaryLoader.ts',
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 90, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'glastor.es',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tienda',
        destination: '/',
        permanent: true,
      },
      {
        source: '/tienda/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/checkout',
        destination: '/',
        permanent: true,
      },
      {
        source: '/checkout/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/cotizador',
        destination: '/arquitectura',
        permanent: true,
      },
      {
        source: '/cotizar',
        destination: '/arquitectura',
        permanent: true,
      },
      {
        source: '/contacto',
        destination: '/#contacto',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/recursos',
        permanent: true,
      },
      {
        source: '/blog/:slug',
        destination: '/recursos/:slug',
        permanent: true,
      },
      {
        source: '/cuenta',
        destination: '/',
        permanent: true,
      },
      {
        source: '/cuenta/:path*',
        destination: '/',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV !== 'production' ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com https://app.cal.com https://us-assets.i.posthog.com https://us.i.posthog.com https://static.cloudflareinsights.com`,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://res.cloudinary.com https://glastor.es https://img.shields.io",
              "connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com https://dolarapi.com https://api.bluelytics.com.ar https://app.cal.com https://challenges.cloudflare.com https://cloudflareinsights.com",
              'frame-src https://challenges.cloudflare.com https://app.cal.com https://cal.com',
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              'upgrade-insecure-requests',
            ].join('; '),
          },
        ],
      },
      {
        source: '/images/:all*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/favicon/:all*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async rewrites() {
    const isDev = process.env.NODE_ENV !== 'production';
    const backendProxy =
      process.env.BACKEND_URL || (isDev ? 'http://127.0.0.1:3001' : 'http://backend:3001');
    return [
      {
        source: '/api/:path*',
        destination: `${backendProxy}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
