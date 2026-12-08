"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { useAuth } from "@/lib/auth-client";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const pathname = usePathname();

  if (auth.status === "loading") {
    return (
      <main id="main-content" className="grid min-h-dvh place-items-center bg-background p-6">
        <p role="status" className="flex items-center gap-2 text-muted">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Checking your session…
        </p>
      </main>
    );
  }

  if (auth.status !== "authenticated") {
    // Come back to this exact page after signing in (only known app paths are honoured).
    const returnTo = encodeURIComponent(pathname || "/dashboard");
    return (
      <main id="main-content" className="relative grid min-h-dvh place-items-center overflow-hidden bg-background px-5 py-12">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(560px 360px at 50% 30%, var(--glow), transparent 70%)" }} />
        <div className="relative w-full max-w-md rounded-3xl border border-border bg-surface p-8 text-center shadow-[var(--shadow-float)] sm:p-10">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-accent-muted text-accent">
            <Lock className="h-5 w-5" aria-hidden />
          </span>
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight">Your workspace is waiting.</h1>
          <p className="mt-3 text-muted">
            {auth.status === "error" ? "We couldn't check your session. Sign in to continue." : "Sign in to save and publish your portfolio."}
          </p>
          <Link
            href={`/login?returnTo=${returnTo}`}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background transition-transform hover:-translate-y-px"
          >
            Sign in to continue <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="mt-4 text-sm text-muted">
            New here?{" "}
            <Link href={`/signup?returnTo=${returnTo}`} className="font-semibold text-accent hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
