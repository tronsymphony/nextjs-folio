'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackConversion } from '../lib/conversions';

export default function ConversionEvents() {
  const path = usePathname();
  useEffect(() => {
    if (path === '/pricing/' || path === '/pricing') trackConversion('pricing_view');
  }, [path]);

  useEffect(() => {
    function onClick(event) {
      const link = event.target.closest?.('a[href]');
      if (!link || event.defaultPrevented) return;
      if (link.origin === window.location.origin && /^\/call\/?$/.test(link.pathname)) {
        trackConversion('book_call_click', { destination: 'review' });
      } else if (link.dataset.booking === 'calendar') {
        trackConversion('book_call_click', { destination: 'calendar' });
      }
    }
    // Next Link intercepts navigation during the bubble phase.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
