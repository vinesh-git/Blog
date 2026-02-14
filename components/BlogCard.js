import Image from 'next/image';
import Link from 'next/link';

export default function BlogCard({ post, featured = false }) {
  const { slug, metadata } = post;
  const { title, excerpt, date, readingTime, author, tags, image } = metadata;

  const cardStyle = {
    display: 'flex',
    flexDirection: featured ? 'column' : 'column',
    background: 'var(--color-background)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--border-radius)',
    overflow: 'hidden',
    transition: 'all var(--transition-base)',
    height: '100%',
  };

  const hoverStyle = `
    .blog-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
      border-color: var(--color-accent);
    }
    .blog-card:hover .card-image {
      transform: scale(1.05);
    }
  `;

  return (
    <>
      <style>{hoverStyle}</style>
      <article className="blog-card" style={cardStyle}>
        {/* Image */}
        {image && (
          <Link href={`/blog/${slug}`} style={{ borderBottom: 'none' }}>
            <div style={{
              position: 'relative',
              width: '100%',
              height: featured ? '400px' : '220px',
              overflow: 'hidden',
              background: 'var(--color-surface)',
            }}>
              <Image
                className="card-image"
                src={image}
                alt={title}
                fill
                style={{
                  objectFit: 'cover',
                  transition: 'transform var(--transition-slow)',
                }}
              />
            </div>
          </Link>
        )}

        {/* Content */}
        <div style={{
          padding: featured ? 'var(--space-lg)' : 'var(--space-md)',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}>
          {/* Tags */}
          {tags && tags.length > 0 && (
            <div style={{ marginBottom: 'var(--space-xs)' }}>
              <span style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--color-accent)',
                fontWeight: 600,
              }}>
                {tags[0]}
              </span>
            </div>
          )}

          {/* Title */}
          <h3 style={{
            fontSize: featured ? '1.75rem' : '1.25rem',
            marginBottom: 'var(--space-xs)',
            lineHeight: 1.3,
          }}>
            <Link
              href={`/blog/${slug}`}
              style={{
                color: 'var(--color-primary)',
                textDecoration: 'none',
                borderBottom: 'none',
              }}
            >
              {title}
            </Link>
          </h3>

          {/* Excerpt */}
          <p style={{
            color: 'var(--color-text-light)',
            fontSize: featured ? '1rem' : '0.9rem',
            marginBottom: 'var(--space-md)',
            lineHeight: 1.6,
            flex: 1,
          }}>
            {excerpt}
          </p>

          {/* Meta info */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.875rem',
            color: 'var(--color-text-light)',
            paddingTop: 'var(--space-sm)',
            borderTop: '1px solid var(--color-border)',
          }}>
            <div>
              <span>{author}</span>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
              <time dateTime={date}>
                {new Date(date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </time>
              <span>•</span>
              <span>{readingTime}</span>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
