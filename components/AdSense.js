'use client';

import { useEffect } from 'react';

export default function AdSense({ 
  slot, 
  format = 'auto',
  responsive = true,
  style = {},
  className = '',
}) {
  const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID;

  useEffect(() => {
    if (ADSENSE_ID) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense error:', err);
      }
    }
  }, [ADSENSE_ID]);

  if (!ADSENSE_ID) {
    return (
      <div 
        className={className}
        style={{
          padding: 'var(--space-md)',
          background: 'var(--color-surface)',
          border: '2px dashed var(--color-border)',
          borderRadius: 'var(--border-radius)',
          textAlign: 'center',
          color: 'var(--color-text-light)',
          fontSize: '0.875rem',
          ...style,
        }}
      >
        <p style={{ margin: 0 }}>
          📢 Ad placeholder - Add NEXT_PUBLIC_ADSENSE_ID to enable ads
        </p>
      </div>
    );
  }

  // Different ad sizes based on format
  const adStyles = {
    horizontal: {
      display: 'block',
      minHeight: '90px',
    },
    vertical: {
      display: 'block',
      minHeight: '600px',
      maxWidth: '300px',
    },
    rectangle: {
      display: 'block',
      minHeight: '250px',
    },
    auto: {
      display: 'block',
    },
  };

  return (
    <div className={className} style={{ textAlign: 'center', ...style }}>
      <ins
        className="adsbygoogle"
        style={adStyles[format]}
        data-ad-client={ADSENSE_ID}
        data-ad-slot={slot}
        data-ad-format={format === 'auto' ? 'auto' : undefined}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
}
