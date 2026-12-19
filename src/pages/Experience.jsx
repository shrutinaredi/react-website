import { useEffect, useRef } from "react";
import { experience } from "../data/experience.js";
import { PageHead } from "./shared.jsx";

export default function Experience() {
  const line = useRef(null);

  // The rail fills in as you read; each dot lights up once you've passed it.
  useEffect(() => {
    const el = line.current;
    const onScroll = () => {
      const r = el.getBoundingClientRect(), mark = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mark - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(4));
      el.querySelectorAll(".tl-item").forEach((it) => {
        it.classList.toggle("passed", it.querySelector(".tl-dot").getBoundingClientRect().top < mark);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <>
      <PageHead
        title="Where I've"
        accent="been"
        lede="Three years building risk software at Mastercard, back to school at UW–Madison, and now an AI revenue engine at Outmarket AI."
      />
      <section className="wrap">
        <ol className="tl" ref={line}>
          {experience.map((x, i) => (
            <li key={x.id} className={`tl-item ${x.type}${x.now ? " now" : ""} rise`} style={{ "--i": i + 1 }}>
              <div className="tl-meta">
                <span className="tnum">{x.when}</span>
                {x.where && <small>{x.where}</small>}
                <small className="tl-type">{x.type === "work" ? "Work" : "Education"}</small>
              </div>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-body">
                <h3>{x.org}{x.now && <span className="now-tag">Now</span>}</h3>
                <p className="tl-role">{x.role}</p>
                <p className="tl-sum">{x.summary}</p>
                {x.points.length > 0 && <ul className="points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                {x.stack.length > 0 && <ul className="chips">{x.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
