import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { MiniPortfolio } from "./mini-portfolio";
import { Reveal } from "./motion";
import { samplePersonas, sampleTemplates } from "./sample-data";
import { cn } from "@/lib/utils";

/** Shared class strings so every marketing page uses the same buttons. */
export const buttonClass = {
  primary:
    "btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background",
  ghost:
    "btn-ghost inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[15px] font-medium",
};

/** Entrance delay (ms) for staggered hero elements. */
export const enterDelay = (ms: number) => ({ "--d": ms }) as CSSProperties;

export const sectionTitleClass = "mt-2 font-display text-3xl font-semibold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]";

/** Top-of-page hero used by inner marketing pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate" aria-labelledby="page-title">
      <div className="hero-bg" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-14 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
        <p className="enter text-sm font-medium text-accent" style={enterDelay(0)}>
          {eyebrow}
        </p>
        <h1
          id="page-title"
          className="enter mt-3 max-w-4xl font-display text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-6xl"
          style={enterDelay(80)}
        >
          {title}
        </h1>
        <p className="enter mt-6 max-w-2xl text-[17px] leading-8 text-muted sm:text-lg" style={enterDelay(160)}>
          {lead}
        </p>
        {children ? (
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={enterDelay(240)}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  id: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-sm font-medium text-accent">{eyebrow}</p>
      <h2 id={id} className={sectionTitleClass}>
        {title}
      </h2>
      {lead ? <p className="mt-4 text-[17px] leading-8 text-muted">{lead}</p> : null}
    </div>
  );
}

export type Faq = { question: string; answer: string };

/** Native <details> accordion: accessible, works without JavaScript, and indexable. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
      {faqs.map((faq) => (
        <details key={faq.question} className="faq group px-5 sm:px-6">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[16px] font-medium">
            {faq.question}
            <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted group-hover:text-foreground">
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className="faq-body pb-5 text-[15px] leading-7 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Dark closing call-to-action panel, optionally with the fanned template stack. */
export function CtaBand({
  title,
  lead,
  stack = false,
  secondary = { href: "/templates", label: "Explore templates" },
}: {
  title: ReactNode;
  lead: ReactNode;
  stack?: boolean;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8" aria-labelledby="cta-title">
      <Reveal>
        <div
          className={cn(
            "cta-panel relative overflow-hidden rounded-3xl px-6 py-14 text-white ring-1 ring-white/10 sm:px-12 sm:py-20",
            stack && "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center lg:gap-10",
          )}
        >
          <div className="relative max-w-2xl">
            <h2 id="cta-title" className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.05]">
              {title}
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-8 text-white/75">{lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/signup"
                className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[15px] font-semibold text-[#0d1222]"
              >
                Build my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href={secondary.href}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 text-[15px] font-medium text-white transition-colors hover:bg-white/10"
              >
                {secondary.label}
              </Link>
            </div>
          </div>
          {stack ? (
            <div className="cta-stack relative hidden h-72 lg:block" aria-hidden>
              {sampleTemplates.map((template) => (
                <div key={template.id} className="cta-card absolute top-1/2 left-1/2 h-60 w-72 overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10">
                  <MiniPortfolio persona={samplePersonas[template.showcase]} kind={template.kind} />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
