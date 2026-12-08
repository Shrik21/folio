"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Check, Circle, FileUp, LayoutTemplate, Palette, PencilLine } from "lucide-react";
import { Card, CopyButton, ErrorState, LoadingState, NoPortfolio, PageHeader, StatusPill, buttonPrimary, buttonSecondary } from "@/components/dashboard-ui";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { useAuth } from "@/lib/auth-client";
import { usePortfolio } from "@/lib/portfolio-context";
import { useTemplate } from "@/lib/use-templates";
import type { Portfolio } from "@/lib/types";

function strength(portfolio: Portfolio) {
  const c = portfolio.content;
  const checks = [
    { label: "Name and headline", done: Boolean(c.personalInfo.name.trim() && c.personalInfo.headline.trim()), href: "/dashboard/content#profile" },
    { label: "A short summary", done: c.personalInfo.summary.trim().length >= 40, href: "/dashboard/content#profile" },
    { label: "A way to contact you", done: Boolean(c.personalInfo.email.trim() || Object.values(c.socialLinks || {}).some(Boolean)), href: "/dashboard/content#links" },
    { label: "At least one role", done: c.experience.length > 0, href: "/dashboard/content#experience" },
    { label: "At least one project", done: c.projects.length > 0, href: "/dashboard/content#projects" },
    { label: "Three or more skills", done: c.skills.length >= 3, href: "/dashboard/content#skills" },
  ];
  return { checks, score: Math.round((checks.filter((check) => check.done).length / checks.length) * 100) };
}

export default function DashboardHome() {
  const auth = useAuth();
  const { portfolio, loading, error } = usePortfolio();
  const template = useTemplate(portfolio?.templateId);

  if (loading) return <LoadingState label="Opening your workspace…" />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) {
    return (
      <div className="space-y-8">
        <PageHeader title={`Welcome${auth.user?.name ? `, ${auth.user.name.split(" ")[0]}` : ""}.`} description="A place for the work you're proud of." />
        <NoPortfolio />
      </div>
    );
  }

  const live = portfolio.status === "published";
  const { checks, score } = strength(portfolio);
  const url = typeof window !== "undefined" ? `${window.location.origin}/p/${portfolio.slug}` : `/p/${portfolio.slug}`;
  const first = portfolio.content.personalInfo.name.split(" ")[0] || auth.user?.name?.split(" ")[0] || "there";
  const updated = portfolio.updatedAt ? new Date(portfolio.updatedAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : null;

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Good to see you, ${first}.`}
        description={live ? "Your portfolio is live. Keep it fresh as your work grows." : "Your portfolio is saved as a draft. Publish it when it feels ready."}
        actions={
          <>
            <Link href="/dashboard/content" className={buttonPrimary}>
              <PencilLine className="h-4 w-4" aria-hidden /> Edit content
            </Link>
            <Link href="/dashboard/import" className={buttonSecondary}>
              <FileUp className="h-4 w-4" aria-hidden /> Update from resume
            </Link>
            <Link href="/dashboard/portfolio" className={buttonSecondary}>
              {live ? "Manage publishing" : "Publish"}
            </Link>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Card className="overflow-hidden p-0 sm:p-0">
          <div className="border-b border-border bg-background p-3">
            <div className="overflow-hidden rounded-xl border border-border">
              <ScaledPreview className="h-[300px] sm:h-[360px]">
                <PortfolioRenderer portfolio={portfolio} template={template} compact idPrefix="overview-" />
              </ScaledPreview>
            </div>
          </div>
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <StatusPill published={live} />
                <span className="text-sm text-muted">{template.name}</span>
              </div>
              <p className="mt-2 truncate font-mono text-sm">{url}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <CopyButton value={url} />
              <Link href="/dashboard/appearance" className={buttonSecondary}>
                Preview
              </Link>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">Profile strength</p>
                <p className="mt-0.5 text-sm text-muted">{score === 100 ? "Everything's in place." : "A few things would make it stronger."}</p>
              </div>
              <div
                className="grid h-16 w-16 shrink-0 place-items-center rounded-full"
                style={{ background: `conic-gradient(var(--accent) ${score * 3.6}deg, var(--border) 0)` }}
                role="img"
                aria-label={`${score}% complete`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-surface text-sm font-semibold">{score}%</span>
              </div>
            </div>
            <ul className="mt-5 space-y-1">
              {checks.map((check) => (
                <li key={check.label}>
                  <Link href={check.href} className="flex min-h-10 items-center gap-3 rounded-lg px-2 text-sm transition-colors hover:bg-foreground/[0.04]">
                    {check.done ? <Check className="h-4 w-4 shrink-0 text-success-text" aria-hidden /> : <Circle className="h-4 w-4 shrink-0 text-muted" aria-hidden />}
                    <span className={check.done ? "text-muted line-through decoration-muted/40" : ""}>{check.label}</span>
                    <span className="sr-only">{check.done ? "(done)" : "(to do)"}</span>
                    {!check.done ? <ArrowRight className="ml-auto h-3.5 w-3.5 text-muted" aria-hidden /> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <BarChart3 className="h-5 w-5 text-accent" aria-hidden />
              <p className="mt-3 font-display text-3xl font-semibold">{portfolio.views.toLocaleString()}</p>
              <p className="text-sm text-muted">Total views</p>
            </Card>
            <Card>
              <LayoutTemplate className="h-5 w-5 text-accent" aria-hidden />
              <p className="mt-3 truncate font-semibold">{template.name}</p>
              <p className="text-sm text-muted">{updated ? `Updated ${updated}` : "Current template"}</p>
            </Card>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { href: "/dashboard/content", Icon: PencilLine, title: "Edit content", body: "Experience, projects, skills, and links." },
          { href: "/dashboard/templates", Icon: LayoutTemplate, title: "Change template", body: "Try any of the templates with your content." },
          { href: "/dashboard/appearance", Icon: Palette, title: "Preview", body: "See your page on desktop and mobile." },
        ].map(({ href, Icon, title, body }) => (
          <Link key={href} href={href} className="group rounded-2xl border border-border bg-surface p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)]">
            <Icon className="h-5 w-5 text-accent" aria-hidden />
            <p className="mt-3 flex items-center gap-1.5 font-semibold">
              {title} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </p>
            <p className="mt-1 text-sm text-muted">{body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
