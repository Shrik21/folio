"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, FileText } from "lucide-react";
import { OnboardingShell } from "@/components/onboarding-shell";
import { PortfolioBuilder } from "@/components/portfolio-builder";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { readDraft, saveDraft } from "@/lib/onboarding-draft";
import { friendlyWarning } from "@/lib/onboarding-warnings";
import { blankContent, type PortfolioContent } from "@/lib/types";
import { useTemplate } from "@/lib/use-templates";
import { hasIntroErrors, validateIntro } from "@/lib/validation";

export default function DetailsPage() {
  const router = useRouter();
  const draft = useMemo(() => readDraft(), []);
  const template = useTemplate(draft.templateId);
  const [content, setContent] = useState<PortfolioContent>({ ...blankContent(), ...draft.content, personalInfo: { ...blankContent().personalInfo, ...draft.content?.personalInfo } });
  const warnings = (draft.warnings || []).map(friendlyWarning);
  const found = [
    [content.experience.length, "role"],
    [content.projects.length, "item"],
    [content.skills.length, "skill"],
    [content.education.length, "education entry", "education entries"],
  ].filter(([count]) => Number(count) > 0) as [number, string, string?][];

  const update = (next: PortfolioContent) => {
    setContent(next);
    saveDraft({ content: next });
  };

  return (
    <OnboardingShell
      title={draft.fileName ? "Check what we read." : "Fill this in at your own pace."}
      eyebrow={draft.fileName ? "Change anything that looks off. Empty sections stay off your page." : "No file needed. Work through each section, and skip any that don't apply."}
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
                    . We found {found.map(([count, one, many]) => `${count} ${count === 1 ? one : many || `${one}s`}`).join(", ")}.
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

      <PortfolioBuilder
        content={content}
        onChange={update}
        onDone={() => {
          const personal = {
            ...content.personalInfo,
            name: content.personalInfo.name.trim(),
            headline: content.personalInfo.headline.trim(),
            whatsapp: content.personalInfo.whatsapp?.trim() || "",
          };
          if (hasIntroErrors(validateIntro(personal))) return;
          saveDraft({ content: { ...content, personalInfo: personal } });
          router.push("/onboarding/profession");
        }}
      />
    </OnboardingShell>
  );
}
