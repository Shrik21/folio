# Folio deployment

## Services

- Source repository: https://github.com/Shrik21/folio (branch `main`).
- Live API: https://folio-ai-api.onrender.com
- Health endpoint: https://folio-ai-api.onrender.com/api/health
- Atlas cluster: **folio-production-v2**. Database name: `folio`.
- The MongoDB user and password exist only inside the `MONGODB_URI` environment variable. Do not commit them.
- Frontend: https://folio-seven-delta.vercel.app
- Vercel project: `folio`, ID `prj_aTgry5pjEHOzFNduIZLr8iIgSMsV`.
- Vercel deployment: `dpl_DuJViB9rP7eLueT6PZZ63KpMq7dk`, production alias `https://folio-seven-delta.vercel.app`.

Moving to cluster `folio-production-v2` does not copy data. Portfolios and accounts that exist only on the previous cluster are not migrated. That loss is accepted.

The live API is https://folio-ai-api.onrender.com. `vercel.json` still rewrites `/api` to https://folio-api-t9uk.onrender.com and was left unchanged. `Cannot GET /` on the API host does not mean the API is offline. Health reports whether a Gemini key exists; it does not prove database connectivity or a successful AI generation.

## Environment configuration

Local configuration belongs in an untracked `.env`. Keep real credentials out of documentation and the frontend.

Render requires:

```dotenv
NODE_ENV=production
DATABASE_PROVIDER=mongo
MONGODB_DATABASE=folio
MONGODB_URI=<Atlas connection string for folio-production-v2>
SESSION_SECRET=<session signing secret>
GEMINI_API_KEY=<Gemini key>
GOOGLE_CLIENT_ID=<Google OAuth client ID>
GOOGLE_CLIENT_SECRET=<Google OAuth client secret>
APP_URL=https://folio-seven-delta.vercel.app
ADMIN_USERNAME=<administrator username>
ADMIN_PASSWORD=<administrator password>
# Or set ADMIN_PASSWORD_HASH=scrypt$<saltHex>$<hashHex> instead of ADMIN_PASSWORD.
```

There is no built-in administrator. Admin login returns 503 until `ADMIN_USERNAME` and either `ADMIN_PASSWORD` or `ADMIN_PASSWORD_HASH` are set in the host environment. GitHub sign-in additionally requires its own client ID and secret. Do not replace Render's platform-assigned `PORT` with the local development port.

On cluster `folio-production-v2`, allow the current API service's outbound addresses in Atlas network access. Do not write a developer machine address into this repository.

## Frontend and Google sign-in

`vercel.json` builds the Vite workspace and publishes `artifacts/portfolio-builder/dist/public`. `/api/*` is proxied to Render, and other application routes fall back to `index.html`, so direct links to login and dashboard work.

After the frontend deployment succeeds:

1. Render's `APP_URL` must be the actual frontend HTTPS origin, without a path.
2. In the Google OAuth web client, add `https://folio-seven-delta.vercel.app` as an authorized JavaScript origin and add the exact redirect URI `https://folio-seven-delta.vercel.app/api/auth/google/callback`.
3. Keep the existing localhost OAuth entries if local development is still needed.
4. Redeploy Render and verify sign-in from the frontend, portfolio editing, publishing, and resume parsing.

Vercel's production deploy is live from a CLI upload. Vercel's GitHub integration must still be granted access to `Shrik21/folio` before automatic Git-based deployments work. GitHub may require the account owner to confirm access before changing this installation.

## Database

Set `DATABASE_PROVIDER=mongo`. `MONGODB_URI` must be the connection string for Atlas cluster `folio-production-v2`, and `MONGODB_DATABASE` is `folio`. When MongoDB is selected and `MONGODB_URI` is missing, or is not a `mongodb://` or `mongodb+srv://` URL, the API refuses to start.

This cutover does not load the previous cluster or the old PostgreSQL copy. `scripts/migrate-postgres-to-mongo.mjs` remains available only for a separate PostgreSQL source you explicitly choose to load. It reads both URLs from the environment, never overwrites conflicting target records, and is not continuous synchronization. Do not point it at `folio-production-v2` as part of this move.
