"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, Copy, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-[15px] leading-7 text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function Card({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6", className)}>
      {children}
    </section>
  );
}

export function StatusPill({ published }: { published: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        published ? "bg-success-bg text-success-text" : "border border-border text-muted",
      )}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", published ? "bg-success-text" : "bg-muted")} />
      {published ? "Published" : "Draft"}
    </span>
  );
}

export function CopyButton({ value, label = "Copy link", className }: { value: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
      className={cn(
        "inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-surface px-3.5 text-sm font-medium transition-colors hover:border-foreground/30",
        className,
      )}
    >
      {copied ? <Check className="h-4 w-4 text-success-text" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}

export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="space-y-4" role="status" aria-label={label}>
      <div className="h-9 w-64 animate-pulse rounded-lg bg-border/60" />
      <div className="h-4 w-96 max-w-full animate-pulse rounded bg-border/50" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-32 animate-pulse rounded-2xl bg-border/40" />
        ))}
      </div>
      <p className="sr-only">
        <Loader2 aria-hidden /> {label}
      </p>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <p className="flex items-start gap-2 rounded-2xl bg-error-bg p-4 text-sm text-error-text" role="alert">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {message}
    </p>
  );
}

export function NoPortfolio({ title = "You haven't created a portfolio yet." }: { title?: string }) {
  return (
    <Card className="p-8 text-center sm:p-12">
      <p className="font-display text-2xl font-semibold tracking-tight">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-muted">Import your resume or start from a blank page. It takes a few short steps.</p>
      <Link
        href="/onboarding"
        className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background transition-transform hover:-translate-y-px"
      >
        Create your portfolio <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </Card>
  );
}

export const buttonPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-foreground px-5 text-sm font-semibold text-background transition-transform hover:-translate-y-px active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50";
export const buttonSecondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 text-sm font-medium transition-colors hover:border-foreground/30 disabled:cursor-not-allowed disabled:opacity-50";
