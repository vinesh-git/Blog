import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getAllPosts, getPostBySlug } from '../../../lib/posts';
import AdSense from '../../../components/AdSense';
import NewsletterSignup from '../../../components/NewsletterSignup';

// Generate static params for all blog posts
export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const { title, excerpt, image, date, tags, author } = post.metadata;

  return {
    title,
    description: excerpt,
    keywords: tags,
    authors: [{ name: author }],
    openGraph: {
      title,
      description: excerpt,
      type: 'article',
      publishedTime: date,
      authors: [author],
      images: [
        {
          url: image || '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: excerpt,
      images: [image || '/og-image.jpg'],
    },
  };
}

export default async function BlogPost({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const { metadata, content } = post;
  const { title, date, readingTime, author, tags, image } = metadata;

  return (
    <article>
      {/* Article Header */}
      <header style={{
        padding: 'var(--space-2xl) 0 var(--space-xl)',
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div className="container content-wrapper">
          {/* Breadcrumbs */}
          <nav style={{
            fontSize: '0.875rem',
            marginBottom: 'var(--space-md)',
            color: 'var(--color-text-light)',
          }}>
            <a href="/" style={{ color: 'var(--color-text-light)' }}>Home</a>
            {' / '}
            <a href="/" style={{ color: 'var(--color-text-light)' }}>Blog</a>
            {' / '}
            <span>{title}</span>
          </nav>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div style={{ marginBottom: 'var(--space-sm)' }}>
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    marginRight: '0.5rem',
                    marginBottom: '0.5rem',
                    fontSize: '0.875rem',
                    background: 'var(--color-background)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--border-radius-sm)',
                    color: 'var(--color-accent)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 style={{ marginBottom: 'var(--space-md)' }}>{title}</h1>

          {/* Meta info */}
          <div style={{
            display: 'flex',
            gap: 'var(--space-md)',
            flexWrap: 'wrap',
            fontSize: '0.9rem',
            color: 'var(--color-text-light)',
          }}>
            <span>By {author}</span>
            <span>•</span>
            <time dateTime={date}>
              {new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span>•</span>
            <span>{readingTime}</span>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {image && (
        <div className="container" style={{ marginTop: 'var(--space-xl)' }}>
          <div className="content-wrapper">
            <Image
              src={image}
              alt={title}
              width={1200}
              height={630}
              priority
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: 'var(--border-radius)',
                boxShadow: 'var(--shadow-lg)',
              }}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container" style={{ marginTop: 'var(--space-xl)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr min(680px, 100%) 1fr',
          gap: 'var(--space-lg)',
        }}>
          {/* Left sidebar - sticky ads */}
          <aside style={{
            position: 'sticky',
            top: '100px',
            height: 'fit-content',
          }}>
            <AdSense slot="1111111111" format="vertical" />
          </aside>

          {/* Article content */}
          <div className="prose" style={{ gridColumn: '2' }}>
            {/* Schema.org structured data */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  '@context': 'https://schema.org',
                  '@type': 'BlogPosting',
                  headline: title,
                  image: image || '/og-image.jpg',
                  datePublished: date,
                  dateModified: date,
                  author: {
                    '@type': 'Person',
                    name: author,
                  },
                  publisher: {
                    '@type': 'Organization',
                    name: 'Your Blog Name',
                    logo: {
                      '@type': 'ImageObject',
                      url: '/logo.png',
                    },
                  },
                  description: metadata.excerpt,
                }),
              }}
            />

            {/* Render markdown as HTML */}
            <div 
              dangerouslySetInnerHTML={{ __html: convertMarkdownToHTML(content) }}
              style={{ fontSize: '1.0625rem', lineHeight: 1.7 }}
            />

            {/* In-content ad */}
            <div style={{ margin: 'var(--space-xl) 0' }}>
              <AdSense slot="2222222222" format="rectangle" />
            </div>

            {/* Author bio */}
            <div style={{
              marginTop: 'var(--space-2xl)',
              padding: 'var(--space-lg)',
              background: 'var(--color-surface)',
              borderRadius: 'var(--border-radius)',
              border: '1px solid var(--color-border)',
            }}>
              <h3 style={{ fontSize: '1.125rem', marginTop: 0 }}>About the Author</h3>
              <p style={{ 
                color: 'var(--color-text-light)',
                marginBottom: 0,
              }}>
                {author} is a web developer and content creator. Follow on{' '}
                <a href="https://twitter.com/yourhandle">Twitter</a> for more insights.
              </p>
            </div>

            {/* Newsletter signup */}
            <div style={{ marginTop: 'var(--space-xl)' }}>
              <NewsletterSignup
                heading="Enjoyed this article?"
                subheading="Subscribe to get more content like this delivered to your inbox weekly."
              />
            </div>

            {/* End-of-post ad */}
            <div style={{ marginTop: 'var(--space-xl)' }}>
              <AdSense slot="3333333333" format="horizontal" />
            </div>
          </div>

          {/* Right sidebar - sticky ads */}
          <aside style={{
            position: 'sticky',
            top: '100px',
            height: 'fit-content',
          }}>
            <AdSense slot="4444444444" format="vertical" />
          </aside>
        </div>
      </div>
    </article>
  );
}

// Simple markdown to HTML converter
function convertMarkdownToHTML(markdown) {
  let html = markdown;
  
  // Headers
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
  
  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  
  // Lists
  html = html.replace(/^\- (.*$)/gim, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
  
  // Paragraphs
  html = html.split('\n\n').map(para => {
    if (!para.startsWith('<')) {
      return `<p>${para}</p>`;
    }
    return para;
  }).join('\n');
  
  return html;
}
