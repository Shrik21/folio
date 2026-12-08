import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatGuideDate, guides, readingMinutes } from "@/content/guides";
import { pageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/marketing/motion";
import { CtaBand, PageHero } from "@/components/marketing/sections";

export const metadata = pageMetadata({
  title: "Guides",
  description: "Practical notes on turning a resume into a portfolio for developers, designers, and freelancers.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <PageHero
        eyebrow="Guides"
        title={
          <>
            Practical advice for a portfolio <span className="ink">people actually read.</span>
          </>
        }
        lead="Short, original articles about turning your experience into a public page, written for Folio as it works today."
      />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8" aria-label="All guides">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {guides.map((guide, index) => (
            <li key={guide.slug}>
              <Reveal delay={(index % 2) * 90} className="h-full">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="spotlight lift group flex h-full flex-col rounded-2xl border border-border bg-surface p-7 sm:p-8"
                >
                  <span className="flex items-center justify-between gap-3 text-sm text-muted">
                    <span className="font-medium text-accent">Guide {String(index + 1).padStart(2, "0")}</span>
                    <span>{readingMinutes(guide.body)} min read</span>
                  </span>
                  <span className="mt-5 flex items-start justify-between gap-4">
                    <span className="font-display text-2xl font-semibold tracking-tight text-balance">{guide.title}</span>
                    <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors group-hover:border-foreground group-hover:text-foreground">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </span>
                  <span className="mt-3 text-[15px] leading-7 text-muted">{guide.description}</span>
                  <span className="mt-auto pt-6 text-xs text-muted">
                    Updated <time dateTime={guide.dateModified}>{formatGuideDate(guide.dateModified)}</time>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Ready to build yours?" lead="Import your resume and review your first draft in a few short steps. It's free to start." />
    </main>
  );
}
