import Link from "next/link";
import { ArrowRight, Eye, Lock, Moon, Repeat, X } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { groupLabels, templateCategories, type TemplateGroup } from "@/lib/template-catalog";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { UseTemplateLink } from "@/components/marketing/use-template-link";
import { findPersona, samplePersonas, toSamplePortfolio } from "@/components/marketing/sample-data";
import { loadTemplates } from "@/components/marketing/template-catalog";
import { CtaBand, PageHero } from "@/components/marketing/sections";
import { TemplateCardWash } from "@/components/graphics";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Portfolio templates",
  description:
    "Portfolio templates in technical and non-technical categories, from developer and data science to design, education, healthcare, and law. Free designs can be published today.",
  path: "/templates",
});

type Filters = { group?: TemplateGroup; category?: string; free?: boolean; as?: string };

const slug = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function hrefFor(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.group) params.set("group", filters.group);
  if (filters.group && filters.category) params.set("category", filters.category);
  if (filters.free) params.set("free", "1");
  if (filters.as) params.set("as", filters.as);
  const query = params.toString();
  return query ? `/templates?${query}` : "/templates";
}


export default async function TemplatesPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const group: TemplateGroup | undefined = params.group === "technical" || params.group === "non-technical" ? params.group : undefined;
  const categories = group ? templateCategories[group] : [];
  const category = group ? categories.find((item) => slug(item) === params.category) : undefined;
  const freeOnly = params.free === "1";
  const chosen = findPersona(params.as) && samplePersonas.some((persona) => persona.id === params.as) ? findPersona(params.as) : undefined;
  const current: Filters = { group, category: category ? slug(category) : undefined, free: freeOnly, as: chosen?.id };

  const all = await loadTemplates();
  const count = (g?: TemplateGroup) => all.filter((template) => !g || template.groups.includes(g)).length;
  const templates = all.filter(
    (template) => (!group || template.groups.includes(group)) && (!category || template.category === category) && (!freeOnly || !template.premium),
  );
  const filtered = Boolean(group || freeOnly);
  const freeCount = all.filter((template) => !template.premium).length;
  const notes = [
    { Icon: Repeat, title: "Switch anytime", body: "Change templates from your dashboard. Your content stays exactly as it is." },
    { Icon: Moon, title: "A look of its own", body: "Each template keeps its colors whether visitors use light or dark mode." },
    { Icon: Lock, title: `${freeCount} free to publish`, body: "Studio templates can be previewed with your own resume today; publishing them is planned for Studio." },
  ];

  return (
    <main id="main-content" className="relative overflow-x-clip">
      <PageHero
        eyebrow="Templates"
        title={
          <>
            {all.length} templates. <span className="ink">Your content in every one.</span>
          </>
        }
        lead={`Technical and non-technical designs, each shown with a fictional sample person who fits it. ${freeCount} are free to publish, and the Studio designs can be previewed today.`}
      />

      <section aria-label="Template gallery" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="@container space-y-4 border-b border-border pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Template groups" className="seg">
              <Link href={hrefFor({ ...current, group: undefined, category: undefined })} scroll={false} aria-current={!group ? "true" : undefined} className="seg-link">
                All <span className="ml-1.5 opacity-60">{count()}</span>
              </Link>
              {(["technical", "non-technical"] as const).map((item) => (
                <Link key={item} href={hrefFor({ ...current, group: item, category: undefined })} scroll={false} aria-current={group === item ? "true" : undefined} className="seg-link">
                  {groupLabels[item]} <span className="ml-1.5 opacity-60">{count(item)}</span>
                </Link>
              ))}
            </nav>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={hrefFor({ ...current, free: !freeOnly })}
                scroll={false}
                aria-current={freeOnly ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                  freeOnly ? "border-foreground bg-foreground text-background" : "border-border text-muted hover:text-foreground",
                )}
              >
                <span aria-hidden className={cn("h-2 w-2 rounded-full", freeOnly ? "bg-emerald-400" : "bg-border")} />
                Free only
                <span className="sr-only">{freeOnly ? " (on)" : " (off)"}</span>
              </Link>
            </div>
          </div>

          {group ? (
            <nav aria-label={`${groupLabels[group]} categories`} className="flex flex-wrap gap-2">
              <Link
                href={hrefFor({ ...current, category: undefined })}
                scroll={false}
                aria-current={!category ? "true" : undefined}
                className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted transition-colors hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground"
              >
                All {groupLabels[group].toLowerCase()}
              </Link>
              {categories.map((item) => (
                <Link
                  key={item}
                  href={hrefFor({ ...current, category: slug(item) })}
                  scroll={false}
                  aria-current={category === item ? "true" : undefined}
                  className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted transition-colors hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground"
                >
                  {item}
                </Link>
              ))}
            </nav>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className="text-sm text-muted">Preview as</span>
              <nav aria-label="Preview as" className="seg">
                <Link href={hrefFor({ ...current, as: undefined })} scroll={false} aria-current={!chosen ? "true" : undefined} className="seg-link">
                  Best match
                </Link>
                {samplePersonas.map((persona) => (
                  <Link key={persona.id} href={hrefFor({ ...current, as: persona.id })} scroll={false} aria-current={chosen?.id === persona.id ? "true" : undefined} className="seg-link">
                    {persona.profession}
                  </Link>
                ))}
              </nav>
            </div>
            <p className="text-sm text-muted" aria-live="polite">
              Showing {templates.length} of {all.length}
              {filtered ? (
                <>
                  {" · "}
                  <Link href={hrefFor({ as: chosen?.id })} scroll={false} className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                    <X className="h-3.5 w-3.5" aria-hidden /> Clear filters
                  </Link>
                </>
              ) : null}
            </p>
          </div>
        </div>

        {templates.length > 0 ? (
          <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {templates.map((template) => {
              const persona = chosen ?? template.persona;
              const previewHref = `/templates/${template.id}${chosen ? `?as=${chosen.id}` : ""}`;
              return (
                <li key={template.id}>
                  <article aria-labelledby={`tpl-${template.id}`} className="flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-border bg-surface shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-float)]">
                    {/* Plain container + stretched link: the preview holds real links, and links can't nest. */}
                    <div className="tpl-card tpl-stage group relative border-b border-border p-3 sm:p-4" style={{ ["--tpl-accent" as string]: template.accent }}>
                      <TemplateCardWash accent={template.accent} />
                      <div className="tpl-frame relative z-[1] overflow-hidden rounded-xl border border-border/80 shadow-[var(--shadow-float)]">
                        <ScaledPreview className="h-[220px] sm:h-[250px]">
                          <PortfolioRenderer portfolio={toSamplePortfolio(persona, template.id)} template={template} compact idPrefix={`g-${template.id}-`} />
                        </ScaledPreview>
                      </div>
                      <span
                        aria-hidden
                        className="absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100"
                      >
                        <Eye className="h-3.5 w-3.5" /> Full preview
                      </span>
                      <Link href={previewHref} aria-label={`Open a full preview of ${template.name}`} className="absolute inset-0 z-10" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h2 id={`tpl-${template.id}`} className="font-display text-xl font-semibold tracking-tight">
                          {template.name}
                        </h2>
                        <span
                          className={
                            template.premium
                              ? "shrink-0 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted"
                              : "shrink-0 rounded-full bg-success-bg px-2.5 py-0.5 text-xs font-medium text-success-text"
                          }
                        >
                          {template.premium ? "Studio" : "Free"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted">
                        {template.groups.length > 1 ? "Technical & non-technical" : groupLabels[template.groups[0]]} · {template.category}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-muted">{template.description}</p>
                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        <UseTemplateLink
                          templateId={template.id}
                          className="btn-primary inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-foreground px-4 text-sm font-semibold text-background"
                        >
                          {template.premium ? "Preview with my resume" : "Use this template"} <ArrowRight className="h-4 w-4" aria-hidden />
                        </UseTemplateLink>
                        <Link href={previewHref} className="btn-ghost inline-flex min-h-10 items-center rounded-lg border border-border px-4 text-sm font-medium">
                          Preview
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="font-semibold">No templates match these filters.</p>
            <Link href={hrefFor({ as: chosen?.id })} className="mt-3 inline-flex font-medium text-accent hover:underline">
              Show all templates
            </Link>
          </div>
        )}

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {notes.map(({ Icon, title, body }) => (
            <li key={title} className="flex gap-4 rounded-2xl border border-dashed border-border p-5">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="mt-1 block text-sm leading-6 text-muted">{body}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Pick a look. Bring your resume."
        lead="Start with any free template, and switch designs whenever you like."
        secondary={{ href: "/examples", label: "See examples" }}
      />
    </main>
  );
}
