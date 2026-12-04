'use client';

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  GithubIcon,
  LockIcon,
  RefreshCwIcon,
  ShieldCheck,
  Terminal,
  Zap,
} from '@/components/ui/Icon';

interface PiiVeilPlaygroundProps {
  lang?: 'es' | 'en';
}

interface RedactionEntry {
  token: string;
  category: string;
  original: string;
}

const RULES: Array<{ category: string; regex: RegExp }> = [
  {
    category: 'API_KEY',
    regex:
      /\b(?:sk[-_](?:live|test|demo|proj)[-_][A-Za-z0-9_-]{10,}|glst_(?:live|test)_[A-Za-z0-9]{12,})\b/g,
  },
  {
    category: 'IBAN',
    regex: /\b[A-Z]{2}\d{2}(?:[\s-]?\d{4}){4,5}\b/g,
  },
  {
    category: 'CARD',
    regex: /\b(?:\d{4}[\s-]){3}\d{4}\b/g,
  },
  {
    category: 'EMAIL',
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  },
  {
    category: 'DNI',
    regex: /\b(?:\d{8}[A-HJ-NP-TV-Z]|[XYZ]\d{7}[A-HJ-NP-TV-Z])\b/g,
  },
  {
    category: 'PHONE',
    regex: /\+\d{1,3}[\s-]?\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}\b/g,
  },
];

function anonymizeReversible(input: string): {
  redacted: string;
  vault: RedactionEntry[];
  elapsedUs: number;
} {
  const start = typeof performance !== 'undefined' ? performance.now() : 0;
  const counters: Record<string, number> = {};
  const valueToToken = new Map<string, string>();
  const vault: RedactionEntry[] = [];

  let output = input;
  for (const rule of RULES) {
    output = output.replace(rule.regex, (match) => {
      const existing = valueToToken.get(match);
      if (existing) return existing;
      const next = (counters[rule.category] ?? 0) + 1;
      counters[rule.category] = next;
      const token = `[${rule.category}_${next}]`;
      valueToToken.set(match, token);
      vault.push({ token, category: rule.category, original: match });
      return token;
    });
  }

  const end = typeof performance !== 'undefined' ? performance.now() : 0;
  const elapsedUs = Math.max(12, Math.round((end - start) * 1000));
  return { redacted: output, vault, elapsedUs };
}

function restoreText(redacted: string, vault: RedactionEntry[]): string {
  let restored = redacted;
  for (const entry of vault) {
    restored = restored.replaceAll(entry.token, entry.original);
  }
  return restored;
}

const PRESETS = {
  es: [
    {
      label: 'Prompt Fintech',
      text: 'Transfiere €14.500 a Elena Ruiz (elena.ruiz@fintech-es.com, DNI 48291034K) al IBAN ES91 2100 0418 4502 0005 1332. Confirmar al +34 612 884 910.',
    },
    {
      label: 'Agente MCP / Secrets',
      text: 'Deploy fallido con token glst_live_9xK2mP7qR4sT8vW1 y clave sk_demo_98a7bc65de43fg21. Contactar a ops@glastor.es.',
    },
    {
      label: 'Soporte GDPR',
      text: 'Cliente reporta cobro duplicado en tarjeta 4532-8910-4412-9081 asociado a jorge.mendez@empresa.eu y NIE X7654321L.',
    },
  ],
  en: [
    {
      label: 'Fintech Prompt',
      text: 'Wire €14,500 to Elena Ruiz (elena.ruiz@fintech-eu.com, ID 48291034K) at IBAN ES91 2100 0418 4502 0005 1332. Confirm via +34 612 884 910.',
    },
    {
      label: 'MCP Agent / Secrets',
      text: 'Deploy failed using token glst_live_9xK2mP7qR4sT8vW1 and key sk_demo_98a7bc65de43fg21. Alert ops@glastor.es immediately.',
    },
    {
      label: 'GDPR Support',
      text: 'Customer reported duplicate charge on card 4532-8910-4412-9081 linked to jorge.mendez@enterprise.io and phone +44 20 7946 0958.',
    },
  ],
} as const;

const COPY = {
  es: {
    badge: 'PRUÉBALO EN VIVO · 0% RED · DETERMINÍSTICO',
    titlePrefix: 'No nos creas. Prueba ',
    titleAccent: 'pii-veil',
    titleSuffix: ' aquí.',
    subtitle:
      'Nuestro motor open-source en Rust anonimiza PII y secretos antes de enviar prompts a LLMs o agentes MCP, y restaura los tokens en vivo en el stream de vuelta. Pega cualquier texto sensible abajo:',
    inputLabel: 'ENTRADA (PROMPT / LOG CON DATOS SENSIBLES)',
    outputLabelRedacted: 'SALIDA SEGURA HACIA EL LLM (ANONIMIZADA)',
    outputLabelRestored: 'STREAM RESTAURADO PARA EL USUARIO FINAL',
    toggleRestore: 'Restaurar tokens',
    toggleRedact: 'Ver anonimizado',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    vaultTitle: 'VAULT REVERSIBLE EN MEMORIA',
    emptyVault:
      'Sin entidades sensibles detectadas. Prueba un preset o escribe un email, IBAN o API key.',
    entitiesLabel: 'entidades protegidas',
    localBadge: 'Ejecución 100% local en navegador',
    ctaWasm: 'Abrir Demo WASM completa',
    ctaGithub: 'Ver crate Rust en GitHub',
  },
  en: {
    badge: 'LIVE INTERACTIVE SANDBOX · 0% NETWORK · DETERMINISTIC',
    titlePrefix: 'Do not take our word. Try ',
    titleAccent: 'pii-veil',
    titleSuffix: ' live.',
    subtitle:
      'Our open-source Rust engine redacts PII and secrets before prompts hit external LLMs or MCP agents, then restores tokens live in the response stream. Paste any sensitive payload below:',
    inputLabel: 'INPUT (SENSITIVE PROMPT / LOG PAYLOAD)',
    outputLabelRedacted: 'SAFE LLM PAYLOAD (REVERSIBLY REDACTED)',
    outputLabelRestored: 'RESTORED OUTPUT STREAM FOR END USER',
    toggleRestore: 'Restore tokens',
    toggleRedact: 'Show redacted',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    vaultTitle: 'IN-MEMORY REVERSIBLE VAULT',
    emptyVault:
      'No sensitive entities detected. Pick a preset or enter an email, IBAN, or API key.',
    entitiesLabel: 'entities protected',
    localBadge: '100% local browser execution',
    ctaWasm: 'Open Full WASM Demo',
    ctaGithub: 'Inspect Rust Crate on GitHub',
  },
} as const;

export function PiiVeilPlayground({ lang = 'es' }: PiiVeilPlaygroundProps) {
  const t = COPY[lang];
  const presets = PRESETS[lang];
  const [input, setInput] = useState<string>(presets[0].text);
  const [showRestored, setShowRestored] = useState(false);
  const [copied, setCopied] = useState(false);

  const { redacted, vault, elapsedUs } = useMemo(() => anonymizeReversible(input), [input]);
  const displayedOutput = showRestored ? restoreText(redacted, vault) : redacted;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(displayedOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section
      id="pii-veil-playground"
      className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/30 text-brand font-mono text-[11px] tracking-widest uppercase mb-4">
              <Terminal className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-black tracking-tighter uppercase leading-[0.95] text-white mb-4">
              {t.titlePrefix}
              <span className="text-brand">{t.titleAccent}</span>
              {t.titleSuffix}
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://pii-veil.glastor.es"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{t.ctaWasm}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/glastor-core/pii-veil"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-zinc-300 hover:border-brand hover:text-brand font-mono text-xs uppercase tracking-widest transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>{t.ctaGithub}</span>
            </a>
          </div>
        </div>

        {/* Interactive Console */}
        <div className="border border-white/10 bg-[#080808]">
          {/* Preset Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-white/10 bg-[#050505]">
            <div className="flex flex-wrap items-center gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setInput(preset.text);
                    setShowRestored(false);
                  }}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                    input === preset.text
                      ? 'border-brand bg-brand/15 text-brand font-bold'
                      : 'border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1.5 text-brand">
                <ShieldCheck className="w-3.5 h-3.5" />
                {vault.length} {t.entitiesLabel}
              </span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="text-zinc-300">{elapsedUs} µs</span>
            </div>
          </div>

          {/* Split Input / Output */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Input */}
            <div className="p-5 flex flex-col gap-3">
              <label
                htmlFor="pii-veil-input"
                className="text-[11px] font-mono tracking-widest uppercase text-zinc-400"
              >
                {t.inputLabel}
              </label>
              <textarea
                id="pii-veil-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={4}
                spellCheck={false}
                className="w-full bg-[#050505] border border-white/10 focus:border-brand focus:outline-none p-4 font-mono text-xs md:text-sm text-zinc-200 leading-relaxed resize-none"
              />
            </div>

            {/* Output */}
            <div className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono tracking-widest uppercase text-brand flex items-center gap-1.5">
                  <LockIcon className="w-3.5 h-3.5" />
                  {showRestored ? t.outputLabelRestored : t.outputLabelRedacted}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRestored((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-brand/40 text-brand hover:bg-brand hover:text-black font-mono text-[10px] uppercase tracking-wider transition-colors"
                  >
                    <RefreshCwIcon className="w-3 h-3" />
                    <span>{showRestored ? t.toggleRedact : t.toggleRestore}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={t.copyBtn}
                    className="inline-flex items-center gap-1 px-2.5 py-1 border border-white/15 text-zinc-300 hover:border-white hover:text-white font-mono text-[10px] uppercase tracking-wider transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-brand" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copied ? t.copiedBtn : t.copyBtn}</span>
                  </button>
                </div>
              </div>

              <div className="w-full min-h-[118px] bg-[#050505] border border-brand/25 p-4 font-mono text-xs md:text-sm text-white leading-relaxed whitespace-pre-wrap break-words">
                {displayedOutput}
              </div>
            </div>
          </div>

          {/* Vault Table Footer */}
          <div className="px-5 py-4 border-t border-white/10 bg-[#050505] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mr-2">
                {t.vaultTitle}:
              </span>
              {vault.length > 0 ? (
                vault.map((entry) => (
                  <span
                    key={entry.token}
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-brand/30 bg-brand/5 font-mono text-[11px] text-brand"
                  >
                    {entry.token}
                  </span>
                ))
              ) : (
                <span className="text-xs font-mono text-zinc-400">{t.emptyVault}</span>
              )}
            </div>

            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 shrink-0">
              {t.localBadge}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
