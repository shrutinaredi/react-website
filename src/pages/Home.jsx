import { useState } from "react";
import { Link } from "react-router";
import { links, tldr } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { experience } from "../data/experience.js";
import { stack, groups } from "../data/stack.js";
import DuskHero from "../components/DuskHero.jsx";
import ProjectArt from "../components/ProjectArt.jsx";
import { Arrow } from "../components/Icon.jsx";
import { SecHead } from "./shared.jsx";

// "a *b* c" → a <b>b</b> c
const lit = (s) => s.split("*").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

export default function Home() {
  const [active, setActive] = useState(0);
  const work = projects.slice(0, 4);
  const recent = experience.filter((x) => x.type === "work" || x.id === "uw").slice(0, 4);

  return (
    <>
      <DuskHero />

      <div className="evening grain">

      <section className="wrap stanza" aria-labelledby="tldr">
        <h2 id="tldr" className="stanza-label">In short</h2>
        <ol className="stanza-lines">
          {tldr.map((line, i) => (
            <li key={i} className="stanza-v">{lit(line)}</li>
          ))}
        </ol>
      </section>

      <section className="wrap block">
        <SecHead title="Selected work" to="/projects" cta={`All ${projects.length} projects`} />
        <div className="selected">
          <ol className="work-list">
            {work.map((p, i) => (
              <li key={p.id}>
                <Link
                  to={`/projects/${p.id}`}
                  className={i === active ? "on" : undefined}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="work-n tnum">{String(i + 1).padStart(2, "0")}</span>
                  <span className="work-t"><b>{p.title}</b><span>{p.kind}</span></span>
                  {p.metric && <span className="work-m">{p.metric}</span>}
                </Link>
              </li>
            ))}
          </ol>
          <aside className="work-peek play">
            <div className="work-art" key={work[active].id} aria-hidden="true"><ProjectArt kind={work[active].art} /></div>
            <p>{work[active].summary}</p>
            {work[active].metric && <p className="work-peek-m"><b>{work[active].metric}</b> {work[active].metricLabel}</p>}
            <Link className="more" to={`/projects/${work[active].id}`} tabIndex={-1}>Read the case study <Arrow dir="e" /></Link>
          </aside>
        </div>
      </section>

      <section className="wrap block">
        <SecHead title="Experience" to="/experience" cta="Full timeline" />
        <ol className="road">
          {recent.map((x) => (
            <li key={x.id}>
              <Link to="/experience">
                <span className="road-when tnum">{x.when}</span>
                <span className="road-org">{x.org}{x.now && <i>now</i>}</span>
                <span className="road-role">{x.role}</span>
                <Arrow dir="e" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap block">
        <SecHead title="Stack" to="/stack" cta="What I use and where" />
        <div className="kit">
          {groups.map((g) => (
            <div key={g}>
              <h3>{g}</h3>
              <p>
                {stack.filter((s) => s.group === g).map((s, i) => (
                  <span key={s.name} className={s.level}>{i > 0 && <span className="kit-sep" aria-hidden="true"> · </span>}{s.name}</span>
                ))}
              </p>
            </div>
          ))}
        </div>
        <p className="kit-key"><span className="core">Bright</span> is what I use every day.</p>
      </section>

      <section className="night">
        <div className="wrap night-grid">
          <div>
            <h2>Building something<br /> that has to <em>hold up</em>?</h2>
            <p>I’m looking for full-time software engineering roles from 2027. My inbox is open.</p>
            <div className="night-cta">
              {links.email && <a className="btn glow" href={`mailto:${links.email}`}>{links.email}</a>}
              {links.linkedin && <a className="btn line" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>}
              {links.github && <a className="btn line" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}
              {links.resume && <a className="btn line" href={links.resume} target="_blank" rel="noopener noreferrer">Résumé <Arrow /></a>}
            </div>
          </div>
          <Link className="off-clock" to="/about">
            <small>Off the clock</small>
            <b>Poems, teaching, and Madison winters.</b>
            <span>About me <Arrow dir="e" /></span>
          </Link>
        </div>
      </section>
      </div>
    </>
  );
}
