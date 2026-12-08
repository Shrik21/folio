"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Briefcase, Handshake, Megaphone, Network, Presentation, Sparkles } from "lucide-react";
import { OnboardingShell } from "@/components/onboarding-shell";
import { readDraft, saveDraft } from "@/lib/onboarding-draft";
import { cn } from "@/lib/utils";

const professionGroups = [
  {
    label: "Technical",
    items: ["Software Developer", "Frontend Developer", "AI Engineer", "Data Scientist", "DevOps Engineer", "Security Engineer", "Engineering Manager"],
  },
  {
    label: "Non-technical",
    items: [
      "Product Manager",
      "UI/UX Designer",
      "Writer",
      "Photographer",
      "Marketing Professional",
      "Consultant",
      "Accountant",
      "Teacher",
      "Researcher",
      "Nurse",
      "Lawyer",
      "Policy Analyst",
      "Freelancer",
      "Influencer",
      "Farmer",
      "Small Business Owner",
      "Student",
      "Other Professional",
    ],
  },
];

const purposes = [
  { title: "Job Search", subtitle: "Land your next opportunity", Icon: Briefcase },
  { title: "Freelancing", subtitle: "Turn visitors into clients", Icon: Handshake },
  { title: "Personal Branding", subtitle: "Build your presence", Icon: Megaphone },
  { title: "Consulting", subtitle: "Share your expertise", Icon: Presentation },
  { title: "Showcase Projects", subtitle: "Let the work lead", Icon: Sparkles },
  { title: "Networking", subtitle: "Make new connections", Icon: Network },
];

export default function ProfessionPage() {
  const router = useRouter();
  const draft = readDraft();
  const [profession, setProfession] = useState(draft.profession || "Software Developer");
  const [purpose, setPurpose] = useState(draft.purpose || "Job Search");

  return (
    <OnboardingShell title="What's your next chapter?" eyebrow="This shapes the templates we recommend next. It's saved with your portfolio, and you can change it later.">
      <form
        className="grid gap-8 rounded-3xl border border-border bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8"
        onSubmit={(event) => {
          event.preventDefault();
          saveDraft({ profession, purpose });
          router.push("/onboarding/templates");
        }}
      >
        <fieldset>
          <legend className="font-semibold">What kind of work do you do?</legend>
          {professionGroups.map((group) => (
            <div key={group.label} className="mt-4">
              <p className="text-xs font-medium text-muted">{group.label}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <label
                    key={item}
                    className={cn(
                      "cursor-pointer rounded-full border px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent)]",
                      profession === item ? "border-foreground bg-foreground font-medium text-background" : "border-border hover:border-foreground/40",
                    )}
                  >
                    <input className="sr-only" type="radio" name="profession" value={item} checked={profession === item} onChange={() => setProfession(item)} />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </fieldset>

        <fieldset>
          <legend className="font-semibold">What should this portfolio help with?</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {purposes.map(({ title, subtitle, Icon }) => (
              <label
                key={title}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-[border-color,box-shadow] has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent)]",
                  purpose === title ? "border-accent bg-accent-muted/60 ring-1 ring-accent" : "border-border hover:border-foreground/30",
                )}
              >
                <input className="sr-only" type="radio" name="purpose" value={title} checked={purpose === title} onChange={() => setPurpose(title)} />
                <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", purpose === title ? "bg-accent text-background" : "bg-background text-accent")}>
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{subtitle}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex justify-end border-t border-border pt-5">
          <button
            type="submit"
            className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background"
          >
            Explore designs <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </form>
    </OnboardingShell>
  );
}
