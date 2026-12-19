import { links, profile } from "../data/profile.js";
import { ext } from "./hooks.js";

export default function Footer({ onMenu }) {
  const out = [["Email", links.email && `mailto:${links.email}`], ["GitHub", links.github], ["LinkedIn", links.linkedin], ["Résumé", links.resume]].filter(([, h]) => h);
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>© {new Date().getFullYear()} {profile.fullName}. Designed and built by hand.</p>
        <ul>{out.map(([l, h]) => <li key={l}><a href={h} {...ext(h)}>{l}</a></li>)}</ul>
        <button type="button" className="foot-k" onClick={onMenu}>Press <kbd>⌘</kbd><kbd>K</kbd> to jump anywhere</button>
      </div>
    </footer>
  );
}
