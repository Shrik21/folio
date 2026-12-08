import { and, eq } from "drizzle-orm";
import { portfoliosTable } from "@workspace/db/schema";
import { getTemplate } from "./portfolio-catalog";

// Every private query scopes both the requested record and its authenticated owner.
export const ownerScope = (ownerId: string, id?: number) => id === undefined
  ? eq(portfoliosTable.ownerId, ownerId)
  : and(eq(portfoliosTable.ownerId, ownerId), eq(portfoliosTable.id, id));

// Premium publishing stays closed until a verified billing webhook writes an
// entitlement. The plan model (Razorpay first, Stripe second) and the check to
// swap in here live in premium-templates/src/entitlements.ts (`publicationDecision`).
// Until then, STUDIO_ENTITLEMENT=studio is the only unlock. Anything else is free.
export function readStudioEntitlement(value = process.env.STUDIO_ENTITLEMENT) {
  return value === "studio" ? "studio" as const : "free" as const;
}

/**
 * Why a portfolio can't be published with this template, or null if it can.
 * Routes pass the template resolved from the registry (admin uploads, hidden
 * templates); without it, only the built-in catalog is checked.
 */
export function publicationError(
  templateId: string,
  template: { premium: boolean; hidden?: boolean } | undefined = getTemplate(templateId),
): { status: number; message: string } | null {
  if (!template || template.hidden) return { status: 400, message: "Choose an available portfolio design." };
  if (template.premium && readStudioEntitlement() !== "studio") {
    return { status: 402, message: "This is a Studio template. You can preview it, but publishing it needs Studio. Choose a free template to publish today." };
  }
  return null;
}
