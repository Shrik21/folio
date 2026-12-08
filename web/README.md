# Folio frontend

Next.js 16.3.5 App Router frontend for the Folio portfolio builder. It talks to the existing Express API in `D:\code\AI-Portfolio-Builder` (or any deployment of that API) through `/api` rewrites.

The frontend does not replace the backend. Publishing, sessions, and public pages are persisted in PostgreSQL by Express.

## Architecture

- **This app** renders marketing pages, auth, onboarding, the dashboard, and `/p/[slug]`.
- **Express** owns OAuth, HttpOnly sessions, portfolio CRUD, publish/unpublish, and public reads.
- Browser calls stay same-origin: `fetch('/api/...')` with cookies. Next.js rewrites `/api/:path*` to `API_URL`.

## Prerequisites

- Node.js 22+
- pnpm
- A running Folio API (`pnpm --filter @workspace/api-server run dev` from the backend repo)
- PostgreSQL as required by that API

## Setup

```bash
pnpm install
copy .env.example .env.local
```

Set:

```
API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

On the API, set `APP_URL=http://localhost:3000` so OAuth cookies and callbacks match this origin. Register Google/GitHub redirect URIs as `http://localhost:3000/api/auth/<provider>/callback`.

```bash
pnpm dev
```

Open `http://localhost:3000`. Keep the API on port 3001.

## Commands

```powershell
pnpm lint
pnpm exec tsc --noEmit
pnpm test
pnpm build
```

`pnpm start` serves the production build.

## Authentication notes

- Customer sign-in is Google or GitHub through the API. There is no password signup.
- Private routes (`/dashboard`, `/onboarding`) wait for `/api/auth/session` and send unauthenticated users to `/login`.
- Those routes are `noindex` and listed in `robots.ts`.

## Public portfolios and views

- `GET /api/public/portfolios/:slug` returns a published portfolio and does **not** increment views (safe for metadata and crawlers).
- `POST /api/public/portfolios/:slug/views` records a visit from the public page.
- Unpublished or unknown slugs render the not-found page.
- `GET /api/public/portfolios` lists published slugs for the sitemap.

## Deployment

1. Deploy the Express API with `DATABASE_URL`, `SESSION_SECRET`, `APP_URL` (the public HTTPS origin of this frontend), and provider secrets.
2. Deploy this Next.js app with `API_URL` pointing at that API and `NEXT_PUBLIC_APP_URL` set to the public frontend origin.
3. Proxy `/api` to Express if you do not use the Next rewrite (include cookies).
4. Production requires HTTPS.

## Known limitations

- Resume parsing does not extract document text; users enter details manually.
- Premium templates cannot be published; Studio checkout and custom domains are not implemented.
- Analytics are a single view counter, including repeat visits.
- JSON-LD is escaped, but you should still avoid publishing secrets in portfolio fields.

Do not commit `.env.local` or other secret files.
