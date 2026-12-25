import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Cpu,
  ShieldAlert,
  Sparkles,
  Terminal,
} from '@/components/ui/Icon';
import type { ArticleCallout } from '@/data/articles.data';
import { EN_TECH_ARTICLES, getEnglishArticleBySlug } from '@/data/articles.en.data';
import { CodeBlockCard } from '@/components/ui/CodeBlockCard';

interface EnglishArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EN_TECH_ARTICLES.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({ params }: EnglishArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getEnglishArticleBySlug(slug);
  if (!article) return { title: 'RFD Not Found' };

  return {
    title: `${article.title} (${article.rfdId})`,
    description: article.subtitle,
    alternates: {
      canonical: `https://glastor.es/en/resources/${article.id}`,
      languages: {
        en: `https://glastor.es/en/resources/${article.id}`,
        es: `https://glastor.es/recursos/${article.esSlug}`,
        'x-default': `https://glastor.es/recursos/${article.esSlug}`,
      },
    },
    openGraph: {
      title: article.title,
      description: article.subtitle,
      type: 'article',
      locale: 'en_US',
      siteName: 'Glastor',
      publishedTime: article.isoDate,
      url: `https://glastor.es/en/resources/${article.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.rfdId}: ${article.title}`,
      description: article.subtitle,
    },
  };
}

function CalloutBox({ callout }: { callout: ArticleCallout }) {
  const styles = {
    warning: {
      border: 'border-amber-400/40 bg-amber-500/5',
      badge: 'text-amber-300',
      Icon: ShieldAlert,
    },
    benchmark: {
      border: 'border-brand/40 bg-brand/5',
      badge: 'text-brand',
      Icon: Sparkles,
    },
    architecture: {
      border: 'border-white/20 bg-white/[0.03]',
      badge: 'text-brand',
      Icon: Cpu,
    },
  }[callout.type];

  const Icon = styles.Icon;

  return (
    <div className={`my-8 border p-5 sm:p-6 ${styles.border}`}>
      <div
        className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest mb-2 ${styles.badge}`}
      >
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{callout.title}</span>
      </div>
      <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">{callout.body}</p>
    </div>
  );
}

export default async function EnglishArticleDetailPage({ params }: EnglishArticlePageProps) {
  const { slug } = await params;
  const article = getEnglishArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.subtitle,
    datePublished: article.isoDate,
    inLanguage: 'en',
    url: `https://glastor.es/en/resources/${article.id}`,
    author: {
      '@type': 'Person',
      name: article.author.name,
      url: 'https://glastor.es/nosotros',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Glastor',
      url: 'https://glastor.es',
    },
    proficiencyLevel: 'Expert',
  };

  return (
    <div
      lang="en"
      className="min-h-screen bg-[#050505] text-white pt-32 pb-24 px-6 md:px-12 selection:bg-brand selection:text-black"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 font-mono text-xs uppercase tracking-widest">
          <Link
            href="/en/resources"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All English RFDs</span>
          </Link>
          <Link
            href={`/recursos/${article.esSlug}`}
            className="text-zinc-400 hover:text-brand transition-colors"
          >
            Leer en Español →
          </Link>
        </div>

        <header className="border-b border-white/10 pb-10 mb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest mb-5">
            <span className="px-2.5 py-1 bg-brand/10 border border-brand/30 text-brand font-bold">
              {article.rfdId}
            </span>
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-brand" />
              {article.toolchain}
            </span>
            <span className="text-zinc-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-black tracking-tighter leading-[1.02] text-white mb-5">
            {article.title}
          </h1>
          <p className="text-zinc-300 text-lg leading-relaxed mb-8">{article.subtitle}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {article.metrics.map((m) => (
              <div key={m.label} className="border border-white/10 bg-[#080808] p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
                  {m.label}
                </p>
                <p className="text-2xl font-black font-display text-brand">{m.value}</p>
                <p className="text-xs text-zinc-400 mt-1">{m.detail}</p>
              </div>
            ))}
          </div>
        </header>

        <div className="space-y-12">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {section.heading}
              </h2>

              {section.paragraphs.map((p) => (
                <p key={p} className="text-zinc-300 text-base leading-relaxed">
                  {p}
                </p>
              ))}

              {section.callout && <CalloutBox callout={section.callout} />}

              {section.diagram && (
                <div className="border border-white/10 bg-[#080808] p-6 space-y-4">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-brand">
                      {section.diagram.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">{section.diagram.subtitle}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {section.diagram.nodes.map((node) => (
                      <div
                        key={node.step}
                        className={`p-3.5 border ${
                          node.highlight
                            ? 'border-brand/50 bg-brand/5'
                            : 'border-white/10 bg-[#050505]'
                        }`}
                      >
                        <span className="font-mono text-[10px] text-brand">{node.step}</span>
                        <p className="font-bold text-sm text-white mt-1">{node.label}</p>
                        <p className="text-xs text-zinc-400 mt-1">{node.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {section.table && (
                <div className="my-6 border border-white/10 bg-[#090909] overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <caption className="px-5 py-3 text-left font-mono text-[11px] uppercase tracking-widest text-brand border-b border-white/10 bg-[#0a0a0a]">
                      {section.table.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.02]">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-zinc-300 font-semibold whitespace-nowrap"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-xs sm:text-sm font-mono">
                      {section.table.rows.map((row, rowIdx) => (
                        <tr
                          key={`${section.id}-row-${rowIdx}`}
                          className="hover:bg-white/[0.02] transition-colors"
                        >
                          {row.map((cell, cellIdx) => (
                            <td
                              key={`${section.id}-cell-${rowIdx}-${cellIdx}`}
                              className={`px-4 py-3 ${
                                cellIdx === 0
                                  ? 'text-white font-semibold'
                                  : cell.includes('Rust') ||
                                      cell.includes('µs') ||
                                      cell.includes('−') ||
                                      cell.startsWith('-')
                                    ? 'text-brand'
                                    : 'text-zinc-300'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.code && (
                <CodeBlockCard
                  filename={section.code.filename}
                  language={section.code.language}
                  code={section.code.code}
                  caption={section.code.caption}
                />
              )}
            </section>
          ))}
        </div>

        {article.references && article.references.length > 0 && (
          <section
            aria-label="Verifiable repositories and benchmarks"
            className="mt-14 border border-white/10 bg-[#0a0a0a] p-6 sm:p-8"
          >
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand block mb-2">
              // VERIFIABLE EVIDENCE (@GLASTOR-CORE)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-5">
              Open-Source Repositories & Reproducible Benchmarks
            </h2>
            <ul className="space-y-3">
              {article.references.map((ref) => (
                <li
                  key={ref.href}
                  className="border border-white/10 bg-[#050505] p-4 hover:border-brand/40 transition-colors"
                >
                  <a
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="font-mono text-xs sm:text-sm font-bold text-brand group-hover:underline">
                        {ref.label}
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-1">{ref.detail}</p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-400 group-hover:text-brand shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Production Checklist */}
        <section className="mt-14 border border-brand/30 bg-[#080808] p-6 sm:p-8">
          <h2 className="font-mono text-xs uppercase tracking-widest text-brand mb-4">
            // PRODUCTION DEPLOYMENT CHECKLIST
          </h2>
          <ul className="space-y-3">
            {article.checklist.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* B2B Conversion Footer */}
        <section className="mt-12 border border-white/10 bg-[#080808] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-brand mb-1.5">
              NEED THIS IN PRODUCTION?
            </p>
            <h3 className="text-xl font-black text-white">
              Start with a 5-Day Fixed-Price Rust &amp; Latency Audit (€2,500)
            </h3>
            <p className="text-sm text-zinc-400 mt-1">
              Direct work with the founder. Mutual NDA before day 1.
            </p>
          </div>
          <Link
            href="/en#auditoria-5-dias"
            className="inline-flex items-center gap-2 h-11 px-6 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors shrink-0"
          >
            <span>View 5-Day Audit</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </article>
    </div>
  );
}
