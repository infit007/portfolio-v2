/**
 * SINGLE SOURCE OF TRUTH for all portfolio copy & content.
 * Edit this file to change any text, project, link or metric.
 *
 * Anti-fabrication rule: every fact here is verified — no invented stats,
 * client names, testimonials, URLs or merged-PR claims.
 */

export const profile = {
  name: "Jayesh Suntha",
  heroName: "JAYESH",
  heroLocation: "BENGALURU, INDIA",
  role: "Full Stack Software Engineer",
  location: "Bengaluru, India",
  availability: "Open to work",
  email: "wjsuntha@gmail.com",
  avatar: "/hero-portrait.png",
  resume: "/Jayesh Suntha.pdf",
  resumeTitle: "Jayesh Suntha — Full Stack AI Engineer",
  timezone: "UTC+5:30 · IN",
  roleLine: "FULL STACK SOFTWARE ENGINEER · AI-NATIVE",
} as const;

export const socials = [
  { label: "GitHub", handle: "@infit007", href: "https://github.com/infit007" },
  {
    label: "LinkedIn",
    handle: "Jayesh Suntha",
    href: "https://www.linkedin.com/in/jayesh-suntha-827481221/",
  },
  { label: "X", handle: "@jayeshn8n", href: "https://x.com/jayeshn8n" },
] as const;

/* ── Hero bento sidebar ─────────────────────────────────────────── */

/** Numbered anchor nav inside the bento card. */
export const heroNav = [
  { index: "01", label: "WORK", href: "#work" },
  { index: "02", label: "OSS", href: "#opensource" },
  { index: "03", label: "AI", href: "#ai" },
  { index: "04", label: "ABOUT", href: "#about" },
] as const;

export const heroVersion = "V2.0";

/** Sections observed by the floating scroll indicator (index = editorial numbering). */
export const sectionNav = [
  { id: "about", index: "01", label: "About" },
  { id: "work", index: "02", label: "Featured projects" },
  { id: "opensource", index: "03", label: "Open source" },
  { id: "ai", index: "04", label: "AI engineering" },
  { id: "skills", index: "05", label: "Technical skills" },
  { id: "experience", index: "06", label: "Experience" },
  { id: "certifications", index: "07", label: "Certifications" },
  { id: "education", index: "08", label: "Education" },
  { id: "community", index: "09", label: "Hackathons & community" },
] as const;

/** White pitch card — highlighted spans render in amber with a hand-drawn underline. */
export const pitch = {
  lead: "Hi, I'm Jayesh. I build ",
  highlight1: "full-stack products",
  mid: " with an ",
  highlight2: "AI-native workflow",
  tail: " — interface, API and data, from first commit to production.",
} as const;

/** Two pillar cards under the pitch. */
export const pillars = [
  {
    index: "01",
    title: "Full-Stack",
    body: "React and Node end to end — REST + realtime APIs, PostgreSQL, and offline-first PWAs.",
  },
  {
    index: "02",
    title: "AI-Native",
    body: "Claude Certified Developer. AI wired into how I scope, build, review and ship.",
  },
] as const;

/** Open Source card — links straight to #opensource. */
export type OssCardItem = {
  name: string;
  pr: string;
  status: "Open" | "Merged";
  note?: string;
};

export const ossCard = {
  title: "Open Source",
  href: "#opensource",
  items: [
    {
      name: "Cricket Monster · Shared Rate Limiter",
      pr: "PR #75",
      status: "Open",
      note: "Magic links, uploads & likes",
    },
    { name: "Openlogo · Publishable Key Auth", pr: "PR #1111", status: "Open" },
    { name: "Openlogo · File Extensions", pr: "PR #1096", status: "Merged" },
  ] as OssCardItem[],
} as const;

/** Three compact proof cards. */
export const proofCards = [
  { value: "B.Tech '25", label: "CS & Eng." },
  { value: "Top 11", label: "NASA Space" },
  { value: "12 Badges", label: "Google Cloud" },
] as const;

/* ── Section copy ───────────────────────────────────────────────── */

export const about = {
  index: "01 / 09",
  label: "About",
  titleLead: "Engineer first, ",
  titleAccent: "AI-native",
  titleTail: " by default.",
  bio: [
    "I'm Jayesh, a full stack software engineer based in Bengaluru, India. I work across the whole surface of a product — interface, API and data — and AI is part of how I build, not a badge on the landing page.",
    "I completed my B.Tech in Computer Science & Engineering in 2025, then worked at Slog Solutions and LTIMindtree, raised open-source pull requests against Cricket Monster and Openlogo, and hold the Claude Certified Developer – Foundations credential along with 12 Google Cloud badges.",
  ],
  facts: [
    { term: "Based in", value: "Bengaluru, India" },
    { term: "Time zone", value: "UTC+5:30 · IN" },
    { term: "Status", value: "Open to work" },
    { term: "Focus", value: "Full-stack · AI-native" },
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  scope: string;
  focus: string;
  tags: readonly string[];
  challenge: string;
  approach: string;
  outcome: string;
  link?: string;
  linkLabel?: string;
  /** Verified external links — `/URI` annotations extracted verbatim from the resume PDF. */
  links?: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "margboard-display-signage-cms",
    title: "MargBoard Display Signage CMS",
    summary:
      "Built a digital signage dashboard where companies manage separate screen fleets and push live ad updates via Socket.IO, paired with a Mapbox and Service Worker display web app that caches route data offline and flips return trips automatically.",
    role: "Full-stack engineering",
    scope: "CMS dashboard + display web app",
    focus: "Digital signage + fleet display",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Socket.io", "Supabase", "Mapbox"],
    challenge:
      "Fleet signage operators need one live dashboard to manage separate screen fleets and push ad updates in real time, while vehicle display screens face intermittent connectivity and must keep route signage accurate across outbound and return trips.",
    approach:
      "Built a digital signage dashboard where companies manage separate screen fleets and push live ad updates via Socket.IO over a React, TypeScript, Node.js, PostgreSQL, and Supabase backend. Created a display web app with Mapbox and Service Workers that caches route data offline and flips return trips automatically.",
    outcome:
      "Companies manage their screen fleets and push live ad updates from the CMS dashboard, while the display web app stays usable offline via cached route data and handles return-trip transitions automatically.",
    link: "https://github.com/infit007/margboard-digital-signage-cms",
    linkLabel: "View on GitHub",
    links: [
      { label: "Code", href: "https://github.com/infit007/margboard-digital-signage-cms" },
      { label: "CMS", href: "https://margboard-cms.vercel.app/" },
      { label: "Display", href: "https://margboard-signage.vercel.app/" },
    ],
  },
  {
    slug: "military-canteen-slot-booking",
    title: "Military Canteen Slot Booking",
    summary:
      "A slot-booking web app for a military canteen: QR-checked reservations, role-based access control and approval flows over a Prisma/PostgreSQL backend.",
    role: "Full-stack engineering",
    scope: "Web app · internal tool",
    focus: "QR booking with approvals",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Prisma"],
    challenge:
      "Without a booking system, canteen visits depend on walk-ins: no guaranteed slot, no reliable way to verify a reservation at the counter, and no clear boundary between what ordinary users, staff and administrators are allowed to do.",
    approach:
      "I built it with React on the front end and an Express API over PostgreSQL through Prisma. Bookings are created against time slots and confirmed with a QR code that staff scan at the counter. Role-based access control gives users, canteen staff and administrators each their own permissions, and approval flows carry the requests that need a human sign-off.",
    outcome:
      "A slot means something: every reservation carries a scannable QR code, access is enforced by role instead of by convention, and requests that need approval move through a defined path rather than an inbox.",
    link: "https://github.com/infit007/slot-booking",
    linkLabel: "View on GitHub",
    links: [
      { label: "Code", href: "https://github.com/infit007/slot-booking" },
      { label: "Live", href: "https://slot-booking-lime.vercel.app/" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

/* ── Open source (#opensource) ──────────────────────────────────── */

export type OssProject = {
  repo: string;
  title: string;
  badge?: string;
  /** Exact GitHub status, e.g. "PR #75 Open" — verified against the owner's screenshots. */
  statusLabel: string;
  status: "open" | "merged";
  prLabel: string;
  prTitle: string;
  prStats: string;
  summary: string;
  details: readonly string[];
  prHref: string;
  issueLabel: string;
  issueHref: string;
  repoHref: string;
  /** Optional live-site link (`/URI` extracted verbatim from the resume PDF). */
  websiteHref?: string;
};

/** Primary GitHub profile link (Open Source section header). */
export const githubProfile = "https://github.com/infit007";

export const openSource: readonly OssProject[] = [
  {
    repo: "TeamShiksha/cricket-monster",
    title: "Cricket Monster · Shared Rate Limiter",
    badge: "Newest",
    statusLabel: "PR #75 Open",
    status: "open",
    prLabel: "PR #75",
    prTitle: "feat(api): add shared fixed-window rate limiter",
    prStats: "+269 lines · 5 files · 4/4 checks passing",
    summary:
      "Implemented shared PostgreSQL-backed rate-limiting infrastructure to protect magic-link authentication (magicLinkEmail, magicLinkIp — #18), image uploads (uploadsPerHour: 20 — #22), and likes (#40) — blocking burst abuse with standardized HTTP 429 RATE_LIMITED responses and Retry-After headers.",
    details: [
      "Built a reusable createRateLimiter(db, now) helper backed by the existing auth_rate_limits PostgreSQL table (key = rule + subject) with atomic INSERT ... ON CONFLICT (key) DO UPDATE ... RETURNING — no Redis",
      "Centralized all rate-limit rules (AUTH_RULES) in @cricket-monster/contracts for magic links, uploads, and likes",
      "Implemented automatic fixed-window resets, rule/subject isolation, and Hono onError 429 + Retry-After integration",
      "Added 6 automated PGlite/Vitest tests; pnpm lint (118 files, 0 errors), pnpm typecheck (4 packages), and pnpm test (26/26 passing)",
    ],
    prHref: "https://github.com/TeamShiksha/cricket-monster/pull/75",
    issueLabel: "Issue #13",
    issueHref: "https://github.com/TeamShiksha/cricket-monster/issues/13",
    repoHref: "https://github.com/TeamShiksha/cricket-monster",
  },
  {
    repo: "TeamShiksha/openlogo",
    title: "Openlogo · Publishable API Keys & Origin Restrictions",
    statusLabel: "PR #1111 Open",
    status: "open",
    prLabel: "PR #1111",
    prTitle: "[Feat] Issue-1107 Implement publishable keys with origin restrictions Backend",
    prStats: "+1,934 −51 · 25 files · 3 commits · 7 checks",
    summary:
      "Implemented direct logo retrieval (GET /api/logo/image) using publishable API keys with origin whitelisting, active-key validation, and automated tests.",
    details: [
      "Direct logo retrieval via GET /api/logo/image",
      "Publishable API keys with origin whitelisting",
      "Active-key validation with automated tests",
    ],
    prHref: "https://github.com/TeamShiksha/openlogo/pull/1111",
    issueLabel: "Issue #1107",
    issueHref: "https://github.com/TeamShiksha/openlogo/issues/1107",
    repoHref: "https://github.com/TeamShiksha/openlogo",
    websiteHref: "https://www.openlogo.fyi/",
  },
  {
    repo: "TeamShiksha/openlogo",
    title: "Openlogo · Logo File Extension in Search Results",
    statusLabel: "PR #1096 Merged",
    status: "merged",
    prLabel: "PR #1096",
    prTitle: "Merged into stage",
    prStats: "+59 −12 · 5 files",
    summary:
      "Added the dynamic extension field to the backend search response, displayed format badges (e.g., PNG, SVG) in search result cards, and added/updated tests.",
    details: [
      "Dynamic extension field on the backend search response",
      "Format badges (PNG, SVG) in search result cards",
      "Tests added/updated: +59 −12 across 5 files",
    ],
    prHref: "https://github.com/TeamShiksha/openlogo/pull/1096",
    issueLabel: "Issue #1095",
    issueHref: "https://github.com/TeamShiksha/openlogo/issues/1095",
    repoHref: "https://github.com/TeamShiksha/openlogo",
  },
];

/* ── AI engineering (#ai) ────────────────────────────────────────── */

export const aiEngineering = {
  index: "04 / 09",
  label: "AI engineering",
  titleLead: "Building with AI, ",
  titleAccent: "Not Just Using AI.",
  note: "How AI shows up in the work",
  cards: [
    {
      title: "Certified",
      body: "Claude Certified Developer – Foundations — structured grounding in how LLM-powered applications are built and evaluated.",
    },
    {
      title: "AI-native workflow",
      body: "AI is wired into how I scope, code, review and test — faster feedback loops without skipping the engineering discipline.",
    },
    {
      title: "Features, not demos",
      body: "AI features ship behind typed APIs and tests, with clear failure states and honest limits instead of magic.",
    },
  ],
} as const;

/* ── Technical skills (#skills) ──────────────────────────────────── */

export const skills = {
  index: "05 / 09",
  label: "Technical skills",
  titleLead: "The stack I ",
  titleAccent: "actually",
  titleTail: " build with.",
  note: "No percentage bars — just the tools",
  groups: [
    {
      title: "Languages",
      items: ["TypeScript", "JavaScript", "SQL", "HTML & CSS"],
    },
    {
      title: "Frontend",
      items: ["React.js", "Next.js", "Tailwind CSS", "Responsive UI", "Offline-first PWA"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Express", "REST APIs", "Socket.io", "PostgreSQL", "Prisma", "Supabase"],
    },
    {
      title: "AI",
      items: ["OpenCode","Claude", "LLM-powered features", "Agentic workflows", "AI-assisted development"],
    },
    {
      title: "Mapping & realtime",
      items: ["Mapbox", "GPS tracking", "Realtime sync"],
    },
    {
      title: "Tooling",
      items: ["Git", "pnpm", "Vitest", "PGlite", "ESLint"],
    },
    {
      title: "Cloud",
      items: ["AWS","Google Cloud"],
    },
  ],
} as const;

/* ── Experience (#experience) ────────────────────────────────────── */

/** Verified credential with its `/URI` link extracted verbatim from `public/Jayesh Suntha.pdf`. */
export type ExperienceCredential = {
  label: string;
  href: string;
};

export type ExperienceEntry = {
  period: string;
  role: string;
  org: string;
  location: string;
  /** Verified credentials from signed letters / certificates (linked to the PDF's URI annotations). */
  credentials: readonly ExperienceCredential[];
  highlights: readonly string[];
  tags: readonly string[];
};

/**
 * Verified against the owner's resume and signed official letters
 * (Experience Cum Relieving Letter: 01 Aug 2025 – 07 Feb 2026;
 * Army Regt. Certificate of Appreciation, 01 Oct 2025).
 */
export const experience: readonly ExperienceEntry[] = [
  {
    period: "Feb 2026 — Nov 2026",
    role: "Software Engineer",
    org: "LTM (LTIMindtree)",
    location: "Bengaluru, India",
    credentials: [
      {
        label: "Certificate of Completion · Orchard – MERN (Shoshin School, FY 2026–27)",
        href: "https://drive.google.com/file/d/13Wa6RMG6bBWIwCFS7bMLeS8PJV0l1OZu/view?usp=sharing",
      },
    ],
    highlights: [
      "Developed and maintained enterprise web applications for a global client using React.js, Node.js, Express.js, PostgreSQL, and REST APIs in an Agile Scrum team (Jira).",
      "Implemented REST APIs, optimized SQL queries, delivered frontend features, and resolved production issues through debugging and root cause analysis.",
      "Wrote unit tests and bug fixes, collaborating with senior engineers and QA using Git-based workflows.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "Jira", "Git"],
  },
  {
    period: "Aug 2025 — Feb 2026",
    role: "Web Developer & Trainer",
    org: "Slog Solutions Pvt. Ltd.",
    location: "Dehradun, India",
    credentials: [
      {
        label: "Experience Cum Relieving Letter",
        href: "https://drive.google.com/file/d/1a882NFu3DvN7to4HMu4EjiirbSbsFpBC/view?usp=sharing",
      },
      {
        label: "Army Regt. Certificate of Appreciation (Oct 2025)",
        href: "https://drive.google.com/file/d/1Kg2F4ZA9d8N2MP09-OyePAeZ4P05-rUd/view?usp=drivesdk",
      },
    ],
    highlights: [
      "Built a full-stack military canteen slot booking platform (React.js, Node.js, Express.js, PostgreSQL) with secure authentication, QR-code verification, and role-based access control.",
      "Implemented REST APIs for booking workflows, user management, and approvals; gathered requirements, tested, and supported deployment.",
      "Conducted a 1-month Web Development & AI course for personnel of the 59 Infantry Division Signal Regiment (Certificate of Appreciation, Capt. Sandeep Rawat, OC IT, 01 Oct 2025) alongside university Full Stack & AI workshops.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "RBAC", "QR Auth", "Technical Training"],
  },
];

/* ── Certifications (#certifications) ────────────────────────────── */

export const certifications = {
  index: "07 / 09",
  label: "Certifications",
  titleLead: "Credentials that ",
  titleAccent: "back",
  titleTail: " the work.",
  items: [
    {
      title: "Claude Certified Developer – Foundations",
      issuer: "Anthropic",
      detail: "Foundations credential for building with Claude.",
      /** `/URI` annotation extracted verbatim from the resume PDF. */
      href: "https://www.credly.com/badges/05c78f2f-b946-4983-8798-62a8f662d24e/public_url",
    },
    {
      title: "12 Google Cloud badges",
      issuer: "Google Cloud",
      detail: "12 badges earned across Google Cloud learning tracks.",
    },
  ],
} as const;

/* ── Education (#education) ──────────────────────────────────────── */

export type EducationItem = {
  qualification: string;
  org: string;
  period?: string;
  result?: string;
};

export const education = {
  index: "08 / 09",
  label: "Education",
  titleLead: "Where I ",
  titleAccent: "studied",
  titleTail: ".",
  items: [
    {
      qualification: "B.Tech, Computer Science & Engineering",
      org: "GEHU",
      period: "2021 — 2025",
    },
    {
      qualification: "Senior Secondary (XII)",
      org: "DPS Ranipur, Haridwar",
      result: "82.8%",
    },
    {
      qualification: "Secondary (X)",
      org: "DPS Ranipur, Haridwar",
      result: "91.4%",
    },
  ] satisfies EducationItem[],
};

/* ── Hackathons & community (#community) ─────────────────────────── */

export type CommunityItem = {
  event: string;
  place: string;
  year?: string;
  result: string;
  detail: string;
};

export const community = {
  index: "09 / 09",
  label: "Hackathons & community",
  titleLead: "Beyond the ",
  titleAccent: "day job",
  titleTail: ".",
  items: [
    {
      event: "NASA Space Apps Challenge",
      place: "Noida",
      year: "2024",
      result: "Top 11",
      detail: "Finished in the top 11 at the Noida NASA Space Apps hackathon.",
    },
    {
      event: "Web Development & AI training",
      place: "59 Infantry Division Signal Regiment",
      year: "2025",
      result: "Certificate of Appreciation",
      detail:
        "Conducted a 1-month Web Development & AI course for personnel of the 59 Infantry Division Signal Regiment (Oct 2025).",
    },
    {
      event: "Open source",
      place: "Cricket Monster · Openlogo",
      result: "3 PRs raised",
      detail:
        "Shared rate limiter on Cricket Monster (PR #75, open) and Openlogo — publishable key auth (PR #1111, open) and search file extensions (PR #1096, merged).",
    },
  ] satisfies CommunityItem[],
};

/* ── Contact & footer (#contact) ─────────────────────────────────── */

export const footer = {
  availability: "Open to work",
  ctaLabel: "Have something to build?",
  ctaTitle: "Let's build something worth bookmarking.",
  ctaBody:
    "Tell me what you're working on — full-stack product, AI feature or open-source collaboration — and I'll come back with a clear next step.",
  copyright: "© 2026 Jayesh Suntha. All rights reserved.",
  builtWith: "Built with Next.js, Tailwind CSS & motion.",
  backToTop: "Back to top",
} as const;
