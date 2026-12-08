import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { formatGuideDate, getGuide, guides, readingMinutes } from "@/content/guides";
import { pageMetadata } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import { absoluteUrl } from "@/lib/utils";
import { CtaBand, enterDelay } from "@/components/marketing/sections";

export async function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return pageMetadata({ title: "Guide not found", path: `/guides/${slug}`, index: false });
  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${slug}` });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const url = absoluteUrl(`/guides/${guide.slug}`);
  const related = guides.filter((item) => item.slug !== guide.slug);
  return (
    <main id="main-content" className="relative overflow-x-clip">
      <JsonLd data={articleSchema({ title: guide.title, description: guide.description, url, datePublished: guide.datePublished, dateModified: guide.dateModified })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: absoluteUrl("/") }, { name: "Guides", url: absoluteUrl("/guides") }, { name: guide.title, url }])} />

      <article>
        <header className="relative isolate">
          <div className="hero-bg" aria-hidden />
          <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16">
            <nav aria-label="Breadcrumb">
              <Link
                href="/guides"
                className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All guides
              </Link>
            </nav>
            <h1 className="enter mt-6 font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
              {guide.title}
            </h1>
            <p className="enter mt-5 text-lg leading-8 text-muted" style={enterDelay(80)}>
              {guide.description}
            </p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span>
                Updated <time dateTime={guide.dateModified}>{formatGuideDate(guide.dateModified)}</time>
              </span>
              <span aria-hidden>·</span>
              <span>{readingMinutes(guide.body)} min read</span>
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl border-t border-border px-4 pt-10 pb-20 sm:px-6">
          <div className="prose-guide">
            {guide.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <section className="border-t border-border bg-surface/50 py-16 sm:py-20" aria-labelledby="related-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-title" className="font-display text-2xl font-semibold tracking-tight">
            Keep reading
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/guides/${item.slug}`}
                  className="spotlight lift group flex h-full flex-col rounded-2xl border border-border bg-surface p-6"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-semibold tracking-tight">{item.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" aria-hidden />
                  </span>
                  <span className="mt-2 text-sm leading-6 text-muted">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-20 sm:pt-28">
        <CtaBand title="Put this into practice." lead="Import your resume and review your first draft in a few short steps. It's free to start." />
      </div>
    </main>
  );
}
