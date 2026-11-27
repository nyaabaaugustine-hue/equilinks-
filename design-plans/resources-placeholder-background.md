# Give the Resources placeholder a calm editorial backdrop

Written against: unavailable — project is not a git repository.

## Evidence chain

- Surface: `/resources`, rendered from `src/app/resources/page.tsx:42-55`
- Problem: The main editorial panel is a flat, 466px-high ivory block. A rendered check found **0 `<img>` elements** and **0 CSS background layers**, leaving the “Editorial in preparation” state visually empty.
- Design evidence: `README.md:3-4` calls for calm photography and editorial serif headings. `src/content/services.ts:104-105` already supplies a notebook-and-pen photo with descriptive alt text, and `src/app/globals.css:18` owns `.resource-placeholder`.
- Owner: `src/app/globals.css` for the panel treatment; `src/app/resources/page.tsx` only as the consumer of that selector.
- Scope and affected surfaces: `.resource-placeholder` on `/resources` only. Topic pills, page hero, crisis wording and the “Suggest a topic” link are unchanged.
- Uncertainty: No article content has been supplied, so the image must read as a general editorial cue, not as evidence of published articles.

## Design decision

Add a subtle, right-aligned reading/knowledge background image to `.resource-placeholder`, layered under a left-to-right ivory gradient. This fills the empty editorial panel while keeping the placeholder copy dominant and making no claim about unpublished content.

## Reuse

- `.resource-placeholder` in `src/app/globals.css:18` — existing owner and padding.
- Notebook image `https://images.unsplash.com/photo-1759296844873-e0c694c24284` from `src/content/services.ts:104`.
- `--paper` and `--ink` colour tokens from `src/app/globals.css:1`.
- Existing `image-set()` pattern is new to this file but follows the project's curated remote-image convention used in `src/content/services.ts`.

No new component is required: the selector already exists and has exactly one consumer.

## Changes

1. `src/app/globals.css`
   - Change: In `.resource-placeholder`, add a standard `url(...)` JPEG fallback declaration followed by an `image-set()` using the notebook photo in AVIF 1x/2x, WebP 1x/2x and JPEG 1x/2x, ordered most-optimised to least-optimised. Set `background-size: cover`, `background-position: right center`, and use a left-heavy ivory linear-gradient as the first layer so paragraph text stays at or above 4.5:1 contrast.
   - Preserve: Existing `background: var(--ivory)` base for Forced Colors mode, padding of 55px, typography, link colour and all copy. The photograph is decorative and is not required to understand the placeholder message.
   - Verify: Computed `background-image` on `.resource-placeholder` contains the gradient plus one selected image; text remains readable in normal and Forced Colors modes.
2. `src/app/resources/page.tsx`
   - Change: None. The existing `<div className="resource-placeholder">` consumes the CSS update.
   - Preserve: Topic list, editorial-in-preparation copy, crisis notice and contact link.
   - Verify: No markup changes are introduced on this route.

## Scope

- Inherit: `/resources` only.
- Verify: `/resources` at 1440px, 768px and 390px; long-paragraph wrapping; Forced Colors mode; image-load failure.
- Exclude: Homepage `.resource-card` tiles, which are intentionally flat; `.page-hero` on all routes; article pages, which do not exist yet; legal and utility pages.

## Validation

- Product: A visitor sees a calm editorial cue instead of an empty block while reading that articles are in preparation.
- Interface: No horizontal overflow; no text sits on a low-contrast area; the panel still looks intentional if the image fails to load.
- System: The notebook asset is reused from the existing service image set; no second image primitive is introduced; `image-set()` has a standard `url()` fallback before it.
- Repository: `npx tsc --noEmit` → no errors; `npm run build` → 27 pages generated; browser check on `/resources` → `.resource-placeholder` has 2 background layers, other routes unchanged, no console errors.

## Stop conditions

- Stop if article content is supplied and the placeholder layout is replaced; re-audit before adding imagery to real article cards.
- Stop if the image reads as a published article illustration rather than a general editorial cue; choose a quieter crop or stronger overlay.
- Stop if client-approved photography is supplied; use that asset instead of the Unsplash placeholder.

## Design documentation

- After acceptance and validation: Update the photography note in `README.md` to record that the resources editorial panel uses the same curated placeholder set pending approved Equilinks photography.
