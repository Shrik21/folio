# `/loop` — Folio UI/UX Rebuild

## Copy-paste command

Use this command with the implementation agent:

```text
/loop Read UI_UX_REBUILD_LOOP.md completely and execute it. Work autonomously through the audit → design → implementation → browser review → critique → refinement cycle. Continue iterating until every Definition of Done item passes. Do not claim completion from a successful build alone, do not leave placeholder UI, and do not stop after the first visually acceptable pass.
```

If that agent does not support `/loop`, send the same text without `/loop` and instruct it to treat the Iteration Loop section as mandatory.

---

## Mission

Rebuild the Folio frontend experience into a distinctive, dark-first, conversion-focused product that people trust and enjoy using.

Folio converts a resume and a few guided answers into a polished public portfolio. Its audiences are developers, designers, freelancers, students, and job seekers. The experience must quickly answer:

1. What will Folio create for me?
2. Can I see the result before signing up?
3. Will the portfolio look credible to recruiters and clients?
4. How quickly can I publish?
5. Can I control and edit the result?

The current frontend has useful architecture but looks and behaves like an unfinished AI-generated SaaS template. It also contains non-functional product screens. You may substantially rewrite the frontend UI and component structure, but preserve the existing Express backend and its data contracts.

## Repositories

- Frontend: `D:\portfolio-builder`
- Existing backend: `D:\code\AI-Portfolio-Builder`
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4

Read `AGENTS.md`, `CLAUDE.md`, `package.json`, the existing routes, and the backend route/schema implementations before changing code.

## Primary success condition

A first-time visitor should understand the value within five seconds, interact with a convincing portfolio preview without signing up, comfortably browse in dark or light mode, and reach a clear signup/import action without confusion.

The result must feel designed specifically for a portfolio-building product—not like a generic collection of rounded cards, gradients, stock illustrations, and fade-up animations.

## Non-negotiable constraints

- Dark mode is a first-class theme, not an inverted afterthought.
- Also provide a complete light mode and a three-state theme preference: `system`, `light`, and `dark`.
- Persist the theme without a flash of the wrong theme during hydration.
- Maintain WCAG AA contrast in both themes.
- Use Server Components by default and small Client Component islands for interaction.
- Preserve SEO-friendly server-rendered primary content.
- Respect `prefers-reduced-motion` throughout.
- Keep the existing backend; do not create a second application backend.
- Do not use invented testimonials, fake customer logos, fake usage numbers, fake portfolio data presented as real, or unsupported claims.
- Do not leave decorative buttons, fake form submissions, dead links, or simulated publishing.
- Do not use animation to hide slow loading or broken states.
- Do not add heavy 3D, WebGL, video backgrounds, or autoplay media unless performance and accessible fallbacks are proven.

## Aesthetic direction to explore

Begin with the working concept **“The Portfolio Workshop”**: the site feels like a precise creative workspace where raw career material becomes a finished public artifact.

The distinctive hero moment should be a real, interactive transformation canvas:

```text
┌─────────────────────────────────────────────────────────────────┐
│ Navigation                       Theme          Sign in  Create  │
├──────────────────────────────┬──────────────────────────────────┤
│ Turn your experience into    │ Resume/source    Live portfolio  │
│ a portfolio worth opening.   │ ┌───────────┐    ┌─────────────┐ │
│                              │ │ Experience│ →  │ Alex Morgan │ │
│ [Build my portfolio]         │ │ Projects  │    │ Work grid   │ │
│ [Explore a live example]     │ └───────────┘    └─────────────┘ │
└──────────────────────────────┴──────────────────────────────────┘
```

Visitors should be able to switch profession and template, or advance through two or three curated states, and immediately see the output change. It must work with keyboard controls, have a static reduced-motion state, and remain useful on mobile.

This is a starting direction, not permission to blindly apply a style. Before coding, propose and compare three compact visual concepts. Select one based on audience fit, conversion clarity, accessibility, performance, and distinctiveness.

Avoid familiar AI-template defaults:

- purple/blue gradient blobs as the main identity;
- glassmorphism everywhere;
- identical rounded cards for every piece of content;
- an all-centered homepage;
- random glowing orbs, particles, grids, and excessive blur;
- monospace labels, uppercase eyebrows, and arrows added to every link;
- highlighting one word in every heading with a gradient;
- fade-and-slide animation on every section;
- fake terminal windows unless they explain a developer-specific template;
- enormous headings that force the actual product below the fold.

Spend visual boldness on one memorable transformation/demo experience. Keep the rest calm, readable, and disciplined.

## Phase 1 — Evidence-based UX audit

Do not start by changing colors. First run the frontend and inspect every important route at desktop and mobile widths.

Audit at least:

- `/`
- `/features`
- `/templates`
- `/examples`
- `/pricing`
- `/resume-to-portfolio`
- audience landing pages
- `/guides` and one guide article
- `/login` and `/signup`
- every onboarding step
- every dashboard section
- all three public portfolio renderers through `/p/[slug]`

For every route, record:

- the user's goal;
- the primary action;
- information hierarchy;
- confusion or unnecessary friction;
- theme/contrast defects;
- mobile defects;
- keyboard and focus defects;
- empty, loading, error, and success states;
- broken links or inactive controls;
- whether the page helps conversion or distracts from it.

Capture baseline screenshots at approximately 390×844 and 1440×1000. Add the audit and screenshots to a project-local `design-reviews/` directory.

## Phase 2 — Design system before page implementation

Create `design-system/folio/MASTER.md` as the source of truth. Do not begin full page implementation until this document exists.

### Required design exploration

Present three design directions containing:

- a one-sentence concept;
- a five-to-seven-color dark palette;
- the corresponding light palette;
- typography choice and roles;
- homepage layout idea;
- signature interaction;
- expected strengths, risks, and audience fit.

Critique each direction for generic AI-design traits. Select or combine a direction and explain why.

### Required token architecture

Define semantic tokens rather than scattering raw colors across components:

- `background`, `surface`, `surface-raised`, `surface-sunken`;
- `foreground`, `foreground-muted`, `foreground-subtle`;
- `primary`, `primary-hover`, `on-primary`;
- `accent`, `on-accent`;
- `border`, `border-strong`, `focus-ring`;
- `success`, `warning`, `danger`, `info` and their surfaces;
- shadow/elevation levels for both themes;
- consistent radii, spacing, type scale, container widths, and motion durations.

Do not use one radius and one shadow on every element. Hierarchy must be expressed through spacing, type, color, borders, and elevation—not through more decoration.

### Typography

- Choose typography intentionally for the creator/job-seeker audience.
- Do not accept Inter simply because it is already installed.
- Use at most two font families and load them efficiently with `next/font`.
- Maintain at least 16px default body text, approximately 1.5 line-height, and readable line lengths.
- Establish clear display, heading, body, label, caption, and numeric styles.
- Avoid all-caps interface labels unless the content genuinely requires them.

### Theme implementation

- Use class- or data-attribute-driven themes, not an uncontrolled mix of system `dark:` variants and hardcoded light backgrounds.
- Set `color-scheme` correctly.
- Provide an accessible theme menu with System, Light, and Dark options.
- Persist preference locally and honor system changes when System is selected.
- Prevent hydration mismatch and theme flash.
- Ensure browser chrome/theme-color metadata is appropriate.
- Verify focus, disabled, hover, selected, destructive, chart, skeleton, and overlay colors in both themes.

## Phase 3 — Rebuild the marketing experience

### Homepage

The homepage should be a coherent story, not a stack of feature sections.

Recommended narrative:

1. **Hero transformation canvas** — outcome-first headline, concise explanation, live portfolio transformation, primary CTA, secondary example action.
2. **Outcome proof** — real portfolio examples or clearly labeled demonstrations for multiple professions.
3. **How it works** — Resume/details → refine → publish, shown as one understandable flow.
4. **Control and customization** — demonstrate that users can edit the AI output rather than accept a black box.
5. **Template gallery** — large previews with meaningful filters and direct preview actions.
6. **Trust and ownership** — explain privacy, editing, custom URL/domain availability, and what the user owns. State only supported facts.
7. **Pricing** — transparent plan differences with no surprise conditions.
8. **Focused final CTA** — repeat the actual value, not generic motivational copy.

Homepage requirements:

- The product must appear above the fold.
- One primary CTA label should remain consistent throughout the site.
- Do not require account creation to inspect example output.
- Do not autoplay a carousel. Provide explicit controls if a carousel is justified.
- Real screenshots/previews should carry more weight than abstract illustration.
- Mobile must retain the transformation story without tiny side-by-side panels.

### Templates and examples

- Use large, legible previews instead of small thumbnail cards.
- Allow profession/style filtering without hiding all content behind JavaScript.
- Provide full preview, template details, and a direct “Use this template” path.
- Clearly label demo content.
- Keep filters keyboard accessible and reflect meaningful state in the URL when appropriate.

### Features, pricing, and intent pages

- Give each page one clear job and distinct content hierarchy.
- Replace repetitive card grids with layouts matched to the information.
- Make pricing easy to compare on mobile and desktop.
- Put limitations and plan differences in plain language.
- Keep audience landing pages genuinely audience-specific; do not only swap nouns.
- Add relevant internal links and an action matching the page's search intent.

### Guides

- Create a readable editorial layout with strong article hierarchy, table of contents for long guides, useful examples, author/update information, and related content.
- Avoid making guides look like dashboard pages.
- Both themes must support comfortable long-form reading.

## Phase 4 — Rebuild product UX

Visual polish does not excuse non-functional screens. Connect every product interaction to real state and backend behavior.

### Authentication

- Use one focused form and one proof/demo area; do not add decorative complexity.
- Provide persistent labels, password visibility control, validation near fields, loading state, clear OAuth separation, and useful server errors.
- Preserve intended return URL after authentication.
- Test keyboard, password-manager, and narrow-screen behavior.

### Onboarding

Rework onboarding as a reassuring, low-friction guided flow:

1. Import a resume or start manually.
2. Review extracted information.
3. Select profession/goals.
4. Select and customize a template.
5. Preview and publish.

Requirements:

- Show progress with meaningful step names, current step, and completed state.
- Preserve saved work across refresh and navigation.
- Allow back navigation without data loss.
- Use progressive disclosure; do not show every portfolio field at once.
- Explain supported file types and sizes before upload.
- Give upload, parsing, success, failure, and retry feedback.
- Let users correct parsed content before publishing.
- Make template selection work with pointer and keyboard.
- Render the real user's content in preview.
- Use a mobile preview switch rather than squeezing editor and preview side by side.
- Provide a clear finish state with the real public URL and next actions.

### Dashboard/editor

The dashboard should feel like a focused publishing studio, not an admin template.

- Prioritize Edit, Preview, and Publish status.
- Use a stable desktop workspace and a sensible mobile navigation pattern.
- Show saved/saving/error status accurately.
- Separate content structure from visual appearance.
- Make repeatable sections such as projects and experience easy to add, reorder, edit, and remove.
- Use a responsive live preview with desktop/mobile viewport controls only when it materially helps.
- Do not fake analytics. Show real data or a clearly explained empty/unsupported state.
- Clearly distinguish draft, published, and unpublished states.
- Require confirmation only for destructive or hard-to-reverse actions.
- Use toast messages sparingly; keep field errors near the relevant field.

### Public portfolios

- Preserve the personality of each template instead of forcing every template through the Folio marketing design system.
- Make projects and contact actions prominent.
- Ensure accessible link names, semantic headings, responsive media, and printable/resume-friendly output where practical.
- Provide an elegant not-found/unpublished state.
- Do not expose private draft data.

## Phase 5 — Motion and interaction language

Motion must explain cause and effect.

Use motion for:

- transforming the resume preview into a portfolio;
- switching templates while preserving spatial context;
- opening panels/dialogs;
- confirming save/publish state;
- reordering repeatable content;
- revealing validation or status changes.

Motion guidelines:

- Micro-interactions: approximately 120–200ms.
- Panels/dialogs: approximately 180–280ms.
- Hero transformation: approximately 400–700ms, user-controlled or performed once.
- Exit transitions should be slightly faster than entry transitions.
- Prefer opacity and transform; avoid animating layout-heavy width/height when possible.
- Stop or simplify nonessential motion for reduced-motion users.
- Pause off-screen animation and avoid permanent background movement.
- Do not animate every section simply because it enters the viewport.

All interactive elements need visible hover, active, focus, loading, disabled, and selected states. Touch targets must be at least 44×44px with sufficient separation.

## Phase 6 — SEO, AEO, performance, and trust protection

The redesign must not damage discoverability.

- Keep meaningful page content in server-rendered HTML.
- Maintain one H1 and logical heading hierarchy per page.
- Preserve/fix route-specific titles, descriptions, canonicals, Open Graph data, robots rules, sitemap entries, and safe JSON-LD.
- Public portfolios must have correct `/p/[slug]` canonical and social metadata.
- Guides should use valid Article and Breadcrumb structured data.
- Never place unsanitized user content into `dangerouslySetInnerHTML`.
- Use `next/image` or equivalent responsive image handling with reserved dimensions.
- Avoid layout shift and reserve space for previews, async content, and fonts.
- Lazy-load below-the-fold media and heavy interactive code.
- Analyze bundle size and prevent the animation library from expanding every route's client bundle.
- Use honest, answer-first copy that search engines and answer engines can understand.
- Do not treat `llms.txt` as a replacement for content, sitemap, robots, or structured data.

Performance targets for important marketing pages on a production build:

- Lighthouse Performance: at least 90 on representative desktop and mobile runs, allowing documented environment variance.
- Accessibility: at least 95, with no known critical violations.
- SEO: at least 95.
- CLS below 0.1.
- No horizontal overflow at required viewports.

## Mandatory iteration loop

Repeat this loop for each major surface: homepage, templates/examples, authentication, onboarding, dashboard, and public portfolios.

### Step 1 — Define

- State the page's user, goal, primary action, and success signal.
- Identify what must be visible before scrolling.
- Identify the one visual or interaction idea carrying the page.

### Step 2 — Implement

- Build with real content/state where available.
- Use design-system tokens and shared primitives.
- Preserve accessibility and reduced-motion behavior from the start.

### Step 3 — Render

- Start the actual application.
- Capture desktop and mobile screenshots.
- Inspect light, dark, and system themes.
- Exercise interactions with mouse, keyboard, and touch-size viewport.

### Step 4 — Critique

Ask and answer:

- Is the product and outcome obvious within five seconds?
- Is there one unmistakable primary action?
- Does the page feel like Folio, or like a generic SaaS template?
- Is the information hierarchy clear without decorative labels?
- Does dark mode feel designed rather than inverted?
- Is any animation distracting, repetitive, or hiding information?
- Are any controls inactive, misleading, or missing feedback?
- Does mobile preserve the intent instead of merely stacking desktop sections?
- Are contrast, focus, touch targets, and reading width acceptable?
- Can anything be removed without losing meaning?

### Step 5 — Fix and repeat

- Record the critique in `design-reviews/<surface>-iteration-N.md`.
- Fix the highest-impact problems.
- Capture new screenshots and compare them with the previous pass.
- Perform at least two genuine visual review passes per major surface.
- Continue beyond two when acceptance criteria still fail.

Do not accept source-code inspection as visual verification. Do not say “responsive” or “accessible” without testing it.

## Required viewport and state matrix

Verify at minimum:

| Width | Purpose |
|---:|---|
| 320px | narrow-phone stress case |
| 390px | common mobile |
| 768px | tablet |
| 1024px | small desktop |
| 1440px | standard desktop |
| 1920px | wide-screen containment |

For each major product flow, check:

- light, dark, and system theme;
- logged out and logged in;
- empty, loading, populated, error, and success states;
- keyboard-only navigation;
- reduced motion;
- slow network where relevant;
- long names, long project titles, missing images, and large content collections.

## Quality gates

Before finishing, all of the following must pass:

```powershell
pnpm lint
pnpm exec tsc --noEmit
pnpm test
pnpm build
```

Also run:

- browser-based end-to-end tests for the core journey;
- an internal-link crawl;
- an automated accessibility scan plus manual keyboard verification;
- Lighthouse on `/`, `/templates`, one intent page, and one public portfolio;
- metadata/canonical/structured-data checks;
- a bundle-size review;
- screenshot review at every required width.

Do not silence errors, weaken lint rules, skip tests, or replace assertions with snapshots that merely preserve broken output.

## Definition of Done

The redesign is complete only when:

- The homepage communicates the product and displays a convincing result above the fold.
- The visual identity is distinctive and documented in `design-system/folio/MASTER.md`.
- Dark, light, and system themes are complete, persistent, flash-free, and accessible.
- Marketing pages do not look like repeated variants of the same card grid.
- Every primary CTA works and leads to the expected next action.
- Authentication, onboarding, editing, previewing, and publishing use real persisted data.
- Mobile UX is intentionally designed, not only stacked.
- Keyboard navigation and visible focus work across all flows.
- Reduced-motion mode remains complete and understandable.
- All internal links resolve correctly.
- SEO/AEO metadata and server-rendered content remain correct.
- Security fixes from `IMPLEMENTATION_TASKS.md`, especially safe JSON-LD handling and public-profile caching, are preserved or completed.
- Lint, TypeScript, tests, build, accessibility scans, and end-to-end tests pass.
- No temporary scripts, hardcoded user identities, fake data presented as real, inactive controls, or placeholder production copy remain.
- Final screenshots demonstrate both themes on desktop and mobile.

## Final handoff format

Report:

1. Chosen design concept and why it fits Folio.
2. The final dark and light token palettes and typography.
3. Pages and components rebuilt.
4. UX problems fixed, with before/after screenshots.
5. Core flows manually and automatically verified.
6. Accessibility, Lighthouse, bundle, lint, type-check, test, and build results.
7. Backend or environment changes.
8. Remaining limitations, if any.

Do not use “premium,” “modern,” “beautiful,” or “production-ready” as evidence. Demonstrate quality through working interactions, screenshots, test results, accessibility, performance, and clear user outcomes.
