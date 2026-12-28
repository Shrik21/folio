import type { PortfolioTemplate } from "./types";

/**
 * Every portfolio template: what it's called, who it suits, whether it's free,
 * which layout it uses, and its palette and typography. The backend catalog
 * (api-server/src/lib/portfolio-catalog.ts) must list the same ids and premium
 * flags, because it enforces what can be saved and published.
 */

export type TemplateGroup = "technical" | "non-technical";

export type TemplateLayout =
  | "clean"
  | "developer"
  | "bento"
  | "sidebar"
  | "editorial"
  | "minimal"
  | "split"
  | "gallery"
  | "timeline"
  | "academic"
  | "creative"
  | "executive"
  | "meridian"
  | "atelier"
  | "nocturne"
  | "vanguard"
  | "lumen";

export type TemplateTheme = {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  /** Secondary text; meets WCAG AA on bg, surface and surfaceAlt. */
  muted: string;
  border: string;
  /** Fills and decoration. */
  accent: string;
  /** Accent-coloured text; meets AA on bg and surface. */
  accentText: string;
  /** Text placed on an accent fill. */
  onAccent: string;
  /** Secondary accent (dates, cover art). */
  highlight: string;
  /** Strong dark panel, and the text that sits on it. */
  ink: string;
  onInk: string;
  display: string;
  body: string;
  mono: string;
  radius: string;
};

export type CatalogTemplate = PortfolioTemplate & {
  groups: TemplateGroup[];
  layoutKind: TemplateLayout;
  theme: TemplateTheme;
  /** Hidden by an admin: kept so existing portfolios render, but not offered to choose. */
  hidden?: boolean;
  /** Set for templates uploaded as HTML/CSS/JS (a ZIP). They render in a sandboxed frame instead of a built-in layout. */
  bundle?: { version: number; entry?: string; files?: number; bytes?: number };
};

const INTER = "var(--font-inter), ui-sans-serif, system-ui, sans-serif";
const BRICOLAGE = "var(--font-display-face), var(--font-inter), ui-sans-serif, sans-serif";
const PLAYFAIR = "var(--tf-playfair), Georgia, 'Times New Roman', serif";
const GARAMOND = "var(--tf-garamond), Garamond, Georgia, serif";
const GROTESK = "var(--tf-grotesk), var(--font-inter), ui-sans-serif, sans-serif";
const MONO = "var(--tf-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const SYNE = "var(--tf-syne), var(--font-inter), ui-sans-serif, sans-serif";
const OUTFIT = "var(--tf-outfit), var(--font-inter), ui-sans-serif, sans-serif";
const FRAUNCES = "var(--tf-fraunces), Georgia, serif";
const NEWSREADER = "var(--tf-newsreader), Georgia, serif";
const FIGTREE = "var(--tf-figtree), var(--font-inter), ui-sans-serif, sans-serif";
const MANROPE = "var(--tf-manrope), var(--font-inter), ui-sans-serif, sans-serif";
const SOURCE_SERIF = "var(--tf-source-serif), Georgia, serif";
const FRANKLIN = "var(--tf-franklin), var(--font-inter), ui-sans-serif, sans-serif";
const PLEX = "var(--tf-plex), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const light = (overrides: Partial<TemplateTheme>): TemplateTheme => ({
  bg: "#ffffff",
  surface: "#ffffff",
  surfaceAlt: "#f4f6fb",
  text: "#16203a",
  muted: "#5b6680",
  border: "#e8ebf2",
  accent: "#2f6fed",
  accentText: "#1f56d6",
  onAccent: "#ffffff",
  highlight: "#f59e0b",
  ink: "#16203a",
  onInk: "#f8fafc",
  display: BRICOLAGE,
  body: INTER,
  mono: MONO,
  radius: "16px",
  ...overrides,
});

const dark = (overrides: Partial<TemplateTheme>): TemplateTheme => ({
  bg: "#0b1020",
  surface: "#0f1629",
  surfaceAlt: "rgba(255, 255, 255, 0.03)",
  text: "#f1f5f9",
  muted: "#94a3b8",
  border: "rgba(255, 255, 255, 0.10)",
  accent: "#77e6c0",
  accentText: "#77e6c0",
  onAccent: "#0b1020",
  highlight: "#fcd34d",
  ink: "#020617",
  onInk: "#f1f5f9",
  display: INTER,
  body: INTER,
  mono: MONO,
  radius: "12px",
  ...overrides,
});

/** Category labels in display order, per group. "Universal" templates appear in both groups. */
export const templateCategories: Record<TemplateGroup, string[]> = {
  technical: ["Universal", "Software Engineering", "Frontend & Mobile", "Data & AI", "Cloud & Security"],
  "non-technical": [
    "Universal",
    "Design & Creative",
    "Writing & Content",
    "Marketing & Sales",
    "Business & Consulting",
    "Education",
    "Healthcare",
    "Law & Public Service",
  ],
};

export const groupLabels: Record<TemplateGroup, string> = {
  technical: "Technical",
  "non-technical": "Non-technical",
};

export const templateCatalog: CatalogTemplate[] = [
  {
    id: "clean-professional",
    name: "Clean Professional",
    category: "Universal",
    groups: ["technical", "non-technical"],
    description: "A composed, editorial portfolio for every kind of professional.",
    premium: false,
    accent: "#2f6fed",
    layout: "clean",
    layoutKind: "clean",
    recommendedFor: ["Developer", "Product Manager", "Consultant", "Teacher"],
    theme: light({}),
  },

  // ---- Technical: Software Engineering -------------------------------
  {
    id: "developer-command-center",
    name: "Developer Command Center",
    category: "Software Engineering",
    groups: ["technical"],
    description: "A focused dark canvas for technical work, systems thinking, and shipped projects.",
    premium: true,
    accent: "#77e6c0",
    layout: "developer",
    layoutKind: "developer",
    recommendedFor: ["Software Developer", "AI Engineer", "Data Scientist"],
    theme: dark({}),
  },
  {
    id: "plain-text",
    name: "Plain Text",
    category: "Software Engineering",
    groups: ["technical"],
    description: "A quiet, text-first page set in monospace. Nothing distracts from the work.",
    premium: false,
    accent: "#b93a0b",
    layout: "minimal",
    layoutKind: "minimal",
    recommendedFor: ["Software Developer", "Backend Engineer", "Open-source Maintainer"],
    theme: light({
      bg: "#fbfbf8",
      surface: "#fbfbf8",
      surfaceAlt: "#f1f0ea",
      text: "#111111",
      muted: "#5c5c5c",
      border: "#dedcd3",
      accent: "#b93a0b",
      accentText: "#b93a0b",
      display: MONO,
      body: MONO,
      radius: "0px",
    }),
  },
  {
    id: "tech-lead",
    name: "Tech Lead",
    category: "Software Engineering",
    groups: ["technical"],
    description: "A leadership-first layout that puts scope, teams, and outcomes up front.",
    premium: true,
    accent: "#0f766e",
    layout: "executive",
    layoutKind: "executive",
    recommendedFor: ["Engineering Manager", "Tech Lead", "Staff Engineer"],
    theme: light({
      bg: "#f8fafc",
      surfaceAlt: "#f1f5f9",
      text: "#0f172a",
      muted: "#475569",
      border: "#e2e8f0",
      accent: "#0f766e",
      accentText: "#0f766e",
      highlight: "#5eead4",
      ink: "#0f172a",
      onInk: "#f8fafc",
      display: GROTESK,
      radius: "10px",
    }),
  },

  // ---- Technical: Frontend & Mobile ----------------------------------
  {
    id: "frontend-studio",
    name: "Frontend Studio",
    category: "Frontend & Mobile",
    groups: ["technical"],
    description: "A split-screen layout with a bold color panel and room for polished UI work.",
    premium: false,
    accent: "#4f46e5",
    layout: "split",
    layoutKind: "split",
    recommendedFor: ["Frontend Developer", "Mobile Developer", "UI Engineer"],
    theme: light({
      surface: "#f7f7fb",
      surfaceAlt: "#eeedfa",
      text: "#1e1b4b",
      muted: "#55527a",
      border: "#e7e6f3",
      accent: "#4f46e5",
      accentText: "#4338ca",
      highlight: "#f472b6",
      display: GROTESK,
      radius: "18px",
    }),
  },
  {
    id: "app-showcase",
    name: "App Showcase",
    category: "Frontend & Mobile",
    groups: ["technical"],
    description: "Project-first cards with vivid covers, made for shipped apps and side projects.",
    premium: true,
    accent: "#0369a1",
    layout: "gallery",
    layoutKind: "gallery",
    recommendedFor: ["Mobile Developer", "Product Engineer", "Indie Hacker"],
    theme: light({
      bg: "#f5f9ff",
      surfaceAlt: "#e8f2ff",
      text: "#0b1b33",
      muted: "#4a5b75",
      border: "#dce7f5",
      accent: "#0369a1",
      accentText: "#0369a1",
      highlight: "#22d3ee",
      ink: "#0b1b33",
      display: OUTFIT,
      radius: "22px",
    }),
  },

  // ---- Technical: Data & AI ------------------------------------------
  {
    id: "research-scientist",
    name: "Research Scientist",
    category: "Data & AI",
    groups: ["technical"],
    description: "A classic CV layout with serif typography, suited to research and publications.",
    premium: false,
    accent: "#1d4ed8",
    layout: "academic",
    layoutKind: "academic",
    recommendedFor: ["Data Scientist", "Researcher", "ML Engineer"],
    theme: light({
      bg: "#fffdf8",
      surface: "#fffdf8",
      surfaceAlt: "#f5f1e6",
      text: "#1c1917",
      muted: "#57534e",
      border: "#e7e2d6",
      accent: "#1d4ed8",
      accentText: "#1d4ed8",
      display: GARAMOND,
      body: GARAMOND,
      radius: "4px",
    }),
  },
  {
    id: "neural",
    name: "Neural",
    category: "Data & AI",
    groups: ["technical"],
    description: "A dark, gradient-lit canvas for AI and machine-learning work.",
    premium: true,
    accent: "#a78bfa",
    layout: "creative",
    layoutKind: "creative",
    recommendedFor: ["AI Engineer", "ML Researcher", "Data Scientist"],
    theme: dark({
      bg: "#09090f",
      surface: "#12121c",
      surfaceAlt: "#1a1a2a",
      text: "#ededf5",
      muted: "#a1a1b5",
      border: "rgba(255, 255, 255, 0.08)",
      accent: "#a78bfa",
      accentText: "#c4b5fd",
      onAccent: "#0b0b12",
      highlight: "#22d3ee",
      display: SYNE,
      radius: "20px",
    }),
  },

  // ---- Technical: Cloud & Security -----------------------------------
  {
    id: "cloud-console",
    name: "Cloud Console",
    category: "Cloud & Security",
    groups: ["technical"],
    description: "A console-style sidebar layout for infrastructure, reliability, and platform work.",
    premium: false,
    accent: "#f97316",
    layout: "sidebar",
    layoutKind: "sidebar",
    recommendedFor: ["DevOps Engineer", "Cloud Architect", "SRE"],
    theme: dark({
      bg: "#0f141c",
      surface: "#151c27",
      surfaceAlt: "#111822",
      text: "#e6edf5",
      muted: "#9aa8ba",
      border: "#243044",
      accent: "#f97316",
      accentText: "#fb923c",
      onAccent: "#1a0d02",
      highlight: "#38bdf8",
      display: GROTESK,
      radius: "10px",
    }),
  },
  {
    id: "secure-shell",
    name: "Secure Shell",
    category: "Cloud & Security",
    groups: ["technical"],
    description: "A hardened terminal aesthetic in red and amber for security work.",
    premium: true,
    accent: "#f87171",
    layout: "developer",
    layoutKind: "developer",
    recommendedFor: ["Security Engineer", "Penetration Tester", "SOC Analyst"],
    theme: dark({
      bg: "#0c0a0a",
      surface: "#151111",
      surfaceAlt: "rgba(255, 255, 255, 0.03)",
      text: "#f5eded",
      muted: "#b3a3a3",
      accent: "#f87171",
      accentText: "#fca5a5",
      onAccent: "#1a0505",
      highlight: "#fbbf24",
      radius: "6px",
    }),
  },

  // ---- Non-technical: Design & Creative -------------------------------
  {
    id: "bento-professional",
    name: "Bento Professional",
    category: "Design & Creative",
    groups: ["non-technical"],
    description: "An expressive modular layout for people with a range of work to show.",
    premium: true,
    accent: "#d87852",
    layout: "bento",
    layoutKind: "bento",
    recommendedFor: ["Designer", "Product Manager", "Consultant", "Marketing Professional"],
    theme: light({
      bg: "#f4efe8",
      surfaceAlt: "#f4efe8",
      text: "#2a211b",
      muted: "#6b5d52",
      border: "#efe6dc",
      accent: "#d87852",
      accentText: "#a84c29",
      onAccent: "#2a211b",
      highlight: "#f2c14e",
      ink: "#2a211b",
      onInk: "#f4efe8",
      radius: "28px",
    }),
  },
  {
    id: "gallery",
    name: "Gallery",
    category: "Design & Creative",
    groups: ["non-technical"],
    description: "A project-first grid with bold covers, for visual work that lives behind a link.",
    premium: false,
    accent: "#0a0a0a",
    layout: "gallery",
    layoutKind: "gallery",
    recommendedFor: ["Designer", "Photographer", "Illustrator"],
    theme: light({
      bg: "#fafafa",
      surfaceAlt: "#ececec",
      text: "#0a0a0a",
      muted: "#525252",
      border: "#e5e5e5",
      accent: "#0a0a0a",
      accentText: "#0a0a0a",
      highlight: "#ff5c38",
      ink: "#0a0a0a",
      onInk: "#fafafa",
      display: GROTESK,
      radius: "14px",
    }),
  },
  {
    id: "swiss",
    name: "Swiss",
    category: "Design & Creative",
    groups: ["non-technical"],
    description: "Grid-true Swiss typography in black, white, and a single red.",
    premium: false,
    accent: "#d0021b",
    layout: "minimal",
    layoutKind: "minimal",
    recommendedFor: ["Graphic Designer", "Brand Designer", "Art Director"],
    theme: light({
      surfaceAlt: "#f4f4f4",
      text: "#111111",
      muted: "#555555",
      border: "#e2e2e2",
      accent: "#d0021b",
      accentText: "#c8001a",
      display: GROTESK,
      radius: "0px",
    }),
  },

  // ---- Non-technical: Writing & Content ------------------------------
  {
    id: "editorial",
    name: "Editorial",
    category: "Writing & Content",
    groups: ["non-technical"],
    description: "Magazine-style typography with a serif masthead, made for writers and storytellers.",
    premium: false,
    accent: "#b91c1c",
    layout: "editorial",
    layoutKind: "editorial",
    recommendedFor: ["Writer", "Journalist", "Content Strategist"],
    theme: light({
      bg: "#fdfcf9",
      surface: "#fdfcf9",
      surfaceAlt: "#f3f0e8",
      text: "#141414",
      muted: "#575550",
      border: "#e4e0d6",
      accent: "#b91c1c",
      accentText: "#b91c1c",
      display: PLAYFAIR,
      radius: "0px",
    }),
  },

  // ---- Non-technical: Marketing & Sales ------------------------------
  {
    id: "growth",
    name: "Growth",
    category: "Marketing & Sales",
    groups: ["non-technical"],
    description: "A confident split layout in warm orange for marketers who measure what they ship.",
    premium: false,
    accent: "#c2410c",
    layout: "split",
    layoutKind: "split",
    recommendedFor: ["Marketing Professional", "Growth Marketer", "Sales Lead"],
    theme: light({
      bg: "#fffaf5",
      surface: "#ffffff",
      surfaceAlt: "#fdf0e4",
      text: "#1f1206",
      muted: "#6b5344",
      border: "#f3e3d3",
      accent: "#c2410c",
      accentText: "#c2410c",
      highlight: "#fdba74",
      display: OUTFIT,
      radius: "16px",
    }),
  },
  {
    id: "bold-studio",
    name: "Bold Studio",
    category: "Marketing & Sales",
    groups: ["non-technical"],
    description: "Oversized type on a dark stage with a lime accent. Loud, in a good way.",
    premium: true,
    accent: "#d9f99d",
    layout: "creative",
    layoutKind: "creative",
    recommendedFor: ["Creative Director", "Brand Strategist", "Content Creator"],
    theme: dark({
      bg: "#0a0a0a",
      surface: "#141414",
      surfaceAlt: "#1c1c1c",
      text: "#f5f5f5",
      muted: "#a3a3a3",
      accent: "#d9f99d",
      accentText: "#d9f99d",
      onAccent: "#0a0a0a",
      highlight: "#f0abfc",
      display: SYNE,
      radius: "24px",
    }),
  },

  // ---- Non-technical: Business & Consulting ---------------------------
  {
    id: "executive",
    name: "Executive",
    category: "Business & Consulting",
    groups: ["non-technical"],
    description: "Formal and assured: a navy masthead, gold details, and a leadership-first structure.",
    premium: false,
    accent: "#a16207",
    layout: "executive",
    layoutKind: "executive",
    recommendedFor: ["Consultant", "Executive", "Operations Leader"],
    theme: light({
      bg: "#fbfaf7",
      surfaceAlt: "#f3efe6",
      text: "#14213d",
      muted: "#4b5563",
      border: "#e7e3d9",
      accent: "#a16207",
      accentText: "#8a5a00",
      highlight: "#d4a72c",
      ink: "#14213d",
      onInk: "#f8f5ee",
      display: PLAYFAIR,
      radius: "8px",
    }),
  },
  {
    id: "freelance-studio",
    name: "Freelance Studio",
    category: "Business & Consulting",
    groups: ["non-technical"],
    description: "Soft pastel tiles that make services, clients, and contact details easy to scan.",
    premium: true,
    accent: "#a78bfa",
    layout: "bento",
    layoutKind: "bento",
    recommendedFor: ["Freelancer", "Consultant", "Small Business Owner"],
    theme: light({
      bg: "#f3f1fb",
      surfaceAlt: "#ebe7fa",
      text: "#221c3a",
      muted: "#5d5677",
      border: "#e6e1f6",
      accent: "#a78bfa",
      accentText: "#6d28d9",
      onAccent: "#221c3a",
      highlight: "#fbcfe8",
      ink: "#221c3a",
      onInk: "#f3f1fb",
      display: OUTFIT,
      radius: "26px",
    }),
  },
  {
    id: "ledger",
    name: "Ledger",
    category: "Business & Consulting",
    groups: ["non-technical"],
    description: "An ivory and forest-green resume layout with the calm precision finance roles need.",
    premium: true,
    accent: "#166534",
    layout: "sidebar",
    layoutKind: "sidebar",
    recommendedFor: ["Accountant", "Financial Analyst", "Banker"],
    theme: light({
      bg: "#fbf9f3",
      surface: "#ffffff",
      surfaceAlt: "#f1ede1",
      text: "#1a2e1f",
      muted: "#4f5d52",
      border: "#e3dccb",
      accent: "#166534",
      accentText: "#166534",
      highlight: "#ca8a04",
      display: GARAMOND,
      radius: "6px",
    }),
  },

  // ---- Non-technical: Education ---------------------------------------
  {
    id: "educator",
    name: "Educator",
    category: "Education",
    groups: ["non-technical"],
    description: "A friendly career timeline that tells your teaching story, class by class.",
    premium: false,
    accent: "#0f766e",
    layout: "timeline",
    layoutKind: "timeline",
    recommendedFor: ["Teacher", "Tutor", "Instructional Designer"],
    theme: light({
      bg: "#f6fbfa",
      surfaceAlt: "#e6f4f1",
      text: "#10302c",
      muted: "#4a615d",
      border: "#d5ebe6",
      accent: "#0f766e",
      accentText: "#0f766e",
      highlight: "#f59e0b",
      display: OUTFIT,
      radius: "20px",
    }),
  },
  {
    id: "academic-cv",
    name: "Academic CV",
    category: "Education",
    groups: ["non-technical"],
    description: "A traditional academic CV with small-caps headings and print-ready structure.",
    premium: true,
    accent: "#7c2d12",
    layout: "academic",
    layoutKind: "academic",
    recommendedFor: ["Researcher", "Lecturer", "PhD Candidate"],
    theme: light({
      surfaceAlt: "#f7f4ef",
      text: "#111111",
      muted: "#555555",
      border: "#dddddd",
      accent: "#7c2d12",
      accentText: "#7c2d12",
      display: GARAMOND,
      body: GARAMOND,
      radius: "0px",
    }),
  },

  // ---- Non-technical: Healthcare --------------------------------------
  {
    id: "care-team",
    name: "Care Team",
    category: "Healthcare",
    groups: ["non-technical"],
    description: "A calm, clinically clean resume layout for healthcare professionals.",
    premium: false,
    accent: "#0e7490",
    layout: "sidebar",
    layoutKind: "sidebar",
    recommendedFor: ["Nurse", "Physician", "Healthcare Administrator"],
    theme: light({
      bg: "#f5fafc",
      surface: "#ffffff",
      surfaceAlt: "#e3f2f7",
      text: "#0c2a33",
      muted: "#4a6670",
      border: "#d3e7ee",
      accent: "#0e7490",
      accentText: "#0e7490",
      highlight: "#34d399",
      display: OUTFIT,
      radius: "16px",
    }),
  },

  // ---- Non-technical: Law & Public Service ----------------------------
  {
    id: "impact",
    name: "Impact",
    category: "Law & Public Service",
    groups: ["non-technical"],
    description: "A mission-driven timeline for public service, policy, and nonprofit careers.",
    premium: false,
    accent: "#15803d",
    layout: "timeline",
    layoutKind: "timeline",
    recommendedFor: ["Nonprofit Professional", "Policy Analyst", "Community Organizer"],
    theme: light({
      bg: "#fbfcf8",
      surfaceAlt: "#eef5e9",
      text: "#172b1c",
      muted: "#4d5f51",
      border: "#dfe9d8",
      accent: "#15803d",
      accentText: "#15803d",
      highlight: "#eab308",
      radius: "18px",
    }),
  },
  {
    id: "counsel",
    name: "Counsel",
    category: "Law & Public Service",
    groups: ["non-technical"],
    description: "A formal serif layout in burgundy, suited to legal and advisory careers.",
    premium: true,
    accent: "#7f1d1d",
    layout: "editorial",
    layoutKind: "editorial",
    recommendedFor: ["Lawyer", "Paralegal", "Compliance Officer"],
    theme: light({
      bg: "#faf8f5",
      surface: "#faf8f5",
      surfaceAlt: "#f1ece5",
      text: "#1f1a17",
      muted: "#5a524c",
      border: "#e3dcd3",
      accent: "#7f1d1d",
      accentText: "#7f1d1d",
      display: GARAMOND,
      body: GARAMOND,
      radius: "0px",
    }),
  },

  // ---- Premium drafts: distinct layouts, not a restyle of Clean ----------
  {
    id: "meridian",
    name: "Meridian",
    category: "Writing & Content",
    groups: ["non-technical"],
    description: "A magazine masthead in ivory and copper, with a feature story and a quiet colophon.",
    premium: true,
    accent: "#8c3f24",
    layout: "meridian",
    layoutKind: "meridian",
    recommendedFor: ["Writer", "Brand Designer", "Editor"],
    theme: light({
      bg: "#f3eee6",
      surface: "#f7f2ea",
      surfaceAlt: "#e8e0d4",
      text: "#1c1712",
      muted: "#5e564c",
      border: "#ddd4c6",
      accent: "#8c3f24",
      accentText: "#8c3f24",
      onAccent: "#f7f2ea",
      highlight: "#c4a574",
      ink: "#1c1712",
      onInk: "#f3eee6",
      display: FRAUNCES,
      body: OUTFIT,
      radius: "18px",
    }),
  },
  {
    id: "atelier",
    name: "Atelier",
    category: "Design & Creative",
    groups: ["non-technical"],
    description: "A dark studio rail and a mosaic of project plates for visual work.",
    premium: true,
    accent: "#d6ef4a",
    layout: "atelier",
    layoutKind: "atelier",
    recommendedFor: ["Designer", "Art Director", "Photographer"],
    theme: dark({
      bg: "#11110f",
      surface: "#1a1a16",
      surfaceAlt: "#22221c",
      text: "#f4f1e8",
      muted: "#b7b3a6",
      border: "rgba(255, 255, 255, 0.10)",
      accent: "#d6ef4a",
      accentText: "#d6ef4a",
      onAccent: "#11110f",
      highlight: "#f4f1e8",
      ink: "#0b0b09",
      onInk: "#f4f1e8",
      display: SYNE,
      body: MANROPE,
      radius: "18px",
    }),
  },
  {
    id: "nocturne",
    name: "Nocturne",
    category: "Software Engineering",
    groups: ["technical"],
    description: "A night reading room for engineers: serif headlines and dossier projects, without a terminal costume.",
    premium: true,
    accent: "#9ec1ff",
    layout: "nocturne",
    layoutKind: "nocturne",
    recommendedFor: ["Staff Engineer", "Software Developer", "Engineering Manager"],
    theme: dark({
      bg: "#0d1220",
      surface: "#141b2d",
      surfaceAlt: "#1a2338",
      text: "#e8eefc",
      muted: "#9aabc8",
      border: "rgba(158, 193, 255, 0.16)",
      accent: "#9ec1ff",
      accentText: "#9ec1ff",
      onAccent: "#0d1220",
      highlight: "#f0d7a8",
      ink: "#080c16",
      onInk: "#e8eefc",
      display: NEWSREADER,
      body: FIGTREE,
      mono: PLEX,
      radius: "14px",
    }),
  },
  {
    id: "vanguard",
    name: "Vanguard",
    category: "Business & Consulting",
    groups: ["non-technical"],
    description: "An executive page in navy and champagne, with the career narrative ahead of the project list.",
    premium: true,
    accent: "#6b4e2a",
    layout: "vanguard",
    layoutKind: "vanguard",
    recommendedFor: ["Consultant", "Executive", "Product Manager"],
    theme: light({
      bg: "#f6f3ec",
      surface: "#fffdf8",
      surfaceAlt: "#efe8da",
      text: "#1b2433",
      muted: "#5b6170",
      border: "#e2d8c6",
      accent: "#6b4e2a",
      accentText: "#6b4e2a",
      onAccent: "#f6f3ec",
      highlight: "#c4a574",
      ink: "#14213d",
      onInk: "#f6f3ec",
      display: SOURCE_SERIF,
      body: FRANKLIN,
      radius: "10px",
    }),
  },
  {
    id: "lumen",
    name: "Lumen",
    category: "Design & Creative",
    groups: ["non-technical"],
    description: "A warm bento of paper tiles for product designers who want light, not noise.",
    premium: true,
    accent: "#9a3412",
    layout: "lumen",
    layoutKind: "lumen",
    recommendedFor: ["Product Designer", "UI/UX Designer", "Design Engineer"],
    theme: light({
      bg: "#f6f1e8",
      surface: "#fffdf8",
      surfaceAlt: "#efe6d8",
      text: "#2a211b",
      muted: "#6b5d52",
      border: "#e6dccb",
      accent: "#9a3412",
      accentText: "#9a3412",
      onAccent: "#fffdf8",
      highlight: "#e8a06a",
      ink: "#2a211b",
      onInk: "#f6f1e8",
      display: FRAUNCES,
      body: OUTFIT,
      radius: "28px",
    }),
  },
];

export const DEFAULT_TEMPLATE_ID = "clean-professional";

export function findTemplate(id?: string | null) {
  return templateCatalog.find((template) => template.id === id);
}

export function catalogEntry(id?: string | null) {
  return findTemplate(id) ?? templateCatalog[0];
}

/* ---------- Uploaded templates (admin panel) ------------------------------
 * Admins upload a JSON "template definition" that picks one of the layouts
 * above plus colours and fonts. These helpers turn a definition into the
 * theme the renderer uses, and turn any template back into a definition
 * (the admin "Download" button), so built-ins make good starting points.
 */

export const templateLayouts: TemplateLayout[] = [
  "clean", "developer", "bento", "sidebar", "editorial", "minimal",
  "split", "gallery", "timeline", "academic", "creative", "executive",
  "meridian", "atelier", "nocturne", "vanguard", "lumen",
];
const builtInLayouts: TemplateLayout[] = templateLayouts;

export const templateFonts = {
  inter: { label: "Inter", stack: INTER },
  bricolage: { label: "Bricolage Grotesque", stack: BRICOLAGE },
  playfair: { label: "Playfair Display", stack: PLAYFAIR },
  garamond: { label: "EB Garamond", stack: GARAMOND },
  grotesk: { label: "Space Grotesk", stack: GROTESK },
  mono: { label: "JetBrains Mono", stack: MONO },
  syne: { label: "Syne", stack: SYNE },
  outfit: { label: "Outfit", stack: OUTFIT },
  fraunces: { label: "Fraunces", stack: FRAUNCES },
  newsreader: { label: "Newsreader", stack: NEWSREADER },
  figtree: { label: "Figtree", stack: FIGTREE },
  manrope: { label: "Manrope", stack: MANROPE },
  sourceSerif: { label: "Source Serif 4", stack: SOURCE_SERIF },
  franklin: { label: "Libre Franklin", stack: FRANKLIN },
  plex: { label: "IBM Plex Mono", stack: PLEX },
} as const;
export type TemplateFontKey = keyof typeof templateFonts;

export const themeColorKeys = ["bg", "surface", "surfaceAlt", "text", "muted", "border", "accent", "accentText", "onAccent", "highlight", "ink", "onInk"] as const;
type ThemeColorKey = (typeof themeColorKeys)[number];

export type TemplateThemeDefinition = { base?: "light" | "dark"; headingFont?: TemplateFontKey; bodyFont?: TemplateFontKey; monoFont?: TemplateFontKey; radius?: number } & Partial<
  Record<ThemeColorKey, string>
>;

export type TemplateDefinition = {
  version?: 1;
  id: string;
  name: string;
  description: string;
  groups: TemplateGroup[];
  category: string;
  premium: boolean;
  layout: TemplateLayout;
  recommendedFor?: string[];
  theme: TemplateThemeDefinition;
};

/** A template as the API sends it: uploaded and restyled ones carry their definition's theme. */
export type ApiTemplate = PortfolioTemplate & {
  groups?: TemplateGroup[];
  theme?: TemplateThemeDefinition;
  source?: "built-in" | "custom" | "modified";
  hidden?: boolean;
  /** "bundle" templates are uploaded HTML; everything else uses a built-in layout. */
  kind?: "layout" | "bundle";
  bundleVersion?: number;
  bundle?: { entry: string; files: number; bytes: number };
};

/** Same rule as the API: hex or rgb()/rgba() only, so a colour can't smuggle in other CSS. */
const safeColor = /^(#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8}|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*(0|1|0?\.\d+)\s*)?\))$/;
const isLayout = (value?: string): value is TemplateLayout => builtInLayouts.includes(value as TemplateLayout);
const isFont = (value?: string): value is TemplateFontKey => Boolean(value && Object.hasOwn(templateFonts, value));

export function themeFromDefinition(definition: TemplateThemeDefinition = {}): TemplateTheme {
  const overrides: Partial<TemplateTheme> = {};
  for (const key of themeColorKeys) {
    const value = definition[key]?.trim();
    if (value && safeColor.test(value)) overrides[key] = value;
  }
  if (isFont(definition.headingFont)) overrides.display = templateFonts[definition.headingFont].stack;
  if (isFont(definition.bodyFont)) overrides.body = templateFonts[definition.bodyFont].stack;
  if (isFont(definition.monoFont)) overrides.mono = templateFonts[definition.monoFont].stack;
  const radius = definition.radius;
  if (typeof radius === "number" && Number.isInteger(radius) && radius >= 0 && radius <= 40) overrides.radius = `${radius}px`;
  return (definition.base === "dark" ? dark : light)(overrides);
}

/** A template's look as an uploadable definition, with every colour and font spelled out. */
export function definitionFromTemplate(template: CatalogTemplate): TemplateDefinition {
  const fontKey = (stack: string) => (Object.keys(templateFonts) as TemplateFontKey[]).find((key) => templateFonts[key].stack === stack);
  const theme: TemplateThemeDefinition = { base: relativeLuminance(template.theme.bg) < 0.4 ? "dark" : "light" };
  for (const key of themeColorKeys) theme[key] = template.theme[key];
  const headingFont = fontKey(template.theme.display);
  const bodyFont = fontKey(template.theme.body);
  const monoFont = fontKey(template.theme.mono);
  if (headingFont) theme.headingFont = headingFont;
  if (bodyFont) theme.bodyFont = bodyFont;
  if (monoFont) theme.monoFont = monoFont;
  const radius = Number.parseInt(template.theme.radius, 10);
  if (Number.isFinite(radius)) theme.radius = Math.min(40, Math.max(0, radius));
  return {
    version: 1,
    id: template.id,
    name: template.name,
    description: template.description,
    groups: template.groups,
    category: template.category,
    premium: template.premium,
    layout: template.layoutKind,
    recommendedFor: template.recommendedFor ?? [],
    theme,
  };
}

/** A full catalog entry for an uploaded definition (used for previews before saving). */
export function templateFromDefinition(definition: TemplateDefinition): CatalogTemplate {
  const theme = themeFromDefinition(definition.theme);
  return {
    id: definition.id,
    name: definition.name,
    category: definition.category,
    description: definition.description,
    premium: Boolean(definition.premium),
    accent: theme.accent,
    layout: definition.layout,
    recommendedFor: definition.recommendedFor ?? [],
    groups: definition.groups?.length ? definition.groups : ["non-technical"],
    layoutKind: isLayout(definition.layout) ? definition.layout : "clean",
    theme,
  };
}

/**
 * Merges the API's template list with local look data, keeping the API's
 * order, flags and visibility. Built-ins use the local catalog's palette;
 * uploaded or restyled templates use the theme the API sends.
 */
export function withCatalogData(templates: ApiTemplate[]): CatalogTemplate[] {
  // Extra API fields (source, hidden) ride along harmlessly.
  return templates.map(({ theme, groups, bundle, kind, bundleVersion, ...template }) => {
    const local = findTemplate(template.id);
    if (kind === "bundle") {
      return {
        ...template,
        groups: groups?.length ? groups : (local?.groups ?? ["non-technical"]),
        layoutKind: "clean" as const,
        theme: themeFromDefinition(),
        bundle: { version: bundleVersion ?? 0, ...bundle },
      };
    }
    if (!theme && local) return { ...local, ...template };
    return {
      ...template,
      groups: groups?.length ? groups : (local?.groups ?? ["non-technical"]),
      layoutKind: isLayout(template.layout) ? template.layout : (local?.layoutKind ?? "clean"),
      theme: theme ? themeFromDefinition(theme) : themeFromDefinition(),
    };
  });
}

/** Picks the entry for a template id: from a loaded list first, then the built-in catalog. */
export function resolveTemplate(id: string | null | undefined, templates?: CatalogTemplate[]) {
  return templates?.find((template) => template.id === id) ?? catalogEntry(id);
}

/** WCAG relative luminance for hex colours; other formats count as mid-grey. */
export function relativeLuminance(color: string) {
  const hex = color.trim().replace("#", "");
  if (!/^([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(hex)) return 0.5;
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const channel = parseInt(full.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio between two opaque hex colours, or null when either isn't plain hex. */
export function contrastRatio(a: string, b: string) {
  const plain = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  if (!plain.test(a.trim()) || !plain.test(b.trim())) return null;
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function inGroup(template: Pick<CatalogTemplate, "groups">, group: TemplateGroup) {
  return template.groups.includes(group);
}
