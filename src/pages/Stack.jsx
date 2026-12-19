import { useState } from "react";
import { stack, groups } from "../data/stack.js";
import Icon from "../components/Icon.jsx";
import { PageHead } from "./shared.jsx";

export default function Stack() {
  const [g, setG] = useState("All");
  const shown = stack.filter((s) => g === "All" || s.group === g);
  const core = shown.filter((s) => s.level === "core");
  const solid = shown.filter((s) => s.level === "solid");

  return (
    <>
      <PageHead
        title="Tools I"
        accent="reach for"
        lede="Sorted by how much real work I've shipped with them. Each one says where I used it."
      />
      <section className="wrap">
        <div className="filters rise" style={{ "--i": 1 }} role="group" aria-label="Filter by area">
          {["All", ...groups].map((x) => (
            <button key={x} type="button" aria-pressed={g === x} onClick={() => setG(x)}>
              {x}<span className="count">{x === "All" ? stack.length : stack.filter((s) => s.group === x).length}</span>
            </button>
          ))}
        </div>

        {core.length > 0 && (
          <div className="stack-sec rise" style={{ "--i": 2 }}>
            <h2>Strongest</h2>
            <ul className="tiles">
              {core.map((s) => (
                <li key={s.name} className="tile">
                  <Icon icon={s.icon} label={s.name} size={30} />
                  <b>{s.name}</b>
                  <span>{s.where}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {solid.length > 0 && (
          <div className="stack-sec rise" style={{ "--i": 3 }}>
            <h2>Shipped with</h2>
            <ul className="rows">
              {solid.map((s) => (
                <li key={s.name}>
                  <Icon icon={s.icon} label={s.name} size={20} />
                  <b>{s.name}</b>
                  <span>{s.where}</span>
                  <small>{s.group}</small>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
