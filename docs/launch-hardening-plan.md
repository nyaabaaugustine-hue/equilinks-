# Launch hardening — plan and status

Follow-up work chosen from the ranked ideas list. Every item here is **self-contained**: it needs no new client
facts, no vendor account and no policy decision, so it can be done and verified now. Items that do need one of those
are listed at the bottom and are deliberately not started.

Update the status column as items move. Do not delete finished rows.

| # | Item | Status | What was done |
| --- | --- | --- | --- |
| 1 | Continuous integration | Done | `.github/workflows/ci.yml` runs typecheck, ESLint over `src` and a production build on every push and pull request. |
| 2 | Social sharing metadata | Done | The root layout no longer hard-codes one Open Graph title, so each route's own title and description become its share preview. A generated 1200×630 card carries the brand mark. |
| 3 | Health endpoint | Done | `GET /api/health` returns a small, uncached JSON status so uptime monitoring has something to watch. |
| 4 | Mobile menu keyboard containment | Done | Focus stays inside the open mobile navigation and returns to the toggle when it closes. |

## 1. Continuous integration

`.github/workflows/ci.yml`. Runs on `push` to `main` and on every pull request:

- `npm ci` from the committed lockfile
- `npm run typecheck` (`tsc --noEmit`)
- `npx eslint src` — scoped to source, because `eslint .` also walks generated `.next` types and config files
- `npm run build`

No deploy step: publishing is a separate, authorised decision.

## 2. Social sharing metadata

Two separate problems were fixed:

- **Every page shared the same preview text.** `src/app/layout.tsx` set `openGraph.title` and
  `openGraph.description` once, and metadata merging keeps a parent value for any page that does not override it — so
  a link to `/faq` previewed the homepage headline. The hard-coded title and description are removed; Next falls back
  to each route's own `title` and `description`, which every page already declares.
- **There was no image to show.** `src/app/opengraph-image.tsx` generates a 1200×630 card at build time from the
  site palette and the wordmark. It is a graphic, not practice photography, and it is generated rather than committed,
  so it cannot drift from the brand tokens.

The Twitter card entry keeps `summary_large_image` and inherits the same image.

## 3. Health endpoint

`GET /api/health` → `{ "status": "ok", "timestamp": "…" }` with `Cache-Control: no-store`.

It reports that the application is serving, nothing about the practice, client data or infrastructure, so it is safe
to expose. `robots.ts` already disallows `/api/`.

## 4. Mobile menu keyboard containment

The mobile navigation opened with focus moved to its first link and closed on Escape, but Tab could walk straight out
of the open panel into the page behind it. It now cycles within the panel while open, and closing returns focus to the
toggle that opened it — including when the panel closes because a route changed.

## Deliberately not started

These were ranked in the ideas list but cannot be finished honestly without something from outside the repository.

| Idea | Blocked on |
| --- | --- |
| Prescribing fees, session length and a response-time promise | The practice's own figures |
| Practitioner portrait and practice photography | Client-supplied, consented images |
| Testimonials | Written consent per client, or a decision to omit |
| Legal review of `/privacy`, `/terms` | Legal review |
| A real database for enquiries, transactional email, SMS | Vendor and account decisions |
| Authenticated staff access and retention policy | Hosting decision plus a written retention policy |
| Analytics, uptime monitoring, error reporting | Account choices; the health endpoint and CI are the parts that need neither |

## Guardrails

- Do not invent fees, session lengths, credentials, response-time promises or testimonials.
- Do not present generated graphics as practice photography.
- Keep `npm run build`, `npm run typecheck` and `npx eslint src` green.
- Never commit `.data/` or `.env*`.
