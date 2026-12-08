import { AlertTriangle, Check, Copy, FileText, Lock, PencilLine, Sparkles } from "lucide-react";
import { MiniPortfolio } from "./mini-portfolio";
import { samplePersonas } from "./sample-data";
import { findTemplate, templateCatalog, type CatalogTemplate } from "@/lib/template-catalog";
import { cn } from "@/lib/utils";

const visualTemplates = ["care-team", "editorial", "neural"].map((id) => findTemplate(id)).filter((template): template is CatalogTemplate => Boolean(template));

/*
 * Static illustrations for the Features page. Each one depicts behaviour the
 * product really has today and is labelled as sample content.
 */

function Frame({ children, label = "Sample", className }: { children: React.ReactNode; label?: string; className?: string }) {
  return (
    <div className={cn("relative rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-float)] sm:p-6", className)} aria-hidden>
      <span className="absolute top-4 right-4 rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted">{label}</span>
      {children}
    </div>
  );
}

export function ImportVisual() {
  const rows: { label: string; value: string; warn?: boolean }[] = [
    { label: "Name", value: "Priya Raman" },
    { label: "Headline", value: "Product manager for B2B platforms" },
    { label: "Experience", value: "2 roles" },
    { label: "Education", value: "1 degree" },
    { label: "Projects", value: "2 found" },
    { label: "Skills", value: "5 found" },
    { label: "Location", value: "Check this field", warn: true },
  ];
  return (
    <Frame>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-muted text-accent">
          <FileText className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold">priya-resume.pdf</p>
          <p className="text-xs text-muted">PDF · 1 page</p>
        </div>
      </div>
      <p className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-accent">
        <Sparkles className="h-3.5 w-3.5" /> Extracted into editable fields
      </p>
      <ul className="mt-3 space-y-2">
        {rows.map((row) => (
          <li
            key={row.label}
            className={cn(
              "flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm",
              row.warn ? "border-amber-500/40 bg-amber-500/10" : "border-border bg-background",
            )}
          >
            <span className="text-muted">{row.label}</span>
            <span className={cn("inline-flex min-w-0 items-center gap-1.5 truncate font-medium", row.warn ? "text-amber-700 dark:text-amber-300" : "")}>
              {row.warn ? <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> : <Check className="h-3.5 w-3.5 shrink-0 text-success-text" />}
              <span className="truncate">{row.value}</span>
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function SetupVisual() {
  const steps = ["Upload your resume", "Review your details", "Profession and purpose", "Pick a template", "Preview and publish"];
  const current = 2;
  return (
    <Frame>
      <p className="text-sm font-semibold">Guided setup</p>
      <p className="mt-1 text-xs text-muted">Step {current + 1} of {steps.length}</p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-border">
        <div className="h-full rounded-full bg-accent" style={{ width: `${((current + 1) / steps.length) * 100}%` }} />
      </div>
      <ol className="mt-5 space-y-2">
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={step}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors",
                active ? "border-accent/50 bg-accent-muted font-semibold" : "border-border bg-background",
              )}
            >
              <span
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold",
                  done ? "bg-success-bg text-success-text" : active ? "bg-accent text-background" : "border border-border text-muted",
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
              </span>
              <span className={cn(!done && !active && "text-muted")}>{step}</span>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
}

export function TemplatesVisual() {
  const persona = samplePersonas[2];
  return (
    <div className="relative" aria-hidden>
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-float)]">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2">
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-background px-2 py-1 text-[11px] text-muted">
            <Lock className="h-3 w-3 shrink-0" />
            <span className="truncate">/p/{persona.slug}</span>
          </span>
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted">Sample</span>
        </div>
        <div className="h-[300px]">
          <MiniPortfolio persona={persona} kind="clean" />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {visualTemplates.map((template) => (
          <div key={template.id} className="rounded-xl border border-border bg-surface px-3 py-2.5">
            <p className="truncate text-[13px] font-semibold">{template.name}</p>
            <p className="truncate text-[11px] text-muted">{template.category}</p>
            <p className={cn("mt-0.5 text-[11px] font-medium", template.premium ? "text-muted" : "text-success-text")}>
              {template.premium ? "Preview now · Studio" : "Free to publish"}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted">
        {templateCatalog.length} templates · {templateCatalog.filter((template) => !template.premium).length} free to publish
      </p>
    </div>
  );
}

export function PublishVisual() {
  return (
    <Frame>
      <p className="text-sm font-semibold">Your portfolio</p>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2.5">
        <span className="inline-flex items-center gap-2 text-sm font-medium">
          <span className="live-dot" /> Published
        </span>
        <span className="text-xs text-muted">Visible to anyone with the link</span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2.5">
        <span className="truncate font-mono text-sm">
          /p/<span className="text-accent">priya-raman</span>
        </span>
        <Copy className="h-4 w-4 shrink-0 text-muted" />
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2.5">
        <span className="text-sm text-muted">Total views</span>
        <span className="font-display text-lg font-semibold">24</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <span className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-foreground text-sm font-medium text-background">
          <PencilLine className="h-4 w-4" /> Edit content
        </span>
        <span className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border text-sm font-medium">Unpublish</span>
      </div>
    </Frame>
  );
}
