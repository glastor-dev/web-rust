'use client';

import { useEffect } from 'react';
import { COOKIE_CONSENT_EVENT, readCookieConsent } from '@/components/ui/CookieConsentBanner';

function hasAnalyticsConsent(): boolean {
  return readCookieConsent() === 'analytics';
}

export function captureClientException(error: unknown, context?: Record<string, unknown>): void {
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!hasAnalyticsConsent() || !posthogKey || posthogKey === 'phc_dummy_key') {
    return;
  }
  import('posthog-js')
    .then(({ default: posthog }) => {
      if (typeof posthog.captureException === 'function') {
        posthog.captureException(error, context);
      }
    })
    .catch(() => {
      // Non-blocking telemetry
    });
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (typeof window === 'undefined' || !posthogKey || posthogKey === 'phc_dummy_key') {
      return;
    }

    let initialized = false;
    let posthogInstance: typeof import('posthog-js').default | null = null;

    const syncPostHogWithConsent = () => {
      const consented = hasAnalyticsConsent();

      if (!consented) {
        if (posthogInstance) {
          posthogInstance.opt_out_capturing();
          posthogInstance.reset();
        }
        return;
      }

      if (initialized) {
        if (posthogInstance) {
          posthogInstance.opt_in_capturing();
        }
        return;
      }

      initialized = true;
      import('posthog-js')
        .then((posthogModule) => {
          const posthog = posthogModule.default;
          posthogInstance = posthog;
          posthog.init(posthogKey, {
            api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
            person_profiles: 'identified_only',
            capture_pageview: false,
            capture_pageleave: true,
            capture_exceptions: {
              capture_unhandled_errors: true,
              capture_unhandled_rejections: true,
              capture_console_errors: false,
            },
          });
          if (!hasAnalyticsConsent()) {
            posthog.opt_out_capturing();
            posthog.reset();
          }
        })
        .catch((err) => {
          initialized = false;
          console.debug('Failed to load PostHog', err);
        });
    };

    syncPostHogWithConsent();
    window.addEventListener(COOKIE_CONSENT_EVENT, syncPostHogWithConsent);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncPostHogWithConsent);
  }, []);

  return <>{children}</>;
}
