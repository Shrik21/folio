import { catalogEntry, type TemplateLayout } from "./template-catalog";
import type { Portfolio, PortfolioContent } from "./types";

export type TemplateKind = TemplateLayout;

/** The layout a template uses. Unknown ids fall back to Clean Professional. */
export function templateKind(templateId?: string): TemplateKind {
  return catalogEntry(templateId).layoutKind;
}

export function mapPortfolioForRenderer(portfolio: {
  templateId?: string;
  profession?: string;
  slug?: string;
  content?: PortfolioContent;
}) {
  const content = portfolio.content;
  const personal = content?.personalInfo;
  return {
    kind: templateKind(portfolio.templateId),
    profession: portfolio.profession || "",
    slug: portfolio.slug || "",
    name: personal?.name?.trim() || "",
    headline: personal?.headline?.trim() || "",
    summary: personal?.summary?.trim() || "",
    location: personal?.location?.trim() || "",
    email: personal?.email?.trim() || "",
    phone: personal?.phone?.trim() || "",
    whatsapp: personal?.whatsapp?.trim() || "",
    avatar: personal?.avatar || "",
    projects: (content?.projects || []).filter((item) => item.name?.trim()),
    experience: (content?.experience || []).filter((item) => item.role?.trim() || item.company?.trim()),
    education: (content?.education || []).filter((item) => item.degree?.trim() || item.school?.trim()),
    skills: (content?.skills || []).filter((skill) => skill.trim()),
    socialLinks: content?.socialLinks || { github: "", linkedin: "", twitter: "", website: "" },
  };
}

export function safeHttpUrl(value?: string | null) {
  if (!value?.trim()) return undefined;
  try {
    const input = value.trim();
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`);
    return ["http:", "https:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function isPublishedPortfolio(portfolio: Pick<Portfolio, "status">) {
  return portfolio.status === "published";
}
