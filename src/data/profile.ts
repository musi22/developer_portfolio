export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://rashmishaw.vercel.app";

export const profile = {
  name: "Rashmi Shaw",
  initials: "RS",
  headlineTitle: "Rashmi Shaw — Software Engineer | Backend, Distributed Systems & AI Infrastructure",
  positioning: "Software Engineer | Backend & Distributed Systems | AI Infrastructure",
  heroHeadline: "Building reliable systems for an AI-driven world.",
  heroSubheadline: "Backend Engineering · Distributed Systems · AI Infrastructure",
  heroDescription:
    "I build secure, observable backend systems, event-driven architectures and governed AI infrastructure. My work focuses on reliability, security, distributed systems and contributing to the open-source tools developers depend on.",
  availabilityLabel: "Open to engineering roles, startup collaborations & open-source work",
  targetRoles: [
    "Software Engineer",
    "Backend Engineer",
    "AI Infrastructure Engineer",
    "AI Agent Systems Engineer",
    "Forward Deployed Engineer",
    "Distributed Systems Engineer",
    "Early-stage Startup Engineer",
  ],
  aboutIntro:
    "I am a 2026 B.Tech graduate from NIT Kurukshetra, focused on backend engineering, distributed systems and AI infrastructure. I enjoy solving problems involving reliability, security, asynchronous systems and open-source software.",
  email: "shawrashmi7@gmail.com",
  githubUsername: "musi22",
  githubUrl: "https://github.com/musi22",
  portfolioRepoUrl: "https://github.com/musi22/developer_portfolio",
  linkedinUrl: "https://www.linkedin.com/in/rashmi-shaw-92b444230",
  resumePath: "/resume.pdf",
  siteUrl: SITE_URL,
  education: {
    institution: "National Institute of Technology, Kurukshetra",
    shortName: "NIT Kurukshetra",
    degree: "B.Tech. in Information Technology",
    period: "2022–2026",
    cgpa: "8.0/10",
    coursework: [
      "Distributed Systems",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
      "Data Structures & Algorithms",
    ],
  },
} as const;
