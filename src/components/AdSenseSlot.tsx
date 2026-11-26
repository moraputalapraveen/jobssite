'use client';

import React, { useEffect } from 'react';

interface AdSenseSlotProps {
  slotId?: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
}

export default function AdSenseSlot({
  slotId = '1234567890',
  format = 'auto',
  className = ''
}: AdSenseSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();

  useEffect(() => {
    if (clientId && typeof window !== 'undefined') {
      try {
        // @ts-expect-error - adsbygoogle is injected by google script
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error('AdSense script error:', e);
      }
    }
  }, [clientId]);

  // If AdSense is not configured, do not render placeholder boxes
  if (!clientId) {
    return null;
  }

  return (
    <div className={`my-4 text-center ${className}`}>
      <span className="block text-[10px] uppercase font-semibold text-slate-400 tracking-wider mb-1">
        Advertisement
      </span>

      <div className="overflow-hidden min-h-[90px] flex items-center justify-center bg-slate-50 border border-slate-200 rounded">
        <ins
          className="adsbygoogle"
          style={{ display: 'block', minWidth: '280px', width: '100%' }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
