# UI 200 — Delivery Plan and Implementation Record

**Source:** `Equilinks — 200 UI Improvements` (the 200-item review, numbered 1–200).
**Companions:** `docs/ui-improvement-plan.md` (500-item plan), `docs/project-improvements.md` (300 governance items).

This document splits the 200 items into five passes, records what was implemented in this pass and what cannot be
built without something only the practice can supply. It is the working plan, not the client-facing catalogue.

---

## Sequencing

| Pass | Items | Theme | Why here |
| --- | --- | --- | --- |
| 1 | 1–58 | Tokens, type, colour, CSS architecture | Invisible, compounding: every later pass gets cheaper and contrast/typography stop drifting |
| 2 | 59–100 | Header, mobile menu, homepage | First screen and the route in |
| 3 | 101–122 | Services index and detail pages | The page that carries the practice's offer |
| 4 | 123–161 | Forms, dialog, contact, map | The conversion path and the trust decisions around it |
| 5 | 162–200 | About, corporate, FAQ, legal, states, responsive, QA | Trust detail and the long tail |

---

## Pass 1 — Design system (1–58)

**Shipped**

- `globals.css` rewritten as 27 labelled sections with a single `:root` token block: colour, type scale, spacing,
  radius (including the `--arch` signature shape), four-step elevation, motion durations/easing, layout, layering,
  gradients, photo tokens, dark-surface colours.
- Duplicate declaration layers merged: the earlier "Readable type floor" overrides are gone, and each rule now states
  its final value once.
- One button system (`.button` + primary/outline/light variants) with `.button-premium` as an additive lift rather
  than a parallel system.
- Type: fluid `clamp()` steps (38px → 72px for `h1`), em-based display tracking, 15px paragraph floor in long copy,
  60–68ch measures, `text-wrap: balance/pretty`, tabular numerals, `font-synthesis: none`, 16px inputs on small
  screens.
- Colour: `--sage-ink` for all text uses of sage, darker outline border (≥3:1), `--forest-deep` for footer and hover,
  two light-on-dark colours, `::selection`, consistent photo grade.
- `@media (forced-colors: active)` rules and a complete `@media print` sheet (nav, footer, floats, CTAs hidden;
  URLs printed after links; details expanded; crisis notice framed).
- Raw z-index values replaced with `--z-header/-float/-skip/-dialog`.

**Deliberately not changed**

- The palette itself: the client's ivory/sage/forest scheme is unchanged, only consolidated.
- Photography: still the placeholders, now behind four CSS custom properties so the swap is four edits.

---

## Pass 2 — Shell and homepage (59–100)

**Shipped**

- Header condenses on scroll (`is-scrolled` → 72px + shadow), nav underline moved to a pseudo-element, brand
  descriptor hidden below 1120px, `/contact` promoted into the desktop nav.
- Mobile menu: three labelled groups, a `tel:` row, capped height with internal scroll, reference-counted scroll
  lock that also compensates for scrollbar width, icon transition, focus moved into the panel.
- Homepage: single promise in the hero (duplicate proof line removed), facts-based trust strip, two-column concern
  list instead of a comma run, corporate band with three scannable facts, one shared expert block instead of a
  second portrait layout, one honest resource card instead of three links to a placeholder page, address
  de-duplicated, closing panel split into "start here" and "what happens next" with a divider, and a "where to next"
  row after the form.
- Section ids added (`#services`, `#approach`, `#resources`, `#team`) for stable deep links.
- Placeholder portrait replaced with an initials monogram, and both placeholder images marked decorative so screen
  readers are never told a placeholder is the practice.

---

## Pass 3 — Services (101–122)

**Shipped**

- Index: duplicated introduction removed, jump list added (the `id` anchors already existed), text-first story order,
  tighter `sizes`, concern list as plain text instead of inert chips, per-page closing copy.
- Detail: sibling service switcher, display-weight accent on the service name, `priority` removed, at-a-glance
  definition list (format, audience, session length, fees), sticky facts card, related cards carry "who it may
  support", `availableChannel` added to the `Service` structured data, per-page closing copy.

**Not done**

- Session duration and fees stay "confirmed by the practice": the site must not invent a price or a session length.

---

## Pass 4 — Forms and contact (123–161)

**Shipped**

- Dialog: scroll lock shared with the menu, heading focused on open, backdrop close requires a genuine outside
  pointer-down, focus restored only to a still-connected trigger, entrance animation, no backdrop blur to pay for on
  mobile.
- Forms: two-column grid collapses at 900px, date bounds computed before first paint, error summary linked to each
  field, a single live region (no more double announcements), `aria-disabled` + spinner instead of `disabled` so
  focus survives submission, service selection preserved after reset, copyable reference number, contact-detail
  draft recovery via `sessionStorage`, "or call us" alternative, organisation block leads the corporate form.
- Contact: individuals/organisations switch, phone numbers as 44px link rows, hours table, corporate-specific hero,
  crisis notice moved to its own band.
- Map: "Open in Google Maps" is now the primary action, privacy wording covers both buttons, address repeated as
  selectable text under the map, iframe fade.
- WhatsApp float: hidden on `/book` and `/contact`, hidden while any overlay is open, below the header in z-order.

**Not done**

- No response-time promise (158) and no "within one working day" claim: needs practice sign-off.
- No CAPTCHA: the existing honeypot + rate limit stays.

---

## Pass 5 — Trust, long tail, QA (162–200)

**Shipped**

- About: credentials as a five-row definition list; monogram instead of a stock face; corporate EAP cross-link.
- Corporate: facts row, numbered engagement steps at display size, its own band, pricing-structure sentence, EAP
  summary request in its own row, organisation fields first in the form.
- FAQ: four groups with a rotating chevron, larger answers, one measure for list, crisis notice and CTA.
- Legal: 68ch measure, anchored contents list, "interim summary · last updated" line.
- 404 / error: three destination cards and the phone number.
- Admin: every stat card carries a "Preview data" badge.
- Responsive: 1120/1024/900/860/560/420 steps; single-column forms on tablets; one shared grid collapse for cards.
- Reduced motion: scoped to transforms/opacity and the named components, so focus and colour feedback survive.
- Print, forced colours, `:has`-based float suppression, tap-state feedback on coarse pointers.

**Not done (client input required)**

- 77, 83, 92, 167, 177 — approved photography and the practitioner's portrait.
- 81, 162–163 — verified credential and registration wording beyond what the site already states.
- 115, 172 — fees, session duration, pricing structure.
- 158 — an agreed response time.
- 180, 185–186 — reviewed articles and legally reviewed privacy/terms text.

---

## Files touched

| File | Change |
| --- | --- |
| `src/app/globals.css` | Full rewrite: tokens, merge, responsive, print, forced colours |
| `src/hooks/useScrollLock.ts` | New shared, reference-counted scroll lock |
| `src/components/Navbar.tsx` | Scrolled state, grouped menu, phone row, shared lock |
| `src/components/Footer.tsx` | Rebalanced columns, shared crisis notice, no duplicated descriptor |
| `src/components/ServiceCard.tsx` | Number inline with title, larger link label |
| `src/components/CrisisNotice.tsx` | Optional modifier class (dark variant) |
| `src/components/ConversationDialogProvider.tsx` | Heading focus, pointer-down guard, shared lock |
| `src/components/BookingForm.tsx` | Bounds before paint, linked errors, single live region, draft recovery, reference copy |
| `src/components/ContactForm.tsx` | Organisation-first corporate form, linked errors, single live region |
| `src/components/LocationMap.tsx` | Direct Google Maps embed in a paper mount; selectable address under the frame |
| `src/content/navigation.ts` | Resources moved out of the primary nav; grouped mobile nav |
| `src/app/page.tsx` | Homepage restructure |
| `src/app/services/page.tsx` | Jump list, text-first stories, plain concern list |
| `src/app/services/[slug]/page.tsx` | Sibling switcher, facts list, related audience |
| `src/app/contact/page.tsx` | Corporate variant, contact rows, hours table, crisis band |
| `src/app/book/page.tsx` | Duplicate disclaimer removed, call alternative |
| `src/app/faq/page.tsx` | Grouped questions |
| `src/app/resources/page.tsx` | Honest status card |
| `src/app/about/page.tsx` | Credential list, monogram |
| `src/app/corporate-eap/page.tsx` | Proof row, numbered steps, summary row |
| `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` | Measure, contents, status line |
| `src/app/not-found.tsx`, `src/app/error.tsx` | Destination cards |
| `src/app/admin/page.tsx` | Preview badges |

---

## Verification

| Date | Check | Result |
| --- | --- | --- |
| 2026-11-27 | `npm run typecheck` | Passed, no output |
| 2026-11-27 | `npm run lint` | Passed after adding `.next`/`node_modules`/`public`/`next-env.d.ts` to the ESLint ignore list — `eslint .` had been linting build output (5,734 problems, all generated files) |
| 2026-11-27 | `npm run build` | Passed — 27 routes, six service pages prerendered, 102 kB shared JS, 119 kB for `/` |
| 2026-11-27 | Dev render, `/` at 1263px | 10 sections, 4 service cards, 3 "where to next" links, monogram present, WhatsApp float `z-index: 40`, no horizontal overflow; `h1` 72px in the self-hosted display face |
| 2026-11-27 | Dev render, `/` at 390px | No horizontal overflow (the decorative hero orbit was 6px past the edge and is now hidden under 860px); header 68px; desktop nav hidden, toggle visible |
| 2026-11-27 | `/services` | 6 jump links, 6 stories, text block before media (`order: 0` vs `2`), 9 plain concern items, no dead chips |
| 2026-11-27 | `/services/individual` | 6 sibling links with `aria-current`, 4 fact rows, facts card `position: sticky` at 108px, related cards carry "who it may support", no `priority` image |
| 2026-11-27 | `/contact?type=corporate` | Corporate hero, switch marks "For organisations", two `tel:` rows, two-row hours table, crisis notice in its own band (none inside the details list) |
| 2026-11-27 | Corporate dialog | Opens on the panel CTA, focus lands on the dialog heading, organisation fieldset renders above the name field, `data-scroll-locked` set, WhatsApp float hidden |
| 2026-11-27 | Dialog Escape | Regression found and fixed: the native close left React state (and the scroll lock) holding, because `onClose` did not reset state in this path. Added `onCancel` → state clears, dialog unmounts, lock releases, `padding-right` restored |
| 2026-11-27 | Mobile menu at 390px | Three labelled groups, six links, `tel:` row, CTA, `max-height: 772px` with internal scroll, background locked; Escape closes it, releases the lock and returns focus to "Open menu" |

Not verified in this pass: screen-reader traversal, 200% text zoom, real-device touch behaviour, the print sheet
as a PDF, Windows High Contrast rendering, and the `prefers-reduced-motion` experience. Those stay on the hand-over
QA sheet (item 200).
