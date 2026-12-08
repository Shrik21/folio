import assert from "node:assert/strict";
import { test } from "node:test";
import {
  amountMatchesOffer,
  applyRazorpayEvent,
  applyStripeEvent,
  canPublishTemplate,
  emptyEntitlement,
  hasProFeatures,
  publicationDecision,
  resolveRenderVariant,
  type Entitlement,
} from "./entitlements";

const meridian = { id: "meridian", isPremium: true };
const atelier = { id: "atelier", isPremium: true };
const clean = { id: "clean-professional", isPremium: false };
const now = new Date("2026-06-01T00:00:00.000Z");

function pass(templateId: string): Entitlement {
  return {
    ...emptyEntitlement(),
    plan: "template_pass",
    status: "active",
    interval: "once",
    templateIds: [templateId],
    provider: "razorpay",
    providerPaymentId: "pay_pass",
  };
}

test("prices match the published India and global tiers", () => {
  assert.equal(amountMatchesOffer("template_pass", 29900, "INR"), true);
  assert.equal(amountMatchesOffer("template_pass", 500, "USD"), true);
  assert.equal(amountMatchesOffer("pro_monthly", 19900, "INR"), true);
  assert.equal(amountMatchesOffer("pro_monthly", 500, "USD"), true);
  assert.equal(amountMatchesOffer("pro_yearly", 149900, "INR"), true);
  assert.equal(amountMatchesOffer("pro_yearly", 3900, "USD"), true);
  assert.equal(amountMatchesOffer("lifetime", 249900, "INR"), true);
  assert.equal(amountMatchesOffer("lifetime", 4900, "USD"), true);
  assert.equal(amountMatchesOffer("template_pass", 100, "INR"), false);
});

test("free plan previews premium designs and cannot publish them", () => {
  const free = emptyEntitlement();
  const decision = canPublishTemplate(free, meridian, now);
  assert.equal(decision.allowed, false);
  assert.equal(decision.reason, "upgrade_required");
  assert.equal(canPublishTemplate(free, clean, now).allowed, true);
  assert.equal(resolveRenderVariant(free, meridian, now), "free");
  assert.equal(publicationDecision(meridian, free, now)?.status, 402);
  assert.equal(publicationDecision(undefined, free, now)?.status, 400);
});

test("a template pass publishes one design", () => {
  const entitlement = pass("meridian");
  assert.equal(canPublishTemplate(entitlement, meridian, now).allowed, true);
  assert.equal(canPublishTemplate(entitlement, atelier, now).reason, "template_not_included");
  assert.equal(resolveRenderVariant(entitlement, meridian, now), "premium");
  assert.equal(resolveRenderVariant(entitlement, atelier, now), "free");
});

test("pro and lifetime publish every premium template while the entitlement is active", () => {
  const pro: Entitlement = {
    ...emptyEntitlement(),
    plan: "pro",
    status: "active",
    interval: "month",
    currentPeriodEnd: "2026-07-01T00:00:00.000Z",
    provider: "razorpay",
    providerSubscriptionId: "sub_pro",
  };
  assert.equal(canPublishTemplate(pro, atelier, now).allowed, true);
  const expired = { ...pro, currentPeriodEnd: "2026-05-01T00:00:00.000Z" };
  assert.equal(canPublishTemplate(expired, atelier, now).reason, "entitlement_inactive");
  const halted = { ...pro, status: "past_due" as const };
  assert.equal(canPublishTemplate(halted, atelier, now).reason, "entitlement_inactive");
  const lifetime: Entitlement = { ...emptyEntitlement(), plan: "lifetime", status: "active", interval: "lifetime", provider: "razorpay" };
  assert.equal(canPublishTemplate(lifetime, meridian, now).allowed, true);
  assert.equal(hasProFeatures(pro, now), true);
  assert.equal(hasProFeatures(expired, now), false);
  assert.equal(hasProFeatures(lifetime, now), true);
  assert.equal(hasProFeatures(pass("meridian"), now), false);
});

test("razorpay webhook writes the entitlement and ignores bad amounts", () => {
  const at = "2026-06-01T00:00:00.000Z";
  const ignored = applyRazorpayEvent(emptyEntitlement(), {
    event: "payment.captured",
    paymentId: "pay_bad",
    amount: 100,
    currency: "INR",
    notes: { userId: "user_1", offerId: "template_pass", templateId: "meridian" },
  }, at);
  assert.equal(ignored.plan, "free");

  const passEntitlement = applyRazorpayEvent(emptyEntitlement(), {
    event: "payment.captured",
    paymentId: "pay_ok",
    amount: 29900,
    currency: "INR",
    notes: { userId: "user_1", offerId: "template_pass", templateId: "nocturne" },
  }, at);
  assert.equal(passEntitlement.plan, "template_pass");
  assert.deepEqual(passEntitlement.templateIds, ["nocturne"]);
  assert.equal(passEntitlement.provider, "razorpay");

  const missingTemplate = applyRazorpayEvent(emptyEntitlement(), {
    event: "payment.captured",
    paymentId: "pay_missing",
    amount: 29900,
    currency: "INR",
    notes: { userId: "user_1", offerId: "template_pass" },
  }, at);
  assert.equal(missingTemplate.plan, "free");

  const pro = applyRazorpayEvent(emptyEntitlement(), {
    event: "subscription.activated",
    subscriptionId: "sub_1",
    currentPeriodEnd: "2026-07-01T00:00:00.000Z",
    notes: { userId: "user_1", offerId: "pro_monthly" },
  }, at);
  assert.equal(pro.plan, "pro");
  assert.equal(pro.interval, "month");
  assert.equal(canPublishTemplate(pro, atelier, now).allowed, true);

  const stillPro = applyRazorpayEvent(pro, {
    event: "payment.captured",
    paymentId: "pay_pass",
    amount: 500,
    currency: "USD",
    notes: { userId: "user_1", offerId: "template_pass", templateId: "meridian" },
  }, at);
  assert.equal(stillPro.plan, "pro");

  const pastDue = applyRazorpayEvent(pro, { event: "subscription.halted", subscriptionId: "sub_1" }, at);
  assert.equal(pastDue.status, "past_due");
  const canceled = applyRazorpayEvent(pro, { event: "subscription.cancelled", subscriptionId: "sub_other" }, at);
  assert.equal(canceled.status, "active");
  const ended = applyRazorpayEvent(pro, { event: "subscription.cancelled", subscriptionId: "sub_1" }, at);
  assert.equal(ended.status, "canceled");
  assert.equal(applyRazorpayEvent(pro, { event: "payment.failed", paymentId: "pay_x" }, at).status, "active");
});

test("stripe checkout and subscription events write the same entitlement shape", () => {
  const at = "2026-06-01T00:00:00.000Z";
  const lifetime = applyStripeEvent(emptyEntitlement(), {
    event: "checkout.session.completed",
    mode: "payment",
    customerId: "cus_1",
    paymentId: "pi_1",
    amount: 4900,
    currency: "USD",
    notes: { userId: "user_1", offerId: "lifetime" },
  }, at);
  assert.equal(lifetime.plan, "lifetime");
  assert.equal(lifetime.provider, "stripe");
  assert.equal(canPublishTemplate(lifetime, meridian, now).allowed, true);

  const kept = applyStripeEvent(lifetime, {
    event: "checkout.session.completed",
    mode: "payment",
    customerId: "cus_1",
    paymentId: "pi_2",
    amount: 29900,
    currency: "INR",
    notes: { userId: "user_1", offerId: "template_pass", templateId: "lumen" },
  }, at);
  assert.equal(kept.plan, "lifetime");

  const pro = applyStripeEvent(emptyEntitlement(), {
    event: "checkout.session.completed",
    mode: "subscription",
    customerId: "cus_2",
    subscriptionId: "sub_s",
    currentPeriodEnd: "2027-06-01T00:00:00.000Z",
    amount: 3900,
    currency: "USD",
    notes: { userId: "user_1", offerId: "pro_yearly" },
  }, at);
  const pastDue = applyStripeEvent(pro, {
    event: "customer.subscription.updated",
    subscriptionId: "sub_s",
    status: "past_due",
    currentPeriodEnd: "2026-06-15T00:00:00.000Z",
    offerId: "pro_yearly",
  }, at);
  assert.equal(pastDue.status, "past_due");
  assert.equal(canPublishTemplate(pastDue, meridian, now).allowed, false);
});
