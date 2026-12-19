// Who you are. Everything on the Home page comes from here.
export const profile = {
  name: "Shruti",
  role: "Software engineer",
  city: "Madison, WI",
  timeZone: "America/Chicago",
  photo: "photo.jpg", // drop your picture at /public/photo.jpg (4:5 crop looks best)
  status: "Open to full-time SWE roles · 2027",
};

// Leave any value as "" to hide it everywhere.
export const links = {
  email: "you@example.com",
  github: "https://github.com/your-handle",
  linkedin: "https://www.linkedin.com/in/your-handle",
  resume: "/resume.pdf", // drop the file at /public/resume.pdf
};

// Companies mentioned inline in the intro. Hovering one opens this card.
export const orgs = {
  mastercard: { name: "Mastercard", mark: "M", tone: "#eb5b2a", line: "SDE → SDE II · 3 years", note: "Fraud & risk backend for 200+ partner banks" },
  uw: { name: "UW–Madison", mark: "W", tone: "#c5050c", line: "MS Computer Science · May 2027", note: "Distributed systems, storage, GPU databases" },
  outmarket: { name: "Outmarket AI", mark: "O", tone: "#2b3bff", line: "AI SWE Intern · Jul 2026 – now", note: "Data & AI infrastructure, now in production" },
};

export const tldr = [
  { k: "Now", v: "Building data & AI infrastructure at Outmarket AI" },
  { k: "Before", v: "3 years of backend engineering at Mastercard, up to SDE II" },
  { k: "Studying", v: "MS Computer Science, UW–Madison, graduating May 2027" },
  { k: "Drawn to", v: "Distributed systems, storage, GPU databases, LLM agents" },
  { k: "Also", v: "Taught React as a CS571 TA, led an all-girls robotics team" },
];

export const numbers = [
  { n: "1h → 5m", l: "Reconciliation pipeline I rebuilt at Mastercard" },
  { n: "10×", l: "GPU hash joins over the CPU baseline, with NVIDIA" },
  { n: "200+", l: "Partner banks on the platform I built for" },
];
