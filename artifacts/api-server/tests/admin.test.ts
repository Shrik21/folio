import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { scryptSync, randomBytes } from "node:crypto";
import express from "express";
import cookieParser from "cookie-parser";
import { AdminLoginBody } from "@workspace/api-zod";

function generatedCredential(bytes = 18) {
  return randomBytes(bytes).toString("base64url");
}

describe("Admin API", () => {
  test("Accepts a username and password of any non-empty value", () => {
    const username = generatedCredential(8);
    const password = generatedCredential();
    const parsed = AdminLoginBody.safeParse({ username, password });
    assert.equal(parsed.success, true);
    if (parsed.success) {
      assert.equal(parsed.data.username, username);
      assert.equal(parsed.data.password, password);
    }
  });

  test("Requires username and password", () => {
    const parsed = AdminLoginBody.safeParse({ username: "admin" });
    assert.equal(parsed.success, false);
  });
});

function scryptHash(password: string) {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 32);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

async function loginApp() {
  process.env.DATABASE_URL ??= "postgresql://127.0.0.1:5432/unused";
  process.env.APP_URL = "http://localhost:5173";
  process.env.NODE_ENV = "development";
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32 || process.env.SESSION_SECRET.startsWith("replace-")) {
    process.env.SESSION_SECRET = generatedCredential(32);
  }
  const { default: adminRouter } = await import("../src/routes/admin.ts");
  const { authConfig } = await import("../src/lib/auth.ts");
  const app = express();
  app.use(cookieParser(authConfig.sessionSecret));
  app.use(express.json());
  app.use("/api", adminRouter);
  const server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const base = `http://127.0.0.1:${address.port}`;
  const request = (body: unknown) => fetch(`${base}/api/admin/login`, {
    method: "POST",
    headers: { origin: "http://localhost:5173", "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const close = () => new Promise<void>((resolve, reject) => {
    server.closeAllConnections();
    server.close((error) => error ? reject(error) : resolve());
  });
  return { request, close };
}

describe("Admin login credentials", { concurrency: false }, () => {
  test("development mode rejects a missing administrator instead of a built-in account", async () => {
    delete process.env.ADMIN_USERNAME;
    delete process.env.ADMIN_PASSWORD;
    delete process.env.ADMIN_PASSWORD_HASH;
    process.env.NODE_ENV = "development";
    const app = await loginApp();
    try {
      const response = await app.request({ username: generatedCredential(8), password: generatedCredential() });
      assert.equal(response.status, 503);
      const body = await response.json();
      assert.match(body.message, /not configured/i);
    } finally {
      await app.close();
    }
  });

  test("accepts only the environment password and can verify a scrypt hash", async () => {
    const username = generatedCredential(8);
    const password = generatedCredential();
    const otherPassword = generatedCredential();
    const hashedPassword = generatedCredential();
    process.env.ADMIN_USERNAME = username;
    process.env.ADMIN_PASSWORD = password;
    delete process.env.ADMIN_PASSWORD_HASH;
    const app = await loginApp();
    try {
      const wrong = await app.request({ username, password: otherPassword });
      assert.equal(wrong.status, 401);
      const right = await app.request({ username, password });
      assert.equal(right.status, 200);
      process.env.ADMIN_PASSWORD_HASH = scryptHash(hashedPassword);
      delete process.env.ADMIN_PASSWORD;
      const hashed = await app.request({ username, password: hashedPassword });
      assert.equal(hashed.status, 200);
      const plaintextRejected = await app.request({ username, password });
      assert.equal(plaintextRejected.status, 401);
    } finally {
      delete process.env.ADMIN_USERNAME;
      delete process.env.ADMIN_PASSWORD;
      delete process.env.ADMIN_PASSWORD_HASH;
      await app.close();
    }
  });
});
