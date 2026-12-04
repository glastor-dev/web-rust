'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Sparkles } from '@/components/ui/Icon';

const trustSignals = [
  { name: 'SISTEMAS DE ALTA CONCURRENCIA' },
  { name: 'LATENCIA SUB-MILISEGUNDO' },
  { name: 'CERO PANICS EN PRODUCCIÓN' },
  { name: 'ARQUITECTURAS CRÍTICAS EN RUST' },
  { name: 'UPTIME 99.999% SLA' },
  { name: 'AUDITORÍA DE RENDIMIENTO' },
  { name: 'OPTIMIZACIÓN DE COSTOS CLOUD' },
  { name: 'MIGRACIÓN LEGACY A RUST' },
];

const techSignals = [
  { name: 'RUST', icon: '/icons/rust.svg' },
  { name: 'POSTGRESQL', icon: '/icons/postgresql.svg' },
  { name: 'REDIS', icon: '/icons/redis.svg' },
  { name: 'KAFKA', icon: '/icons/kafka.svg' },
  { name: 'gRPC', icon: '/icons/grpc.svg' },
  { name: 'KUBERNETES', icon: '/icons/kubernetes.svg' },
  { name: 'WEBGL', icon: '/icons/webgl.svg' },
];

export function TrustBar({ variant = 'trust' }: { variant?: 'trust' | 'tech' }) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  const activeSignals = variant === 'trust' ? trustSignals : techSignals;
  const duplicatedSignals = [
    ...activeSignals,
    ...activeSignals,
    ...activeSignals,
    ...activeSignals,
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          ease: 'none',
          duration: 120, // 120 segundos para un scroll super suave y lento
          repeat: -1,
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full border-y border-white/10 bg-black overflow-hidden py-12 relative flex items-center group">
      {/* Sombras en los bordes para desvanecimiento suave */}
      <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-linear-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-linear-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="flex w-full whitespace-nowrap overflow-hidden">
        <div ref={marqueeRef} className="flex w-max items-center px-4">
          {duplicatedSignals.map((signal, idx) => (
            <div
              key={idx}
              className="flex items-center group-hover:opacity-100 opacity-80 hover:opacity-100! transition-opacity duration-300"
            >
              <div className="flex items-center gap-10 md:gap-20 pl-10 md:pl-20 shrink-0">
                {variant === 'tech' && 'icon' in signal && typeof signal.icon === 'string' ? (
                  <div className="flex items-center gap-4 md:gap-6 shrink-0">
                    <div className="w-10 h-10 md:w-14 md:h-14 shrink-0 flex items-center justify-center">
                      <img
                        src={signal.icon}
                        alt={signal.name}
                        width={56}
                        height={56}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-2xl md:text-4xl font-extrabold tracking-tight transition-colors duration-500 text-zinc-300 hover:text-white cursor-default block py-1 leading-normal shrink-0">
                      {signal.name}
                    </span>
                  </div>
                ) : (
                  <span className="text-2xl md:text-4xl font-extrabold tracking-tight transition-colors duration-500 text-zinc-300 hover:text-white cursor-default block py-1 leading-normal shrink-0">
                    {signal.name}
                  </span>
                )}
                <Sparkles className="w-5 h-5 text-brand opacity-60 shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
