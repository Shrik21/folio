"use client";

import { blankContent, type PortfolioContent } from "@/lib/types";

const KEY = "folio-onboarding";

export type OnboardingDraft = {
  fileName?: string;
  warnings?: string[];
  content?: PortfolioContent;
  profession?: string;
  purpose?: string;
  templateId?: string;
};

export function readDraft(): OnboardingDraft {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}") as OnboardingDraft;
  } catch {
    return {};
  }
}

export function saveDraft(next: OnboardingDraft) {
  sessionStorage.setItem(KEY, JSON.stringify({ ...readDraft(), ...next, content: next.content ?? readDraft().content ?? blankContent() }));
}

export function clearDraft() {
  sessionStorage.removeItem(KEY);
}
