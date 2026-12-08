"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-client";
import { saveDraft } from "@/lib/onboarding-draft";

/**
 * Starts setup with a template already chosen. The choice is kept in the
 * onboarding draft (this browser tab), which survives the sign-in round trip,
 * so the template step opens with it preselected.
 */
export function UseTemplateLink({ templateId, className, children }: { templateId: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  const auth = useAuth();
  return (
    <Link
      href="/signup"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        try {
          saveDraft({ templateId });
        } catch {
          // Storage unavailable (private mode): setup simply asks again at the template step.
        }
        router.push(auth.status === "authenticated" ? "/onboarding" : "/signup");
      }}
    >
      {children}
    </Link>
  );
}
