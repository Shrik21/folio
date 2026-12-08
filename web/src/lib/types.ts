export type PortfolioStatus = "draft" | "published";

export type PersonalInfo = {
  name: string;
  headline: string;
  email: string;
  phone: string;
  /** Optional. Used for the WhatsApp button when set; otherwise the phone number is used. */
  whatsapp?: string;
  location: string;
  summary: string;
  avatar?: string | null;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  period: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  image?: string | null;
};

export type SocialLinks = {
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
};

export type PortfolioContent = {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  socialLinks: SocialLinks;
};

export type Portfolio = {
  id: string;
  slug: string;
  profession: string;
  purpose: string;
  templateId: string;
  status: PortfolioStatus;
  content: PortfolioContent;
  views: number;
  updatedAt: string;
  publishedAt?: string | null;
};

export type PortfolioTemplate = {
  id: string;
  name: string;
  category: string;
  description: string;
  premium: boolean;
  accent: string;
  layout: string;
  recommendedFor?: string[];
};

export type AuthProviderId = "google" | "github";

export type AuthUser = {
  id: string;
  name: string;
  email: string | null;
  avatarUrl: string | null;
  provider: AuthProviderId;
};

export const blankContent = (): PortfolioContent => ({
  personalInfo: {
    name: "",
    headline: "",
    email: "",
    phone: "",
    whatsapp: "",
    location: "",
    summary: "",
    avatar: null,
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  socialLinks: { github: "", linkedin: "", twitter: "", website: "" },
});

// The full list lives in the template catalog (names, categories, layouts, palettes).
export { templateCatalog as fallbackTemplates } from "./template-catalog";
