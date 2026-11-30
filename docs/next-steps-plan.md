# Next steps — plan and status

A single tracker for the five follow-ups agreed after the section-artwork pass. Update the status column as items move;
do not delete finished rows, because they explain why later items are still open.

| # | Item | Status | What was done |
| --- | --- | --- | --- |
| 1 | Commit the working tree | Done | The accumulated artwork, `ServiceRequestSlide`, `LocationMap`, services components and new media are in one commit. No push. |
| 2 | Housekeeping | Done | Removed the stray `tmp-inspect-abstract.jpg`; corrected the stale `MapFacade` references in `docs/ui-200-plan.md` and `docs/ui-improvement-plan.md` so they describe `LocationMap`. |
| 3 | Section artwork | Partly done | `/about`, `/faq` and `/book` heroes now carry decorative artwork through the shared `.page-hero--art` treatment (per-page `--hero-art` / `--hero-art-position` / `--hero-art-size`). Homepage sections and `/corporate-eap` beyond the hero are still plain. |
| 4 | Client-blocked content | Blocked | Nothing invented. The full list is below; it needs the practice's own words. |
| 5 | Request pipeline | Partly done | Validated submissions are now written to a local store (`.data/requests.jsonl`) and the admin preview reads them. Notification, SMS, staff auth and a real database still need a vendor decision. |

## Item 3 — artwork

The three new files are **abstract decorative artwork, not practice photography**: generated graphic shapes in the site
palette, with no faces, no rooms and no lettering, used the same way as the existing vector marks. If the practice
supplies real photography or its own illustrations for these pages, replace the file in `public/images/` — nothing else
changes.

Still without artwork: homepage sections other than the hero, and `/corporate-eap` below its hero. Both are better served
by real practice photography than by more abstract shapes.

## Item 4 — waiting on the practice

These cannot be written by anyone but the client, and the site currently says only what is safe and true.

| Topic | Where it shows | What is needed |
| --- | --- | --- |
| Fees and payment options | Service pages, FAQ "Fees and practicalities", at-a-glance cards | Current fee structure, and whether it differs by service, practitioner or format |
| Session length | Service at-a-glance rows, FAQ | Standard duration per service |
| Response time | FAQ "How long will I wait to hear back?", contact page | An agreed commitment, e.g. "within one working day" |
| Credentials and registration | About page credential list | Confirmation of the exact wording of GPA/GPC/MHA registrations |
| Practitioner portrait | About page, homepage expert block | An approved photograph; the initials monogram is the fallback |
| Testimonials | Service pages (slots reserved) | Written consent for any quoted client, or a decision to omit |
| Resources and articles | `/resources` | Clinically reviewed copy; nothing should be published as advice without review |
| Privacy and terms | `/privacy`, `/terms` | Legal review of the interim summary wording |
| Photography | Homepage, services cards | Approved practice imagery to replace remaining placeholders |

## Item 5 — request pipeline

What now works:

- `POST /api/enquiries` and `POST /api/appointments` validate, rate-limit, check the honeypot and same-origin, then
  append the normalised record with a reference to `.data/requests.jsonl`.
- `/admin` lists the latest 40 stored requests with reference, type and time. It shows no free-text message bodies.
- Writes fail soft: on a read-only or ephemeral filesystem the record is dropped with a server-side log line and the
  person still sees a normal confirmation.
- `.data/` is gitignored because records contain personal data.

What still needs a decision, because each is an account and a contract, not a code change:

1. **Database** — the local file store is a stopgap and does not survive ephemeral hosting. Replace `appendRecord` /
   `readRecords` in `src/lib/enquiry-store.ts`; the route contract stays the same.
2. **Transactional email** — the practice must be notified of a new request and the person should receive a receipt.
3. **SMS** — only if the practice wants text follow-up; it is the highest-cost channel per message.
4. **Staff authentication** — `/admin` is still a preview behind `ENABLE_ADMIN_PREVIEW`; it needs real sign-in, roles and
   an audit trail before it holds client data.
5. **Retention** — how long requests are kept, and who may export them, is a policy decision before any CSV export.

## Guardrails for the next pass

- Do not invent fees, session lengths, credentials, response-time promises or testimonials.
- Do not present abstract artwork or generated shapes as practice photography.
- Keep `npm run build` green and never commit `.data/` or `.env*`.
