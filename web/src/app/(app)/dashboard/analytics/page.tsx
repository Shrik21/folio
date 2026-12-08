"use client";

import Link from "next/link";
import { BarChart3, CalendarCheck, Info, PencilLine } from "lucide-react";
import { Card, ErrorState, LoadingState, NoPortfolio, PageHeader, buttonSecondary } from "@/components/dashboard-ui";
import { usePortfolio } from "@/lib/portfolio-context";

const dateFormat: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };

export default function AnalyticsPage() {
  const { portfolio, loading, error } = usePortfolio();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) return <NoPortfolio />;

  const live = portfolio.status === "published";
  const published = portfolio.publishedAt ? new Date(portfolio.publishedAt).toLocaleDateString(undefined, dateFormat) : null;
  const updated = portfolio.updatedAt ? new Date(portfolio.updatedAt).toLocaleDateString(undefined, dateFormat) : null;

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="A simple count kept by Folio itself. No third-party tracking scripts are added to your page." />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <div className="flex items-center gap-2 text-sm font-medium text-muted">
            <BarChart3 className="h-4 w-4 text-accent" aria-hidden /> Total views
          </div>
          <p className="mt-4 font-display text-6xl font-semibold tracking-tight">{portfolio.views.toLocaleString()}</p>
          <p className="mt-3 flex max-w-lg items-start gap-2 text-sm leading-6 text-muted">
            <Info className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden />
            Total public page loads, including repeats and your own visits. Referral reports are not available yet.
          </p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 text-sm font-medium text-muted">
            <CalendarCheck className="h-4 w-4 text-accent" aria-hidden /> Timeline
          </div>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-muted">Status</dt>
              <dd className="font-semibold">{live ? "Published" : "Draft"}</dd>
            </div>
            <div>
              <dt className="text-muted">Published</dt>
              <dd className="font-semibold">{live && published ? published : "Not live"}</dd>
            </div>
            {updated ? (
              <div>
                <dt className="text-muted">Last edited</dt>
                <dd className="font-semibold">{updated}</dd>
              </div>
            ) : null}
          </dl>
        </Card>
      </div>

      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">Want more views?</p>
          <p className="mt-0.5 text-sm text-muted">Add your link to job applications, your email signature, and your LinkedIn profile.</p>
        </div>
        <Link href={live ? "/dashboard/portfolio" : "/dashboard/content"} className={buttonSecondary}>
          <PencilLine className="h-4 w-4" aria-hidden /> {live ? "Copy your link" : "Finish your content"}
        </Link>
      </Card>
    </div>
  );
}
