import GlobalWaitlistForm from './GlobalWaitlistForm';

export default function GlobalFinalCta() {
  return (
    <section id="join" className="global-final global-hide-mobile">
      <div className="container global-final-inner">
        <h2>Be first on ProWorker.</h2>
        <p>Get early access when we open. Your work deserves a profile.</p>
        <GlobalWaitlistForm id="waitlist-email-final" tone="dark" source="global_final" />
      </div>
    </section>
  );
}
