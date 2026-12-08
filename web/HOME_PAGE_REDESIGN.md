# Home Page Redesign — Summary

**Date:** 26–27 Sep 2026
**Project changed:** Next.js frontend at `D:\portfolio-builder`, plus **one** backend file: the template list in `D:\code\AI-Portfolio-Builder\artifacts/api-server/src/lib/portfolio-catalog.ts` (Update 4)
**Not changed in the redesign rounds:** any other backend code, and the older Vite frontend (`artifacts/portfolio-builder`). Update 5 below subsequently fixes the backend resume importer.

> **Which project?** `SETUP_AND_RUN.md` says the live frontend is the Next.js app at `D:\portfolio-builder`, which talks to the backend in `D:\code\AI-Portfolio-Builder`. You confirmed that this is the frontend to redesign.

## Update 10: ZIP template review, hardening and live deployment (October 8, 2026)

The ZIP feature from Update 9 is now deployed on `https://folio-seven-delta.vercel.app`. Admin entry: `/admin/login`, then `/admin/templates`. The 6-file Aurora sample passed category resolution, full section rendering and browser desktop/phone checks. Existing production portfolios were not modified for testing.

Fixed unsafe placeholder contexts (scripts/styles/event handlers/unquoted attributes/dynamic tags), unsafe and duplicate ZIP paths, empty deflated files, invalid resource-URL handling and unbounded caches. Added portable sample/regression tests and real-route in-memory upload/save/download/hide/show/delete smoke checks. Updated admin guidance and `TEMPLATES_GUIDE.md` with the correct sandbox limits: fetch/XHR and parent/cookie access are blocked, but permitted resources can still make outbound requests, so uploaded code must be trusted.

Verification: 32 backend tests, 19 frontend tests, TypeScript, lint and both production builds pass. Browser theme toggle and save passed with fictional data, no console errors, and no mobile horizontal overflow. Backend source commit `397eb86`; Render deployment `dep-db3mt7tg1s2s73b3p050` live; Vercel deployment `dpl_GyGofN3WMALuo3siF2xyPx49eT99` READY/promoted. Render's first activation timed out; direct Node startup removed a runtime pnpm download and the retry succeeded. No secrets, paid plan or database access permissions were changed. The sample is available for download but was not installed into the production catalog.

Full verification, limitations and rollback notes: `D:\freelance\ZIP_TEMPLATES_VERIFICATION.md`.

## Update 9: Upload HTML, CSS and JavaScript templates as a ZIP (October 8, 2026)

In **Admin → Templates** you can now drop a **ZIP of HTML, CSS and JavaScript** that includes a small manifest naming the template's category. Folio reads it, files the template in that category, and makes it available everywhere, with no code change or restart. This is in addition to the colours-file upload from Update 7. **These changes are local; nothing from this round was deployed.** The full how-to is in `TEMPLATES_GUIDE.md`.

### How it works
- **The ZIP:** `folio-template.json` (id, name, description, **category**), `index.html`, plus any `.css`, `.js`, images and fonts. A ZIP made by "compress this folder" works too.
- **The category:** the manifest can say `"developers"`, `"designers"`, `"nurses"`, `"lawyers"` and so on. Folio maps it to one of its 12 categories and decides **Technical / Non-technical** itself. An unknown word is refused with the full list.
- **Personal details:** `index.html` uses placeholders: `{{name}}`, `{{headline}}`, `{{#experience}}…{{/experience}}`, `{{#projects}}…`, `{{#skills}}{{.}}{{/skills}}`, `{{#links.github}}…`, with `{{hasProjects}}`-style flags so empty sections can disappear. The same data is available to JavaScript as `window.FOLIO`. Everything is escaped, so a person's text can't break the page.
- **Upload flow:** drop the ZIP, the server checks it, and you see a **desktop and phone preview** with sample content, the resolved category and group, a file list, and **"Things to check"** warnings. Nothing is saved until you click **Add template**.
- **Managing:** each card shows *Uploaded HTML template*, its usage, and **Download ZIP**, **Hide** and **Delete**. Uploading a ZIP with a built-in's id replaces that built-in, and **Reset** brings it back.
- **Where it appears:** the gallery (Technical / Non-technical filters and category chips), full previews, the setup and dashboard pickers (with *In use*), dashboard previews and Appearance (desktop, tablet and mobile), and public portfolio pages.
- **Sample:** **Sample ZIP** in the admin page, from `public/samples/folio-template-sample.zip` (source in `samples/html-template/`). It's "Aurora Dev", a developer template with a gradient hero, project cards and a scroll-reveal timeline. Its JavaScript sets the title, switches themes and reveals sections on scroll.

### Safety
- **JavaScript runs in a sandbox.** Each template is shown in an `<iframe sandbox="allow-scripts …">` **without** `allow-same-origin`. From inside, I tested that these are blocked: the parent page, the top window, cookies, `localStorage`, `fetch` and `XMLHttpRequest` (including to Folio's own API and to other sites). Folio's own pages are never reachable.
- **A strict Content-Security-Policy** is built into every template page: no network requests, frames or forms; scripts only from cdnjs.cloudflare.com, cdn.jsdelivr.net and unpkg.com; styles also from Google Fonts; images from the ZIP or `https`.
- **ZIP protection:** passwords, shortcuts (symbolic links), unsafe paths (`../`), ZIP64, "zip bombs" and bad checksums are refused before anything is unpacked. Limits: ZIP 4 MB, 80 files, 1 MB per file, 3 MB unpacked, only listed file types.
- **People's data:** placeholders always HTML-escape (raw `{{{x}}}` is treated as escaped); links are limited to `http(s)`; the data object is embedded so it can't close a script tag; the placeholder engine can't reach inherited properties like `constructor`.
- **Admins only** upload; changes must come from Folio's own site. A malformed template can't slow rendering (patterns are bounded, loops and output are capped).

### Backend changes (`D:\code\AI-Portfolio-Builder`)
- **New:**
  - `lib/zip-reader.ts`: strict ZIP reader.
  - `lib/template-bundle.ts`: ZIP checks, the manifest and category mapping.
  - `lib/template-render.ts`: placeholders, file inlining, the content policy and upload warnings.
  - `lib/template-constants.ts`: shared category, group and layout lists.
  - `routes/template-render.ts`: `POST /api/templates/:id/render { content, profession } → { html }` (public).
  - `tests/template-bundle.test.ts`.
- **Changed:**
  - `lib/template-registry.ts`: an HTML template is a third kind of template alongside built-in and colours-file ones. It stores the ZIP separately from the template list.
  - `routes/admin-templates.ts`: ZIP upload on validate and save, and `GET /api/admin/templates/:id/bundle` to download the ZIP.
  - `routes/portfolios.ts`: `/api/templates` reports `kind`, `bundleVersion` and `bundle`.
  - `lib/db`: a `template_bundles` MongoDB collection (created automatically) and a Postgres table.
- **Note for Postgres:** run `pnpm --filter @workspace/db run push` once to create `template_bundles`.

### Frontend changes (`D:\portfolio-builder`)
- **New:**
  - `src/components/bundle-frame.tsx`: the sandboxed frame (fetches the filled page and caches it).
  - `src/lib/template-catalog.test.ts`.
  - `samples/html-template/` and `public/samples/folio-template-sample.zip`.
- **Changed:**
  - The admin Templates page: ZIP and JSON upload, previews, warnings and downloads, plus docs for both routes.
  - `PortfolioRenderer`: uses the frame for HTML templates (full window on a page, 900px in previews).
  - `src/lib/template-catalog.ts` and `admin-api.ts`: HTML template support.
  - Public portfolio pages: render the HTML on the server, so the page arrives complete.
  - `src/lib/api-routing.ts`: **fixed a deployment gap.** `/api/templates/:path*` is now in the list that sends template requests to the updated API service. Without it, a deployed site would send the render request to the old service.

### Checked
- **Tests:** backend 29/29 (10 new: ZIP safety, manifest and categories, placeholders, sanitising, the finished page, and upload warnings). Frontend 19/19 (4 new). Backend typecheck, frontend typecheck, full lint and the production build (44 pages) all pass.
- **End to end,** on a **temporary local MongoDB** with fictional data, because Atlas still blocks this computer's IP. The test database and data were deleted afterwards.
  - **API:**
    - the sample ZIP validates with no warnings
    - saving, the public list, rendering, and download (byte-identical to the upload)
    - all the refusal cases: not a ZIP, a `.php` file, no manifest, unknown category, an unclosed placeholder, an oversized file, a `../` path
    - category mapping for designers, nurses, universal and cloud
  - **Admin page:** a folder-wrapped ZIP was uploaded through the real page, previewed on desktop and phone, filed as "Design & Creative · Non-technical", and saved.
  - **User side:** a test user chose the uploaded templates in the picker (with Technical / Non-technical filtering), applied them, published, and saw the template in the dashboard, Appearance (mobile width), the live editor preview (typing changed it) and the public page.
  - **Sandbox:** template JavaScript ran (title, theme toggle, scroll reveal), while the parent, top window, storage, cookies and network were blocked.
- **Fixed while testing:** the upload checker reported "localStorage isn't available" for the word in a comment, so it now ignores comments. Stray scrollbars in thumbnails are hidden.

### Known limits
- HTML templates are single-page.
- The category list is fixed.
- Home, Features, Pricing and About still say "24 templates, 13 free" (the gallery counts everything).
- The page around the frame supplies the SEO title and structured data, not the template's own HTML.
- **To go live:** redeploy the backend (the Render service) and the frontend. MongoDB creates the new collection by itself.

## Update 8: Reviewed, fixed and deployed the combined release (October 8, 2026)

- Reviewed both resume reports and Claude's template-management source.
- Fixed template API routing for browser and server-rendered pages, while keeping
  existing sign-in/admin login on the original service.
- Added safe delegation of existing admin-session verification, with failure
  denying access; did not add credentials or enable development admin access.
- Fixed uploaded template rendering in gallery cards and full previews.
- Fixed the template-cache timer and the two existing React lint errors.
- Frontend: 15 tests, full lint and typecheck passed; Vercel build passed.
- Backend: 19 tests, typecheck and build passed; commit `f327a12` is live in Folio.
- Real Gemini smoke test imported role/project/skills/education successfully;
  the fictional draft was not saved or published.
- Resume-review browser test confirmed explicit approval, failed-save recovery,
  preserved section choices, and one successful fictional write.
- No real portfolio content or live template definitions were modified by tests.
- See `RESUME_UPDATE_FEATURE.md`, `TEMPLATES_GUIDE.md`, and backend
  `docs/RESUME_IMPORT_FIX.md` for deployment details and verification limits.

## Update 7: Upload-based template management in the admin panel (October 7, 2026)

You can now **add, update, hide, restyle, reset and delete templates by uploading a small JSON file** in the admin panel, at `/admin/templates`. No code changes or restarts are needed. The full how-to is in **`TEMPLATES_GUIDE.md`**.

### How it works
- **The file:**
  - A template file picks one of the 12 layouts and sets the colours, fonts and corner radius.
  - It also sets the name, description, Technical/Non-technical group, category, free or Studio, and "recommended for".
  - It can't contain HTML, CSS or scripts. The server checks every field against strict lists.
- **Storage:** uploads go in the database (the `template_definitions` collection in MongoDB; a matching Postgres table is also defined). They're merged with the 24 built-ins.
- **Upload flow:** choose or drop a file, and the server checks it.
  - If anything is wrong, every problem is listed by field.
  - Otherwise you see a live **desktop and phone preview** with sample content, plus a **WCAG contrast check**.
  - Nothing is saved until you click **Add template** or **Save changes**.
- **Template list:**
  - A live thumbnail of every template.
  - A *Built-in*, *Uploaded* or *Restyled* label.
  - **How many portfolios use it**, and how many of those are published.
  - Filters and search.
- **Actions:**
  - **Download:** saves any template as a file, built-ins included. All 24 built-ins download as valid files that reproduce exactly the same look.
  - **Hide / Show**.
  - **Delete:** uploaded templates only.
  - **Reset:** restores a restyled built-in to its original look.
  - Delete and Reset ask for confirmation and say which portfolios are affected.
- **Rules:**
  - A hidden template can't be newly chosen, but portfolios already using it keep their look and can still be edited.
  - Studio templates, uploaded or built-in, still can't be published.
  - A portfolio whose template is deleted falls back to the Clean Professional look and needs a new template before it can be published again.
- **Where uploads appear:**
  - the template gallery and its full previews
  - the setup and dashboard pickers
  - the dashboard previews
  - public portfolio pages (`/p/...`)
- **If the database is down:** the site keeps working with the built-ins. The first request waits up to 4 seconds, then falls back.

### Backend changes (`D:\code\AI-Portfolio-Builder`)
- **New:**
  - `artifacts/api-server/src/lib/template-registry.ts`: validation, merging, caching, and storage for both MongoDB and Postgres.
  - `artifacts/api-server/src/routes/admin-templates.ts`: these admin-only endpoints.
    - `GET /api/admin/templates`
    - `POST /api/admin/templates/validate`
    - `PUT /api/admin/templates/:id`
    - `PATCH /api/admin/templates/:id/visibility`
    - `DELETE /api/admin/templates/:id`
    - Changes must come from Folio's own site.
  - `lib/db/src/schema/templates.ts`: the Postgres table.
  - `tests/templates.test.ts`.
- **Changed:**
  - `routes/portfolios.ts`:
    - `/api/templates` now includes uploaded templates and flags hidden ones.
    - Create, update and publish check the merged list.
    - Content edits no longer re-check an unchanged template.
  - `lib/portfolio-access.ts`: `publicationError` accepts the resolved template.
  - `lib/db/src/mongo.ts`: the template store and usage counts.
  - `routes/index.ts`.
- **Also fixed this round:**
  - `lib/db/src/mongo.ts`: a failed MongoDB connection is no longer cached forever, so the API reconnects by itself once Atlas is reachable.
  - `artifacts/api-server/src/app.ts`: the error handler now logs the real cause of errors.

### Frontend changes (`D:\portfolio-builder`)
- **New:**
  - `src/app/(admin)/admin/templates/page.tsx`
  - `src/components/admin-header.tsx`: shared admin navigation, also used on the admin Dashboard.
  - `TEMPLATES_GUIDE.md`
- **`src/lib/template-catalog.ts`:**
  - turns a template file into a look, and a look back into a file
  - a safe colour check
  - font and layout lists
  - a contrast helper
  - `withCatalogData` now builds uploaded templates from the API
- **`src/lib/use-templates.ts`:** one shared, cached request, plus `useTemplate(id)`.
- **`PortfolioRenderer`:** takes an optional `template`. Every screen that renders a portfolio now passes the resolved one: dashboard Overview, Content, Appearance, Publishing, Update from resume and Templates; setup welcome, details and preview; the picker; the public page; and the gallery.
- **Hidden templates:** filtered out of the pickers and the gallery.
- **`src/lib/admin-api.ts`:** the template API helpers.

### Checked
- **Backend:** typecheck passes, and 17/17 tests pass (4 new: file validation, injection attempts, error messages, and publishing rules).
- **Frontend:** typecheck passes, 13/13 tests pass, and the production build passes (44 pages). Lint is clean on every changed file; the only errors are the two pre-existing ones in the admin Dashboard and the theme switcher.
- **End to end:** run against a **temporary local MongoDB** with a fictional test user, because Atlas is blocking this computer's IP address. The temporary database and test data were deleted afterwards.
  - **Admin endpoints:**
    - require a login, and changes from other sites are rejected
    - bad files get a list of problems
    - save, hide, show, restyle and reset all work
    - a mismatched id is rejected
  - **User side:**
    - a hidden template can't be chosen
    - an uploaded free template can be published
    - content can still be edited while the template is hidden
    - Studio templates can't be published
  - **Browser:**
    - admin login, then the broken-file error, the upload preview and the contrast check, then save
    - the gallery, the technical filter and the preview page all show uploads
    - the user's dashboard and picker (with *In use*) show them
    - applying an uploaded template restyles the public page
    - no console errors
- **Graceful fallback:** with Atlas blocked, `/api/templates` still serves the 24 built-ins.

### Known limits
- Uploads restyle one of the 12 layouts; a brand-new page structure still needs code.
- The category list is fixed.
- Marketing pages (Home, Features, Pricing, About) still describe the built-in set ("24 templates, 13 free").
- When an admin is logged in, the portfolio API acts as a "demo-user". That's existing behaviour, so use a separate browser profile to test as a normal user.

## Update 6: Update an existing portfolio from a new resume — October 7, 2026

- Added **Update from resume** to the dashboard navigation and Overview.
- Upload, AI extraction, side-by-side section comparison, selective replacement,
  and a preview using the existing portfolio template.
- Published content stays unchanged during review; an explicit **Publish changes**
  action applies it. Draft portfolios use **Save changes**, without publishing.
- Review drafts survive refresh in this browser tab for up to 24 hours; this is
  browser storage, not a separate cloud draft.
- Missing sections and empty imported profile/link fields are kept intact.
- Existing URL, template, avatar, view count, and unselected content are preserved.
- Added regression tests, multipart upload handling, stale-review detection,
  retry-safe errors, and sign-out cleanup.
- Verification: 13 unit tests, targeted lint, typecheck, production build,
  selective replacement, zero writes before approval, save-failure retry,
  refresh recovery, stale-review blocking, and unpublished-draft saving passed.
- Deployed to https://folio-seven-delta.vercel.app/dashboard/import,
  Vercel deployment `dpl_7ki89gH2ug6RL1yfDin2SavAidHx` (READY).
- Detailed implementation and verification report: `RESUME_UPDATE_FEATURE.md`.

## Update 5: Gemini resume-import fix — October 7, 2026

- Diagnosed a valid local Gemini key receiving HTTP 404 for the old default model (`gemini-2.5-flash`).
- Changed the backend default to `gemini-3.1-flash-lite`, verified with a real structured sample resume.
- Added bounded retries for temporary provider errors, a 60-second overall deadline, missing-ID defaults, and fenced-JSON handling.
- Expanded the basic fallback to preserve recognizable summary, experience, education, skills, and project text, clearly marked incomplete.
- Added real parser regression tests and a fictional PDF smoke-test utility; backend typecheck and build pass.
- Created the requested separate **Folio** Render workspace on the free Hobby plan, with API service `https://folio-ai-api.onrender.com`.
- Published an exact Vercel project-level rewrite for `/api/resume/parse` to the new API. Sign-in, portfolio storage, publishing, and admin routes retain their existing backend; Workflow-orch was not modified.
- Secrets remain server-side. Deployment branch: `fix/resume-import-2026-10-07` in `Shrik21/folio`.
- After the user enabled Chrome extension file access, the authenticated production PDF upload passed: **1 role, 1 project, 3 skills, 1 education entry**, plus the headline and summary. No AI-unavailable warning or browser errors were observed. Nothing was published or saved to the portfolio database during the test.

Detailed report: `D:\code\AI-Portfolio-Builder\docs\RESUME_IMPORT_FIX.md`.

## Update 4: 24 templates in Technical and Non-technical groups, plus a new sign-in, setup and dashboard

> ⚠️ **Action needed: restart the API server** (`pnpm run dev:api` in `D:\code\AI-Portfolio-Builder`). Its dev script builds once and doesn't watch for changes. Until you restart it, the server only accepts the old 3 templates. That means the setup and dashboard pickers (which list what the server accepts) show 3 templates. The marketing gallery already shows all 24.

### 24 templates instead of 3
You chose "about half free", so **13 templates are free to publish** and **11 are Studio templates**. Studio templates can be previewed with your own content but not published yet, the same rule as before.

- **Technical** (10 templates): Universal, Software Engineering, Frontend & Mobile, Data & AI, Cloud & Security
- **Non-technical** (15 templates): Universal, Design & Creative, Writing & Content, Marketing & Sales, Business & Consulting, Education, Healthcare, Law & Public Service
- *Clean Professional* (Universal) appears in both groups, which is why 10 + 15 adds up to 25.
- **Every category has at least one free template.**

| Template | Category | Plan | Layout |
|---|---|---|---|
| Clean Professional | Universal | Free | clean |
| Developer Command Center | Software Engineering | Studio | developer (terminal) |
| Plain Text | Software Engineering | Free | minimal (monospace) |
| Tech Lead | Software Engineering | Studio | executive |
| Frontend Studio | Frontend & Mobile | Free | split |
| App Showcase | Frontend & Mobile | Studio | gallery |
| Research Scientist | Data & AI | Free | academic |
| Neural | Data & AI | Studio | creative (dark gradient) |
| Cloud Console | Cloud & Security | Free | sidebar |
| Secure Shell | Cloud & Security | Studio | developer (red/amber) |
| Bento Professional | Design & Creative | Studio | bento |
| Gallery | Design & Creative | Free | gallery |
| Swiss | Design & Creative | Free | minimal (Swiss type) |
| Editorial | Writing & Content | Free | editorial |
| Growth | Marketing & Sales | Free | split |
| Bold Studio | Marketing & Sales | Studio | creative |
| Executive | Business & Consulting | Free | executive |
| Freelance Studio | Business & Consulting | Studio | bento (pastel) |
| Ledger | Business & Consulting | Studio | sidebar |
| Educator | Education | Free | timeline |
| Academic CV | Education | Studio | academic |
| Care Team | Healthcare | Free | sidebar |
| Impact | Law & Public Service | Free | timeline |
| Counsel | Law & Public Service | Studio | editorial |

**How the templates are built:**
- There are **12 layout families**: clean, developer, bento, sidebar, editorial, minimal, split, gallery, timeline, academic, creative and executive.
- Each template combines one layout with its own palette, fonts and corner radius. That gives 24 distinct looks without 24 copies of the code.
- All 24 palettes pass **WCAG AA** contrast. I checked every text/background pair with a script: 0 failures.
- Six display fonts are self-hosted through `next/font`: Playfair Display, EB Garamond, Space Grotesk, JetBrains Mono, Syne and Outfit. They load only when a template uses them.
- Every template adapts to its container, so the small previews in the gallery, setup and dashboard lay out correctly.
- There are **13 new fictional sample people** (a nurse, teacher, lawyer, data scientist, security engineer and others), so each template previews with a fitting profession. They're labelled as samples wherever they appear.
- **One source of truth:** `src/lib/template-catalog.ts`. The fallback template list and the renderer both read it.

### Backend change (one file)
The server decides which template ids can be saved and published, so `artifacts/api-server/src/lib/portfolio-catalog.ts` now lists the same 24 ids and premium flags. I generated it from the frontend catalog. **No other backend code changed.** The rule that blocks publishing Studio templates (HTTP 402) is unchanged.

Checked:
- The API's own response schema accepts all 24 templates, 13 of them publishable.
- Unknown template ids are still rejected.
- Studio templates still return 402 on publish.

The original file is backed up as `backend-portfolio-catalog.ts.bak`.

### Template gallery (`/templates`)
- Filters: **Technical / Non-technical** tabs, category chips, **Free only**, and *Preview as* (a sample person).
- Filters are kept in the URL, so you can share a filtered view such as `/templates?group=technical` or `/templates?free=1`.
- Every card is a live, scaled-down render of the real template, with a Free or Studio badge, **Use this template**, and a full preview at `/templates/[id]`.

### Sign in and sign up
- **Layout:** a split screen, with the form on the left and a dark showcase of three real templates on the right (hidden on phones).
- **Logic:** unchanged, including providers, return-to links and error messages. The provider buttons now have Google and GitHub logos, plus a note that Folio only reads your name and email.
- **Lint:** fixed the old lint error in `auth-form.tsx`, which now sets state only inside callbacks.
- **Gate:** the "please sign in" screen for protected pages is redesigned and keeps the return-to link.
- **GitHub:** the button shows *Coming soon* because the backend reports GitHub sign-in as not configured.

### Guided setup (onboarding)
- **Shared layout:** a progress bar and a step rail (Resume → Details → Direction → Design → Publish). Finished steps link back.
- **Welcome:** step cards, plus a banner when you arrive with a template already chosen.
- **Upload:** the same parsing. Fixed removing a chosen file, and removed an unverified claim ("works with most resume layouts").
- **Details:**
  - a live preview next to the form
  - a summary of what was found
  - warnings in plain language, such as "We couldn't confirm your phone number" instead of `Unverified field: personalInfo.phone`
- **Direction:** professions grouped into Technical and Non-technical, and purpose cards with icons.
- **Design:** the new **template picker**.
  - Tabs: *Recommended* (for your profession), *Technical*, *Non-technical* and *All*.
  - Category chips and *Free only*.
  - Every card renders **your own content**.
- **Preview:**
  - Desktop and Mobile views.
  - Publishing is blocked, with an explanation and a fix link, if your name is missing or you chose a Studio template.
  - Otherwise publishing works as before.

### Dashboard
- **Shell:**
  - The sidebar is grouped into *Build* (Content, Templates, Appearance), *Share* (Publishing, Domain, Analytics) and *Account* (Settings).
  - It shows your name and email, the theme switch and sign out.
  - The header shows Draft or Published, plus *View live*.
  - On phones, the sidebar becomes a scrollable tab row.
- **Loads once:** your portfolio loads once and is shared by every dashboard page. It used to reload on every page.
- **Overview:**
  - a live preview and your link with a copy button
  - a **profile strength** checklist whose items jump to the exact section to fix
  - view count and current template
- **Content (much more capable):**

  | | Before | Now |
  |---|---|---|
  | Profile | Name, headline, email, location, summary | Adds **phone** |
  | Links | Not editable | **Website, LinkedIn, GitHub, Twitter**, with a hint when a link doesn't look right |
  | Experience | Not editable | Add, edit, remove and reorder |
  | Education | Not editable | Add, edit, remove and reorder |
  | Projects | Name and description, add only | Live link, source link, tools as tags, remove and reorder |
  | Skills | Not editable | Tag input: Enter or comma to add, duplicates ignored |

  Also new:
  - a sticky bar with section links, *Unsaved changes*, **Discard** and **Save**
  - inline validation
  - a browser warning if you leave with unsaved changes
  - a live preview on wide screens
  - empty entries are dropped when you save
- **Templates:**
  - The same picker, with your content.
  - The template you're using is tagged *In use*, and you confirm a change with **Apply template**.
  - While your portfolio is live, Studio templates can't be applied; the reason is shown, with a link to unpublish. The server would reject them anyway.
  - On a draft they can be applied, with a note.
- **Appearance:** a Desktop, Tablet and Mobile preview, plus the template's colours. It still states that custom theming isn't available yet.
- **Publishing:**
  - Publish and unpublish, the link with Copy and Open, and a *You're live!* banner after setup.
  - A friendly message if a Studio template blocks publishing.
- **Domain:** your included address with a copy button. "Your own domain" is clearly marked *Not available yet*.
- **Analytics:** total views with the original honest explanation, plus status, published date and last edited. It says the count is kept by Folio itself; I checked that no third-party tracking scripts are added.
- **Settings:**
  - account details and which provider you signed in with
  - theme and visibility
  - the plan: Free, with the original "billing is not connected" note
  - sign out

### Copy updated for the new catalog
- These now say **24 templates / 13 free** instead of "three templates, one free":
  - the Home templates section, FAQs and plan cards
  - Features and Pricing (including the comparison table, FAQs and metadata)
  - About, Contact, Terms
  - the developer and designer guides, which now name the free alternatives
  - the site description, the Organization structured data, and the Features illustration
- The counts are computed from the catalog, so they can't drift.
- **Home** now shows 6 varied templates (4 free, 2 Studio) with *Technical · 10*, *Non-technical · 15* and *Free to publish · 13* quick links.
- The Terms "Last updated" date was bumped to 27 September 2026, because one sentence changed wording ("Studio (premium) templates…"). **Please have Privacy and Terms reviewed by someone qualified before launch.**

### Checked in this round
- **Build checks:** typecheck passes, the 9/9 unit tests pass, and the production build passes (42 pages).
- **Lint:** clean on every changed file. The only remaining errors are the two old ones in `admin/page.tsx` and `theme-switcher.tsx`, which I didn't touch.
- **Template previews:** all 24 return HTTP 200, have one h1, no overflow, no nested links, no duplicate ids and 0 console errors, and use the correct fonts.
- **Sign-in and setup:** sign-in on desktop and mobile, and all 6 setup steps, with 0 console errors.
- **Dashboard pages:** tested against a **mocked** signed-in account with fictional data (nothing was written to your real backend), at 1440px and 390px, in light and dark mode. All 9 pages have one h1, no overflow, no duplicate ids and 0 console errors.
- **Content editor:** checked editing, tag de-duplication, adding and removing, reordering, validation, saving (empty entries dropped), discarding, the leave warning, the link hint and the section jump links.
- **Templates and publishing:** checked applying a Studio template to a draft, the friendly 402 message on publish, applying a free template and publishing, the block on Studio templates while live, cancel, the live banner and unpublishing.
- **Marketing pages:** Home, Features, Pricing, About, Contact, Terms, both guides and the filtered gallery all have one h1, no overflow at 390px or 1440px, no stale copy and 0 console errors.
- **Screenshots:** `design-reviews/home-redesign/screenshots/u4-*.png`.

**Bugs found and fixed while testing:**
1. In two-column forms, a field without a hint got a stretched input.
2. Chrome silently accepts `not a url` as a link, so the link hint never showed; the editor now uses a stricter check.
3. The content section bar sat 5px under the header on phones and wrapped onto two rows. It's now one row, and the save confirmation appears as a toast.

---

## Update 3: Real template designs, and every remaining page redesigned

### The three templates are now real
The public portfolio renderer (`src/components/portfolio-renderer.tsx`) now draws three distinct designs. It used to give only Developer Command Center a dark background and render Bento like Clean. The component's props are unchanged, so publishing (`/p/[slug]`), the onboarding preview and the dashboard Appearance preview all work as before.

| Template | Design |
|---|---|
| **Clean Professional** (free, used by live pages) | Light, editorial: large name, initials or photo, project cards, an experience timeline, education and skills, a "Let's connect" contact band |
| **Developer Command Center** | Dark, terminal-inspired: `$ whoami`, a `README.md` summary panel, `~/projects` cards, `git log --career`, `ls skills/`, `contact --now` |
| **Bento Professional** | Warm, modular tiles: intro, portrait, about, a "Say hello" contact tile, a featured project tile, and experience, skills and education tiles, packed densely from one column up to four |

What's new for all three templates:
- Each template keeps its own fixed palette, so it looks the same in light or dark mode.
- **Container queries** make each template adapt to its container, so the smaller setup and dashboard previews lay out correctly.
- **Education now renders.** The old renderer silently dropped it.
- Social links get proper labels (GitHub, LinkedIn, Twitter, Website).
- Line breaks in summaries and descriptions are kept.
- Project links have accessible names ("Live site for Routekit").
- Previews use h2, so each page keeps a single h1.
- Colours were checked against WCAG AA, and several greys and the coral were darkened to pass.

Code: `src/components/portfolio-templates/{shared,clean,developer,bento}.tsx`. The original renderer is backed up as `portfolio-renderer.tsx.bak`.

**Checked against your real data:** both of your published portfolios return HTTP 200 on the new Clean template. For the visual check I blocked the view-counter request, so your view counts were **not** changed.

### Pages redesigned in this round
- **Templates** (`/templates`):
  - each template appears as a live, scaled-down render of the real design
  - a *Preview as* switch (Best match, Developer, Designer, Product Manager) is kept in the URL
  - "Best for" chips and the premium flag come from the backend
  - honest calls to action for each template
- **Full template preview** (`/templates/[id]`, new):
  - shows the real template at full size with sample content
  - has a toolbar with the persona switch and a call to action
  - is `noindex`, so the fictional people aren't indexed as real portfolios
- **"Use this template" / "Preview with my resume"** saves the choice in the setup draft and goes to sign-up, or straight into setup if you're signed in. The template step then opens with it preselected. Premium templates are labelled honestly, because publishing them is still blocked.
- **Examples:** one sample portfolio per profession (developer, designer, product manager), with "why it works" notes, a full preview, and a link to the matching guide.
- **About:** why Folio exists, three principles, and a short "Folio at a glance" fact list. It keeps the original statement that Folio claims no customer base, funding or usage numbers.
- **Contact:** a help hub with links to guides, pricing, features, templates, privacy and sign-in. **No email is invented.** Set `NEXT_PUBLIC_SUPPORT_EMAIL` in `.env.local` and a real "Email support" card appears.
- **Privacy:** rewritten into clear sections, with two corrections. It now discloses that resume text is sent to **Google's Gemini API** when AI import is on, and that published portfolios are listed in the **sitemap**. The old text said parsing "only records filename, MIME type, and size".
- **Terms:** the same statements as before, now clearly structured.
- **404 page:** a designed page with a way back.
- **Home:** the template cards now render the *real* templates and open their full previews.

### Bug found and fixed during testing
The first gallery build wrapped the real templates, which contain links, inside card links. An `<a>` inside an `<a>` is invalid HTML and caused React hydration errors. Every card now uses a "stretched link" overlay instead. Every page now has 0 nested links, 0 duplicate ids and 0 console errors.

### Checked
- Typecheck, 9/9 tests (including the internal-link check) and the production build all pass.
- Lint is clean on all new and changed files.
- At 390px and 1440px, all 14 marketing and preview pages have no horizontal overflow, one h1 each, no duplicate ids and no console errors.

> **Security note:** `D:\portfolio-builder\.env.example` contains what looks like a **real `GEMINI_API_KEY`**. The frontend never reads that variable. Example files are usually committed, so remove the key from that file, and rotate it if the file was ever shared. The file is currently untracked in git, and I left it unchanged.

## Update 2: Features, Pricing and Guides (and accuracy fixes)

**Redesigned in the home page's style:**
- **Features** (`/features`) has four illustrated workflow sections (Import, Shape, Design, Share) with jump links, a "Built in" grid, and a straight-talking *"What Folio doesn't do yet"* list.
- **Pricing** (`/pricing`) has Free and Studio plan cards, a full comparison table that works on phones, and six pricing FAQs.
- **Guides** (`/guides` and each article) have a proper article layout: a readable text column, a formatted "Updated" date, reading time, a *"Keep reading"* list, and a closing call to action.

**Content corrected to match what the product really does** (checked against the backend code):

| Where | Was | Now |
|---|---|---|
| Features page | Listed "AI extraction" under "Not included yet" | Explains the AI import in full: PDF or DOCX up to 10 MB, only facts from your file, flags anything unverified, local fallback for the basics |
| Resume guide | "...does not extract employers or metrics for you yet" | Rewritten around the real AI import and the review step |
| Designers guide | "Optional image URLs work..." (the site can't show project images) | Recommends linking each project to a live page or case study |
| Home page | "Your draft is saved as you go, so you can stop and come back" (the draft only lasts for the browser tab) | "Your answers carry between steps, and after you publish you can keep editing from your dashboard" |
| Pricing structured data | Told search engines Studio ($12) was available to **pre-order** | Lists only the real Free offer |

The home page FAQ and its how-it-works step also now mention that the AI only uses facts from your file.

**Shared design layer:** the reusable pieces moved to `src/components/marketing/`, so every marketing page shares them:
- `marketing.css`, loaded once in the marketing layout: buttons, cards, reveal, FAQ, CTA band, and guide typography
- `sections.tsx`: `PageHero`, `SectionHeader`, `FaqList`, `CtaBand`
- `feature-visuals.tsx`
- `motion.tsx`, `mini-portfolio.tsx` and `sample-data.ts`, moved here from `components/home/`

`home.css` now holds only the home canvas styles.

**Checked:** typecheck, lint on the changed files, 9/9 tests, and the production build all pass; Features, Pricing and the guides are prerendered static pages. There's no horizontal overflow at 390px or 1440px, no console errors, and no accented "résumé" anywhere. The stale sentences above are gone from the served HTML.

> **Resolved in Update 3. Open question: the template designs.** The public portfolio renderer (`src/components/portfolio-renderer.tsx`) only gives **Developer Command Center** a dark background. **Bento Professional renders exactly like Clean Professional.** The template previews on the home page show three distinct designs (a terminal-style developer page and a tiled bento page) that the product doesn't produce yet. Premium templates can't be published, so live `/p/` pages aren't affected, but anyone previewing Bento in setup would see the Clean layout. The recommended fix is to build those two designs into the real renderer.

## Update 1: plain "resume" spelling

At your request, every accented **"résumé"** in the frontend now reads **"resume"**. That's 28 occurrences across 11 files:
- the home page and hero canvas
- the browser tab title (`layout.tsx`)
- site and structured-data descriptions (`utils.ts`, `structured-data.ts`)
- the onboarding upload screen
- the guides, plus the About, Contact, and Features pages

The backend sends no accented text. I checked every route's rendered HTML and found 0 remaining. Typecheck, lint, and tests pass.

---

## 1. What I found before changing anything

| Area | Findings |
|---|---|
| Stack | Next.js 16.3 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, `next-themes`, `lucide-react`. The backend proxies `/api/*` to Express on `:3001`. |
| Structure | Route groups `(marketing)`, `(auth)`, `(app)`, `(admin)`, plus `p/[slug]`. Shared `Nav`/`Footer` sit in `src/components/layout`. |
| Styling | Tailwind utilities on top of semantic CSS variables in `globals.css` (`--background`, `--surface`, `--accent`, …), with a class-based light/dark theme (`folio-theme` in localStorage). |
| Old home page | `src/app/(marketing)/page.tsx`: a plain two-column hero, a static "sample layout" box, and three identical step cards. No product preview, no animation, and a weak visual hierarchy. |
| Out-of-date copy | The old page said *"Resume reading is not connected yet"*, but `/onboarding/upload` already posts to `/api/resume/parse` (Gemini, with a local fallback). The new copy reflects what actually works. |
| Brief in the repo | `UI_UX_REBUILD_LOOP.md` sets rules: no fake testimonials, customer logos, or usage numbers; avoid generic AI-template tropes; respect reduced motion; keep SEO. **The redesign follows all of these.** |

---

## 2. Design direction: "The Portfolio Workshop"

The page feels like a precise creative workspace where **raw career material becomes a finished public portfolio**. Most of the visual boldness goes into one memorable interactive demo, and the rest of the page stays calm and readable.

- **Typography:** *Bricolage Grotesque* for display headings (new, self-hosted with `next/font`) and *Inter* for body text (kept).
- **Colour:** the existing navy and blue palette, plus one warm **amber "highlighter"** accent. It's used for the hero phrase and for the resume "scan" animation. No purple gradient blobs.
- **Depth:** two new elevation tokens (`--shadow-card`, `--shadow-float`) tuned separately for light and dark mode, and a subtle workbench grid behind the hero that fades out at the edges.
- **Honesty:** every sample person (Maya Chen, Leo Okafor, Priya Raman) is labelled **"Sample"**. Every claim matches today's backend: Studio is marked "Coming later", custom domains are "planned", and premium templates are "Studio preview".

---

## 3. The new home page, section by section

| # | Section | What it does |
|---|---|---|
| 1 | **Hero** | An outcome-first headline, *"Your resume, rebuilt as a portfolio **worth opening.**"*, with an animated highlighter stroke. It explains that the AI drafts the portfolio and the user reviews every line. Primary CTA: **Build my portfolio** (`/signup`). Secondary: **See how it works** (smooth-scrolls to `#how`). |
| 1b | **Interactive transformation canvas** | A sample resume on the left and a live portfolio in a browser frame on the right. Visitors switch **profession** (Developer / Designer / Product Manager) and **template** (Clean / Developer Command Center / Bento). Resume lines highlight in sequence and a scan sweeps down the page, then the portfolio assembles itself section by section. The page URL updates (`/p/maya-chen`), and changes are announced to screen readers. |
| 2 | **Templates** | Large live previews of the three real templates, each shown with a fitting sample person, plus "Free to publish" / "Studio preview" badges. Clicking a card opens `/templates`. |
| 3 | **How it works** | Four steps (upload, AI draft, refine and choose a design, publish one link). A **progress rail fills as you scroll** and each step's number lights up; the heading stays pinned on desktop. |
| 4 | **"The AI drafts. You decide."** | A working mini-editor. Visitors type their own name and headline, click **Use suggestion** (it types itself in), and switch the accent colour and layout. The live preview updates instantly, which shows the user stays in control. |
| 5 | **Features grid** | A mixed-size grid rather than identical cards: resume parsing, one shareable link, private until published, built to be found (SEO), simple view counts, and light and dark themes. |
| 6 | **Pricing preview** | Free ($0, available now) vs Studio ($12, coming later), in plain language, with a link to `/pricing`. |
| 7 | **FAQ** | Five questions using native `<details>`, so they're accessible and indexable, with an animated +/× icon. Also emitted as **FAQPage structured data**. |
| 8 | **Final CTA** | A dark gradient panel with the three template previews fanned out; they spread apart on hover. |

**Navigation (all marketing pages):** it's transparent at the top of the page and turns into a frosted, blurred bar once you scroll. Changes:
- a new logo mark
- animated underlines on hover and for the active page
- a full-height, animated mobile menu with a theme row

Everything that worked before still works: the skip link, Escape to close, focus returning to the menu button, the scroll lock, and the ARIA attributes.

**Footer (all marketing pages):** a cleaner four-column layout with a CTA and a bottom bar. The links are the same as before.

---

## 4. Animations and micro-interactions

All animations use `transform` and `opacity` only, so they don't cause layout shifts. Each one serves a purpose, and they're kept deliberately restrained.

- Hero entrance: a staggered fade-and-rise, plus the highlighter stroke drawing in.
- The transformation canvas sequence: highlight → scan → skeleton shimmer → staggered assembly. It plays once on load and replays when the user changes something. It never autoplays in a loop.
- A subtle 3D tilt that follows the mouse on the hero canvas (mouse only, max about 4°).
- A **cursor spotlight glow** on feature cards, the step cards, and the Free pricing card.
- Card lift on hover; template previews zoom slightly and their arrow nudges.
- A shine sweep across primary buttons, arrows that nudge on hover, and a press-down scale.
- The scroll progress rail and step activation in "How it works".
- A one-time scroll reveal on a few blocks only (not every section). Content stays visible if JavaScript is off.
- A typewriter effect for "Use suggestion", and a pulsing "Live preview" dot.
- The FAQ icon rotates and its answers fade in.
- The mobile menu sheet slides in, with its items staggered.

**Reduced motion:** when `prefers-reduced-motion` is set, the canvas skips straight to the finished portfolio, the tilt is turned off, reveals show immediately, and the global CSS already shortens animations to near-zero. I tested this.

---

## 5. Responsiveness

I tested at **320, 390, 768, 1024, 1440 and 1920 px** in both light and dark themes.

- **Mobile:** the canvas stacks vertically (resume → "Drafted" chip → portfolio), and the resume trims to five lines. On very narrow phones the tabs tighten so all three stay visible. CTAs go full-width, and the editor demo stacks. Touch targets are at least 44px.
- **Tablet (768):** the three-column canvas gets the full width.
- **Laptop (1024):** the headline scales down so both CTAs stay above the fold. The canvas controls adapt using **CSS container queries**, based on the canvas's own width rather than the screen's.
- **Wide (1920):** content stays centred inside a 1280px column.
- Preview heights were **measured for every template × person combination** at each breakpoint, so switching never clips content or makes the page jump.

---

## 6. Files

### New
| File | Purpose |
|---|---|
| `src/components/home/transform-canvas.tsx` | The interactive hero canvas (client component) |
| `src/components/home/live-editor-demo.tsx` | The "AI drafts. You decide." editor demo (client component) |
| `src/components/home/home.css` | Home-only styles: the hero canvas and the steps rail |
| `src/components/marketing/marketing.css` | Shared marketing styles (buttons, cards, reveal, FAQ, CTA band, guide typography), loaded by the marketing layout |
| `src/components/marketing/sections.tsx` | `PageHero`, `SectionHeader`, `FaqList`, `CtaBand` and shared button classes |
| `src/components/marketing/feature-visuals.tsx` | The four sample illustrations on the Features page |
| `src/components/marketing/motion.tsx` | `Reveal`, `SpotlightTracker`, `StepsRail`: tiny client helpers built on IntersectionObserver and rAF |
| `src/components/marketing/mini-portfolio.tsx` | Compact, theme-independent template renderings (Server-Component safe) |
| `src/components/marketing/sample-data.ts` | Fictional sample people and template metadata, labelled as samples wherever they're shown, plus `toSamplePortfolio()` for the real renderer |
| `src/components/portfolio-templates/*.tsx` | The three real template designs and their shared helpers (Update 3) |
| `src/components/marketing/scaled-preview.tsx` | Renders a template at desktop width, scaled to fit a card (visual only: `inert`, `aria-hidden`) |
| `src/components/marketing/use-template-link.tsx` | "Use this template": saves the choice in the setup draft, then goes to sign-up or setup |
| `src/components/marketing/template-catalog.ts` | Loads templates from the API (with fallback) and adds preview hints |
| `src/components/marketing/legal.tsx` | Shared layout for Privacy and Terms |
| `src/app/(preview)/templates/[id]/page.tsx` | Full-size template preview (noindex) |
| `src/lib/template-catalog.ts` | **Update 4.** The 24 templates: names, groups, categories, free or Studio, layout, palette and fonts |
| `src/components/portfolio-templates/{sidebar,editorial,minimal,split,gallery,timeline,academic,creative,executive}.tsx` | **Update 4.** Nine new layout families, alongside clean, developer and bento |
| `src/components/portfolio-templates/fonts.ts`, `templates.css` | **Update 4.** The template fonts (loaded on demand), and palette-driven utility classes |
| `src/components/auth-shell.tsx` | **Update 4.** The split sign-in and sign-up layout |
| `src/components/onboarding-shell.tsx` | **Update 4.** The setup layout with a progress bar and step rail (replaces the old shell) |
| `src/components/template-picker.tsx` | **Update 4.** The template picker used in setup and the dashboard |
| `src/components/dashboard-ui.tsx` | **Update 4.** Dashboard building blocks: page header, card, status pill, copy button, loading, error and empty states |
| `src/lib/portfolio-context.tsx` | **Update 4.** Loads the portfolio once for every dashboard page |
| `src/lib/use-templates.ts` | **Update 4.** The server's template list merged with the catalog, plus profession-based recommendations |
| `src/lib/onboarding-warnings.ts` | **Update 4.** Turns parser warnings into plain language |

### Modified
| File | Change |
|---|---|
| `src/app/(marketing)/page.tsx` | Full rewrite of the home page. It's still a **Server Component**; the interactive parts are small client islands. |
| `src/components/layout/nav.tsx` | Scroll-aware nav, logo mark, animated links, better mobile menu. The same links and a11y behaviour. |
| `src/components/layout/footer.tsx` | New layout. The same links. |
| `src/app/layout.tsx` | Added the Bricolage Grotesque display font variable and `data-scroll-behavior="smooth"`, which removes a Next 16 console warning and makes page navigations jump straight to the top. |
| `src/app/globals.css` | New tokens: `--highlight`, `--glow`, `--shadow-card`, `--shadow-float`, `--font-display`, and `color-scheme` per theme (native controls and scrollbars now match the theme). Added keyframes for the mobile menu sheet. |
| `src/lib/links.test.ts` | Widened the link check so it also validates links written as data (`href: "/x"`). The nav and footer links, 25 in total, are now covered. |
| `src/app/(marketing)/layout.tsx` | Loads `marketing.css` and the cursor-spotlight tracker for every marketing page |
| `src/app/(marketing)/features/page.tsx`, `pricing/page.tsx`, `guides/page.tsx`, `guides/[slug]/page.tsx` | Redesigned (Update 2) |
| `src/content/guides.ts` | Corrected guide text, plus date and reading-time helpers |
| `src/lib/structured-data.ts` | Removed the non-purchasable Studio "PreOrder" offer from the pricing structured data |
| `src/components/portfolio-renderer.tsx` | Now picks one of the three real templates. Same props, plus an optional `idPrefix` |
| `src/app/(marketing)/templates`, `examples`, `about`, `contact`, `privacy`, `terms` pages, `src/app/not-found.tsx` | Redesigned (Update 3) |
| `src/app/(auth)/login`, `signup` pages, `src/components/auth-form.tsx`, `auth-gate.tsx` | **Update 4.** Redesigned; the sign-in logic is the same |
| `src/app/(app)/onboarding/*` (6 pages) | **Update 4.** Redesigned. The same draft, parse, create/update and publish calls |
| `src/app/(app)/dashboard/*` (9 pages), `dashboard/layout.tsx`, `src/components/dashboard-shell.tsx` | **Update 4.** Redesigned. The content editor now covers every field the API supports. The same API calls |
| `src/lib/types.ts`, `src/lib/portfolio-map.ts` | **Update 4.** `fallbackTemplates` and `templateKind()` now read the catalog |
| `src/components/marketing/sample-data.ts`, `template-catalog.ts` | **Update 4.** 13 more sample people; the gallery merges the API with the local catalog |
| Backend `artifacts/api-server/src/lib/portfolio-catalog.ts` | **Update 4.** The same 24 ids and premium flags as the frontend. **Restart the API server** |

### Backups and screenshots
- Originals of every modified file: `design-reviews/home-redesign/original/*.bak`
- Final screenshots (desktop, laptop, wide, mobile; light and dark): `design-reviews/home-redesign/screenshots/`

**No new npm dependencies.** The animations are CSS plus a few lines of IntersectionObserver code, which keeps the page light. The new font is self-hosted through `next/font`.

---

## 7. Verification

| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ passes |
| ESLint on all changed and new files | ✅ clean |
| Unit tests (`npm test`) | ✅ 9/9 pass (including the widened link check) |
| `next build` (production) | ✅ compiles; `/` is **prerendered as static HTML** |
| Server-rendered HTML | ✅ one `<h1>`, the headline and FAQ text in the HTML, WebSite + Organization + **FAQPage** JSON-LD |
| Browser console | ✅ no errors or warnings on the home page (the one pre-existing Next 16 scroll-behaviour warning is fixed) |
| Layout stability | ✅ **CLS = 0** through load and the hero animation |
| Horizontal overflow | ✅ none from page content at any tested width |
| Keyboard | ✅ Tab reaches the profession and template radios, arrow keys switch them, the focus ring is visible, and the screen-reader live region announces changes |
| Interactions | ✅ template and profession switching, "Use suggestion", accent and layout switching, FAQ open and close, theme menu (persists `folio-theme`), mobile menu (Escape closes it and returns focus) |
| Navigation | ✅ the hero CTA goes to `/signup` and "Browse the gallery" goes to `/templates` |
| Other routes | ✅ `/templates`, `/features`, `/pricing`, `/examples`, `/guides/*`, `/about`, `/contact`, `/privacy`, `/terms`, `/login`, `/signup`, `/onboarding/*`, `/dashboard`, `/admin/login` all return 200. `/resume-to-portfolio` and `/portfolio-for-*` return 307, which are their existing redirects to the guides. |

---

## 8. Known issues and suggested next steps

1. **Pre-existing lint errors, untouched:** `react-hooks/set-state-in-effect` in `src/app/(admin)/admin/page.tsx` and `src/components/theme-switcher.tsx`. They were there before this work, so I left them alone to keep the change focused. The same error in `auth-form.tsx` was fixed in Update 4.
2. **Every screen is redesigned** (Updates 1–4): marketing, sign-in, setup and dashboard. The admin screens (`/admin`) keep their old look.
3. **Keep the two template lists in sync.** If you add or rename a template, change both `src/lib/template-catalog.ts` (frontend) and `portfolio-catalog.ts` (backend), then restart the API server. Otherwise the server rejects the new id.
4. At exactly 320px in a *desktop* browser with a classic 15px scrollbar, the existing `body { min-width: 320px }` rule is 15px wider than the visible area. On real phones (overlay scrollbars) this doesn't happen, and `overflow-x: clip` stops any sideways scrolling.
5. **Template designs:** resolved in Updates 3 and 4. There are 24 distinct templates built from 12 layout families.
7. **Studio templates can't be published** until the Studio plan exists. This is the backend's existing rule (HTTP 402), and every screen explains it. Profile photos and project images aren't supported yet either, so templates show initials and generated covers.
6. The 404 page's browser tab still shows the site title. In Next 16 only the experimental `global-not-found` file can set a custom 404 title. Search engines are already told not to index 404 pages.

---

## 9. Run it

```bash
# Backend (D:\code\AI-Portfolio-Builder)
pnpm run dev:api          # http://localhost:3001  (restart it after Update 4 so it accepts the 24 templates)

# Frontend (D:\portfolio-builder)
npx pnpm dev              # http://localhost:3000
```

**To revert** any file, copy its `.bak` from `design-reviews/home-redesign/original/` back into place (for example, `features-page.tsx.bak` goes to `src/app/(marketing)/features/page.tsx`). Then delete `src/components/home/` and `src/components/marketing/`.

**Update 4 reverts:**
- Restore `backend-portfolio-catalog.ts.bak` to `artifacts/api-server/src/lib/portfolio-catalog.ts`, then restart the API.
- Restore the `auth-*`, `login-page`, `signup-page`, `onboarding-*` and `dashboard-*` backups. `dashboard-layout.tsx.bak` goes to `src/app/(app)/dashboard/layout.tsx`.
- In `src/lib/types.ts`, change `fallbackTemplates` back to a plain array of the three original templates; the backend backup has their exact data.
- **Revert the backend first.** If a portfolio already uses one of the new templates and you only revert the frontend, that portfolio falls back to the Clean layout; nothing breaks.

The Update 2 backups were reconstructed from the exact file contents read during the session, with the plain "resume" spelling. `structured-data.ts` is small enough to undo by hand: re-add the Studio offer (`price: "12"`, `availability: "https://schema.org/PreOrder"`). The `links.test.ts` change is one line: the original regex was `/href=\{?"(\/[^"?]*)/g`.
