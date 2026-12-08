"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LayoutTemplate } from "lucide-react";
import { OnboardingShell, onboardingSteps } from "@/components/onboarding-shell";
import { readDraft, saveDraft } from "@/lib/onboarding-draft";
import { useTemplates } from "@/lib/use-templates";
import { blankContent } from "@/lib/types";

const details = [
  "Upload a PDF, DOC, or DOCX. Folio reads your details, or you can fill the page in section by section.",
  "Check your name, headline, and contact details, and write a line or two about yourself.",
  "Tell Folio what you do and what the portfolio is for.",
  "Pick a template. Every preview uses your own content.",
  "Look it over, then publish to your own link.",
];

export default function OnboardingIndex() {
  const router = useRouter();
  // Safe to read during render: the setup pages only render after the session check, in the browser.
  const { templates } = useTemplates();
  const pickedId = readDraft().templateId;
  const picked = templates.find((template) => template.id === pickedId);

  return (
    <OnboardingShell
      title="Five short steps to a portfolio you can share."
      eyebrow="Bring your resume and Folio's AI drafts the first version, or start from a blank page. Your answers carry between steps, and nothing goes live until you publish."
    >
      {picked ? (
        <p className="mb-6 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent-muted px-4 py-3 text-sm leading-6">
          <LayoutTemplate className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          <span>
            You chose <strong>{picked.name}</strong>. It will be selected when you reach the Design step.
          </span>
        </p>
      ) : null}

      <ol className="grid gap-3 sm:grid-cols-2">
        {onboardingSteps.map((step, index) => (
          <li key={step.href} className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-muted text-accent">
              <step.Icon className="h-5 w-5" aria-hidden />
            </span>
            <span>
              <span className="text-xs font-medium text-muted">Step {index + 1}</span>
              <span className="mt-0.5 block font-semibold">{step.label}</span>
              <span className="mt-1 block text-sm leading-6 text-muted">{details[index]}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/onboarding/upload"
          className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
        >
          Start with my resume <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <button
          type="button"
          onClick={() => {
            saveDraft({ content: blankContent(), warnings: [] });
            router.push("/onboarding/details");
          }}
          className="btn-ghost inline-flex min-h-12 items-center justify-center rounded-xl border border-border px-6 text-[15px] font-medium"
        >
          Start without a resume
        </button>
      </div>
      <p className="mt-4 text-sm text-muted">You can change everything later from your dashboard.</p>
    </OnboardingShell>
  );
}
