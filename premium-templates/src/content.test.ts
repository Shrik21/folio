import assert from "node:assert/strict";
import { test } from "node:test";
import { getPremiumTemplate } from "./catalog";
import { buildTemplateView, contrast, mailHref, resolveAccent, safeHref, telHref } from "./content";
import { sampleContent } from "./sample";
import type { PortfolioDocument } from "./types";

function doc(templateId: string): PortfolioDocument {
  return { slug: "ananya-iyer", profession: "Staff Product Designer", purpose: "A design leadership role", templateId, content: sampleContent };
}

test("safeHref allows http(s) and bare domains, and rejects scripts", () => {
  assert.equal(safeHref("https://example.com/work"), "https://example.com/work");
  assert.equal(safeHref("example.com/notes"), "https://example.com/notes");
  assert.equal(safeHref("javascript:alert(1)"), "");
  assert.equal(safeHref("data:text/html,hi"), "");
  assert.equal(safeHref("  "), "");
});

test("mail and tel links drop malformed values", () => {
  assert.equal(mailHref("ananya@example.com"), "mailto:ananya@example.com");
  assert.equal(mailHref("not an email"), "");
  assert.equal(telHref("+91 98450 11220"), "tel:+919845011220");
  assert.equal(telHref("123"), "");
});

test("free variant locks the accent and trims sections", () => {
  const meta = getPremiumTemplate("meridian");
  assert.ok(meta);
  const view = buildTemplateView(meta, { portfolio: doc("meridian"), variant: "free", accent: "#1f4d3a" });
  assert.equal(view.accent, meta.accent);
  assert.equal(view.watermark, true);
  assert.equal(view.animate, false);
  assert.equal(view.projects.length, 1);
  assert.equal(view.experience.length, 1);
  assert.equal(view.education.length, 0);
  assert.equal(view.skills.length, 4);
  assert.equal(view.showContact, false);
  assert.equal(view.socials.length, 0);
  assert.equal(view.featureProject, false);
  assert.equal(view.email, "ananya@example.com");
});

test("premium variant keeps the full document and a contrasting accent", () => {
  const meta = getPremiumTemplate("lumen");
  assert.ok(meta);
  const view = buildTemplateView(meta, { portfolio: doc("lumen"), variant: "premium", accent: "#1f4d3a" });
  assert.equal(view.projects.length, sampleContent.projects.length);
  assert.equal(view.experience.length, sampleContent.experience.length);
  assert.equal(view.education.length, sampleContent.education.length);
  assert.equal(view.showContact, true);
  assert.equal(view.socials.length, 4);
  assert.equal(view.accent, "#1f4d3a");
  assert.equal(view.watermark, false);
  assert.ok(contrast("#eeeeee", meta.accentSurface) < 4.5);
  assert.equal(resolveAccent("premium", "#eeeeee", meta.accent, meta.accentSurface), meta.accent);
});
