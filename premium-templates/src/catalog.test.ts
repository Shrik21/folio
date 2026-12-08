import assert from "node:assert/strict";
import { test } from "node:test";
import { premiumTemplateCatalog } from "./catalog";
import { contrast } from "./content";
import { PLAN_OFFERS } from "./entitlements";

test("premium catalog has five distinct designs with a tier and a passing accent", () => {
  assert.equal(premiumTemplateCatalog.length, 5);
  const ids = new Set(premiumTemplateCatalog.map((template) => template.id));
  assert.equal(ids.size, 5);
  for (const template of premiumTemplateCatalog) {
    assert.equal(template.isPremium, true);
    assert.equal(template.premium, true);
    assert.equal(template.tier, "premium");
    assert.ok(template.fonts.display);
    assert.ok(template.fonts.body);
    assert.ok(template.free.maxProjects < 3 || template.free.maxExperience < 3);
    for (const accent of [template.accent, ...template.accentOptions]) {
      assert.ok(contrast(accent, template.accentSurface) >= 4.5, `${template.id} ${accent} on ${template.accentSurface}`);
    }
  }
});

test("plan offers cover the four paid prices", () => {
  assert.deepEqual(PLAN_OFFERS.map((offer) => offer.id), ["template_pass", "pro_monthly", "pro_yearly", "lifetime"]);
});
