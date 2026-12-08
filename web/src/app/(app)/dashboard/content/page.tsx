"use client";

import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Check, Loader2, Plus, Trash2, X } from "lucide-react";
import { Card, ErrorState, LoadingState, NoPortfolio, PageHeader, buttonPrimary, buttonSecondary } from "@/components/dashboard-ui";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import { usePortfolio } from "@/lib/portfolio-context";
import { useTemplate } from "@/lib/use-templates";
import { safeHttpUrl } from "@/lib/portfolio-map";
import type { Education, Experience, PortfolioContent, Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { hasIntroErrors, validateIntro, type IntroErrors } from "@/lib/validation";

const newId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`);

const emptyLinks: PortfolioContent["socialLinks"] = { github: "", linkedin: "", twitter: "", website: "" };

const sections = [
  ["profile", "Profile"],
  ["links", "Links"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["skills", "Skills"],
] as const;

/* ---------- small form pieces ------------------------------------------- */

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
  error,
  hint,
  required = false,
  placeholder,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label} {required ? <span className="text-muted">(required)</span> : null}
      </label>
      {multiline ? (
        <textarea id={id} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={describedBy} className="field min-h-28 resize-y" />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className="field"
        />
      )}
      {error ? (
        <span id={`${id}-error`} className="text-sm text-error-text">
          {error}
        </span>
      ) : hint ? (
        <span id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

/** Stricter than safeHttpUrl, which browsers satisfy by percent-encoding spaces. A hint only; it never blocks saving. */
function looksLikeLink(value: string) {
  const url = safeHttpUrl(value);
  return Boolean(url) && !/\s/.test(value.trim()) && new URL(url as string).hostname.includes(".");
}

function UrlField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const invalid = value.trim() !== "" && !looksLikeLink(value);
  return <Field label={label} value={value} onChange={onChange} type="url" placeholder="https://" error={invalid ? "This doesn't look like a web address." : undefined} />;
}

/** Type and press Enter or comma to add; Backspace on an empty box removes the last tag. */
function TagInput({ label, tags, onChange, placeholder }: { label: string; tags: string[]; onChange: (tags: string[]) => void; placeholder?: string }) {
  const id = useId();
  const [text, setText] = useState("");
  const add = (raw: string) => {
    const next = raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .filter((item) => !tags.some((tag) => tag.toLowerCase() === item.toLowerCase()));
    if (next.length) onChange([...tags, ...next]);
    setText("");
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      add(text);
    } else if (event.key === "Backspace" && !text && tags.length) {
      onChange(tags.slice(0, -1));
    }
  };
  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-[10px] border border-[var(--input-border)] bg-[var(--input-bg)] px-2.5 py-1.5 transition-[border-color,box-shadow] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_22%,transparent)]">
        {tags.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-accent-muted py-0.5 pr-1 pl-2.5 text-sm text-accent">
            {tag}
            <button type="button" onClick={() => onChange(tags.filter((item) => item !== tag))} className="grid h-5 w-5 place-items-center rounded-full hover:bg-accent/15" aria-label={`Remove ${tag}`}>
              <X className="h-3 w-3" aria-hidden />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={text}
          placeholder={tags.length ? "" : placeholder}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => text.trim() && add(text)}
          className="min-w-32 flex-1 bg-transparent py-1 text-base outline-none"
          aria-describedby={`${id}-hint`}
        />
      </div>
      <span id={`${id}-hint`} className="text-xs text-muted">
        Press Enter or type a comma to add.
      </span>
    </div>
  );
}

function ItemCard({
  title,
  index,
  count,
  onMove,
  onRemove,
  children,
}: {
  title: string;
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="truncate text-sm font-semibold">{title}</p>
        <div className="flex shrink-0 gap-1">
          <button type="button" disabled={index === 0} onClick={() => onMove(index - 1)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface hover:text-foreground disabled:opacity-30" aria-label={`Move ${title} up`}>
            <ArrowUp className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" disabled={index === count - 1} onClick={() => onMove(index + 1)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface hover:text-foreground disabled:opacity-30" aria-label={`Move ${title} down`}>
            <ArrowDown className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" onClick={onRemove} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-error-bg hover:text-error-text" aria-label={`Remove ${title}`}>
            <Trash2 className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

function SectionCard({ id, title, description, children, action }: { id: string; title: string; description?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <Card id={id} className="scroll-mt-48 lg:scroll-mt-36">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          {description ? <p className="mt-0.5 text-sm text-muted">{description}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </Card>
  );
}

/* ---------- helpers ------------------------------------------------------ */

function move<T>(list: T[], from: number, to: number) {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function normalize(content: PortfolioContent): PortfolioContent {
  const trim = (value: string) => value.trim();
  return {
    ...content,
    personalInfo: {
      ...content.personalInfo,
      name: trim(content.personalInfo.name),
      headline: trim(content.personalInfo.headline),
      email: trim(content.personalInfo.email),
      phone: trim(content.personalInfo.phone),
      whatsapp: trim(content.personalInfo.whatsapp || ""),
      location: trim(content.personalInfo.location),
      summary: content.personalInfo.summary.trim(),
    },
    experience: content.experience.filter((item) => [item.role, item.company, item.period, item.description].some((value) => value.trim())),
    education: content.education.filter((item) => [item.degree, item.school, item.period].some((value) => value.trim())),
    projects: content.projects.filter((item) => [item.name, item.description, item.liveUrl, item.githubUrl].some((value) => value.trim()) || item.technologies.length > 0),
    skills: content.skills.map(trim).filter(Boolean),
    socialLinks: {
      github: trim(content.socialLinks.github),
      linkedin: trim(content.socialLinks.linkedin),
      twitter: trim(content.socialLinks.twitter),
      website: trim(content.socialLinks.website),
    },
  };
}

/* ---------- page --------------------------------------------------------- */

export default function ContentPage() {
  const { portfolio, setPortfolio, loading, error } = usePortfolio();
  const template = useTemplate(portfolio?.templateId);
  const [edited, setEdited] = useState<PortfolioContent | null>(null);
  const [errors, setErrors] = useState<IntroErrors>({});
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const dirty = edited !== null;

  // Warn before leaving the page with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) return <NoPortfolio />;

  const content: PortfolioContent = edited ?? {
    ...portfolio.content,
    // Older portfolios may be missing some link keys.
    socialLinks: { ...emptyLinks, ...portfolio.content.socialLinks },
  };
  const info = content.personalInfo;
  const change = (next: PortfolioContent) => {
    setEdited(next);
    setStatus(null);
  };
  const setInfo = (key: keyof typeof info, value: string) => {
    const next = { ...content, personalInfo: { ...info, [key]: value } };
    change(next);
    if (Object.keys(errors).length) setErrors(validateIntro(next.personalInfo));
  };
  const setLink = (key: keyof PortfolioContent["socialLinks"], value: string) => change({ ...content, socialLinks: { ...content.socialLinks, [key]: value } });
  const setExperience = (list: Experience[]) => change({ ...content, experience: list });
  const setProjects = (list: Project[]) => change({ ...content, projects: list });
  const setEducation = (list: Education[]) => change({ ...content, education: list });

  const save = async () => {
    const nextErrors = validateIntro(info);
    setErrors(nextErrors);
    if (hasIntroErrors(nextErrors)) {
      setStatus({ tone: "error", text: "Fix the highlighted fields in Profile, then save again." });
      document.getElementById("profile")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setSaving(true);
    try {
      const next = await api.updatePortfolio(portfolio.id, { content: normalize(content) });
      setPortfolio(next);
      setEdited(null);
      setStatus({ tone: "ok", text: "All changes saved." });
      window.setTimeout(() => setStatus((current) => (current?.tone === "ok" ? null : current)), 3000);
    } catch (err) {
      setStatus({ tone: "error", text: err instanceof ApiError ? err.message : "Save failed. Check your connection and try again." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Content" description="Everything on your portfolio. Changes are private until you save; the preview updates as you type." />

      <div className="sticky top-[117px] z-10 -mx-1 rounded-2xl border border-border bg-background/90 p-2 backdrop-blur lg:top-[73px]">
        <div className="flex items-center justify-between gap-2">
          <nav aria-label="Content sections" className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="inline-flex min-h-9 shrink-0 items-center rounded-lg px-3 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <span className={cn("hidden text-sm md:inline", status?.tone === "error" ? "text-error-text" : "text-muted")} aria-live="polite">
              {status ? status.text : dirty ? "Unsaved changes" : "All changes saved"}
            </span>
            {dirty ? (
              <button
                type="button"
                onClick={() => {
                  setEdited(null);
                  setErrors({});
                  setStatus(null);
                }}
                className="inline-flex min-h-9 items-center rounded-lg px-3 text-sm text-muted hover:bg-surface hover:text-foreground"
              >
                Discard
              </button>
            ) : null}
            <button type="button" disabled={!dirty || saving} onClick={() => void save()} className={cn(buttonPrimary, "min-h-9 px-4")}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Check className="h-4 w-4" aria-hidden />}
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </div>
      {status ? (
        <p
          className={cn("fixed inset-x-4 bottom-4 z-30 rounded-xl p-3.5 text-sm shadow-[var(--shadow-float)] md:hidden", status.tone === "ok" ? "bg-success-bg text-success-text" : "bg-error-bg text-error-text")}
          role={status.tone === "ok" ? "status" : "alert"}
        >
          {status.text}
        </p>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-6">
          <SectionCard id="profile" title="Profile" description="The introduction at the top of your page.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required value={info.name} onChange={(value) => setInfo("name", value)} error={errors.name} autoComplete="name" />
              <Field label="Headline" required value={info.headline} onChange={(value) => setInfo("headline", value)} error={errors.headline} hint="One line about what you do." />
              <Field label="Email" type="email" value={info.email} onChange={(value) => setInfo("email", value)} error={errors.email} autoComplete="email" />
              <Field label="Phone" type="tel" value={info.phone} onChange={(value) => setInfo("phone", value)} autoComplete="tel" hint="Optional. Used for WhatsApp when a separate WhatsApp number is blank." />
              <Field label="WhatsApp" type="tel" value={info.whatsapp || ""} onChange={(value) => setInfo("whatsapp", value)} autoComplete="tel" hint="Optional. Include the country code, like 91 for India." />
              <Field label="Location" value={info.location} onChange={(value) => setInfo("location", value)} />
              <div className="sm:col-span-2">
                <Field label="Summary" multiline value={info.summary} onChange={(value) => setInfo("summary", value)} hint="Two or three sentences in your own voice." />
              </div>
            </div>
          </SectionCard>

          <SectionCard id="links" title="Links" description="Where people can find more of your work.">
            <div className="grid gap-4 sm:grid-cols-2">
              <UrlField label="Website" value={content.socialLinks.website} onChange={(value) => setLink("website", value)} />
              <UrlField label="LinkedIn" value={content.socialLinks.linkedin} onChange={(value) => setLink("linkedin", value)} />
              <UrlField label="GitHub" value={content.socialLinks.github} onChange={(value) => setLink("github", value)} />
              <UrlField label="Twitter" value={content.socialLinks.twitter} onChange={(value) => setLink("twitter", value)} />
            </div>
          </SectionCard>

          <SectionCard
            id="experience"
            title="Experience"
            description="Roles in the order you want them shown."
            action={
              <button type="button" onClick={() => setExperience([...content.experience, { id: newId(), role: "", company: "", period: "", description: "" }])} className={cn(buttonSecondary, "min-h-9 px-3")}>
                <Plus className="h-4 w-4" aria-hidden /> Add role
              </button>
            }
          >
            {content.experience.length === 0 ? <p className="text-sm text-muted">No roles yet.</p> : null}
            <div className="space-y-3">
              {content.experience.map((item, index) => {
                const update = (patch: Partial<Experience>) => setExperience(content.experience.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));
                return (
                  <ItemCard
                    key={item.id}
                    title={item.role || item.company || `Role ${index + 1}`}
                    index={index}
                    count={content.experience.length}
                    onMove={(to) => setExperience(move(content.experience, index, to))}
                    onRemove={() => setExperience(content.experience.filter((_, i) => i !== index))}
                  >
                    <Field label="Role" value={item.role} onChange={(value) => update({ role: value })} />
                    <Field label="Company" value={item.company} onChange={(value) => update({ company: value })} />
                    <Field label="Dates" value={item.period} onChange={(value) => update({ period: value })} placeholder="2021 — Now" />
                    <div className="sm:col-span-2">
                      <Field label="What you did" multiline value={item.description} onChange={(value) => update({ description: value })} />
                    </div>
                  </ItemCard>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard
            id="projects"
            title="Projects"
            description="Your best work first. Projects without a name aren't shown."
            action={
              <button
                type="button"
                onClick={() => setProjects([...content.projects, { id: newId(), name: "", description: "", technologies: [], githubUrl: "", liveUrl: "", image: null }])}
                className={cn(buttonSecondary, "min-h-9 px-3")}
              >
                <Plus className="h-4 w-4" aria-hidden /> Add project
              </button>
            }
          >
            {content.projects.length === 0 ? <p className="text-sm text-muted">No projects yet.</p> : null}
            <div className="space-y-3">
              {content.projects.map((item, index) => {
                const update = (patch: Partial<Project>) => setProjects(content.projects.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));
                return (
                  <ItemCard
                    key={item.id}
                    title={item.name || `Project ${index + 1}`}
                    index={index}
                    count={content.projects.length}
                    onMove={(to) => setProjects(move(content.projects, index, to))}
                    onRemove={() => setProjects(content.projects.filter((_, i) => i !== index))}
                  >
                    <Field label="Name" value={item.name} onChange={(value) => update({ name: value })} />
                    <UrlField label="Live link" value={item.liveUrl} onChange={(value) => update({ liveUrl: value })} />
                    <div className="sm:col-span-2">
                      <Field label="Description" multiline value={item.description} onChange={(value) => update({ description: value })} />
                    </div>
                    <UrlField label="Source code link" value={item.githubUrl} onChange={(value) => update({ githubUrl: value })} />
                    <TagInput label="Tools used" tags={item.technologies || []} onChange={(tags) => update({ technologies: tags })} placeholder="React, Figma…" />
                  </ItemCard>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard
            id="education"
            title="Education"
            action={
              <button type="button" onClick={() => setEducation([...content.education, { id: newId(), school: "", degree: "", period: "" }])} className={cn(buttonSecondary, "min-h-9 px-3")}>
                <Plus className="h-4 w-4" aria-hidden /> Add education
              </button>
            }
          >
            {content.education.length === 0 ? <p className="text-sm text-muted">No education yet.</p> : null}
            <div className="space-y-3">
              {content.education.map((item, index) => {
                const update = (patch: Partial<Education>) => setEducation(content.education.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));
                return (
                  <ItemCard
                    key={item.id}
                    title={item.degree || item.school || `Education ${index + 1}`}
                    index={index}
                    count={content.education.length}
                    onMove={(to) => setEducation(move(content.education, index, to))}
                    onRemove={() => setEducation(content.education.filter((_, i) => i !== index))}
                  >
                    <Field label="Degree or course" value={item.degree} onChange={(value) => update({ degree: value })} />
                    <Field label="School" value={item.school} onChange={(value) => update({ school: value })} />
                    <Field label="Dates" value={item.period} onChange={(value) => update({ period: value })} placeholder="2014 — 2018" />
                  </ItemCard>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard id="skills" title="Skills" description="A short, honest list reads better than a long one.">
            <TagInput label="Skills" tags={content.skills} onChange={(tags) => change({ ...content, skills: tags })} placeholder="Add a skill" />
          </SectionCard>
        </div>

        <aside className="hidden xl:block" aria-label="Live preview">
          <div className="sticky top-36">
            <p className="mb-2 text-xs font-medium text-muted">Live preview</p>
            <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-float)]">
              <ScaledPreview className="h-[560px]">
                <PortfolioRenderer portfolio={{ ...portfolio, content }} template={template} compact idPrefix="editor-" />
              </ScaledPreview>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
