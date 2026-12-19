import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { profile, links } from "../data/profile.js";
import { useClock } from "./hooks.js";
import { Arrow } from "./Icon.jsx";

// The home page opens on the evening the portrait was taken: the page's sky is
// painted from colours sampled along the photo's edge, and the photo fades into it.
// The horizon sits at the same height in both (45.3% down), so it runs straight across.
export default function DuskHero() {
  const { time } = useClock(profile.timeZone);
  const wrap = useRef(null);

  // Night falls as you scroll: --dim goes from 0 at the top to 1 once the hero has scrolled away.
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.8)));
        el.style.setProperty("--dim", p.toFixed(3));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); };
  }, []);

  return (
    <div className="dusk-wrap" ref={wrap}>
    <section className="dusk" aria-label="Introduction">
      <div className="dusk-line" aria-hidden="true" />
      <figure className="dusk-photo">
        <img src="/dusk.jpg" alt={`${profile.fullName} on a frozen lake at sunset`} width="720" height="1280" />
      </figure>

      <div className="dusk-dim" aria-hidden="true" />

      <div className="dusk-sky">
        <p className="dusk-meta">
          {profile.role} <span aria-hidden="true">·</span> {profile.city} <span aria-hidden="true">·</span>{" "}
          <span className="tnum">{time}</span>
        </p>
        <h1 className="dusk-name">
          <span>Shruti</span> <span>Agarwal</span>
        </h1>
      </div>

      <div className="dusk-snow">
        <p className="dusk-lede">
          I build software that holds up: risk systems for 200+ banks, GPU query engines, and AI agents that find real revenue.
        </p>
        <div className="dusk-cta">
          <Link className="btn glow" to="/projects">See my work <Arrow dir="e" /></Link>
          {links.email && <a className="btn line" href={`mailto:${links.email}`}>Email me</a>}
        </div>
        <p className="dusk-status">{profile.status}</p>
      </div>
    </section>
    <div className="nightfall" aria-hidden="true" />
    </div>
  );
}
