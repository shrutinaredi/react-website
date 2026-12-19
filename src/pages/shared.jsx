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

// Page title block: the title in the display face, a lede, and a short horizon line under both.
export function PageHead({ title, lede }) {
  return (
    <header className="page-head wrap rise">
      <h1>{title}</h1>
      {lede && <p>{lede}</p>}
    </header>
  );
}

// Staggered entrance: <div {...rise(2)}>
export const rise = (n) => ({ className: "rise", style: { "--i": n } });
