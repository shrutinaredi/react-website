import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { links } from "../data/profile.js";
import { pages } from "./Nav.jsx";

export default function CommandMenu({ onClose }) {
  const nav = useNavigate();
  const input = useRef(null);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [note, setNote] = useState("");

  const items = useMemo(() => {
    const open = (href) => () => { window.open(href, "_blank", "noopener"); onClose(); };
    const all = [
      ...pages.map((p) => ({ group: "Go to", label: p.label, hint: p.to, run: () => { nav(p.to); onClose(); } })),
      links.email && { group: "Contact", label: "Copy email address", hint: links.email, run: async () => {
        try { await navigator.clipboard.writeText(links.email); setNote("Copied " + links.email); setTimeout(onClose, 700); }
        catch { setNote(links.email); }
      } },
      links.github && { group: "Contact", label: "GitHub", hint: "Opens in a new tab", run: open(links.github) },
      links.linkedin && { group: "Contact", label: "LinkedIn", hint: "Opens in a new tab", run: open(links.linkedin) },
      links.resume && { group: "Contact", label: "Résumé", hint: "Opens in a new tab", run: open(links.resume) },
    ].filter(Boolean);
    const s = q.trim().toLowerCase();
    return s ? all.filter((x) => (x.label + " " + x.group).toLowerCase().includes(s)) : all;
  }, [q]);

  useEffect(() => { input.current?.focus(); }, []);
  useEffect(() => { setI(0); }, [q]);

  const onKey = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, items.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); }
    else if (e.key === "Enter") items[i]?.run();
  };

  let last = "";
  return (
    <div className="cmd-scrim" onMouseDown={onClose}>
      <div className="cmd" role="dialog" aria-modal="true" aria-label="Command menu" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}>
        <input ref={input} id="cmd-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Where to?" autoComplete="off" aria-label="Search pages and actions" />
        <ul role="listbox">
          {items.map((x, n) => {
            const head = x.group !== last ? (last = x.group) : null;
            return (
              <li key={x.label} role="presentation">
                {head && <p className="cmd-group">{head}</p>}
                <button type="button" role="option" aria-selected={n === i} className={n === i ? "on" : ""} onMouseEnter={() => setI(n)} onClick={x.run}>
                  <span>{x.label}</span><small>{x.hint}</small>
                </button>
              </li>
            );
          })}
          {!items.length && <li className="cmd-empty">Nothing matches “{q}”.</li>}
        </ul>
        <footer>{note || <><kbd>↑</kbd><kbd>↓</kbd> move <kbd>↵</kbd> open <kbd>esc</kbd> close</>}</footer>
      </div>
    </div>
  );
}
