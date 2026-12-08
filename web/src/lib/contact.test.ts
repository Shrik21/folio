import assert from "node:assert/strict";
import { test } from "node:test";
import { whatsappDigits, whatsappHref } from "./contact";
import { canPublishTemplate, readStudioEntitlement } from "./studio-entitlement";

test("WhatsApp numbers keep digits and drop anything too short or too long", () => {
  assert.equal(whatsappDigits("+91 98765 43210"), "919876543210");
  assert.equal(whatsappDigits("(415) 555-0136"), "4155550136");
  assert.equal(whatsappDigits("12345"), "");
  assert.equal(whatsappDigits("1".repeat(16)), "");
  assert.equal(whatsappHref("", "+1 415 555 0136"), "https://wa.me/14155550136");
  assert.equal(whatsappHref("+91 90000 00000", "+1 415 555 0136"), "https://wa.me/919000000000");
  assert.equal(whatsappHref("", "n/a"), "");
});

test("Studio templates stay preview-only until the stub entitlement is studio", () => {
  assert.equal(canPublishTemplate({ premium: false }, { plan: "free" }).allowed, true);
  assert.equal(canPublishTemplate({ premium: true }, readStudioEntitlement(undefined)).allowed, false);
  assert.equal(canPublishTemplate({ premium: true }, readStudioEntitlement("free")).reason, "upgrade_required");
  assert.equal(canPublishTemplate({ premium: true }, readStudioEntitlement("studio")).allowed, true);
});
