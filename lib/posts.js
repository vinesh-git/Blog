import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const postsDirectory = path.join(process.cwd(), 'content/posts');

// Get all post slugs
export function getPostSlugs() {
  try {
    const files = fs.readdirSync(postsDirectory);
    return files
      .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'))
      .map((file) => file.replace(/\.mdx?$/, ''));
  } catch (error) {
    console.error('Error reading posts directory:', error);
    return [];
  }
}

// Get single post by slug
export async function getPostBySlug(slug) {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    
    // Try .mdx first, then .md
    let fileContents;
    try {
      fileContents = fs.readFileSync(fullPath, 'utf8');
    } catch {
      const mdPath = path.join(postsDirectory, `${slug}.md`);
      fileContents = fs.readFileSync(mdPath, 'utf8');
    }

    const { data, content } = matter(fileContents);
    const stats = readingTime(content);

    return {
      slug,
      metadata: {
        title: data.title || 'Untitled',
        excerpt: data.excerpt || '',
        date: data.date || new Date().toISOString(),
        author: data.author || 'Anonymous',
        tags: data.tags || [],
        image: data.image || null,
        readingTime: stats.text,
      },
      content,
    };
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error);
    return null;
  }
}

// Get all posts with metadata
export async function getAllPosts() {
  const slugs = getPostSlugs();
  const posts = await Promise.all(
    slugs.map((slug) => getPostBySlug(slug))
  );

  // Filter out null posts and sort by date
  return posts
    .filter((post) => post !== null)
    .sort((a, b) => {
      const dateA = new Date(a.metadata.date);
      const dateB = new Date(b.metadata.date);
      return dateB - dateA; // Most recent first
    });
}

// Get posts by tag
export async function getPostsByTag(tag) {
  const allPosts = await getAllPosts();
  return allPosts.filter((post) =>
    post.metadata.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

// Get related posts by tags
export async function getRelatedPosts(currentSlug, tags, limit = 3) {
  const allPosts = await getAllPosts();
  
  // Find posts with matching tags, excluding current post
  const related = allPosts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => {
      const matchingTags = post.metadata.tags.filter((tag) =>
        tags.includes(tag)
      );
      return {
        ...post,
        relevance: matchingTags.length,
      };
    })
    .filter((post) => post.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, limit);

  return related;
}
