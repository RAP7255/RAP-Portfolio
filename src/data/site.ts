export const profile = {
  name: "Rajvardhan Abhay Pilankar",
  shortName: "Rajvardhan Pilankar",
  firstName: "Rajvardhan",
  lastName: "Pilankar",
  role: "Full-Stack Developer & Forward Deployed Engineer",
  location: "Kolhapur, Maharashtra, India",
  email: "pilankarrajvardhan@gmail.com",
  phone: "+91 91464 05670",
  github: "https://github.com/RAP7255",
  linkedin: "https://linkedin.com/in/rajvardhan-pilankar",
  resume: "/Rajvardhan_Pilankar_Resume.pdf",
  availability: "Open to SDE / full-stack roles · 2026",
  roles: [
    "Full-Stack Developer",
    "Forward Deployed Engineer",
    "Product-Minded Builder",
  ],
  intro:
    "I build full-stack web products end to end — from role-aware CRM platforms to resilient offline systems. These days I'm going deeper into full-stack engineering and building something new.",
};

export const stats = [
  {
    value: "1",
    label: "Patent granted",
    detail: "NOVA · Indian Patent No. 484816-001",
  },
  {
    value: "FDE",
    label: "Forward Deployed Engineer",
    detail: "Ufeus · Apr – Sep 2026",
  },
  {
    value: "5",
    label: "Projects built",
    detail: "Full-stack, Android & cryptography",
  },
  {
    value: "8.24",
    label: "CGPA · B.Tech CSE",
    detail: "TKIET, Warananagar",
  },
];

export const marqueeItems = [
  "Next.js",
  "React",
  "TypeScript",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "Java",
  "PHP",
  "Tailwind CSS",
  "Git / GitHub",
  "Docker",
  "Linux",
];

export const stackGroups = [
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML / CSS"],
  },
  {
    label: "Backend",
    items: ["Python", "FastAPI", "PHP", "Java", "C / C++"],
  },
  {
    label: "Data & Tools",
    items: ["PostgreSQL", "MySQL", "Git / GitHub", "Docker", "Linux", "XAMPP", "VS Code"],
  },
  {
    label: "CS Foundations",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks", "RSA cryptography"],
  },
];

export const clarity = {
  name: "Clarity AI CRM",
  kicker: "Featured · Personal project · Live",
  tagline: "AI-assisted, role-aware CRM workspace for modern sales teams.",
  period: "2026 – Present",
  live: "https://claritycrmai.vercel.app",
  repo: "https://github.com/RAP7255/Project-CRM",
  summary:
    "A full-stack CRM that keeps the everyday sales workflow in one place: capture leads, qualify them with explainable scoring, work a pipeline, log activities, chat securely and get coaching hints — built to run on free-tier infrastructure.",
  buildPoints: [
    "Rules-first AI: explainable lead scoring, next-best-action, duplicate detection and call summaries that work even with no external model.",
    "Complete workflow: leads, contacts, pipeline kanban, activities, reports with CSV export, notifications and internal chat.",
    "Shipped end to end: Next.js 16 + FastAPI + PostgreSQL on Vercel, Render and Neon with GitHub Actions CI/CD.",
  ],
  systemPoints: [
    "Auth: short-lived JWT access tokens with rotating refresh tokens, scrypt password hashing, lockout, rate limiting and revocable server-side sessions.",
    "Access control: strict RBAC scoping across Superadmin, Manager and Sales Agent roles — even a Superadmin cannot read customer records.",
    "Data protection: end-to-end encrypted chat where the server never sees plaintext, encrypted secrets at rest, audit logs and a fail-closed docs surface.",
  ],
  stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions"],
  note: "Free-tier demo — the API may take a moment to wake up.",
};

export type Project = {
  id: string;
  name: string;
  period: string;
  status?: string;
  summary: string;
  lens: string;
  stack: string[];
  link?: { label: string; href: string };
  icon: "radio" | "wallet" | "hotel" | "lock";
};

export const projects: Project[] = [
  {
    id: "nova",
    name: "NOVA — Offline Emergency Communication",
    period: "2025 – Present",
    status: "Patent granted · In development",
    summary:
      "Android-based offline emergency messaging split across two apps — NOVA User and NOVA Admin — using BLE advertising, scanning and GATT for multi-hop device-to-device relaying without internet or cellular connectivity. The architecture has been granted an Indian patent (No. 484816-001); the apps are still in active development.",
    lens:
      "No server means there is no central authority to trust: every relayed alert is only as trustworthy as the next hop. Designing for spoofed and replayed messages in a decentralised network taught me to think about failure modes before features.",
    stack: ["Java", "Android", "BLE Advertising", "GATT", "Multi-hop relay"],
    icon: "radio",
  },
  {
    id: "dues",
    name: "College Dues Management Portal",
    period: "Feb 2025 – May 2025",
    summary:
      "Web portal to manage hostel, bus and accounts dues through GRN. Role-based access for Admin, Manager and Student with real-time updates, CRUD workflows and modular backend logic built collaboratively with Git.",
    lens:
      "Three different roles see three different surfaces. Keeping students, managers and admins inside their own lanes with server-side checks is access control in practice.",
    stack: ["PHP", "MySQL", "Bootstrap", "Git"],
    icon: "wallet",
  },
  {
    id: "resort",
    name: "Resort Booking Website",
    period: "Oct 2023 – Apr 2024",
    summary:
      "Responsive resort booking site with Razorpay payment integration, optimised MySQL queries and a clean booking flow — deployed live on Hostinger.",
    lens:
      "A live checkout has nowhere to hide. Building one taught me why input validation, secret handling and HTTPS are non-negotiable in anything that touches money.",
    stack: ["HTML / CSS", "JavaScript", "PHP", "MySQL", "Razorpay"],
    icon: "hotel",
  },
  {
    id: "rsa",
    name: "Text File Encryption with RSA",
    period: "2023",
    summary:
      "C++ implementation of RSA key generation, file encryption and decryption — generating public/private keys, encrypting text files and restoring the original content.",
    lens:
      "Textbook RSA is a great way to understand public-key cryptography — and to see why real systems add OAEP padding and 2048+ bit keys.",
    stack: ["C++", "RSA", "Cryptography"],
    link: { label: "Source", href: "https://github.com/RAP7255/RSA-Algorithm-Encryption" },
    icon: "lock",
  },
];

export const experience = [
  {
    company: "Ufeus Consultancy Services Pvt. Ltd.",
    role: "Forward Deployed Engineer",
    period: "Apr 2026 – Sep 2026",
    mode: "Remote",
    product: "Zuluprops Real Estate Platform",
    mark: "LOG 01",
    bullets: [
      "Contributed to the Zuluprops real estate platform across frontend, backend and application testing.",
      "Developed a CRM to manage client leads, property listings, builder information and related real-estate data using React.js, Next.js, Python, FastAPI and PostgreSQL.",
      "Built new features across the platform, improving application capabilities and streamlining business workflows.",
      "Performed end-to-end manual testing from user and developer perspectives — identifying defects, validating functionality and protecting release quality.",
      "Built responsive web pages for desktop, tablet and mobile, and used Claude AI for assisted development, debugging and code optimisation.",
    ],
    stack: ["React.js", "Next.js", "Python", "FastAPI", "PostgreSQL", "Manual QA", "Claude AI"],
  },
];

export const leadership = [
  { role: "Treasurer", org: "ACES, TKIET" },
  { role: "Event Coordinator", org: "Eureka & Jidnyasa (National Level), TKIET" },
  { role: "Technical Team Member", org: "CSI Student Chapter, TKIET" },
  { role: "Treasurer", org: "UNICS, TKIETP" },
];

export const education = [
  {
    period: "Aug 2023 – Expected May 2026",
    title: "B.Tech in Computer Science Engineering",
    org: "Shivaji University, Kolhapur — TKIET, Warananagar",
    score: "CGPA: 8.24",
  },
  {
    period: "Dec 2020 – Jun 2023",
    title: "Diploma in Computer Science & Engineering",
    org: "MSBTE, Mumbai — TKIETP, Warananagar",
    score: "84.40%",
  },
  {
    period: "Completed Mar 2020",
    title: "Secondary School Certificate (SSC)",
    org: "TKEA, Warananagar",
    score: "88.40%",
  },
];

export const certifications = [
  {
    name: "Google AI Essentials",
    issuer: "Coursera",
    period: "Aug 2024 – May 2025",
    note: "AI fundamentals, responsible usage and practical applications.",
  },
  {
    name: "Fundamentals of Cyber Security",
    issuer: "Coursera",
    period: "Oct 2023 – Apr 2024",
    note: "Cyber threats, protection mechanisms and security best practices.",
  },
];

export const now = {
  intro:
    "Clarity CRM is still evolving, and a new full-stack project is in progress. Alongside that, I'm sharpening the fundamentals that make products reliable.",
  building: [
    {
      name: "Clarity AI CRM",
      status: "In progress",
      text: "Refining the CRM workspace, AI assistance and the deployment pipeline — the project keeps growing as I learn.",
      href: clarity.live,
      repo: clarity.repo,
    },
    {
      name: "New project",
      status: "In progress",
      text: "A new full-stack product is taking shape. More details when it's ready to show.",
    },
  ],
  upgrading: [
    {
      title: "Full-stack architecture",
      text: "Next.js App Router, React, FastAPI and PostgreSQL — designing systems that stay maintainable as they grow.",
    },
    {
      title: "Product engineering",
      text: "Taking features from schema and API all the way to a shipped interface, with QA on both sides.",
    },
    {
      title: "AI-assisted development",
      text: "Using Claude to debug faster, review code and explore better implementations.",
    },
    {
      title: "Release quality",
      text: "End-to-end manual testing, CI/CD and the boring checks that keep releases predictable.",
    },
  ],
};
