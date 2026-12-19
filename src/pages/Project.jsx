import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { projects } from "../data/projects.js";
import ProjectArt from "../components/ProjectArt.jsx";
import { Arrow } from "../components/Icon.jsx";
import { ext } from "../components/hooks.js";
import NotFound from "./NotFound.jsx";

// One case study per project, built from projects.js.
// Optional fields: role, problem, hard, outcome. A section only shows when it has words.
export default function Project() {
  const { id } = useParams();
  const i = projects.findIndex((p) => p.id === id);
  const p = projects[i];
  const [on, setOn] = useState(p?.problem ? "problem" : "built");

  const [what, when] = p ? (p.kind.includes(" · ") ? p.kind.split(" · ") : [p.kind, ""]) : [];
  const sections = p ? [
    p.problem && { id: "problem", title: "The problem" },
    { id: "built", title: "What I built" },
    p.hard && { id: "hard", title: "The hard part" },
    (p.metric || p.outcome) && { id: "result", title: "Result" },
  ].filter(Boolean) : [];

  // Light up the contents entry for whichever section is in view.
  useEffect(() => {
    if (!p) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver((es) => {
      const hit = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setOn(hit.target.id);
    }, { rootMargin: "-20% 0px -60% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [id]);

  if (!p) return <NotFound />;
  const next = projects[(i + 1) % projects.length];
  const facts = [
    p.role && ["Role", p.role],
    when && ["When", when],
    p.stack.length > 0 && ["Stack", p.stack.join(", ")],
    p.metric && ["Result", `${p.metric} ${p.metricLabel}`],
  ].filter(Boolean);

  return (
    <>
      <header className="case-head wrap rise">
        <Link className="back" to="/projects"><Arrow dir="w" /> All work</Link>
        <p className="case-eyebrow">Case study · {what}</p>
        <h1>{p.title}</h1>
        <p className="case-sum">{p.summary}</p>
        {facts.length > 0 && (
          <dl className="case-facts">
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        )}
      </header>

      <div className={`wrap case-body${sections.length > 1 ? "" : " solo"}`}>
        {sections.length > 1 && (
          <nav className="case-toc" aria-label="On this page">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={on === s.id ? "on" : undefined}>{s.title}</a>
            ))}
          </nav>
        )}

        <article className="case-text">
          {p.problem && (<><h2 id="problem">The problem</h2><p>{p.problem}</p></>)}

          <h2 id="built">What I built</h2>
          {p.points.length > 0 && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
          <figure className="case-fig play">
            <ProjectArt kind={p.art} />
          </figure>
          {p.link && <a className="more" href={p.link} {...ext(p.link)}>See the code <Arrow /></a>}

          {p.hard && (<><h2 id="hard">The hard part</h2><p>{p.hard}</p></>)}

          {(p.metric || p.outcome) && (
            <>
              <h2 id="result">Result</h2>
              {p.metric && <p className="case-metric"><b>{p.metric}</b> <span>{p.metricLabel}</span></p>}
              {p.outcome && <p>{p.outcome}</p>}
            </>
          )}
        </article>
      </div>

      <Link className="case-next" to={`/projects/${next.id}`}>
        <span className="wrap">
          <small>Next project</small>
          <b>{next.title}{"\u00a0"}<Arrow dir="e" /></b>
        </span>
      </Link>
    </>
  );
}
