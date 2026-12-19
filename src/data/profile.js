// Who you are. Everything on the Home page comes from here.
export const profile = {
  name: "Shruti",
  fullName: "Shruti Agarwal",
  role: "Software engineer",
  city: "Madison, WI",
  timeZone: "America/Chicago",
  photo: "/photo.jpg",
  status: "Open to full-time SWE roles · 2027",
};

// Leave any value as "" to hide it everywhere.
export const links = {
  email: "sagarwal235@wisc.edu",
  github: "https://github.com/shrutinaredi",
  linkedin: "https://www.linkedin.com/in/sna6/",
  resume: "", // set to "/resume.pdf" once the file is in /public
};

// Companies mentioned inline in the intro. Hovering one opens this card.
export const orgs = {
  mastercard: { name: "Mastercard", mark: "M", tone: "#eb5b2a", line: "Software Development Engineer 2 · 2022 – 2025", note: "Customer Risk Management System for 200+ partner banks" },
  uw: { name: "UW–Madison", mark: "W", tone: "#c5050c", line: "MS Computer Science · 4.0 GPA · May 2027", note: "Foundation models, distributed systems, GPU databases" },
  outmarket: { name: "Outmarket AI", mark: "O", tone: "#2b3bff", line: "AI Software Engineering Intern · Jul 2026 – now", note: "AI revenue opportunity engine, now a key product in sales" },
};

export const tldr = [
  { k: "Now", v: "Building an AI-powered revenue opportunity engine at Outmarket AI" },
  { k: "Before", v: "3 years as a Software Development Engineer 2 at Mastercard" },
  { k: "Studying", v: "MS Computer Science at UW–Madison, 4.0 GPA, graduating May 2027" },
  { k: "Drawn to", v: "LLM agents, data infrastructure, GPU databases, distributed systems" },
  { k: "Also", v: "Mentored 8 interns, taught React as a CS571 TA" },
];

export const numbers = [
  { n: "$4M+", l: "Annual revenue surfaced for client brokerages at Outmarket AI" },
  { n: "10×", l: "GPU analytics over CPU databases, with NVIDIA on Sirius" },
  { n: "70 → 95%", l: "Java test coverage after the quality push I led at Mastercard" },
];
