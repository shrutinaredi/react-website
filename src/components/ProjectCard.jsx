import ProjectArt from "./ProjectArt.jsx";
import { Arrow } from "./Icon.jsx";
import { ext } from "./hooks.js";

export default function ProjectCard({ p, full = false, style }) {
  const Tag = p.link ? "a" : "article";
  const linkProps = p.link ? { href: p.link, ...ext(p.link) } : {};
  return (
    <Tag className={`card${full ? " full" : ""}`} style={style} {...linkProps}>
      <div className="card-art"><ProjectArt kind={p.art} /></div>
      <div className="card-body">
        <p className="kind">{p.kind}</p>
        <h3>{p.title}{p.link && <Arrow />}</h3>
        <p className="sum">{p.summary}</p>
        {p.metric && (
          <p className="metric"><b>{p.metric}</b> {p.metricLabel}</p>
        )}
        {full && p.points.length > 0 && (
          <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        )}
        <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </Tag>
  );
}
