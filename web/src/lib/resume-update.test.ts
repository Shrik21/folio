import { test } from "node:test";
import assert from "node:assert/strict";
import { blankContent } from "./types";
import { hasResumeSection, mergeResumeUpdate } from "./resume-update";
import { api } from "./api";
import { apiOriginFor } from "./api-routing";
import { resolveTemplate, withCatalogData } from "./template-catalog";

test("template and portfolio requests use the updated API without rerouting login", () => {
  const env = { API_URL: "https://legacy.example/", TEMPLATE_API_URL: "https://updated.example/" };
  for (const path of ["/api/templates", "/api/templates/aurora-dev/render", "/api/admin/templates/validate", "/api/admin/templates/aurora-dev/bundle", "/api/portfolios/12", "/api/public/portfolios/example"])
    assert.equal(apiOriginFor(path, env), "https://updated.example");
  for (const path of ["/api/auth/session", "/api/admin/login", "/api/admin/session", "/api/templates-unrelated"])
    assert.equal(apiOriginFor(path, env), "https://legacy.example");
  assert.equal(apiOriginFor("/api/templates", { API_URL: env.API_URL }), "https://legacy.example");
});

test("uploaded template looks and hidden flags survive API catalog resolution", () => {
  const entries = withCatalogData([{
    id: "qa-custom-template", name: "QA Custom", category: "Software Engineering",
    description: "A fictional uploaded layout.", premium: false, accent: "#c2410c",
    layout: "minimal", groups: ["technical"], hidden: true, source: "custom",
    theme: { base: "light", bg: "#fff7ed", headingFont: "mono", radius: 0 },
  }]);
  const entry = resolveTemplate("qa-custom-template", entries);
  assert.equal(entry.layoutKind, "minimal");
  assert.equal(entry.theme.bg, "#fff7ed");
  assert.equal(entry.theme.radius, "0px");
  assert.equal(entry.hidden, true);
  assert.deepEqual(entry.groups, ["technical"]);
});

test("only approved sections change, with no mutation of current content", () => {
  const current = blankContent();
  current.personalInfo.name = "Existing name";
  current.skills = ["Existing skill"];
  const imported = blankContent();
  imported.personalInfo.name = "Updated name";
  imported.skills = ["React", "React", " TypeScript "];
  const next = mergeResumeUpdate(current, imported, ["skills"]);
  assert.equal(next.personalInfo.name, "Existing name");
  assert.deepEqual(next.skills, ["React", "TypeScript"]);
  assert.deepEqual(current.skills, ["Existing skill"]);
});

test("missing sections and empty fields cannot erase existing content", () => {
  const current = blankContent();
  current.personalInfo.email = "person@example.com";
  current.personalInfo.avatar = "https://example.com/avatar.png";
  current.socialLinks.website = "https://example.com";
  current.experience = [{ id: "old", role: "Engineer", company: "Company", period: "2020", description: "Custom text" }];
  const imported = blankContent();
  imported.personalInfo.headline = "Lead Engineer";
  const next = mergeResumeUpdate(current, imported, ["personalInfo", "experience", "socialLinks"]);
  assert.equal(next.personalInfo.email, "person@example.com");
  assert.equal(next.personalInfo.avatar, current.personalInfo.avatar);
  assert.equal(next.personalInfo.headline, "Lead Engineer");
  assert.deepEqual(next.experience, current.experience);
  assert.equal(next.socialLinks.website, "https://example.com");
  assert.equal(hasResumeSection(imported, "experience"), false);
});

test("approved lists replace old lists, matching project images are retained", () => {
  const current = blankContent();
  current.projects = [{ id: "old", name: "Editor", description: "Old", technologies: [], githubUrl: "", liveUrl: "", image: "https://example.com/cover.png" }];
  const imported = blankContent();
  imported.projects = [{ ...current.projects[0], id: "new", name: "editor", description: "New", image: null }];
  const next = mergeResumeUpdate(current, imported, ["projects"]);
  assert.equal(next.projects.length, 1);
  assert.equal(next.projects[0].description, "New");
  assert.equal(next.projects[0].image, current.projects[0].image);
});

test("resume upload sends a real multipart file without a JSON content type", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (_url, options) => {
      assert.ok(options?.body instanceof FormData);
      assert.equal((options?.headers as Record<string, string>)["Content-Type"], undefined);
      assert.equal((options?.body as FormData).get("file") instanceof File, true);
      return new Response(JSON.stringify({ fileName: "resume.pdf", extracted: blankContent(), warnings: [] }), { headers: { "content-type": "application/json" } });
    };
    const result = await api.parseResume(new File(["fictional PDF"], "resume.pdf", { type: "application/pdf" }));
    assert.equal(result.fileName, "resume.pdf");
  } finally { globalThis.fetch = originalFetch; }
});
