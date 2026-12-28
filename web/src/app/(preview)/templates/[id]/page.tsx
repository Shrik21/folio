import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { StudioUpgrade } from "@/components/studio-upgrade";
import { UseTemplateLink } from "@/components/marketing/use-template-link";
import { findPersona, samplePersonas, toSamplePortfolio } from "@/components/marketing/sample-data";
import { loadTemplates } from "@/components/marketing/template-catalog";
import { pageMetadata } from "@/lib/metadata";
import { canPublishTemplate } from "@/lib/studio-entitlement";
import "@/components/marketing/marketing.css";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ as?: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const template = (await loadTemplates()).find((item) => item.id === id);
  if (!template) return pageMetadata({ title: "Template not found", path: `/templates/${id}`, index: false });
  // Sample people should not be indexed as if they were real portfolios.
  return pageMetadata({ title: `${template.name} template preview`, description: template.description, path: `/templates/${id}`, index: false });
}

export default async function TemplatePreviewPage({ params, searchParams }: Props) {
  const [{ id }, { as }] = await Promise.all([params, searchParams]);
  const template = (await loadTemplates()).find((item) => item.id === id);
  if (!template) notFound();
  const chosen = samplePersonas.find((item) => item.id === as);
  const persona = chosen ?? findPersona(as) ?? template.persona;

  return (
    <>
      {/* Pinned on larger screens; on phones it scrolls away so the template gets the whole screen. */}
      <header className="z-50 border-b border-border bg-background/85 backdrop-blur-xl backdrop-saturate-150 sm:sticky sm:top-0">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Link
              href="/templates"
              className="group inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All templates
            </Link>
            <span className="hidden h-5 w-px bg-border sm:block" aria-hidden />
            <p className="flex min-w-0 items-center gap-2 text-sm">
              <span className="truncate font-semibold">{template.name}</span>
              <span
                className={
                  template.premium
                    ? "shrink-0 rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-muted"
                    : "shrink-0 rounded-full bg-success-bg px-2 py-0.5 text-[11px] font-medium text-success-text"
                }
              >
                {template.premium ? "Studio preview" : "Free to publish"}
              </span>
            </p>
          </div>
          <UseTemplateLink
            templateId={template.id}
            className="btn-primary inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background sm:w-auto"
          >
            {template.premium ? "Preview with my resume" : "Use this template"} <ArrowRight className="h-4 w-4" aria-hidden />
          </UseTemplateLink>
        </div>
        <div className="@container mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <nav aria-label="Preview as" className="seg">
            <Link href={`/templates/${template.id}`} scroll={false} aria-current={!chosen ? "true" : undefined} className="seg-link">
              Best match
            </Link>
            {samplePersonas.map((item) => (
              <Link
                key={item.id}
                href={`/templates/${template.id}?as=${item.id}`}
                scroll={false}
                aria-current={chosen?.id === item.id ? "true" : undefined}
                className="seg-link"
              >
                {item.profession}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-muted">Sample content. {persona.name} is a fictional person; your details replace theirs.</p>
        </div>
      </header>
      <main id="main-content">
        {template.premium && !canPublishTemplate(template).allowed ? (
          <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
            <StudioUpgrade templateName={template.name} />
          </div>
        ) : null}
        <PortfolioRenderer portfolio={toSamplePortfolio(persona, template.id)} template={template} />
      </main>
    </>
  );
}
