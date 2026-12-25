export type StackLayerId = "ALL" | "FRONTEND" | "BACKEND" | "DESKTOP" | "AI";

export interface StackSkill {
  name: string;
  usedIn: string;
  iconKey:
    | "code"
    | "globe"
    | "layers"
    | "wind"
    | "braces"
    | "server"
    | "radio"
    | "database"
    | "hard-drive"
    | "zap"
    | "cpu"
    | "box"
    | "monitor"
    | "package"
    | "terminal"
    | "sparkles"
    | "shield"
    | "git";
}

export interface StackCategory {
  id: Exclude<StackLayerId, "ALL">;
  code: string;
  title: string;
  subtitle: string;
  skills: StackSkill[];
}

export interface OrbitNode {
  id: string;
  label: string;
  layer: Exclude<StackLayerId, "ALL">;
  ring: "inner" | "outer";
  angleDeg: number;
  iconKey: StackSkill["iconKey"];
}

export const STACK_FILTERS: StackLayerId[] = [
  "ALL",
  "FRONTEND",
  "BACKEND",
  "DESKTOP",
  "AI",
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "FRONTEND",
    code: "LAYER_01",
    title: "FRONTEND",
    subtitle: "App Router UIs, responsive layouts & motion systems",
    skills: [
      { name: "TypeScript", usedIn: "Nexus · Portfolio", iconKey: "code" },
      { name: "Next.js 16", usedIn: "Nexus · College Wise", iconKey: "globe" },
      { name: "React", usedIn: "Nexus · Portfolio", iconKey: "layers" },
      { name: "Tailwind CSS", usedIn: "Nexus · Portfolio", iconKey: "wind" },
      { name: "HTML5 / CSS3", usedIn: "Custom-Homepage", iconKey: "braces" },
    ],
  },
  {
    id: "BACKEND",
    code: "LAYER_02",
    title: "BACKEND & REALTIME",
    subtitle: "Relays, schemas, persistence & low-latency state",
    skills: [
      { name: "Node.js 20+", usedIn: "Nexus Backend", iconKey: "server" },
      { name: "WebSockets", usedIn: "Nexus Relay", iconKey: "radio" },
      { name: "Prisma 7", usedIn: "Nexus ORM", iconKey: "database" },
      { name: "Neon Postgres", usedIn: "Nexus Database", iconKey: "hard-drive" },
      { name: "Upstash Redis", usedIn: "Nexus Cache", iconKey: "zap" },
    ],
  },
  {
    id: "DESKTOP",
    code: "LAYER_03",
    title: "DESKTOP & WINDOWS",
    subtitle: "Native agents, wrappers & automated installers",
    skills: [
      { name: "C#", usedIn: "Nexus Agent (22.5%)", iconKey: "cpu" },
      { name: ".NET 10", usedIn: "net10.0-windows", iconKey: "box" },
      { name: "Electron", usedIn: "Nexus Desktop UI", iconKey: "monitor" },
      { name: "Inno Setup", usedIn: "nexus-setup.exe", iconKey: "package" },
      { name: "PowerShell", usedIn: "Windows Automation", iconKey: "terminal" },
    ],
  },
  {
    id: "AI",
    code: "LAYER_04",
    title: "AI & PROTOCOLS",
    subtitle: "Tool protocols, inference providers & auth boundaries",
    skills: [
      { name: "MCP Server", usedIn: "Nexus /mcp endpoint", iconKey: "radio" },
      { name: "Gemini", usedIn: "Nexus AI Provider", iconKey: "sparkles" },
      { name: "Groq", usedIn: "Nexus AI Provider", iconKey: "zap" },
      { name: "REST / JWT", usedIn: "Split User & MCP Auth", iconKey: "shield" },
      { name: "Git", usedIn: "Source Control", iconKey: "git" },
    ],
  },
];

export const ORBIT_NODES: OrbitNode[] = [
  { id: "next", label: "Next.js", layer: "FRONTEND", ring: "inner", angleDeg: -35, iconKey: "globe" },
  { id: "node", label: "Node", layer: "BACKEND", ring: "inner", angleDeg: 145, iconKey: "server" },
  { id: "csharp", label: "C#", layer: "DESKTOP", ring: "outer", angleDeg: -50, iconKey: "cpu" },
  { id: "dotnet", label: ".NET", layer: "DESKTOP", ring: "outer", angleDeg: 15, iconKey: "box" },
  { id: "prisma", label: "Prisma", layer: "BACKEND", ring: "outer", angleDeg: 120, iconKey: "database" },
  { id: "mcp", label: "MCP", layer: "AI", ring: "outer", angleDeg: 215, iconKey: "radio" },
];

export const SHIPPED_IN_ITEMS: { repo: string; meta: string; href: string }[] = [
  {
    repo: "nexus",
    meta: "TS 73.4% / C# 22.5%",
    href: "https://github.com/kashifahmed-dev/nexus",
  },
  {
    repo: "college-wise",
    meta: "JS 99.9%",
    href: "https://github.com/kashifahmed-dev/college-wise",
  },
  {
    repo: "Custom-Homepage",
    meta: "Vanilla JS 44.7% / CSS 28.2%",
    href: "https://github.com/kashifahmed-dev/Custom-Homepage",
  },
  {
    repo: "custom-desktop-wallpaper",
    meta: "CSS 41.3% / HTML 30.6% / JS 28.1%",
    href: "https://github.com/kashifahmed-dev/custom-desktop-wallpaper",
  },
];
