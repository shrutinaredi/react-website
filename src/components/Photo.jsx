import { useRef, useState } from "react";
import { profile } from "../data/profile.js";
import { useClock } from "./hooks.js";

export default function Photo() {
  const [ok, setOk] = useState(true);
  const card = useRef(null);
  const { time, day } = useClock(profile.timeZone);

  // Gentle tilt toward the pointer; off for touch and reduced motion (see CSS).
  const move = (e) => {
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    card.current.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    card.current.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    card.current.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const reset = () => { ["--rx", "--ry"].forEach((p) => card.current.style.setProperty(p, "0deg")); };

  return (
    <figure className="photo">
      <span className="note" aria-hidden="true">
        that's me
        <svg viewBox="0 0 60 40"><path d="M4 6c14 0 30 6 38 22m0 0-1-9m1 9-8-4" /></svg>
      </span>
      <div className="photo-card" ref={card} onPointerMove={move} onPointerLeave={reset}>
        {ok ? (
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setOk(false)} />
        ) : (
          <div className="photo-ph" role="img" aria-label="Photo placeholder">
            <span>{profile.name[0]}</span>
            <small>Add public/photo.jpg</small>
          </div>
        )}
        <span className="glare" aria-hidden="true" />
      </div>
      <figcaption>
        <span className={`sky ${day ? "day" : "night"}`} aria-hidden="true" />
        {profile.city} · <span className="tnum">{time}</span>
      </figcaption>
    </figure>
  );
}
