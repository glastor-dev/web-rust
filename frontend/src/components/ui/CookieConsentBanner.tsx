'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck } from '@/components/ui/Icon';

export const COOKIE_CONSENT_STORAGE_KEY = 'glastor_cookie_consent';
export const COOKIE_CONSENT_EVENT = 'glastor:consent-updated';

export type CookieConsentValue = 'essential' | 'analytics';

const COPY = {
  es: {
    badge: 'PRIVACIDAD · RGPD / AEPD',
    text: 'Usamos cookies estrictamente esenciales para el funcionamiento técnico. Solo activamos analítica agregada y diagnóstico de errores si lo autorizas.',
    policy: 'Política de Cookies',
    essentialBtn: 'Solo esenciales',
    acceptBtn: 'Aceptar analítica',
  },
  en: {
    badge: 'PRIVACY · GDPR',
    text: 'We use strictly essential cookies for core technical functionality. Aggregated analytics and error telemetry only load if you opt in.',
    policy: 'Cookie Policy',
    essentialBtn: 'Essential only',
    acceptBtn: 'Accept analytics',
  },
} as const;

export function CookieConsentBanner() {
  const pathname = usePathname();
  const isEn = pathname === '/en';
  const t = COPY[isEn ? 'en' : 'es'];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Storage unavailable in restricted browser context
    }
  }, []);

  const handleChoice = (choice: CookieConsentValue) => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, choice);
      window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    } catch {
      // Non-blocking
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label={t.badge}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 border border-white/15 bg-[#080808]/95 backdrop-blur-xl p-5 shadow-[0_16px_48px_rgba(0,0,0,0.85)]"
        >
          <div className="flex items-center gap-2 text-brand font-mono text-[10px] uppercase tracking-widest mb-2.5">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{t.badge}</span>
          </div>

          <p className="text-zinc-300 text-xs leading-relaxed mb-4">
            {t.text}{' '}
            <Link
              href="/legales#cookies"
              className="text-white underline decoration-brand underline-offset-4 hover:text-brand transition-colors"
            >
              {t.policy}
            </Link>
            .
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice('essential')}
              className="h-10 px-3 border border-white/20 bg-transparent text-zinc-200 hover:border-white hover:text-white font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t.essentialBtn}
            </button>
            <button
              type="button"
              onClick={() => handleChoice('analytics')}
              className="h-10 px-3 bg-brand text-black hover:bg-white font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t.acceptBtn}
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
