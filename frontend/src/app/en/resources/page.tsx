import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Clock, Terminal } from '@/components/ui/Icon';
import { EN_TECH_ARTICLES } from '@/data/articles.en.data';

export const metadata: Metadata = {
  title: {
    absolute: 'Rust Systems Engineering RFDs & Benchmarks | Glastor',
  },
  description:
    'Production Rust RFD papers by Glastor: 165 µs LLM PII redaction, zero-downtime migrations, and 15 MB distroless Docker builds.',
  alternates: {
    canonical: 'https://glastor.es/en/resources',
    languages: {
      en: 'https://glastor.es/en/resources',
      es: 'https://glastor.es/recursos',
      'x-default': 'https://glastor.es/recursos',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Glastor',
    url: 'https://glastor.es/en/resources',
    title: 'Rust Systems Engineering RFDs | Glastor',
    description:
      'Reproducible benchmarks and production architecture guides for Rust backends, AI privacy, and DevSecOps.',
    images: [
      { url: '/images/glastor-logo.webp', width: 1200, height: 630, alt: 'Glastor Rust RFDs' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rust Systems Engineering RFDs | Glastor',
    description:
      'Production Rust RFDs: 165 µs LLM PII redaction, zero-downtime migrations, and 15 MB distroless Docker.',
    images: ['/images/glastor-logo.webp'],
  },
};

export default function EnglishResourcesPage() {
  return (
    <div
      lang="en"
      className="min-h-screen bg-[#050505] text-white pt-36 pb-24 px-6 md:px-12 selection:bg-brand selection:text-black"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 border-b border-white/10 pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/30 text-brand font-mono text-[11px] tracking-widest uppercase mb-5">
            <Terminal className="w-3.5 h-3.5" />
            <span>ENGINEERING RFDs · ENGLISH EDITION</span>
          </div>
          <h1 className="text-[clamp(2.25rem,5.5vw,4.25rem)] font-black tracking-tighter uppercase leading-[0.9] text-white mb-5">
            Production Rust <span className="text-brand">RFDs &amp; Benchmarks.</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed">
            No fluff, no generic tutorials. Every RFD documents production architecture,
            reproducible Criterion benchmarks, and measurable FinOps outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EN_TECH_ARTICLES.map((article) => (
            <Link
              key={article.id}
              href={`/en/resources/${article.id}`}
              className="group border border-white/10 bg-[#080808] p-6 flex flex-col justify-between gap-6 hover:border-brand/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-brand font-bold">{article.rfdId}</span>
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-black text-white group-hover:text-brand transition-colors leading-snug mb-3">
                  {article.title}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">{article.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-zinc-300 group-hover:text-brand">
                <span>Read RFD</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest">
          <Link href="/en" className="text-zinc-400 hover:text-brand transition-colors">
            ← Back to Glastor English
          </Link>
          <Link href="/recursos" className="text-zinc-400 hover:text-brand transition-colors">
            Ver los 7 RFDs completos en Español →
          </Link>
        </div>
      </div>
    </div>
  );
}
