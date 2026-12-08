"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowRight, FileText } from "lucide-react";
import { OnboardingShell } from "@/components/onboarding-shell";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { readDraft, saveDraft } from "@/lib/onboarding-draft";
import { friendlyWarning } from "@/lib/onboarding-warnings";
import { blankContent } from "@/lib/types";
import { useTemplate } from "@/lib/use-templates";
import { hasIntroErrors, validateIntro } from "@/lib/validation";

type Field = "name" | "headline" | "email" | "location";

export default function DetailsPage() {
  const router = useRouter();
  const draft = useMemo(() => readDraft(), []);
  const template = useTemplate(draft.templateId);
  const original = { ...blankContent().personalInfo, ...draft.content?.personalInfo };
  const [personal, setPersonal] = useState(original);
  const [errors, setErrors] = useState(validateIntro(original));
  const [touched, setTouched] = useState(false);
  const content = { ...blankContent(), ...draft.content, personalInfo: personal };
  const found = [
    [content.experience.length, "role"],
    [content.projects.length, "project"],
    [content.skills.length, "skill"],
    [content.education.length, "education entry", "education entries"],
  ].filter(([count]) => Number(count) > 0) as [number, string, string?][];
  const warnings = (draft.warnings || []).map(friendlyWarning);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    const nextErrors = validateIntro(personal);
    setErrors(nextErrors);
    if (hasIntroErrors(nextErrors)) return;
    saveDraft({ content: { ...blankContent(), ...draft.content, personalInfo: { ...personal, name: personal.name.trim(), headline: personal.headline.trim() } } });
    router.push("/onboarding/profession");
  };

  const update = (id: keyof typeof personal, value: string) => {
    const next = { ...personal, [id]: value };
    setPersonal(next);
    if (touched) setErrors(validateIntro(next));
  };

  const field = (id: Field, label: string, options: { required?: boolean; type?: string; hint?: string; autoComplete?: string } = {}) => {
    const message = touched ? errors[id as "name"] : undefined;
    return (
      <div className="grid gap-1.5">
        <label htmlFor={id} className="text-sm font-medium">
          {label} {options.required ? <span className="text-muted">(required)</span> : null}
        </label>
        <input
          id={id}
          type={options.type || "text"}
          autoComplete={options.autoComplete}
          className="field"
          value={personal[id] || ""}
          aria-invalid={Boolean(message)}
          aria-describedby={message ? `${id}-error` : options.hint ? `${id}-hint` : undefined}
          onChange={(event) => update(id, event.target.value)}
        />
        {message ? (
          <span id={`${id}-error`} className="text-sm text-error-text">
            {message}
          </span>
        ) : options.hint ? (
          <span id={`${id}-hint`} className="text-xs text-muted">
            {options.hint}
          </span>
        ) : null}
      </div>
    );
  };

  return (
    <OnboardingShell
      title="Make the introduction yours."
      eyebrow="These details sit at the top of your portfolio. The preview updates as you type."
      aside={
        <div className="sticky top-28">
          <p className="mb-2 text-xs font-medium text-muted">Live preview</p>
          <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-float)]">
            <ScaledPreview className="h-[520px]">
              <PortfolioRenderer portfolio={{ templateId: draft.templateId, profession: draft.profession, content }} template={template} compact idPrefix="details-" />
            </ScaledPreview>
          </div>
        </div>
      }
    >
      {draft.fileName || warnings.length > 0 ? (
        <div className="mb-6 space-y-3">
          {draft.fileName ? (
            <p className="flex items-start gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-sm leading-6">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>
                Drafted from <strong>{draft.fileName}</strong>
                {found.length > 0 ? (
                  <>
                    . We also found {found.map(([count, one, many]) => `${count} ${count === 1 ? one : many || `${one}s`}`).join(", ")}; you&apos;ll see them in the preview and can edit them in your dashboard.
                  </>
                ) : (
                  "."
                )}
              </span>
            </p>
          ) : null}
          {warnings.length > 0 ? (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3" role="status">
              <p className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
                <AlertTriangle className="h-4 w-4" aria-hidden /> Worth a second look
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-amber-900 dark:text-amber-100">
                {warnings.map((warning) => (
                  <li key={warning}>{warning}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      <form className="grid gap-5 rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8" onSubmit={submit} noValidate>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          {field("name", "Full name", { required: true, autoComplete: "name" })}
          {field("headline", "Professional headline", { required: true, hint: "One line about what you do." })}
          {field("email", "Email", { type: "email", autoComplete: "email", hint: "Shown on your portfolio so people can reach you." })}
          {field("location", "Location", { autoComplete: "address-level2" })}
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="summary" className="text-sm font-medium">
            A little about you
          </label>
          <textarea id="summary" className="field min-h-32 resize-y" value={personal.summary} onChange={(event) => update("summary", event.target.value)} />
        </div>
        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">You can change all of this later.</p>
          <button
            type="submit"
            className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
          >
            Looks good <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </form>
    </OnboardingShell>
  );
}
