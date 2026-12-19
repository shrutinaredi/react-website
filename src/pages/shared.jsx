import { Link } from "react-router";
import { Arrow } from "../components/Icon.jsx";

export function SecHead({ title, to, cta, note }) {
  return (
    <div className="sec-head">
      <h2>{title}</h2>
      {note && <p>{note}</p>}
      {to && <Link className="more" to={to}>{cta} <Arrow dir="e" /></Link>}
    </div>
  );
}

// Page title block. `accent` is set in the italic serif.
export function PageHead({ title, accent, after = "", lede }) {
  return (
    <header className="page-head wrap rise">
      <h1>{title} <em>{accent}</em>{after}</h1>
      {lede && <p>{lede}</p>}
    </header>
  );
}

// Staggered entrance: <div {...rise(2)}>
export const rise = (n) => ({ className: "rise", style: { "--i": n } });
