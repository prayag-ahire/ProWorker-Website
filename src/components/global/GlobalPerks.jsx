import { GLOBAL_PERKS } from '../../data/globalPricing';

export default function GlobalPerks() {
  return (
    <section className="global-perks" aria-label="Why ProWorker">
      <div className="container">
        <p className="global-eyebrow global-show-mobile">How it works</p>
        <div className="global-perks-grid">
          {GLOBAL_PERKS.map((perk, index) => (
            <article key={perk.title} className="global-perk">
              <span className="global-perk-num">0{index + 1}</span>
              <h3>{perk.title}</h3>
              <p>{perk.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
