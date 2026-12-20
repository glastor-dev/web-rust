'use client';

import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Mail, MaterialIcon, ShieldCheck } from '@/components/ui/Icon';
import { trackEvent } from '@/providers/PostHogProvider';

interface AsyncTriageModalProps {
  open: boolean;
  onClose: () => void;
  lang?: 'es' | 'en';
  initialContext?: string;
}

const COPY = {
  es: {
    eyebrow: 'DIAGNÓSTICO TÉCNICO ASÍNCRONO · RESPUESTA EN 24H',
    title: 'Envíame tu caso sin agendar reunión',
    subtitle:
      'Completa 3 líneas técnicas y elige tu canal preferido (Gmail Web, WhatsApp directo o copiar plantilla). Respuesta directa del fundador bajo NDA.',
    closeLabel: 'Cerrar ventana de diagnóstico asíncrono',
    stackLabel: '1. Stack actual y tráfico pico (RPS)',
    stackPlaceholder: 'Ej: Node.js + PostgreSQL · 12.000 RPS pico en AWS EKS',
    painLabel: '2. Cuello de botella principal',
    painPlaceholder:
      'Ej: p99 > 180 ms, factura cloud alta, fuga PII hacia LLMs, migración legacy...',
    ndaLabel: '3. ¿Necesitas NDA firmado antes de compartir detalles?',
    ndaYes: 'Sí, envíame NDA primero',
    ndaNo: 'No hace falta todavía',
    gmailBtn: 'Abrir en Gmail Web',
    whatsappBtn: 'Enviar por WhatsApp',
    copyBtn: 'Copiar mensaje y correo',
    copiedBtn: 'Copiado (founder@glastor.es)',
    mailtoLabel: 'O abrir tu app de correo local (founder@glastor.es)',
  },
  en: {
    eyebrow: '24H ASYNC TECHNICAL TRIAGE · ZERO MEETINGS',
    title: 'Send Your Bottleneck Without Booking a Call',
    subtitle:
      'Fill in 3 quick technical lines and pick your preferred channel (Gmail Web, direct WhatsApp, or 1-click copy). Direct founder reply under mutual NDA.',
    closeLabel: 'Close async technical triage modal',
    stackLabel: '1. Current stack & peak traffic (RPS)',
    stackPlaceholder: 'e.g., Node.js + PostgreSQL · 12,000 peak RPS on AWS EKS',
    painLabel: '2. Primary bottleneck',
    painPlaceholder: 'e.g., p99 > 180 ms, high cloud bill, LLM PII leakage, legacy migration...',
    ndaLabel: '3. Do you need a mutual NDA before sharing details?',
    ndaYes: 'Yes, send mutual NDA first',
    ndaNo: 'Not needed yet',
    gmailBtn: 'Open in Gmail Web',
    whatsappBtn: 'Send via WhatsApp',
    copyBtn: 'Copy message & email',
    copiedBtn: 'Copied (founder@glastor.es)',
    mailtoLabel: 'Or open local mail app (founder@glastor.es)',
  },
} as const;

export function AsyncTriageModal({
  open,
  onClose,
  lang = 'es',
  initialContext = '',
}: AsyncTriageModalProps) {
  const t = COPY[lang];
  const [stack, setStack] = useState('');
  const [pain, setPain] = useState(initialContext);
  const [needsNda, setNeedsNda] = useState(true);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialContext) {
      setPain(initialContext);
    }
  }, [initialContext]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const { subject, body } = useMemo(() => {
    const subj =
      lang === 'es'
        ? 'Diagnóstico Técnico Asíncrono 24h (NDA) — Glastor'
        : '24h Async Technical Triage (NDA) — Glastor';
    const text =
      lang === 'es'
        ? `Hola Andrés,\n\nSolicito un diagnóstico técnico asíncrono en 24h:\n- Stack / tráfico pico: ${stack || '(a completar)'}\n- Cuello de botella: ${pain || '(a completar)'}\n- NDA previo: ${needsNda ? 'Sí' : 'No'}\n\nGracias.`
        : `Hi Andrés,\n\nRequesting a 24h async technical triage:\n- Stack / peak RPS: ${stack || '(to specify)'}\n- Primary bottleneck: ${pain || '(to specify)'}\n- Mutual NDA first: ${needsNda ? 'Yes' : 'No'}\n\nThanks.`;
    return { subject: subj, body: text };
  }, [lang, stack, pain, needsNda]);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=founder@glastor.es&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsappUrl = `https://wa.me/5491132578591?text=${encodeURIComponent(body)}`;
  const mailtoUrl = `mailto:founder@glastor.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `Para: founder@glastor.es\nAsunto: ${subject}\n\n${body}`,
      );
      setCopied(true);
      trackEvent('async_triage_channel_selected', { channel: 'copy', needs_nda: needsNda, lang });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="async-triage-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-brand/40 bg-[#050505] shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
          >
            {/* Header */}
            <div className="bg-[#080808] border-b border-white/10 p-5 sm:p-6 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-brand mb-1.5 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.eyebrow}</span>
                </p>
                <h3
                  id="async-triage-title"
                  className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white"
                >
                  {t.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1">{t.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeLabel}
                className="p-2 border border-white/15 text-zinc-300 hover:border-brand hover:text-brand transition-colors cursor-pointer shrink-0"
              >
                <MaterialIcon name="close" className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <label
                  htmlFor="triage-stack"
                  className="block font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2"
                >
                  {t.stackLabel}
                </label>
                <input
                  id="triage-stack"
                  type="text"
                  value={stack}
                  onChange={(e) => setStack(e.target.value)}
                  placeholder={t.stackPlaceholder}
                  className="w-full bg-[#0a0a0a] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-400 focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="triage-pain"
                  className="block font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2"
                >
                  {t.painLabel}
                </label>
                <textarea
                  id="triage-pain"
                  rows={3}
                  value={pain}
                  onChange={(e) => setPain(e.target.value)}
                  placeholder={t.painPlaceholder}
                  className="w-full bg-[#0a0a0a] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-400 focus:border-brand focus:outline-none resize-y"
                />
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                  {t.ndaLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setNeedsNda(true)}
                    aria-pressed={needsNda}
                    className={`p-3 border font-mono text-xs text-left transition-colors cursor-pointer ${
                      needsNda
                        ? 'border-brand bg-brand/10 text-brand font-bold'
                        : 'border-white/15 bg-[#0a0a0a] text-zinc-300 hover:border-white/30'
                    }`}
                  >
                    {t.ndaYes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNeedsNda(false)}
                    aria-pressed={!needsNda}
                    className={`p-3 border font-mono text-xs text-left transition-colors cursor-pointer ${
                      !needsNda
                        ? 'border-brand bg-brand/10 text-brand font-bold'
                        : 'border-white/15 bg-[#0a0a0a] text-zinc-300 hover:border-white/30'
                    }`}
                  >
                    {t.ndaNo}
                  </button>
                </div>
              </div>

              {/* Action Channels */}
              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('async_triage_channel_selected', {
                        channel: 'gmail',
                        needs_nda: needsNda,
                        lang,
                      })
                    }
                    className="h-12 px-4 bg-brand text-black hover:bg-white font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{t.gmailBtn}</span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('async_triage_channel_selected', {
                        channel: 'whatsapp',
                        needs_nda: needsNda,
                        lang,
                      })
                    }
                    className="h-12 px-4 border border-brand/50 bg-brand/10 text-brand hover:bg-brand hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <MaterialIcon name="chat_bubble" className="w-4 h-4 shrink-0" />
                    <span>{t.whatsappBtn}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full h-11 px-4 border border-white/15 bg-[#0a0a0a] text-white hover:border-brand hover:text-brand font-mono text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-brand shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" />
                  )}
                  <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                </button>

                <div className="text-center pt-1">
                  <a
                    href={mailtoUrl}
                    className="font-mono text-[11px] text-zinc-400 hover:text-brand underline underline-offset-4 transition-colors"
                  >
                    {t.mailtoLabel}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
