# Old-site content inventory — Equilinks

**Source:** Verbatim page text pasted by the client on 2026-11-26 from `equilinks.org` (site header/footer, "About Me" page, "About Us" page and `/services/` page). The live site was unreachable from this environment, so this pasted text is the only authoritative source for the old-site migration. Client-supplied additions after that date are recorded below with their own source and date.

**Migration decision:** Import verified facts into the existing Next.js pages; keep the new site's visual design, editorial tone and route structure. Old-site "Blog" maps to the new `/resources` route (no article content was supplied). No fact below is inferred — where the old site is silent, the existing placeholder or caveat remains until the client supplies approved text.

## Verified facts

| # | Fact | Source | Destination |
|---|------|--------|-------------|
| 1 | Primary phone: `+233 24 444 4594` | Site header/footer | `src/app/contact/page.tsx`, `src/components/Footer.tsx` |
| 2 | Secondary phone: `+233 27 329 7405` | Site header/footer | `src/app/contact/page.tsx`, `src/components/Footer.tsx` |
| 3 | Opening hours: Monday–Friday 9 AM–5 PM; Saturday & Sunday 1 PM–5 PM | Site header/footer | `src/app/contact/page.tsx`, `src/components/Footer.tsx`, `src/app/page.tsx` |
| 4 | Email: `info@equilinks.org` | Site header/footer | Already correct in `contact/page.tsx` and `Footer.tsx` — verify only |
| 5 | Practice name: EQUILINKS Counselling and Psychological Services | Header, About Us | `src/app/layout.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/app/about/page.tsx` |
| 6 | Old-site navigation: Home, About, Services, Blog, Contact, Search | Header | New site keeps About, Services, Corporate EAP, Resources, Contact, Book. "Blog" → Resources; "Search" deferred (improvement item 198) |
| 7 | Lead expert: "May", Doctor of Psychology | About Me | `src/app/about/page.tsx#team`, `src/app/page.tsx` founder section |
| 8 | PhD in Clinical Psychology | About Me | `src/app/about/page.tsx`, `src/app/page.tsx` |
| 9 | Registered member, Ghana Psychological Association (GPA) | About Me | `src/app/about/page.tsx`, `src/app/page.tsx` |
| 10 | Licensed to practise by the Ghana Psychology Council (GPC) | About Me | `src/app/about/page.tsx`, `src/app/page.tsx` |
| 11 | Private practice for over a decade; clinical, organisational, teaching and consulting experience | About Me | `src/app/about/page.tsx` |
| 12 | Founder and CEO of EQUILINKS Counselling and Psychological Services | About Me | `src/app/about/page.tsx`, `src/app/page.tsx` |
| 13 | Board member, Review Tribunal of the Ghana Mental Health Authority (MHA) | About Me | `src/app/about/page.tsx` |
| 14 | Greater Accra regional representative of the Ghana Psychological Association (GPA) | About Me | `src/app/about/page.tsx` |
| 15 | EAP provider since 2011 across corporate, banking, academic and institutional sectors | About Me, About Us | `src/app/corporate-eap/page.tsx`, `src/app/about/page.tsx` |
| 16 | EAP work: employee wellbeing, organisational effectiveness, counselling, psychometric assessment, workplace interventions; on-site and clinic-based | About Me | `src/app/corporate-eap/page.tsx`, `src/app/services/page.tsx` |
| 17 | Duly registered business in Ghana | About Us | `src/app/about/page.tsx` |
| 18 | Focus: emotional wellbeing, mental health and healthy relationships for individuals, couples and organisations | About Us | `src/app/page.tsx`, `src/app/about/page.tsx` |
| 19 | Life crises addressed: bereavement, divorce, separation, childhood sexual abuse, relationship issues, anger management, domestic violence, major trauma (armed robbery, motor accident) | About Us | `src/app/about/page.tsx`, `src/app/services/page.tsx` |
| 20 | "We will assist you in dealing with": Anxiety and Depression; Trauma/Abuse/PTSD; Relationship Issues; Substance Abuse; Parenting Issues; Stress and Lifestyle Management; Mental Health Problems; Mental, Emotional and Behavioral Disorders; Disturbing Life Issues | About Me | `src/app/services/page.tsx`, `src/app/page.tsx` |
| 21 | Since 2011: supported employees across industries; on-site psychological services; ongoing counselling for staff and leadership; workplace mental-health trainings; partnerships to strengthen wellbeing systems | About Us | `src/app/corporate-eap/page.tsx` |
| 22 | Care described as accessible, confidential and culturally responsive to the Ghanaian context | About Us | `src/app/page.tsx`, `src/app/about/page.tsx` |
| 23 | Old footer credit: "Powered by TGNE Solutions"; © 2020 | Footer | Not imported — current footer uses a dynamic current year; no client approval to re-add the credit |
| 24 | Old `/services/` page heading "Our services" with a single listed offering: "Assessment Services" | Services page | `src/app/services/page.tsx` — assessment service is already present as `Psychological & Developmental Assessments`; keep it and add the verified label where appropriate. No other old-service descriptions were supplied |
| 25 | Exact address, verbatim: "N0.3 4th Link (Chapel Square) Sakumono GT – 375-7186" (render as "No. 3 4th Link (Chapel Square), Sakumono, GT-375-7186") | `/contact/` page | `src/components/Footer.tsx` (this task), `src/app/contact/page.tsx` (later task), `src/app/page.tsx` map/directions (later task) |
| 26 | Social channels listed: Facebook, Twitter, YouTube, LinkedIn, Instagram, WhatsApp | `/contact/` page | No URLs were supplied — record only, do not add links until profiles are verified |
| 27 | Old contact page displayed a ★★★★★ 5/5 rating | `/contact/` page | Not imported — no review source/provider was supplied; do not publish an unsourced rating |
| 28 | WhatsApp number: `+233 54 198 8383` | Client message, 2026-11-27 | `src/content/site.ts`, `src/components/WhatsAppButton.tsx`, `.env.example`, `README.md` |

## Facts the old site does not supply (still unverified)

- WhatsApp number — the old contact page lists a WhatsApp channel but supplies no number; fact 28 is a later client-supplied addition, not an old-site fact.
- Social profile URLs — channel names only were supplied, no links.
- Review/rating provider — the old site showed 5/5 but no source; do not republish.
- Blog articles, service fees, session lengths, team size, testimonials, privacy policy, terms, and any image assets.
- Crisis helpline numbers.
- The old site's copyright year (2020) is historical; the new site uses the current year.

## Constraints for implementation

- Do not present any of the unverified items above as fact.
- Do not change the visual design system in `src/app/globals.css` as part of this content migration.
- Keep the existing route structure and anchor IDs used by homepage links (`#individual`, `#family`, `#children`, `#assessments`) unless both producer and consumer links are updated in the same change.
- The appointment API remains `PENDING_REVIEW`; new copy must not imply confirmed bookings.
