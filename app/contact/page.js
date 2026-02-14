export const metadata = {
  title: 'Contact',
  description: 'Get in touch with us.',
};

export default function ContactPage() {
  return (
    <div className="container" style={{ paddingTop: 'var(--space-2xl)', paddingBottom: 'var(--space-2xl)' }}>
      <div className="content-wrapper">
        <h1 style={{ marginBottom: 'var(--space-lg)' }}>Contact Us</h1>
        
        <p style={{ fontSize: '1.125rem', marginBottom: 'var(--space-xl)' }}>
          Have a question, suggestion, or just want to say hi? We'd love to hear from you!
        </p>

        <div style={{
          background: 'var(--color-surface)',
          padding: 'var(--space-xl)',
          borderRadius: 'var(--border-radius)',
          border: '1px solid var(--color-border)',
        }}>
          <h2 style={{ marginTop: 0, marginBottom: 'var(--space-lg)' }}>Send Us a Message</h2>
          
          <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div>
              <label htmlFor="name" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                style={{
                  width: '100%',
                  padding: 'var(--space-sm)',
                  fontSize: '1rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--border-radius-sm)',
                  background: 'var(--color-background)',
                }}
              />
            </div>

            <div>
              <label htmlFor="email" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                style={{
                  width: '100%',
                  padding: 'var(--space-sm)',
                  fontSize: '1rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--border-radius-sm)',
                  background: 'var(--color-background)',
                }}
              />
            </div>

            <div>
              <label htmlFor="subject" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                style={{
                  width: '100%',
                  padding: 'var(--space-sm)',
                  fontSize: '1rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--border-radius-sm)',
                  background: 'var(--color-background)',
                }}
              />
            </div>

            <div>
              <label htmlFor="message" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                style={{
                  width: '100%',
                  padding: 'var(--space-sm)',
                  fontSize: '1rem',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--border-radius-sm)',
                  background: 'var(--color-background)',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                padding: 'var(--space-sm) var(--space-lg)',
                fontSize: '1rem',
                fontWeight: 600,
                background: 'var(--color-accent)',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--border-radius-sm)',
                cursor: 'pointer',
                alignSelf: 'flex-start',
              }}
            >
              Send Message
            </button>
          </form>

          <p style={{ 
            marginTop: 'var(--space-lg)', 
            fontSize: '0.875rem',
            color: 'var(--color-text-light)',
            marginBottom: 0,
          }}>
            Note: This is a demo form. To make it functional, integrate with a service like{' '}
            <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>,{' '}
            <a href="https://www.netlify.com/products/forms/" target="_blank" rel="noopener noreferrer">Netlify Forms</a>, or
            create an API endpoint.
          </p>
        </div>

        <div style={{ 
          marginTop: 'var(--space-2xl)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 'var(--space-lg)',
        }}>
          <div style={{
            padding: 'var(--space-lg)',
            background: 'var(--color-surface)',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--color-border)',
          }}>
            <h3 style={{ marginTop: 0, fontSize: '1.125rem' }}>Email</h3>
            <p style={{ color: 'var(--color-text-light)', marginBottom: 0 }}>
              <a href="mailto:hello@yourdomain.com">hello@yourdomain.com</a>
            </p>
          </div>

          <div style={{
            padding: 'var(--space-lg)',
            background: 'var(--color-surface)',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--color-border)',
          }}>
            <h3 style={{ marginTop: 0, fontSize: '1.125rem' }}>Social Media</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer">
                Twitter/X
              </a>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <div style={{
            padding: 'var(--space-lg)',
            background: 'var(--color-surface)',
            borderRadius: 'var(--border-radius)',
            border: '1px solid var(--color-border)',
          }}>
            <h3 style={{ marginTop: 0, fontSize: '1.125rem' }}>Business Inquiries</h3>
            <p style={{ color: 'var(--color-text-light)', marginBottom: 0 }}>
              For sponsorships, partnerships, or collaboration opportunities, please email{' '}
              <a href="mailto:business@yourdomain.com">business@yourdomain.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
