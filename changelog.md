# Changelog

## 1.3.1 — 2026-11-27

### Fixes

- Set the confirmed WhatsApp target to `+233 54 198 8383` for the floating button.
- Recorded the client-supplied number in `src/content/site.ts` and `docs/old-site-content-inventory.md`; `WHATSAPP_PHONE` remains available as an override.

## 1.3.0 — 2026-11-27

### Features

- Added a premium floating WhatsApp button to every page, using the primary verified practice number with a `WHATSAPP_PHONE` environment override and a prefilled conversation message.
- Styled the button with the site's forest/gold premium treatment, a WhatsApp mark, responsive icon-only mobile presentation and safe external-link attributes.

### Documentation

- Documented the WhatsApp button configuration in the README and `.env.example`.

## 1.2.0 — 2026-11-27

### Features

- Replaced every inline form with a single native-dialog conversation pop-up. Appointment and general-enquiry forms now open from a consistent premium “Start a conversation” button.
- Added site-wide modal state so the header, footer, homepage, appointment page, service pages and corporate pages share one accessible dialog.
- Preserved service preselection, corporate-enquiry preselection and the existing client/server validation and `PENDING_REVIEW` API behaviour.

### Fixes

- Removed all visible inline form markup from `/`, `/book` and `/contact`; forms are only rendered inside the modal.
- Replaced booking navigation links with modal triggers while keeping `/book` as an informational route for direct visits.
- Added native-dialog focus handling, Esc dismissal, light dismiss, background scroll locking and responsive modal styling.

### Documentation

- Updated the README route table and form notes to describe the modal-only workflow.

## 1.1.0 — 2026-11-26

### Features

- Imported verified old-site contact, practice, expert and service facts into the Next.js site. Source text is recorded in `docs/old-site-content-inventory.md`.
- Added an appointment-request form to the homepage using the existing `BookingForm`, with clear next-steps and privacy wording.
- Redesigned `/services` as six image-led editorial pathways with curated stock photography, responsive layouts and accessible alt text. Verified service copy and all `/book` links remain intact.
- Added `docs/project-improvements.md`, a prioritised catalogue of 300 client-facing improvements.

### Fixes

- Escaped two apostrophes that blocked the production build.
- Rebuilt and restarted the production server to resolve stale CSS served by an old `next start` process.
- Removed the unverified WhatsApp CTA and placeholder number from the contact page.

### Documentation

- Added the old-site content inventory and the 300-item improvement catalogue.
- Refreshed the README launch checklist to reflect verified contact details and the remaining client inputs.
