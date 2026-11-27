# Add practice-interior backgrounds to the appointment and contact heroes

Written against: unavailable — project is not a git repository.

## Evidence chain

- Surface: `/book` (`src/app/book/page.tsx:29-53`) and `/contact` (`src/app/contact/page.tsx:27-99`)
- Problem: Both routes introduce the privacy-sensitive conversation flow with a flat `.page-hero`. Rendered checks found **0 `<img>` elements** on each route and only a gradient on `.conversation-panel`.
- Design evidence: `README.md:3-4` defines calm photography as part of the visual direction. `src/app/globals.css:7` already uses the counselling-room photo at `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0`, with `src/app/globals.css:16` reusing it on `/about`. `src/app/globals.css:15` owns the shared `.page-hero`.
- Owner: `src/app/globals.css` for the modifier; the two page files for applying it.
- Scope and affected surfaces: The two page heroes only. Conversation panels, NextSteps, CrisisNotice, contact details, modal forms and API behaviour are unchanged.
- Uncertainty: Approved Equilinks photography has not been supplied; the existing curated Unsplash room photo is a placeholder.

## Design decision

Add a route-scoped `.conversation-hero` modifier to `.page-hero` and apply it only on `/book` and `/contact`. Use the existing counselling-room photo under a high-opacity ivory gradient to signal the practice setting before the user reaches the conversation panel, while deliberately keeping the panel and modal flat for readability and privacy.

## Reuse

- `.page-hero` in `src/app/globals.css:15` — retains centred layout, padding and typography.
- Counselling-room photo `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0` from `src/app/globals.css:7` and `src/app/globals.css:16`.
- `.hero-photo` in `src/app/globals.css:7` — establishes the existing room-image treatment.
- `.conversation-panel` in `src/app/globals.css:274` — remains a flat gradient panel and is explicitly excluded.

A modifier is required because `.page-hero` is shared by 12 routes, including legal, error and utility pages that should stay flat.

## Changes

1. `src/app/globals.css`
   - Change: Define `.page-hero.conversation-hero` with a standard `url(...)` JPEG fallback declaration followed by an `image-set()` using the counselling-room photo in AVIF 1x/2x, WebP 1x/2x and JPEG 1x/2x, ordered most-optimised to least-optimised. Set `background-size: cover`, `background-position: center`, and an ivory linear-gradient first layer that keeps body text at or above 4.5:1 contrast.
   - Preserve: Existing `.page-hero` padding, centred alignment, typography and dark text colour. The image is decorative and conveys no clinical information.
   - Verify: Only elements with both classes receive the image; `.conversation-panel` still computes to the existing two-colour gradient only.
2. `src/app/book/page.tsx`
   - Change: Change `<section className="page-hero">` to `<section className="page-hero conversation-hero">` on line 29.
   - Add: A `<link rel="preload" as="image">` for the JPEG 1x URL in the route head, because CSS background images are not preload-scanned and this hero is an LCP candidate.
   - Preserve: Service query handling, appointment copy, NextSteps, CrisisNotice, conversation panel and modal trigger.
   - Verify: `/book` hero has the background layers; `/book?service=individual` still passes the preselection into the modal.
3. `src/app/contact/page.tsx`
   - Change: Change `<section className="page-hero">` to `<section className="page-hero conversation-hero">` on line 27.
   - Add: A `<link rel="preload" as="image">` for the JPEG 1x URL in the route head, because CSS background images are not preload-scanned and this hero is an LCP candidate.
   - Preserve: `type=corporate` handling, contact details, crisis notice, conversation panel and general-enquiry modal.
   - Verify: `/contact` and `/contact?type=corporate` heroes have the background layers; the enquiry modal still opens with `Corporate EAP` preselected.

## Scope

- Inherit: `/book` and `/contact` only.
- Verify: Both routes at 1440px, 768px and 390px; Forced Colors mode; slow image load; both default and query-string states.
- Exclude: `.conversation-panel`, `.conversation-invite`, `.conversation-dialog`, homepage, `/about`, `/services`, `/corporate-eap`, `/resources`, `/faq`, privacy, terms, accessibility, error and not-found.

## Validation

- Product: A visitor sees a calm practice cue before choosing to open a private form.
- Interface: Hero text has no clipped lines, no horizontal overflow and passes 4.5:1 contrast; the panel and modal remain flat and easy to read.
- System: The room photo is reused from the existing homepage/about treatment; no second decorative-image primitive is introduced; `image-set()` has a standard `url()` fallback before it.
- Repository: `npx tsc --noEmit` → no errors; `npm run build` → 27 pages generated; browser checks on `/book`, `/book?service=individual`, `/contact` and `/contact?type=corporate` → only the heroes changed, zero inline forms, no console errors.

## Stop conditions

- Stop if the overlay cannot maintain 4.5:1 text contrast without obscuring the photo; increase opacity or choose a lighter crop before shipping.
- Stop if the background makes the privacy-sensitive content feel less clear; remove it from one or both routes rather than reducing text contrast.
- Stop if client-approved photography is supplied; use that asset instead of the Unsplash placeholder.
- Stop if `.page-hero` ownership or shared usage changes; re-scope the modifier before editing.

## Design documentation

- After acceptance and validation: Update the photography note in `README.md` to record that the appointment and contact heroes use the same curated placeholder set pending approved Equilinks photography.
