export const profile = {
  name: "Paras Jain",
  role: "Software Engineer III · Frontend",
  tagline:
    "I build scalable, beautifully-crafted web and mobile experiences with React, Next.js, React Native and TypeScript.",
  location: "Noida, India",
  email: "pj849610@gmail.com",
  phone: "+91 62647 17184",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  resumeUrl: "/Paras_Jain_Resume_2026.pdf",
  photo: "/profile.png",
  available: true,
};

export const stats = [
  { label: "Years of experience", value: "4+" },
  { label: "Products shipped", value: "10+" },
  { label: "Tech stack focus", value: "React · RN · TS" },
  { label: "Recognitions", value: "2× EY Extraordinary" },
];

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    company: "EY GDS (Ernst & Young)",
    role: "Software Engineer III",
    location: "Noida, U.P.",
    period: "Dec 2023 — Present",
    current: true,
    highlights: [
      "Driving the development of internal products in a senior frontend role across web and mobile.",
      "Spearheaded the creation of EY's internal product using React.js, TypeScript and Motif React (internal UI library).",
      "Architected and shipped a companion React Native mobile application for both Android and iOS.",
      "Awarded the GDS Extraordinary You Award two years in a row (2024-25, 2025-26).",
    ],
    tech: ["React.js", "TypeScript", "React Native", "Motif React", "Redux"],
  },
  {
    company: "Daffodil Software",
    role: "Software Engineer",
    location: "Gurugram, Haryana",
    period: "Feb 2022 — Dec 2023",
    highlights: [
      "Led high-impact projects including a B2B Agricultural Marketplace and a Float Management System.",
      "Exceeded delivery goals by 20% and implemented a Micro Frontend Architecture for improved scalability.",
      "Crafted dynamic UIs with Material-UI and streamlined data flow via GraphQL and Apollo Client.",
      "Maintained superior code quality and security with Redux, TypeScript and SonarQube.",
    ],
    tech: ["React.js", "Next.js", "Redux", "TypeScript", "GraphQL", "Material UI", "SonarQube"],
  },
];

export type Project = {
  name: string;
  blurb: string;
  description: string;
  tech: string[];
  highlights: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    name: "One Desk",
    blurb: "Cross-platform mobile app for EY's internal workforce.",
    description:
      "Engineered a cross-platform mobile application from scratch, shipping production-grade Android and iOS builds backed by a robust Redux + TypeScript architecture.",
    tech: ["React Native", "TypeScript", "Redux", "Xcode", "Android Studio"],
    highlights: [
      "Cross-platform delivery for iOS & Android",
      "Type-safe Redux state management",
      "Native build & release pipelines",
    ],
    accent: "from-purple-500/40 via-fuchsia-500/30 to-pink-500/30",
  },
  {
    name: "Agriculture Marketplace",
    blurb: "B2B marketplace connecting agriculture stakeholders.",
    description:
      "Orchestrated the end-to-end design and development of a B2B Agricultural Marketplace, pioneering a Micro Frontend Architecture that enabled independent development and deployment of frontend modules with Storybook.",
    tech: ["React.js", "Redux", "Micro Frontends", "Storybook"],
    highlights: [
      "Micro frontend architecture",
      "Multi-stakeholder collaboration",
      "Independent module deployments",
    ],
    accent: "from-emerald-500/40 via-teal-500/30 to-cyan-500/30",
  },
  {
    name: "Float Management System",
    blurb: "Admin, Aggregator & Vendor portals with role-based flows.",
    description:
      "Designed and architected a comprehensive Float Management System with three portals — Admin (React.js + MUI + Redux Toolkit), Aggregator and Vendor (Next.js + TypeScript) — delivering the project 20% ahead of schedule.",
    tech: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Material UI", "SonarQube"],
    highlights: [
      "3 role-based portals shipped",
      "20% ahead of delivery schedule",
      "High code quality via SonarQube",
    ],
    accent: "from-indigo-500/40 via-blue-500/30 to-sky-500/30",
  },
  {
    name: "Pharmacy Management System",
    blurb: "GraphQL-powered PMS with end-to-end testing.",
    description:
      "Built features for a Pharmacy Management System using the Mantine UI library, with Apollo Client for state management, GraphQL for queries/mutations, and Cypress for end-to-end testing.",
    tech: ["Apollo Client", "GraphQL", "Mantine UI", "Cypress"],
    highlights: [
      "GraphQL data layer",
      "Mantine-based component system",
      "End-to-end Cypress coverage",
    ],
    accent: "from-amber-500/40 via-orange-500/30 to-rose-500/30",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "HTML5", "CSS3", "Python"],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Redux Toolkit",
      "GraphQL",
      "Apollo Client",
      "Material UI",
      "Tailwind CSS",
      "SASS",
      "Three.js",
    ],
  },
  {
    title: "Mobile",
    items: ["React Native", "Android Studio", "Xcode"],
  },
  {
    title: "Testing",
    items: ["Cypress", "Jest", "React Testing Library"],
  },
  {
    title: "Tooling & DevOps",
    items: ["Git", "BitBucket", "Jenkins", "Webpack", "Docker"],
  },
  {
    title: "Cloud (Familiar)",
    items: ["AWS", "GCP", "Azure"],
  },
  {
    title: "Project Management",
    items: ["JIRA", "Azure DevOps", "Agile", "Scrum"],
  },
];

export const awards = [
  {
    year: "2025-26",
    title: "GDS Extraordinary You Award",
    org: "EY GDS",
  },
  {
    year: "2024-25",
    title: "GDS Extraordinary You Award",
    org: "EY GDS",
  },
  {
    year: "Mar 2019",
    title: "Cummins Scholarship Award",
    org: "Cummins",
  },
  {
    year: "Dec 2018",
    title: "100% Attendance Award",
    org: "Medi-Caps University",
  },
];

export const certifications = [
  {
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    org: "Microsoft",
  },
];

export const education = {
  degree: "Bachelor's of Technology in Computer Science",
  school: "Medi-Caps University, Indore",
  period: "July 2018 — June 2022",
  score: "CGPA 8.98 / 10",
};

export const volunteering = {
  org: "Social Media Matters · My Pincode Project",
  description:
    "Community volunteering during the COVID-19 situation, supporting on-ground relief coordination.",
  period: "May 2020 — June 2020",
};
