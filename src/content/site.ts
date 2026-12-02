// ─────────────────────────────────────────────────────────────
// Edit this file to make the portfolio yours.
// Everything on the site is driven from the data below.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Abdulganiyu Afeez",
  role: "Junior Full Stack Developer",
  location: "Lagos, Nigeria",
  available: true, // shows the "Open to work" indicator
  email: "afeezorobsco@gmail.com",
  photo: "/afeez-avatar.jpg", // in /public. Leave empty to hide.
  intro:
    "I build full stack web applications with React, Node.js and PostgreSQL, from clean, accessible interfaces to the APIs and databases behind them. I'm currently advancing my skills through the full stack programme at TS Academy.",
  training: "Full Stack Programme, TS Academy", // shown in the "At a glance" card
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
      "A telemedicine platform that connects patients with doctors for online consultations. Doctors can refer patients to specialists or diagnostic labs, and patients return with their results for follow-up care, keeping the entire care journey in one place.",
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
    title: "Full Stack Software Development Programme",
    source: "TS Academy",
    summary:
      "Structured training in modern full stack development, covering frontend frameworks, backend APIs, databases and deployment. I apply what I learn directly to real projects such as Docforum.",
  },
  {
    period: "Ongoing",
    title: "Independent study",
    source: "YouTube tutorials",
    summary:
      "Supplementing my programme with technical tutorials to go deeper on core concepts and stay current with new tools and practices.",
  },
];

export const services: { title: string; detail: string; tools: string[] }[] = [
  {
    title: "Frontend",
    detail: "Responsive, accessible interfaces built with modern React and TypeScript.",
    tools: ["React", "TypeScript", "JavaScript"],
  },
  {
    title: "Backend",
    detail: "RESTful APIs and server-side logic that power the product.",
    tools: ["Node.js", "Express", "Python", "Go"],
  },
  {
    title: "Databases & deployment",
    detail: "Relational data modelling with PostgreSQL, and shipping projects to production.",
    tools: ["PostgreSQL", "Git", "Render"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Go"] },
  { group: "Backend", items: ["Node.js", "Express", "PostgreSQL"] },
  { group: "Frontend", items: ["React"] },
  { group: "Tools", items: ["Git", "GitHub", "Render"] },
];
