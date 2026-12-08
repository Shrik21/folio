/**
 * Portfolio content shape shared with the API (`PortfolioContent` in the OpenAPI spec)
 * and the live `/templates/:id` previews. Templates read this document and nothing else.
 */
export interface PersonalInfo {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  avatar?: string | null;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image?: string | null;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
}

export interface PortfolioContent {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  socialLinks: SocialLinks;
}

/** Fields the public page already has alongside `content`. */
export interface PortfolioDocument {
  slug: string;
  profession: string;
  purpose: string;
  templateId: string;
  content: PortfolioContent;
}

/**
 * `free` is the reduced preview (badge, fewer sections, locked color).
 * `premium` is the paid design. The template's catalog tier is always premium.
 */
export type TemplateVariant = "free" | "premium";

export interface TemplateRenderProps {
  portfolio: PortfolioDocument;
  variant: TemplateVariant;
  /** Honored only on the premium variant, and only when contrast is sufficient. */
  accent?: string;
}

export interface VariantLimits {
  maxProjects: number;
  maxExperience: number;
  maxEducation: number;
  maxSkills: number;
  featureProject: boolean;
  contact: boolean;
}

export interface PremiumTemplateMeta {
  id: string;
  name: string;
  category: string;
  description: string;
  /** Same flag the API catalog uses to block unpaid publishing. */
  premium: true;
  isPremium: true;
  /** Catalog tier. Render variant is separate (`TemplateVariant`). */
  tier: "premium";
  accent: string;
  /** Background the accent is checked against (WCAG AA, 4.5:1). */
  accentSurface: string;
  accentOptions: string[];
  layout: string;
  recommendedFor: string[];
  fonts: { display: string; body: string; href: string };
  free: VariantLimits;
  premiumFeatures: string[];
}

export interface SocialLink {
  key: keyof SocialLinks;
  label: string;
  href: string;
}

export interface TemplateView {
  variant: TemplateVariant;
  animate: boolean;
  accent: string;
  watermark: boolean;
  initials: string;
  name: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  profession: string;
  avatar: string;
  projects: Project[];
  experience: Experience[];
  education: Education[];
  skills: string[];
  socials: SocialLink[];
  showContact: boolean;
  featureProject: boolean;
}
