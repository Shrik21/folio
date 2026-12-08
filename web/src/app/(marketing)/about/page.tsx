import { Eye, Link2, ShieldCheck } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { CtaBand, PageHero, SectionHeader } from "@/components/marketing/sections";
import { templateCatalog } from "@/lib/template-catalog";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Folio turns the resume you already have into a portfolio worth opening, and keeps you in charge of every word. Here is why it exists and what it will and won't do.",
  path: "/about",
});

const principles = [
  {
    Icon: Eye,
    title: "You stay in control",
    body: "The AI drafts; you decide. Every field stays editable, and nothing is published until you say so.",
  },
  {
    Icon: ShieldCheck,
    title: "Honest by default",
    body: "The AI only uses facts from your file. Folio doesn't invent testimonials, customer logos, or usage numbers, including on this website.",
  },
  {
    Icon: Link2,
    title: "Simple to share",
    body: "One stable link that survives every edit, and an unpublish button for when you need it.",
  },
];

const facts = [
  ["Sign in", "Google or GitHub"],
  ["Portfolios per account", "One"],
  ["Resume import", "PDF or DOCX, up to 10 MB"],
  ["Templates", `${templateCatalog.length}, ${templateCatalog.filter((template) => !template.premium).length} free to publish`],
  ["Price", "Free today; Studio is planned"],
];

export default function AboutPage() {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <PageHero
        eyebrow="About"
        title={
          <>
            Your work deserves more than <span className="ink">a PDF.</span>
          </>
        }
        lead="Folio turns the resume you already have into a portfolio people want to open, and keeps you in charge of every word."
      />

      <section className="border-t border-border py-20 sm:py-28" aria-labelledby="why-title">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
          <SectionHeader id="why-title" eyebrow="Why Folio exists" title="The gap between a resume and a website." />
          <div className="prose-guide max-w-2xl">
            <p>
              A resume is built to be skimmed in seconds. It lists where you have worked, but it rarely shows what you have made. A personal website fixes
              that, yet building one takes a weekend most people don&apos;t have.
            </p>
            <p>
              Folio closes the gap. It reads the resume you already have, drafts a designed portfolio from it, and lets you publish when it feels right. You
              review every line, so the page sounds like you and not like a template.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/50 py-20 sm:py-28" aria-labelledby="principles-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader id="principles-title" eyebrow="What we believe" title="Three promises the product keeps." />
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {principles.map(({ Icon, title, body }) => (
              <article key={title} className="spotlight lift rounded-2xl border border-border bg-surface p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-muted text-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-muted">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" aria-labelledby="facts-title">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
          <SectionHeader
            id="facts-title"
            eyebrow="The facts"
            title="Folio at a glance."
            lead="Folio doesn't claim a customer base, a funding round, or a count of resumes processed. Here is what it is today."
          />
          <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
            {facts.map(([term, value]) => (
              <div key={term} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-4">
                <dt className="text-sm text-muted">{term}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand title="Give your experience a home." lead="Import your resume, review the draft, and publish when it feels right. It's free to start." />
    </main>
  );
}
