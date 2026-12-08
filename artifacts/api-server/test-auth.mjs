import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

// Run the TypeScript suite in place. Bundling it rewrites import.meta.url, so the
// ZIP fixture path breaks, and it also breaks pdf-parse and pino's relative files.
const require = createRequire(import.meta.url);
const tsx = require.resolve("tsx/cli");
const result = spawnSync(process.execPath, [tsx, "--test", "tests/all.test.ts"], {
  stdio: "inherit",
  env: {
    ...process.env,
    // db/src/index.ts refuses to load without a URL unless Mongo is selected.
    // These tests never open this database.
    DATABASE_URL: process.env.DATABASE_URL || "postgresql://127.0.0.1:5432/unused",
  },
});
process.exitCode = result.status ?? 1;
