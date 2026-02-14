'use client';

import { useState } from 'react';

export default function NewsletterSignup({ 
  heading = "Subscribe to the Newsletter",
  subheading = "Get weekly insights delivered to your inbox.",
  inline = false,
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) return;

    setStatus('loading');

    try {
      // Replace with your actual API endpoint (ConvertKit, Mailchimp, etc.)
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        
        // Track conversion in analytics
        if (window.gtag) {
          window.gtag('event', 'newsletter_signup', {
            event_category: 'engagement',
            event_label: email,
          });
        }
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Newsletter signup error:', error);
      setStatus('error');
    }
  };

  const containerStyle = inline ? {
    display: 'inline-flex',
    gap: 'var(--space-sm)',
    alignItems: 'center',
  } : {
    maxWidth: '500px',
    margin: '0 auto',
  };

  return (
    <div style={containerStyle}>
      {!inline && (
        <>
          <h3 style={{ 
            fontSize: '1.5rem', 
            marginBottom: 'var(--space-xs)',
            textAlign: 'center',
          }}>
            {heading}
          </h3>
          <p style={{ 
            color: 'var(--color-text-light)',
            marginBottom: 'var(--space-md)',
            textAlign: 'center',
          }}>
            {subheading}
          </p>
        </>
      )}

      <form onSubmit={handleSubmit} style={{
        display: 'flex',
        gap: 'var(--space-sm)',
        flexDirection: inline ? 'row' : 'column',
      }}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          disabled={status === 'loading' || status === 'success'}
          style={{
            padding: 'var(--space-sm) var(--space-md)',
            fontSize: '1rem',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--border-radius-sm)',
            background: 'var(--color-background)',
            color: 'var(--color-text)',
            flex: inline ? '1' : 'auto',
            transition: 'all var(--transition-fast)',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--color-accent)';
            e.target.style.outline = 'none';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--color-border)';
          }}
        />
        
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          style={{
            padding: 'var(--space-sm) var(--space-lg)',
            fontSize: '1rem',
            fontWeight: 600,
            background: status === 'success' ? 'var(--color-success)' : 'var(--color-accent)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--border-radius-sm)',
            cursor: status === 'loading' || status === 'success' ? 'not-allowed' : 'pointer',
            transition: 'all var(--transition-fast)',
            whiteSpace: 'nowrap',
            opacity: status === 'loading' ? 0.7 : 1,
          }}
          onMouseEnter={(e) => {
            if (status === 'idle' || status === 'error') {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = 'var(--shadow-md)';
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          {status === 'loading' && '⏳ Subscribing...'}
          {status === 'success' && '✓ Subscribed!'}
          {(status === 'idle' || status === 'error') && 'Subscribe'}
        </button>
      </form>

      {status === 'error' && (
        <p style={{
          color: 'var(--color-error)',
          fontSize: '0.875rem',
          marginTop: 'var(--space-xs)',
          textAlign: inline ? 'left' : 'center',
        }}>
          Something went wrong. Please try again.
        </p>
      )}

      {status === 'success' && !inline && (
        <p style={{
          color: 'var(--color-success)',
          fontSize: '0.875rem',
          marginTop: 'var(--space-xs)',
          textAlign: 'center',
        }}>
          🎉 Thanks for subscribing! Check your inbox to confirm.
        </p>
      )}

      {!inline && (
        <p style={{
          fontSize: '0.75rem',
          color: 'var(--color-text-light)',
          marginTop: 'var(--space-sm)',
          textAlign: 'center',
        }}>
          No spam. Unsubscribe anytime.
        </p>
      )}
    </div>
  );
}
