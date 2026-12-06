// ─────────────────────────────────────────────────────────────
// Edit this file to make the portfolio yours.
// Everything on the site is driven from the data below.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Abdulganiyu Afeez",
  role: "Full-Stack Developer",
  location: "Lagos, Nigeria",
  available: true, // shows the "Open to work" indicator
  email: "afeezorobsco@gmail.com",
  photo: "/afeez-avatar.jpg", // in /public. Leave empty to hide.
  intro:
    "Full-stack developer building reliable web applications with TypeScript, React, Node.js and PostgreSQL. My background in finance and product management means I build with the business goal and the end user in mind, not just the code.",
  training: "Full Stack Programme, TS Academy", // shown in the "At a glance" card
  socials: [{ label: "GitHub", href: "https://github.com/afeezorobsco-cyber" }],
  resumeUrl: "/Abdulganiyu_Afeez_CV.pdf", // in /public (web copy, no phone number). Leave empty to hide.
};

export type Project = {
  title: string;
  year: string;
  role?: string;
  description: string;
  stack: string[];
  live?: string;
  source?: string;
  note?: string; // e.g. "Demo with sample data"
  stats?: { value: string; label: string }[];
  flow?: { step: string; detail: string }[]; // how the product works, in order
  parts?: { name: string; detail: string; href?: string }[]; // the pieces you built
  challenge?: string; // one technical problem you solved
};

export const projects: Project[] = [
  {
    title: "Docforum",
    year: "2026",
    role: "Creator and lead maintainer",
    description:
      "A telemedicine platform that keeps a patient's whole care journey in one place: booking a doctor, referrals to specialists, prescriptions and lab orders, and payments to facilities that are released only once the work is confirmed done.",
    stack: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL", "Prisma", "Rust", "Soroban", "Render"],
    live: "https://docforum.github.io/docforum-web/#/",
    source: "https://github.com/DocForum",
    note: "Demo project with sample data. No real patient information is used.",
    stats: [
      { value: "3", label: "repositories" },
      { value: "141", label: "merged pull requests" },
      { value: "51", label: "GitHub stars" },
    ],
    flow: [
      { step: "Book", detail: "A patient books a doctor from real availability." },
      { step: "Refer", detail: "Notes travel with the referral to a specialist or lab." },
      { step: "Order", detail: "Prescriptions and lab orders go out in a structured form." },
      { step: "Settle", detail: "Payment is released from escrow once the work is confirmed." },
    ],
    parts: [
      {
        name: "Web app",
        detail: "React, Vite and TypeScript frontend for patients, doctors and facilities.",
        href: "https://github.com/DocForum/docforum-web",
      },
      {
        name: "Backend API",
        detail:
          "Node.js and Express backend with PostgreSQL and Prisma, covering auth, appointments, referrals, prescriptions and lab orders.",
        href: "https://github.com/DocForum/docforum-core",
      },
      {
        name: "Escrow contract",
        detail: "Rust smart contract on Stellar (Soroban) that holds facility payments until fulfilment is confirmed.",
        href: "https://github.com/DocForum/docforum-escrow",
      },
    ],
    challenge:
      "Patient records are protected with PostgreSQL row-level security, but the migration that set it up failed on Render because managed hosts don't grant the privilege it needed. I rebuilt the policies to work under a restricted database role, and changed the test suite to run as that same role. CI had been using a superuser, which silently skips the security rules, so it could never have caught the problem.",
  },
];

// Open-source contributions. Counts are merged pull requests.
export const openSource = {
  summary: { prs: "125", projects: "61", ecosystem: "Stellar" },
  allHref:
    "https://github.com/search?q=author%3Aafeezorobsco-cyber+is%3Apr+is%3Amerged+-org%3ADocForum&type=pullrequests",
  highlights: [
    {
      name: "Soroban cost tooling",
      repo: "Tollcraft",
      href: "https://github.com/Tollcraft",
      language: "Rust",
      prs: 8,
      detail: "A linter and a CI assertion tool that catch expensive smart contract patterns before deployment.",
    },
    {
      name: "SoroTrail",
      repo: "sorotrail/SoroTrail",
      href: "https://github.com/sorotrail/SoroTrail",
      language: "Go",
      prs: 6,
      detail: "Event indexer that stores Soroban contract events and serves them over a JSON API.",
    },
    {
      name: "Stellar Agent Guard",
      repo: "Stellar-Agent-Guard",
      href: "https://github.com/Stellar-Agent-Guard",
      language: "TypeScript",
      prs: 6,
      detail: "Spending limits for AI agents: contracts, an SDK and a React operator dashboard.",
    },
    {
      name: "mergepay-api",
      repo: "mergepay/mergepay-api",
      href: "https://github.com/mergepay/mergepay-api",
      language: "TypeScript",
      prs: 4,
      detail: "Settlement engine for group expenses, with a Fastify and TypeScript backend.",
    },
    {
      name: "Protocol-Canary",
      repo: "StellarCanary",
      href: "https://github.com/StellarCanary",
      language: "Python, Rust",
      prs: 2,
      detail: "Compatibility checks and test fixtures for Stellar protocol upgrades.",
    },
  ],
};

export type Milestone = {
  period: string;
  title: string;
  source: string; // school, company or programme
  summary: string;
  link?: string; // optional certificate or course URL
};

// Experience and education, most recent first.
export const journey: Milestone[] = [
  {
    period: "Present",
    title: "Full Stack Software Development Programme",
    source: "TS Academy",
    summary:
      "Structured training in modern full stack development, covering frontend frameworks, backend APIs, databases and deployment. I apply what I learn directly to real projects such as Docforum.",
  },
  {
    period: "Present",
    title: "Software Development",
    source: "Learn2earn.org",
    summary: "Software development learning and practice alongside my full stack training.",
  },
  {
    period: "Jun – Dec 2025",
    title: "Product Management Intern",
    source: "JKAMZ Tech Solution",
    summary:
      "Researched user needs, gathered requirements and turned user feedback into product improvements, working with the team on usability and feature priorities.",
  },
  {
    period: "2023 – 2024",
    title: "Product Management",
    source: "AltSchool Africa",
    summary: "Product innovation, design, strategy, governance and growth.",
  },
  {
    period: "Aug 2018 – Jul 2019",
    title: "Financial Assistant II (NYSC)",
    source: "Niger State Rural Access & Mobility Project (NG-RAMP II)",
    summary:
      "Assisted with payroll processing, financial documentation and tax payment schedules, and supported the preparation of monthly and annual financial reports.",
  },
  {
    period: "2014 – 2018",
    title: "B.Sc. Finance, Second Class Upper",
    source: "Kwara State University, Malete",
    summary:
      "A grounding in financial systems and analysis that shapes how I approach payments and money-handling in software.",
  },
];

export const services: { title: string; detail: string; tools: string[] }[] = [
  {
    title: "Frontend",
    detail: "Responsive, accessible interfaces built with modern React and TypeScript.",
    tools: ["React", "TypeScript", "Vite"],
  },
  {
    title: "Backend",
    detail: "REST APIs and server-side logic backed by well-modelled relational data.",
    tools: ["Node.js", "Express", "PostgreSQL", "Prisma"],
  },
  {
    title: "Smart contracts & tooling",
    detail: "Rust contracts on Stellar for payments that release only when conditions are met, plus Go tooling around them.",
    tools: ["Rust", "Soroban", "Go"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Rust", "Go", "Python"] },
  { group: "Frontend", items: ["React", "Vite", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Prisma"] },
  { group: "Blockchain", items: ["Stellar", "Soroban"] },
  { group: "Tools", items: ["Git", "GitHub Actions", "Docker", "Render"] },
];
