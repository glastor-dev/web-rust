'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { captureClientException } from '@/providers/PostHogProvider';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    captureClientException(error, {
      area: 'app_error_boundary',
      digest: error.digest ?? 'unknown',
    });
  }, [error]);

  return (
    <main className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full border border-white/15 bg-zinc-950/90 p-8 md:p-10">
        <p className="text-xs font-mono uppercase tracking-widest text-brand mb-3">
          FAULT ISOLATION · RUNTIME RECOVERY
        </p>
        <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-[0.95] text-white mb-4">
          Interrupción inesperada en la vista.
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          Aislamos un error de ejecución en este módulo para evitar propagación. Puedes reintentar
          la carga o volver al inicio.
        </p>
        {error.digest && (
          <p className="text-xs font-mono text-zinc-400 border border-white/10 bg-black/60 px-3 py-2 mb-6">
            Digest: <span className="text-brand">{error.digest}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="h-12 px-6 bg-brand text-black hover:bg-white font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            Reintentar
          </button>
          <Link
            href="/"
            className="h-12 px-6 border border-white/20 text-white hover:border-brand hover:text-brand font-mono text-xs font-bold uppercase tracking-widest inline-flex items-center justify-center transition-colors"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
