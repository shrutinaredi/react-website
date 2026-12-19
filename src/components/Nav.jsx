import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router";
import { profile } from "../data/profile.js";

export const pages = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/stack", label: "Stack" },
];

export default function Nav({ onMenu }) {
  const { pathname } = useLocation();
  const track = useRef(null);
  const [pill, setPill] = useState(null);
  const [hover, setHover] = useState(null);

  // The highlight slides to whichever link is hovered, then settles back on the current page.
  const place = (el) => {
    if (!el || !track.current) return setPill(null);
    const a = el.getBoundingClientRect(), b = track.current.getBoundingClientRect();
    setPill({ x: a.left - b.left, w: a.width });
  };
  useLayoutEffect(() => {
    const el = hover ?? track.current?.querySelector("a.active");
    place(el);
    const ro = new ResizeObserver(() => place(hover ?? track.current?.querySelector("a.active")));
    ro.observe(track.current);
    return () => ro.disconnect();
  }, [pathname, hover]);

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header className="nav">
      <Link to="/" className="brand" aria-label={`${profile.name}, home`}>
        <span className="mono-mark" aria-hidden="true">{profile.name[0]}</span>
        <span className="brand-name">{profile.name}</span>
      </Link>

      <nav className="pill" ref={track} onMouseLeave={() => setHover(null)} aria-label="Main">
        {pill && <span className="pill-bg" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} aria-hidden="true" />}
        {pages.map((p) => (
          <NavLink key={p.to} to={p.to} end onMouseEnter={(e) => setHover(e.currentTarget)}>
            {p.label}
          </NavLink>
        ))}
      </nav>

      <button type="button" className="kbd-btn" onClick={onMenu} aria-label="Open command menu">
        <kbd>{isMac ? "⌘" : "Ctrl"}</kbd><kbd>K</kbd>
      </button>
    </header>
  );
}
