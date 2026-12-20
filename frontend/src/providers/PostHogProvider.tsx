'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { COOKIE_CONSENT_EVENT, readCookieConsent } from '@/components/ui/CookieConsentBanner';

let posthogInstance: typeof import('posthog-js').default | null = null;
let initPromise: Promise<typeof import('posthog-js').default | null> | null = null;

function hasAnalyticsConsent(): boolean {
  return readCookieConsent() === 'analytics';
}

function getValidPostHogKey(): string | null {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key || key === 'phc_dummy_key') return null;
  return key;
}

async function ensurePostHog(): Promise<typeof import('posthog-js').default | null> {
  if (typeof window === 'undefined') return null;
  const key = getValidPostHogKey();
  if (!key || !hasAnalyticsConsent()) return null;

  if (posthogInstance) {
    posthogInstance.opt_in_capturing();
    return posthogInstance;
  }

  if (!initPromise) {
    initPromise = import('posthog-js')
      .then(({ default: posthog }) => {
        posthog.init(key, {
          api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
          person_profiles: 'identified_only',
          autocapture: false,
          disable_session_recording: true,
          capture_pageview: false,
          capture_pageleave: true,
          capture_exceptions: {
            capture_unhandled_errors: true,
            capture_unhandled_rejections: true,
            capture_console_errors: false,
          },
        });
        posthogInstance = posthog;
        if (!hasAnalyticsConsent()) {
          posthog.opt_out_capturing();
          posthog.reset();
          return null;
        }
        return posthog;
      })
      .catch(() => {
        initPromise = null;
        return null;
      });
  }

  return initPromise;
}

export function trackEvent(event: string, properties?: Record<string, unknown>): void {
  if (!hasAnalyticsConsent() || !getValidPostHogKey()) return;
  void ensurePostHog().then((ph) => {
    if (ph && hasAnalyticsConsent()) {
      ph.capture(event, properties);
    }
  });
}

export function captureClientException(error: unknown, context?: Record<string, unknown>): void {
  if (!hasAnalyticsConsent() || !getValidPostHogKey()) return;
  void ensurePostHog().then((ph) => {
    if (ph && hasAnalyticsConsent() && typeof ph.captureException === 'function') {
      ph.captureException(error, context);
    }
  });
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const syncConsent = () => {
      if (!hasAnalyticsConsent()) {
        if (posthogInstance) {
          posthogInstance.opt_out_capturing();
          posthogInstance.reset();
        }
        return;
      }
      void ensurePostHog().then((ph) => {
        if (ph && hasAnalyticsConsent()) {
          ph.capture('$pageview', {
            $current_url: window.location.href,
            lang: pathname.startsWith('/en') ? 'en' : 'es',
          });
        }
      });
    };

    syncConsent();
    window.addEventListener(COOKIE_CONSENT_EVENT, syncConsent);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncConsent);
  }, [pathname]);

  return <>{children}</>;
}
