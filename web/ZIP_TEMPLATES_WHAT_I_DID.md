# ZIP templates: what I built, and how to make your own

**Date:** 8 October 2026

You asked for a way to upload a **ZIP containing HTML, CSS and JavaScript**, with a file inside that says which category the template belongs to (developers, designers…), and have Folio read it and file the template in that category. That is now built.

> **Release update (Codex, 8 October 2026):** reviewed, hardened, tested and deployed to `https://folio-seven-delta.vercel.app`. See `D:\freelance\ZIP_TEMPLATES_VERIFICATION.md` for the actual checks, fixes and deployment identifiers. The original report below records Claude's local implementation. Important: fetch/XHR is blocked, but HTTPS images/media, approved CDN resources and external links are allowed; the sandbox does not prevent all outbound traffic. Only use trusted template code.

---

## Make your own template in 5 steps

1. Open **http://localhost:3000/admin/templates** (sign in at `/admin/login`).
2. Click **Sample ZIP**, or use `folio-sample-template.zip`, which is the same file. Unzip it.
3. Edit the files:
   - `index.html`: the page. Keep the `{{placeholders}}` where a person's details go.
   - `style.css` and `script.js`: your design and effects.
   - `folio-template.json`: change `id`, `name`, `description` and `category`.
4. Select all the files and zip them: **right-click → Send to → Compressed (zipped) folder**. Zipping the whole folder also works.
5. Drop the ZIP on the upload box. Folio shows a **desktop and phone preview**, tells you if anything won't work, and saves nothing until you click **Add template**.

### The one file that names the category: `folio-template.json`

```json
{
  "id": "my-template",
  "name": "My Template",
  "description": "One sentence for the gallery cards.",
  "category": "designers",
  "premium": false,
  "recommendedFor": ["Designer", "Art Director"]
}
```

| `category` you write | Folio files it under | Group |
|---|---|---|
| `developers`, `software`, `backend` | Software Engineering | Technical |
| `frontend`, `mobile` | Frontend & Mobile | Technical |
| `data`, `ai` | Data & AI | Technical |
| `cloud`, `security`, `devops` | Cloud & Security | Technical |
| `designers`, `creative` | Design & Creative | Non-technical |
| `writers`, `content` | Writing & Content | Non-technical |
| `marketers`, `sales` | Marketing & Sales | Non-technical |
| `business`, `consulting`, `freelancers` | Business & Consulting | Non-technical |
| `teachers`, `education`, `researchers` | Education | Non-technical |
| `nurses`, `healthcare` | Healthcare | Non-technical |
| `lawyers`, `legal`, `policy` | Law & Public Service | Non-technical |
| `universal` | Universal | Both |

An exact category name also works. An unknown word is refused, with the list shown.

### Placeholders for `index.html`

| Write this | You get |
|---|---|
| `{{name}}` `{{firstName}}` `{{initials}}` | The person's name |
| `{{headline}}` `{{summary}}` `{{location}}` `{{profession}}` | Text details |
| `{{email}}` `{{emailLink}}` `{{phone}}` `{{phoneLink}}` | Contact details (`…Link` is ready for `href`) |
| `{{links.github}}` `{{links.linkedin}}` `{{links.twitter}}` `{{links.website}}` | Profile links (empty if not set) |
| `{{#experience}}…{{/experience}}` | Repeats for each job: `{{role}}` `{{company}}` `{{period}}` `{{description}}` |
| `{{#projects}}…{{/projects}}` | Repeats for each project: `{{name}}` `{{description}}` `{{liveUrl}}` `{{githubUrl}}` |
| `{{#skills}}{{.}}{{/skills}}` | Each skill |
| `{{#education}}…{{/education}}` | `{{degree}}` `{{school}}` `{{period}}` |
| `{{#x}}…{{/x}}` / `{{^x}}…{{/x}}` | Show only if `x` has a value / only if it's empty |
| `{{hasProjects}}` `{{hasExperience}}` `{{hasSkills}}` `{{hasEducation}}` | Wrap a whole section so it disappears when empty |

In JavaScript the same data is in `window.FOLIO`. The full list is in `README.md` inside the sample ZIP and in `TEMPLATES_GUIDE.md`.

### What works and what doesn't

| Works | Blocked (for safety) |
|---|---|
| HTML, CSS, animations, custom fonts | Network requests (`fetch`, `XMLHttpRequest`) |
| JavaScript effects, menus, tabs, theme toggles | Cookies, `localStorage`, `sessionStorage` |
| Images and fonts inside the ZIP | Forms that submit, `<iframe>`, `eval()` |
| Scripts from cdnjs.cloudflare.com, cdn.jsdelivr.net, unpkg.com; Google Fonts | Scripts or styles from other websites |
| `mailto:` and `tel:` links, links to other sites (open in a new tab) | Links to other pages inside the ZIP (a portfolio is one page) |

**Limits:** ZIP up to 4 MB, 80 files, 1 MB per file, 3 MB once unpacked. File types: `html css js json svg png jpg gif webp avif ico woff woff2 ttf otf txt md`.

---

## What I built

### In the admin panel (`/admin/templates`)
- **Upload a ZIP** (or the earlier colours `.json` file) by choosing it or dragging it onto the page.
- **Preview before saving:** desktop and phone, the category and group Folio picked, the list of files, and a **"Things to check"** list. That list warns about things that won't work, such as an image missing from the ZIP, a blocked script, or a form.
- **Manage templates:** every card shows how many portfolios use it. You can **Download ZIP**, **Hide**, or **Delete** a template. If you replace a built-in template, **Reset** brings the original back.

### Where an uploaded template appears
The public gallery (with Technical / Non-technical filters), full previews, the setup and dashboard template pickers, the dashboard previews and Appearance page, the live editor preview, and published portfolio pages.

### How it keeps the site safe
- **A sandbox:** each template runs in a protected frame. Its JavaScript works, but it **cannot** reach Folio's pages, login, cookies, storage or database, and cannot make network requests. I tested this from inside a template.
- **A strict content policy** is built into every page.
- **ZIP checks** refuse passwords, shortcuts, unsafe file paths, "zip bombs", oversize files and unknown file types.
- **People's text is escaped,** so nothing a person types can break the page or inject code. Links are limited to `http(s)`.
- **Only a signed-in admin** can upload.

One thing to keep in mind: the sandbox stops a template reaching Folio, but the template can still show whatever it likes on a person's portfolio. Only upload templates you trust.

### Files changed
**Backend** (`D:\code\AI-Portfolio-Builder\artifacts\api-server\src`), new:
`lib/zip-reader.ts`, `lib/template-bundle.ts`, `lib/template-render.ts`, `lib/template-constants.ts`, `routes/template-render.ts`, and the tests in `tests/template-bundle.test.ts`.
Changed: `lib/template-registry.ts`, `routes/admin-templates.ts`, `routes/portfolios.ts`, `routes/index.ts`, and the database package (`lib/db`) for storing the ZIP files.

**Frontend** (`D:\portfolio-builder`), new:
`src/components/bundle-frame.tsx`, `src/lib/template-catalog.test.ts`, `samples/html-template/` (the sample's source files), `public/samples/folio-template-sample.zip`, `TEMPLATES_GUIDE.md` (rewritten, with both routes).
Changed: the admin Templates page, `portfolio-renderer.tsx`, `template-catalog.ts`, `admin-api.ts`, `api.ts`, the public portfolio page, and `api-routing.ts`.

---

## How I checked it

- **Automated tests:** backend 29 pass (10 new), frontend 19 pass (4 new). Typecheck, lint and the production build are clean.
- **Real use, on a temporary local database** (deleted afterwards) with fictional people:
  - the sample ZIP checks cleanly with no warnings
  - saving, rendering and downloading it back gives an identical file
  - uploading through the real admin page, including a ZIP made by compressing a folder, filed it under Design & Creative / Non-technical
  - a test user picked the template, applied it, published it, and saw it in the dashboard and on the public page
  - the **bad uploads were refused with clear messages**: not a ZIP, a `.php` file, no manifest, unknown category, an unclosed `{{`, a file over 1 MB, and a `../` path
- **Problems found and fixed during testing:** a false "localStorage not allowed" warning triggered by a code comment, and stray scrollbars in thumbnails.

---

## Going live

Nothing from this round has been deployed.
1. **Redeploy the backend** (the Render service) and the **frontend** (Vercel).
2. MongoDB creates the new `template_bundles` collection by itself. If you ever use Postgres, run `pnpm --filter @workspace/db run push` once.
3. I added `/api/templates/:path*` to `src/lib/api-routing.ts`. Without it, the live site would send template previews to the wrong server.

And the database needs MongoDB Atlas to allow your current IP address (**Network Access → Add IP Address**), or saving templates and signing in won't work.

## Limits
- A portfolio is a single page, so a template can't have several pages.
- The category list is fixed (12 categories).
- The Home, Features, Pricing and About pages still say "24 templates, 13 free", while the gallery counts everything.
- Search engines read the Folio page around the template, not the template's own HTML.

## More detail
- `TEMPLATES_GUIDE.md`: the complete guide, with the colours-file option and troubleshooting.
- `HOME_PAGE_REDESIGN.md`: the running log of all changes ("Update 9" is this work).
