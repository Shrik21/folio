"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AlertCircle, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { api, safeReturnTo } from "@/lib/api";
import { startSignIn, useAuth } from "@/lib/auth-client";

const errors: Record<string, string> = {
  cancelled: "Sign-in was cancelled.",
  invalid_state: "Your sign-in link expired. Start again.",
  provider_unavailable: "This sign-in option is not available yet.",
  authentication_failed: "We could not complete sign-in. Please try again.",
};

type ProviderState = "loading" | "loaded" | "failed";
type ProviderId = "google" | "github";

const providerNames: Record<ProviderId, string> = { google: "Google", github: "GitHub" };

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.81Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.29 14.28A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.28v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4.01-3.1Z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.94 11.94 0 0 0 12 0 12 12 0 0 0 1.28 6.62l4.01 3.1C6.23 6.88 8.88 4.77 12 4.77Z" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.6-4.04-1.6-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3Z" />
    </svg>
  );
}

export function AuthForm({ signup = false }: { signup?: boolean }) {
  const auth = useAuth();
  const params = useSearchParams();
  const returnTo = safeReturnTo(params.get("returnTo"), signup ? "/onboarding" : "/dashboard");
  const callbackError = params.get("error") ? errors[params.get("error") || ""] || errors.authentication_failed : null;
  const [providers, setProviders] = useState<{ id: ProviderId; available: boolean }[]>([]);
  const [providerState, setProviderState] = useState<ProviderState>("loading");
  const [loadError, setLoadError] = useState("");
  const [starting, setStarting] = useState<ProviderId | null>(null);

  // Only sets state from the request's callbacks, never synchronously in the effect.
  const fetchProviders = useCallback(
    () =>
      api
        .providers()
        .then((result) => {
          setProviders(result.providers);
          setProviderState("loaded");
        })
        .catch(() => {
          setLoadError("Sign-in options could not be loaded.");
          setProviderState("failed");
        }),
    [],
  );

  useEffect(() => {
    void fetchProviders();
  }, [fetchProviders]);

  const retry = () => {
    setProviderState("loading");
    setLoadError("");
    void fetchProviders();
  };

  if (auth.status === "loading") {
    return (
      <p role="status" className="flex items-center gap-2 text-muted">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Checking your session…
      </p>
    );
  }

  if (auth.status === "authenticated") {
    return (
      <div>
        <p className="text-sm font-medium text-accent">Signed in</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">Welcome back, {auth.user?.name?.split(" ")[0] || "there"}.</h1>
        <p className="mt-3 text-muted">You&apos;re already signed in{auth.user?.email ? ` as ${auth.user.email}` : ""}.</p>
        <Link
          href={returnTo}
          className="btn-primary mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
        >
          Continue <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm font-medium text-accent">{signup ? "Create your account" : "Sign in"}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-[2.75rem]">
        {signup ? "Your work deserves a home." : "Welcome back."}
      </h1>
      <p className="mt-3 text-[16px] leading-7 text-muted">
        {signup ? "Create your account with Google or GitHub. There's no password to remember." : "Sign in to edit and publish your portfolio."}
      </p>

      {callbackError ? (
        <p className="mt-6 flex items-start gap-2 rounded-xl bg-error-bg p-3.5 text-sm text-error-text" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {callbackError}
        </p>
      ) : null}
      {loadError ? (
        <div className="mt-6 flex items-start gap-2 rounded-xl bg-error-bg p-3.5 text-sm text-error-text" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            {loadError}{" "}
            <button type="button" onClick={retry} className="font-semibold underline underline-offset-2">
              Try again
            </button>
          </p>
        </div>
      ) : null}

      <div className="mt-8 grid gap-3">
        {(["google", "github"] as const).map((id) => {
          const provider = providers.find((item) => item.id === id);
          const isLoading = providerState === "loading";
          const unavailable = providerState === "loaded" && !provider?.available;
          const disabled = isLoading || unavailable || Boolean(starting);
          const name = providerNames[id];
          return (
            <button
              key={id}
              type="button"
              disabled={disabled}
              aria-busy={starting === id}
              aria-label={starting === id ? `Redirecting to ${name}…` : unavailable ? `${name}, coming soon` : `Continue with ${name}`}
              onClick={() => {
                if (disabled) return;
                setStarting(id);
                startSignIn(id, returnTo);
              }}
              className="inline-flex min-h-13 items-center justify-center gap-3 rounded-xl border border-border bg-surface px-5 text-[15px] font-semibold text-foreground shadow-[var(--shadow-card)] transition-[transform,border-color,background-color] duration-150 hover:-translate-y-px hover:border-foreground/30 hover:bg-surface-raised active:translate-y-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <span className="flex items-center gap-2 text-muted">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…
                </span>
              ) : starting === id ? (
                <span className="flex items-center gap-2" role="status">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Redirecting to {name}…
                </span>
              ) : (
                <>
                  {id === "google" ? <GoogleMark /> : <GitHubMark />}
                  Continue with {name}
                  {unavailable ? <span className="ml-1 rounded-full bg-accent-muted px-2 py-0.5 text-xs text-muted">Coming soon</span> : null}
                </>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-6 text-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
        Folio only reads your name and email. It can&apos;t post or change anything in your Google or GitHub account.
      </p>

      <p className="mt-8 text-sm text-muted">
        {signup ? "Already have an account?" : "New to Folio?"}{" "}
        <Link className="font-semibold text-accent hover:underline" href={`${signup ? "/login" : "/signup"}?returnTo=${encodeURIComponent(returnTo)}`}>
          {signup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}
