# Give the Corporate EAP page an image-led hero

Written against: unavailable — project is not a git repository.

## Evidence chain

- Surface: `/corporate-eap`, rendered from `src/app/corporate-eap/page.tsx:20-30`
- Problem: This is the only primary marketing route with no imagery. A rendered check found **0 `<img>` elements** and **0 CSS background layers**; `.page-hero` is a flat ivory band.
- Design evidence: `README.md:3-4` defines the visual direction as warm ivory/sage/forest with calm photography. `src/app/globals.css:11` already uses an image-led `.feature-band`/`.feature-image` for organisations, and `src/content/services.ts:155-156` supplies the matching workplace photo and alt text.
- Owner: `src/app/globals.css` for the hero treatment; `src/app/corporate-eap/page.tsx` for section composition.
- Scope and affected surfaces: `/corporate-eap` hero only. Breadcrumbs, values cards, programme steps, closing CTA and modal behaviour are unchanged.
- Uncertainty: Approved Equilinks photography has not been supplied. The existing curated Unsplash workplace placeholder must remain labelled as a placeholder in documentation.

## Design decision

Add a route-scoped `.corporate-hero` modifier to the existing `.page-hero` and apply it only to the `/corporate-eap` hero. Layer the existing workplace photo behind a high-opacity ivory gradient so the page gains workplace context without changing the shared page-hero contract used by legal, error and utility routes.

## Reuse

- `.page-hero` in `src/app/globals.css:15` — retains typography, spacing and centred layout.
- `.feature-image` in `src/app/globals.css:11` — establishes the existing workplace-image treatment.
- Workplace image `https://images.unsplash.com/photo-1497366754035-f200968a6e72` from `src/content/services.ts:155`.
- CSS variables `var(--paper)`, `var(--ink)` and `var(--forest)` from `src/app/globals.css:1`.

A new modifier is required because `.page-hero` is shared by legal, error and utility routes that must remain flat; changing the base selector would widen scope.

## Changes

1. `src/app/globals.css`
   - Change: Define `.page-hero.corporate-hero` with a standard `url(...)` fallback declaration followed by an `image-set()` using the existing workplace photo in AVIF 1x/2x, WebP 1x/2x and JPEG 1x/2x, ordered most-optimised to least-optimised. Add `background-size: cover`, `background-position: center` and an ivory linear-gradient first layer that keeps body text at or above 4.5:1 contrast.
   - Preserve: Existing `.page-hero` padding, centred alignment, typography and dark text colour. The gradient is decorative only; no information is conveyed by the photograph.
   - Verify: Computed `background-image` on the hero contains two layers (gradient plus chosen image) and text remains readable in normal and Forced Colors modes.
2. `src/app/corporate-eap/page.tsx`
   - Change: Change `<section className="page-hero">` to `<section className="page-hero corporate-hero">` on line 20.
   - Add: A `<link rel="preload" as="image">` for the JPEG 1x URL in the route head, because CSS background images are not discovered by the preload scanner and this hero is an LCP candidate.
   - Preserve: Eyebrow, heading, paragraph, `ConversationButton` with `interest="Corporate EAP"` and `organisation`, all section copy, and all other routes.
   - Verify: Only the `/corporate-eap` hero receives the new class; no other `.page-hero` consumer changes.

## Scope

- Inherit: Only `/corporate-eap`.
- Verify: `/corporate-eap` at 1440px, 768px and 390px; Forced Colors mode; keyboard focus on the hero CTA; page load with a slow image connection.
- Exclude: `.page-hero` on `/about`, `/services`, `/book`, `/contact`, `/resources`, `/faq`, privacy, terms, accessibility, error and not-found; `.closing-cta`; `.conversation-panel`; service-detail pages that already have images.

## Validation

- Product: A visitor lands on the EAP page and sees workplace context before the enquiry CTA.
- Interface: Hero text has no clipped lines, no horizontal overflow and passes 4.5:1 text contrast; the background image is not required to understand any content.
- System: The workplace photo is reused from `src/content/services.ts`; no second decorative-image primitive is introduced; `image-set()` has a standard `url()` fallback before it.
- Repository: `npx tsc --noEmit` → no errors; `npm run build` → 27 pages generated; browser check on `/corporate-eap` → hero has 2 background layers, other routes unchanged, no console errors.

## Stop conditions

- Stop if client-approved photography is supplied; use that asset instead of the Unsplash placeholder.
- Stop if the overlay cannot maintain 4.5:1 text contrast without obscuring the image; increase opacity or choose a lighter crop before shipping.
- Stop if `.page-hero` ownership or shared usage changes; re-scope the modifier before editing.

## Design documentation

- After acceptance and validation: Update the photography note in `README.md` to record that the corporate hero uses the same curated placeholder set pending approved Equilinks photography.
