"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock } from "lucide-react";
import { OnboardingShell } from "@/components/onboarding-shell";
import { TemplatePicker } from "@/components/template-picker";
import { readDraft, saveDraft } from "@/lib/onboarding-draft";
import { canPublishTemplate } from "@/lib/studio-entitlement";
import { DEFAULT_TEMPLATE_ID } from "@/lib/template-catalog";
import { blankContent } from "@/lib/types";
import { useTemplates } from "@/lib/use-templates";

export default function TemplatesStep() {
  const router = useRouter();
  const draft = useMemo(() => readDraft(), []);
  const { templates } = useTemplates();
  const [chosen, setChosen] = useState(draft.templateId || DEFAULT_TEMPLATE_ID);
  const content = draft.content || blankContent();
  const selected = templates.find((template) => template.id === chosen);

  return (
    <OnboardingShell wide title="Find a style that feels like you." eyebrow="Every preview uses your own details. Free templates can be published today; Studio templates can be previewed.">
      <TemplatePicker templates={templates} selected={chosen} onSelect={setChosen} content={content} profession={draft.profession} />

      <div className="sticky bottom-0 z-10 -mx-4 mt-8 border-t border-border bg-background/90 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            Selected: <strong>{selected?.name ?? "Clean Professional"}</strong>
            {selected?.premium && !canPublishTemplate(selected).allowed ? (
              <span className="mt-1 flex items-center gap-1.5 text-muted sm:mt-0 sm:ml-2 sm:inline-flex">
                <Lock className="h-3.5 w-3.5" aria-hidden /> Studio preview. Publishing unlocks with Studio.
              </span>
            ) : null}
          </p>
          <button
            type="button"
            className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
            onClick={() => {
              saveDraft({ templateId: chosen });
              router.push("/onboarding/preview");
            }}
          >
            Preview my portfolio <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </OnboardingShell>
  );
}
