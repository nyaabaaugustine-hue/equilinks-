# Equilinks — 300 Project Improvements

**Prepared for:** Equilinks Counselling & Psychological Services
**Audience:** Client stakeholders and delivery team
**Basis:** Audit of the current Next.js site in this repository (`src/app`, `src/components`, `src/app/globals.css`, `README.md`) against the known gaps flagged in the project README and client launch checklist.

> **Source note:** The old site at `http://equilinks.org/` could not be reached during this audit (DNS failure, web fetch/search unavailable, browser offline). Items below are based on the current repository only. Verified facts from the old site must be imported before any public claim is published — see `.opencode/state/current_plan.md`.

## How to read this catalogue

Each item is numbered 1–300 and tagged `[Impact/Effort · Phase]`:

- **Impact:** `H` high, `M` medium, `L` low
- **Effort:** `S` small (under a day), `M` medium (1–5 days), `L` large (1+ week)
- **Phase:** `P0` immediate (0–2 weeks), `P1` next (2–8 weeks), `P2` later (this quarter+)

Items under **P0** are the launch-critical ones: they remove placeholders, protect client data and make the site trustworthy before anything is published.

---

## A. Brand, content and trust (1–40)

1. **Replace the stock hero photograph** in `src/app/globals.css` with a licensed Equilinks-approved image of the real practice. `[H/S · P0]`
2. **Replace the stock founder portrait** used in the homepage founder section and `/about#team` with the approved practitioner portrait. `[H/S · P0]`
3. **Publish the lead expert's verified full name** wherever the profile placeholder currently appears. `[H/S · P0]`
4. **Publish the verified professional title** (e.g. licensed psychologist/counsellor) rather than the generic "expert" label. `[H/S · P0]`
5. **List verified qualifications and registration details**, with registration body where applicable. `[H/S · P0]`
6. **Rewrite the expert biography** in the practitioner's own voice, focused on approach and fit. `[H/M · P0]`
7. **Add the expert's areas of practice** so visitors can self-select appropriate services. `[M/S · P1]`
8. **Add years of experience only if verified**, avoiding unverifiable claims. `[L/S · P1]`
9. **Add the practice story** — why Equilinks was founded and the gap it serves. `[M/M · P1]`
10. **Add three clear differentiators** that distinguish Equilinks from generic providers. `[H/M · P1]`
11. **Replace the demo phone number** `+233 24 444 4594` in `contact/page.tsx` and `Footer.tsx` with the verified number. `[H/S · P0]`
12. **DONE — Replace the placeholder WhatsApp fallback** with the client-confirmed business number `+233 54 198 8383`. `[H/S · P0]`
13. **Verify `info@equilinks.org`** and add monitored alternatives if needed. `[H/S · P0]`
14. **Confirm and publish the exact street address** in place of the "Sakumono" approximation. `[H/S · P0]`
15. **Publish opening hours** and appointment-by-arrangement details. `[H/S · P0]`
16. **State appointment availability and lead time** so visitors know what to expect. `[M/S · P1]`
17. **Add a clear "this is not an emergency service" notice** near contact and booking entry points. `[H/S · P0]`
18. **Add crisis-signposting guidance** with locally verified helplines and emergency services. `[H/M · P0]`
19. **Link to verified Ghanaian mental-health crisis resources** rather than unverified third-party numbers. `[H/S · P0]`
20. **Add client testimonials** only with explicit written consent and approval to publish. `[M/M · P1]`
21. **Add anonymised case examples** with documented consent and no identifying details. `[M/M · P2]`
22. **Add professional memberships and affiliations** with logos used under permission. `[M/S · P1]`
23. **Add regulatory or licensing information** once confirmed by the practice. `[H/S · P0]`
24. **Add client organisations or partners** only with written permission. `[L/M · P2]`
25. **Add verified press or media mentions**, if any exist. `[L/S · P2]`
26. **Add a team page** if more than one practitioner will see clients. `[M/M · P1]`
27. **Add a short bio for each practitioner** with credentials and scope of practice. `[M/M · P1]`
28. **State languages spoken by practitioners**, important for local client matching. `[M/S · P1]`
29. **Photograph the actual counselling rooms** for authenticity and reassurance. `[M/S · P1]`
30. **Describe physical accessibility** of the practice (steps, ramp, lift, parking). `[M/S · P1]`
31. **Add transport and landmark directions** tailored to the Sakumono location. `[M/S · P1]`
32. **Add "what to expect in a first session"** content to reduce anxiety about enquiring. `[H/M · P0]`
33. **Add a full FAQ section** covering confidentiality, duration, frequency and suitability. `[H/M · P0]`
34. **Publish session fees and length** if the practice approves transparent pricing. `[M/S · P1]`
35. **State accepted payment methods** and any corporate billing arrangements. `[M/S · P1]`
36. **Summarise cancellation and rescheduling terms** in plain language near booking. `[M/S · P1]`
37. **Add a plain-language confidentiality statement** explaining limits and exceptions. `[H/S · P0]`
38. **Add a safeguarding statement** for child and adolescent services. `[H/S · P0]`
39. **Offer a downloadable welcome pack** for new clients. `[M/M · P2]`
40. **Add a short client rights statement** covering respectful care and complaint routes. `[M/S · P1]`

## B. User experience and accessibility (41–70)

41. **Add a skip-to-content link** as the first focusable element on every page. `[M/S · P0]`
42. **Add visible `:focus-visible` styles** across links, buttons and form controls. `[H/S · P0]`
43. **Audit colour contrast** of sage/gold text on ivory and forest backgrounds to WCAG AA. `[H/M · P0]`
44. **Give decorative background images empty alt text** when converted to semantic images. `[M/S · P1]`
45. **Replace CSS background photos with `next/image`** so real alt text can be supplied. `[H/M · P1]`
46. **Make the mobile menu fully keyboard operable**, including Escape to close. `[H/M · P0]`
47. **Trap focus inside the open mobile menu** and return focus to the toggle on close. `[M/M · P1]`
48. **Expose mobile menu state** via `aria-expanded` and `aria-controls`. `[M/S · P1]`
49. **Add breadcrumbs** on inner pages to orient visitors. `[M/S · P1]`
50. **Enforce one `h1` per page** and a logical heading order in `page.tsx` files. `[M/S · P0]`
51. **Replace vague link labels** like "Explore resources" with descriptive destinations. `[M/S · P1]`
52. **Ensure tap targets are at least 44×44px** on mobile navigation and cards. `[M/S · P1]`
53. **Add `prefers-reduced-motion` handling** for button lifts and hover transitions. `[M/S · P1]`
54. **Consider a dark mode** that respects `prefers-color-scheme`. `[L/M · P2]`
55. **Add a subtle sticky header treatment** on scroll for orientation. `[L/S · P2]`
56. **Add a back-to-top control** on long pages such as Services. `[L/S · P2]`
57. **Show estimated reading time** on future resource articles. `[L/S · P2]`
58. **Show "last reviewed" dates** on policies and resources. `[M/S · P1]`
59. **Associate validation errors with inputs** using `aria-describedby` and `aria-invalid`. `[H/M · P0]`
60. **Add inline field-level validation** instead of only a single form-level message. `[H/M · P1]`
61. **Announce form status to screen readers** via `aria-live` regions. `[H/S · P0]`
62. **Add distinct loading, success and failure states** for the booking button. `[M/S · P1]`
63. **Design informative empty states** for the admin dashboard counters. `[M/S · P2]`
64. **Add a print stylesheet** for privacy, terms and resources. `[L/S · P2]`
65. **Offer a high-contrast mode** for low-vision visitors. `[M/M · P2]`
66. **Offer text-size controls** without breaking layout. `[M/M · P2]`
67. **Respect user text spacing** overrides in CSS. `[M/S · P2]`
68. **Label icon-only buttons** with visually hidden text. `[M/S · P1]`
69. **Manage focus after client-side navigation** so screen readers announce new pages. `[M/M · P1]`
70. **Publish an accessibility statement** with a contact route for reporting barriers. `[M/S · P1]`

## C. Performance and technical SEO (71–100)

71. **Self-host all imagery locally** to remove third-party image dependencies. `[H/M · P0]`
72. **Use `next/image` with explicit dimensions** to prevent layout shift. `[H/M · P0]`
73. **Serve AVIF/WebP variants** with sensible quality settings. `[M/M · P1]`
74. **Replace the Google Fonts `@import`** in `globals.css` with `next/font` self-hosting. `[H/M · P0]`
75. **Preload the critical font files** to reduce first paint time. `[M/S · P1]`
76. **Keep `font-display: swap`** to avoid invisible text on slow connections. `[M/S · P1]`
77. **Add security headers** at the hosting layer (CSP, HSTS, X-Content-Type-Options). `[H/M · P0]`
78. **Add `sitemap.xml`** covering all public routes. `[H/S · P0]`
79. **Add `robots.txt`** allowing public pages and disallowing `/admin`. `[H/S · P0]`
80. **Add canonical URLs** to every page's metadata. `[M/S · P1]`
81. **Generate per-page OpenGraph images** for social sharing. `[M/M · P1]`
82. **Add X/Twitter card metadata** alongside OpenGraph. `[L/S · P2]`
83. **Add `Organisation` JSON-LD** using verified practice details. `[M/S · P1]`
84. **Add `ProfessionalService` or medical-business structured data** where appropriate. `[M/S · P1]`
85. **Add `FAQPage` structured data** once the FAQ exists. `[M/S · P1]`
86. **Add `BreadcrumbList` structured data** on inner pages. `[L/S · P2]`
87. **Add `LocalBusiness` structured data** with accurate geo coordinates. `[H/S · P0]`
88. **Write unique meta descriptions** for every route instead of inheriting defaults. `[M/S · P1]`
89. **Add `hreflang` metadata** if translated pages are introduced. `[M/S · P2]`
90. **Build a helpful custom 404 page** with links to services and contact. `[M/S · P1]`
91. **Add `error.tsx` boundaries** for graceful runtime failures. `[M/M · P1]`
92. **Add `loading.tsx` skeletons** for slower routes. `[M/S · P1]`
93. **Instrument Core Web Vitals** collection in production. `[H/M · P1]`
94. **Add Lighthouse CI** with passing thresholds on LCP, CLS and INP. `[H/M · P1]`
95. **Set a JavaScript bundle-size budget** and fail CI when exceeded. `[M/M · P2]`
96. **Remove unused icon imports** from page files. `[L/S · P1]`
97. **Keep the Google Maps iframe lazy-loaded** as it is today. `[L/S · P0]`
98. **Add `preconnect` or `dns-prefetch`** for necessary external domains. `[L/S · P2]`
99. **Set long-lived cache headers** for hashed static assets. `[M/S · P1]`
100. **Use ISR or cached content** for resource pages when published. `[M/M · P2]`

## D. Security, privacy and clinical-safety compliance (101–135)

101. **Persist appointment requests to a database** instead of the in-memory API response. `[H/L · P0]`
102. **Encrypt sensitive enquiry data at rest** using managed storage encryption. `[H/M · P0]`
103. **Enforce HTTPS everywhere** with HSTS after verifying certificates. `[H/S · P0]`
104. **Add rate limiting** to `/api/appointments` to prevent abuse. `[H/M · P0]`
105. **Add CSRF protection** for all state-changing form posts. `[H/M · P0]`
106. **Add bot protection** such as Turnstile on public forms. `[H/M · P1]`
107. **Add server-side length limits and sanitisation** to every submitted field. `[H/S · P0]`
108. **Share validation rules between client and server** to avoid drift. `[M/M · P1]`
109. **Add a honeypot field** as a low-friction spam deterrent. `[L/S · P1]`
110. **Implement staff authentication** before exposing any real admin data. `[H/L · P0]`
111. **Implement server-side role-based access control** for admin actions. `[H/M · P0]`
112. **Use secure,HttpOnly,SameSite session cookies**. `[H/M · P0]`
113. **Add immutable audit logs** for admin views, edits and exports. `[H/M · P1]`
114. **Protect `/admin` at the server layer**, not just in the UI. `[H/M · P0]`
115. **Add multi-factor authentication** for staff accounts. `[H/M · P1]`
116. **Move all secrets to a managed secret store** and validate them at startup. `[H/M · P0]`
117. **Add a typed environment-variable schema** so missing config fails fast. `[M/S · P1]`
118. **Add a strict Content-Security-Policy** with nonces for scripts. `[H/M · P1]`
119. **Review third-party scripts** and remove any that are not essential. `[H/S · P0]`
120. **Add automated dependency vulnerability scanning** to CI. `[H/M · P0]`
121. **Enable automated dependency updates** with review gates. `[M/S · P1]`
122. **Publish a privacy notice aligned with Ghana's data protection requirements.** `[H/M · P0]`
123. **Add cookie consent only if non-essential cookies are ever set.** `[M/M · P1]`
124. **Define and publish a retention period for enquiries and bookings.** `[H/S · P0]`
125. **Document a data-subject access and deletion request process.** `[H/M · P1]`
126. **Record consent for appointment submissions** with timestamp and notice version. `[H/M · P0]`
127. **Strengthen the existing "no clinical details" guidance** at every input. `[H/S · P0]`
128. **Avoid document uploads unless clinically justified and properly secured.** `[H/S · P1]`
129. **Write a breach-response runbook** with roles and notification steps. `[H/M · P1]`
130. **Add tested backups and a restore procedure** for enquiry data. `[H/M · P0]`
131. **Redact PII from application logs** by default. `[H/S · P0]`
132. **Schedule periodic access reviews** for staff accounts. `[M/S · P1]`
133. **Commission a penetration test** before handling real client data. `[H/L · P0]`
134. **Obtain legal review of terms, consent and cancellation policies.** `[H/M · P0]`
135. **Obtain clinical governance review of all public-facing content.** `[H/M · P0]`

## E. Booking, enquiry and conversion flow (136–165)

136. **Replace the contact form's navigation-only action** with a real enquiry endpoint. `[H/M · P0]`
137. **Persist and route enquiries** to the correct staff inbox. `[H/M · P0]`
138. **Send a confirmation email** to clients after an enquiry or request. `[H/M · P0]`
139. **Notify authorised staff** immediately on new requests. `[H/M · P0]`
140. **Add an explicit confirmation workflow** so requests are not mistaken for booked appointments. `[H/S · P0]`
141. **Add calendar integration** once staff availability is defined. `[M/L · P1]`
142. **Allow real time-slot selection** rather than a free-text preferred date. `[M/L · P2]`
143. **Handle all times in `Africa/Accra`** and display timezone clearly. `[H/M · P1]`
144. **Prevent double-booking** with server-side availability checks. `[H/M · P2]`
145. **Add a secure reschedule/cancel link** using signed tokens. `[M/M · P2]`
146. **Add appointment reminders** by the client's chosen channel. `[M/M · P1]`
147. **Wire WhatsApp click-to-chat** to the verified business number. `[H/S · P0]`
148. **Add a prominent click-to-call link** on mobile. `[M/S · P1]`
149. **Offer a "book by phone" path** for clients who avoid online forms. `[M/S · P1]`
150. **Route corporate enquiries** to a separate intake path. `[M/M · P1]`
151. **Capture UTM/source data** to learn which channels convert. `[M/S · P1]`
152. **Keep the first step minimal** — ask only what is needed to respond. `[H/S · P0]`
153. **Allow save-and-resume** for longer corporate enquiries. `[L/M · P2]`
154. **Use a multi-step form with a progress indicator** if more fields are required. `[M/M · P2]`
155. **Provide an accessible date input** with clear format guidance. `[M/S · P1]`
156. **Link consent wording directly to the privacy notice.** `[H/S · P0]`
157. **Prevent duplicate submissions** with idempotency keys or disabled buttons. `[M/S · P1]`
158. **Add optimistic UI with rollback** on booking submission. `[L/M · P2]`
159. **Build a dedicated success page** with clear next steps and contact options. `[H/S · P0]`
160. **Add a "what happens after you book" timeline** on the booking page. `[M/S · P1]`
161. **Answer first-appointment questions** beside the booking form. `[M/S · P1]`
162. **Place trust signals near forms** (confidentiality, verified credentials). `[M/S · P1]`
163. **Add live chat only if staffed**; otherwise avoid the expectation. `[L/M · P2]`
164. **Offer a callback request** as an alternative to waiting on hold. `[M/M · P2]`
165. **Add qualifying questions for EAP leads** (organisation size, scope, timeline). `[M/S · P1]`

## F. Administration and staff workflow (166–190)

166. **Replace the admin placeholder** with an authenticated dashboard. `[H/L · P0]`
167. **Build an appointment-request inbox** showing new and pending items. `[H/M · P0]`
168. **Add a status workflow**: new → contacted → booked → closed. `[H/M · P1]`
169. **Allow assignment of each request** to a named staff member. `[M/M · P1]`
170. **Allow internal notes** on requests without exposing them to clients. `[M/M · P1]`
171. **Add search and filters** for status, service and date. `[M/M · P1]`
172. **Add a corporate-leads pipeline** separate from clinical bookings. `[M/M · P1]`
173. **Add simple content management** for future resources. `[M/L · P2]`
174. **Define role views** for admin, clinician and marker roles. `[M/M · P1]`
175. **Surface audit events** in a read-only admin view. `[M/M · P1]`
176. **Add CSV export** with PII safeguards and access logging. `[M/M · P2]`
177. **Show operational metrics** such as pending count and median response time. `[M/M · P1]`
178. **Alert when a request goes unanswered** beyond an agreed SLA. `[H/M · P1]`
179. **Require confirmation for bulk actions**. `[M/S · P1]`
180. **Document staff onboarding and offboarding** for system access. `[M/S · P1]`
181. **Set a password rotation and complexity policy**. `[M/S · P1]`
182. **Add automatic session timeout** on the admin dashboard. `[M/S · P1]`
183. **Offer an optional IP allow-list** for staff access. `[L/M · P2]`
184. **Add a read-only auditing role** for compliance review. `[M/S · P2]`
185. **Require two-person approval** before publishing clinical content. `[M/M · P2]`
186. **Let staff choose notification preferences**. `[L/S · P2]`
187. **Make the admin layout mobile-friendly** for on-call staff. `[M/M · P2]`
188. **Add keyboard shortcuts** for common triage actions. `[L/S · P2]`
189. **Add a data-deletion workflow** for withdrawn consent. `[H/M · P1]`
190. **Add an incident-reporting action** inside the dashboard. `[M/S · P2]`

## G. Resources, content programme and community (191–215)

191. **Replace the "coming soon" resource block** with at least three reviewed articles. `[H/M · P0]`
192. **Create an editorial calendar** with owners and review dates. `[M/S · P1]`
193. **Add author bylines with credentials** to all resources. `[M/S · P1]`
194. **Require professional review before publishing** any mental-health content. `[H/S · P0]`
195. **Turn the current topics array** into a real taxonomy with detail pages. `[M/M · P1]`
196. **Build resource article routes** under `/resources/[slug]`. `[M/M · P1]`
197. **Add related-article links** to keep visitors exploring. `[L/S · P2]`
198. **Add site-wide search** spanning services and resources. `[M/M · P2]`
199. **Add topic filters** on the resources index. `[M/S · P1]`
200. **Offer downloadable, reviewed worksheets**. `[M/M · P2]`
201. **Publish a verified crisis-resource directory**. `[H/S · P0]`
202. **Run a mental-health myth-busting series**. `[M/M · P2]`
203. **Publish parenting and child-development guides**. `[M/M · P2]`
204. **Publish workplace wellbeing guides** for EAP prospects. `[M/M · P1]`
205. **Add short videos with accurate captions**. `[M/M · P2]`
206. **Offer audio versions** of longer articles. `[L/M · P2]`
207. **Add a newsletter with double opt-in**. `[M/M · P1]`
208. **Add an RSS feed** for published resources. `[L/S · P2]`
209. **Add a community events calendar** for workshops. `[M/M · P2]`
210. **Add webinar registration** with consent handling. `[M/M · P2]`
211. **Translate key resource summaries** where useful. `[M/M · P2]`
212. **Offer printable PDF versions** of key guides. `[L/S · P2]`
213. **Add an "ask a question" form** with clear response expectations. `[M/S · P1]`
214. **Document a content review and update policy**. `[M/S · P1]`
215. **Maintain a redirect map** when resources are moved or retired. `[M/S · P2]`

## H. Analytics, measurement and growth (216–240)

216. **Add privacy-first analytics** such as Plausible or Umami. `[M/S · P0]`
217. **Define conversion events** for booking clicks and completed requests. `[H/S · P0]`
218. **Track the enquiry funnel** from landing page to submission. `[M/M · P1]`
219. **Measure form abandonment** without capturing sensitive input. `[M/M · P1]`
220. **Track call and WhatsApp clicks** as conversions. `[M/S · P1]`
221. **Preserve UTM parameters** through the enquiry journey. `[M/S · P1]`
222. **Connect Google Search Console** and review queries monthly. `[M/S · P1]`
223. **Report on local search rankings** for Sakumono and Accra. `[M/S · P1]`
224. **Set up and verify a Google Business Profile**, if not already done. `[H/S · P0]`
225. **Create a consent-based review-generation process**. `[M/S · P1]`
226. **Report referral sources** in a monthly dashboard. `[M/S · P1]`
227. **Define monthly KPIs** agreed with the client. `[H/S · P0]`
228. **A/B test the homepage hero call to action**. `[M/M · P2]`
229. **A/B test form length and field order**. `[M/M · P2]`
230. **Use privacy-safe heatmaps** to understand navigation behaviour. `[L/M · P2]`
231. **Measure scroll depth on key pages**. `[L/S · P2]`
232. **Track real-user page speed** in the target geography. `[M/M · P1]`
233. **Add error tracking** with PII redaction. `[H/M · P0]`
234. **Add uptime monitoring** with alerting. `[H/S · P0]`
235. **Alert on form submission failures** so leads are not lost. `[H/S · P0]`
236. **Report separately on corporate/EAP enquiries**. `[M/S · P1]`
237. **Attribute offline campaigns** with distinct phone numbers or links. `[L/M · P2]`
238. **Produce a quarterly client review pack**. `[M/S · P1]`
239. **Benchmark conversion rates** against agreed targets. `[M/S · P1]`
240. **Document analytics data retention** and access. `[M/S · P1]`

## I. Infrastructure, deployment and reliability (241–265)

241. **Add CI for lint, typecheck and build**. `[H/M · P0]`
242. **Run automated tests in CI** before deploy. `[H/M · P1]`
243. **Add preview deployments** for every pull request. `[M/S · P1]`
244. **Separate staging and production environments**. `[H/S · P0]`
245. **Provision managed PostgreSQL with automated backups**. `[H/M · P0]`
246. **Add a migration tool and versioned schema**. `[H/M · P0]`
247. **Integrate a managed secrets store**. `[H/M · P0]`
248. **Write a deployment runbook** with named steps and rollback. `[M/S · P1]`
249. **Define and test a rollback procedure**. `[H/M · P1]`
250. **Add a health-check endpoint** for monitoring. `[M/S · P1]`
251. **Add a public status page** for planned maintenance. `[L/M · P2]`
252. **Configure CDN caching** for static assets. `[M/S · P1]`
253. **Use an image optimisation pipeline** for approved photography. `[M/M · P1]`
254. **Configure SPF, DKIM and DMARC** for the practice domain. `[H/S · P0]`
255. **Use a transactional email provider** with deliverability monitoring. `[H/M · P0]`
256. **Enable WAF rules** for common attack patterns. `[H/M · P1]`
257. **Enable DDoS protection** at the edge. `[H/S · P1]`
258. **Apply rate limits at the edge**, in addition to the API. `[M/M · P1]`
259. **Choose hosting with low latency to Ghana**. `[M/M · P1]`
260. **Document cache invalidation** for content updates. `[M/S · P1]`
261. **Add structured logs, metrics and traces**. `[M/M · P1]`
262. **Run a backup restore drill** every quarter. `[H/M · P1]`
263. **Write a disaster-recovery plan** with recovery objectives. `[M/M · P2]`
264. **Monitor infrastructure cost** against a budget. `[L/S · P2]`
265. **Audit licences** for all dependencies and assets. `[M/S · P1]`

## J. Testing, quality and governance (266–285)

266. **Add unit tests for API validation rules** in `api/appointments/route.ts`. `[H/S · P0]`
267. **Add an integration test** for the full appointment request flow. `[H/M · P1]`
268. **Add an E2E test for the booking journey**. `[H/M · P1]`
269. **Add an E2E test for the contact enquiry form**. `[M/M · P1]`
270. **Add automated accessibility checks** with axe. `[H/M · P1]`
271. **Run a keyboard-only test pass** across all pages. `[M/S · P1]`
272. **Run a screen-reader test** on booking and contact flows. `[H/M · P1]`
273. **Test on a defined browser matrix**. `[M/M · P1]`
274. **Test on common mobile devices and slow networks**. `[M/M · P1]`
275. **Add visual regression tests** for key pages. `[M/M · P2]`
276. **Enforce performance budgets** in CI. `[M/M · P2]`
277. **Set Lighthouse thresholds** that block regressions. `[M/S · P1]`
278. **Add a content check** that fails on placeholder strings. `[H/S · P0]`
279. **Run a broken-link checker** before each release. `[M/S · P1]`
280. **Spellcheck content** using Ghanaian English conventions. `[L/S · P1]`
281. **Add pre-commit hooks** for formatting and linting. `[M/S · P1]`
282. **Write a code-review checklist** covering security and privacy. `[M/S · P1]`
283. **Define a definition of done** for every task. `[M/S · P1]`
284. **Schedule quarterly security reviews**. `[H/M · P2]`
285. **Require documented client sign-off** per release. `[H/S · P0]`

## K. Localisation, inclusion and client experience (286–300)

286. **Offer Twi or Ga translations** if the client approves and resources exist. `[M/L · P2]`
287. **Add a language switcher** only alongside real translated content. `[M/M · P2]`
288. **Display phone numbers in local formats**. `[L/S · P1]`
289. **Use privacy language appropriate to Ghanaian law and context**. `[H/M · P0]`
290. **Signpost locally relevant crisis and support services**. `[H/S · P0]`
291. **Use imagery that reflects the local community**. `[M/S · P1]`
292. **Explain payment and affordability options** sensitively. `[M/S · P1]`
293. **Add landmark-based directions** for clients unfamiliar with the area. `[M/S · P1]`
294. **State disability access details** explicitly. `[M/S · P1]`
295. **Review copy for gender-inclusive language**. `[M/S · P1]`
296. **Review content for cultural and faith-community sensitivity**. `[M/S · P1]`
297. **Add a quick-exit option** for clients on shared devices. `[M/M · P2]`
298. **Support a low-bandwidth mode** for image-light browsing. `[M/M · P2]`
299. **Offer offline-downloadable key information**. `[L/M · P2]`
300. **Add a consent-based client feedback mechanism**. `[M/S · P1]`

---

## Suggested starting sequence

1. **Week 1 — Trust and safety:** items 1–19, 41–43, 59–61, 71–79, 101–107, 122–124, 136–140, 217, 241, 266, 285.
2. **Weeks 2–4 — Usable and measurable:** items 20–40, 44–58, 80–100, 108–121, 141–165, 166–190, 216–240.
3. **Quarter two — Depth and scale:** remaining P1/P2 items, especially the resource programme (191–215) and localisation (286–300).

**Next decision required:** confirm the old-site source (Open Question OQ-1 in `.opencode/state/current_plan.md`) so verified facts can replace every placeholder before launch.
