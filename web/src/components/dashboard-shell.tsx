"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { BarChart3, ExternalLink, FileUp, Globe, LayoutDashboard, LayoutTemplate, Link2, LogOut, Palette, PencilLine, Settings } from "lucide-react";
import { StatusPill } from "@/components/dashboard-ui";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { useAuth } from "@/lib/auth-client";
import { usePortfolio } from "@/lib/portfolio-context";
import { cn } from "@/lib/utils";
import "@/components/marketing/marketing.css";

const groups = [
  { label: null, links: [{ href: "/dashboard", label: "Overview", Icon: LayoutDashboard }] },
  {
    label: "Build",
    links: [
      { href: "/dashboard/content", label: "Content", Icon: PencilLine },
      { href: "/dashboard/import", label: "Update from resume", Icon: FileUp },
      { href: "/dashboard/templates", label: "Templates", Icon: LayoutTemplate },
      { href: "/dashboard/appearance", label: "Appearance", Icon: Palette },
    ],
  },
  {
    label: "Share",
    links: [
      { href: "/dashboard/portfolio", label: "Publishing", Icon: Globe },
      { href: "/dashboard/domain", label: "Domain", Icon: Link2 },
      { href: "/dashboard/analytics", label: "Analytics", Icon: BarChart3 },
    ],
  },
  { label: "Account", links: [{ href: "/dashboard/settings", label: "Settings", Icon: Settings }] },
];

const allLinks = groups.flatMap((group) => group.links);

function Avatar({ name, url }: { name: string; url?: string | null }) {
  if (url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt="" className="h-9 w-9 rounded-full object-cover" referrerPolicy="no-referrer" />;
  }
  const letters =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?";
  return (
    <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-accent-muted text-sm font-semibold text-accent">
      {letters}
    </span>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const auth = useAuth();
  const { portfolio } = usePortfolio();
  const current = allLinks.find((link) => link.href === pathname) ?? allLinks[0];
  const live = portfolio?.status === "published";

  return (
    <div className="min-h-dvh bg-background lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <aside className="hidden border-r border-border bg-surface lg:flex lg:h-dvh lg:flex-col lg:sticky lg:top-0">
        <div className="px-5 py-5">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold" aria-label="Folio home">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground font-display text-[15px] font-bold text-background" aria-hidden>
              f
            </span>
            <span className="font-display">
              folio<span className="text-accent">.</span>
            </span>
          </Link>
        </div>
        <nav aria-label="Workspace" className="flex-1 space-y-5 overflow-y-auto px-3 py-2">
          {groups.map((group) => (
            <div key={group.label ?? "main"}>
              {group.label ? <p className="px-3 pb-1.5 text-xs font-medium text-muted">{group.label}</p> : null}
              <ul className="space-y-0.5">
                {group.links.map(({ href, label, Icon }) => {
                  const active = pathname === href;
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                          active ? "bg-foreground/[0.06] text-foreground" : "text-muted hover:bg-foreground/[0.04] hover:text-foreground",
                        )}
                      >
                        {active ? <span aria-hidden className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-accent" /> : null}
                        <Icon className={cn("h-4 w-4", active && "text-accent")} aria-hidden />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-xl p-2">
            <Avatar name={auth.user?.name || ""} url={auth.user?.avatarUrl} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{auth.user?.name || "Your account"}</p>
              {auth.user?.email ? <p className="truncate text-xs text-muted">{auth.user.email}</p> : null}
            </div>
            <ThemeSwitcher compact />
          </div>
          <button
            type="button"
            onClick={() => void auth.signOut()}
            className="mt-1 flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-sm text-muted transition-colors hover:bg-foreground/[0.04] hover:text-foreground"
          >
            <LogOut className="h-4 w-4" aria-hidden /> Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
          <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <Link href="/" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-foreground font-display text-[15px] font-bold text-background lg:hidden" aria-label="Folio home">
                f
              </Link>
              <p className="truncate text-sm font-semibold">{current.label}</p>
              {portfolio ? <StatusPill published={live} /> : null}
            </div>
            <div className="flex items-center gap-2">
              {portfolio && live ? (
                <a
                  href={`/p/${portfolio.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:border-foreground/30"
                >
                  View live <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
              <div className="lg:hidden">
                <ThemeSwitcher compact />
              </div>
            </div>
          </div>
          <nav aria-label="Workspace" className="flex gap-1 overflow-x-auto px-3 pb-2 lg:hidden [scrollbar-width:none]">
            {allLinks.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-medium",
                    active ? "bg-foreground text-background" : "text-muted hover:text-foreground",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </Link>
              );
            })}
            <button type="button" onClick={() => void auth.signOut()} className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm text-muted">
              <LogOut className="h-3.5 w-3.5" aria-hidden /> Sign out
            </button>
          </nav>
        </header>
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </div>
    </div>
  );
}
