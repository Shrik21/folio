# Update an existing portfolio from a resume

## October 8, 2026 — review and combined release

Final frontend deployment: `dpl_2yaKp8dtKN8xa7Yt5wdF2z6wx79j`
(`folio-dorktff90-shreyanshkumar2025-9155s-projects.vercel.app`), READY and
promoted to `https://folio-seven-delta.vercel.app`.
Backend: commit `f327a12`, Render deploy `dep-db3gvj3l550s73aghn20`, live.

Both resume reports were reviewed against the current source, including Claude's
additional template-admin work. The following integration issues were fixed:

- Added `TEMPLATE_API_URL` and shared API routing so browser requests and
  server-rendered pages use the same updated template/portfolio backend.
- Kept existing user sign-in and admin login on their original API. The new
  backend verifies existing signed admin cookies with that login service;
  verification errors fail closed. No new admin password or dev access was enabled.
- Passed resolved uploaded templates into the public gallery and full preview;
  these previously fell back to the built-in default look.
- Cleared the template-cache timeout timer after requests complete.
- Fixed the existing admin-overview and theme-switcher lint errors.

Verification for this release:

- Frontend: **15 tests passed**, full ESLint passed, TypeScript passed.
- Backend: **19 tests passed**, TypeScript and production build passed.
- Registry regression: add, restyle, hide, restore and delete passed with an
  in-memory store, not the production database.
- Browser review: zero writes before approval; refresh retained section choices;
  a failed save retained the review; retry made exactly one fictional write,
  preserving the address, template, views and unselected introduction.
- Custom-template gallery and full preview: uploaded minimal layout, warm
  background, monospace heading and zero corner radius verified in the DOM.
- Loaded resume review and uploaded-template gallery: no horizontal DOM overflow
  at 390px mobile and 768px tablet widths. Temporary viewport overrides were reset.
- Live Gemini upload: **1 role, 1 project, 3 skills, 1 education entry**;
  headline and summary present, no basic-parser fallback warning, clean console.
  The fictional production draft was closed without saving or publishing.
- Production `/api/templates`: 200 with 24 registry entries.
- Unauthenticated `/api/admin/templates`: 401 (not an unprotected admin API).

The template registry uses the existing MongoDB database; no portfolio content
was migrated or overwritten. Template-admin mutations were tested in memory,
not against live templates. A real production admin upload was not performed:
the local environment has no admin password, and existing credentials were not
changed. Sign in using the existing admin account to manage live templates.

The code-review skill identified the routing/rendering integration gaps; the
Vercel and Render deployment skills guided scoped routing, access checks and
deployment verification. The React review guided hydration-safe theme rendering.

The historical deployment section below describes the earlier resume-only
release. The combined release also changes template backend/schema code.

## What changed

The dashboard now includes **Update from resume** at `/dashboard/import`,
accessible from the sidebar, mobile navigation, and Overview actions.

1. Upload a PDF or DOCX, up to 10 MB.
2. The existing authenticated Gemini parser extracts the new resume.
3. Compare current and imported text, and select sections to replace.
4. Preview the selected result in the existing template.
5. Confirm review, then choose **Publish changes** for a published portfolio
   or **Save changes** for an unpublished draft.

Importing and reviewing never write to the portfolio API. A review draft is
retained in this browser tab's session storage for up to 24 hours, survives
refresh and dashboard navigation, and is cleared on sign-out. This is not a
cloud-saved draft; closing the tab discards it. Existing content changes only
after the explicit final approval.

## Data protection

- Unselected sections are unchanged.
- Missing imported sections cannot erase existing lists.
- Empty imported profile and link fields preserve current values.
- The existing avatar and matching project images are retained.
- Selected list sections replace the complete list; they do not append duplicates.
- Portfolio ID, URL, template, publication status, and view count are preserved.
- A fresh read checks for newer edits before applying a review. If newer edits
  are found, the import is blocked until it is discarded and recreated.
- This check is best-effort, not an atomic server-side version lock: the
  existing backend has no conditional-update contract.
- Failed saves keep the review available for retry.

## Files

- `src/app/(app)/dashboard/import/page.tsx` and `layout.tsx`
- `src/lib/resume-update.ts` and `resume-update.test.ts`
- `src/lib/api.ts`: real multipart file upload instead of the unused JSON stub
- `src/components/dashboard-shell.tsx` and dashboard Overview: entry points
- `src/lib/auth-client.tsx`: clear review data on sign-out
- `package.json`: include the new unit tests
- `.vercelignore`: exclude local environment files, review assets, docs, and
  local test scripts from deployment uploads
- `scripts/resume-update-mock.mjs`: fictional, localhost-only verification API

## Verification

- TypeScript and targeted ESLint: passed.
- Unit tests: 13 passed.
- Production Next.js build: passed.
- Browser upload and review against the fictional test API: passed.
- Zero portfolio writes before explicit approval: verified.
- Failed save retained review; retry succeeded: verified.
- Successful selected update: exactly one write, unchanged URL/template/views,
  manually customized introduction retained, experience updated.
- Browser refresh restored section choices: verified.
- Newer portfolio edits blocked a stale import: verified.
- Saving an unpublished draft did not publish it: verified.
- Mobile 390px and tablet 768px DOM overflow checks: passed.
- Browser console: no errors or warnings during local verification.
- Mobile screenshot capture timed out in the browser extension; visual
  screenshot-based mobile verification could not be completed.

No real portfolio data was changed during these tests. The existing backend
and the isolated Gemini import route are reused without a schema migration.

## Deployment

- Vercel deployment `dpl_7ki89gH2ug6RL1yfDin2SavAidHx`: READY.
- Promoted to the existing Folio production project.
- Live page: https://folio-seven-delta.vercel.app/dashboard/import
- New route returned HTTP 200; the production alias resolves to this release.
- The existing isolated Gemini rewrite for `/api/resume/parse` is retained.
- Backend business logic and database schemas were not changed.

The frontend-design skill guided the restrained, section-based comparison UI;
the React review checklist guided derived previews, event-driven updates,
semantic controls, and cancellation of extraction when leaving the page.
