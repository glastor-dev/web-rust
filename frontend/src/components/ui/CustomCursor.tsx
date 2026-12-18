'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

type CursorMode = 'default' | 'hover' | 'text';

function extractCleanLabel(el: HTMLElement): string {
  const explicit = el.dataset.cursor || el.getAttribute('aria-label');
  if (explicit) return explicit.slice(0, 18).trim();

  // Walk child nodes skipping aria-hidden and Material Symbols glyph spans
  const parts: string[] = [];
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const t = node.textContent?.trim();
      if (t) parts.push(t);
      return;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      const child = node as HTMLElement;
      if (
        child.getAttribute('aria-hidden') === 'true' ||
        child.classList.contains('material-symbols-outlined')
      ) {
        return;
      }
      child.childNodes.forEach(walk);
    }
  };
  el.childNodes.forEach(walk);
  return parts.join(' ').replace(/\s+/g, ' ').slice(0, 16).trim();
}

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const fastConfig = { damping: 28, stiffness: 500, mass: 0.3 };
  const slowConfig = { damping: 32, stiffness: 180, mass: 0.8 };

  const dotX = useSpring(cursorX, fastConfig);
  const dotY = useSpring(cursorY, fastConfig);
  const ringX = useSpring(cursorX, slowConfig);
  const ringY = useSpring(cursorY, slowConfig);

  const labelRef = useRef('');
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (prefersReduced || !isDesktop) return;

    document.documentElement.classList.add('glastor-custom-cursor');

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const clickable = target.closest(
        'a, button, [role="button"], [data-cursor]',
      ) as HTMLElement | null;

      if (clickable) {
        const newLabel = extractCleanLabel(clickable);
        if (newLabel !== labelRef.current) {
          labelRef.current = newLabel;
          setLabel(newLabel);
        }
        if (modeRef.current !== 'hover') {
          modeRef.current = 'hover';
          setMode('hover');
        }
      } else if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ) {
        if (modeRef.current !== 'text') {
          modeRef.current = 'text';
          setMode('text');
          labelRef.current = '';
          setLabel('');
        }
      } else if (modeRef.current !== 'default') {
        modeRef.current = 'default';
        setMode('default');
        labelRef.current = '';
        setLabel('');
      }
    };

    const leave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    window.addEventListener('mousemove', move, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);

    return () => {
      document.documentElement.classList.remove('glastor-custom-cursor');
      window.removeEventListener('mousemove', move);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99998] hidden md:block"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: mode === 'hover' ? 64 : mode === 'text' ? 2 : 32,
            height: mode === 'hover' ? 64 : mode === 'text' ? 32 : 32,
            borderRadius: mode === 'text' ? 2 : 99,
            opacity: mode === 'hover' ? 0.6 : 0.25,
            borderColor: '#00ff66',
          }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          style={{ border: '1px solid' }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] hidden md:block mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: mode === 'hover' ? 8 : 6,
            height: mode === 'hover' ? 8 : 6,
            backgroundColor: mode === 'hover' ? '#00ff66' : '#ffffff',
          }}
          transition={{ duration: 0.15 }}
          className="rounded-full"
        />
      </motion.div>

      {label && mode === 'hover' && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[99997] hidden md:block"
          style={{
            x: ringX,
            y: ringY,
            translateX: 'calc(-50% + 36px)',
            translateY: 'calc(-50% + 36px)',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
        >
          <span className="font-mono text-[9px] text-brand uppercase tracking-widest whitespace-nowrap bg-[#050505]/90 px-2 py-1 border border-brand/30">
            {label}
          </span>
        </motion.div>
      )}
    </>
  );
}
