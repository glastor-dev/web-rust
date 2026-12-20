'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck } from '@/components/ui/Icon';

const COOKIE_CONSENT_STORAGE_KEY = 'glastor_cookie_consent';
export const COOKIE_CONSENT_EVENT = 'glastor:consent-updated';
const CONSENT_TTL_MS = 365 * 24 * 60 * 60 * 1000; // 12 meses (límite AEPD: máx. 24 meses)

export type CookieConsentValue = 'essential' | 'analytics';

interface StoredConsentRecord {
  choice: CookieConsentValue;
  updatedAt: string;
  expiresAt: number;
  version: number;
}

export function readCookieConsent(): CookieConsentValue | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;

    if (raw === 'essential' || raw === 'analytics') {
      return raw;
    }

    const parsed = JSON.parse(raw) as Partial<StoredConsentRecord>;
    if (
      (parsed.choice === 'essential' || parsed.choice === 'analytics') &&
      typeof parsed.expiresAt === 'number'
    ) {
      if (Date.now() < parsed.expiresAt) {
        return parsed.choice;
      }
      window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(choice: CookieConsentValue): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const record: StoredConsentRecord = {
      choice,
      updatedAt: new Date().toISOString(),
      expiresAt: Date.now() + CONSENT_TTL_MS,
      version: 1,
    };
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    return true;
  } catch {
    return false;
  }
}

const COPY = {
  es: {
    badge: 'PRIVACIDAD · RGPD / AEPD',
    text: 'GLASTOR® utiliza cookies técnicas esenciales y, solo si lo autorizas, analítica agregada y diagnóstico de errores con PostHog.',
    policy: 'Configurar / Política de Cookies',
    essentialBtn: 'Rechazar',
    acceptBtn: 'Aceptar analítica',
  },
  en: {
    badge: 'PRIVACY · GDPR',
    text: 'GLASTOR® uses strictly essential technical cookies and, only if you opt in, aggregated analytics and error telemetry via PostHog.',
    policy: 'Configure / Cookie Policy',
    essentialBtn: 'Reject',
    acceptBtn: 'Accept analytics',
  },
} as const;

export function CookieConsentBanner() {
  const pathname = usePathname();
  const isEn = pathname === '/en' || pathname.startsWith('/en/');
  const t = COPY[isEn ? 'en' : 'es'];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = readCookieConsent();
    if (!saved) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice: CookieConsentValue) => {
    saveCookieConsent(choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="false"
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
              className="h-10 px-3 bg-zinc-100 text-black hover:bg-brand font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t.essentialBtn}
            </button>
            <button
              type="button"
              onClick={() => handleChoice('analytics')}
              className="h-10 px-3 bg-zinc-100 text-black hover:bg-brand font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {t.acceptBtn}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
