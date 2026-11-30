import { useState } from 'react';

export default function BlogShare({ title, url }) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="blog-share-box" aria-label="Share this article">
      <span className="blog-share-label">Share this article</span>
      <div className="blog-share-actions">
        <button type="button" className="blog-share-btn" onClick={handleCopy}>
          {copied ? 'Copied link ✓' : 'Copy link'}
        </button>
        <a
          href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-share-btn"
        >
          WhatsApp
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-share-btn"
        >
          X / Twitter
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-share-btn"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}
