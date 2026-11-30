import { useState, useMemo } from 'react';
import BlogCard from './BlogCard.jsx';

const PAGE_SIZE = 3;

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export default function BlogHomeInteractive({ articles, categories }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.categorySlug === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        article.title,
        article.intro,
        article.categoryName,
        article.langLabel || '',
        ...(article.tags || []),
        article.locationInfo?.city || '',
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [articles, selectedCategory, normalizedQuery]);

  const featuredArticles = useMemo(
    () => articles.filter((a) => a.featured).slice(0, 2),
    [articles]
  );

  const showFeatured = selectedCategory === 'all' && !normalizedQuery && featuredArticles.length > 0;
  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setVisibleCount(PAGE_SIZE);
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="blog-hero">
        <div className="container">
          <div className="blog-hero-inner">
            <span className="blog-eyebrow">ProWorker Worker Stories</span>
            <h1>Discover Local Skills, Services &amp; Stories</h1>
            <p className="blog-hero-lead">
              Meet skilled plumbers, electricians, carpenters, tailors, and beauticians near you—see their work, rates, and book directly with 0% commission.
            </p>

            <div className="blog-search-wrap" role="search">
              <span className="blog-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                </svg>
              </span>
              <input
                type="search"
                className="blog-search-input"
                placeholder="Search plumber, electrician, beauty parlour, Hindi..."
                aria-label="Search blog articles"
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="blog-search-clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchQuery('');
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="blog-filter-bar" aria-label="Blog categories">
        <div className="container">
          <div className="blog-categories-scroll">
            <button
              type="button"
              className={`blog-cat-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              All Stories ({articles.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                className={`blog-cat-pill ${selectedCategory === cat.slug ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange(cat.slug)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      {showFeatured && (
        <section className="blog-section" aria-labelledby="featured-heading">
          <div className="container">
            <div className="blog-section-head">
              <h2 id="featured-heading">Featured Stories</h2>
              <span className="blog-count-meta">Editor&apos;s picks</span>
            </div>

            <div className="blog-featured-grid">
              {featuredArticles.map((article) => {
                const imgSrc =
                  typeof article.featuredImage === 'string'
                    ? article.featuredImage
                    : article.featuredImage?.src;
                return (
                  <a
                    key={article.id}
                    href={`/blog/${article.id}/`}
                    className="blog-featured-card"
                  >
                    <div className="blog-featured-media">
                      <img src={imgSrc} alt={article.featuredImageAlt} loading="eager" />
                      <span className="blog-featured-badge">Featured</span>
                    </div>
                    <div className="blog-featured-body">
                      <div className="blog-meta-row">
                        <span className="blog-cat-tag">{article.categoryName}</span>
                        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                        <span>• {article.readTime}</span>
                      </div>
                      <h3>{article.title}</h3>
                      <p>{article.intro}</p>
                      <div className="blog-card-footer">
                        <span>See work &amp; rates</span>
                        <span aria-hidden="true">→</span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles Grid */}
      <section className="blog-section" aria-labelledby="latest-heading">
        <div className="container">
          <div className="blog-section-head">
            <h2 id="latest-heading">
              {selectedCategory === 'all'
                ? 'Latest Articles'
                : categories.find((c) => c.slug === selectedCategory)?.name || 'Articles'}
            </h2>
            <span className="blog-count-meta">
              Showing {visibleArticles.length} of {filteredArticles.length}{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {visibleArticles.length > 0 ? (
            <>
              <div className="blog-grid">
                {visibleArticles.map((article) => (
                  <BlogCard key={article.id} article={article} />
                ))}
              </div>

              <div className="blog-pagination">
                <p className="blog-pagination-info">
                  Viewing {visibleArticles.length} of {filteredArticles.length} articles
                </p>
                {hasMore && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load more articles
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="blog-empty">
              <h3>No matching articles yet</h3>
              <p>
                We don&apos;t have a demo article matching that filter or search term yet. Try clearing your filters to explore all stories.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                Show all articles
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
