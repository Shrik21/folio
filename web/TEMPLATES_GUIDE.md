# Managing Templates

## Release integration — October 8, 2026

Template management is deployed at `/admin/templates`. Use your existing admin
login; this release does not create or change admin credentials. The updated
template/portfolio API runs in the separate Folio Render workspace and delegates
admin-session verification to the existing login service. Gallery cards and full
previews now receive the uploaded template's resolved look correctly.

Frontend release: `dpl_2yaKp8dtKN8xa7Yt5wdF2z6wx79j`; backend release:
`f327a12` / Render `dep-db3gvj3l550s73aghn20`. Confirmed live on October 8, 2026.

Automated tests cover validation, uploaded design resolution and registry
add/restyle/hide/restore/delete behavior using in-memory storage. Live mutations
were not made to your templates during verification. If the existing login
service is unavailable, template-admin access fails closed; retry when it is back.

You can add, update, hide and remove portfolio templates from the admin panel. You don't need to change code or restart anything.

**Where:** sign in at `/admin/login`, then open **Templates** (`/admin/templates`).

There are two ways to add a template:

| | **A. HTML template (a ZIP)** | **B. Colours file (a .json)** |
|---|---|---|
| You upload | A ZIP of HTML, CSS and JavaScript, plus a small manifest | One small JSON file |
| Design freedom | Total: you write the page | You restyle one of Folio's 12 layouts |
| JavaScript | Yes, in a sandbox | Not applicable |
| Best for | A custom design built by a designer | A new colour scheme in minutes |

---

# A. HTML templates (ZIP)

Build the portfolio page the way you'd build any web page, then zip it. Folio fills in each person's details, shows the result inside a protected frame, and files the template in the category named in the manifest.

## Quick start

1. In **Admin → Templates**, click **Sample ZIP**. Unzip it and open the files: it's a complete, working template (`D:\portfolio-builder\samples\html-template\` has the same files).
2. Change the design. Keep the `{{placeholders}}` where a person's details go.
3. Edit `folio-template.json`: give it a new `id`, a `name`, and a `category`.
4. Select the files, **right-click → Send to → Compressed (zipped) folder** (macOS: *Compress*). Putting everything in one folder first also works.
5. Drop the ZIP on the upload box. Folio checks it and shows a **preview on desktop and phone** with sample content, plus any warnings.
6. Click **Add template**. It appears in the gallery, setup and dashboard within a minute.

## What goes in the ZIP

| File | Required | Purpose |
|---|---|---|
| `folio-template.json` | yes | The manifest: the template's id, name, description and **category** |
| `index.html` | yes | The page (or set `"entry"` in the manifest to use another name) |
| `*.css`, `*.js` | no | Link them as normal; Folio bundles them into the page |
| `assets/…` | no | Images and fonts: png, jpg, gif, webp, avif, svg, ico, woff, woff2, ttf, otf |
| `README.md` | no | Notes for yourself; ignored |

Allowed file types are `html htm css js mjs json txt md svg png jpg jpeg gif webp avif ico woff woff2 ttf otf`. A ZIP with anything else (`.php`, `.exe`…) is refused.

**Limits:** ZIP up to 4 MB; up to 80 files; one file up to 1 MB; everything together up to 3 MB once unpacked. The entry HTML can be up to 512 KB; put big scripts and styles in their own files.

## The manifest

```json
{
  "id": "aurora-dev",
  "name": "Aurora Dev",
  "description": "A dark, glowing developer portfolio with a gradient hero and project cards.",
  "category": "developers",
  "premium": false,
  "recommendedFor": ["Software Developer", "Backend Engineer"],
  "accent": "#7c9cff"
}
```

| Field | Required | Rules |
|---|---|---|
| `id` | yes | 3–48 characters: lowercase letters, numbers and single dashes. The template's permanent key. Reusing an existing id **replaces** that template |
| `name` | yes | 2–60 characters |
| `description` | yes | 10–220 characters, shown on gallery cards |
| `category` | yes | See below |
| `groups` | no | `["technical"]`, `["non-technical"]`, or both. Left out, Folio works it out from the category |
| `premium` | no | `false` (default) = free to publish. `true` = Studio: can be previewed, not published yet |
| `recommendedFor` | no | Up to 8 professions, used by the **Recommended** tab in setup |
| `accent` | no | A hex colour used as the card tint |
| `entry` | no | The HTML file to use. Default `index.html` |
| `author`, `version` | no | For your own records |

**How the category works:** write what you mean, and Folio files the template in the right category and group.

| You write | Folio files it under | Group |
|---|---|---|
| `developers`, `software`, `engineer`, `backend` | Software Engineering | Technical |
| `frontend`, `mobile` | Frontend & Mobile | Technical |
| `data`, `ai`, `ml` | Data & AI | Technical |
| `cloud`, `security`, `devops` | Cloud & Security | Technical |
| `designers`, `design`, `creative`, `photographer` | Design & Creative | Non-technical |
| `writers`, `writing`, `content`, `journalist` | Writing & Content | Non-technical |
| `marketers`, `marketing`, `sales` | Marketing & Sales | Non-technical |
| `business`, `consulting`, `finance`, `freelancers` | Business & Consulting | Non-technical |
| `teachers`, `education`, `academic`, `researchers` | Education | Non-technical |
| `healthcare`, `nurses`, `medical` | Healthcare | Non-technical |
| `lawyers`, `legal`, `policy`, `nonprofit` | Law & Public Service | Non-technical |
| `universal`, `general` | Universal | Both |

You can also use any exact category name. An unknown category is refused with the full list.

## Placeholders

Write these in `index.html`. Text is HTML-escaped. Placeholders are allowed in text and quoted text attributes, not script/style blocks, event handlers, unquoted attributes or dynamic tag names. Use the documented safe link fields in `href`, `{{avatar}}` in an image's `src`, and `window.FOLIO` for JavaScript data. When creating text in JavaScript, use `textContent`, not `innerHTML`.

| Placeholder | Meaning |
|---|---|
| `{{name}}` `{{firstName}}` `{{initials}}` | The person's name |
| `{{headline}}` `{{summary}}` `{{location}}` `{{profession}}` | Text details |
| `{{email}}` `{{emailLink}}` `{{phone}}` `{{phoneLink}}` | Contact details. `…Link` is ready for an `href` (`mailto:`, `tel:`) |
| `{{avatar}}` | Photo address, empty when there isn't one |
| `{{links.github}}` `{{links.linkedin}}` `{{links.twitter}}` `{{links.website}}` | Profile links, empty when not set. Only `http(s)` links get through |
| `{{#experience}}…{{/experience}}` | Repeats for each role: `{{role}}` `{{company}}` `{{period}}` `{{description}}` |
| `{{#education}}…{{/education}}` | `{{degree}}` `{{school}}` `{{period}}` |
| `{{#projects}}…{{/projects}}` | `{{name}}` `{{description}}` `{{liveUrl}}` `{{githubUrl}}` `{{hasLinks}}`, and `{{#technologies}}{{.}}{{/technologies}}` |
| `{{#skills}}{{.}}{{/skills}}` | Each skill (`{{.}}` means "this item") |
| `{{#x}}…{{/x}}` | Shows only if `x` has a value |
| `{{^x}}…{{/x}}` | Shows only if `x` is empty, e.g. a fallback when there's no photo |
| `{{hasProjects}}` `{{hasExperience}}` `{{hasEducation}}` `{{hasSkills}}` `{{hasLinks}}` | True when there's something to show. Wrap a whole section so empty ones disappear |
| `{{year}}` | The current year |
| `{{! note }}` | A comment; not shown |

Descriptions keep their line breaks; show them with `white-space: pre-line` in your CSS.

**In JavaScript:** the same data is available as `window.FOLIO` (for example `FOLIO.name`, `FOLIO.projects`), if you'd rather build parts of the page with code.

## What templates can and can't do

Your page runs inside a **sandbox**. That's what makes it safe to run code from a ZIP on a public page.

| Works | Blocked |
|---|---|
| HTML, CSS (animations, grid, media queries, custom fonts) | Network requests: `fetch`, `XMLHttpRequest`, WebSocket |
| JavaScript for effects, tabs, menus, scroll animations, theme toggles | Cookies, `localStorage`, `sessionStorage`, IndexedDB |
| Images and fonts from the ZIP, or `https://` images | Forms that submit, `<iframe>`, `<embed>`, `<object>` |
| Scripts and styles from cdnjs.cloudflare.com, cdn.jsdelivr.net, unpkg.com; Google Fonts | Scripts or styles from other websites, `eval()` |
| `mailto:` and `tel:` links; links to other websites (they open in a new tab) | Reaching Folio's page, login or data |

Notes:
- A portfolio is a **single page**. Links to other pages inside the ZIP don't work; use `#section` links.
- A "defer" script keeps running after the page is parsed, as it would normally.
- Open the preview and scroll through it: that's exactly what visitors see.
- The page is shown in a frame the full height of the window, so scroll effects like sticky headers work normally.

## What the upload check tells you

If the ZIP can't be used, the message says why: not a ZIP, a disallowed file type, no manifest, a bad id, an unknown category, a missing `index.html`, a `{{placeholder}}` that's never closed, a file that's too big. Problems that won't stop it working are shown as **Things to check** in the preview: an image that isn't in the ZIP, a blocked network request or script, `http://` links, a form, no placeholders at all.

## Managing HTML templates

| Action | How | Portfolios already using it |
|---|---|---|
| **Add** | Drop a ZIP with a new `id` | Nothing changes |
| **Update** | **Download ZIP**, edit, upload again with the same `id` | They change straight away |
| **Replace a built-in** | Upload a ZIP whose `id` is a built-in's, e.g. `clean-professional` | They change straight away; **Reset** brings the original back |
| **Hide** | **Hide** | They keep their look and stay editable; nobody new can choose it |
| **Delete** | **Delete** and confirm | They fall back to the Clean Professional look and can't be published until the owner picks another template |

---

# B. Colours files (JSON)

A template can also be just a colour scheme on one of Folio's 12 built-in layouts. It's quick and needs no HTML.

## How it works

A built-in template has two parts:

1. **A layout**, the page structure. Folio has 12, written as React code in `src/components/portfolio-templates/`.
2. **A look**, the colours, fonts and corner roundness applied to that layout.

The 24 templates that ship with Folio are combinations of a layout and a look. A colours file picks one of the 12 layouts and describes a look.

**The easiest start:** click **Download** on the built-in template closest to what you want. Change the `id` and `name`, adjust the colours, and upload it. Or use **Colours starter** at the top of the page.

## The file format

```json
{
  "version": 1,
  "id": "sunset-pro",
  "name": "Sunset Pro",
  "description": "A warm split layout for marketers who measure what they ship.",
  "groups": ["non-technical"],
  "category": "Marketing & Sales",
  "premium": false,
  "layout": "split",
  "recommendedFor": ["Marketing Professional", "Growth Marketer"],
  "theme": {
    "base": "light",
    "bg": "#fff7ed",
    "surface": "#ffffff",
    "surfaceAlt": "#ffedd5",
    "text": "#1c1917",
    "muted": "#57534e",
    "border": "#fed7aa",
    "accent": "#c2410c",
    "accentText": "#9a3412",
    "onAccent": "#ffffff",
    "highlight": "#f59e0b",
    "ink": "#1c1917",
    "onInk": "#fff7ed",
    "headingFont": "playfair",
    "bodyFont": "inter",
    "monoFont": "mono",
    "radius": 12
  }
}
```

| Field | Required | Rules |
|---|---|---|
| `id` | yes | 3–48 characters: lowercase letters, numbers and single dashes, e.g. `sunset-pro`. It's the template's permanent key. Reusing an existing id **updates** that template |
| `name` | yes | 2–60 characters |
| `description` | yes | 10–220 characters |
| `groups` | yes | `"technical"`, `"non-technical"`, or both |
| `category` | yes | One of: Universal, Software Engineering, Frontend & Mobile, Data & AI, Cloud & Security, Design & Creative, Writing & Content, Marketing & Sales, Business & Consulting, Education, Healthcare, Law & Public Service |
| `premium` | no | `false` (default) = free to publish. `true` = Studio |
| `layout` | yes | One of the 12 layouts below |
| `recommendedFor` | no | Up to 8 professions |
| `theme` | no | The look; see below. Anything you leave out comes from `base` |

**Layouts:**

| Layout | Description |
|---|---|
| `clean` | Light and editorial |
| `developer` | Terminal-style; best with a dark base |
| `bento` | Modular tiles |
| `sidebar` | Profile sidebar beside the content |
| `editorial` | Magazine typography |
| `minimal` | Quiet, text-first |
| `split` | Bold colour panel beside the content |
| `gallery` | Grid of project covers |
| `timeline` | Career told as a timeline |
| `academic` | Classic CV |
| `creative` | Big type on a dark stage |
| `executive` | Formal masthead |

**Theme:**
- **`base`:** `"light"` or `"dark"`. It fills in any colour you don't set.
- **Colours:** hex (`#1f2937`, `#fff`) or `rgb()`/`rgba()`.

  | Key | Used for |
  |---|---|
  | `bg` | Page background |
  | `surface` | Cards |
  | `surfaceAlt` | Alternate panels |
  | `text` | Main text |
  | `muted` | Secondary text |
  | `border` | Lines and card borders |
  | `accent` | Buttons and highlights |
  | `accentText` | Links and accent-coloured text |
  | `onAccent` | Text on accent buttons |
  | `highlight` | Second accent, e.g. dates |
  | `ink` | Dark panels |
  | `onInk` | Text on dark panels |

- **Fonts:** `headingFont`, `bodyFont` and `monoFont` each take one of `inter`, `bricolage`, `playfair`, `garamond`, `grotesk`, `mono`, `syne` or `outfit`.
- **`radius`:** corner roundness in pixels, from 0 to 40.

A colours file can't contain HTML, CSS or scripts. Anything outside these fields is rejected. The preview warns you when text colours fall below the WCAG AA contrast ratio (4.5:1).

**Managing colours templates:** the same as above. **Download** gives you the JSON file, and **Reset** restores a restyled built-in.

---

# Safety

- **Admins only:** only a signed-in admin can upload or change templates, and changes are rejected unless they come from Folio's own website.
- **Strict checking:** every upload is validated on the server. Unknown fields, categories, file types and unsafe file paths are refused, with each problem explained.
- **ZIP protection:** passwords, shortcuts (symbolic links), "zip bombs" and files that expand past the limits are refused before anything is unpacked.
- **Sandboxed pages:** an HTML template runs in an iframe without `allow-same-origin`. Scripts and external-link popups are allowed, but JavaScript cannot read Folio's cookies or parent page. The document's Content-Security-Policy blocks fetch/XHR, frames and forms, while allowing HTTPS images/media and the approved CDNs.
- **People's text is escaped:** details are HTML-escaped, links are limited to `http(s)`, and the data object can't be used to inject script.
- **Preview first:** after choosing a file you see it rendered before anything is saved.
- **Database down:** if the database can't be reached, the site keeps working with the built-in templates.

Only upload templates from trusted authors. The sandbox isolates Folio's cookies and parent page, and blocks fetch/XHR, forms and nested frames. It does **not** prevent all outbound traffic: HTTPS images/media, approved CDN resources and external links are allowed. Template JavaScript receives the portfolio details in `window.FOLIO` and could disclose them through those channels. Review the code and its third-party resources before using it with private drafts.

# Troubleshooting

| Problem | Fix |
|---|---|
| "This doesn't look like a ZIP file" | Make sure the file is a real `.zip` (not a renamed `.rar` or `.7z`) |
| "The ZIP needs a folio-template.json" | Add the manifest at the top level of the ZIP, or inside the single folder you zipped |
| "…file types that aren't allowed" | Remove the listed files, or convert them (e.g. `.mp4` isn't supported) |
| "category … isn't a category Folio knows" | Use a word from the table above, or one exact category name |
| "A `{{` is never closed" | A placeholder has no `}}`, or a `{{#section}}` has no `{{/section}}` |
| The preview is blank or unstyled | Check `style.css` is linked with a relative path (`href="style.css"`) and is in the ZIP |
| An image is missing | It has to be in the ZIP (or an `https://` address), and the path must match, including capital letters |
| My JavaScript doesn't work | Check the **Things to check** list: `fetch`, `localStorage` and `eval` are blocked |
| A script from a CDN is blocked | Only cdnjs.cloudflare.com, cdn.jsdelivr.net and unpkg.com are allowed. Put the file in the ZIP |
| "This file isn't valid JSON" | Usually a missing comma or quote. Compare with the starter file |
| "Templates couldn't be saved because the database isn't reachable" | MongoDB is unreachable. On Atlas, add your current IP address under **Network Access** |
| A new template doesn't show up yet | Changes reach the public site within about a minute, because the list is cached briefly |
| Using PostgreSQL instead of MongoDB | Run `pnpm --filter @workspace/db run push` once in `D:\code\AI-Portfolio-Builder` to create the `template_definitions` and `template_bundles` tables |

# Limits of this version

- **One page:** a portfolio is a single page. An HTML template can't have several pages.
- **Fixed categories:** the category list is fixed (the manifest just names one). Adding a category needs a small code change on both the backend and the frontend.
- **Marketing copy:** Home, Features, Pricing and About still describe the built-in set ("24 templates, 13 free"), while the template gallery counts everything. If you add many templates, update that copy, or ask for those numbers to be calculated live.
- **Profile photos:** Folio's editor doesn't let people add a photo yet, so `{{avatar}}` is usually empty. Design the page to look right without one, using `{{^avatar}}…{{/avatar}}` for a fallback.
- **Search engines:** a visitor's page is shown in a frame, so the portfolio's own search listing (title, description, structured data) comes from the Folio page around it, not from your HTML.
