import { profile, facts } from "../data/profile.js";

// The home page opens on the evening the portrait was taken: the page's sky is
// painted from colours sampled along the photo's edge, and the photo fades into it.
// The horizon sits at the same height in both (45.3% down), so it runs straight across.
export default function DuskHero() {
  return (
    <section className="dusk" aria-label="Introduction">
      <div className="dusk-line" aria-hidden="true" />
      <figure className="dusk-photo">
        <img src="/dusk.jpg" alt={`${profile.fullName} on a frozen lake at sunset`} width="720" height="1280" />
      </figure>

      <div className="dusk-sky">
        <h1 className="dusk-name">
          <span>Shruti</span> <span>Agarwal</span>
        </h1>
      </div>

      <div className="dusk-snow">
        <p className="dusk-lede">
          I build agentic software end to end: the LLM agents, the data pipelines that feed them, and the product people use. Before that, I spent 3 years at Mastercard building the core of its risk management system, which powered compliance reporting for 200+ banks.
        </p>
        <dl className="dusk-facts">
          {facts.map((f) => (
            <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
