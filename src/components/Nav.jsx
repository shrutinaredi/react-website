import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router";
import { profile, links } from "../data/profile.js";

export const pages = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/stack", label: "Stack" },
  { to: "/about", label: "About" },
];

export default function Nav({ onMenu }) {
  const { pathname } = useLocation();
  const track = useRef(null);
  const [mark, setMark] = useState(null);
  const [hover, setHover] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // A short horizon line slides under whichever link is hovered, then settles back on the current page.
  const place = (el) => {
    if (!el || !track.current) return setMark(null);
    const a = el.getBoundingClientRect(), b = track.current.getBoundingClientRect();
    setMark({ x: a.left - b.left, w: a.width });
  };
  useLayoutEffect(() => {
    const el = hover ?? track.current?.querySelector("a.active");
    place(el);
    const ro = new ResizeObserver(() => place(hover ?? track.current?.querySelector("a.active")));
    ro.observe(track.current);
    return () => ro.disconnect();
  }, [pathname, hover]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${pathname === "/" ? " over" : ""}`}>
      <Link to="/" className="brand" aria-label={`${profile.fullName}, home`}>
        <img className="brand-mark" src="/favicon.svg" alt="" width="30" height="30" />
        <span className="brand-name">{profile.fullName}</span>
      </Link>

      <nav className="links" ref={track} onMouseLeave={() => setHover(null)} aria-label="Main">
        {pages.map((p) => (
          <NavLink key={p.to} to={p.to} end={p.to === "/"} onMouseEnter={(e) => setHover(e.currentTarget)}>
            {p.label}
          </NavLink>
        ))}
        {mark && <span className="links-mark" style={{ transform: `translateX(${mark.x}px)`, width: mark.w }} aria-hidden="true" />}
      </nav>

      <div className="nav-end">
        <button type="button" className="kbd-btn" onClick={onMenu} aria-label="Open command menu">
          {!links.resume && <span>Jump to</span>}<kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
        </button>
        {links.resume && <a className="resume-btn" href={links.resume} target="_blank" rel="noopener noreferrer">Résumé <span aria-hidden="true">↓</span></a>}
      </div>
    </header>
  );
}
