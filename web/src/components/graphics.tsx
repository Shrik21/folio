import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ArtProps = { className?: string };

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={cn("h-full w-full", className)} aria-hidden>
      {children}
    </svg>
  );
}

/** Crop marks, paper grain, and floating sheets behind the hero. */
export function HeroAtmosphere({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 1200 720" className={cn("h-full w-full", className)} aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="hero-wash" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
          <stop offset="55%" stopColor="var(--highlight)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <pattern id="hero-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="1.1" fill="currentColor" opacity="0.18" />
        </pattern>
      </defs>
      <rect width="1200" height="720" fill="url(#hero-wash)" />
      <rect width="1200" height="720" fill="url(#hero-dots)" className="text-foreground" />
      <g fill="none" stroke="currentColor" className="text-foreground" opacity="0.18">
        <path d="M48 48h28M48 48v28M1152 48h-28M1152 48v28M48 672h28M48 672v-28M1152 672h-28M1152 672v-28" strokeWidth="1.4" />
      </g>
      <g className="hero-float" opacity="0.9">
        <rect x="860" y="86" width="210" height="268" rx="18" fill="var(--surface)" stroke="var(--border)" />
        <rect x="878" y="108" width="92" height="10" rx="5" fill="var(--accent)" opacity="0.7" />
        <rect x="878" y="130" width="168" height="8" rx="4" fill="var(--border)" />
        <rect x="878" y="148" width="140" height="8" rx="4" fill="var(--border)" />
        <rect x="878" y="178" width="174" height="72" rx="12" fill="var(--accent-muted)" />
        <rect x="878" y="264" width="80" height="54" rx="10" fill="var(--background)" stroke="var(--border)" />
        <rect x="970" y="264" width="80" height="54" rx="10" fill="var(--background)" stroke="var(--border)" />
      </g>
      <g className="hero-float-slow" opacity="0.85">
        <rect x="742" y="168" width="168" height="214" rx="16" fill="var(--foreground)" />
        <rect x="760" y="190" width="70" height="8" rx="4" fill="var(--accent)" />
        <rect x="760" y="210" width="128" height="7" rx="3.5" fill="var(--background)" opacity="0.28" />
        <rect x="760" y="226" width="108" height="7" rx="3.5" fill="var(--background)" opacity="0.2" />
        <circle cx="826" cy="292" r="28" fill="var(--accent)" opacity="0.85" />
      </g>
    </svg>
  );
}

export function WorkflowArt({ step, className }: ArtProps & { step: 1 | 2 | 3 | 4 }) {
  if (step === 1) {
    return (
      <Frame className={className}>
        <rect x="18" y="22" width="92" height="118" rx="10" fill="var(--surface)" stroke="var(--border)" />
        <rect x="32" y="40" width="48" height="7" rx="3.5" fill="var(--accent)" />
        <rect x="32" y="56" width="64" height="5" rx="2.5" fill="var(--border)" />
        <rect x="32" y="68" width="56" height="5" rx="2.5" fill="var(--border)" />
        <rect x="32" y="80" width="60" height="5" rx="2.5" fill="var(--border)" />
        <rect x="32" y="98" width="40" height="22" rx="6" fill="var(--accent-muted)" />
        <path d="M128 80h28" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="164" y="28" width="58" height="104" rx="12" fill="var(--foreground)" />
        <rect x="176" y="46" width="34" height="6" rx="3" fill="var(--accent)" />
        <rect x="176" y="62" width="34" height="28" rx="6" fill="var(--accent)" opacity="0.35" />
        <rect x="176" y="98" width="34" height="18" rx="5" fill="var(--background)" opacity="0.2" />
      </Frame>
    );
  }
  if (step === 2) {
    return (
      <Frame className={className}>
        <rect x="28" y="30" width="184" height="100" rx="16" fill="var(--surface)" stroke="var(--border)" />
        <circle cx="58" cy="62" r="14" fill="var(--accent-muted)" />
        <path d="M53 62h10M58 57v10" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        <rect x="82" y="54" width="104" height="7" rx="3.5" fill="var(--foreground)" opacity="0.8" />
        <rect x="82" y="68" width="78" height="6" rx="3" fill="var(--border)" />
        <rect x="46" y="92" width="148" height="22" rx="8" fill="var(--accent-muted)" />
        <rect x="56" y="100" width="70" height="6" rx="3" fill="var(--accent)" />
      </Frame>
    );
  }
  if (step === 3) {
    return (
      <Frame className={className}>
        <rect x="22" y="28" width="70" height="104" rx="12" fill="var(--surface)" stroke="var(--border)" />
        <rect x="32" y="42" width="50" height="36" rx="8" fill="var(--accent-muted)" />
        <rect x="32" y="86" width="36" height="6" rx="3" fill="var(--border)" />
        <rect x="104" y="22" width="70" height="116" rx="12" fill="var(--foreground)" />
        <rect x="114" y="36" width="50" height="42" rx="8" fill="var(--accent)" opacity="0.8" />
        <rect x="114" y="88" width="40" height="6" rx="3" fill="var(--background)" opacity="0.35" />
        <rect x="186" y="34" width="36" height="92" rx="10" fill="var(--surface)" stroke="var(--accent)" />
        <rect x="194" y="46" width="20" height="28" rx="6" fill="var(--accent-muted)" />
      </Frame>
    );
  }
  return (
    <Frame className={className}>
      <rect x="36" y="36" width="168" height="88" rx="16" fill="var(--surface)" stroke="var(--border)" />
      <circle cx="62" cy="80" r="16" fill="var(--accent)" />
      <path d="M56 80h12M62 74v12" stroke="var(--background)" strokeWidth="2" strokeLinecap="round" />
      <rect x="90" y="68" width="90" height="8" rx="4" fill="var(--foreground)" opacity="0.85" />
      <rect x="90" y="84" width="64" height="6" rx="3" fill="var(--border)" />
      <path d="M188 48c18 10 18 54 0 64" fill="none" stroke="var(--accent)" strokeWidth="2" />
    </Frame>
  );
}

export function FeatureArt({ kind, className }: ArtProps & { kind: "resume" | "link" | "private" | "search" | "views" | "theme" }) {
  if (kind === "resume") {
    return (
      <Frame className={className}>
        <rect x="24" y="20" width="86" height="120" rx="10" fill="var(--surface)" stroke="var(--border)" />
        <rect x="38" y="38" width="42" height="6" rx="3" fill="var(--accent)" />
        <rect x="38" y="54" width="58" height="5" rx="2.5" fill="var(--border)" />
        <rect x="38" y="66" width="50" height="5" rx="2.5" fill="var(--border)" />
        <rect x="128" y="36" width="88" height="28" rx="8" fill="var(--accent-muted)" />
        <rect x="128" y="72" width="88" height="28" rx="8" fill="var(--surface)" stroke="var(--border)" />
        <rect x="128" y="108" width="88" height="28" rx="8" fill="var(--surface)" stroke="var(--border)" />
      </Frame>
    );
  }
  if (kind === "link") {
    return (
      <Frame className={className}>
        <rect x="28" y="52" width="184" height="56" rx="28" fill="var(--surface)" stroke="var(--border)" />
        <circle cx="64" cy="80" r="14" fill="var(--accent)" />
        <rect x="90" y="74" width="96" height="12" rx="6" fill="var(--accent-muted)" />
      </Frame>
    );
  }
  if (kind === "private") {
    return (
      <Frame className={className}>
        <rect x="78" y="58" width="84" height="64" rx="12" fill="var(--foreground)" />
        <path d="M98 58v-12a22 22 0 0 1 44 0v12" fill="none" stroke="var(--accent)" strokeWidth="6" />
        <circle cx="120" cy="88" r="7" fill="var(--accent)" />
      </Frame>
    );
  }
  if (kind === "search") {
    return (
      <Frame className={className}>
        <circle cx="108" cy="74" r="34" fill="none" stroke="var(--foreground)" strokeWidth="8" />
        <path d="M132 100l28 28" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" />
      </Frame>
    );
  }
  if (kind === "views") {
    return (
      <Frame className={className}>
        <rect x="40" y="96" width="28" height="36" rx="6" fill="var(--accent-muted)" />
        <rect x="80" y="72" width="28" height="60" rx="6" fill="var(--accent)" opacity="0.7" />
        <rect x="120" y="48" width="28" height="84" rx="6" fill="var(--accent)" />
        <rect x="160" y="64" width="28" height="68" rx="6" fill="var(--foreground)" />
      </Frame>
    );
  }
  return (
    <Frame className={className}>
      <circle cx="92" cy="80" r="36" fill="var(--foreground)" />
      <circle cx="148" cy="80" r="36" fill="var(--accent)" />
      <path d="M120 48a36 36 0 0 1 0 64 36 36 0 0 1 0-64Z" fill="var(--surface)" />
    </Frame>
  );
}

export function UploadArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 280 180" className={cn("h-full w-full", className)} aria-hidden>
      <rect x="28" y="28" width="120" height="132" rx="14" fill="var(--surface)" stroke="var(--border)" />
      <rect x="46" y="50" width="64" height="8" rx="4" fill="var(--accent)" />
      <rect x="46" y="68" width="84" height="6" rx="3" fill="var(--border)" />
      <rect x="46" y="82" width="72" height="6" rx="3" fill="var(--border)" />
      <rect x="46" y="96" width="78" height="6" rx="3" fill="var(--border)" />
      <rect x="46" y="118" width="48" height="22" rx="7" fill="var(--accent-muted)" />
      <path d="M164 90h28" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="5 5" />
      <rect x="200" y="34" width="54" height="112" rx="14" fill="var(--foreground)" />
      <rect x="212" y="52" width="30" height="7" rx="3.5" fill="var(--accent)" />
      <rect x="212" y="70" width="30" height="28" rx="7" fill="var(--accent)" opacity="0.4" />
      <rect x="212" y="108" width="30" height="18" rx="6" fill="var(--background)" opacity="0.18" />
    </svg>
  );
}

export function TemplateCardWash({ accent, className }: ArtProps & { accent: string }) {
  return (
    <svg viewBox="0 0 400 220" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} aria-hidden preserveAspectRatio="none">
      <rect width="400" height="220" fill={accent} opacity="0.08" />
      <circle cx="340" cy="28" r="70" fill={accent} opacity="0.16" />
      <circle cx="40" cy="190" r="50" fill={accent} opacity="0.12" />
    </svg>
  );
}
