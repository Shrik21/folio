import type { CSSProperties, ReactNode } from "react";
import { safeHref } from "./content";
import s from "./chrome.module.css";

export const frameClass = s.frame;

export function accentStyle(accent: string): CSSProperties {
  return { "--accent": accent } as CSSProperties;
}

export function TemplateFonts({ href }: { href: string }) {
  return <link rel="stylesheet" href={href} />;
}

export function SkipLink() {
  return (
    <a className={s.skip} href="#intro">
      Skip to content
    </a>
  );
}

export function FolioBadge({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <a className={s.badge} href="https://folio-seven-delta.vercel.app" target="_blank" rel="noopener noreferrer">
      <i className={s.badgeMark} aria-hidden="true">
        F
      </i>
      Made with Folio
      <span className={s.srOnly}> (opens in a new tab)</span>
    </a>
  );
}

export function ArrowIcon() {
  return (
    <svg className={s.arrow} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 11 11 3M5.5 3H11v5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function TextLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const safe = /^(mailto:|tel:)/i.test(href) ? href : safeHref(href);
  if (!safe) return null;
  const external = /^https?:\/\//i.test(safe);
  return (
    <a className={className} href={safe} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
      {external ? <ArrowIcon /> : null}
      {external ? <span className={s.srOnly}> (opens in a new tab)</span> : null}
    </a>
  );
}

export function Reveal({
  enabled,
  immediate = false,
  className,
  children,
}: {
  enabled: boolean;
  immediate?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const motion = enabled ? (immediate ? s.enter : s.rise) : "";
  return <div className={[motion, className].filter(Boolean).join(" ")}>{children}</div>;
}
