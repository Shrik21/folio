import Link from "next/link";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { faqPageSchema, softwareApplicationSchema } from "@/lib/structured-data";
import { Reveal } from "@/components/marketing/motion";
import { CtaBand, FaqList, PageHero, SectionHeader, buttonClass, type Faq } from "@/components/marketing/sections";
import { templateCatalog } from "@/lib/template-catalog";

const templateCount = templateCatalog.length;
const freeCount = templateCatalog.filter((template) => !template.premium).length;
const studioCount = templateCount - freeCount;

export const metadata = pageMetadata({
  title: "Pricing",
  description: `Folio is free to start: import your resume, build your portfolio, and publish it with any of ${freeCount} free templates. Studio ($12/month, planned) will add ${studioCount} more templates and custom domains. It is not on sale yet.`,
  path: "/pricing",
});

const freeFeatures = [
  "AI resume import from PDF or DOCX",
  "Guided five-step setup",
  `${freeCount} free templates to publish`,
  `Preview all ${templateCount} templates with your content`,
  "One published portfolio at /p/your-name",
  "Edit and unpublish anytime",
  "Total page view count",
];

const studioFeatures = [`Publish the ${studioCount} Studio templates`, "Connect a custom domain", "Expanded insights"];

type Cell = "yes" | "no" | "planned";
const comparison: { group: string; rows: [string, Cell, Cell][] }[] = [
  {
    group: "Build",
    rows: [
      ["AI resume import (PDF or DOCX, up to 10 MB)", "yes", "yes"],
      ["Guided five-step setup", "yes", "yes"],
      ["Edit content from your dashboard", "yes", "yes"],
    ],
  },
  {
    group: "Design",
    rows: [
      [`Publish ${freeCount} free templates`, "yes", "yes"],
      [`Preview all ${templateCount} templates with your content`, "yes", "yes"],
      [`Publish ${studioCount} Studio templates`, "no", "planned"],
    ],
  },
  {
    group: "Publish",
    rows: [
      ["Shareable /p/your-name link", "yes", "yes"],
      ["Unpublish anytime", "yes", "yes"],
      ["Custom domain", "no", "planned"],
    ],
  },
  {
    group: "Insights",
    rows: [
      ["Total page views", "yes", "yes"],
      ["Expanded insights", "no", "planned"],
    ],
  },
];

const faqs: Faq[] = [
  {
    question: "Is Folio really free?",
    answer:
      `Yes. You can import your resume, build your portfolio, and publish it with any of ${freeCount} free templates without paying anything. You sign in with Google or GitHub before publishing.`,
  },
  {
    question: "Do I need a credit card?",
    answer: "No. Folio has no checkout today, so there is nothing to enter and nothing that can be charged.",
  },
  {
    question: "Can I publish the Studio templates?",
    answer: `Not yet. You can preview all ${studioCount} Studio templates with your own content now, and publishing them is planned for Studio. Every field, from software to healthcare and law, also has at least one free template you can publish today.`,
  },
  {
    question: "When will Studio be available?",
    answer: "Studio is not on sale yet. Its $12/month price is listed for planning, and there is no way to pay for it today.",
  },
  {
    question: "Can I use my own domain?",
    answer: "Custom domains are planned for Studio. For now every portfolio gets a /p/your-name address, and editing never changes it.",
  },
  {
    question: "Can I change my portfolio after it is live?",
    answer: "Yes. Edit it from your dashboard at any time, or unpublish it. View counts include repeat visits and your own visits.",
  },
];

function CellMark({ value }: { value: Cell }) {
  if (value === "yes") {
    return (
      <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-accent-muted text-accent">
        <Check className="h-3.5 w-3.5" aria-hidden />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === "planned") {
    return <span className="inline-flex rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-muted">Planned</span>;
  }
  return (
    <span className="inline-grid h-6 w-6 place-items-center text-muted">
      <Minus className="h-4 w-4" aria-hidden />
      <span className="sr-only">Not included</span>
    </span>
  );
}

export default function PricingPage() {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <JsonLd data={softwareApplicationSchema()} />
      <JsonLd data={faqPageSchema(faqs)} />

      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Simple pricing. <span className="ink">Free to start.</span>
          </>
        }
        lead={`Everything you need to publish a professional portfolio is free, including ${freeCount} templates. Studio will add ${studioCount} more designs, custom domains, and deeper insights. It is not on sale yet, so there is nothing to pay today.`}
      />

      {/* ============================ PLANS ============================ */}
      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 sm:pb-28" aria-label="Plans">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal>
            <article className="spotlight flex h-full flex-col rounded-3xl border-2 border-foreground bg-surface p-7 shadow-[var(--shadow-float)] sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold tracking-tight">Free</h2>
                <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">Available now</span>
              </div>
              <p className="mt-2 text-[15px] text-muted">Everything you need to publish.</p>
              <p className="mt-6 font-display text-6xl font-semibold tracking-tight">
                $0<span className="ml-1.5 font-sans text-base font-normal text-muted">/ month</span>
              </p>
              <Link href="/signup" className={`${buttonClass.primary} mt-7 w-full`}>
                Build my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <p className="mt-3 text-center text-xs text-muted">No credit card. There is no checkout.</p>
              <ul className="mt-7 space-y-3 border-t border-border pt-7 text-[15px]">
                {freeFeatures.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden /> {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={90}>
            <article className="flex h-full flex-col rounded-3xl border border-dashed border-border bg-background/60 p-7 sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-semibold tracking-tight">Studio</h2>
                <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted">Coming later</span>
              </div>
              <p className="mt-2 text-[15px] text-muted">For people who want more room to stand out.</p>
              <p className="mt-6 font-display text-6xl font-semibold tracking-tight text-muted">
                $12<span className="ml-1.5 font-sans text-base font-normal">/ month</span>
              </p>
              <Link href="/templates" className={`${buttonClass.ghost} mt-7 w-full`}>
                Preview Studio templates
              </Link>
              <p className="mt-3 text-center text-xs text-muted">Planned price. Not on sale yet.</p>
              <div className="mt-7 border-t border-border pt-7">
                <p className="text-sm font-medium">Everything in Free, plus these planned features:</p>
                <ul className="mt-4 space-y-3 text-[15px] text-muted">
                  {studioFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Plus className="mt-1 h-4 w-4 shrink-0" aria-hidden /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ========================== COMPARISON ========================= */}
      <section className="border-y border-border bg-surface/50 py-20 sm:py-28" aria-labelledby="compare-title">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeader id="compare-title" eyebrow="Compare plans" title="What you get today, and what is planned." />
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Feature comparison between the Free and Studio plans</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="px-4 py-4 text-sm font-medium text-muted sm:px-6">
                    Feature
                  </th>
                  <th scope="col" className="w-20 px-2 py-4 text-center text-sm font-semibold sm:w-32">
                    Free
                  </th>
                  <th scope="col" className="w-20 px-2 py-4 text-center text-sm font-semibold sm:w-32">
                    Studio
                  </th>
                </tr>
              </thead>
              {comparison.map((group) => (
                <tbody key={group.group}>
                  <tr className="bg-background/60">
                    <th scope="colgroup" colSpan={3} className="px-4 py-2.5 text-xs font-semibold text-muted sm:px-6">
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map(([feature, free, studio]) => (
                    <tr key={feature} className="border-t border-border transition-colors hover:bg-background/50">
                      <th scope="row" className="px-4 py-3.5 text-[15px] font-normal sm:px-6">
                        {feature}
                      </th>
                      <td className="px-2 py-3.5 text-center">
                        <CellMark value={free} />
                      </td>
                      <td className="px-2 py-3.5 text-center">
                        <CellMark value={studio} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      {/* ============================== FAQ ============================ */}
      <section className="py-20 sm:py-28" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 id="faq-title" className="text-center font-display text-3xl font-semibold tracking-tight sm:text-[2.6rem]">
            Pricing questions
          </h2>
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Your portfolio is free to build and free to publish."
        lead="Import your resume, pick a design, and share your link today."
      />
    </main>
  );
}
