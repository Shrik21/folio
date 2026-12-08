import { test } from "node:test";
import assert from "node:assert/strict";

test("MongoDB URI is read only from the environment and fails fast when missing", async () => {
  process.env.DATABASE_URL ??= "postgresql://127.0.0.1:5432/unused";
  const { requireMongoUri } = await import("@workspace/db");
  assert.throws(
    () => requireMongoUri({ DATABASE_PROVIDER: "mongo" }),
    /MONGODB_URI must be set/,
  );
  assert.throws(
    () => requireMongoUri({ MONGODB_URI: "postgres://localhost/folio" }),
    /mongodb:\/\/ or mongodb\+srv:\/\//,
  );
  const local = "mongodb://127.0.0.1:27017";
  assert.equal(requireMongoUri({ MONGODB_URI: local }), local);
});
