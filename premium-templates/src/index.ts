export { getPremiumTemplate, premiumTemplateCatalog } from "./catalog";
export { buildTemplateView, contrast, mailHref, resolveAccent, safeHref, telHref } from "./content";
export {
  PLAN_OFFERS,
  amountMatchesOffer,
  applyRazorpayEvent,
  applyStripeEvent,
  canPublishTemplate,
  emptyEntitlement,
  hasProFeatures,
  publicationDecision,
  resolveRenderVariant,
} from "./entitlements";
export { PremiumTemplateView, premiumTemplateViews } from "./registry";
export { sampleContent } from "./sample";
export type {
  Entitlement,
  PlanId,
  PlanOffer,
  RazorpayWebhook,
  StripeWebhook,
} from "./entitlements";
export type {
  PortfolioContent,
  PortfolioDocument,
  PremiumTemplateMeta,
  TemplateRenderProps,
  TemplateVariant,
} from "./types";
