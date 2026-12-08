# Isolated leftover import

`folio-project-import` is a leftover Lovable/TanStack copy. It is not part of the pnpm workspace, and Vercel and Render do not deploy it. Production Folio is `artifacts/portfolio-builder` and `artifacts/api-server`, with MongoDB on Atlas cluster `folio-production-v2` (database `folio`) via `MONGODB_URI`.

Administrator email, password, and `ADMIN_SESSION_SECRET`, plus `LOCAL_SESSION_SECRET`, come only from the environment. This copy does not contain a built-in account or signing secret.

# Welcome to your Lovable project

For complete installation, Supabase, AI, administrator, testing, and deployment instructions, read [END_TO_END_GUIDE.md](./END_TO_END_GUIDE.md).

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
