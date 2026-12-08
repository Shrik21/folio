"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { cn } from "@/lib/utils";

const links = [
  { name: "Templates", href: "/templates" },
  { name: "Features", href: "/features" },
  { name: "Pricing", href: "/pricing" },
  { name: "Guides", href: "/guides" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] bg-surface text-foreground px-4 py-2 rounded-md font-medium ring-2 ring-foreground"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          solid
            ? "border-border bg-background/80 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main">
          <Link href="/" className="group flex items-center gap-2 text-xl font-semibold tracking-tight text-foreground" aria-label="Folio home">
            <span
              className="grid h-8 w-8 place-items-center rounded-lg bg-foreground font-display text-[15px] font-bold text-background transition-transform duration-300 group-hover:-rotate-6"
              aria-hidden
            >
              f
            </span>
            <span className="font-display">
              folio<span className="text-accent">.</span>
            </span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {link.name}
                  <span
                    className={cn(
                      "absolute inset-x-3 bottom-1 h-px origin-left bg-foreground transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                    aria-hidden
                  />
                </Link>
              );
            })}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeSwitcher compact />
            <Link href="/login" className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-raised">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="group inline-flex min-h-10 items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform duration-150 hover:-translate-y-px active:translate-y-0"
            >
              Build my portfolio <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-surface-raised md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
        {open ? (
          <div
            id="mobile-navigation"
            ref={menuRef}
            className="mobile-sheet h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background px-4 py-4 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="grid gap-1">
              {links.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="mobile-item flex min-h-12 items-center justify-between rounded-xl px-3 text-lg font-semibold text-foreground hover:bg-surface"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  {link.name}
                  <ArrowRight className="h-4 w-4 text-muted" aria-hidden />
                </Link>
              ))}
              <div className="my-3 h-px bg-border" />
              <Link href="/login" onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-xl px-3 text-base font-medium hover:bg-surface">
                Sign in
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-3 font-semibold text-background"
              >
                Build my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <div className="mt-6 flex items-center justify-between rounded-xl border border-border px-3 py-2">
                <span className="text-sm text-muted">Theme</span>
                <ThemeSwitcher />
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
