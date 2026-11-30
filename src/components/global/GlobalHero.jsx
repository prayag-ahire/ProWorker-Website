import GlobalWaitlistForm from './GlobalWaitlistForm';
import GlobalProfileMock from './GlobalProfileMock';
import { GLOBAL_TRADES } from '../../data/globalPricing';

export default function GlobalHero() {
  return (
    <section className="global-hero" id="waitlist">
      <div className="container global-hero-grid">
        <div className="global-hero-copy">
          <h1>
            LinkedIn
            <br />
            for <span className="global-hero-accent">workers.</span>
          </h1>
          <p className="global-hero-sub">
            <span className="global-hero-sub-short">
              Post finished jobs with photos, video and your price. Get called directly. From
              $7/month.
            </span>
            <span className="global-hero-sub-long">
              Finish a job, post it with photos or video and your price. Clients see the work and
              the price, then call you or browse more of your work. From $7/month.
            </span>
          </p>

          <GlobalWaitlistForm id="waitlist-email" source="global_hero" />

          <ul className="global-trust">
            <li>No lead fees</li>
            <li>No commission</li>
            <li>Cancel anytime</li>
          </ul>

          <div className="global-trades global-hide-mobile" aria-label="Trades on ProWorker">
            {GLOBAL_TRADES.map((trade) => (
              <span key={trade} className="global-trade-chip">
                {trade}
              </span>
            ))}
          </div>
        </div>

        <div className="global-hide-mobile">
          <GlobalProfileMock />
        </div>
      </div>
    </section>
  );
}
