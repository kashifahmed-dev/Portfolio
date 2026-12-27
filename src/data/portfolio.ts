export interface ProjectRecord {
  id: string;
  number: string;
  title: string;
  role: string;
  status: string;
  year: string;
  purpose: string;
  summary: string;
  ownership: string;
  impact: string;
  stack: string[];
  repoUrl: string;
  repoLabel: string;
  diagramNodes: { label: string; detail: string }[];
}

export interface DecisionEntry {
  id: string;
  number: string;
  project: string;
  title: string;
  problem: string;
  constraint: string;
  approach: string;
  tradeoff: string;
  result: string;
  excerpt?: {
    caption: string;
    lines: string[];
  };
  hasArchitectureDiagram?: boolean;
}

export interface CapabilityRow {
  area: string;
  technologies: string[];
  evidence: string;
}

export const SITE_LINKS = {
  email: "kashifahmead8755@gmail.com",
  github: "https://github.com/kashifahmed-dev",
  nexusRepo: "https://github.com/kashifahmed-dev/nexus",
  portfolioRepo: "https://github.com/kashifahmed-dev/Portfolio",
  resumeUrl:
    (process.env.NEXT_PUBLIC_RESUME_URL ?? "").trim() ||
    "https://drive.google.com/file/d/165JpVLP-m-yFPDZGfyukNnrlr0so60E2/view?usp=sharing",
} as const;

export const HERO_STATS = [
  { value: "4+", label: "Shipped builds" },
  { value: "12+", label: "Core technologies" },
  { value: "2026", label: "Internship availability" },
] as const;

export const PROJECTS: ProjectRecord[] = [
  {
    id: "nexus",
    number: "01",
    title: "Nexus Desktop Assistant",
    role: "Full-Stack & Systems",
    status: "Active · Shipped",
    year: "2026",
    purpose:
      "Multi-service Windows automation platform bridging LLMs to local OS execution over MCP.",
    summary:
      "Connects a Next.js dashboard, Express and Prisma API, Electron client, C# background service, and a custom Model Context Protocol server into one controlled execution pipeline.",
    ownership:
      "Designed the cross-service architecture, risk-classification policy, PIN-lock gating, and C# Windows companion runtime.",
    impact:
      "PIN-locked device gating with tiered command risk classification before any shell action touches the OS.",
    stack: ["TypeScript", "Next.js", "Express", "Prisma", "Electron", "C#", "MCP"],
    repoUrl: SITE_LINKS.nexusRepo,
    repoLabel: "kashifahmed-dev/nexus",
    diagramNodes: [
      { label: "01 · MCP Dispatch", detail: "Typed device tools over Model Context Protocol" },
      { label: "02 · Risk Classifier", detail: "Read-safe, Approval-required, or Blocked tiers" },
      { label: "03 · PIN & Lock Gate", detail: "Halts execution if host is locked or lease expires" },
      { label: "04 · Task Runtime", detail: "PowerShell execution with background task promotion" },
    ],
  },
  {
    id: "system-pilot",
    number: "02",
    title: "System Pilot API",
    role: "Backend Runtime",
    status: "Shipped",
    year: "2026",
    purpose:
      "FastAPI backend service with structured JSON persistence and predictable local command dispatch.",
    summary:
      "Engineered around explicit endpoint contracts and lightweight file-backed JSON persistence so local automation workflows stay fast, inspectable, and dependency-light.",
    ownership:
      "Built the FastAPI routing layer, request validation schemas, JSON storage layer, and local dispatch handlers.",
    impact:
      "Clear service boundaries keep local automation workflows predictable and straightforward to debug.",
    stack: ["Python", "FastAPI", "REST API", "JSON Store"],
    repoUrl: SITE_LINKS.github,
    repoLabel: "View on GitHub",
    diagramNodes: [
      { label: "01 · HTTP Contract", detail: "Typed FastAPI endpoints with strict request models" },
      { label: "02 · Command Router", detail: "Low-latency local dispatch with isolated handlers" },
      { label: "03 · JSON Store", detail: "Human-readable structured state without DB overhead" },
    ],
  },
  {
    id: "sorting-race",
    number: "03",
    title: "Sorting Race Visualizer",
    role: "Algorithms & UI",
    status: "Shipped",
    year: "2026",
    purpose:
      "Interactive multi-way benchmark comparing Quick Sort, Bubble Sort, and Heap Sort side by side.",
    summary:
      "Instruments sorting algorithms at the step level to expose live comparison counts, swap traces, and relative execution behavior across identical input arrays.",
    ownership:
      "Implemented the algorithm instrumentation engine, synchronized step playback, and responsive comparison UI.",
    impact:
      "Visualizes comparison counts and live swap traces in real time to clarify algorithmic trade-offs.",
    stack: ["JavaScript", "HTML5", "CSS3", "DSA"],
    repoUrl: SITE_LINKS.github,
    repoLabel: "View on GitHub",
    diagramNodes: [
      { label: "01 · Shared Input", detail: "Identical array seeded across all three runners" },
      { label: "02 · Step Tracer", detail: "Captures every comparison and element swap" },
      { label: "03 · Parallel View", detail: "Quick Sort vs. Bubble Sort vs. Heap Sort" },
    ],
  },
  {
    id: "portfolio-system",
    number: "04",
    title: "Developer Portfolio System",
    role: "Frontend Engineering",
    status: "Shipped",
    year: "2026",
    purpose:
      "Editorial monochrome engineering portfolio built with Next.js 16, Tailwind CSS v4, and Canvas2D physics.",
    summary:
      "Structured as an engineering publication using server-rendered sections, hairline grids, custom Gravity Letters typography interaction, and strict accessibility standards.",
    ownership:
      "Designed and engineered the monochrome design system, responsive 12-column grid, interactive project index, and reduced-motion fallbacks.",
    impact:
      "Zero layout shift, full keyboard operability, and immediate content readability with motion disabled.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"],
    repoUrl: SITE_LINKS.portfolioRepo,
    repoLabel: "kashifahmed-dev/Portfolio",
    diagramNodes: [
      { label: "01 · Editorial Grid", detail: "12-column monochrome layout on #F1F0EC & #0A0A0A" },
      { label: "02 · Gravity Canvas", detail: "HiDPI glyph-sand hero headline with static fallback" },
      { label: "03 · Accessible UI", detail: "Keyboard-driven project index & WCAG AA+ contrast" },
    ],
  },
];

export const ENGINEERING_DECISIONS: DecisionEntry[] = [
  {
    id: "risk-classification",
    number: "01",
    project: "Nexus Desktop Assistant",
    title: "Tiered command risk classification paired with a timed PIN gate",
    problem:
      "Exposing a local Windows shell to an LLM through MCP creates immediate safety risks if destructive or state-changing commands execute unchecked.",
    constraint:
      "Read-only inspections need to stay fast without prompting on every call, while host execution must halt completely whenever the PC is locked or unattended.",
    approach:
      "Placed a deterministic policy classifier and a timed PIN-lease check between the MCP tool layer and the C# companion runtime. Every command is categorized into Read-Safe, Approval-Required, or Blocked before reaching PowerShell.",
    tradeoff:
      "Maintaining explicit AST/command rules and a PIN lease adds friction compared to an unrestricted shell bridge, and occasionally requires updating classification rules for new CLI patterns.",
    result:
      "Routine inspection commands run immediately with an audit trail, while destructive or unverified commands are gated or rejected before touching the OS.",
    hasArchitectureDiagram: true,
  },
  {
    id: "task-promotion",
    number: "02",
    project: "Nexus Local Runtime",
    title: "Auto-promoting long-running commands into tracked background tasks",
    problem:
      "Synchronous MCP tool calls time out when developers start builds, dev servers, or multi-step scripts that run longer than a few seconds.",
    constraint:
      "The MCP transport expects prompt responses, yet background processes still need observable stdout/stderr, optional stdin interaction, and safe targeted termination.",
    approach:
      "Built a local PowerShell task runtime that returns immediately for fast commands and automatically promotes anything running past 5 seconds into a tracked task ID with dedicated peek, input, and kill tools.",
    tradeoff:
      "Requires managing process handles, ring-buffered log streams, and lifecycle cleanup in the companion service instead of relying on simple fire-and-forget shell invocations.",
    result:
      "Long-running builds and dev servers never stall tool calls, and only explicitly tracked task IDs can be terminated—leaving unrelated processes untouched.",
    excerpt: {
      caption: "Runtime dispatch & background task promotion flow",
      lines: [
        "$ nexus-mcp call terminal --device KASHIF-PC --cmd \"npm run build\"",
        "[policy] tier: READ_OR_BUILD | session: UNLOCKED (PIN lease valid)",
        "[runtime] elapsed > 5000ms -> promoted to task-22092 (pid: 22092)",
        "[runtime] attach: task_peek(task-22092) | task_kill(task-22092)",
      ],
    },
  },
  {
    id: "service-boundaries",
    number: "03",
    project: "System Pilot API",
    title: "Explicit HTTP contracts with structured JSON persistence for local tooling",
    problem:
      "Local automation utilities often tangle command execution with ad-hoc scripts and heavy database setup, making them brittle to run and inspect.",
    constraint:
      "Needed a lightweight backend that starts reliably on a single workstation with zero external database administration while still enforcing predictable API contracts.",
    approach:
      "Implemented the service in Python with FastAPI for strict request/response validation and backed state with a structured JSON store behind dedicated repository boundaries.",
    tradeoff:
      "A JSON file store does not replace a relational database for high-concurrency multi-user writes, which is why multi-service platforms like Nexus use PostgreSQL and Prisma instead.",
    result:
      "Fast startup, human-inspectable state during debugging, and clean separation between HTTP routing, persistence, and local command execution.",
  },
];

export const CAPABILITY_MATRIX: CapabilityRow[] = [
  {
    area: "Product & Frontend Engineering",
    technologies: [
      "TypeScript",
      "Next.js 16 (App Router)",
      "React 19",
      "Tailwind CSS v4",
      "Motion",
    ],
    evidence:
      "Nexus Web Dashboard, Developer Portfolio System, Sorting Race Visualizer",
  },
  {
    area: "Backend & API Engineering",
    technologies: [
      "Node.js & Express",
      "Prisma ORM",
      "PostgreSQL",
      "Python & FastAPI",
      "REST APIs",
    ],
    evidence: "Nexus Express/Prisma API, System Pilot FastAPI Runtime",
  },
  {
    area: "Systems & Local-First Tooling",
    technologies: [
      "C#",
      "Electron",
      "Model Context Protocol (MCP)",
      "Windows Services & PowerShell",
    ],
    evidence: "Nexus Desktop Assistant & Windows Companion Service",
  },
  {
    area: "Supporting Engineering Practices",
    technologies: [
      "Strict Type Safety",
      "Keyboard Accessibility",
      "Reduced-Motion UX",
      "Git, GitHub & Vercel",
    ],
    evidence: "Applied across all shipped web and desktop repositories",
  },
];

export const ABOUT_METADATA = [
  { label: "Location", value: "Dehradun, Uttarakhand (Remote & on-site)" },
  { label: "Education", value: "BCA, ITM Dehradun (H.N.B. Garhwal University)" },
  {
    label: "Coursework",
    value: "Data Structures & Algorithms, Operating Systems, Graph Theory, Python",
  },
  { label: "Internship Goal", value: "Paid software engineering internships (2026)" },
] as const;

export const ENGINEERING_PRINCIPLES = [
  {
    title: "Own the whole path from schema to interface",
    detail:
      "I prefer understanding how data is modeled, validated, dispatched, and rendered rather than treating frontend and backend as disconnected walls.",
  },
  {
    title: "Make automation safe before making it fast",
    detail:
      "Local system tooling needs explicit guardrails—lock checks, risk tiers, and bounded process control—so autonomy remains predictable.",
  },
  {
    title: "Clarity over visual noise",
    detail:
      "Interfaces and APIs should expose real state, clear hierarchy, and honest behavior without relying on decorative complexity.",
  },
] as const;
