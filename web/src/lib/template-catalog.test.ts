import assert from "node:assert/strict";
import { test } from "node:test";
import { definitionFromTemplate, templateCatalog, templateFromDefinition, themeFromDefinition, withCatalogData, type ApiTemplate } from "./template-catalog";

const base = { description: "A description long enough.", premium: false, accent: "#2f6fed", recommendedFor: [] as string[] };

test("uploaded HTML templates enter the catalog as sandboxed frames, not built-in layouts", () => {
  const [html] = withCatalogData([
    { ...base, id: "aurora-dev", name: "Aurora Dev", category: "Software Engineering", layout: "bundle", kind: "bundle", bundleVersion: 7, bundle: { entry: "index.html", files: 6, bytes: 15386 }, groups: ["technical"], source: "custom", hidden: false },
  ] satisfies ApiTemplate[]);
  assert.deepEqual(html.bundle, { version: 7, entry: "index.html", files: 6, bytes: 15386 });
  assert.deepEqual(html.groups, ["technical"]);
  assert.equal(html.layoutKind, "clean"); // only a fallback; the frame renders the HTML
});

test("built-in templates keep their local look, and colour-file uploads use their own theme", () => {
  const swiss = templateCatalog.find((template) => template.id === "swiss")!;
  const [builtIn, uploaded] = withCatalogData([
    { ...base, id: "swiss", name: "Swiss", category: "Design & Creative", layout: "minimal", kind: "layout", premium: false },
    { ...base, id: "sunset-pro", name: "Sunset Pro", category: "Marketing & Sales", layout: "split", kind: "layout", groups: ["non-technical"], theme: { base: "light", bg: "#fff7ed", accent: "#c2410c" } },
  ] satisfies ApiTemplate[]);
  assert.equal(builtIn.bundle, undefined);
  assert.deepEqual(builtIn.theme, swiss.theme);
  assert.equal(uploaded.bundle, undefined);
  assert.equal(uploaded.layoutKind, "split");
  assert.equal(uploaded.theme.bg, "#fff7ed");
  assert.equal(uploaded.theme.accent, "#c2410c");
});

test("colour files can't smuggle in anything but colours, fonts and a radius", () => {
  const theme = themeFromDefinition({ bg: "red; background: url(https://evil.example)", accent: "#abc", radius: 99, headingFont: "Comic Sans" as never, bodyFont: "playfair" });
  assert.notEqual(theme.bg, "red; background: url(https://evil.example)");
  assert.equal(theme.accent, "#abc");
  assert.notEqual(theme.radius, "99px");
  assert.match(theme.body, /playfair/);
  assert.doesNotMatch(theme.display, /Comic/);
});

test("premium drafts keep their own layouts instead of falling back to clean", () => {
  for (const id of ["meridian", "atelier", "nocturne", "vanguard", "lumen"] as const) {
    const [entry] = withCatalogData([
      { ...base, id, name: id, category: "Design & Creative", layout: id, kind: "layout", premium: true },
    ] satisfies ApiTemplate[]);
    assert.equal(entry.layoutKind, id);
    assert.equal(entry.premium, true);
  }
});

test("every built-in template downloads as a file that reproduces its look", () => {
  for (const template of templateCatalog) {
    const again = templateFromDefinition(definitionFromTemplate(template));
    assert.deepEqual(again.theme, template.theme, template.id);
    assert.equal(again.layoutKind, template.layoutKind, template.id);
  }
});
