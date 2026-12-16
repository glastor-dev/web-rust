'use client';

import { useEffect } from 'react';

interface NonBlockingStylesheetProps {
  href: string;
}

export function NonBlockingStylesheet({ href }: NonBlockingStylesheetProps) {
  useEffect(() => {
    if (document.querySelector(`link[data-nonblocking-css="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.setAttribute('data-nonblocking-css', href);
    document.head.appendChild(link);
  }, [href]);

  return null;
}
