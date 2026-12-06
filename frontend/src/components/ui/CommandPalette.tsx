'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight01Icon,
  BookOpen,
  Calendar,
  ExternalLink,
  GithubIcon,
  GlobeIcon,
  Mail,
  Package,
  Search,
  Terminal,
  X,
  Zap,
} from '@/components/ui/Icon';
import { TECH_ARTICLES } from '@/data/articles.data';

interface CommandItem {
  id: string;
  group: 'nav' | 'rfds' | 'oss' | 'actions';
  label: string;
  meta?: string;
  href: string;
  external?: boolean;
  keywords?: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

const GROUP_LABELS = {
  es: {
    nav: 'Navegación',
    actions: 'Acciones Rápidas',
    oss: 'Ecosistema @glastor-core',
    rfds: 'RFDs Técnicos (RFD-001..007)',
    placeholder: 'Buscar rutas, RFDs, crates o acciones...',
    empty: 'Sin resultados para esa búsqueda.',
    hintNavigate: 'navegar',
    hintSelect: 'abrir',
    hintClose: 'cerrar',
  },
  en: {
    nav: 'Navigation',
    actions: 'Quick Actions',
    oss: '@glastor-core Ecosystem',
    rfds: 'Technical RFDs (RFD-001..007)',
    placeholder: 'Search routes, RFDs, crates, or actions...',
    empty: 'No matching commands found.',
    hintNavigate: 'navigate',
    hintSelect: 'open',
    hintClose: 'close',
  },
} as const;

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isEn = pathname === '/en';
  const t = GROUP_LABELS[isEn ? 'en' : 'es'];

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        group: 'nav',
        label: isEn ? 'Home (ES)' : 'Inicio',
        meta: '/',
        href: '/',
        icon: Terminal,
        keywords: 'home inicio glastor',
      },
      {
        id: 'nav-en',
        group: 'nav',
        label: isEn ? 'English Landing (/en)' : 'Landing Internacional (EN)',
        meta: '/en',
        href: '/en',
        icon: GlobeIcon,
        keywords: 'english internacional en idioma',
      },
      {
        id: 'nav-servicios',
        group: 'nav',
        label: isEn ? 'Rust Services & 5-Day Audit' : 'Servicios Rust & Auditoría 5 Días',
        meta: '/servicios',
        href: '/servicios',
        icon: Zap,
        keywords: 'servicios services auditoria audit roi',
      },
      {
        id: 'nav-proyectos',
        group: 'nav',
        label: isEn ? 'Case Studies & Benchmarks' : 'Proyectos & Casos de Éxito',
        meta: '/proyectos',
        href: '/proyectos',
        icon: Terminal,
        keywords: 'proyectos projects benchmarks casos',
      },
      {
        id: 'nav-arquitectura',
        group: 'nav',
        label: isEn ? 'B2B Configurator & SOW PDF' : 'Configurador B2B & Presupuesto PDF',
        meta: '/arquitectura',
        href: '/arquitectura',
        icon: ArrowRight01Icon,
        keywords: 'cotizar configurador sow pdf presupuesto eur ars',
      },
      {
        id: 'nav-recursos',
        group: 'nav',
        label: isEn ? 'Technical RFDs & Labs' : 'Recursos & RFDs Técnicos',
        meta: '/recursos',
        href: '/recursos',
        icon: BookOpen,
        keywords: 'recursos rfd blog articulos',
      },
      {
        id: 'nav-nosotros',
        group: 'nav',
        label: isEn ? 'About & Founder' : 'Nosotros & Fundador',
        meta: '/nosotros',
        href: '/nosotros',
        icon: Terminal,
        keywords: 'nosotros about fundador andres cardoso buenos aires argentina',
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-cal',
        group: 'actions',
        label: isEn ? 'Book 20-Min Discovery (Cal.com)' : 'Agendar Discovery 20 min (Cal.com)',
        meta: 'cal.com/glastor',
        href: 'https://cal.com/glastor',
        external: true,
        icon: Calendar,
        keywords: 'reunion llamada call agenda cal.com discovery',
      },
      {
        id: 'act-email',
        group: 'actions',
        label: isEn ? 'Email Founder Directly' : 'Escribir al Fundador',
        meta: 'founder@glastor.es',
        href: 'mailto:founder@glastor.es',
        external: true,
        icon: Mail,
        keywords: 'email correo contacto founder',
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: isEn ? 'Switch to Español (/)' : 'Cambiar a English (/en)',
        meta: isEn ? 'ES' : 'EN',
        href: isEn ? '/' : '/en',
        icon: GlobeIcon,
        keywords: 'idioma language switch en es',
      },
      {
        id: 'act-rss',
        group: 'actions',
        label: isEn ? 'Subscribe to RFD RSS Feed' : 'Abrir Feed RSS de RFDs',
        meta: '/rss.xml',
        href: '/rss.xml',
        external: true,
        icon: BookOpen,
        keywords: 'rss feed atom xml',
      },
    ];

    const ossItems: CommandItem[] = [
      {
        id: 'oss-pii-veil',
        group: 'oss',
        label: 'pii-veil — Live WASM Demo',
        meta: '165 µs · DLP',
        href: 'https://pii-veil.glastor.es',
        external: true,
        icon: Zap,
        keywords: 'pii-veil wasm demo llm mcp privacy gdpr',
      },
      {
        id: 'oss-hyper64',
        group: 'oss',
        label: 'hyper64 — SIMD Base64 Crate',
        meta: 'crates.io',
        href: 'https://crates.io/crates/hyper64',
        external: true,
        icon: Package,
        keywords: 'hyper64 simd avx512 neon base64 crate',
      },
      {
        id: 'oss-byte-gauge',
        group: 'oss',
        label: 'byte-gauge — Binary Security Auditor',
        meta: 'crates.io',
        href: 'https://crates.io/crates/byte-gauge',
        external: true,
        icon: Package,
        keywords: 'byte-gauge checksec sbom sarif elf crate',
      },
      {
        id: 'oss-aria',
        group: 'oss',
        label: 'glastor-aria-core — WAI-ARIA 1.2 Rust',
        meta: 'crates.io',
        href: 'https://crates.io/crates/glastor-aria-core',
        external: true,
        icon: Package,
        keywords: 'aria accesibilidad crate rust',
      },
      {
        id: 'oss-github',
        group: 'oss',
        label: 'GitHub @glastor-core',
        meta: 'github.com',
        href: 'https://github.com/glastor-core',
        external: true,
        icon: GithubIcon,
        keywords: 'github repos open source benchmarks',
      },
    ];

    const rfdItems: CommandItem[] = TECH_ARTICLES.map((article) => ({
      id: `rfd-${article.id}`,
      group: 'rfds',
      label: `${article.rfdId} · ${article.title}`,
      meta: article.readTime,
      href: `/recursos/${article.id}`,
      icon: BookOpen,
      keywords: `${article.rfdId} ${article.tech} ${article.tags.join(' ')} ${article.subtitle}`,
    }));

    return [...navItems, ...actionItems, ...ossItems, ...rfdItems];
  }, [isEn]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const haystack = `${item.label} ${item.meta ?? ''} ${item.keywords ?? ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query]);

  const grouped = useMemo(() => {
    const order: CommandItem['group'][] = ['nav', 'actions', 'oss', 'rfds'];
    return order
      .map((group) => ({
        group,
        items: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [filtered]);

  const flatFiltered = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = useCallback(
    (item: CommandItem) => {
      onClose();
      if (item.external) {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else {
        router.push(item.href);
      }
    },
    [onClose, router],
  );

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (flatFiltered.length ? (prev + 1) % flatFiltered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          flatFiltered.length ? (prev - 1 + flatFiltered.length) % flatFiltered.length : 0,
        );
      } else if (e.key === 'Enter' && flatFiltered[selectedIndex]) {
        e.preventDefault();
        executeItem(flatFiltered[selectedIndex]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, flatFiltered, selectedIndex, onClose, executeItem]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#080808] border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_0_1px_rgba(0,255,102,0.12)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 h-14 border-b border-white/10 bg-[#050505]">
              <Search className="w-4 h-4 text-brand shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                className="w-full bg-transparent text-sm font-mono text-white placeholder:text-zinc-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar buscador"
                className="p-1.5 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto py-2">
              {grouped.length === 0 ? (
                <div className="py-12 text-center font-mono text-xs text-zinc-400">{t.empty}</div>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="mb-2 last:mb-0">
                    <div className="px-4 py-1.5 text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                      // {t[section.group]}
                    </div>
                    {section.items.map((item) => {
                      const flatIdx = flatFiltered.indexOf(item);
                      const isSelected = flatIdx === selectedIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={() => executeItem(item)}
                          className={`w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left transition-colors ${
                            isSelected
                              ? 'bg-brand/12 text-white border-l-2 border-brand'
                              : 'text-zinc-300 hover:bg-white/5 border-l-2 border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                isSelected ? 'text-brand' : 'text-zinc-400'
                              }`}
                            />
                            <span className="text-xs sm:text-sm font-mono truncate">
                              {item.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {item.meta && (
                              <span className="text-[10px] font-mono text-zinc-400 hidden sm:inline">
                                {item.meta}
                              </span>
                            )}
                            {item.external ? (
                              <ExternalLink className="w-3.5 h-3.5 text-brand opacity-75" />
                            ) : (
                              <ArrowRight01Icon
                                className={`w-3.5 h-3.5 ${
                                  isSelected ? 'text-brand' : 'text-zinc-400 opacity-50'
                                }`}
                              />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#050505] flex items-center justify-between text-[10px] font-mono text-zinc-400">
              <div className="flex items-center gap-4">
                <span>
                  <kbd className="px-1.5 py-0.5 border border-white/15 text-zinc-300 mr-1">↑↓</kbd>
                  {t.hintNavigate}
                </span>
                <span>
                  <kbd className="px-1.5 py-0.5 border border-white/15 text-zinc-300 mr-1">↵</kbd>
                  {t.hintSelect}
                </span>
                <span>
                  <kbd className="px-1.5 py-0.5 border border-white/15 text-zinc-300 mr-1">ESC</kbd>
                  {t.hintClose}
                </span>
              </div>
              <span className="text-brand hidden sm:inline">GLASTOR® HUD</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
