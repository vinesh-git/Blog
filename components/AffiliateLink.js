'use client';

import { useEffect } from 'react';

export default function AffiliateLink({ 
  href, 
  children, 
  platform = 'generic', // amazon, impact, shareasale, etc.
  style = {},
  className = '',
}) {
  useEffect(() => {
    // Track affiliate link clicks in Google Analytics
    const handleClick = () => {
      if (window.gtag) {
        window.gtag('event', 'affiliate_click', {
          event_category: 'affiliate',
          event_label: platform,
          affiliate_platform: platform,
          affiliate_url: href,
        });
      }
    };

    const link = document.querySelector(`a[href="${href}"]`);
    if (link) {
      link.addEventListener('click', handleClick);
      return () => link.removeEventListener('click', handleClick);
    }
  }, [href, platform]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored" // Important for SEO/FTC compliance
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.75rem 1.25rem',
        background: 'var(--color-accent)',
        color: 'white',
        borderRadius: 'var(--border-radius)',
        fontWeight: 600,
        textDecoration: 'none',
        transition: 'all var(--transition-fast)',
        border: 'none',
        ...style,
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = 'var(--shadow-md)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = 'none';
      }}
    >
      {children}
      <span style={{ fontSize: '0.875rem', opacity: 0.8 }}>
        {getPlatformIcon(platform)}
      </span>
    </a>
  );
}

function getPlatformIcon(platform) {
  const icons = {
    amazon: '🛒',
    impact: '🔗',
    shareasale: '🔗',
    generic: '↗',
  };
  return icons[platform] || icons.generic;
}

// Text-based affiliate link (subtle, inline)
export function AffiliateTextLink({ href, children, platform = 'generic' }) {
  useEffect(() => {
    const handleClick = () => {
      if (window.gtag) {
        window.gtag('event', 'affiliate_click', {
          event_category: 'affiliate',
          event_label: platform,
          affiliate_platform: platform,
          affiliate_url: href,
        });
      }
    };

    const link = document.querySelector(`a[href="${href}"]`);
    if (link) {
      link.addEventListener('click', handleClick);
      return () => link.removeEventListener('click', handleClick);
    }
  }, [href, platform]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      style={{
        color: 'var(--color-accent)',
        fontWeight: 500,
        borderBottom: '1px dashed var(--color-accent)',
      }}
    >
      {children}
    </a>
  );
}

// Affiliate disclosure component (required by FTC)
export function AffiliateDisclosure({ style = {} }) {
  return (
    <div style={{
      padding: 'var(--space-md)',
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--border-radius)',
      fontSize: '0.875rem',
      color: 'var(--color-text-light)',
      marginTop: 'var(--space-lg)',
      ...style,
    }}>
      <strong>📢 Affiliate Disclosure:</strong> This post contains affiliate links. 
      If you make a purchase through these links, I may earn a commission at no 
      additional cost to you. I only recommend products I personally use and trust.
    </div>
  );
}
