// Global facts. Every value here is sourced from the CV unless noted.
export const site = {
  name: "Danindu Dilmina",
  fullName: "Danindu Dilmina Leewanage",
  role: "UX Engineer & Product Designer",
  specialism: "Enterprise UX · Information architecture · Design systems",
  location: "Colombo, Sri Lanka",
  timeZone: "Asia/Colombo",
  email: "danindu.1dilmina@gmail.com",
  resume: "/resume/Danindu-Dilmina-Leewanage-CV.pdf",
  // Hidden until confirmed by Danindu (see docs/CONTENT_INVENTORY.md).
  availability: null as null | string,
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://danindudilmina.vercel.app").replace(/\/$/, ""),
  description:
    "Danindu Dilmina is a UX Engineer and Product Designer in Colombo working on enterprise telecom, insurance and healthcare products: information architecture, complex workflows, research and design systems.",
  links: {
    linkedin: "https://www.linkedin.com/in/danindudilmina/",
    behance: "https://www.behance.net/danindudilmina",
    github: "https://github.com/DaninduDilmina99",
    medium: "https://medium.com/@danieee.me",
  },
} as const;

export const experience = [
  {
    role: "Associate UI/UX Engineer",
    org: "Omobio (Pvt) Ltd",
    period: "Aug 2024 – Present",
    place: "Colombo",
    note: "UX for enterprise telecom, insurance and healthcare products: Message Hub (including its migration to Omobio design tokens), AIA+ Sri Lanka, Hutch (HOPP, the Hutch App and the Sales Analytics Dashboard), Hemas Health and My Airtel. Contributing to the design-system direction of a shared multi-brand system for six admin portals (on hold).",
  },
  {
    role: "Trainee UI/UX Engineer",
    org: "Omobio (Pvt) Ltd",
    period: "Feb 2024 – Aug 2024",
    place: "Colombo",
    note: "Restructured the information architecture of the Karadana Tea Factory dashboard (Phase 2).",
  },
  {
    role: "Associate Production",
    org: "Innodata Lanka (Pvt) Ltd",
    period: "Feb 2020 – Jul 2021",
    place: "Colombo and Galle",
    note: "Processed and quality-checked structured content for international publishing clients to strict accuracy and turnaround standards.",
  },
] as const;

export const education = {
  degree: "BSc (Hons) Computer Science",
  org: "NSBM Green University",
  period: "Jun 2021 – Dec 2025",
  result: "Second Class Upper Division Honours",
} as const;

export const cocurricular = [
  "President’s Scout",
  "Design Head, AWS University Outreach Program",
  "AIESECer, AIESEC in NSBM",
  "Designer, CSSE Circle",
  "Volunteer, FOSS Community",
  "Mentor, Project Thrinethra",
] as const;

// Tools paired with what they do in the workflow (brief: no decorative keyword lists).
export const tools = [
  { name: "Figma", use: "Components, variants, auto layout and interactive prototypes" },
  { name: "Figma Variables + Dev Mode", use: "Design tokens and specs engineers can read directly" },
  { name: "Claude + Figma MCP", use: "AI-assisted design-system audits and moving from problem to prototype faster" },
  { name: "ChatGPT", use: "Support for research synthesis" },
  { name: "HTML, CSS, JavaScript, TypeScript", use: "Prototyping interactions and checking what is feasible before handoff" },
  { name: "React, Next.js, Tailwind CSS", use: "Component thinking that matches how front-end teams build" },
  { name: "Storybook", use: "Documenting components where developers already work" },
  { name: "Flutter / Dart", use: "Understanding mobile implementation constraints" },
  { name: "Git", use: "Working in the same version-controlled flow as engineering" },
] as const;
