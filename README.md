# Equilinks Next.js Website

A responsive Next.js App Router site for Equilinks Counselling & Psychological Services. The visual direction is warm
ivory, sage and forest greens, editorial serif headings and calm photography.

## Requirements

- Node.js 20.9+ (Node 22 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`next/core-web-vitals` + TypeScript) |
| `npm run typecheck` | `tsc --noEmit` |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage: services, approach, expert, location and conversation trigger |
| `/about` | Practice purpose, values and lead expert profile |
| `/services` | Six support pathways and areas of concern |
| `/services/[slug]` | Per-service detail page with `Service` structured data and a pre-filled conversation trigger |
| `/corporate-eap` | Workplace wellbeing and EAP offer |
| `/resources` | Resource centre (articles in preparation) |
| `/contact` | Contact details and general enquiry conversation trigger |
| `/book` | Appointment information and conversation trigger |
| `/faq` | Appointment, confidentiality and fee questions |
| `/accessibility` | Accessibility statement |
| `/privacy`, `/terms` | Interim privacy and terms summaries |
| `/admin` | Internal visual placeholder (noindex, blocked in production) |
| `/api/appointments`, `/api/enquiries` | Form endpoints |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated metadata routes |

## What the conversation forms do

No form is rendered inline. Every form opens in a native `<dialog>` from a premium “Start a conversation” button. The
dialog supports Esc, backdrop dismissal, focus return and background scroll locking. Appointment and general-enquiry
forms validate on the client with the shared schema in `src/lib/validation.ts` and again on the server. The endpoints
check origin, content type and body size, apply a simple in-memory rate limit, use a honeypot field, and return a
reference number.

**Submissions are stored on the host that receives them, and emailed when a provider is configured.** Both routes
append the validated record to `.data/requests.jsonl` (writable hosts only) and, when `RESEND_API_KEY` and the matching
recipient variable are set, send a staff notification through `src/lib/notify.ts`. If neither the store nor the email
succeeds the request returns 503 and asks the visitor to call the practice, rather than confirming something that was
never delivered.

When the same provider is configured, the person who submitted also receives a short confirmation with their reference,
what happens next and the practice's crisis wording — never a copy of their message. Each form aborts its request after
15 seconds instead of leaving the button on “Sending…” indefinitely, and repeats an `Idempotency-Key` on retries so a
duplicate submission returns the first response rather than emailing staff twice. Still do not advertise the site as a booking system: availability, confirmation and a staff workflow
remain out of scope.

## Shared configuration

- `src/content/site.ts` — name, address, phones, email, hours, map URLs, crisis wording
- `src/content/services.ts` — service catalogue and detail-page content used by the homepage, `/services` and `/services/[slug]`
- `src/app/fonts/` — self-hosted variable fonts (Cormorant Garamond, DM Sans) with their SIL Open Font License files, wired through `next/font/local`
- `src/content/navigation.ts` — header and footer link lists
- `src/lib/validation.ts` — appointment and enquiry schemas, rate limiting, request guards

Changing a phone number or the address in `src/content/site.ts` updates the footer, contact page, map and directions,
structured data and sitemap together.

## Environment

Copy `.env.example` to `.env.local` when configuring integrations. Do not commit secrets.

| Variable | Used for |
| --- | --- |
| `DATABASE_URL` | Future persistence (not used yet) |
| `RESEND_API_KEY`, `BOOKING_NOTIFICATION_EMAIL`, `ENQUIRY_NOTIFICATION_EMAIL` | Staff notification for each request |
| `NOTIFICATION_FROM_EMAIL` | Verified sender for staff notifications and the visitor confirmation |
| `ENQUIRY_RETENTION_DAYS` | Deletes stored requests older than this many days on the next write; unset keeps them |
| `ENABLE_ADMIN_PREVIEW=true` | Reveals `/admin` in a production build |
| `WHATSAPP_PHONE` | WhatsApp floating button target; falls back to the client-confirmed number in `src/content/site.ts` when unset |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |

## Before production

1. Replace the Unsplash/Pexels placeholder photography with approved Equilinks photographs and the verified portrait.
2. Keep the verified contact details, address, hours and professional credentials in sync with
   `docs/old-site-content-inventory.md`; re-confirm only if the client supplies updated details.
3. Get the privacy notice, website terms, consent wording and cancellation policy reviewed before publishing.
4. Have the practice review every service description, FAQ answer and the interim privacy/terms copy.
5. Persist requests to a database, send notification email, and build the secured staff inbox before implying the site
   books appointments.
6. Add monitoring, error tracking and privacy-first analytics.
7. Keep `/admin` disabled (`ENABLE_ADMIN_PREVIEW` unset) until real authentication and role checks exist.
8. Supply the remaining client inputs: approved portrait, legal text, social profile URLs and any Blog articles. The
   WhatsApp target is confirmed as `+233 54 198 8383`; set `WHATSAPP_PHONE` only if it changes. Do not publish
   unconfirmed social or Blog details.

Do not use this website to store clinical notes, diagnoses or treatment records.

## Project structure

```text
src/
  app/
    about/ accessibility/ admin/ api/ book/ contact/ corporate-eap/
    faq/ privacy/ resources/ services/ terms/
    error.tsx  globals.css  icon.svg  layout.tsx  manifest.ts
    not-found.tsx  page.tsx  robots.ts  sitemap.ts
  components/
    BookingForm.tsx  Breadcrumbs.tsx  ContactForm.tsx  ConversationButton.tsx
    ConversationDialogProvider.tsx  CrisisNotice.tsx  Footer.tsx  JsonLd.tsx
    LocationMap.tsx  Navbar.tsx  NextSteps.tsx  SectionTitle.tsx  ServiceCard.tsx
    WhatsAppButton.tsx
  content/
    navigation.ts  services.ts  site.ts
  lib/
    enquiry-store.ts  idempotency.ts  notify.ts  validation.ts
  middleware.ts
docs/
  old-site-content-inventory.md  verified source facts and migration destinations
  project-improvements.md       300-item governance and delivery catalogue
  ui-improvement-plan.md        delivery plan for the 500-item UI review
```

## Known limitations

- Contact details, address, opening hours and lead-expert credentials are verified from client-supplied old-site text.
- Photography is curated Unsplash/Pexels placeholder imagery; the lead-expert portrait is still an explicit placeholder.
- The WhatsApp button uses the client-supplied number `+233 54 198 8383`; no other WhatsApp details are assumed.
- Social profile URLs, legal text and Blog articles were not supplied and are not published as fact.
- The admin route is a visual placeholder, not an application.
- Forms are only available in the conversation modal. Submissions are stored in a local JSONL file on writable hosts
  and emailed when `RESEND_API_KEY` is configured; on an ephemeral host with no email configured they return 503.
- Stored requests are kept indefinitely until `ENQUIRY_RETENTION_DAYS` is set; the local store has no deletion UI, so
  an erasure request is handled by editing or removing `.data/requests.jsonl` on the host.
- The duplicate guard is in-process, like the rate limit: two instances can each accept the same retry, and a restart
  forgets every key. A unique constraint in the database is the durable version.
- The privacy and terms pages are interim summaries pending legal review.
