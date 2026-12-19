import { Link } from "react-router";
import ProjectArt from "./ProjectArt.jsx";
import { Arrow } from "./Icon.jsx";

// The whole card opens the project's case study; any code link lives on that page.
export default function ProjectCard({ p, full = false, style }) {
  return (
    <Link to={`/projects/${p.id}`} className={`card${full ? " full" : ""}`} style={style}>
      <div className="card-art"><ProjectArt kind={p.art} /></div>
      <div className="card-body">
        <p className="kind">{p.kind}</p>
        <h3>{p.title} <Arrow dir="e" /></h3>
        <p className="sum">{p.summary}</p>
        {p.metric && (
          <p className="metric"><b>{p.metric}</b> {p.metricLabel}</p>
        )}
        {full && p.points.length > 0 && (
          <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        )}
        <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </Link>
  );
}
