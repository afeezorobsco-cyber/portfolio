// ─────────────────────────────────────────────────────────────
// Edit this file to make the portfolio yours.
// Everything on the site is driven from the data below.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Abdulganiyu Afeez",
  role: "Aspiring Full Stack Developer",
  location: "Lagos, Nigeria",
  available: true, // shows the "Open to work" indicator
  email: "afeezorobsco@gmail.com",
  photo: "/afeez-avatar.jpg", // in /public. Leave empty to hide.
  intro:
    "I'm learning to build complete web applications, from clean, accessible interfaces to the APIs and databases behind them. I enjoy turning ideas into working products and getting better with every project I ship.",
  socials: [
    { label: "GitHub", href: "https://github.com/afeezorobsco-cyber" },
  ],
  resumeUrl: "", // e.g. "/resume.pdf" — put the file in /public. Leave empty to hide.
};

export type Project = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  live?: string;
  source?: string;
  flow?: { step: string; detail: string }[]; // optional: how the product works, in order
};

export const projects: Project[] = [
  {
    title: "Docforum",
    year: "2026",
    description:
      "A healthcare platform where patients consult with doctors online. Doctors can refer patients to a specialist or send them to a lab for tests, and patients return with their results for a follow-up consultation, keeping the whole care journey in one place.",
    stack: ["React", "Node.js", "PostgreSQL", "Render"],
    flow: [
      { step: "Consult", detail: "A patient meets a doctor online." },
      { step: "Refer", detail: "The doctor refers them to a specialist or a lab." },
      { step: "Test", detail: "The patient gets tested and receives results." },
      { step: "Follow up", detail: "The doctor reviews the results with the patient." },
    ],
    live: "https://docforum.github.io/docforum-web/#/",
    source: "https://github.com/DocForum/docforum-web",
  },
];

export type Milestone = {
  period: string;
  title: string;
  source: string; // course, bootcamp, book, or "Self-taught"
  summary: string;
  link?: string; // optional certificate or course URL
};

// Your learning journey, most recent first.
export const journey: Milestone[] = [
  {
    period: "Present",
    title: "Full Stack Software Development",
    source: "TS Academy",
    summary:
      "Currently learning full stack development, building real projects with React, Node.js and PostgreSQL, including Docforum.",
  },
  {
    period: "Ongoing",
    title: "Self-directed learning",
    source: "YouTube",
    summary:
      "Learning alongside my program through YouTube tutorials, going deeper on concepts and picking up new tools as I build.",
  },
];

export const services: { title: string; detail: string; tools: string[] }[] = [
  {
    title: "Frontend",
    detail: "Responsive, accessible interfaces that feel fast and are easy to use.",
    tools: ["React", "TypeScript", "JavaScript"],
  },
  {
    title: "Backend",
    detail: "APIs and server logic that connect the interface to real data.",
    tools: ["Node.js", "Express", "Python", "Go"],
  },
  {
    title: "Databases & deployment",
    detail: "Designing data models and shipping projects to the web.",
    tools: ["PostgreSQL", "Git", "Render"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Go"] },
  { group: "Backend", items: ["Node.js", "Express", "PostgreSQL"] },
  { group: "Frontend", items: ["React"] },
  { group: "Tools", items: ["Git", "GitHub", "Render"] },
];
