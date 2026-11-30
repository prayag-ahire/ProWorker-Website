export default function GlobalFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="global-footer">
      <div className="container global-footer-inner">
        <div className="global-footer-brand">
          <div>
            <span className="logo-pro">Pro</span>
            <span className="logo-worker">Worker</span>
          </div>
          <p>LinkedIn for workers.</p>
        </div>
        <nav className="global-footer-links" aria-label="Footer">
          <a href="#pricing">Pricing</a>
          <a href="#feedback">Feedback</a>
          <a href="/in">ProWorker India</a>
          <a href="/privacy">Privacy</a>
        </nav>
        <p className="global-footer-copy">© {year} ProWorker</p>
      </div>
    </footer>
  );
}
