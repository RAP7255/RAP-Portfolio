export const profile = {
  name: "Rajvardhan Abhay Pilankar",
  shortName: "Rajvardhan Pilankar",
  firstName: "Rajvardhan",
  lastName: "Pilankar",
  role: "Software Engineer",
  location: "Kolhapur, Maharashtra, India",
  email: "pilankarrajvardhan@gmail.com",
  phone: "+91 91464 05670",
  github: "https://github.com/RAP7255",
  linkedin: "https://linkedin.com/in/rajvardhan-pilankar",
  resume: "/Rajvardhan_Pilankar_Resume.pdf",
  availability: "Open to software engineering roles · 2026",
  roles: ["Software Engineer", "Full-Stack Developer", "Forward Deployed Engineer"],
  intro:
    "I build real-world software, turn ideas into working products, and enjoy figuring out how things work under the hood. Always learning, experimenting, and building something new.",
};

export const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "FastAPI",
  "Python",
  "PostgreSQL",
  "Java",
  "PHP",
  "Swagger",
  "Jira",
  "Git / GitHub",
  "Docker",
  "Linux",
];

export const stackGroups = [
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"],
  },
  {
    label: "Backend",
    items: ["Python", "FastAPI", "PHP", "Java", "C / C++"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MySQL", "SQLAlchemy", "Alembic"],
  },
  {
    label: "Workflow & tools",
    items: ["Git / GitHub", "Swagger", "Jira", "Docker", "Linux", "Claude AI", "Manual testing", "Product design"],
  },
];

export const clarity = {
  name: "Clarity AI CRM",
  kicker: "Featured · Individual project · Live",
  tagline: "A CRM for sales teams to manage customers efficiently.",
  period: "2026 – Present",
  live: "https://claritycrmai.vercel.app",
  repo: "https://github.com/RAP7255/Project-CRM",
  summary:
    "Built solo, end to end: lead creation, a sales pipeline, user dashboards and internal chat, with AI assist and AI verdicts, report generation, admin system monitoring, account invitations, logs and role-based access.",
  buildPoints: [
    "Core sales workflow: lead creation, pipeline, user dashboards, internal chat and customer tracking in one workspace.",
    "AI assist and AI verdicts, report generation, account invitations, activity logs and system monitoring for admins.",
    "Security and role-based access built into the product from the start — shipped on Vercel, Render and Neon with CI/CD.",
  ],
  systemPoints: [
    "Auth: short-lived JWT access tokens with rotating refresh tokens, scrypt password hashing, lockout, rate limiting and revocable server-side sessions.",
    "Access control: strict RBAC scoping across Superadmin, Manager and Sales Agent roles — even a Superadmin cannot read customer records.",
    "Data protection: end-to-end encrypted chat where the server never sees plaintext, encrypted secrets at rest, audit logs and a fail-closed docs surface.",
  ],
  stack: ["React", "Next.js", "Python", "FastAPI", "PostgreSQL", "Manual testing", "Git / GitHub"],
  note: "Free-tier demo — the API may take a moment to wake up.",
};

export type Project = {
  id: string;
  name: string;
  period: string;
  summary: string;
  lens: string;
  stack: string[];
  link?: { label: string; href: string };
  icon: "radio" | "wallet" | "hotel" | "lock";
};

export const projects: Project[] = [
  {
    id: "nova",
    name: "NOVA — Offline Emergency Alert System",
    period: "Final year project",
    summary:
      "An offline SOS alert system for low-network areas. Phones form a decentralised mesh where every device is both sender and receiver, relaying messages hop by hop over BLE — no internet or cellular needed.",
    lens:
      "With no central server, trust has to be designed into the network itself. Reasoning about spoofed and replayed alerts across a multi-hop mesh was the hardest part of the build.",
    stack: ["Android Studio", "Java", "BLE", "ESP32", "GATT"],
    link: { label: "Source", href: "https://github.com/RAP7255/NOVA-BETA" },
    icon: "radio",
  },
  {
    id: "dues",
    name: "College No Dues",
    period: "2025",
    summary:
      "Students were queueing across departments just to collect signatures for a no-dues form. I built a system that automates that manual approval workflow end to end.",
    lens:
      "A process problem before it was a code problem: model each department's approval, then let the software chase signatures instead of students.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML / CSS"],
    link: { label: "Source", href: "https://github.com/RAP7255/CollageNoDues" },
    icon: "wallet",
  },
  {
    id: "rsa",
    name: "RSA Text File Encryption",
    period: "College project",
    summary:
      "A short C++ exercise in public-key cryptography: generate RSA keys and encrypt or decrypt text files.",
    lens:
      "Textbook RSA — enough to see why real systems add padding and use much larger keys.",
    stack: ["C++", "RSA"],
    link: { label: "Source", href: "https://github.com/RAP7255/RSA-Algorithm-Encryption" },
    icon: "lock",
  },
  {
    id: "resort",
    name: "Fantasy Beach Resort",
    period: "Diploma final year project",
    summary:
      "Booking and portfolio website for a real resort, built during my diploma and used by actual guests.",
    lens:
      "A live site for a real business: content, bookings and mobile layouts had to work for guests, not just look good in a demo.",
    stack: ["PHP", "JavaScript", "HTML / CSS", "MySQL"],
    link: { label: "Visit site", href: "https://www.fantasybeachresort.com" },
    icon: "hotel",
  },
];

export const experience = [
  {
    company: "Ufeus Consultancy Services Pvt. Ltd.",
    role: "Forward Deployed Engineer",
    period: "Apr 2026 – Sep 2026",
    mode: "Remote",
    product: "Zuluprops.com",
    productHref: "https://zuluprops.com",
    productNote: "India's first AI-powered real-estate listing and search platform",
    mark: "LOG 01",
    bullets: [
      "Worked on Zuluprops.com — India's first AI-powered real-estate listing and searching platform.",
      "Manually tested every page, listed all the bugs, reported them in Jira and solved them according to priority.",
      "Developed various new features across the product and made every page responsive for major screen sizes.",
      "Designed user dashboards and built a centralized system to manage all property listing data.",
      "Built a system to manage customer leads and track their progress — an in-house CRM for the sales team.",
    ],
    stack: ["React", "Next.js", "Swagger", "FastAPI", "Claude", "Manual testing", "Jira", "Git / GitHub", "Product design"],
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

export const languages = ["English", "Hindi", "Marathi"];

export const now = {
  project: {
    name: "New project",
    status: "In progress",
    text: "A new build is taking shape — focused on levelling up my backend API and security engineering. Details when it's ready to show.",
  },
  upgrading: [
    {
      title: "Backend engineering",
      text: "Designing APIs and data models that stay clear as the product grows.",
    },
    {
      title: "System design",
      text: "Thinking in services, queues and failure modes before writing the first endpoint.",
    },
    {
      title: "API & security",
      text: "Auth, validation and access control treated as product features, not afterthoughts.",
    },
    {
      title: "Reliable delivery",
      text: "Testing, CI/CD and the boring checks that keep releases predictable.",
    },
  ],
};
