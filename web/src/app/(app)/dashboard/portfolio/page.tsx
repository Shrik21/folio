"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EyeOff, ExternalLink, Globe, Link2, Loader2, PartyPopper, Rocket } from "lucide-react";
import { Card, CopyButton, ErrorState, LoadingState, NoPortfolio, PageHeader, StatusPill, buttonPrimary, buttonSecondary } from "@/components/dashboard-ui";
import { StudioUpgrade } from "@/components/studio-upgrade";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import { usePortfolio } from "@/lib/portfolio-context";
import { canPublishTemplate } from "@/lib/studio-entitlement";
import { useTemplate } from "@/lib/use-templates";

function Publishing() {
  const params = useSearchParams();
  const { portfolio, setPortfolio, loading, error } = usePortfolio();
  const template = useTemplate(portfolio?.templateId);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) return <NoPortfolio />;

  const live = portfolio.status === "published";
  const publishDecision = canPublishTemplate(template);
  const url = `${window.location.origin}/p/${portfolio.slug}`;
  const justPublished = params.get("published") === portfolio.slug && live;

  const act = async (action: "publish" | "unpublish") => {
    setBusy(true);
    setMessage(null);
    try {
      const next = action === "publish" ? await api.publish(portfolio.id) : await api.unpublish(portfolio.id);
      setPortfolio(next);
      setMessage(action === "publish" ? { tone: "ok", text: "Published. Your portfolio is live at the link above." } : { tone: "ok", text: "Unpublished. Visitors now see a not-found page." });
    } catch (err) {
      const text =
        err instanceof ApiError && err.status === 402
          ? `${template.name} is a Studio template, and publishing Studio templates isn't available yet. Choose a free template to publish.`
          : err instanceof ApiError
            ? err.message
            : "That didn't work. Check your connection and try again.";
      setMessage({ tone: "error", text });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader title="Publishing" description="Your portfolio lives at one stable link. It stays the same when you edit, and you can take it down at any time." />

      {justPublished ? (
        <div className="flex items-start gap-3 rounded-2xl border border-success-text/20 bg-success-bg p-5 text-success-text" role="status">
          <PartyPopper className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">You&apos;re live!</p>
            <p className="mt-0.5 text-sm">Share your link on applications, email signatures, and profiles.</p>
          </div>
        </div>
      ) : null}

      <Card className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${live ? "bg-success-bg text-success-text" : "bg-foreground/[0.06] text-muted"}`}>
              {live ? <Globe className="h-6 w-6" aria-hidden /> : <EyeOff className="h-6 w-6" aria-hidden />}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold">{live ? "Visible to anyone with the link" : "Only you can see it"}</p>
                <StatusPill published={live} />
              </div>
              <p className="mt-0.5 text-sm text-muted">Template: {template.name}</p>
            </div>
          </div>
          {live ? (
            <button type="button" disabled={busy} onClick={() => void act("unpublish")} className={buttonSecondary}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <EyeOff className="h-4 w-4" aria-hidden />} Unpublish
            </button>
          ) : (
            <button type="button" disabled={busy || !publishDecision.allowed} onClick={() => void act("publish")} className={buttonPrimary}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Rocket className="h-4 w-4" aria-hidden />} Publish now
            </button>
          )}
        </div>

        <div className="mt-6 rounded-xl border border-border bg-background p-4">
          <label htmlFor="portfolio-url" className="flex items-center gap-2 text-xs font-medium text-muted">
            <Link2 className="h-3.5 w-3.5" aria-hidden /> Your link
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input id="portfolio-url" readOnly value={url} onFocus={(event) => event.target.select()} className="field min-w-0 flex-1 font-mono" />
            <div className="flex gap-2">
              <CopyButton value={url} />
              {live ? (
                <a href={`/p/${portfolio.slug}`} target="_blank" rel="noreferrer" className={buttonSecondary}>
                  Open <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {!publishDecision.allowed && !live ? (
          <div className="mt-4">
            <StudioUpgrade templateName={template.name} />
          </div>
        ) : null}

        {message ? (
          <p className={`mt-4 rounded-xl p-3.5 text-sm ${message.tone === "ok" ? "bg-success-bg text-success-text" : "bg-error-bg text-error-text"}`} role={message.tone === "ok" ? "status" : "alert"}>
            {message.text}
            {message.tone === "error" && template.premium ? (
              <>
                {" "}
                <Link href="/dashboard/templates" className="font-semibold underline underline-offset-2">
                  Choose a template
                </Link>
              </>
            ) : null}
          </p>
        ) : null}
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Stable link", "Your address never changes when you edit your content or switch templates."],
          ["Private drafts", "While unpublished, visitors see a not-found page instead of your portfolio."],
          ["Found by search", "Published pages include titles, social previews, and structured data."],
        ].map(([title, body]) => (
          <Card key={title}>
            <p className="font-semibold">{title}</p>
            <p className="mt-1 text-sm leading-6 text-muted">{body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Publishing />
    </Suspense>
  );
}
