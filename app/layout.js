import { Inter } from 'next/font/google';
import Script from 'next/script';
import '../styles/globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

export const metadata = {
  metadataBase: new URL('https://yourdomain.com'), // CHANGE THIS
  title: {
    default: 'Your Blog Name | Tagline',
    template: '%s | Your Blog Name',
  },
  description: 'Your blog description here - keep it under 155 characters for optimal SEO.',
  keywords: ['keyword1', 'keyword2', 'keyword3', 'keyword4'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  publisher: 'Your Name',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourdomain.com',
    siteName: 'Your Blog Name',
    title: 'Your Blog Name | Tagline',
    description: 'Your blog description here',
    images: [
      {
        url: '/og-image.jpg', // 1200x630px
        width: 1200,
        height: 630,
        alt: 'Your Blog Name',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Blog Name | Tagline',
    description: 'Your blog description here',
    creator: '@yourtwitterhandle',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code', // From Search Console
  },
};

export default function RootLayout({ children }) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
  const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID;

  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google Analytics */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {/* Google AdSense */}
        {ADSENSE_ID && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Newsreader font for headings */}
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header style={{
      borderBottom: '1px solid var(--color-border)',
      background: 'var(--color-background)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(10px)',
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--space-md)',
      }}>
        <a href="/" style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.5rem',
          fontWeight: 700,
          color: 'var(--color-primary)',
          borderBottom: 'none',
        }}>
          YourBlog
        </a>
        <nav style={{
          display: 'flex',
          gap: 'var(--space-md)',
        }}>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      marginTop: 'var(--space-2xl)',
      padding: 'var(--space-xl) 0',
      background: 'var(--color-surface)',
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'var(--space-lg)',
      }}>
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: 'var(--space-sm)' }}>
            About
          </h3>
          <p style={{ 
            color: 'var(--color-text-light)', 
            fontSize: '0.9rem',
            marginBottom: 0,
          }}>
            Your blog description. Share valuable insights and tutorials.
          </p>
        </div>
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: 'var(--space-sm)' }}>
            Quick Links
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/privacy">Privacy Policy</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/terms">Terms of Service</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/disclaimer">Disclaimer</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: 'var(--space-sm)' }}>
            Connect
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/rss.xml">RSS Feed</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container" style={{
        marginTop: 'var(--space-lg)',
        paddingTop: 'var(--space-lg)',
        borderTop: '1px solid var(--color-border)',
        textAlign: 'center',
        color: 'var(--color-text-light)',
        fontSize: '0.875rem',
      }}>
        <p style={{ marginBottom: 0 }}>
          © {new Date().getFullYear()} YourBlog. All rights reserved.
        </p>
        <p style={{ marginTop: '0.5rem', marginBottom: 0, fontSize: '0.8rem' }}>
          As an Amazon Associate, I earn from qualifying purchases.
        </p>
      </div>
    </footer>
  );
}
