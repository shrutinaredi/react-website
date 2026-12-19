import { orgs } from "../data/profile.js";

// An inline company name that opens a small card on hover or focus.
export default function Org({ id }) {
  const o = orgs[id];
  return (
    <span className="org" tabIndex={0}>
      <span className="org-mark" style={{ "--tone": o.tone }} aria-hidden="true">{o.mark}</span>
      {o.name}
      <span className="org-card" role="tooltip">
        <b>{o.name}</b>
        <span>{o.line}</span>
        <small>{o.note}</small>
      </span>
    </span>
  );
}
