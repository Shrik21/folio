"use client";

import { Globe2, Link2, Lock } from "lucide-react";
import { Card, CopyButton, ErrorState, LoadingState, NoPortfolio, PageHeader, StatusPill } from "@/components/dashboard-ui";
import { usePortfolio } from "@/lib/portfolio-context";

export default function DomainPage() {
  const { portfolio, loading, error } = usePortfolio();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) return <NoPortfolio />;

  const url = `${window.location.origin}/p/${portfolio.slug}`;
  const live = portfolio.status === "published";

  return (
    <div className="space-y-6">
      <PageHeader title="Domain" description="Where people find your portfolio." />

      <Card className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-muted text-accent">
              <Link2 className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-semibold">Included address</p>
              <p className="text-sm text-muted">Free with every account. It never changes when you edit.</p>
            </div>
          </div>
          <StatusPill published={live} />
        </div>
        <div className="mt-6 flex flex-col gap-2 rounded-xl border border-border bg-background p-3 sm:flex-row sm:items-center">
          <code className="min-w-0 flex-1 truncate px-1 font-mono text-sm">{url}</code>
          <CopyButton value={url} />
        </div>
        {!live ? <p className="mt-3 text-sm text-muted">Visitors see a not-found page at this address until you publish.</p> : null}
      </Card>

      <Card className="border-dashed p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-foreground/[0.06] text-muted">
              <Globe2 className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <p className="font-semibold">Your own domain</p>
              <p className="text-sm text-muted">Like yourname.com</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted">
            <Lock className="h-3 w-3" aria-hidden /> Not available yet
          </span>
        </div>
        <p className="mt-5 max-w-xl text-sm leading-6 text-muted">Connecting a domain you own is not available in this version. It&apos;s planned for the Studio plan; until then, your included address works everywhere a link does.</p>
      </Card>
    </div>
  );
}
