import { getAllPosts } from '../lib/posts';
import BlogCard from '../components/BlogCard';
import AdSense from '../components/AdSense';
import NewsletterSignup from '../components/NewsletterSignup';

export const metadata = {
  title: 'Home',
  description: 'Read our latest articles on web development, AI tools, and productivity.',
};

export default async function HomePage() {
  const posts = await getAllPosts();

  return (
    <>
      {/* Hero Section */}
      <section style={{
        padding: 'var(--space-2xl) 0 var(--space-xl)',
        background: 'linear-gradient(135deg, var(--color-surface) 0%, var(--color-background) 100%)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div className="container content-wrapper text-center">
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            marginBottom: 'var(--space-md)',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Learn. Build. Grow.
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: 'var(--color-text-light)',
            maxWidth: '600px',
            margin: '0 auto var(--space-lg)',
          }}>
            Practical guides, tutorials, and insights to help you master modern web development
            and AI tools.
          </p>
          <NewsletterSignup inline />
        </div>
      </section>

      {/* Above-the-fold Ad */}
      <div className="container" style={{ marginTop: 'var(--space-xl)' }}>
        <AdSense
          slot="1234567890"
          format="horizontal"
          style={{ marginBottom: 'var(--space-xl)' }}
        />
      </div>

      {/* Featured Post */}
      {posts.length > 0 && (
        <section className="container" style={{ marginBottom: 'var(--space-2xl)' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--space-xl)',
            alignItems: 'start',
          }}>
            {/* Main featured post */}
            <div style={{ gridColumn: posts.length === 1 ? 'span 1' : 'span 2' }}>
              <BlogCard post={posts[0]} featured />
            </div>
            
            {/* Secondary featured posts */}
            {posts.slice(1, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* In-content Ad */}
      <div className="container">
        <AdSense
          slot="9876543210"
          format="rectangle"
          style={{ marginBottom: 'var(--space-xl)' }}
        />
      </div>

      {/* Recent Posts Grid */}
      <section className="container" style={{ marginBottom: 'var(--space-2xl)' }}>
        <h2 style={{
          fontSize: '2rem',
          marginBottom: 'var(--space-lg)',
          paddingBottom: 'var(--space-sm)',
          borderBottom: '2px solid var(--color-border)',
        }}>
          Recent Articles
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 'var(--space-lg)',
        }}>
          {posts.slice(3).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{
        background: 'var(--color-surface)',
        padding: 'var(--space-2xl) 0',
        marginTop: 'var(--space-2xl)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div className="container content-wrapper text-center">
          <h2 style={{ marginBottom: 'var(--space-md)' }}>
            Never Miss an Update
          </h2>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--color-text-light)',
            marginBottom: 'var(--space-lg)',
          }}>
            Get weekly insights, tutorials, and exclusive content delivered to your inbox.
          </p>
          <NewsletterSignup />
        </div>
      </section>

      {/* Bottom Ad */}
      <div className="container" style={{ marginTop: 'var(--space-xl)' }}>
        <AdSense
          slot="5555555555"
          format="horizontal"
        />
      </div>
    </>
  );
}
