"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock, Monitor, Rocket, Smartphone } from "lucide-react";
import { OnboardingShell } from "@/components/onboarding-shell";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import { clearDraft, readDraft } from "@/lib/onboarding-draft";
import { resolveTemplate } from "@/lib/template-catalog";
import { blankContent } from "@/lib/types";
import { useTemplates } from "@/lib/use-templates";
import { cn } from "@/lib/utils";

export default function PreviewPage() {
  const router = useRouter();
  const draft = useMemo(() => readDraft(), []);
  const { templates } = useTemplates();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const content = draft.content || blankContent();
  const portfolio = {
    slug: "",
    profession: draft.profession || "Other Professional",
    purpose: draft.purpose || "Personal Branding",
    templateId: draft.templateId || "clean-professional",
    content,
  };
  // The server's flags decide what can be published; fall back to the local catalog.
  const template = resolveTemplate(portfolio.templateId, templates);
  const missingName = !content.personalInfo.name.trim();
  const blocked = missingName || template.premium;

  const publish = async () => {
    setError("");
    setBusy(true);
    try {
      let current = null as Awaited<ReturnType<typeof api.currentPortfolio>> | null;
      try {
        current = await api.currentPortfolio();
      } catch (err) {
        if (!(err instanceof ApiError && err.status === 404)) throw err;
      }
      const payload = {
        profession: portfolio.profession,
        purpose: portfolio.purpose,
        templateId: portfolio.templateId,
        content,
      };
      const saved = current ? await api.updatePortfolio(current.id, payload) : await api.createPortfolio(payload);
      const published = await api.publish(saved.id);
      clearDraft();
      router.push(`/dashboard/portfolio?published=${published.slug}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Publishing did not finish. Your draft may still be here.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <OnboardingShell wide title="Your story. A whole new home." eyebrow="This is exactly what visitors will see. Publish when it looks right; you can keep editing afterwards.">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">
          <span className="text-muted">Template:</span> <strong>{template.name}</strong>{" "}
          <Link href="/onboarding/templates" className="ml-1 font-medium text-accent hover:underline">
            Change
          </Link>
        </p>
        <div role="group" aria-label="Preview size" className="flex gap-1 rounded-xl border border-border bg-surface p-1">
          {(
            [
              ["desktop", "Desktop", Monitor],
              ["mobile", "Mobile", Smartphone],
            ] as const
          ).map(([value, label, Icon]) => (
            <button
              key={value}
              type="button"
              aria-pressed={device === value}
              onClick={() => setDevice(value)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors",
                device === value ? "bg-foreground text-background" : "text-muted hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-3xl border border-border bg-surface-raised/40 p-3 sm:p-5">
        <div
          className={cn(
            "mx-auto overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-float)] transition-[max-width] duration-300",
            device === "mobile" ? "max-w-[390px]" : "max-w-none",
          )}
        >
          <div className="flex items-center gap-2 border-b border-border bg-surface px-3 py-2" aria-hidden>
            <span className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-md bg-background px-2 py-1 text-[11px] text-muted">/p/your-name</span>
          </div>
          <div className="h-[68vh] overflow-y-auto" tabIndex={0} aria-label="Portfolio preview (scrollable)">
            <PortfolioRenderer portfolio={portfolio} template={template} compact frameHeight="68vh" />
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {missingName ? (
          <p className="flex items-start gap-2 rounded-xl bg-error-bg p-3.5 text-sm text-error-text" role="alert">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              Add your name before publishing.{" "}
              <Link href="/onboarding/details" className="font-semibold underline underline-offset-2">
                Go to details
              </Link>
            </span>
          </p>
        ) : null}
        {template.premium ? (
          <p className="flex items-start gap-2 rounded-xl border border-border bg-surface p-3.5 text-sm leading-6" role="status">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
            <span>
              <strong>{template.name}</strong> is a Studio template. You can preview it, but publishing Studio templates isn&apos;t available yet.{" "}
              <Link href="/onboarding/templates" className="font-semibold text-accent underline underline-offset-2">
                Choose a free template
              </Link>{" "}
              to publish today.
            </span>
          </p>
        ) : null}
        {error ? (
          <p className="flex items-start gap-2 rounded-xl bg-error-bg p-3.5 text-sm text-error-text" role="alert">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/onboarding/templates" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to templates
        </Link>
        <button
          type="button"
          disabled={busy || blocked}
          onClick={() => void publish()}
          className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-7 text-[15px] font-semibold text-background disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Rocket className="h-4 w-4" aria-hidden />}
          {busy ? "Publishing…" : "Publish portfolio"}
        </button>
      </div>
    </OnboardingShell>
  );
}
