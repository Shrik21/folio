"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, LogOut } from "lucide-react";
import { Card, PageHeader, StatusPill } from "@/components/dashboard-ui";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { useAuth } from "@/lib/auth-client";
import { usePortfolio } from "@/lib/portfolio-context";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-b border-border py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted">{label}</p>
      <div className="text-sm sm:text-right">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const auth = useAuth();
  const { portfolio, loading } = usePortfolio();
  const live = portfolio?.status === "published";

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Your account, preferences, and plan." />

      <Card>
        <h2 className="text-lg font-semibold">Account</h2>
        <div className="mt-2">
          <Row label="Name">{auth.user?.name || "Not set"}</Row>
          <Row label="Email">{auth.user?.email || "No email on file"}</Row>
          <Row label="Signed in with">
            <span className="capitalize">{auth.user?.provider || "Your provider"}</span>
          </Row>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Preferences</h2>
        <div className="mt-2">
          <Row label="Workspace theme">
            <ThemeSwitcher />
          </Row>
          <Row label="Portfolio visibility">
            {loading ? (
              <span className="text-muted">Loading…</span>
            ) : portfolio ? (
              <span className="inline-flex items-center gap-3">
                <StatusPill published={live} />
                <Link href="/dashboard/portfolio" className="font-medium text-accent hover:underline">
                  Manage
                </Link>
              </span>
            ) : (
              <Link href="/onboarding" className="font-medium text-accent hover:underline">
                Create your portfolio
              </Link>
            )}
          </Row>
        </div>
      </Card>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Plan</h2>
            <p className="mt-1 text-sm text-muted">You&apos;re on the Free plan.</p>
          </div>
          <span className="rounded-full bg-success-bg px-2.5 py-1 text-xs font-medium text-success-text">Free</span>
        </div>
        <p className="mt-4 max-w-xl text-sm leading-6 text-muted">Billing is not connected. This workspace cannot charge you. Studio, which will let you publish Studio templates, is planned for later.</p>
        <Link href="/pricing" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
          Compare plans <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold">Session</h2>
        <p className="mt-1 text-sm text-muted">Signing out keeps your portfolio exactly as it is.</p>
        <button
          type="button"
          onClick={() => void auth.signOut()}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-medium text-error-text transition-colors hover:bg-error-bg"
        >
          <LogOut className="h-4 w-4" aria-hidden /> Sign out
        </button>
      </Card>
    </div>
  );
}
