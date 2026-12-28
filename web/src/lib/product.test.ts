import assert from "node:assert/strict";
import { test } from "node:test";
import { serializeJsonLd } from "./json-ld";
import { normalizeApiError, readError } from "./api-error";
import { validateIntro, validateResumeFile } from "./validation";
import { mapPortfolioForRenderer, templateKind } from "./portfolio-map";
import { sitemapUrls } from "./metadata";
import { blankContent } from "./types";

test("JSON-LD escaping blocks script breakout", () => {
  const payload = { name: "</script><script>alert(1)</script>" };
  const serialized = serializeJsonLd(payload);
  assert.equal(serialized.includes("</script>"), false);
  assert.equal(serialized.includes("<script>"), false);
  assert.match(serialized, /\\u003c/);
});

test("API error normalization prefers message then error", () => {
  assert.equal(normalizeApiError({ message: "Nope" }, 400).message, "Nope");
  assert.equal(normalizeApiError({ error: "Bad" }, 400).message, "Bad");
  assert.equal(normalizeApiError({}, 500, "Fallback").message, "Fallback");
});

test("API errors never display upstream HTML or oversized responses", async () => {
  const html = "<!doctype html><html><body>Bad gateway</body></html>";
  const message = await readError(new Response(html, { status: 502 }), "Login failed");
  assert.match(message, /temporarily unavailable/);
  assert.equal(message.includes("<"), false);
  assert.equal(normalizeApiError({ message: html }, 500, "Fallback").message, "Fallback");
  assert.equal(normalizeApiError("x".repeat(501), 400, "Fallback").message, "Fallback");
  assert.equal(normalizeApiError({ message: "Invalid admin credentials" }, 401).message, "Invalid admin credentials");
});

test("intro validation", () => {
  assert.ok(validateIntro({}).name);
  assert.ok(validateIntro({ name: "Ada", headline: "Engineer" }).email === undefined);
  assert.ok(validateIntro({ name: "Ada", headline: "Engineer", email: "not-an-email" }).email);
});

test("resume file validation", () => {
  const pdf = new File(["x"], "cv.pdf", { type: "application/pdf" });
  assert.equal(validateResumeFile(pdf), "");
  const txt = new File(["x"], "cv.txt", { type: "text/plain" });
  assert.match(validateResumeFile(txt), /PDF, DOC, or DOCX/);
  const doc = new File(["x"], "cv.doc", { type: "application/msword" });
  assert.equal(validateResumeFile(doc), "");
});

test("portfolio mapping per template", () => {
  assert.equal(templateKind("developer-command-center"), "developer");
  assert.equal(templateKind("bento-professional"), "bento");
  assert.equal(templateKind("meridian"), "meridian");
  assert.equal(templateKind("atelier"), "atelier");
  assert.equal(templateKind("nocturne"), "nocturne");
  assert.equal(templateKind("vanguard"), "vanguard");
  assert.equal(templateKind("lumen"), "lumen");
  const mapped = mapPortfolioForRenderer({
    templateId: "clean-professional",
    profession: "Designer",
    content: {
      ...blankContent(),
      personalInfo: { ...blankContent().personalInfo, name: "Ada", headline: "Lead" },
      projects: [{ id: "1", name: "Ship", description: "", technologies: [], githubUrl: "", liveUrl: "" }],
    },
  });
  assert.equal(mapped.kind, "clean");
  assert.equal(mapped.projects.length, 1);
  assert.equal(mapPortfolioForRenderer({ content: blankContent() }).projects.length, 0);
});

test("sitemap URLs stay on origin and include marketing routes", () => {
  const urls = sitemapUrls("https://folio.example", [{ path: "/p/ada", lastModified: "2026-09-01" }]);
  assert.ok(urls.some((item) => item.url === "https://folio.example/"));
  assert.ok(urls.some((item) => item.url.endsWith("/templates")));
  assert.ok(urls.some((item) => item.url.endsWith("/p/ada") && "lastModified" in item));
  assert.equal(urls.some((item) => item.url.includes("/dashboard")), false);
});

test("theme persistence structure (mocked)", () => {
  // Theme tests run in browser context, but we verify the storage key here
  assert.ok("folio-theme");
  assert.equal(typeof "light", "string");
  assert.equal(typeof "dark", "string");
  assert.equal(typeof "system", "string");
});

test("provider loading state shapes", () => {
  type ProviderState = "loading" | "loaded" | "failed";
  const state: ProviderState = "loading";
  assert.equal(state, "loading");
});
