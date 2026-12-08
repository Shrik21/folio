import type {
  PortfolioContent,
  PortfolioDocument,
  PremiumTemplateMeta,
  SocialLink,
  SocialLinks,
  TemplateRenderProps,
  TemplateVariant,
  TemplateView,
} from "./types";
import { premiumLimits } from "./catalog";

const SOCIAL_LABELS: Record<keyof SocialLinks, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  twitter: "X",
  website: "Website",
};

export function safeHref(value: string | null | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^(javascript|data|vbscript):/i.test(trimmed)) return "";
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      if (url.protocol !== "http:" && url.protocol !== "https:") return "";
      return url.toString();
    } catch {
      return "";
    }
  }
  if (/^[\w.-]+\.[a-z]{2,}(\/[^\s]*)?$/i.test(trimmed)) return `https://${trimmed}`;
  return "";
}

export function mailHref(email: string | null | undefined): string {
  const trimmed = email?.trim() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "";
  return `mailto:${trimmed}`;
}

export function telHref(phone: string | null | undefined): string {
  const trimmed = phone?.trim() ?? "";
  const cleaned = trimmed.replace(/[^\d+]/g, "");
  if (cleaned.replace(/\D/g, "").length < 7) return "";
  return `tel:${cleaned}`;
}

function channel(value: number): number {
  const s = value / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function hexToRgb(hex: string): [number, number, number] | null {
  const match = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return null;
  const n = Number.parseInt(match[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Contrast ratio in the WCAG sense. Returns 0 when either color is not a 6-digit hex. */
export function contrast(foreground: string, background: string): number {
  const a = hexToRgb(foreground);
  const b = hexToRgb(background);
  if (!a || !b) return 0;
  const lum = (rgb: [number, number, number]) => 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
  const l1 = lum(a);
  const l2 = lum(b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

export function resolveAccent(variant: TemplateVariant, requested: string | undefined, fallback: string, surface: string): string {
  if (variant !== "premium") return fallback;
  if (!requested) return fallback;
  if (!hexToRgb(requested)) return fallback;
  if (contrast(requested, surface) < 4.5) return fallback;
  return requested;
}

export function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "");
  return letters.join("") || "•";
}

function socialsOf(links: SocialLinks | undefined): SocialLink[] {
  const source = links ?? { github: "", linkedin: "", twitter: "", website: "" };
  return (Object.keys(SOCIAL_LABELS) as (keyof SocialLinks)[])
    .map((key) => ({ key, label: SOCIAL_LABELS[key], href: safeHref(source[key]) }))
    .filter((item) => item.href);
}

export function buildTemplateView(meta: PremiumTemplateMeta, props: TemplateRenderProps): TemplateView {
  const content: PortfolioContent = props.portfolio.content;
  const info = content.personalInfo;
  const limits = props.variant === "premium" ? premiumLimits : meta.free;
  const projects = (content.projects ?? []).filter((item) => item.name?.trim()).slice(0, limits.maxProjects);
  const experience = (content.experience ?? []).filter((item) => item.role?.trim() || item.company?.trim()).slice(0, limits.maxExperience);
  const education = (content.education ?? []).filter((item) => item.degree?.trim() || item.school?.trim()).slice(0, limits.maxEducation);
  const skills = (content.skills ?? []).map((skill) => skill.trim()).filter(Boolean).slice(0, limits.maxSkills);
  const email = info.email?.trim() ?? "";
  const phone = info.phone?.trim() ?? "";
  return {
    variant: props.variant,
    animate: props.variant === "premium",
    accent: resolveAccent(props.variant, props.accent, meta.accent, meta.accentSurface),
    watermark: props.variant === "free",
    initials: initials(info.name ?? ""),
    name: info.name?.trim() || "Portfolio",
    headline: info.headline?.trim() ?? "",
    summary: info.summary?.trim() ?? "",
    location: info.location?.trim() ?? "",
    email: mailHref(email) ? email : "",
    emailHref: mailHref(email),
    phone: telHref(phone) ? phone : "",
    phoneHref: telHref(phone),
    profession: props.portfolio.profession?.trim() ?? "",
    avatar: safeHref(info.avatar),
    projects,
    experience,
    education,
    skills,
    socials: limits.contact ? socialsOf(content.socialLinks) : [],
    showContact: limits.contact && Boolean(mailHref(email) || telHref(phone) || socialsOf(content.socialLinks).length),
    featureProject: limits.featureProject && projects.length > 0,
  };
}

export function sampleDocument(content: PortfolioContent, templateId: string): PortfolioDocument {
  return {
    slug: "ananya-iyer",
    profession: "Staff Product Designer",
    purpose: "A design leadership role",
    templateId,
    content,
  };
}
