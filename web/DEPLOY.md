# Deploy the Folio frontend on Vercel

This directory is the Next.js app. Vercel should build it from Git with the repository root left as the monorepo and this folder set as the project root. Do not point the existing root `vercel.json` project at this app; that file deploys a different frontend.

## Project settings

| Setting | Value |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | `web` |
| Install Command | `pnpm install --frozen-lockfile` |
| Build Command | `pnpm build` |
| Output Directory | leave empty (Next.js default) |
| Node.js | 22.x |

`pnpm build` runs `next build`. The included `pnpm-lock.yaml` is the lockfile for this directory. `web/package.json` pins `packageManager` to pnpm 10.34.9 so Corepack does not download a newer major. `web/pnpm-workspace.yaml` lists `packages: ["."]` and keeps the install inside `web/` so it does not join the repository workspace at the root. `web/vercel.json` sets the Next.js install and build commands for this directory; the repository-root `vercel.json` belongs to a different frontend.

## Environment variables

Set these on the Vercel project (Production, and Preview if previews should call the API). Names only; values live in Vercel, not in git.

- `API_URL`
- `NEXT_PUBLIC_APP_URL`
- `GEMINI_API_KEY`
- `GOOGLE_CLIENT_ID`

`API_URL` and `NEXT_PUBLIC_APP_URL` are read by this app (`API_URL` is the Express API origin used for `/api` rewrites). Do not commit `.env`, `.env.local`, or any file other than `.env.example`.
