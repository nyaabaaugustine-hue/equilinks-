# UI & Project Improvement — Delivery Plan

**Source:** `Equilinks — 500 UI & Project Improvement Suggestions` (the 500-item review, numbered 1–500).
**Companion:** `docs/project-improvements.md` holds the 300-item governance/infrastructure catalogue.

This plan turns the 500 suggestions into ordered work, records what has shipped, and separates the items that need
something only the practice or a provider can supply (photography, legal wording, database, email account) from the
ones the codebase can settle on its own.

---

## Sequencing principle

Work in this order, because each phase unblocks the next:

1. **Foundations** — things that are wrong, unsafe or inaccessible today. No client input needed.
2. **Client content** — copy, photography, credentials, fees, legal review. Blocks launch, not code.
3. **Conversion depth** — service pages, FAQ depth, corporate pipeline.
4. **Platform** — database, notification email, staff auth, request inbox.
5. **Growth** — analytics, resources programme, localisation, measurement.

---

## Phase 0 — Foundations (shipped in this pass)

### Structure and shared configuration

| Item | What changed |
| --- | --- |
| 411 | `src/content/site.ts` — one source for name, address, phones, email, hours, map URLs, crisis wording |
| 412 | `src/content/services.ts` — service catalogue shared by homepage and `/services` |
| 413 | `src/content/navigation.ts` — one nav list for desktop and mobile |
| 420, 421 | `src/lib/validation.ts` — shared schemas used by client *and* server |
| 444, 445 | README rewritten to match the code (no PostgreSQL claim, real routes, real scripts) |
| 448 | `npm run typecheck` added |

### Accessibility and interaction

| Item | What changed |
| --- | --- |
| 1, 2 | Skip link; `<main id="main-content" tabIndex={-1}>` |
| 3, 202 | `scroll-padding-top` + `scroll-margin-top`, so `#individual` and `#location` clear the sticky header |
| 4, 5 | Real `:focus-visible` rings everywhere; input `outline:none` effectively replaced |
| 6, 10, 11, 191 | Mobile menu closes on Escape and on route change, restores focus to the toggle, locks background scroll |
| 7, 8, 9 | Dynamic "Open/Close menu" label, `aria-controls`, `aria-expanded` |
| 12, 13, 14 | Nav and footer link lists, landmarks named, `aria-current="page"` on the active route |
| 15, 16, 17, 18, 19 | Status/error regions, `aria-invalid`, `aria-describedby`, focus moved to the result, error summary |
| 20 | Field-level messages from the shared schema instead of one generic error |
| 22 | Consent text links to `/privacy` |
| 23 | 44px tap targets for the nav CTA, mobile toggle, footer links and topic pills |
| 24, 25 | `tel:` and `mailto:` links with readable names |
| 26, 27 | Hero converted to `next/image` with real alt text; decorative icons `aria-hidden` |
| 28, 42, 43 | Type floor: body 16px, eyebrows 11px, footer/form text 11–14px instead of 8–11px |
| 29, 115, 454, 477 | Map is the practice's own Google Maps embed (`LocationMap`), lazily loaded when it nears the viewport; it is no longer a click-to-load facade, so Google receives the page visit |
| 50 | Global focus rings reach cards, links and pills |

### Forms and conversion

| Item | What changed |
| --- | --- |
| 173, 211, 212 | `/contact` no longer posts to `/book`; new `ContactForm` → `POST /api/enquiries` |
| 214–222 | Origin check, content-type check, body-size cap, honeypot, rate limit, shared validation |
| 223, 244 | `aria-busy`, disabled-while-sending, reference number in the success state |
| 224, 225 | Values preserved on failure; date min/max now set after mount (no hydration mismatch) |
| 226, 228, 232 | 90-day booking window, preferred time band, preferred contact method |
| 234, 236, 238, 240 | Autocomplete tokens, `inputmode`, `maxLength`, inline privacy guidance |
| 254, 255, 256, 257 | `noValidate` + custom messages, focus moves to first invalid field |
| 261 | Honeypot instead of a CAPTCHA |
| 270 | Starter/implementation notes removed from user-facing UI |
| 112, 114, 244 | "What happens next" steps and a crisis notice beside the booking journey |

### SEO and metadata

| Item | What changed |
| --- | --- |
| 326, 327 | `sitemap.ts` and `robots.ts` (admin and API disallowed) |
| 328, 329 | Canonical URL and unique description on every route |
| 331, 334, 342 | Twitter card, web manifest, OpenGraph siteName/locale |
| 333, 197 | `app/icon.svg` — `/favicon.ico` no longer 404s |
| 335, 336, 340 | LocalBusiness/MedicalBusiness, opening hours, area served, BreadcrumbList JSON-LD |
| 339 | FAQPage structured data on `/faq` |
| 343, 344, 345 | Homepage title/description target local intent |
| 198, 199 | Branded 404 and route error boundary |
| 176, 203 | Breadcrumbs on every interior page |

### Performance and security

| Item | What changed |
| --- | --- |
| 371, 374, 395 | LCP hero uses `next/image` with `priority`, `sizes` and a fixed aspect box |
| 375, 380 | Map deferred behind a click; third-party cost removed from first paint |
| 383, 98 | AVIF/WebP enabled |
| 384 | Unused `Building2`/`Quote` imports removed |
| 451, 455, 456, 478 | CSP, Referrer-Policy, nosniff, X-Frame-Options, Permissions-Policy, COOP |
| 56–59, 374–378 | Google Fonts `@import` replaced with self-hosted variable fonts via `next/font/local` — one woff2 per style, `display:swap`, no build-time network dependency |
| 455, 456 | CSP no longer allows `fonts.googleapis.com` or `fonts.gstatic.com`; `upgrade-insecure-requests` added in production builds |
| 457, 458, 174 | `/admin` blocked in production (404) unless `ENABLE_ADMIN_PREVIEW=true`; `noindex` either way |
| 461, 462, 463 | Origin check, rate limiting, length-limited fields |

### New pages

`/faq` (with FAQ structured data), `/accessibility` (statement + feedback route), interim `/privacy` and `/terms`
summaries that describe what the forms actually do, plus `/sitemap.xml`, `/robots.txt` and `/manifest.webmanifest`.

---

## Phase 1 — Client content (blocks launch, not code)

These need decisions or assets from Equilinks. Code is ready to receive them.

| Items | Need |
| --- | --- |
| 84, 89, 136, 125, 291, 372 | Approved practice photography and the verified portrait (replace Unsplash/Pexels) |
| 288, 289, 132, 133, 283, 140 | Verified name, title, credentials, registration numbers, languages |
| 271–274, 277, 284–287, 315–324 | Legally reviewed privacy notice, consent, safeguarding and cancellation wording |
| 279, 280, 367 | Fees, payment methods, cancellation terms (or an explicit "fees on enquiry") |
| 300, 302, 293 | Copy review by the practice; tone-of-style guide |
| 143, 147–157 | Per-service depth: duration, format, referral routes, comparison table |
| 167, 168, 191 | Three reviewed articles before `/resources` is promoted in the nav |

---

## Phase 2 — Conversion and content depth

### Shipped in this pass

| Item | What changed |
| --- | --- |
| 143, 347 | `/services/[slug]` — six statically prerendered detail routes, each with its own heading, intro, inclusion list, format, fees note and related services |
| 336, 347 | `Service` JSON-LD per detail page, linked to the practice `#practice` node, with area served and audience |
| 143, 328 | Every service CTA links to `/book?service=…`, which pre-fills the booking form's service field; index and homepage cards now link to the detail pages |
| 326, 327 | Sitemap lists all six service routes |
| 158–166 | Corporate page gains a three-step engagement model (scoping, programme design, delivery and review) and a request route for the EAP summary |
| 158–166, 212 | Corporate enquiries carry organisation name, size band and sector through the shared client/server validation |
| 420, 421 | Booking service options come from one exported list, and `POST /api/appointments` now rejects services outside it |

### Still open in this phase

| Items | Need |
| --- | --- |
| 279, 280 | `/fees` page — waits on approved fees and payment terms |
| 168–172 | Resource article template — needs at least one reviewed article to render |
| 118, 369 | Testimonials — need written consent for each quote |
| 121 | Sticky mobile Book/Call bar — kept deferred; measure the current CTA first |
| 158 | Printable EAP one-pager — the summary is offered on request until the practice supplies the designed PDF |

---

## Phase 3 — Platform (needs providers)

1. Postgres + migrations; persist `result.value` from both API routes (101, 102, 480).
2. Transactional email with SPF/DKIM/DMARC; acknowledgement to the client, alert to staff (246, 251, 495).
3. Staff authentication, RBAC, audit log, real admin inbox; then remove the `ENABLE_ADMIN_PREVIEW` gate (110–114, 166–190).
4. Env-var schema validation at boot (468).
5. Error tracking with PII scrubbing and uptime monitoring (467, 488).

---

## Phase 4 — Growth

Analytics events for book clicks, submissions, calls (489); Search Console + sitemap submission (358–360);
Google Business Profile link in `sameAs` (361); content rota (490); localisation decision (286–287).

---

## Deliberately deferred from this pass

| Items | Why |
| --- | --- |
| 72–83, 90–105 (design tokens) | Token consolidation touches most of `globals.css`; better done alongside the photography swap |
| 371 (remaining images) | The other section images are placeholders pending real practice photography |
| 424, 425, 432, 433 (component split) | Structural refactor with no user-visible payoff on its own; schedule with the service-page work |
| 452 (CSP nonces) | Statically prerendered HTML cannot carry a per-request nonce, so nonces would force dynamic rendering or need build-time hashes; needs a full click-through and a `next start` test before switching |
| 481–487, 83 (CI, Playwright, axe) | Need a repository/CI host decision |
| 442, 443, 446, 450 (process docs) | Housekeeping once the team owns the repo |
| 112 (sticky bar), 121 | Conversion experiment; measure before adding chrome |

---

## Definition of done (per item)

- Copy reviewed by the practice where it makes a clinical or commercial claim.
- Keyboard-only pass on the changed screen.
- Contrast checked against the token pairs, not by eye.
- `npm run lint`, `npm run typecheck`, `npm run build` clean.
- No new placeholder text, and no claim the practice cannot verify.

---

## Verification log

| Date | Check | Result |
| --- | --- | --- |
| 2026-11-26 | `npm run build` | Passed — 21 routes, 102 kB shared JS, no type or lint errors |
| 2026-11-26 | Dev server: `/`, `/book`, `/contact`, `/faq`, `/services`, `/accessibility`, `/privacy`, `/sitemap.xml`, `/robots.txt`, `/icon.svg` | All 200 on 127.0.0.1:3100 |
| 2026-11-26 | `POST /api/appointments` with a valid payload | 201 with reference `EQ-…` |
| 2026-11-26 | `POST /api/appointments` with an empty payload | 400 with six per-field errors |
| 2026-11-26 | `npm run typecheck`, `npm run build` (Phase 2) | Passed — 27 routes, six service pages prerendered, 102 kB shared JS |
| 2026-11-26 | `/services/{individual,family,children,assessments,groups,workplace}` | All 200; one `Service` JSON-LD block and the pre-filled booking CTA per page |
| 2026-11-26 | `/services/does-not-exist` | 404 |
| 2026-11-26 | `/book?service=Individual%20counselling` and `/contact?type=corporate` | Both 200; service and interest pre-selected; organisation name, size and sector fields rendered only for the corporate route |
| 2026-11-26 | `POST /api/appointments` with an unlisted service | 400 with a `service` field error; a listed service returns 201 |
| 2026-11-26 | `npm run build` after the font migration | Passed — 27 routes, three self-hosted woff2 files, no Google Fonts references in `.next` |
| 2026-11-26 | Browser: computed families and resource log on `/` | `body` and `h1` resolve to the local `body`/`display` faces; the three font files load from `/_next/static/media`; zero requests to `fonts.googleapis.com` or `fonts.gstatic.com` |
| 2026-11-26 | `/_next/image` for the Unsplash hero (dev) | 500 — the optimizer's fetch of `images.unsplash.com` timed out at 15s. Pre-existing and unrelated to the font change; the browser's direct Unsplash requests succeed. Placeholder imagery is replaced in Phase 1 |

Not yet verified: browser rendering of the new hero image, CSP behaviour in a real session, screen-reader pass, and
Lighthouse numbers. Those are on the Phase 1 acceptance checklist.
