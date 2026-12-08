import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Check, EyeOff, Link2 } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { Reveal } from "@/components/marketing/motion";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { findPersona, toSamplePortfolio } from "@/components/marketing/sample-data";
import { CtaBand, PageHero, SectionHeader, buttonClass, sectionTitleClass } from "@/components/marketing/sections";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Examples",
  description:
    "Three sample portfolios, one each for a developer, a designer, and a product manager, built with Folio's real templates. The people are fictional and clearly labeled.",
  path: "/examples",
});

const examples = [
  {
    persona: "developer",
    templateId: "developer-command-center",
    templateName: "Developer Command Center",
    premium: true,
    why: [
      "Leads with two shipped projects a hiring manager can open.",
      "Names the stack for each project in one line, not a wall of logos.",
      "A short career log keeps roles and dates easy to scan.",
    ],
    guide: { href: "/guides/developers", label: "Portfolio guidance for developers" },
  },
  {
    persona: "designer",
    templateId: "bento-professional",
    templateName: "Bento Professional",
    premium: true,
    why: [
      "Every project says what changed, not only how it looked.",
      "Tiles give each piece of work room of its own.",
      "Contact details sit one tap away from the introduction.",
    ],
    guide: { href: "/guides/designers", label: "Portfolio guidance for designers" },
  },
  {
    persona: "pm",
    templateId: "clean-professional",
    templateName: "Clean Professional",
    premium: false,
    why: [
      "The headline says what kind of product work, in a single line.",
      "Outcomes are stated plainly, with the work behind them linked.",
      "Built with the free template, so it can go live today.",
    ],
    guide: { href: "/guides/resume-to-portfolio", label: "How to turn a resume into a portfolio" },
  },
];

export default function ExamplesPage() {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <PageHero
        eyebrow="Examples"
        title={
          <>
            See what a finished portfolio <span className="ink">looks like.</span>
          </>
        }
        lead="Three sample portfolios, one per profession, built with Folio's real templates. The people are fictional and clearly labeled; the designs are exactly what you get."
      />

      <div className="mx-auto max-w-7xl space-y-24 px-4 pb-20 sm:px-6 sm:pb-28 lg:space-y-32 lg:px-8">
        {examples.map((example, index) => {
          const persona = findPersona(example.persona);
          if (!persona) return null;
          const previewHref = `/templates/${example.templateId}?as=${persona.id}`;
          return (
            <section
              key={example.persona}
              aria-labelledby={`example-${persona.id}`}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16"
            >
              <Reveal className={cn(index % 2 === 1 && "lg:order-last")}>
                {/* Plain container + stretched link: the preview holds real links, and links can't nest. */}
                <div className="tpl-card group relative">
                  <div className="tpl-frame overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-float)]">
                    <div className="flex items-center gap-2 border-b border-border px-3 py-2" aria-hidden>
                      <span className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                      </span>
                      <span className="min-w-0 flex-1 truncate rounded-md bg-background px-2 py-1 text-[11px] text-muted">/p/{persona.slug}</span>
                      <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted">Sample</span>
                    </div>
                    <ScaledPreview className="h-[300px] sm:h-[460px]">
                      <PortfolioRenderer portfolio={toSamplePortfolio(persona, example.templateId)} compact idPrefix={`ex-${persona.id}-`} />
                    </ScaledPreview>
                  </div>
                  <span
                    aria-hidden
                    className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100"
                  >
                    Open full preview <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                  <Link href={previewHref} aria-label={`Open ${persona.name}'s sample portfolio`} className="absolute inset-0 z-10 rounded-2xl" />
                </div>
              </Reveal>

              <div className="max-w-xl">
                <p className="text-sm font-medium text-accent">{persona.profession} example</p>
                <h2 id={`example-${persona.id}`} className={sectionTitleClass}>
                  {persona.name}
                </h2>
                <p className="mt-3 text-[17px] leading-8 text-muted">{persona.headline}</p>
                <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-muted">Template:</span>
                  <span className="font-medium">{example.templateName}</span>
                  <span
                    className={
                      example.premium
                        ? "rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted"
                        : "rounded-full bg-success-bg px-2 py-0.5 text-xs font-medium text-success-text"
                    }
                  >
                    {example.premium ? "Studio preview" : "Free to publish"}
                  </span>
                </p>
                <h3 className="mt-8 text-sm font-semibold">Why it works</h3>
                <ul className="mt-3 space-y-3">
                  {example.why.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[15px] leading-7">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-muted text-accent">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={previewHref} className={buttonClass.primary}>
                    Open full preview <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href={example.guide.href} className={buttonClass.ghost}>
                    <BookOpen className="h-4 w-4" aria-hidden /> Read the guide
                  </Link>
                </div>
                <p className="mt-3 text-xs text-muted">Guide: {example.guide.label}</p>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-y border-border bg-surface/50 py-20 sm:py-28" aria-labelledby="honest-title">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
          <SectionHeader
            id="honest-title"
            eyebrow="Why sample people?"
            title="No invented customers."
            lead="There are no customer showcases yet, and Folio doesn't make up testimonials. These examples use fictional people so you can judge the templates honestly."
          />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <li className="rounded-2xl border border-border bg-surface p-6">
              <Link2 className="h-5 w-5 text-accent" aria-hidden />
              <p className="mt-4 font-semibold">Your link</p>
              <p className="mt-1.5 text-[15px] leading-7 text-muted">
                A published portfolio lives at <span className="font-mono text-foreground">/p/your-name</span>, and the address stays the same when you edit.
              </p>
            </li>
            <li className="rounded-2xl border border-border bg-surface p-6">
              <EyeOff className="h-5 w-5 text-accent" aria-hidden />
              <p className="mt-4 font-semibold">Private until published</p>
              <p className="mt-1.5 text-[15px] leading-7 text-muted">Drafts and unpublished portfolios show visitors a not-found page.</p>
            </li>
          </ul>
        </div>
      </section>

      <div className="pt-20 sm:pt-28">
        <CtaBand
          title="Yours could be next."
          lead="Upload your resume and see it in any of these templates in a few short steps."
          secondary={{ href: "/templates", label: "Compare templates" }}
        />
      </div>
    </main>
  );
}
