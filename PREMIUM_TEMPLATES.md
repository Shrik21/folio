# Premium portfolio templates

Five portfolio designs for Folio, each with a reduced free preview and a full paid variant. They read the same portfolio document the app already stores. Nothing here charges a card, stores a key, or changes production.

## What the live site actually does

The live app at [folio-seven-delta.vercel.app](https://folio-seven-delta.vercel.app) is Next.js. `/templates` lists 24 designs. Free designs are badged **Free**. Premium designs are badged **Studio**. A preview lives at `/templates/:id` (for example `/templates/clean-professional`) and renders one sample person through CSS variables such as `--t-bg`, `--t-accent`, and `--t-display`.

`GET https://folio-api-t9uk.onrender.com/api/templates` returns the catalog in `artifacts/api-server/src/lib/portfolio-catalog.ts`. That response has `id`, `name`, `category`, `description`, `premium`, `accent`, `layout`, and `recommendedFor`. It does not have `tier` or `isPremium`. The generated Zod schema strips unknown fields.

This repo does not contain the Next.js template components. `artifacts/portfolio-builder` is the older Vite app. Its public page (`PortfolioCanvas`) only switches among three looks: clean, developer, and bento. The 24 live layouts are not implemented there.

These drafts live in `premium-templates/` as Next.js-compatible React components (CSS modules, no Vite-only APIs, no router). The same five ids are in the API catalog (`portfolio-catalog.ts`) and in `GET /api/templates` (`listAllTemplates`), with `premium: true`, `isPremium: true`, and `tier: "premium"`. Publishing is still blocked for every premium id by `publicationError` in `artifacts/api-server/src/lib/portfolio-access.ts`, which returns 402. That blanket check stays until a verified webhook writes an entitlement. The live Next app lists whatever that endpoint returns, then draws a preview from its own layout components. These five layouts are not among those components, so the cards can appear while the preview and `/p/:slug` still need the Next.js source. The API does not render `/p/:slug`; `POST /api/templates/:id/render` only fills uploaded HTML bundles.

## Preview

```bash
pnpm install
pnpm --filter @workspace/premium-templates dev
```

Open `http://localhost:5174/`.

| URL | What it shows |
| --- | --- |
| `/#/meridian/free` | Reduced preview |
| `/#/meridian/premium` | Full design |
| `/?chrome=0#/atelier/premium` | The template only, no toolbar |

The same routes exist for `atelier`, `nocturne`, `vanguard`, and `lumen`. On the premium variant the toolbar can switch accent. The free preview ignores that color. The sample person, Ananya Iyer, is fictional.

```bash
pnpm --filter @workspace/premium-templates test
pnpm --filter @workspace/premium-templates typecheck
```

## The designs

Every template consumes `PortfolioContent`: `personalInfo` (name, headline, email, phone, location, summary, avatar), `experience`, `education`, `skills`, `projects` (name, description, technologies, githubUrl, liveUrl, image), and `socialLinks` (github, linkedin, twitter, website). `profession` from the portfolio record is the eyebrow. Empty sections are omitted. Links allow only `http`, `https`, `mailto`, and `tel`.

The catalog tier of each design is `premium` / `isPremium: true`. `free` and `premium` on the component are render variants, not plans. A free account can open the reduced variant. Paying is what unlocks the full variant and publishing.

Motion is a short load-in on the hero and a scroll reveal further down (`animation-timeline: view()` where the browser supports it). Hover states are limited to the premium variant. `prefers-reduced-motion: reduce` disables both. The free preview does not animate. Accent colors are checked against the page background and kept only when contrast is at least 4.5:1. The free preview always uses the default accent.

Screenshots below are desktop, 1440px wide, of the fictional sample. Phone captures at 390px are the `*-premium-mobile.jpg` files in the same folder.

### Meridian

Magazine page. Fraunces and Outfit, ivory paper, copper ink. The paid page opens the first project as a feature story, then a ruled index, the full career, education, skills, and a dark contact band.

Free preview: masthead, one project as a row, one role, four skills. No feature story, education, or contact band. Copper is locked. A **Made with Folio** badge and a footer line stay on the page.

![Meridian free preview](premium-templates/screenshots/meridian-free.jpg)

![Meridian premium](premium-templates/screenshots/meridian-premium.jpg)

### Atelier

Dark studio. Syne and Manrope, near-black ground, a chartreuse accent used as a label color rather than body text. A sticky identity rail sits beside a mosaic of project plates.

Free preview: rail, introduction, and two stacked plates. No experience, education, skills, or contact row. Accent is locked. The badge stays.

![Atelier free preview](premium-templates/screenshots/atelier-free.jpg)

![Atelier premium](premium-templates/screenshots/atelier-premium.jpg)

### Nocturne

A night page for engineers that is not a terminal theme. Newsreader, Figtree, and IBM Plex Mono. The paid page adds a spec strip built only from fields that exist (location, profession, current company), dossier rows with a technology column, a timeline, education, and contact.

Free preview: introduction, one project, six skills. No spec strip, experience, education, or contact block. Accent is locked. The badge stays.

![Nocturne free preview](premium-templates/screenshots/nocturne-free.jpg)

![Nocturne premium](premium-templates/screenshots/nocturne-premium.jpg)

### Vanguard

Executive page. Source Serif 4 and Libre Franklin, warm paper, navy, and a champagne rule. The career is the main story. Projects are a quiet grid underneath.

Free preview: centered introduction and two roles, plus five skills. No navy masthead, projects, education, or correspondence card. Accent is locked. The badge stays.

![Vanguard free preview](premium-templates/screenshots/vanguard-free.jpg)

![Vanguard premium](premium-templates/screenshots/vanguard-premium.jpg)

### Lumen

Warm bento. Instrument Serif and Plus Jakarta Sans. Paper tiles on a tinted ground. The paid page is the full grid: about, projects, skills, experience, education, and contact, with a light wash and a tile hover.

Free preview: name, monogram, about, two projects, six skills. Flat paper, no experience, education, or contact tile. Accent is locked. The badge stays.

![Lumen free preview](premium-templates/screenshots/lumen-free.jpg)

![Lumen premium](premium-templates/screenshots/lumen-premium.jpg)

## Registry

`premium-templates/src/catalog.ts` is the metadata. `registry.tsx` binds each id to a component. Ids match the API catalog.

| id | layout | accent | category |
| --- | --- | --- | --- |
| `meridian` | `meridian` | `#8c3f24` | Writing & Content |
| `atelier` | `atelier` | `#d6ef4a` | Design & Creative |
| `nocturne` | `nocturne` | `#9ec1ff` | Software Engineering |
| `vanguard` | `vanguard` | `#6b4e2a` | Business & Consulting |
| `lumen` | `lumen` | `#9a3412` | Design & Creative |

Each entry has `premium: true`, `isPremium: true`, and `tier: "premium"`.

Render from the Next app:

```tsx
import { PremiumTemplateView, resolveRenderVariant } from "@/premium-templates";

const variant = resolveRenderVariant(entitlement, { id: template.id, isPremium: template.premium });

<PremiumTemplateView id={template.id} portfolio={portfolio} variant={variant} accent={accent} />
```

`portfolio` needs `slug`, `profession`, `purpose`, `templateId`, and `content` in the shape above.

## Plans

Defined in `premium-templates/src/entitlements.ts` as `PLAN_OFFERS`. Amounts in code are minor units (paise or cents), which is what Razorpay expects.

| Plan | India | Global list price | Unlocks |
| --- | --- | --- | --- |
| Free | ₹0 | $0 | Basic templates. Premium designs open as the reduced preview, with the badge. |
| Template Pass | ₹299 once | $5 once | Publish one premium template. Full variant, no badge. |
| Pro | ₹199 / month or ₹1,499 / year | $5 / month or $39 / year | Every premium template, custom domain, analytics, priority Gemini. |
| Lifetime Bundle | ₹2,499 once | $49 once | Everything in Pro, kept. |

Confirm with an accountant whether the rupee prices are GST-inclusive before creating the plans in the Razorpay dashboard.

`canPublishTemplate` is the publish gate:

- A design with `isPremium: false` can be published on every plan.
- Free, missing, canceled, past due, or an ended Pro period cannot publish a premium design.
- An active Template Pass publishes only the id in `templateIds`.
- Active Pro and Lifetime publish every premium id.
- A second Template Pass replaces the previous template. It does not stack. Pro is how someone keeps more than one.
- A Template Pass does not downgrade an active Pro or Lifetime.
- `hasProFeatures` is the check for custom domain, analytics, and priority Gemini. Template Pass is false.

`resolveRenderVariant` returns `"premium"` only when publish would be allowed. Otherwise the public page renders the free preview. The URL stays up. The paid layout does not.

`publicationDecision` returns `null` when publishing is allowed, `400` for an unknown template, and `402` otherwise. It is the function to put inside `publicationError` once billing exists. Until then the API still answers 402 for every premium template, including these five, with "Premium publishing is not available yet."

## Razorpay, primary

Use Razorpay. Stripe is invite-only for new Indian businesses, so it cannot be the path that actually ships.

Do not add the Razorpay SDK or any key in this repository. Create the key id, key secret, and webhook secret in the Razorpay dashboard and set them only in the host's environment:

- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET`
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` for Checkout.js (publishable)

Charge **INR** through Razorpay: ₹299, ₹199, ₹1,499, and ₹2,499. Show the USD prices on the pricing page as the global list price. Turn on international payments in the Razorpay dashboard before offering a USD charge. Until that is enabled, Indian cards pay in INR. Do not invent a second processor to force USD.

Create the plans in the dashboard, not in git:

| Offer id in code | Razorpay | Amount |
| --- | --- | --- |
| `template_pass` | Order (one-time) | ₹29900 paise, or 500 cents when USD is enabled |
| `pro_monthly` | Subscription plan | ₹19900 paise / month |
| `pro_yearly` | Subscription plan | ₹149900 paise / year |
| `lifetime` | Order (one-time) | ₹249900 paise |

### Checkout

1. The browser asks the API for an order or a subscription. The API looks up the signed-in user and refuses if `userId` is missing.
2. For a Template Pass or Lifetime, the API creates a Razorpay order with `amount`, `currency: "INR"`, and `notes: { userId, offerId, templateId }`. `templateId` is required for `template_pass` and must be one of the five ids.
3. For Pro, the API creates a subscription against the dashboard plan id, with the same notes. Store the returned `subscription_id`.
4. The browser opens Checkout.js with the order id or subscription id and the publishable key.
5. The Checkout success callback is not trusted. It can show "We're confirming your payment." Publishing stays locked until the webhook lands.

### Webhook

`POST /api/billing/razorpay/webhook` reads the **raw** body. Compute HMAC-SHA256 with `RAZORPAY_WEBHOOK_SECRET` and compare it to `X-Razorpay-Signature` with a timing-safe compare. Reject a mismatch with 400.

Insert `X-Razorpay-Event-Id` into a `billing_events` collection with a unique index before applying it. A duplicate insert means the event was already handled: respond 200 and do nothing.

Load the user from `notes.userId`. Ignore the event if the notes were not written by our create-order call. Ignore it if `amountMatchesOffer(offerId, amount, currency)` is false. Then:

| Event | Write |
| --- | --- |
| `payment.captured` | Template Pass or Lifetime only. Pro must not be granted from a one-time capture. |
| `subscription.activated`, `subscription.charged` | Pro, status `active`, `currentPeriodEnd` from the subscription. |
| `subscription.halted` | Pro status `past_due`. |
| `subscription.cancelled`, `subscription.completed` | Pro status `canceled`. |
| `payment.failed` | No change. Halting the subscription is the downgrade. |

`applyRazorpayEvent` is that transition. Persist its return value on the user. Respond 200 only after the write succeeds, so Razorpay retries a failed write.

### MongoDB

Add `billing` on the existing `users` document. Do not create a parallel user table.

```ts
billing: {
  plan: "free" | "template_pass" | "pro" | "lifetime";
  status: "active" | "past_due" | "canceled" | "none";
  interval: "month" | "year" | "once" | "lifetime" | null;
  templateIds: string[];
  currentPeriodEnd: Date | null;
  provider: "razorpay" | "stripe" | null;
  providerCustomerId: string | null;
  providerSubscriptionId: string | null;
  providerPaymentId: string | null;
  updatedAt: Date | null;
}
```

`billing_events`: `{ eventId, provider, processedAt }` with a unique index on `{ provider, eventId }`.

Missing `billing` is the free plan (`emptyEntitlement()`).

### Where to enforce it

Both checks are server-side. The browser preview is not the gate.

- **Publish** (`POST` publish in `artifacts/api-server/src/routes/portfolios.ts`): load the owner's `billing`, then `publicationDecision`. A 402 means the draft can stay on that template id, but it cannot go live as the paid design.
- **Public page** (`/p/:slug`): load the portfolio, then the owner's entitlement, then `resolveRenderVariant`. Render `PremiumTemplateView` with that variant. Do this on the server so a free account cannot swap the variant in the client.
- **Custom domain, analytics, priority Gemini**: `hasProFeatures`. Template Pass does not turn those on.

The Next picker can keep using the Studio badge it already shows for `premium: true`. "Preview" is always available. "Use this template" may save the id. "Publish" calls the API and shows the 402 message until the webhook has written an active entitlement.

The OpenAPI schema does not yet have `tier` or `isPremium`. Leave them on `premiumTemplateCatalog` in the Next app. If they should travel on `GET /api/templates`, add optional fields to `lib/api-spec/openapi.yaml` and regenerate the clients. Do not hand-edit the generated Zod.

## Stripe, secondary

Keep Stripe as a second writer into the same `billing` object, for a later merchant account that Stripe will actually enable. Do not block the Razorpay launch on it, and do not put Stripe keys in the repo.

Same offers, same amounts. Checkout Session `mode: "payment"` for Template Pass and Lifetime, `mode: "subscription"` for Pro. `checkout.session.completed` is the source of truth, and only after `amountMatchesOffer`. `customer.subscription.updated` maps `active`, `past_due`, and `canceled`. `customer.subscription.deleted` cancels Pro. `applyStripeEvent` performs those writes. Verify `Stripe-Signature` with `STRIPE_WEBHOOK_SECRET` against the raw body, and dedupe on the Stripe event id in `billing_events`.

Environment names, when that account exists: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.

## What this change does not do

- No Razorpay or Stripe package, no live checkout, no webhook route, no keys, no edits to `.env` or host config.
- No deploy, and the blanket 402 on premium publish is unchanged.
- The Vite canvas still paints unknown ids with the generic clean layout. The real rendering is `PremiumTemplateView`.
