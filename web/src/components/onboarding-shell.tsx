"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Check, Compass, LayoutTemplate, Rocket, Upload, UserRound, X } from "lucide-react";
import { cn } from "@/lib/utils";
import "@/components/marketing/marketing.css";

export const onboardingSteps = [
  { href: "/onboarding/upload", label: "Resume", description: "Import or start fresh", Icon: Upload },
  { href: "/onboarding/details", label: "Details", description: "Your introduction", Icon: UserRound },
  { href: "/onboarding/profession", label: "Direction", description: "Profession and goal", Icon: Compass },
  { href: "/onboarding/templates", label: "Design", description: "Pick a template", Icon: LayoutTemplate },
  { href: "/onboarding/preview", label: "Publish", description: "Preview and go live", Icon: Rocket },
];

export function OnboardingShell({
  children,
  title,
  eyebrow,
  wide = false,
  aside,
}: {
  children: ReactNode;
  title: string;
  eyebrow: string;
  /** Wider content column for the design and preview steps. */
  wide?: boolean;
  /** Optional right-hand column (for example a live preview). */
  aside?: ReactNode;
}) {
  const pathname = usePathname();
  const current = onboardingSteps.findIndex((step) => step.href === pathname);
  const progress = current < 0 ? 0 : ((current + 1) / onboardingSteps.length) * 100;
  const isWide = wide || Boolean(aside);

  return (
    <div className="min-h-dvh bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold" aria-label="Folio home">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground font-display text-[15px] font-bold text-background" aria-hidden>
              f
            </span>
            <span className="hidden font-display sm:inline">
              folio<span className="text-accent">.</span>
            </span>
          </Link>
          <div className="flex min-w-0 flex-1 items-center justify-center gap-3 lg:hidden">
            {current >= 0 ? (
              <p className="truncate text-sm">
                <span className="text-muted">
                  Step {current + 1} of {onboardingSteps.length} ·
                </span>{" "}
                <span className="font-medium">{onboardingSteps[current].label}</span>
              </p>
            ) : (
              <p className="text-sm font-medium">Set up your portfolio</p>
            )}
          </div>
          <Link
            href="/dashboard"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Exit setup</span>
            <span className="sr-only sm:hidden">Exit setup</span>
          </Link>
        </div>
        <div className="h-1 bg-border/60" aria-hidden>
          <div className="h-full bg-accent transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <div className={cn("mx-auto grid gap-10 px-4 py-8 sm:px-6 lg:py-12", isWide ? "max-w-7xl lg:grid-cols-[220px_minmax(0,1fr)]" : "max-w-6xl lg:grid-cols-[240px_minmax(0,1fr)]")}>
        <nav aria-label="Setup steps" className="hidden lg:block">
          <ol className="sticky top-28 space-y-1">
            {onboardingSteps.map((step, index) => {
              const done = current >= 0 && index < current;
              const active = index === current;
              const body = (
                <>
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors",
                      done ? "border-transparent bg-success-bg text-success-text" : active ? "border-transparent bg-foreground text-background" : "border-border text-muted",
                    )}
                  >
                    {done ? <Check className="h-4 w-4" aria-hidden /> : <step.Icon className="h-4 w-4" aria-hidden />}
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-sm font-semibold", !done && !active && "text-muted")}>{step.label}</span>
                    <span className="block truncate text-xs text-muted">{step.description}</span>
                  </span>
                </>
              );
              return (
                <li key={step.href}>
                  {done ? (
                    <Link href={step.href} className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-surface">
                      {body}
                      <span className="sr-only"> (completed)</span>
                    </Link>
                  ) : (
                    <div className={cn("flex items-center gap-3 rounded-xl p-2", active && "bg-surface shadow-[var(--shadow-card)]")} aria-current={active ? "step" : undefined}>
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="min-w-0">
          <div className={cn(aside ? "xl:grid xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-10" : undefined)}>
            <div className="min-w-0">
              {current >= 0 ? (
                <p className="text-sm font-medium text-accent">
                  Step {current + 1} of {onboardingSteps.length}
                </p>
              ) : null}
              <h1 className="mt-2 max-w-2xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1>
              <p className="mt-3 max-w-2xl text-[16px] leading-7 text-muted">{eyebrow}</p>
              <div className="mt-8">{children}</div>
            </div>
            {aside ? <div className="mt-10 hidden xl:mt-0 xl:block">{aside}</div> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
