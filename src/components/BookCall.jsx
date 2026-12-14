'use client';

import { useEffect } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { trackConversion } from '../lib/conversions';

export default function BookCall({ calLink }) {
  useEffect(() => {
    let disposed = false;
    let api;
    const bookings = new Set();
    const listener = {
      action: 'bookingSuccessfulV2',
      callback: ({ detail }) => {
        const { uid, status } = detail.data;
        if (status !== 'ACCEPTED' || bookings.has(uid)) return;
        bookings.add(uid);
        trackConversion('call_booked');
      },
    };
    getCalApi({ namespace: 'review' }).then((cal) => {
      if (disposed) return;
      api = cal;
      api('on', listener);
    }).catch(() => {});
    return () => {
      disposed = true;
      api?.('off', listener);
    };
  }, []);

  return (
    <Cal
      namespace="review"
      calLink={calLink}
      config={{ layout: 'month_view', theme: 'dark' }}
      style={{ width: '100%', height: '100%', minHeight: 640, overflow: 'auto' }}
    />
  );
}
