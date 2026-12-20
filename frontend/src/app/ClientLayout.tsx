'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageTransitionWrapper } from '@/components/ui/PageTransitionWrapper';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import dynamic from 'next/dynamic';
import { PostHogProvider } from '@/providers/PostHogProvider';

const CustomCursor = dynamic(
  () => import('@/components/ui/CustomCursor').then((mod) => mod.CustomCursor),
  { ssr: false },
);
const FlashlightEffect = dynamic(
  () => import('@/components/ui/FlashlightEffect').then((mod) => mod.FlashlightEffect),
  { ssr: false },
);
const SmoothScroll = dynamic(
  () => import('@/components/SmoothScroll').then((mod) => mod.SmoothScroll),
  { ssr: false },
);
const Toaster = dynamic(() => import('@/components/ui/sonner').then((mod) => mod.Toaster), {
  ssr: false,
});
const CookieConsentBanner = dynamic(
  () => import('@/components/ui/CookieConsentBanner').then((mod) => mod.CookieConsentBanner),
  { ssr: false },
);

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 30,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );
  const pathname = usePathname();
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Set isIdle to true on first user interaction or after 3 seconds to defer non-critical UI
  useEffect(() => {
    const handleInteraction = () => setIsIdle(true);

    window.addEventListener('scroll', handleInteraction, { once: true, passive: true });
    window.addEventListener('mousemove', handleInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', handleInteraction, { once: true, passive: true });
    window.addEventListener('keydown', handleInteraction, { once: true, passive: true });

    const timeout = setTimeout(() => setIsIdle(true), 3000);

    return () => {
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      clearTimeout(timeout);
    };
  }, []);

  // Legacy Rust store backend analytics disabled (PostHog handles active frontend telemetry)

  return (
    <QueryClientProvider client={queryClient}>
      <PostHogProvider>
        <Header />

        <main className="relative z-10">
          <PageTransitionWrapper>{children}</PageTransitionWrapper>
        </main>

        <Footer />

        {isIdle && (
          <>
            <SmoothScroll />
            <FlashlightEffect />
            <CustomCursor />
            <Toaster position="bottom-right" />
          </>
        )}
        <CookieConsentBanner />
      </PostHogProvider>
    </QueryClientProvider>
  );
}
