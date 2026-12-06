'use client';

import { useEffect } from 'react';
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
} from '@/components/ui/CookieConsentBanner';

function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === 'analytics';
  } catch {
    return false;
  }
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

    const initPostHogIfConsented = () => {
      if (initialized || !hasAnalyticsConsent()) return;
      initialized = true;
      import('posthog-js')
        .then((posthogModule) => {
          const posthog = posthogModule.default;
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
        })
        .catch((err) => console.debug('Failed to load PostHog', err));
    };

    initPostHogIfConsented();
    window.addEventListener(COOKIE_CONSENT_EVENT, initPostHogIfConsented);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, initPostHogIfConsented);
  }, []);

  return <>{children}</>;
}
