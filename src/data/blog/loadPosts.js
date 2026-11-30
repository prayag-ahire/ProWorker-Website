import { BLOG_ARTICLES } from './articles.js';
import { CATEGORY_MAP } from './categories.js';

const mdModules = import.meta.glob('../../content/blog/*.md', { eager: true });

function normalizeMarkdownPost(path, mod) {
  const filename = path.split('/').pop()?.replace(/\.md$/, '') || '';
  if (!filename || filename.startsWith('_') || filename.toLowerCase() === 'readme') {
    return null;
  }

  const fm = mod.frontmatter || {};
  const id = String(fm.id || filename);
  const categorySlug = fm.categorySlug || 'professional-services';
  const categoryName =
    fm.categoryName || CATEGORY_MAP[categorySlug]?.name || 'General';

  const headings = typeof mod.getHeadings === 'function' ? mod.getHeadings() : [];
  const tocHeadings = headings
    .filter((h) => h.depth === 2 || h.depth === 3)
    .map((h) => ({ id: h.slug, label: h.text, depth: h.depth }));

  return {
    id,
    slug: fm.slug || id,
    title: fm.title || `ProWorker Story #${id}`,
    metaTitle: fm.metaTitle || `${fm.title || `Story #${id}`} | ProWorker Blog`,
    metaDescription: fm.metaDescription || fm.intro || '',
    keywords: fm.keywords || '',
    categorySlug,
    categoryName,
    tags: Array.isArray(fm.tags) ? fm.tags : [],
    publishedAt: fm.publishedAt || '2026-11-26',
    updatedAt: fm.updatedAt || fm.publishedAt || '2026-11-26',
    readTime: fm.readTime || '4 min read',
    author: fm.author || 'ProWorker Editorial',
    featured: Boolean(fm.featured),
    hasDemoProfiles: Boolean(fm.hasDemoProfiles),
    demoDisclaimer: fm.demoDisclaimer || '',
    featuredImage: fm.featuredImage || '/og-image.jpg',
    featuredImageAlt: fm.featuredImageAlt || fm.title || 'ProWorker Blog',
    featuredImageCaption: fm.featuredImageCaption || '',
    intro: fm.intro || '',
    markdownContent: mod.Content || null,
    tocHeadings,
    relatedSlugs: Array.isArray(fm.relatedIds) ? fm.relatedIds.map(String) : [],
  };
}

export function getAllPosts() {
  const markdownPosts = Object.entries(mdModules)
    .map(([path, mod]) => normalizeMarkdownPost(path, mod))
    .filter(Boolean);

  const combined = [...markdownPosts, ...BLOG_ARTICLES];

  // Deduplicate by id (markdown overrides static if same id)
  const seen = new Set();
  const unique = [];
  for (const post of combined) {
    const key = String(post.id);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(post);
    }
  }

  return unique.sort((a, b) => {
    const dateDiff = new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    if (dateDiff !== 0) return dateDiff;
    return Number(b.id) - Number(a.id);
  });
}

export function getRelatedPosts(post, allPosts, limit = 3) {
  if (!post) return [];
  const related = (post.relatedSlugs || [])
    .map((key) => allPosts.find((p) => p.id === String(key) || p.slug === key))
    .filter(Boolean);

  if (related.length >= limit) return related.slice(0, limit);
  const extras = allPosts.filter(
    (item) => item.id !== post.id && !related.some((r) => r.id === item.id)
  );
  return [...related, ...extras].slice(0, limit);
}
