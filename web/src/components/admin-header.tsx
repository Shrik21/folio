"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LayoutTemplate, LogOut } from "lucide-react";
import { adminLogout } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/templates", label: "Templates", Icon: LayoutTemplate },
];

/** Shared header for the admin screens. */
export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <p className="font-display text-lg font-semibold">
            folio<span className="text-accent">.</span> <span className="text-sm font-medium text-muted">admin</span>
          </p>
          <nav aria-label="Admin" className="flex gap-1">
            {links.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors",
                    active ? "bg-foreground text-background" : "text-muted hover:bg-background hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden /> {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <button
          type="button"
          onClick={async () => {
            try {
              await adminLogout();
            } finally {
              router.push("/admin/login");
            }
          }}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm transition-colors hover:bg-background"
        >
          <LogOut className="h-4 w-4" aria-hidden /> Log out
        </button>
      </div>
    </header>
  );
}
