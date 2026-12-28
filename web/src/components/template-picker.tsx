"use client";

import { useId, useMemo, useState } from "react";
import { Check, Lock, Sparkles } from "lucide-react";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { groupLabels, templateCategories, type CatalogTemplate, type TemplateGroup } from "@/lib/template-catalog";
import type { PortfolioContent } from "@/lib/types";
import { recommendTemplates } from "@/lib/use-templates";
import { TemplateCardWash } from "@/components/graphics";
import { cn } from "@/lib/utils";

type Tab = "recommended" | TemplateGroup | "all";

/**
 * Pick a template, previewed with the user's own content. Built on native
 * radio inputs, so arrow keys move between templates.
 */
export function TemplatePicker({
  templates: allTemplates,
  selected,
  onSelect,
  content,
  profession,
  disabledIds = [],
  currentId,
}: {
  templates: CatalogTemplate[];
  selected: string;
  onSelect: (id: string) => void;
  content: PortfolioContent;
  profession?: string;
  disabledIds?: string[];
  /** The template the portfolio uses now, tagged "In use" while comparing others. */
  currentId?: string;
}) {
  const name = useId();
  const [tab, setTab] = useState<Tab>("recommended");
  const [category, setCategory] = useState<string>("");
  const [freeOnly, setFreeOnly] = useState(false);

  // Hidden templates stay in the list (so existing portfolios render) but can't be chosen.
  const templates = useMemo(() => allTemplates.filter((template) => !template.hidden), [allTemplates]);
  const recommended = useMemo(() => recommendTemplates(templates, profession), [templates, profession]);
  const visible = useMemo(() => {
    let list = tab === "recommended" ? recommended : tab === "all" ? templates : templates.filter((template) => template.groups.includes(tab));
    if (tab !== "recommended" && tab !== "all" && category) list = list.filter((template) => template.category === category);
    if (freeOnly) list = list.filter((template) => !template.premium);
    return list;
  }, [tab, category, freeOnly, templates, recommended]);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "recommended", label: "Recommended", count: recommended.length },
    { id: "technical", label: groupLabels.technical, count: templates.filter((template) => template.groups.includes("technical")).length },
    { id: "non-technical", label: groupLabels["non-technical"], count: templates.filter((template) => template.groups.includes("non-technical")).length },
    { id: "all", label: "All", count: templates.length },
  ];
  const categories = tab === "technical" || tab === "non-technical" ? templateCategories[tab].filter((item) => templates.some((template) => template.category === item && template.groups.includes(tab))) : [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Template groups" className="flex flex-wrap gap-1 rounded-xl border border-border bg-surface p-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              onClick={() => {
                setTab(item.id);
                setCategory("");
              }}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors",
                tab === item.id ? "bg-foreground text-background" : "text-muted hover:text-foreground",
              )}
            >
              {item.id === "recommended" ? <Sparkles className="h-3.5 w-3.5" aria-hidden /> : null}
              {item.label}
              <span className="opacity-60">{item.count}</span>
            </button>
          ))}
        </div>
        <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={freeOnly} onChange={(event) => setFreeOnly(event.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
          Free only
        </label>
      </div>

      {categories.length > 0 ? (
        <div role="group" className="mt-3 flex flex-wrap gap-2" aria-label="Categories">
          {["", ...categories].map((item) => (
            <button
              key={item || "all"}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition-colors",
                category === item ? "border-foreground text-foreground" : "border-border text-muted hover:text-foreground",
              )}
            >
              {item || "All categories"}
            </button>
          ))}
        </div>
      ) : null}

      {tab === "recommended" && profession ? (
        <p className="mt-3 text-sm text-muted">
          Picked for <span className="font-medium text-foreground">{profession}</span>. Browse the other tabs to see everything.
        </p>
      ) : null}

      <fieldset className="mt-5">
        <legend className="sr-only">Template</legend>
        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">No templates match. Try another tab or turn off Free only.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((template) => {
              const isSelected = selected === template.id;
              const disabled = disabledIds.includes(template.id);
              return (
                <label
                  key={template.id}
                  className={cn(
                    "group relative block cursor-pointer overflow-hidden rounded-[1.3rem] border bg-surface shadow-[var(--shadow-card)] transition-[box-shadow,border-color,transform] duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent)]",
                    isSelected ? "border-accent shadow-[var(--shadow-float)] ring-2 ring-accent" : "border-border hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]",
                    disabled && "cursor-not-allowed opacity-60",
                  )}
                >
                  <input
                    type="radio"
                    name={name}
                    value={template.id}
                    checked={isSelected}
                    disabled={disabled}
                    onChange={() => onSelect(template.id)}
                    className="sr-only"
                  />
                  <div className="tpl-stage relative border-b border-border p-2.5" style={{ ["--tpl-accent" as string]: template.accent }}>
                    <TemplateCardWash accent={template.accent} />
                    <div className="relative z-[1] overflow-hidden rounded-xl border border-border/80 shadow-[var(--shadow-card)]">
                      <ScaledPreview className="h-[190px] sm:h-[210px]">
                        <PortfolioRenderer portfolio={{ templateId: template.id, profession, content }} template={template} compact idPrefix={`pick-${template.id}-`} />
                      </ScaledPreview>
                    </div>
                    {template.id === currentId ? (
                      <span className="absolute top-4 left-4 rounded-full bg-foreground px-2.5 py-1 text-[11px] font-semibold text-background shadow-md">In use</span>
                    ) : null}
                    {isSelected ? (
                      <span className="absolute top-4 right-4 grid h-7 w-7 place-items-center rounded-full bg-accent text-background shadow-md" aria-hidden>
                        <Check className="h-4 w-4" />
                      </span>
                    ) : null}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold">{template.name}</span>
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                          template.premium ? "border border-border text-muted" : "bg-success-bg text-success-text",
                        )}
                      >
                        {template.premium ? <Lock className="h-3 w-3" aria-hidden /> : null}
                        {template.premium ? "Studio" : "Free"}
                      </span>
                    </div>
                    <span className="mt-0.5 block text-xs text-muted">{template.category}</span>
                    <span className="mt-2 line-clamp-2 block text-sm leading-6 text-muted">{template.description}</span>
                  </div>
                </label>
              );
            })}
          </div>
        )}
      </fieldset>
    </div>
  );
}
