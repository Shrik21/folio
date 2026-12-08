import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-16 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(600px 380px at 50% 35%, var(--glow), transparent 70%)" }}
      />
      <p aria-hidden className="font-display text-[7rem] leading-none font-semibold tracking-[-0.06em] text-accent/25 select-none sm:text-[10rem]">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">This page isn&apos;t available.</h1>
      <p className="mt-4 max-w-md leading-7 text-muted">The link may be wrong, or the portfolio may have been unpublished.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background transition-transform hover:-translate-y-px"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to Folio
        </Link>
        <Link
          href="/templates"
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border px-6 text-[15px] font-medium transition-colors hover:bg-surface"
        >
          Browse templates
        </Link>
      </div>
    </main>
  );
}
