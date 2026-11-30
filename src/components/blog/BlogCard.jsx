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

export default function BlogCard({ article }) {
  const imageSrc =
    typeof article.featuredImage === 'string'
      ? article.featuredImage
      : article.featuredImage?.src;

  return (
    <a href={`/blog/${article.id}/`} className="blog-card">
      <div className="blog-card-media">
        <img
          src={imageSrc}
          alt={article.featuredImageAlt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="blog-card-body">
        <div className="blog-meta-row">
          <span className="blog-cat-tag">{article.categoryName}</span>
          {article.langLabel && (
            <span className="blog-lang-tag">{article.langLabel}</span>
          )}
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <span>• {article.readTime}</span>
        </div>
        <h3 className="blog-card-title">{article.title}</h3>
        <p className="blog-card-excerpt">{article.intro}</p>
        <div className="blog-card-footer">
          <span>See work &amp; rates</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </a>
  );
}
