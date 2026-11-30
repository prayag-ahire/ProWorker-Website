import { useEffect, useState } from 'react';

export default function GlobalNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`global-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container global-nav-inner">
        <a href="/" className="global-logo" aria-label="ProWorker home">
          <span className="logo-pro">Pro</span>
          <span className="logo-worker">Worker</span>
        </a>
        <nav className="global-nav-links" aria-label="Primary">
          <a href="#pricing">Pricing</a>
          <a href="#feedback">Feedback</a>
          <a href="/in" className="global-nav-india">
            India
          </a>
        </nav>
      </div>
    </header>
  );
}
