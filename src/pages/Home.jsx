import { Link } from "react-router";
import { links, tldr, numbers } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { experience } from "../data/experience.js";
import { stack } from "../data/stack.js";
import DuskHero from "../components/DuskHero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Icon, { Arrow } from "../components/Icon.jsx";
import { SecHead } from "./shared.jsx";

// "a *b* c" → a <em>b</em> c
const lit = (s) => s.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));

export default function Home() {
  const core = stack.filter((s) => s.name !== "React Native");
  const recent = experience.filter((x) => x.type === "work" || x.id === "uw").slice(0, 4);

  return (
    <>
      <DuskHero />

      <section className="wrap stanza" aria-labelledby="tldr">
        <h2 id="tldr" className="stanza-label">TL;DR</h2>
        <ol className="stanza-lines">
          {tldr.map((r, i) => (
            <li key={r.k} style={{ "--i": i }}>
              <span className="stanza-k">{r.k}</span>
              <span className="stanza-v">{lit(r.v)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap figures" aria-label="In numbers">
        {numbers.map((n) => (
          <div key={n.n}><b>{n.n}</b><span>{n.l}</span></div>
        ))}
      </section>

      <section className="wrap block">
        <SecHead title="Selected projects" to="/projects" cta="All projects" />
        <div className="grid3">
          {projects.slice(0, 3).map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="wrap block">
        <SecHead title="Experience" to="/experience" cta="Full timeline" />
        <ol className="xp-mini">
          {recent.map((x) => (
            <li key={x.id}>
              <Link to="/experience">
                <span className="when tnum">{x.when}</span>
                <span className="what"><b>{x.org}</b><span>{x.role}</span></span>
                {x.now && <span className="now-tag">Now</span>}
                <Arrow dir="e" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="block strip">
        <div className="wrap"><SecHead title="Stack" to="/stack" cta="What I use and where" /></div>
        <div className="marquee" aria-label="Technologies I work with">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <ul key={dup} aria-hidden={dup === 1}>
                {core.map((s) => (
                  <li key={s.name}><Icon icon={s.icon} label={s.name} size={20} />{s.name}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="hello">
          <h2>Building something that has to <em>hold up</em>? Let's talk.</h2>
          <div className="hello-actions">
            {links.email && <a className="btn invert" href={`mailto:${links.email}`}>{links.email}</a>}
            {links.linkedin && <a className="btn ghost" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>}
            {links.resume && <a className="btn ghost" href={links.resume} target="_blank" rel="noopener noreferrer">Résumé <Arrow /></a>}
          </div>
        </div>
      </section>
    </>
  );
}
