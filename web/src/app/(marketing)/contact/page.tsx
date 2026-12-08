import Link from "next/link";
import { ArrowUpRight, BookOpen, CreditCard, LayoutTemplate, LogIn, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand, PageHero } from "@/components/marketing/sections";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get help with Folio: guides, pricing answers, templates, and how to reach support.",
  path: "/contact",
});

// Set NEXT_PUBLIC_SUPPORT_EMAIL to show a real support address. Without it the
// page says so honestly instead of inventing one.
const supportEmail = (() => {
  const value = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : "";
})();

const help = [
  { href: "/guides/resume-to-portfolio", Icon: BookOpen, title: "Getting started", body: "Turn your resume into a portfolio, step by step." },
  { href: "/pricing", Icon: CreditCard, title: "Pricing and plans", body: "What's free, what's planned, and billing questions." },
  { href: "/features", Icon: Sparkles, title: "What Folio can do", body: "Every feature, plus what isn't available yet." },
  { href: "/templates", Icon: LayoutTemplate, title: "Templates", body: "Compare every design, technical and non-technical, with sample content." },
  { href: "/privacy", Icon: ShieldCheck, title: "Your data", body: "What Folio stores, and what's public." },
  { href: "/login", Icon: LogIn, title: "Sign in", body: "Get back into your workspace." },
];

export default function ContactPage() {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Get help with <span className="ink">Folio.</span>
          </>
        }
        lead="Most questions are answered in a minute by the guides and answers below."
      />

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 pb-20 sm:px-6 sm:pb-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:px-8" aria-label="Ways to get help">
        <div className="rounded-3xl border border-border bg-surface p-7 shadow-[var(--shadow-card)] sm:p-9">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-muted text-accent">
            <Mail className="h-5 w-5" aria-hidden />
          </span>
          {supportEmail ? (
            <>
              <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight">Email support</h2>
              <p className="mt-2 text-[15px] leading-7 text-muted">Tell us what happened and which page you were on. We&apos;ll reply by email.</p>
              <a
                href={`mailto:${supportEmail}`}
                className="btn-primary mt-6 inline-flex min-h-12 max-w-full items-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
              >
                <span className="truncate">{supportEmail}</span>
              </a>
            </>
          ) : (
            <>
              <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight">No public inbox yet</h2>
              <p className="mt-2 text-[15px] leading-7 text-muted">
                Folio doesn&apos;t have a public support email yet. The help topics here cover the most common questions.
              </p>
            </>
          )}
          <p className="mt-6 rounded-xl bg-background px-4 py-3 text-sm leading-6 text-muted">
            Please don&apos;t email your resume. Upload it inside Folio instead, where it stays private until you publish.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {help.map(({ href, Icon, title, body }) => (
            <li key={href}>
              <Link href={href} className="spotlight lift group flex h-full items-start gap-4 rounded-2xl border border-border bg-surface p-5">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 font-semibold">
                    {title}
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Ready when you are." lead="Import your resume and publish your portfolio for free." />
    </main>
  );
}
