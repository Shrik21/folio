# Setup and Run Guide

## Two Codebases
Folio consists of two completely separate codebases that communicate over HTTP:
1. **Express Backend**: `D:\code\AI-Portfolio-Builder` (API server, database, auth)
2. **Next.js Frontend**: `D:\portfolio-builder` (App Router UI, client side)

## Environment Variables

### Backend (`D:\code\AI-Portfolio-Builder\.env`)
Required variables:
- `DATABASE_URL` (when using PostgreSQL)
- `DATABASE_PROVIDER` (`postgres` by default, or `mongo`)
- `MONGODB_URI` and `MONGODB_DATABASE` (when `DATABASE_PROVIDER=mongo`)
- `APP_URL`
- `PORT`
- `SESSION_SECRET`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`
- `GEMINI_API_KEY` (Required for resume parsing)
- `ADMIN_PASSWORD_HASH` (Optional scrypt hash; when set, it is used instead of `ADMIN_PASSWORD`)

### Frontend (`D:\portfolio-builder\.env.local`)
Required variables:
- `API_URL` (e.g. `http://localhost:3001`)

## Start Commands

Always use `pnpm` to manage packages in both repositories. If you do not have `pnpm` installed globally, you can use `npx pnpm`.

### Backend
1. Open terminal in `D:\code\AI-Portfolio-Builder`
2. Run `pnpm install`
3. If using PostgreSQL, run `pnpm --filter @workspace/db run push`. If using MongoDB, create a database/user in MongoDB Atlas and set `DATABASE_PROVIDER=mongo`, `MONGODB_URI`, and optionally `MONGODB_DATABASE=folio`; the API creates its collections and indexes on first request.
4. Run `pnpm run dev:api`
   - Backend will run on `http://localhost:3001`

### Frontend
1. Open terminal in `D:\portfolio-builder`
2. Run `npx pnpm install`
3. Run `npx pnpm dev`
   - Frontend will run on `http://localhost:3000`

## Gemini Resume Parsing
Folio allows users to upload a PDF or DOCX file to extract their experience and skills.
- The file is sent directly from the frontend to the backend via `multipart/form-data`.
- The backend parses the text and sends it to the Gemini API.
- The `GEMINI_API_KEY` must be set in the **backend** `.env` file. Do not set it in the frontend.
- If the key is missing or the API fails, a local fallback parser is used.

## Choosing MongoDB instead of PostgreSQL
MongoDB is the production store. It uses the same Google sessions, portfolios, admin statistics, public portfolio routes, and resume flow. Set `DATABASE_PROVIDER=mongo` and set `MONGODB_URI` to the Atlas connection string for cluster `folio-production-v2`. The database name is `folio` (`MONGODB_DATABASE`). The API reads that URI only from the environment and exits if it is missing. Do not commit the URI.

The move to `folio-production-v2` starts empty. Portfolios that exist only on the previous cluster are not copied, and that loss is accepted.

## Dark Mode
The frontend includes a full Light/Dark/System theme implementation.
- This is controlled by a `next-themes` switcher component in the navigation bar.
- To style custom components, use the CSS variables defined in `src/app/globals.css` (e.g. `bg-background`, `text-foreground`, `bg-surface`, `border-border`).

## Admin Access
The frontend includes an admin dashboard at `/admin/login`. The API accepts only `ADMIN_USERNAME` plus either `ADMIN_PASSWORD` or `ADMIN_PASSWORD_HASH` from the environment. There is no built-in administrator. If those variables are unset, login returns 503 in every environment, including development.

## Troubleshooting
- **Cannot Sign In / Invalid State Error**: Ensure both frontend and backend are running and that `API_URL` in frontend `.env.local` points correctly to the backend. Also, ensure you are accessing the frontend via `http://localhost:3000` exactly (not `127.0.0.1`).
- **OAuth Callback Error**: Double-check that your Google Cloud Console redirect URI precisely matches `http://localhost:3000/api/auth/google/callback`.
