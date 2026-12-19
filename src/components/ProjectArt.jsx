// Small drawings of what each project does. They rest in a still, readable
// state and come alive while the card is hovered (see .art rules in components.css).

function Gpu() {
  const cells = [];
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 16; c++) {
      const lit = (c * 3 + r * 5) % 7 === 0 || (c > 9 && r > 3 && (c + r) % 2 === 0);
      cells.push(<rect key={`${r}-${c}`} className={`cell${lit ? " lit" : ""}`} x={16 + c * 18} y={22 + r * 18} width="13" height="13" rx="3" style={{ "--d": `${(c + r) * 0.07}s` }} />);
    }
  return <>{cells}<text x="16" y="168" className="cap">thread blocks probing the hash table</text></>;
}

function Erasure() {
  const fail = new Set([1, 5, 9]);
  return (
    <>
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i} className={`blk${i >= 8 ? " parity" : ""}${fail.has(i) ? " fail" : ""}`} style={{ "--d": `${i * 0.05}s` }}>
          <rect x={17 + i * 26} y="40" width="22" height="78" rx="5" />
          <line x1={22 + i * 26} y1="56" x2={34 + i * 26} y2="56" />
          <line x1={22 + i * 26} y1="66" x2={30 + i * 26} y2="66" />
        </g>
      ))}
      <path className="brace" d="M17 132v6h204v-6M227 132v6h74v-6" />
      <text x="119" y="156" className="cap" textAnchor="middle">8 data</text>
      <text x="264" y="156" className="cap" textAnchor="middle">3 parity</text>
    </>
  );
}

function Raft() {
  const pts = [0, 1, 2, 3, 4].map((k) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
    return [160 + Math.cos(a) * 62, 88 + Math.sin(a) * 62];
  });
  const [lx, ly] = pts[0];
  return (
    <>
      {pts.slice(1).map(([x, y], k) => (
        <g key={k}>
          <line className="link" x1={lx} y1={ly} x2={x} y2={y} />
          <circle className="beat" r="4" style={{ offsetPath: `path("M${lx} ${ly} L${x} ${y}")`, "--d": `${k * 0.12}s` }} />
        </g>
      ))}
      <circle className="ripple" cx={lx} cy={ly} r="18" />
      {pts.map(([x, y], k) => (
        <g key={k} className={k === 0 ? "node lead" : "node"}>
          <circle cx={x} cy={y} r="16" />
          <text x={x} y={y + 5} textAnchor="middle">{k === 0 ? "L" : "F"}</text>
        </g>
      ))}
      <text x="16" y="168" className="cap">leader heartbeats keep followers in line</text>
    </>
  );
}

function Limiter() {
  const reqs = Array.from({ length: 8 }, (_, i) => i);
  return (
    <>
      <path className="lane" d="M16 92H304" />
      <rect className="gate" x="186" y="52" width="10" height="80" rx="5" />
      <g className="bucket">
        <path d="M168 18h46l-6 26h-34z" />
        {[0, 1, 2].map((k) => <circle key={k} cx={181 + k * 10} cy="34" r="3.5" />)}
      </g>
      {reqs.map((i) => (
        <circle key={i} className={`req${i % 3 === 2 ? " drop" : ""}`} cx="20" cy="92" r="7" style={{ "--d": `${i * 0.35}s` }} />
      ))}
      {/* still state */}
      {[40, 70, 100, 130].map((x, k) => <circle key={x} className="req-still" cx={x} cy="92" r="7" style={{ opacity: 0.35 + k * 0.18 }} />)}
      {[228, 262].map((x) => <circle key={x} className="req-still" cx={x} cy="92" r="7" />)}
      <g className="reject-still"><circle cx="168" cy="122" r="7" /><path d="M164 118l8 8m0-8-8 8" /></g>
      <text x="16" y="168" className="cap">over the limit? turned away</text>
    </>
  );
}

function Papers() {
  return (
    <>
      {[[-9, 92], [0, 132], [9, 172]].map(([r, x], k) => (
        <g key={k} className="doc" style={{ "--r": `${r}deg`, "--k": k - 1 }}>
          <rect x={x} y="34" width="62" height="82" rx="6" />
          {[50, 60, 70, 80, 90].map((y, j) => <line key={y} x1={x + 10} y1={y} x2={x + (j % 2 ? 40 : 52)} y2={y} />)}
        </g>
      ))}
      {[[46, 60], [272, 52], [260, 128]].map(([x, y], k) => (
        <g key={k} className="agent">
          <path className="wire" d={`M${x} ${y} Q 160 ${y < 100 ? 10 : 160} 163 ${y < 100 ? 40 : 110}`} />
          <circle cx={x} cy={y} r="11" />
        </g>
      ))}
      <text x="16" y="168" className="cap">agents read, sort and answer</text>
    </>
  );
}

function Reconcile() {
  const inv = ["Acme Corp", "Globex Ltd.", "Initech LLC"];
  const bank = ["INITECH, L.L.C.", "ACME CORPORATION", "GLOBEX LIMITED"];
  const match = [[0, 1, "0.94"], [1, 2, "0.91"], [2, 0, "0.88"]];
  const y = (i) => 52 + i * 34;
  return (
    <>
      <text x="16" y="30" className="col">invoices</text>
      <text x="304" y="30" className="col" textAnchor="end">bank statement</text>
      {match.map(([a, b, sc], k) => (
        <g key={k} className="pair" style={{ "--d": `${k * 0.25}s` }}>
          <path className="tie" d={`M132 ${y(a) + 13} C 160 ${y(a) + 13}, 160 ${y(b) + 13}, 188 ${y(b) + 13}`} />
          <g className="score">
            <rect x="143" y={(y(a) + y(b)) / 2 + 5} width="34" height="16" rx="8" />
            <text x="160" y={(y(a) + y(b)) / 2 + 16.5} textAnchor="middle">{sc}</text>
          </g>
        </g>
      ))}
      {inv.map((t, i) => (
        <g key={t} className="ent"><rect x="16" y={y(i)} width="116" height="26" rx="6" /><text x="25" y={y(i) + 17}>{t}</text></g>
      ))}
      {bank.map((t, i) => (
        <g key={t} className="ent bank"><rect x="188" y={y(i)} width="116" height="26" rx="6" /><text x="197" y={y(i) + 17}>{t}</text></g>
      ))}
      <text x="16" y="168" className="cap">fuzzy match · weighted Levenshtein</text>
    </>
  );
}

function Verify() {
  const steps = [0, 1, 2, 3, 4];
  const x = (i) => 16 + i * 60;
  return (
    <>
      {steps.slice(0, -1).map((i) => <path key={i} className="hop" d={`M${x(i) + 48} 81h12`} />)}
      <path className="redo" d="M160 64 C 160 52, 160 52, 160 46" />
      <g className="retry"><rect x="136" y="14" width="48" height="30" rx="7" /><text x="160" y="33" textAnchor="middle">s3′</text></g>
      {steps.map((i) => (
        <g key={i} className={`step${i === 2 ? " bad" : ""}`} style={{ "--d": `${i * 0.22}s` }}>
          <rect x={x(i)} y="64" width="48" height="34" rx="7" />
          <text x={x(i) + 24} y="85" textAnchor="middle">s{i + 1}</text>
          <path className="probe" d={`M${x(i) + 24} 98v16`} />
          <g className="mark">
            <circle cx={x(i) + 24} cy="126" r="10" />
            <path d={i === 2 ? `M${x(i) + 20} 122l8 8m0-8-8 8` : `M${x(i) + 19.5} 126l3 3 6-6.5`} />
          </g>
        </g>
      ))}
      <text x="16" y="168" className="cap">verifier drops a bad step, model retries</text>
    </>
  );
}

const ART = { gpu: Gpu, erasure: Erasure, raft: Raft, limiter: Limiter, papers: Papers, reconcile: Reconcile, verify: Verify };

export default function ProjectArt({ kind }) {
  const A = ART[kind];
  return (
    <svg className={`art art-${kind}`} viewBox="0 0 320 180" aria-hidden="true">
      {A && <A />}
    </svg>
  );
}
