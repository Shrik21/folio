import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { whatsappHref } from "@/lib/contact";
import { mapPortfolioForRenderer, safeHttpUrl } from "@/lib/portfolio-map";
import type { TemplateTheme } from "@/lib/template-catalog";
import { cn } from "@/lib/utils";
import { templateFontVariables } from "./fonts";
import { TemplateStage } from "./motion";
import "./templates.css";

export type PortfolioView = ReturnType<typeof mapPortfolioForRenderer>;
export type PortfolioProject = PortfolioView["projects"][number];

export type TemplateProps = {
  view: PortfolioView;
  /** Embedded preview (onboarding, dashboard, galleries) rather than the public page. */
  compact: boolean;
  /** Prefix for element ids, so several previews can share one page without clashing. */
  idPrefix: string;
  theme: TemplateTheme;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validEmail(value: string) {
  return emailPattern.test(value) ? value : "";
}

export function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "·"
  );
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || "";
}

/** Keeps one h1 per page: embedded previews start at h2. */
export function headingTags(compact: boolean) {
  return compact ? ({ Title: "h2", Section: "h3", Item: "h4" } as const) : ({ Title: "h1", Section: "h2", Item: "h3" } as const);
}

export function idMaker(prefix: string) {
  return (name: string) => `${prefix}${name}`;
}

export function prettyUrl(href: string) {
  try {
    const url = new URL(href);
    return `${url.host.replace(/^www\./, "")}${url.pathname}`.replace(/\/$/, "");
  } catch {
    return href;
  }
}

const socialLabels = { github: "GitHub", linkedin: "LinkedIn", twitter: "Twitter", website: "Website" } as const;

export type ContactLink = { key: string; label: string; href: string; display: string; external: boolean };

export function contactLinks(view: PortfolioView): ContactLink[] {
  const links: ContactLink[] = [];
  const email = validEmail(view.email);
  if (email) links.push({ key: "email", label: "Email", href: `mailto:${email}`, display: email, external: false });
  const phoneDigits = view.phone.replace(/[^\d+]/g, "");
  if (phoneDigits.length >= 5) links.push({ key: "phone", label: "Phone", href: `tel:${phoneDigits}`, display: view.phone, external: false });
  for (const key of ["github", "linkedin", "twitter", "website"] as const) {
    const href = safeHttpUrl(view.socialLinks?.[key]);
    if (href) links.push({ key, label: socialLabels[key], href, display: prettyUrl(href), external: true });
  }
  return links;
}

export function projectLinks(project: PortfolioProject) {
  return [
    { label: "Live site", href: safeHttpUrl(project.liveUrl) },
    { label: "Source", href: safeHttpUrl(project.githubUrl) },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));
}

export function projectTech(project: PortfolioProject) {
  return (project.technologies || []).map((tech) => tech.trim()).filter(Boolean);
}

export function avatarUrl(view: PortfolioView) {
  return safeHttpUrl(view.avatar);
}

export function externalProps(external: boolean) {
  return external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function MadeWithFolio({ className }: { className?: string }) {
  return (
    <Link href="/" className={className}>
      Made with Folio
    </Link>
  );
}

/** WhatsApp and email actions. Each one is omitted when its data is missing. */
export function ContactActions({ view, className }: { view: PortfolioView; className?: string }) {
  const email = validEmail(view.email);
  const whatsapp = whatsappHref(view.whatsapp, view.phone);
  if (!email && !whatsapp) return null;
  return (
    <div className={cn("mx-auto flex max-w-5xl flex-wrap gap-3 px-5 pt-2 pb-10", className)}>
      {whatsapp ? (
        <a className="t-button" href={whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
      {email ? (
        <a className="t-button-ghost" href={`mailto:${email}`}>
          Email
        </a>
      ) : null}
    </div>
  );
}

/** Applies a template's palette and typography as CSS variables. */
export function TemplateRoot({
  theme,
  compact,
  className,
  children,
  view,
}: {
  theme: TemplateTheme;
  compact: boolean;
  className?: string;
  children: ReactNode;
  view?: PortfolioView;
}) {
  const vars = {
    "--t-bg": theme.bg,
    "--t-surface": theme.surface,
    "--t-surface-alt": theme.surfaceAlt,
    "--t-text": theme.text,
    "--t-muted": theme.muted,
    "--t-border": theme.border,
    "--t-accent": theme.accent,
    "--t-accent-text": theme.accentText,
    "--t-on-accent": theme.onAccent,
    "--t-highlight": theme.highlight,
    "--t-ink": theme.ink,
    "--t-on-ink": theme.onInk,
    "--t-display": theme.display,
    "--t-body": theme.body,
    "--t-mono": theme.mono,
    "--t-radius": theme.radius,
  } as CSSProperties;
  return (
    <TemplateStage style={vars} className={cn(templateFontVariables, "relative overflow-hidden @container t-bg t-body t-text antialiased", !compact && "min-h-dvh", className)}>
      {children}
      {view ? <ContactActions view={view} /> : null}
    </TemplateStage>
  );
}

/** Photo if one is set, otherwise initials on the accent colour. */
export function Avatar({ view, className, initialsClassName }: { view: PortfolioView; className?: string; initialsClassName?: string }) {
  const avatar = avatarUrl(view);
  if (avatar) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={avatar} alt={view.name ? `Portrait of ${view.name}` : "Portrait"} className={cn("object-cover", className)} />;
  }
  return (
    <div aria-hidden className={cn("t-fill t-display grid place-items-center font-semibold", className, initialsClassName)}>
      {initials(view.name)}
    </div>
  );
}

/** In-page navigation for the sections this portfolio actually has. */
export function SectionNav({
  view,
  hasContact,
  id,
  className,
  linkClassName,
  labels = { work: "Work", experience: "Experience", contact: "Contact" },
}: {
  view: PortfolioView;
  hasContact: boolean;
  id: (name: string) => string;
  className?: string;
  linkClassName?: string;
  labels?: { work: string; experience: string; contact: string };
}) {
  return (
    <nav aria-label="Portfolio sections" className={className}>
      {view.projects.length > 0 ? (
        <a href={`#${id("work")}`} className={linkClassName}>
          {labels.work}
        </a>
      ) : null}
      {view.experience.length > 0 ? (
        <a href={`#${id("experience")}`} className={linkClassName}>
          {labels.experience}
        </a>
      ) : null}
      {hasContact ? (
        <a href={`#${id("contact")}`} className={linkClassName}>
          {labels.contact}
        </a>
      ) : null}
    </nav>
  );
}

export function TagList({ items, label, className, itemClassName }: { items: string[]; label: string; className?: string; itemClassName?: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item} className={itemClassName}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project, className, linkClassName, lowercase = false }: { project: PortfolioProject; className?: string; linkClassName?: string; lowercase?: boolean }) {
  const links = projectLinks(project);
  if (links.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap gap-4", className)}>
      {links.map((link) => (
        <a key={link.label} href={link.href} {...externalProps(true)} className={cn("inline-flex items-center gap-1", linkClassName)}>
          {lowercase ? link.label.toLowerCase() : link.label}
          <span className="sr-only"> for {project.name}</span>
          <span aria-hidden>↗</span>
        </a>
      ))}
    </div>
  );
}

/** CSS variables that vary generated cover art per project. */
export function coverStyle(index: number) {
  const presets = [
    { cx: "22%", cy: "28%", angle: "135deg" },
    { cx: "72%", cy: "24%", angle: "200deg" },
    { cx: "38%", cy: "70%", angle: "160deg" },
    { cx: "80%", cy: "62%", angle: "110deg" },
  ];
  const preset = presets[index % presets.length];
  return { "--cx": preset.cx, "--cy": preset.cy, "--angle": preset.angle } as CSSProperties;
}

export function Footer({ view, className }: { view: PortfolioView; className?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className={cn("flex flex-wrap items-center justify-between gap-3 text-sm t-muted", className)}>
      <span>
        © {year} {view.name || "Portfolio"}
      </span>
      <MadeWithFolio className="transition-opacity hover:opacity-70" />
    </footer>
  );
}
