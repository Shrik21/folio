import type { PremiumTemplateMeta } from "./types";

const full = {
  maxProjects: Number.POSITIVE_INFINITY,
  maxExperience: Number.POSITIVE_INFINITY,
  maxEducation: Number.POSITIVE_INFINITY,
  maxSkills: Number.POSITIVE_INFINITY,
  featureProject: true,
  contact: true,
};

/**
 * Premium drafts. Ids, `premium: true`, accent, layout, and category match
 * `artifacts/api-server/src/lib/portfolio-catalog.ts`.
 * `isPremium` / `tier` are the picker fields the current OpenAPI schema does not carry yet.
 */
export const premiumTemplateCatalog: PremiumTemplateMeta[] = [
  {
    id: "meridian",
    name: "Meridian",
    category: "Writing & Content",
    description: "A magazine masthead in ivory and copper, with a feature story and a quiet colophon.",
    premium: true,
    isPremium: true,
    tier: "premium",
    accent: "#8c3f24",
    accentSurface: "#f3eee6",
    accentOptions: ["#8c3f24", "#1f4d3a", "#243e73"],
    layout: "meridian",
    recommendedFor: ["Writer", "Brand Designer", "Editor"],
    fonts: {
      display: "Fraunces",
      body: "Outfit",
      href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,620;1,9..144,500;1,9..144,620&family=Outfit:wght@400;500;600&display=swap",
    },
    free: { maxProjects: 1, maxExperience: 1, maxEducation: 0, maxSkills: 4, featureProject: false, contact: false },
    premiumFeatures: [
      "Feature essay for the first project",
      "Full experience, education, and skills",
      "Ink contact band",
      "Accent theming",
      "Scroll reveal and row hover",
      "No Folio badge",
    ],
  },
  {
    id: "atelier",
    name: "Atelier",
    category: "Design & Creative",
    description: "A dark studio rail and a mosaic of project plates for visual work.",
    premium: true,
    isPremium: true,
    tier: "premium",
    accent: "#d6ef4a",
    accentSurface: "#141311",
    accentOptions: ["#d6ef4a", "#f0a7c0", "#9ad7ff"],
    layout: "atelier",
    recommendedFor: ["Designer", "Art Director", "Photographer"],
    fonts: {
      display: "Syne",
      body: "Manrope",
      href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Syne:wght@500;600;700;800&display=swap",
    },
    free: { maxProjects: 2, maxExperience: 0, maxEducation: 0, maxSkills: 0, featureProject: false, contact: false },
    premiumFeatures: [
      "Sticky identity rail with navigation",
      "Asymmetric project mosaic",
      "Experience, education, skills, and contact",
      "Accent theming",
      "Plate hover and scroll reveal",
      "No Folio badge",
    ],
  },
  {
    id: "nocturne",
    name: "Nocturne",
    category: "Software Engineering",
    description: "A night reading room for engineers: serif headlines and dossier projects, without a terminal costume.",
    premium: true,
    isPremium: true,
    tier: "premium",
    accent: "#9ec1ff",
    accentSurface: "#0e1424",
    accentOptions: ["#9ec1ff", "#f0c36a", "#8ee0c0"],
    layout: "nocturne",
    recommendedFor: ["Staff Engineer", "Software Developer", "Engineering Manager"],
    fonts: {
      display: "Newsreader",
      body: "Figtree",
      href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,450;0,6..72,560;1,6..72,450;1,6..72,560&display=swap",
    },
    free: { maxProjects: 1, maxExperience: 0, maxEducation: 0, maxSkills: 6, featureProject: false, contact: false },
    premiumFeatures: [
      "Spec strip drawn only from real profile fields",
      "Dossier projects with a technology column",
      "Experience timeline, education, and contact",
      "Accent theming",
      "Row hover and scroll reveal",
      "No Folio badge",
    ],
  },
  {
    id: "vanguard",
    name: "Vanguard",
    category: "Business & Consulting",
    description: "An executive page in navy and champagne, with the career narrative ahead of the project list.",
    premium: true,
    isPremium: true,
    tier: "premium",
    accent: "#6b4e2a",
    accentSurface: "#f7f4ef",
    accentOptions: ["#6b4e2a", "#1f4d3a", "#7a2e2e"],
    layout: "vanguard",
    recommendedFor: ["Consultant", "Executive", "Product Manager"],
    fonts: {
      display: "Source Serif 4",
      body: "Libre Franklin",
      href: "https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,500;0,8..60,650;1,8..60,500&display=swap",
    },
    free: { maxProjects: 0, maxExperience: 2, maxEducation: 0, maxSkills: 5, featureProject: false, contact: false },
    premiumFeatures: [
      "Navy masthead",
      "Full career narrative",
      "Project grid, education, and contact card",
      "Accent theming",
      "Scroll reveal",
      "No Folio badge",
    ],
  },
  {
    id: "lumen",
    name: "Lumen",
    category: "Design & Creative",
    description: "A warm bento of paper tiles for product designers who want light, not noise.",
    premium: true,
    isPremium: true,
    tier: "premium",
    accent: "#9a3412",
    accentSurface: "#f8f3ee",
    accentOptions: ["#9a3412", "#1f4d3a", "#243e73"],
    layout: "lumen",
    recommendedFor: ["Product Designer", "UI/UX Designer", "Design Engineer"],
    fonts: {
      display: "Instrument Serif",
      body: "Plus Jakarta Sans",
      href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
    },
    free: { maxProjects: 2, maxExperience: 0, maxEducation: 0, maxSkills: 6, featureProject: false, contact: false },
    premiumFeatures: [
      "Full bento: experience, education, skills, contact",
      "Soft light wash",
      "Accent theming",
      "Tile hover and scroll reveal",
      "No Folio badge",
    ],
  },
];

export function getPremiumTemplate(id: string): PremiumTemplateMeta | undefined {
  return premiumTemplateCatalog.find((template) => template.id === id);
}

const premiumLimits = full;
export { premiumLimits };
