export type ProjectCategory = "ALL" | "AI & SYSTEMS" | "WEB APP" | "DESKTOP UI";

export interface LanguageSlice {
  name: string;
  percent: number;
  shade: string;
}

export interface ArchitectureLayer {
  id: string;
  label: string;
  path: string;
  summary: string;
  stack: string[];
}

export interface PinnedProject {
  id: string;
  code: string;
  name: string;
  tagline: string;
  category: Exclude<ProjectCategory, "ALL">;
  version?: string;
  featured?: boolean;
  repoUrl: string;
  liveUrl?: string;
  description: string;
  highlights: string[];
  stack: string[];
  languages: LanguageSlice[];
  architecture?: ArchitectureLayer[];
}

export const PINNED_PROJECTS: PinnedProject[] = [
  {
    id: "nexus",
    code: "SYS_01",
    name: "Nexus",
    tagline: "Autonomous Windows Desktop Agent & MCP Bridge",
    category: "AI & SYSTEMS",
    version: "v4.0.0",
    featured: true,
    repoUrl: "https://github.com/kashifahmed-dev/nexus",
    liveUrl: "https://nexuspcai.vercel.app/",
    description:
      "AI-powered autonomous Windows assistant connecting cloud LLMs and Model Context Protocol (MCP) clients with a local PC over a low-latency WebSocket relay—controlling files, terminals, processes, screenshots, and desktop apps through natural language.",
    highlights: [
      "Native MCP endpoint (/mcp) with Bearer token auth for ChatGPT, Claude, Cursor & Antigravity",
      "Defense-in-depth security: pairing codes, pepper-hashed device tokens, split user/MCP JWTs & sudo PIN lockouts",
      "Privacy-first offline local screenshot & image storage with zero third-party image hosting",
      "Resilient auto-reconnecting WebSocket bridge + one-click Inno Setup Windows installer (nexus-setup.exe)",
    ],
    stack: [
      "TypeScript",
      "Next.js 16",
      "C# .NET 10",
      "Electron",
      "Prisma 7",
      "WebSockets",
      "Neon Postgres",
      "Upstash Redis",
      "MCP",
    ],
    languages: [
      { name: "TypeScript", percent: 73.4, shade: "var(--ink)" },
      { name: "C#", percent: 22.5, shade: "var(--muted)" },
      { name: "Inno Setup", percent: 1.2, shade: "var(--subtle)" },
      { name: "CSS / PS / JS", percent: 2.9, shade: "var(--rule-strong)" },
    ],
    architecture: [
      {
        id: "cloud",
        label: "CLOUD BACKEND",
        path: "backend/",
        summary:
          "Node.js 20+ TypeScript cloud API and WebSocket relay deployed on Render. Orchestrates MCP tool calls, Gemini & Groq providers, Prisma 7 on Neon PostgreSQL, and Upstash Redis for pairing codes, OTPs, and sudo lockouts.",
        stack: ["Node.js 20+", "TypeScript", "Prisma 7", "Neon", "Upstash Redis", "Render"],
      },
      {
        id: "web",
        label: "NEXT.JS WEB",
        path: "frontend/",
        summary:
          "Next.js 16 web application deployed on Vercel providing the live AI chat workspace, device pairing interface, terminal output viewer, and sudo PIN authorization flows.",
        stack: ["Next.js 16", "React", "TypeScript", "Vercel"],
      },
      {
        id: "desktop",
        label: "WINDOWS AGENT",
        path: "LocalBE/Desktop/",
        summary:
          "Native C# .NET 10 (net10.0-windows) single-file companion agent (nexus-agent.exe) paired with an Electron desktop UI wrapper, PowerShell build pipeline, and Inno Setup installer.",
        stack: ["C# .NET 10", "Electron", "PowerShell", "Inno Setup"],
      },
      {
        id: "security",
        label: "SECURITY & MCP",
        path: "/mcp + auth",
        summary:
          "Separates user dashboard JWTs from MCP and device tokens, enforces sliding sudo PIN TTLs and lockout thresholds, and stores captured screenshots locally on-device.",
        stack: ["MCP Protocol", "Bearer Auth", "PEPPER_SECRET", "Sudo PIN TTL"],
      },
    ],
  },
  {
    id: "college-wise",
    code: "SYS_02",
    name: "College-Wise",
    tagline: "Academic & Teacher Notes Organization Platform",
    category: "WEB APP",
    repoUrl: "https://github.com/kashifahmed-dev/college-wise",
    liveUrl: "https://college-wise.vercel.app/",
    description:
      "Custom Next.js web application built to organize teacher lectures, course notes, and personal study material in a fast, distraction-free workspace.",
    highlights: [
      "Structured workspace separating teacher-shared materials and personal study notes",
      "Built on Next.js App Router with Geist typography for crisp long-form reading",
      "Live production deployment hosted on Vercel",
    ],
    stack: ["Next.js", "JavaScript", "Geist Font", "Vercel"],
    languages: [
      { name: "JavaScript", percent: 99.9, shade: "var(--ink)" },
      { name: "Other", percent: 0.1, shade: "var(--subtle)" },
    ],
  },
  {
    id: "custom-homepage",
    code: "SYS_03",
    name: "Custom-Homepage",
    tagline: "Universal AI New-Tab & Live Desktop Wallpaper",
    category: "DESKTOP UI",
    repoUrl: "https://github.com/kashifahmed-dev/Custom-Homepage",
    description:
      "Zero-framework browser new-tab replacement and interactive Windows live desktop wallpaper (via Lively Wallpaper) crafted in pure HTML5, CSS3, and Vanilla JavaScript.",
    highlights: [
      "Universal AI & Search Hub toggling across Google, ChatGPT, Claude, Gemini, Perplexity, YouTube & Wikipedia",
      "Drag-and-drop modular glassmorphism widgets with custom live video/image wallpaper uploads",
      "Built-in productivity suite: task manager with progress ring, quick notes & minimalist clock",
      "Personal habits module: Salah tracker heatmap, daily reflections (Dua) & Tasbeeh counter",
    ],
    stack: ["HTML5", "Vanilla CSS3", "Vanilla JS", "Lively Wallpaper"],
    languages: [
      { name: "JavaScript", percent: 44.7, shade: "var(--ink)" },
      { name: "CSS", percent: 28.2, shade: "var(--muted)" },
      { name: "HTML", percent: 27.1, shade: "var(--subtle)" },
    ],
  },
  {
    id: "custom-desktop-wallpaper",
    code: "SYS_04",
    name: "Custom-Desktop-Wallpaper",
    tagline: "Lightweight Interactive Desktop Canvas",
    category: "DESKTOP UI",
    repoUrl: "https://github.com/kashifahmed-dev/custom-desktop-wallpaper",
    description:
      "Minimal, dependency-free interactive desktop wallpaper engineered with pure CSS, HTML, and JavaScript for responsive desktop visuals without heavy runtime overhead.",
    highlights: [
      "Zero external runtime libraries—pure browser-native CSS & JavaScript animations",
      "Interactive elements designed specifically for desktop wallpaper engines",
      "Balanced styling-first architecture (41.3% CSS, 30.6% HTML, 28.1% JS)",
    ],
    stack: ["CSS3", "HTML5", "JavaScript"],
    languages: [
      { name: "CSS", percent: 41.3, shade: "var(--ink)" },
      { name: "HTML", percent: 30.6, shade: "var(--muted)" },
      { name: "JavaScript", percent: 28.1, shade: "var(--subtle)" },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "ALL",
  "AI & SYSTEMS",
  "WEB APP",
  "DESKTOP UI",
];
