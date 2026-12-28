import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { faqPageSchema, organizationSchema, websiteSchema } from "@/lib/structured-data";
import { TransformCanvas } from "@/components/home/transform-canvas";
import { LiveEditorDemo } from "@/components/home/live-editor-demo";
import { MiniPortfolio } from "@/components/marketing/mini-portfolio";
import { Reveal, StepsRail } from "@/components/marketing/motion";
import { CtaBand, FaqList, enterDelay as delay, sectionTitleClass as sectionTitle } from "@/components/marketing/sections";
import { samplePersonas, showcasePersona, toSamplePortfolio } from "@/components/marketing/sample-data";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { FeatureArt, HeroAtmosphere, TemplateCardWash, WorkflowArt } from "@/components/graphics";
import { findTemplate, groupLabels, templateCatalog, type CatalogTemplate } from "@/lib/template-catalog";
import "@/components/home/home.css";

export const metadata = {
  ...pageMetadata({
    title: "Turn your resume into a portfolio",
    description:
      "Upload a PDF or DOCX resume and Folio's AI drafts a designed, shareable portfolio. Review every line, pick a template, and publish to your own link. Free to start.",
    path: "/",
  }),
  title: { absolute: "Folio — Turn your resume into a portfolio" },
};

const templateCount = templateCatalog.length;
const freeCount = templateCatalog.filter((template) => !template.premium).length;
const studioCount = templateCount - freeCount;
const groupCount = (group: "technical" | "non-technical") => templateCatalog.filter((template) => template.groups.includes(group)).length;

/** A spread across fields and plans; the gallery has the rest. */
const featuredTemplates = ["clean-professional", "meridian", "atelier", "nocturne", "lumen", "vanguard"]
  .map((id) => findTemplate(id))
  .filter((template): template is CatalogTemplate => Boolean(template));

const steps = [
  {
    title: "Bring the resume you already have",
    body: "Upload a PDF or DOCX, or start from a blank form if you prefer to write from scratch.",
    detail: "PDF or DOCX · or type it in",
    art: <WorkflowArt step={1} />,
  },
  {
    title: "AI drafts the first version",
    body: "Folio reads your file and fills in your introduction, roles, projects, and skills, using only what is written in it. If AI is unavailable, a simpler local parser fills in the basics so you are never stuck.",
    detail: "Every extracted field is yours to review",
    art: <WorkflowArt step={2} />,
  },
  {
    title: "Refine it and choose a design",
    body: "Rewrite anything, tell Folio what the portfolio is for, and preview each template with your own content, not placeholder text.",
    detail: "Nothing goes live until you publish",
    art: <WorkflowArt step={3} />,
  },
  {
    title: "Publish one link",
    body: "Your portfolio goes live at a clean address you can put on applications, email signatures, and profiles. Edit it later or unpublish in one click.",
    detail: "/p/your-name",
    art: <WorkflowArt step={4} />,
  },
];

const faqs = [
  {
    question: "What does the AI actually do?",
    answer:
      "When you upload a PDF or DOCX, Folio extracts your name, headline, experience, education, projects, and skills into editable fields. It only uses facts written in your file and flags anything it could not verify. You review and change everything before anything is published.",
  },
  {
    question: "Is Folio free?",
    answer:
      `Yes. The free plan includes one published portfolio, ${freeCount} free templates, and a shareable link. You sign in before publishing.`,
  },
  {
    question: "Can I use the Studio templates?",
    answer: `You can preview all ${studioCount} Studio templates with your own content today. Publishing them will come with the Studio plan, which is not on sale yet. Every category also has at least one free template.`,
  },
  {
    question: "Who can see my portfolio?",
    answer:
      "Only what you publish. Drafts and unpublished portfolios return a not-found page to visitors, and you can unpublish at any time.",
  },
  {
    question: "Can I use my own domain?",
    answer: "Custom domains are planned. For now every portfolio gets a stable /p/your-slug address that does not change when you edit.",
  },
];

export default function HomePage() {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <JsonLd data={websiteSchema()} />
      <JsonLd data={organizationSchema()} />
      <JsonLd data={faqPageSchema(faqs)} />

      {/* ============================ HERO ============================ */}
      <section className="relative isolate" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden />
        <div className="hero-art" aria-hidden>
          <HeroAtmosphere />
        </div>
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 pt-10 pb-14 sm:gap-12 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-10 lg:px-8 xl:gap-14 lg:pt-20 lg:pb-24">
          <div className="max-w-xl">
            <p
              className="enter inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 py-1 pr-3 pl-1 text-[13px] text-muted backdrop-blur"
              style={delay(0)}
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-muted px-2 py-0.5 text-xs font-semibold text-accent">
                <Sparkles className="h-3 w-3" aria-hidden /> AI-assisted
              </span>
              You stay in charge of every word
            </p>
            <h1
              id="hero-title"
              className="enter mt-6 font-display text-[2.35rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[3.6rem] xl:text-[4.25rem]"
              style={delay(80)}
            >
              Your resume, rebuilt as a portfolio <span className="ink">worth opening.</span>
            </h1>
            <p className="enter mt-6 max-w-lg text-[17px] leading-8 text-muted sm:text-lg" style={delay(160)}>
              Upload a PDF or DOCX. Folio&apos;s AI drafts your intro, experience, projects, and skills into a designed portfolio. You review
              every line, then publish to your own link.
            </p>
            <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={delay(240)}>
              <Link
                href="/signup"
                className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
              >
                Build my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href="#how"
                className="btn-ghost inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-6 text-[15px] font-medium"
              >
                See how it works
              </a>
            </div>
            <ul className="enter mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted" style={delay(320)}>
              {["Free to start", "No code or design skills", "Edit or unpublish anytime"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="enter min-w-0" style={delay(200)}>
            <TransformCanvas />
          </div>
        </div>
      </section>

      {/* ========================= TEMPLATES ========================== */}
      <section className="border-y border-border bg-surface/50 py-20 sm:py-24" aria-labelledby="templates-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-accent">Templates</p>
              <h2 id="templates-title" className={sectionTitle}>
                One resume. {templateCount} very different first impressions.
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-muted">
                Designs for technical and non-technical careers, from engineers to nurses, teachers, and lawyers. {freeCount} are free to publish, and you can
                preview every one with your own content before you commit.
              </p>
            </div>
            <Link
              href="/templates"
              className="btn-ghost inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-border px-5 text-sm font-medium md:self-auto"
            >
              Browse all {templateCount} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2 text-sm" aria-label="Browse templates by group">
            {(
              [
                ["/templates?group=technical", `${groupLabels.technical} · ${groupCount("technical")}`],
                ["/templates?group=non-technical", `${groupLabels["non-technical"]} · ${groupCount("non-technical")}`],
                ["/templates?free=1", `Free to publish · ${freeCount}`],
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-3.5 font-medium transition-colors hover:border-foreground/40">
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTemplates.map((template, index) => (
              <Reveal key={template.id} delay={(index % 3) * 90}>
                {/* Plain container + stretched link: the preview holds real links, and links can't nest. */}
                <div className="tpl-card lift group relative h-full overflow-hidden rounded-[1.4rem] border border-border bg-surface shadow-[var(--shadow-card)]">
                  <div className="tpl-stage relative h-64 overflow-hidden border-b border-border p-3 sm:h-72" style={{ ["--tpl-accent" as string]: template.accent }}>
                    <TemplateCardWash accent={template.accent} />
                    {/* The real template, scaled down from desktop width: what you see is what you get. */}
                    <div className="tpl-frame relative z-[1] h-full overflow-hidden rounded-xl shadow-[var(--shadow-float)] ring-1 ring-black/5">
                      <ScaledPreview className="h-full">
                        <PortfolioRenderer portfolio={toSamplePortfolio(showcasePersona(template.id), template.id)} compact idPrefix={`home-${template.id}-`} />
                      </ScaledPreview>
                    </div>
                    <span
                      className={
                        template.premium
                          ? "absolute right-5 bottom-5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur"
                          : "absolute right-5 bottom-5 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm"
                      }
                    >
                      {template.premium ? "Studio preview" : "Free to publish"}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-4 p-5">
                    <div>
                      <h3 className="font-semibold">{template.name}</h3>
                      <p className="mt-0.5 text-xs font-medium text-muted">{template.category}</p>
                      <p className="mt-2 text-sm leading-6 text-muted">{template.description}</p>
                    </div>
                    <span className="tpl-cta mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors group-hover:border-foreground group-hover:text-foreground">
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                  <Link
                    href={`/templates/${template.id}`}
                    aria-label={`${template.name}, ${template.premium ? "Studio preview" : "free"} template. Open a full preview.`}
                    className="absolute inset-0 z-10 rounded-2xl"
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted">Previews use fictional sample people. Your content replaces them.</p>
        </div>
      </section>

      {/* ======================== HOW IT WORKS ======================== */}
      <section id="how" className="scroll-mt-20 py-20 sm:py-28" aria-labelledby="how-title">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium text-accent">How it works</p>
            <h2 id="how-title" className={sectionTitle}>
              From file to live link in one sitting.
            </h2>
            <p className="mt-4 max-w-md text-[17px] leading-8 text-muted">
              A short guided setup does the heavy lifting. Your answers carry between steps, and after you publish you can keep editing from your dashboard.
            </p>
            <Link
              href="/signup"
              className="btn-primary mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
            >
              Build my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <StepsRail steps={steps} />
        </div>
      </section>

      {/* ========================== CONTROL =========================== */}
      <section className="border-y border-border bg-surface/50 py-20 sm:py-28" aria-labelledby="control-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent">You stay in control</p>
            <h2 id="control-title" className={sectionTitle}>
              The AI drafts. You decide.
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-muted">
              Folio is not a black box. Every field stays editable, and the preview updates as you type. Try it with the sample below.
            </p>
          </div>
          <Reveal className="mt-10">
            <LiveEditorDemo />
          </Reveal>
        </div>
      </section>

      {/* ========================== FEATURES ========================== */}
      <section className="py-20 sm:py-28" aria-labelledby="features-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-accent">What you get</p>
            <h2 id="features-title" className={sectionTitle}>
              Everything a portfolio needs. Nothing it doesn&apos;t.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
            <article className="spotlight lift overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8 md:col-span-4">
              <div className="flex h-full flex-col gap-8 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <div className="h-24 w-40">
                    <FeatureArt kind="resume" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">Reads the resume you already have</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-7 text-muted">
                    Drop in a PDF or DOCX and get structured, editable sections, with warnings on anything worth double-checking.
                  </p>
                </div>
                <div className="grid shrink-0 gap-2 sm:w-60" aria-hidden>
                  {[
                    ["Experience", "2 roles"],
                    ["Projects", "2 found"],
                    ["Skills", "5 found"],
                  ].map(([label, value], i) => (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm"
                      style={{ marginLeft: i * 12 }}
                    >
                      <span>{label}</span>
                      <span className="inline-flex items-center gap-1 text-xs text-success-text">
                        <Check className="h-3.5 w-3.5" /> {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="spotlight lift rounded-2xl border border-border bg-surface p-6 sm:p-8 md:col-span-2">
              <div className="h-20">
                <FeatureArt kind="link" />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">One link to share</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">A stable address that survives every edit.</p>
              <p className="mt-5 truncate rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm">
                /p/<span className="text-accent">your-name</span>
              </p>
            </article>

            <article className="spotlight lift rounded-2xl border border-border bg-surface p-6 sm:p-8 md:col-span-2">
              <div className="h-20">
                <FeatureArt kind="private" />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">Private until you publish</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">Drafts are never shown to visitors. Unpublish whenever you need to.</p>
            </article>

            <article className="spotlight lift rounded-2xl border border-border bg-surface p-6 sm:p-8 md:col-span-2">
              <div className="h-20">
                <FeatureArt kind="search" />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">Built to be found</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">
                Published pages ship with titles, social previews, and structured data for search engines.
              </p>
            </article>

            <article className="spotlight lift rounded-2xl border border-border bg-surface p-6 sm:p-8 md:col-span-2">
              <div className="h-20">
                <FeatureArt kind="views" />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">Simple view counts</h3>
              <p className="mt-2 text-[15px] leading-7 text-muted">See how often your portfolio is opened, right from your dashboard.</p>
            </article>

            <article className="spotlight lift overflow-hidden rounded-2xl border border-border bg-surface md:col-span-6">
              <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div>
                  <div className="h-20 w-36">
                    <FeatureArt kind="theme" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">Light and dark, both designed</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-7 text-muted">
                    Folio follows your system preference, or you can pick a theme yourself. Templates keep their own character either way.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-hidden>
                  <div className="h-52 overflow-hidden rounded-xl border border-border sm:h-44">
                    <MiniPortfolio persona={samplePersonas[2]} kind="clean" />
                  </div>
                  <div className="h-52 overflow-hidden rounded-xl border border-border sm:h-44">
                    <MiniPortfolio persona={samplePersonas[0]} kind="developer" />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================== PLANS ============================ */}
      <section className="border-t border-border bg-surface/50 py-20 sm:py-28" aria-labelledby="plans-title">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
          <div>
            <p className="text-sm font-medium text-accent">Pricing</p>
            <h2 id="plans-title" className={sectionTitle}>
              Free to start. Honest about the rest.
            </h2>
            <p className="mt-4 max-w-md text-[17px] leading-8 text-muted">
              Everything you need to publish a professional portfolio is free. Studio is on the way, and nothing is charged for until it is ready.
            </p>
            <Link href="/pricing" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline">
              Compare plans in detail <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Reveal>
              <div className="spotlight h-full rounded-2xl border-2 border-foreground bg-surface p-6 shadow-[var(--shadow-float)] sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">Free</h3>
                  <span className="rounded-full bg-foreground px-2.5 py-0.5 text-xs font-medium text-background">Available now</span>
                </div>
                <p className="mt-4 font-display text-5xl font-semibold tracking-tight">
                  $0<span className="ml-1 font-sans text-base font-normal text-muted">/ month</span>
                </p>
                <ul className="mt-6 space-y-3 text-[15px]">
                  {["AI resume import", "One published portfolio", `${freeCount} free templates`, "Shareable /p/ link", "Edit and unpublish anytime"].map(
                    (item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> {item}
                      </li>
                    ),
                  )}
                </ul>
                <Link
                  href="/signup"
                  className="btn-primary mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground text-[15px] font-semibold text-background"
                >
                  Build my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="h-full rounded-2xl border border-dashed border-border bg-background/60 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">Studio</h3>
                  <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted">Coming later</span>
                </div>
                <p className="mt-4 font-display text-5xl font-semibold tracking-tight text-muted">
                  $12<span className="ml-1 font-sans text-base font-normal">/ month</span>
                </p>
                <ul className="mt-6 space-y-3 text-[15px] text-muted">
                  {[`Publish the ${studioCount} Studio templates`, "Custom domains", "Expanded insights"].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Plus className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 text-sm leading-6 text-muted">Not for sale yet. You can already preview every Studio template with your own content.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================ FAQ ============================= */}
      <section className="py-20 sm:py-28" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 id="faq-title" className="text-center font-display text-3xl font-semibold tracking-tight sm:text-[2.6rem]">
            Questions, answered
          </h2>
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      {/* ========================= FINAL CTA ========================== */}
      <CtaBand
        stack
        title="Your experience is already written. Give it a home."
        lead="Upload your resume, review the draft, and share a portfolio you are proud of. Start today, for free."
      />
    </main>
  );
}
