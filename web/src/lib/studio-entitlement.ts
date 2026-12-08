export type StudioPlan = "free" | "studio";

export type StudioEntitlement = {
  plan: StudioPlan;
};

/**
 * Stub until billing writes a real plan.
 * Replace `readStudioEntitlement` with the signed-in user's stored plan.
 * `NEXT_PUBLIC_STUDIO_ENTITLEMENT=studio` only affects this UI check.
 * The API enforces the same decision with `STUDIO_ENTITLEMENT`.
 */
export function readStudioEntitlement(value: string | undefined = process.env.NEXT_PUBLIC_STUDIO_ENTITLEMENT): StudioEntitlement {
  return { plan: value === "studio" ? "studio" : "free" };
}

export function canPublishTemplate(
  template: { premium?: boolean } | null | undefined,
  entitlement: StudioEntitlement = readStudioEntitlement(),
) {
  if (!template?.premium) {
    return { allowed: true, reason: "free" as const, message: "Free templates can be published." };
  }
  if (entitlement.plan === "studio") {
    return { allowed: true, reason: "entitled" as const, message: "Studio publishing is included in the current plan." };
  }
  return {
    allowed: false,
    reason: "upgrade_required" as const,
    message: "This is a Studio template. You can preview it with your own details. Publishing it unlocks with Studio.",
  };
}
