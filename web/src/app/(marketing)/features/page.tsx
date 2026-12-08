import Link from "next/link";
import { ArrowRight, Check, Clock, EyeOff, LogIn, Mail, MoonStar, Search, Smartphone } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { ImportVisual, PublishVisual, SetupVisual, TemplatesVisual } from "@/components/marketing/feature-visuals";
import { Reveal } from "@/components/marketing/motion";
import { CtaBand, PageHero, SectionHeader, buttonClass, sectionTitleClass } from "@/components/marketing/sections";
import { templateCatalog } from "@/lib/template-catalog";
import { cn } from "@/lib/utils";

const templateCount = templateCatalog.length;
const freeCount = templateCatalog.filter((template) => !template.premium).length;
const studioCount = templateCount - freeCount;

export const metadata = pageMetadata({
  title: "Features",
  description: `What Folio does today: AI resume import from PDF or DOCX, a guided five-step setup, ${templateCount} templates for technical and non-technical careers (${freeCount} free to publish), and publishing to a link you can edit or unpublish.`,
  path: "/features",
});

const workflow = [
  {
    id: "import",
    step: "01",
    label: "Import",
    title: "AI reads the resume you already have",
    body: "Upload a PDF or DOCX up to 10 MB. Folio's AI pulls your name, headline, contact details, summary, experience, education, projects, skills, and profile links into editable fields.",
    points: [
      "Uses only facts written in your file. It never invents employers, dates, or metrics.",
      "Flags any field it could not verify, so you know exactly what to double-check.",
      "If AI is unavailable, a local parser still picks up your name, email, phone, and links.",
    ],
    Visual: ImportVisual,
  },
  {
    id: "setup",
    step: "02",
    label: "Shape",
    title: "A guided setup that does the heavy lifting",
    body: "Five short steps take you from file to finished page: upload, review your details, choose your profession and purpose, pick a template, then preview and publish.",
    points: [
      "Your answers carry between steps as you move back and forth.",
      "Prefer to type? Start without a resume and fill in the details yourself.",
      "Nothing is public until you press Publish.",
    ],
    Visual: SetupVisual,
  },
  {
    id: "templates",
    step: "03",
    label: "Design",
    title: "Preview every template with your own content",
    body: `See your real words in each design before you choose. ${templateCount} templates cover technical and non-technical careers, from software and data to healthcare, education, and law. ${freeCount} are free to publish; the other ${studioCount} can be previewed now and are planned for Studio.`,
    points: [
      "Every preview uses your content, not placeholder text.",
      "Filter by Technical or Non-technical and by field, or start with the picks for your profession.",
      "Every field has at least one free template. Studio designs are preview-only for now.",
      "Switch templates later from your dashboard without retyping anything.",
    ],
    Visual: TemplatesVisual,
  },
  {
    id: "publish",
    step: "04",
    label: "Share",
    title: "Publish one link, and keep it",
    body: "Go live at a clean /p/your-name address made from your name. The link stays the same when you edit, so it never breaks on applications you have already sent.",
    points: [
      "Edit your content from the dashboard after publishing.",
      "Unpublish in one click. Visitors then see a not-found page.",
      "Keep an eye on a simple count of page views.",
    ],
    Visual: PublishVisual,
  },
];

const builtIn = [
  { Icon: LogIn, title: "Sign in with Google or GitHub", body: "No new password to remember. Use an account you already have before you publish." },
  { Icon: EyeOff, title: "Private until you publish", body: "Drafts and unpublished portfolios show a not-found page to visitors." },
  { Icon: Search, title: "Built to be found", body: "Published pages include titles, social previews, structured data, and a sitemap entry." },
  { Icon: Smartphone, title: "Right at home on phones", body: "Published portfolios adapt to every screen, from phones to wide monitors." },
  { Icon: Mail, title: "Easy to contact", body: "Your email, phone, and GitHub, LinkedIn, Twitter, or website links sit in a clear contact section." },
  { Icon: MoonStar, title: "Light, dark, or system", body: "Folio's interface follows your system theme, or you can pick one yourself." },
];

const notYet = [
  ["Publishing Studio templates", `Planned for Studio. You can preview all ${studioCount} today.`],
  ["Custom domains", "Planned for Studio. Every portfolio gets a /p/your-name link for now."],
  ["Payments and checkout", "There is no checkout, so nothing can be charged."],
  ["Detailed analytics", "You get a total view count. Referral reports are not available."],
  ["Custom colors and fonts", "You can't change a template's colors or fonts yet."],
  ["Images and profile photos", "Portfolios are text-first for now."],
];

export default function FeaturesPage() {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <PageHero
        eyebrow="Features"
        title={
          <>
            Everything Folio does, <span className="ink">from resume to live link.</span>
          </>
        }
        lead="Folio reads the resume you already have, helps you shape it into a designed portfolio, and publishes it to a link you can share. This page lists exactly what works today."
      >
        <Link href="/signup" className={buttonClass.primary}>
          Build my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <Link href="/pricing" className={buttonClass.ghost}>
          See pricing
        </Link>
      </PageHero>

      {/* Jump links */}
      <nav aria-label="Feature sections" className="border-y border-border bg-surface/60">
        <ol className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8 [scrollbar-width:none]">
          {workflow.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-muted transition-colors hover:border-foreground hover:text-foreground"
              >
                <span className="text-xs text-accent">{item.step}</span> {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* ========================== WORKFLOW ========================== */}
      <div className="mx-auto max-w-7xl space-y-24 px-4 py-20 sm:px-6 sm:py-28 lg:space-y-32 lg:px-8">
        {workflow.map(({ id, step, label, title, body, points, Visual }, index) => (
          <section key={id} id={id} className="grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20" aria-labelledby={`${id}-title`}>
            <div className={cn("max-w-xl", index % 2 === 1 && "lg:order-last")}>
              <p className="flex items-center gap-2 text-sm font-medium text-accent">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-accent-muted text-xs">{step}</span>
                {label}
              </p>
              <h2 id={`${id}-title`} className={sectionTitleClass}>
                {title}
              </h2>
              <p className="mt-4 text-[17px] leading-8 text-muted">{body}</p>
              <ul className="mt-6 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15px] leading-7">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-muted text-accent">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <Reveal>
              <Visual />
            </Reveal>
          </section>
        ))}
      </div>

      {/* ========================== BUILT IN ========================== */}
      <section className="border-y border-border bg-surface/50 py-20 sm:py-28" aria-labelledby="built-in-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            id="built-in-title"
            eyebrow="Built in"
            title="The details that make it feel finished."
            lead="Small things you would otherwise have to set up yourself."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {builtIn.map(({ Icon, title, body }) => (
              <article key={title} className="spotlight lift rounded-2xl border border-border bg-surface p-6 sm:p-7">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-muted text-accent">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-muted">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== NOT YET =========================== */}
      <section className="py-20 sm:py-28" aria-labelledby="not-yet-title">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
          <SectionHeader
            id="not-yet-title"
            eyebrow="Straight answers"
            title="What Folio doesn't do yet."
            lead="We would rather tell you now than surprise you later. Anything marked as planned is not available today."
          />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {notYet.map(([title, body]) => (
              <li key={title} className="rounded-2xl border border-dashed border-border bg-background/60 p-5">
                <p className="flex items-center gap-2 font-semibold">
                  <Clock className="h-4 w-4 text-muted" aria-hidden /> {title}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Ready to see your resume as a portfolio?"
        lead="Upload it, review the draft, and publish when it feels right. It's free to start."
      />
    </main>
  );
}
