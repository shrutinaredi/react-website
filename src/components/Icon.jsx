// Tech logo from simple-icons. Colours itself in its brand colour on hover,
// unless that colour is too dark to read on a dark background.
export default function Icon({ icon, size = 22, label = "" }) {
  // No logo available: draw a small monogram so rows and tiles stay aligned.
  if (!icon) {
    return (
      <svg className="ico mono-ico" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" />
        <text x="12" y="16.2" textAnchor="middle">{label.replace(/[^A-Za-z]/g, "").slice(0, 2)}</text>
      </svg>
    );
  }
  const hex = icon.hex;
  const lum = (parseInt(hex.slice(0, 2), 16) * 299 + parseInt(hex.slice(2, 4), 16) * 587 + parseInt(hex.slice(4, 6), 16) * 114) / 1000;
  const brand = lum < 60 ? "var(--ink)" : `#${hex}`;
  return (
    <svg className="ico" viewBox="0 0 24 24" width={size} height={size} style={{ "--brand": brand }} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

export const Arrow = ({ dir = "ne" }) => (
  <svg className={`arw ${dir}`} viewBox="0 0 16 16" aria-hidden="true">
    {dir === "ne" ? <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" /> : dir === "w" ? <path d="M13 8H3M7 4 3 8l4 4" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
  </svg>
);
