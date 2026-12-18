'use client';

import { motion, useScroll, useSpring, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Calendar, GithubIcon, Menu, Search, X } from '@/components/ui/Icon';

const CommandPalette = dynamic(() => import('./ui/CommandPalette').then((m) => m.CommandPalette), {
  ssr: false,
});

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const pathname = usePathname();
  const isEn = pathname === '/en' || pathname.startsWith('/en/');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24);
  });

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMobileMenuOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [mobileMenuOpen]);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = isEn
    ? [
        { name: 'Services', path: '/servicios' },
        { name: 'Projects', path: '/proyectos' },
        { name: 'About', path: '/nosotros' },
        { name: 'Resources', path: '/en/resources' },
      ]
    : [
        { name: 'Servicios', path: '/servicios' },
        { name: 'Proyectos', path: '/proyectos' },
        { name: 'Nosotros', path: '/nosotros' },
        { name: 'Recursos', path: '/recursos' },
      ];

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
            : 'bg-[#050505]/55 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-14 flex items-center justify-between gap-4">
          {/* Left: Brand Identity */}
          <Link
            href={isEn ? '/en' : '/'}
            className="flex items-center gap-2.5 group select-none shrink-0"
            onClick={closeMenu}
          >
            <div className="w-7 h-7 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 relative">
              <Image
                src="/images/isologo-copm.webp"
                alt="Glastor"
                fill
                quality={60}
                sizes="28px"
                className="object-contain"
                priority
              />
            </div>
            <span className="font-display font-black tracking-tighter text-base sm:text-lg leading-none text-white group-hover:text-brand transition-colors inline-flex items-start">
              GLASTOR
              <sup className="text-white group-hover:text-brand transition-colors text-[0.52em] font-black leading-none ml-0.5 mt-[0.18em]">
                ®
              </sup>
            </span>
          </Link>

          {/* Center: Desktop Navigation Rail (xl+) */}
          <nav
            aria-label={isEn ? 'Primary navigation' : 'Navegación principal'}
            className="hidden xl:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.path ||
                (link.path !== '/' && pathname?.startsWith(`${link.path}/`));

              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`relative px-3.5 h-9 inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hud-nav-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-white/6 border border-white/12 -z-10"
                    />
                  )}
                  {isActive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-brand shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop HUD Controls — all unified at h-9 (xl+) */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label={isEn ? 'Open Command Palette (Cmd+K)' : 'Abrir Command Palette (Cmd+K)'}
              className="h-9 px-3 inline-flex items-center gap-2.5 border border-white/10 bg-[#080808] hover:border-brand/50 text-zinc-400 hover:text-white font-mono text-xs transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-brand" />
              <span className="text-[11px]">{isEn ? 'Jump to...' : 'Buscar...'}</span>
              <kbd className="px-1.5 py-0.5 text-[10px] border border-white/15 text-zinc-300 leading-none">
                ⌘K
              </kbd>
            </button>

            <a
              href="https://github.com/glastor-core"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub @glastor-core"
              title="GitHub @glastor-core"
              className="h-9 w-9 inline-flex items-center justify-center text-zinc-400 hover:text-brand transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <Link
              href={isEn ? '/' : '/en'}
              aria-label={isEn ? 'Cambiar a Español' : 'Switch to English'}
              className="h-9 px-2 inline-flex items-center justify-center font-mono text-xs font-bold tracking-widest uppercase text-zinc-400 hover:text-brand transition-colors"
            >
              {isEn ? 'ES' : 'EN'}
            </Link>

            <Link
              href="/arquitectura"
              className="h-9 px-4 inline-flex items-center gap-1.5 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-white hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_16px_rgba(0,255,102,0.2)] transition-all"
            >
              <span>{isEn ? 'Configurator' : 'Configurador'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Right: Compact / Mobile HUD Controls — WCAG 44px touch targets (< xl) */}
          <div className="xl:hidden flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label={isEn ? 'Open quick search' : 'Abrir búsqueda rápida'}
              className="h-11 w-11 inline-flex items-center justify-center border border-white/10 bg-[#080808] text-zinc-400 hover:text-brand hover:border-brand/40 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              href="/arquitectura"
              className="h-11 px-3.5 inline-flex items-center gap-1 bg-brand text-black font-mono text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              <span>{isEn ? 'Quote' : 'Cotizar'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 hidden sm:inline-flex" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-overlay"
              className="h-11 w-11 inline-flex items-center justify-center border border-white/10 bg-[#080808] text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
            >
              {mobileMenuOpen ? <X size={18} className="text-brand" /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* 1px Glastor Green Reading Progress Rail */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-px w-full bg-brand origin-left opacity-90 shadow-[0_0_8px_#00ff66]"
        />
      </header>

      {/* Mobile Fullscreen Brutalist HUD Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? 'Navigation Menu' : 'Menú de Navegación'}
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#050505] z-40 flex flex-col justify-between pt-20 pb-8 px-6 sm:px-10 overflow-y-auto"
          >
            <div className="absolute top-0 left-6 sm:left-10 w-px h-full bg-linear-to-b from-brand/0 via-brand/20 to-brand/0 pointer-events-none" />

            <nav className="flex flex-col gap-3 sm:gap-5 my-auto pl-4 sm:pl-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                  // {isEn ? 'NAVIGATION INDEX' : 'ÍNDICE DE NAVEGACIÓN'}
                </span>
                <Link
                  href={isEn ? '/' : '/en'}
                  onClick={closeMenu}
                  className="px-2.5 py-1 border border-white/15 font-mono text-[10px] uppercase tracking-widest text-brand hover:bg-brand hover:text-black transition-colors"
                >
                  {isEn ? 'Cambiar a ES' : 'Switch to EN'}
                </Link>
              </div>

              {[{ name: isEn ? 'Home' : 'Inicio', path: isEn ? '/en' : '/' }, ...navLinks].map(
                (link, idx) => {
                  const isActive = pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + idx * 0.04 }}
                    >
                      <Link
                        href={link.path}
                        onClick={closeMenu}
                        className={`group flex items-baseline gap-3 text-[clamp(1.6rem,6.5vw,2.75rem)] font-black tracking-tighter uppercase leading-tight transition-all ${
                          isActive
                            ? 'text-brand'
                            : 'text-white hover:text-brand hover:translate-x-2'
                        }`}
                      >
                        <span className="font-mono text-xs text-brand tracking-widest select-none">
                          0{idx + 1}.
                        </span>
                        <span>{link.name}</span>
                      </Link>
                    </motion.div>
                  );
                },
              )}

              {/* Mobile Primary Actions */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                <a
                  href="https://cal.com/glastor"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="h-12 px-5 bg-brand text-black font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isEn ? 'Discovery 20m' : 'Discovery 20 min'}</span>
                </a>
                <Link
                  href="/arquitectura"
                  onClick={closeMenu}
                  className="h-12 px-5 border border-white/20 text-white font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:border-brand hover:text-brand transition-colors"
                >
                  <span>{isEn ? 'Configurator B2B' : 'Configurador B2B'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>

            {/* Bottom HUD Bar */}
            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pl-4 sm:pl-6 text-[11px] font-mono tracking-wider text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand" />
                <span className="text-zinc-300">BUENOS AIRES · REMOTE GLOBAL</span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <a href="mailto:founder@glastor.es" className="hover:text-brand transition-colors">
                  founder@glastor.es
                </a>
                <span className="text-white/20">·</span>
                <a
                  href="https://github.com/glastor-core"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand transition-colors inline-flex items-center gap-1"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>@glastor-core</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Palette (⌘K / Ctrl+K) — lazy loaded only when opened */}
      {paletteOpen && <CommandPalette open={paletteOpen} onClose={closePalette} />}
    </>
  );
}
