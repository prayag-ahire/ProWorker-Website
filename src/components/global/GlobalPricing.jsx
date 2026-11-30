import { GLOBAL_PLANS } from '../../data/globalPricing';

export default function GlobalPricing() {
  return (
    <section id="pricing" className="global-section">
      <div className="container">
        <div className="global-section-header">
          <p className="global-eyebrow">Pricing</p>
          <h2>One simple plan for workers.</h2>
          <p className="global-section-lead">
            Everything included. Pick monthly or save with yearly.
          </p>
        </div>

        <div className="global-pricing-grid">
          {GLOBAL_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`global-plan ${plan.highlight ? 'is-featured' : ''}`}
            >
              {plan.highlight && <span className="global-plan-badge">Best value</span>}
              <h3>{plan.name}</h3>
              <div className="global-plan-price">
                <strong>${plan.price}</strong>
                <span>/ {plan.period}</span>
              </div>
              <p className="global-plan-blurb">{plan.blurb}</p>
              <ul className="global-plan-features">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className="global-plan-cta" href="#waitlist">
                Join the waitlist
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
