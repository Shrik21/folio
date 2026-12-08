"use client";

import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Plus, Trash2 } from "lucide-react";
import type { Education, Experience, PortfolioContent, Project } from "@/lib/types";
import { hasIntroErrors, validateIntro } from "@/lib/validation";
import { cn } from "@/lib/utils";

const steps = [
  { id: "basics", title: "The basics", hint: "Your name and what you do. This sits at the top of your page." },
  { id: "about", title: "About you", hint: "A few sentences in your own words. Everyday language is perfect." },
  { id: "work", title: "Work", hint: "A job, a business you run, a season on a farm, or clients you have helped." },
  { id: "showcase", title: "Things you're proud of", hint: "A project, a product, a video, a harvest, a shop — anything you want to show." },
  { id: "skills", title: "What you're good at", hint: "Cooking, teaching, bookkeeping, design, a language. Add one at a time." },
  { id: "education", title: "Learning", hint: "School, a course, or training. Skip this if it doesn't apply." },
  { id: "contact", title: "How people reach you", hint: "WhatsApp and email become buttons. Leave a field blank and that button stays hidden." },
] as const;

const newId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`);

function Field({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  required,
  type = "text",
  multiline = false,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string;
  required?: boolean;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label} {required ? <span className="text-muted">(required)</span> : null}
      </label>
      {multiline ? (
        <textarea id={id} className="field min-h-32 resize-y" value={value} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input id={id} type={type} autoComplete={autoComplete} className="field" value={value} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} onChange={(event) => onChange(event.target.value)} />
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

export function PortfolioBuilder({
  content,
  onChange,
  onDone,
}: {
  content: PortfolioContent;
  onChange: (content: PortfolioContent) => void;
  onDone: () => void;
}) {
  const [step, setStep] = useState(0);
  const [skill, setSkill] = useState("");
  const [touched, setTouched] = useState(false);
  const current = steps[step];
  const info = content.personalInfo;
  const errors = touched ? validateIntro(info) : {};

  const setInfo = (key: keyof PortfolioContent["personalInfo"], value: string) => {
    onChange({ ...content, personalInfo: { ...info, [key]: value } });
  };

  const goNext = () => {
    if (step === 0) {
      setTouched(true);
      if (hasIntroErrors(validateIntro(info))) return;
    }
    if (step === steps.length - 1) {
      setTouched(true);
      if (hasIntroErrors(validateIntro(info))) {
        setStep(0);
        return;
      }
      onDone();
      return;
    }
    setStep((value) => value + 1);
  };

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
      <ol className="flex flex-wrap gap-2" aria-label="Sections">
        {steps.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setStep(index)}
              aria-current={index === step ? "step" : undefined}
              className={cn(
                "min-h-9 rounded-full px-3 text-xs font-medium",
                index === step ? "bg-foreground text-background" : "bg-background text-muted hover:text-foreground",
              )}
            >
              {index + 1}. {item.title}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <h2 className="font-display text-2xl font-semibold tracking-tight">{current.title}</h2>
        <p className="mt-1 text-sm leading-6 text-muted">{current.hint}</p>
      </div>

      <div className="mt-6 grid gap-5">
        {current.id === "basics" ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Full name" required autoComplete="name" value={info.name} onChange={(value) => setInfo("name", value)} error={errors.name} />
            <Field id="headline" label="What you do" required value={info.headline} onChange={(value) => setInfo("headline", value)} error={errors.headline} hint="One line, like “Rice farmer in Pune” or “Product designer”." />
            <Field id="location" label="Location" autoComplete="address-level2" value={info.location} onChange={(value) => setInfo("location", value)} />
            <Field id="phone" label="Phone" type="tel" autoComplete="tel" value={info.phone} onChange={(value) => setInfo("phone", value)} hint="Optional. Also used for WhatsApp if you don't add a separate number." />
          </div>
        ) : null}

        {current.id === "about" ? (
          <Field id="summary" label="A little about you" multiline value={info.summary} onChange={(value) => setInfo("summary", value)} hint="Who you help, and what you want visitors to remember." />
        ) : null}

        {current.id === "work" ? (
          <EntryList
            empty="No roles yet. Add one, or skip this section."
            addLabel="Add a role"
            onAdd={() => onChange({ ...content, experience: [...content.experience, { id: newId(), role: "", company: "", period: "", description: "" }] })}
            items={content.experience}
            onRemove={(id) => onChange({ ...content, experience: content.experience.filter((item) => item.id !== id) })}
            render={(item) => (
              <RoleFields item={item} onChange={(next) => onChange({ ...content, experience: content.experience.map((row) => (row.id === item.id ? next : row)) })} />
            )}
          />
        ) : null}

        {current.id === "showcase" ? (
          <EntryList
            empty="Nothing here yet. Add something you're proud of, or skip it."
            addLabel="Add an item"
            onAdd={() => onChange({ ...content, projects: [...content.projects, { id: newId(), name: "", description: "", technologies: [], githubUrl: "", liveUrl: "", image: null }] })}
            items={content.projects}
            onRemove={(id) => onChange({ ...content, projects: content.projects.filter((item) => item.id !== id) })}
            render={(item) => (
              <ProjectFields item={item} onChange={(next) => onChange({ ...content, projects: content.projects.map((row) => (row.id === item.id ? next : row)) })} />
            )}
          />
        ) : null}

        {current.id === "skills" ? (
          <div>
            <div className="flex gap-2">
              <input
                id="skill"
                className="field"
                value={skill}
                placeholder="Add a skill"
                aria-label="Skill"
                onChange={(event) => setSkill(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  const next = skill.trim();
                  if (!next || content.skills.includes(next)) return;
                  onChange({ ...content, skills: [...content.skills, next] });
                  setSkill("");
                }}
              />
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-border px-4 text-sm font-medium"
                onClick={() => {
                  const next = skill.trim();
                  if (!next || content.skills.includes(next)) return;
                  onChange({ ...content, skills: [...content.skills, next] });
                  setSkill("");
                }}
              >
                <Plus className="h-4 w-4" aria-hidden /> Add
              </button>
            </div>
            {content.skills.length === 0 ? <p className="mt-3 text-sm text-muted">No skills yet.</p> : null}
            <ul className="mt-3 flex flex-wrap gap-2">
              {content.skills.map((item) => (
                <li key={item}>
                  <button type="button" className="inline-flex min-h-9 items-center gap-1 rounded-full bg-background px-3 text-sm" onClick={() => onChange({ ...content, skills: content.skills.filter((skillItem) => skillItem !== item) })}>
                    {item}
                    <span className="sr-only">Remove {item}</span>
                    <Trash2 className="h-3.5 w-3.5 text-muted" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {current.id === "education" ? (
          <EntryList
            empty="No education yet. Add a school or course, or skip this."
            addLabel="Add education"
            onAdd={() => onChange({ ...content, education: [...content.education, { id: newId(), school: "", degree: "", period: "" }] })}
            items={content.education}
            onRemove={(id) => onChange({ ...content, education: content.education.filter((item) => item.id !== id) })}
            render={(item) => (
              <EducationFields item={item} onChange={(next) => onChange({ ...content, education: content.education.map((row) => (row.id === item.id ? next : row)) })} />
            )}
          />
        ) : null}

        {current.id === "contact" ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="email" label="Email" type="email" autoComplete="email" value={info.email} onChange={(value) => setInfo("email", value)} error={errors.email} hint="Shows an Email button." />
            <Field id="whatsapp" label="WhatsApp number" type="tel" autoComplete="tel" value={info.whatsapp || ""} onChange={(value) => setInfo("whatsapp", value)} hint="Include the country code, like 91 for India. If you leave this blank, your phone number is used." />
            <Field id="website" label="Website" type="url" value={content.socialLinks.website} onChange={(value) => onChange({ ...content, socialLinks: { ...content.socialLinks, website: value } })} hint="Optional." />
            <Field id="linkedin" label="LinkedIn" type="url" value={content.socialLinks.linkedin} onChange={(value) => onChange({ ...content, socialLinks: { ...content.socialLinks, linkedin: value } })} />
            <Field id="social" label="Other social profile" type="url" value={content.socialLinks.twitter} onChange={(value) => onChange({ ...content, socialLinks: { ...content.socialLinks, twitter: value } })} hint="Instagram, X, YouTube, or any public profile." />
            <Field id="github" label="GitHub" type="url" value={content.socialLinks.github} onChange={(value) => onChange({ ...content, socialLinks: { ...content.socialLinks, github: value } })} hint="Optional. Useful for developers." />
          </div>
        ) : null}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted disabled:opacity-40">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back
        </button>
        <button type="button" onClick={goNext} className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background">
          {step === steps.length - 1 ? "Continue to direction" : "Next section"} <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

function EntryList<T extends { id: string }>({
  items,
  empty,
  addLabel,
  onAdd,
  onRemove,
  render,
}: {
  items: T[];
  empty: string;
  addLabel: string;
  onAdd: () => void;
  onRemove: (id: string) => void;
  render: (item: T) => ReactNode;
}) {
  return (
    <div className="grid gap-4">
      {items.length === 0 ? <p className="text-sm text-muted">{empty}</p> : null}
      {items.map((item) => (
        <div key={item.id} className="grid gap-4 rounded-2xl border border-border bg-background p-4">
          {render(item)}
          <button type="button" onClick={() => onRemove(item.id)} className="inline-flex min-h-9 w-fit items-center gap-1.5 text-sm text-muted hover:text-error-text">
            <Trash2 className="h-4 w-4" aria-hidden /> Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={onAdd} className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-xl border border-border px-4 text-sm font-medium">
        <Plus className="h-4 w-4" aria-hidden /> {addLabel}
      </button>
    </div>
  );
}

function RoleFields({ item, onChange }: { item: Experience; onChange: (item: Experience) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id={`role-${item.id}`} label="Role" value={item.role} onChange={(value) => onChange({ ...item, role: value })} hint="Job title, or what you do." />
      <Field id={`company-${item.id}`} label="Place" value={item.company} onChange={(value) => onChange({ ...item, company: value })} hint="Company, farm, shop, or client." />
      <Field id={`period-${item.id}`} label="When" value={item.period} onChange={(value) => onChange({ ...item, period: value })} hint="For example, 2022 — Now." />
      <div className="sm:col-span-2">
        <Field id={`role-about-${item.id}`} label="What you did" multiline value={item.description} onChange={(value) => onChange({ ...item, description: value })} />
      </div>
    </div>
  );
}

function ProjectFields({ item, onChange }: { item: Project; onChange: (item: Project) => void }) {
  return (
    <div className="grid gap-4">
      <Field id={`project-${item.id}`} label="Name" value={item.name} onChange={(value) => onChange({ ...item, name: value })} />
      <Field id={`project-about-${item.id}`} label="Description" multiline value={item.description} onChange={(value) => onChange({ ...item, description: value })} />
      <Field id={`project-link-${item.id}`} label="Link" type="url" value={item.liveUrl} onChange={(value) => onChange({ ...item, liveUrl: value })} hint="Optional website, shop, or video." />
    </div>
  );
}

function EducationFields({ item, onChange }: { item: Education; onChange: (item: Education) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id={`school-${item.id}`} label="School or course" value={item.school} onChange={(value) => onChange({ ...item, school: value })} />
      <Field id={`degree-${item.id}`} label="What you studied" value={item.degree} onChange={(value) => onChange({ ...item, degree: value })} />
      <Field id={`edu-period-${item.id}`} label="When" value={item.period} onChange={(value) => onChange({ ...item, period: value })} />
    </div>
  );
}
