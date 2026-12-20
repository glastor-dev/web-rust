'use client';

import { useEffect, useRef } from 'react';
import { useMotionValue, useTransform, animate, motion, useInView } from 'motion/react';

interface AnimatedCounterProps {
  from: number;
  to: number;
  duration: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export function AnimatedCounter({
  from,
  to,
  duration,
  suffix = '',
  prefix = '',
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const hasAnimated = useRef(false);

  // Initialize at `to` so SSR HTML, crawlers, and reduced-motion users always see real metrics (never 0+)
  const count = useMotionValue(to);
  const rounded = useTransform(count, (latest) => `${prefix}${latest.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      count.set(to);
      return;
    }

    count.set(from);
    const controls = animate(count, to, { duration, ease: 'easeOut' });
    return () => controls.stop();
  }, [count, isInView, from, to, duration]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}
