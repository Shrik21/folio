"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Loader2, Lock } from "lucide-react";
import { ErrorState, LoadingState, NoPortfolio, PageHeader, buttonPrimary } from "@/components/dashboard-ui";
import { TemplatePicker } from "@/components/template-picker";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import { usePortfolio } from "@/lib/portfolio-context";
import { canPublishTemplate } from "@/lib/studio-entitlement";
import { resolveTemplate } from "@/lib/template-catalog";
import { useTemplates } from "@/lib/use-templates";
import { cn } from "@/lib/utils";

export default function TemplatesPage() {
  const { portfolio, setPortfolio, loading, error } = usePortfolio();
  const { templates } = useTemplates();
  const [choice, setChoice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) return <NoPortfolio />;

  const selectedId = choice ?? portfolio.templateId;
  // The server's flags decide what can be published; fall back to the local catalog.
  const find = (id: string) => resolveTemplate(id, templates);
  const current = find(portfolio.templateId);
  const selected = find(selectedId);
  const changed = selectedId !== portfolio.templateId;
  const live = portfolio.status === "published";
  // A live portfolio can't switch to a Studio template: the server would refuse it.
  const blocked = changed && live && !canPublishTemplate(selected).allowed;

  const apply = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const next = await api.updatePortfolio(portfolio.id, { templateId: selectedId });
      setPortfolio(next);
      setChoice(null);
      setStatus({ tone: "ok", text: `${selected.name} applied.` });
    } catch (err) {
      const text =
        err instanceof ApiError && err.status === 402
          ? `${selected.name} is a Studio template. Preview it here, and choose a free template to publish.`
          : err instanceof ApiError
            ? err.message
            : "Could not change template. Check your connection and try again.";
      setStatus({ tone: "error", text });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Templates"
        description={
          <>
            Every preview uses your own content. You&apos;re using <strong className="font-semibold text-foreground">{current.name}</strong>. Studio designs save for preview but can&apos;t be published yet.
          </>
        }
      />

      <TemplatePicker
        templates={templates}
        selected={selectedId}
        onSelect={(id) => {
          setChoice(id === portfolio.templateId ? null : id);
          setStatus(null);
        }}
        content={portfolio.content}
        profession={portfolio.profession}
        currentId={portfolio.templateId}
      />

      <div className="sticky bottom-0 z-10 -mx-4 border-t border-border bg-background/90 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 text-sm" aria-live="polite">
            {status ? (
              <p className={cn("flex items-center gap-1.5", status.tone === "ok" ? "text-success-text" : "text-error-text")}>
                {status.tone === "ok" ? <Check className="h-4 w-4 shrink-0" aria-hidden /> : null}
                {status.text}
              </p>
            ) : changed ? (
              <>
                <p>
                  <span className="text-muted">{current.name} →</span> <strong>{selected.name}</strong>
                </p>
                {selected.premium && !canPublishTemplate(selected).allowed ? (
                  <p className="mt-1 flex items-start gap-1.5 text-muted">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                    {blocked ? (
                      <span>
                        Your portfolio is live, so it needs a free template.{" "}
                        <Link href="/dashboard/portfolio" className="font-medium text-accent underline underline-offset-2">
                          Unpublish
                        </Link>{" "}
                        to try Studio designs as a private draft.
                      </span>
                    ) : (
                      <span>Studio template: it saves as a private draft. You&apos;ll need a free template to publish.</span>
                    )}
                  </p>
                ) : null}
              </>
            ) : (
              <p className="text-muted">
                Current template: <strong className="text-foreground">{current.name}</strong>. Pick another to compare.
              </p>
            )}
          </div>
          <div className="flex shrink-0 gap-2">
            {changed ? (
              <button type="button" onClick={() => setChoice(null)} className="inline-flex min-h-11 items-center rounded-xl px-4 text-sm text-muted hover:bg-surface hover:text-foreground">
                Cancel
              </button>
            ) : null}
            <button type="button" disabled={!changed || blocked || saving} onClick={() => void apply()} className={buttonPrimary}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              {saving ? "Applying…" : "Apply template"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
