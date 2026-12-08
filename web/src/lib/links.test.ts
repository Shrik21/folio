import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { publicIndexablePaths } from "./utils";

const known = new Set([
  ...publicIndexablePaths,
  "/login",
  "/signup",
  "/onboarding",
  "/onboarding/upload",
  "/onboarding/details",
  "/onboarding/profession",
  "/onboarding/templates",
  "/onboarding/preview",
  "/dashboard",
  "/dashboard/portfolio",
  "/dashboard/content",
  "/dashboard/templates",
  "/dashboard/appearance",
  "/dashboard/domain",
  "/dashboard/analytics",
  "/dashboard/billing",
  "/dashboard/settings",
  "/admin",
  "/admin/login",
  "/p/",
  "/#",
  "/api/",
]);

function walk(dir: string, files: string[] = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (/\.(tsx|ts)$/.test(entry)) files.push(full);
  }
  return files;
}

test("internal hrefs point at known app routes", () => {
  const root = join(process.cwd(), "src");
  const unknown = new Set<string>();
  for (const file of walk(root)) {
    const text = readFileSync(file, "utf8");
    // Matches JSX props (href="/x", href={"/x"}) and link data objects (href: "/x").
    for (const match of text.matchAll(/href(?:=\{?|:\s*)"(\/[^"?#]*)/g)) {
      const href = match[1];
      if (href.startsWith("/p/") || href.startsWith("/api/") || href.startsWith("/#")) continue;
      const ok = [...known].some((route) => href === route || href.startsWith(`${route}/`) || (route.endsWith("/") && href.startsWith(route)));
      if (!ok) unknown.add(`${href} (${file})`);
    }
  }
  assert.deepEqual([...unknown], []);
});
