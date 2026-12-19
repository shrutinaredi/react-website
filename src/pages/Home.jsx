import { Link } from "react-router";
import { profile, links, tldr, numbers } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { experience } from "../data/experience.js";
import { stack } from "../data/stack.js";
import Photo from "../components/Photo.jsx";
import Org from "../components/Org.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Icon, { Arrow } from "../components/Icon.jsx";
import { useCopy } from "../components/hooks.js";
import { SecHead } from "./shared.jsx";

export default function Home() {
  const [copied, copy] = useCopy();
  const core = stack.filter((s) => s.name !== "React Native");
  const recent = experience.filter((x) => x.type === "work" || x.id === "uw").slice(0, 4);

  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <p className="status rise" style={{ "--i": 0 }}><span className="live" aria-hidden="true" />{profile.status}</p>
          <h1 className="rise" style={{ "--i": 1 }}>
            <span className="hi">Hi, I'm {profile.name}.</span> I build the <em>quiet layer</em> under products.
          </h1>
          <p className="intro rise" style={{ "--i": 2 }}>
            I'm a software engineer finishing my MS in Computer Science at <Org id="uw" />. Before that I spent
            three years building risk software for 200+ partner banks at <Org id="mastercard" />, and right now I'm
            building an AI revenue engine with LLM agents at <Org id="outmarket" />.
          </p>
          <div className="cta rise" style={{ "--i": 3 }}>
            <Link className="btn primary" to="/projects">See what I've built <Arrow dir="e" /></Link>
            {links.email && (
              <button type="button" className="btn" onClick={() => copy(links.email)}>
                {copied ? "Copied to clipboard" : "Copy email"}
              </button>
            )}
          </div>
        </div>
        <div className="rise" style={{ "--i": 2 }}><Photo /></div>
      </section>

      <section className="wrap split rise" style={{ "--i": 4 }}>
        <div className="split-side">
          <h2>TL;DR</h2>
          <p>The thirty-second version.</p>
        </div>
        <dl className="tldr">
          {tldr.map((r) => (
            <div key={r.k}><dt>{r.k}</dt><dd>{r.v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap nums">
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
