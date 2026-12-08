/**
 * Billing entitlements for premium templates.
 *
 * This module is the state machine a verified Razorpay (or Stripe) webhook
 * should write onto the MongoDB user. It does not talk to a payment provider
 * and it does not read secrets.
 *
 * Plans:
 * - free: basic catalog templates, plus premium previews (the free variant)
 * - template_pass: one premium template, one-time
 * - pro: every premium template, monthly or yearly
 * - lifetime: every premium template, one-time
 */

export type PlanId = "free" | "template_pass" | "pro" | "lifetime";
export type BillingInterval = "month" | "year" | "once" | "lifetime";
export type EntitlementStatus = "active" | "past_due" | "canceled" | "none";
export type BillingProvider = "razorpay" | "stripe";
export type Currency = "INR" | "USD";

export interface Entitlement {
  plan: PlanId;
  status: EntitlementStatus;
  interval: BillingInterval | null;
  /** Template Pass only. Empty for Pro and Lifetime, which unlock every premium id. */
  templateIds: string[];
  currentPeriodEnd: string | null;
  provider: BillingProvider | null;
  providerCustomerId: string | null;
  providerSubscriptionId: string | null;
  providerPaymentId: string | null;
  updatedAt: string | null;
}

export interface PlanOffer {
  id: "template_pass" | "pro_monthly" | "pro_yearly" | "lifetime";
  plan: Exclude<PlanId, "free">;
  interval: BillingInterval;
  name: string;
  /** Razorpay minor units: paise for INR, cents for USD. */
  inrPaise: number;
  usdCents: number;
  includes: string[];
}

export const PLAN_OFFERS: PlanOffer[] = [
  {
    id: "template_pass",
    plan: "template_pass",
    interval: "once",
    name: "Template Pass",
    inrPaise: 29900,
    usdCents: 500,
    includes: ["Publish one premium template", "Premium variant on /p/:slug", "Remove the Folio badge"],
  },
  {
    id: "pro_monthly",
    plan: "pro",
    interval: "month",
    name: "Pro monthly",
    inrPaise: 19900,
    usdCents: 500,
    includes: ["All premium templates", "Custom domain", "Analytics", "Priority Gemini"],
  },
  {
    id: "pro_yearly",
    plan: "pro",
    interval: "year",
    name: "Pro yearly",
    inrPaise: 149900,
    usdCents: 3900,
    includes: ["All premium templates", "Custom domain", "Analytics", "Priority Gemini"],
  },
  {
    id: "lifetime",
    plan: "lifetime",
    interval: "lifetime",
    name: "Lifetime Bundle",
    inrPaise: 249900,
    usdCents: 4900,
    includes: ["All premium templates, kept", "Custom domain", "Analytics", "Priority Gemini"],
  },
];

export function emptyEntitlement(): Entitlement {
  return {
    plan: "free",
    status: "none",
    interval: null,
    templateIds: [],
    currentPeriodEnd: null,
    provider: null,
    providerCustomerId: null,
    providerSubscriptionId: null,
    providerPaymentId: null,
    updatedAt: null,
  };
}

export function getPlanOffer(id: string): PlanOffer | undefined {
  return PLAN_OFFERS.find((offer) => offer.id === id);
}

export function amountMatchesOffer(offerId: string, amount: number, currency: Currency): boolean {
  const offer = getPlanOffer(offerId);
  if (!offer || !Number.isInteger(amount) || amount <= 0) return false;
  return currency === "INR" ? amount === offer.inrPaise : amount === offer.usdCents;
}

const PLAN_RANK: Record<PlanId, number> = {
  free: 0,
  template_pass: 1,
  pro: 2,
  lifetime: 3,
};

export interface PurchaseNotes {
  userId: string;
  offerId: PlanOffer["id"];
  /** Required when offerId is template_pass. */
  templateId?: string;
}

export type RazorpayWebhook =
  | {
      event: "payment.captured";
      paymentId: string;
      amount: number;
      currency: Currency;
      notes: PurchaseNotes;
    }
  | {
      event: "subscription.activated" | "subscription.charged";
      subscriptionId: string;
      customerId?: string;
      currentPeriodEnd: string;
      notes: PurchaseNotes;
    }
  | {
      event: "subscription.halted";
      subscriptionId: string;
    }
  | {
      event: "subscription.cancelled" | "subscription.completed";
      subscriptionId: string;
    }
  | {
      event: "payment.failed";
      paymentId: string;
    };

export type StripeWebhook =
  | {
      event: "checkout.session.completed";
      mode: "payment" | "subscription";
      customerId: string;
      paymentId?: string;
      subscriptionId?: string;
      currentPeriodEnd?: string;
      amount: number;
      currency: Currency;
      notes: PurchaseNotes;
    }
  | {
      event: "customer.subscription.updated";
      subscriptionId: string;
      status: "active" | "past_due" | "canceled";
      currentPeriodEnd: string;
      offerId: "pro_monthly" | "pro_yearly";
    }
  | {
      event: "customer.subscription.deleted";
      subscriptionId: string;
    };

export type PublishDenial = "upgrade_required" | "entitlement_inactive" | "template_not_included" | "unknown_template";

export interface PublishDecision {
  allowed: boolean;
  reason: "ok" | PublishDenial;
  message: string;
}

function periodOpen(entitlement: Entitlement, now: Date): boolean {
  if (entitlement.plan === "lifetime" || entitlement.plan === "template_pass") return true;
  if (entitlement.interval === "once" || entitlement.interval === "lifetime") return true;
  if (!entitlement.currentPeriodEnd) return true;
  const end = Date.parse(entitlement.currentPeriodEnd);
  if (Number.isNaN(end)) return false;
  return end > now.getTime();
}

export function canPublishTemplate(
  entitlement: Entitlement,
  template: { id: string; isPremium: boolean } | undefined,
  now = new Date(),
): PublishDecision {
  if (!template) {
    return { allowed: false, reason: "unknown_template", message: "Choose an available portfolio design." };
  }
  if (!template.isPremium) {
    return { allowed: true, reason: "ok", message: "Free designs can be published on every plan." };
  }
  const active = entitlement.status === "active" && periodOpen(entitlement, now);
  if (!active || entitlement.plan === "free") {
    const inactive = entitlement.plan !== "free" && entitlement.status !== "none" && entitlement.status !== "active";
    return {
      allowed: false,
      reason: inactive || (entitlement.status === "active" && !periodOpen(entitlement, now)) ? "entitlement_inactive" : "upgrade_required",
      message: inactive || (entitlement.status === "active" && !periodOpen(entitlement, now))
        ? "Your plan isn't active. Renew to publish this design."
        : "This design is part of a paid Folio plan. You can preview it free, then unlock publishing with a Template Pass, Pro, or the Lifetime Bundle.",
    };
  }
  if (entitlement.plan === "template_pass" && !entitlement.templateIds.includes(template.id)) {
    return {
      allowed: false,
      reason: "template_not_included",
      message: "Your Template Pass covers a different design. Pro unlocks every premium template.",
    };
  }
  return { allowed: true, reason: "ok", message: "Publishing this design is included in the current plan." };
}

/** Custom domain, analytics, and priority Gemini. Template Pass does not include these. */
export function hasProFeatures(entitlement: Entitlement, now = new Date()): boolean {
  if (entitlement.status !== "active" || !periodOpen(entitlement, now)) return false;
  return entitlement.plan === "pro" || entitlement.plan === "lifetime";
}

/** Free visitors always get the reduced preview. Paying visitors get the full variant. */
export function resolveRenderVariant(
  entitlement: Entitlement,
  template: { id: string; isPremium: boolean },
  now = new Date(),
): "free" | "premium" {
  if (!template.isPremium) return "premium";
  return canPublishTemplate(entitlement, template, now).allowed ? "premium" : "free";
}

export function publicationDecision(
  template: { id: string; isPremium: boolean } | undefined,
  entitlement: Entitlement,
  now = new Date(),
): { status: number; message: string } | null {
  const decision = canPublishTemplate(entitlement, template, now);
  if (decision.allowed) return null;
  if (decision.reason === "unknown_template") return { status: 400, message: decision.message };
  return { status: 402, message: decision.message };
}

function stamp(base: Entitlement, patch: Partial<Entitlement>, at: string): Entitlement {
  return { ...base, ...patch, updatedAt: at };
}

function grantPurchase(current: Entitlement, notes: PurchaseNotes, provider: BillingProvider, paymentId: string | null, subscriptionId: string | null, customerId: string | null, currentPeriodEnd: string | null, at: string): Entitlement {
  const offer = getPlanOffer(notes.offerId);
  if (!offer) return current;
  if (offer.plan === "template_pass" && !notes.templateId?.trim()) return current;
  if (current.status === "active" && PLAN_RANK[current.plan] > PLAN_RANK[offer.plan]) return current;
  return stamp(current, {
    plan: offer.plan,
    status: "active",
    interval: offer.interval,
    templateIds: offer.plan === "template_pass" ? [notes.templateId!.trim()] : [],
    currentPeriodEnd: offer.interval === "month" || offer.interval === "year" ? currentPeriodEnd : null,
    provider,
    providerCustomerId: customerId ?? current.providerCustomerId,
    providerSubscriptionId: subscriptionId,
    providerPaymentId: paymentId,
  }, at);
}

export function applyRazorpayEvent(current: Entitlement, event: RazorpayWebhook, at = new Date().toISOString()): Entitlement {
  switch (event.event) {
    case "payment.captured": {
      if (!amountMatchesOffer(event.notes.offerId, event.amount, event.currency)) return current;
      const offer = getPlanOffer(event.notes.offerId);
      if (!offer || offer.interval === "month" || offer.interval === "year") return current;
      return grantPurchase(current, event.notes, "razorpay", event.paymentId, null, current.providerCustomerId, null, at);
    }
    case "subscription.activated":
    case "subscription.charged": {
      const offer = getPlanOffer(event.notes.offerId);
      if (!offer || (offer.interval !== "month" && offer.interval !== "year")) return current;
      return grantPurchase(current, event.notes, "razorpay", current.providerPaymentId, event.subscriptionId, event.customerId ?? null, event.currentPeriodEnd, at);
    }
    case "subscription.halted":
      if (current.providerSubscriptionId !== event.subscriptionId) return current;
      if (current.plan !== "pro") return current;
      return stamp(current, { status: "past_due" }, at);
    case "subscription.cancelled":
    case "subscription.completed":
      if (current.providerSubscriptionId !== event.subscriptionId) return current;
      if (current.plan !== "pro") return current;
      return stamp(current, { status: "canceled" }, at);
    case "payment.failed":
      return current;
    default:
      return current;
  }
}

export function applyStripeEvent(current: Entitlement, event: StripeWebhook, at = new Date().toISOString()): Entitlement {
  switch (event.event) {
    case "checkout.session.completed": {
      if (!amountMatchesOffer(event.notes.offerId, event.amount, event.currency)) return current;
      return grantPurchase(
        current,
        event.notes,
        "stripe",
        event.paymentId ?? null,
        event.subscriptionId ?? null,
        event.customerId,
        event.currentPeriodEnd ?? null,
        at,
      );
    }
    case "customer.subscription.updated": {
      if (current.providerSubscriptionId !== event.subscriptionId) return current;
      const offer = getPlanOffer(event.offerId);
      if (!offer) return current;
      return stamp(current, {
        plan: "pro",
        status: event.status === "canceled" ? "canceled" : event.status,
        interval: offer.interval,
        templateIds: [],
        currentPeriodEnd: event.currentPeriodEnd,
        provider: "stripe",
      }, at);
    }
    case "customer.subscription.deleted":
      if (current.providerSubscriptionId !== event.subscriptionId) return current;
      if (current.plan !== "pro") return current;
      return stamp(current, { status: "canceled" }, at);
    default:
      return current;
  }
}
