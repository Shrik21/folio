import Link from "next/link";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { showcasePersona, toSamplePortfolio } from "@/components/marketing/sample-data";
import { templateCatalog } from "@/lib/template-catalog";
import "@/components/marketing/marketing.css";

const showcase = ["executive", "neural", "care-team"];

/** Split sign-in layout: the form on one side, real templates on the other. */
export function AuthShell({ children }: { children: ReactNode }) {
  const freeCount = templateCatalog.filter((template) => !template.premium).length;
  return (
    <div className="min-h-dvh bg-background lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <main id="main-content" className="flex min-h-dvh flex-col px-5 py-6 sm:px-10">
        <Link href="/" className="inline-flex w-fit items-center gap-2 text-xl font-semibold tracking-tight" aria-label="Folio home">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground font-display text-[15px] font-bold text-background" aria-hidden>
            f
          </span>
          <span className="font-display">
            folio<span className="text-accent">.</span>
          </span>
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">{children}</div>
        <p className="mx-auto w-full max-w-md text-xs leading-5 text-muted">
          By continuing you agree to the{" "}
          <Link href="/terms" className="underline underline-offset-2 hover:text-foreground">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
            Privacy
          </Link>{" "}
          notes.
        </p>
      </main>

      <aside className="relative hidden overflow-hidden lg:block" aria-label="What you can build with Folio">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(700px 420px at 80% 0%, color-mix(in oklab, var(--accent) 45%, transparent), transparent 70%), radial-gradient(520px 320px at 0% 100%, rgba(255,196,61,0.22), transparent 70%), #0d1222",
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-12 text-white xl:p-16">
          <div className="max-w-md">
            <p className="text-sm font-medium text-white/70">From resume to portfolio</p>
            <p className="mt-3 font-display text-4xl leading-tight font-semibold tracking-tight text-balance">Your experience, designed and ready to share.</p>
            <ul className="mt-8 space-y-3 text-[15px] text-white/85">
              {["Import a PDF or DOCX; AI drafts the first version", `${templateCatalog.length} templates, ${freeCount} of them free to publish`, "One link you can edit or unpublish anytime"].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15">
                    <Check className="h-3 w-3" aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-12 h-[380px]" aria-hidden>
            {showcase.map((id, index) => (
              <div
                key={id}
                className="absolute w-[62%] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/15"
                style={{
                  left: `${index * 19}%`,
                  top: `${[40, 0, 70][index]}px`,
                  transform: `rotate(${[-4, 2, -1][index]}deg)`,
                  zIndex: [1, 2, 3][index],
                }}
              >
                <ScaledPreview className="h-[260px]">
                  <PortfolioRenderer portfolio={toSamplePortfolio(showcasePersona(id), id)} compact idPrefix={`auth-${id}-`} />
                </ScaledPreview>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-white/60">Previews show real templates with fictional sample people.</p>
        </div>
      </aside>
    </div>
  );
}
