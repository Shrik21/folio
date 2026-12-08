# Admin login error fix — 2026-10-08

The login page displayed an entire upstream HTML error document. The shared error reader accepted raw HTML as a user-facing message. Admin API requests also timed out during service startup.

## Changes

- Reject HTML and oversized messages in shared API error normalization; preserve ordinary JSON credential/validation errors.
- Show a concise retry message for 502/503/504 and network failures.
- Limit login requests to 65 seconds and mark the message as an accessible alert.
- Add a regression test covering HTML, oversized responses and valid credential errors.
- Simplify the existing Render `folio-api` startup command to `node --env-file-if-exists=.env --enable-source-maps artifacts/api-server/dist/index.mjs`. This preserves the environment-file behavior without downloading pnpm at runtime. Credentials, branch, database, plan and permissions remain unchanged.

## Verification

20 frontend tests pass; TypeScript and targeted ESLint pass; Vercel production build passes. Before the startup change, the recovered admin session endpoint returned 200. Render logs showed a hibernation instance downloading pnpm before starting the server; this adds startup delay but does not establish the exact cause of every gateway failure.

Frontend deployment: `dpl_BmydXXtA2PbKJ1sQNH5jZeQgATat`.
Render configuration deployment: `dep-db3u0fk9v7es738dhqtg`.

Both deployments are live. The production login page was checked with one deliberately invalid, fictional credential pair: it showed the short “Invalid admin credentials” message, not HTML. Render recorded HTTP 401 in 6 ms. Test fields were cleared afterward. Screenshot: `D:\freelance\ADMIN_LOGIN_FIXED.jpg`. Successful login with the user's real password was not tested.

Free Render instances can still sleep. This change reduces startup overhead and prevents raw server documents from appearing in the login form; it does not promise always-on availability. No user password was read or changed.
