# SEO-05 — Reviewed contextual links and the availability page

> **Status:** released 27 December 2026 (PR #272, merge commit `33edc26`, 11:10 UTC). Reference revision
> `54aa4d673b13174ab5519fdfa8b97602ebdb0893` (27 December 2026).
> **Scope:** web only (`apps/web`). No schema, API, catalogue, robots.txt or analytics change.

The goal is more qualified catalogue enquiries through the existing Request Availability
dialog and the buyer requirements wizard. The search exports and the implementation kit
that informed this review stay outside the repository. Nothing here cites their figures.

## 1. Change sets

**Change set 1: existing content** (independently revertible)

- `lib/seo-context.ts`: the reviewed link table, the tier rule and the publication and duplicate guards.
- `components/ContextLinks.tsx`: ordinary server-rendered `<Link>`s marked `data-seo-context="1"`.
- `app/robots/[slug]/page.tsx`: one wizard link each on NEO and Ameca (below the offer board) and on Digit (after the three-dimensions block). Both Request Availability buttons, LeadDialog, evidence, pricing and alternatives are unchanged.
- `app/compare/[pair]/page.tsx`: a "Related comparisons" block below CompareView. Pair targets are checked against the cached catalogue read (`listAllRobots`), so the page makes one read, never one request per candidate. Redirects and 404s are unchanged.
- `lib/compare-pairs.ts`: `EXPLICIT_PAIRS` adds G1 Basic vs electric Atlas to the curated set (and sitemap) only while both robots are published. Ranking and `alternativesFor` are unchanged.

**Change set 2: availability** (route, sitemap entry and six links released and rolled back together)

- `app/robots/available/page.tsx`: the new page (section 3).
- `app/sitemap.ts`: one entry, gated by `AVAILABILITY_LIVE`.
- The six "After launch" links: `/manufacturers` (after the intro), bare `/robots` only (below the mode tabs), bare `/compare` only (below the tool); every query state of either page, all noindex, gains no link (`robots-catalogue-context-link.test.tsx`), and the regional report component after its confirmed-offer sections. The regional links render only inside a resource the publication gate already opened.

## 2. Disposition of the 38 baseline edges

Tiers: 1 = model, wizard, availability page; 2 = hubs and regional reports; 3 = pair comparisons and insights. Every shipped edge has destination tier ≤ source tier (`seo-context.test.ts › tier direction`).

| # | Source → Target | Action | Reason / evidence |
|---|---|---|---|
| 1 | /manufacturers → /robots/available | Add (launch) | Route shipped and tested in the same change. SSR smoke and e2e. |
| 2 | /robots → /robots/available | Add (launch) | As 1. Rendered beside the commercial-access mode tabs. |
| 3 | /compare → /robots/available | Add (launch) | As 1. Bare /compare only; `?ids=` states are unchanged (e2e). |
| 4 | /robots/1x-neo → /find-a-humanoid | Add | Published model; one link to the blank general wizard. |
| 5 | /robots/engineered-arts-ameca → /find-a-humanoid | Add | As 4. |
| 6 | /robots/agility-digit → /find-a-humanoid | Add | As 4. Placed after deployment evidence. |
| 7–9 | /research/humanoid-availability/{europe, north-america, asia} → /robots/available | Add (launch) | Rendered only when the report is published or in preview. A closed report is a 404 and links nowhere. Smoke check with all three published locally. |
| 10 | /compare/atlas-electric-vs-unitree-g1 → /robots/unitree-g1 | Keep | The pair intro already links both records (e2e and smoke). |
| 11 | same → /robots/boston-dynamics-atlas-electric | Keep | As 10. |
| 12 | /compare/1x-neo-vs-unitree-h2 → /robots/1x-neo | Keep | As 10. |
| 13 | same → /robots/unitree-h2 | Keep | As 10. |
| 14 | /use-cases/warehouse-logistics → /robots/agility-digit | Keep | Present in the SSR HTML (smoke). |
| 15 | /manufacturers/agility-robotics → /robots/agility-digit | Keep | Present (smoke). |
| 16 | /lines/unitree-g1 → /robots/unitree-g1 | Keep | Present (smoke). |
| 17 | /compare/1x-neo-vs-unitree-h2 → /compare | Add | Below the matrix. |
| 18 | /compare/atlas-electric-vs-unitree-g1 → /compare | Add | Below the matrix. Pair added to the curated set (both editions published: G1 Basic, Atlas (Electric)). |
| 19 | 4NE1 Mini vs Apollo 2 → vs UBTECH Walker | Hold | Both live in production (§10). Walker has no specs, offers or status on record and only a retail-service fit. Apollo 2 fits manufacturing and warehouse. No shared task, and nothing comparable with 4NE1 Mini. |
| 20 | vs Atlas electric → vs Apollo 2 | Hold | Live in production. The shared task (manufacturing) is Atlas ↔ Apollo 2, not 4NE1 Mini, which has no use-case fit. The target matrix is all UNKNOWN for Apollo 2. The right page would be Apollo 2 vs Atlas (follow-up). |
| 21 | vs Figure 02 → vs Walker | Hold | Live in production. Figure 02 is discontinued, and Walker has no facts beyond a retail-service fit. No buyer task. |
| 22 | vs ASIMO → vs Figure 02 | Hold | Both published, but the only link is the shared 4NE1 Mini. Figure 02 is discontinued with no height, payload or offer on record, so a buyer gets no task from it. |
| 23 | vs LimX Luna → vs LimX Oli | Hold | Live in production. The link is the LimX sibling relation (score 0.987 from shared templates). Luna fits events and retail, Oli research and manufacturing: different tasks. Neither has status, price, payload or an offer. |
| 24 | vs LimX Oli → vs LimX Luna | Hold | As 23. |
| 25 | vs PAL REEM-C → vs PAL TALOS | Hold | The relevance is REEM-C ↔ TALOS (same maker, both research bipeds), not 4NE1 Mini. 4NE1 Mini has no use-case fit on record, and sizes and payloads differ. A REEM-C vs TALOS pair would be the right target (follow-up). |
| 26 | vs PAL TALOS → vs Figure 02 | Hold | As 22. |
| 27 | vs Rainbow HUBO → vs Figure 02 | Hold | As 22. HUBO has no mobility, size or offer on record. |
| 28 | vs SoftBank NAO → vs Figure 02 | Hold | As 22. NAO (57 cm, offers on record) has no comparable dimension with Figure 02. |
| 29 | vs SoftBank Pepper → vs Figure 02 | Hold | As 22. Pepper is wheeled. |
| 30 | vs Walker → vs Walker C | Hold | Live in production. Walker and Walker C share a retail-service fit, but that relation is Walker ↔ Walker C, not 4NE1 Mini. Both are all UNKNOWN on size, payload, mobility, status and offers, so the target matrix answers nothing. Same-family score (1.0). |
| 31 | vs Walker C → vs Walker | Hold | As 30. |
| 32 | vs Walker C1 → vs Walker | Hold | As 30 (C1 is also retail-service, also no facts). |
| 33 | vs Walker S → vs Walker | Hold | Live in production. Walker S fits manufacturing, Walker fits retail-service. Same family name only. |
| 34 | vs Walker X → vs Walker | Hold | Live in production. Walker X fits research, Walker fits retail-service. Same family name only. |
| 35 | vs G1 EDU Plus (U2) → vs Figure 02 | Hold | As 22. A buyer of a 132 cm purchasable research biped gets nothing from a discontinued full-size model. |
| 36 | vs XPENG IRON → vs Walker | Hold | Live in production. IRON is announced with no use-case fit, and Walker has no facts. No shared dimension or task. |
| 37 | /compare/unitree-g1-vs-unitree-r1 → /compare/atlas-electric-vs-unitree-g1 | Add | Both pairs published. The target gains its curated sitemap entry. |
| 38 | /compare/1x-neo-vs-figure-03 → /compare/1x-neo-vs-unitree-h2 | Add | Both curated pairs published. |

Totals: 7 Add, 6 Add (launch), 7 Keep, 18 Hold. **Revised after the production parity audit (§10):** all 18 4NE1 Mini pairs are live in production, so no row is held for publication any more. Every one was re-judged on use case, physical data, market position and buyer intent against the production facts. All 18 stay held, now for relevance. In each case the relevance runs between the two non-4NE1 robots (same maker or a shared task), not with 4NE1 Mini, or the target matrix is almost entirely UNKNOWN. Better targets for those relations are listed in §9. The scores were advisory: the 4NE1 Mini rows scored 0.68–1.0 because the pages share one template, not because their content matches. "4NE1 Mini" is never used for the full-size 4NE1, which is unpublished.

The machine-readable record is `MANIFEST` in `apps/web/__tests__/seo-context.test.ts`. It asserts that the table holds exactly the 13 shipped edges and none of the held ones.

## 3. /robots/available

- **Route:** a static segment that takes precedence over `/robots/[slug]`, so `available` is a reserved robot slug. `robots-available.test.tsx` fails if any catalogue robot (or any future static segment under `app/robots`) collides. No robot uses it today.
- **Data:** `listAllRobots()` (paginated, every page; tested with 130 items and a qualifying item past offset 100) plus `getMarketSnapshot()` for the catalogue freshness date (`latest_catalogue_updated_at`; omitted when null; never the build date).
- **Rule:** `available_modes.length > 0`, the same rule as "Obtainable now" without its slice of eight. Sorted by display name, then slug.
- **Copy:** H1 "Which humanoid robots are currently available?". The page says what counts as an offer, and that being listed is not stock or immediate delivery. The list read has no per-offer status, so waitlist, preorder and quote are explained in general and never pinned on a robot. Each row links to the record and its offer board, where status, region, seller, price and evidence sit together. Prices come from the existing `PriceStateCard`, which keeps seller, market and terms with the amount and labels estimates.
- **States:** an empty valid response shows an honest empty state. An API failure throws to the error boundary (verified: HTTP 500, no empty-state text). A valid response held in the 5-minute Data Cache may be served briefly during an outage; that is existing catalogue behaviour, never a fabricated zero.
- **SEO:** a distinct title and description, one H1, an absolute self-canonical via `absoluteUrl`, indexable, and one sitemap entry. `/robots` stays the full catalogue with its canonical. robots.txt, `/compare?` and other canonicals are unchanged. CDN caching applies through the existing `/robots/:slug` rule.
- **Not added:** no schema, provider, scrape, checkout, booking, matching logic or JSON-LD.
- **Feature switch:** `AVAILABILITY_LIVE` in `lib/seo-context.ts` controls the whole feature. Off, the route answers 404 with `noindex, nofollow` and no canonical, makes no API read, has no sitemap entry, and none of the six links render (`robots-available-disabled.test.tsx`).

## 4. Reviewed, no change

- **NEO, Unitree G1 and H2 pricing.** The offer board already shows each offer's seller, region, price type, tax basis and availability status. There is no deposit field, and NEO has no price basis on record, so nothing was added and unknown stays unknown. No price-only pages.
- **/manufacturers/unitree comparison section.** Not built. The governed data holds no sourced claim about competing models, and the similarity ranking is not a sourced comparison. Recorded as a follow-up.

## 5. Release sequence

1. Open one PR with all three commits and merge it after review. The six launch links must not ship without the route.
2. After deploy, run the SEO-05 spec read-only against production: `WEB_BASE_URL=https://humanoidonline.com npx playwright test e2e/seo-contextual-links.spec.ts --grep-invert @zeromatch`. It only issues GETs and opens, never submits, the lead dialog; any lead or requirement POST fails the test. It checks the sitemap entries, canonical and every marked link. The kit's `smoke.py` connects to 127.0.0.1 only, so it cannot target production.
3. **Released 27 December 2026.** PR #272 was merged at 11:10 UTC (merge commit `33edc26`). The production verification the same day passed:
   - `/robots/available` returns 200 with its self-canonical, one H1, indexable, and lists 19 robots.
   - The sitemap lists `/robots/available` and Atlas vs G1 once each.
   - The six launch links render once each, including the three regional reports (published in production).
   - The three wizard links and four related-comparison links render.
   - `/robots?view=board`, `/robots?transaction_type=PURCHASE` and `/compare?ids=…` carry no new link.
   - A held 4NE1 Mini pair returns 200 with no new link.

## 6. Rollback

| Option | Route | Canonical / indexing | Sitemap | Six incoming links | How |
|---|---|---|---|---|---|
| **A. Feature switch (complete)** | 404 | noindex, nofollow, no canonical | removed | removed | Set `AVAILABILITY_LIVE = false`, deploy. One line, no revert. |
| **B. Revert** | route deleted (404) | gone with the route | removed | removed | `git revert` the change-set-2 commits (newest first). |
| Change set 1 | unaffected | unchanged | the Atlas vs G1 pair removed | the 7 Add links removed | Revert change set 1 after change set 2 (it shares `lib/seo-context.ts` and `ContextLinks`). |

Before this audit, option A left the page reachable, self-canonical and indexable, only unlinked and out of the sitemap: a partial rollback. It now matches a revert. Search engines that already crawled the page drop it on the 404. There is no data, schema or environment change to undo.

## 7. Measurement handoff (14-day review)

- **Windows (fixed at release):** after = 28 December 2026 – 10 January 2027; before = 13 – 26 December 2026. The release day, 27 December, is a partial day and is excluded from both windows. Search Console data lags by about two days, so run the review on or after 13 January 2027. Both windows fall in the holiday season, and Christmas is in the before window, so treat differences as indicative only.
- Compare equal, complete 14-day windows before and after the release date, with the same weekday mix. Use a control group of model pages this change does not touch (for example the Booster and R1 EDU records).
- **Changed URLs:** /robots/available, /manufacturers, /robots, /compare, the three regional reports, the three model pages, and the four pair pages in rows 17, 18, 37 and 38.
- Track impressions, clicks, CTR and position (Search Console) separately from verified accepted catalogue enquiries (`commercial_lead`; a requirement-linked lead is one per buyer requirement and a repeat submission extends it, per `services/leads/service.py`, but direct Request Availability leads must be checked for repeats before counting) and completed buyer requirements. Missing attribution stays unknown.
- The baseline is small (tens of clicks over about 11 weeks). If clicks or leads are sparse, add further windows before drawing a conclusion. No tracking script, PII or monitoring job is added.

## 8. Outreach shortlist (not sent)

The three regional availability reports are the only Tier 2 citation candidates. Before proposing any outreach, confirm for each that it is published, shows a current snapshot and latest-evidence date, and has methodology, sources and exclusions on the page. Choosing publications is an owner decision. This change sends nothing.

## 9. Open decisions and follow-ups (owner decisions recorded 27 December 2026)

- REEM-C vs TALOS as a related pair: **hold**, pending a separate relevance evaluation.
- Unitree comparison section: **deferred** until sourced evidence exists.
- Backlink outreach: **after deployment and baseline verification**.
- robots.txt: **unchanged** in this release.
- Candidate pair targets the review surfaced, outside the manifest and not implemented: Apollo 2 vs Atlas (manufacturing); Walker vs Walker C vs Walker C1 (retail-service); 4NE1 Mini vs G1 EDU Plus (U2), the only robot matching 4NE1 Mini on height and payload with a purchase offer.

## 10. Production parity audit (27 December 2026)

Method: read-only HTTPS GETs of the public site (`/sitemap.xml`, `/robots?view=board`, robot, pair and research pages, `/robots.txt`), compared with the local stack. No production write, no API or database access.

| Dimension | Production | Local (fresh bootstrap) | Difference |
|---|---|---|---|
| Published robots | 52 | 46 | +8 live only in production: Apollo 2, LimX Luna, LimX Oli, Walker, Walker C, C1, S, X. −2 local only: LimX TRON 2, RobotEra L7 (404 in production). |
| Manufacturers | 31 | 32 | Only the local e2e fixture maker. |
| Product lines / use cases / insights | 5 / 8 / 2 | 5 / 8 / 2 | None. |
| Commercially accessible robots | 19 | 19 | None (same slugs). |
| Curated pair pages | 160 | 141 | Follows from the published set. All 18 4NE1 Mini pairs are live and in the production sitemap. |
| Regional research | 3 published + hub | gated by env | Production publishes all three. |
| robots.txt | `Disallow: /compare?` | same | None. |

**Root cause:** expected behaviour, not a defect. `is_published` is editorial state held in the production database. The importer writes it only when a row is first created and preserves it on every later import (`db/import_catalogue.py`, `db/catalogue/README.md` §6, pinned by `apps/api/tests/test_catalogue_publication_state.py`). A fresh bootstrap therefore shows the JSON authoring defaults, and the README forbids "fixing" this by editing the JSON. The first report's statement that 11 targets "404" was true of the local database only. It was wrong for production.

**Parity re-run:** the local database's publication flags were set to match production (local only), the data cache was cleared, and the branch build was served. The local sitemap then equalled the production sitemap plus exactly the intended additions (`/robots/available` and the Atlas vs G1 pair) and the local fixture maker. In that state, the kit smoke check reported 21 routes and 0 issues, the SEO-05 e2e spec passed 11/11, and the held 4NE1 Mini pages returned 200 with no marked link. The local flags were then reset to the CI state.

**Code impact:** none. Every publication check in this change reads the live catalogue (`pairPublished` against `listAllRobots`, research gates, the record rendering). None reads the JSON, so production publication decides at runtime.

## 11. Review of the `agent-truth.test.ts` change

The two AGENT-01.7 assertions counted every sitemap URL containing `/robots/` as a robot record. The first version excluded URLs ending in `/robots/available`. It is now stricter than the original:

- The static page is excluded by exact pathname (`new URL(u).pathname === "/robots/available"`), never by prefix or suffix.
- The remaining robot URLs must **equal** the governed read (`[…/robots/published-bot]`), not just match it in count.
- The static page must appear exactly once.
- The empty-read case still proves zero robot records with no fallback.
- A robot can never take the slug `available`: `robots-available.test.tsx` fails on any collision between a catalogue slug and a static segment under `app/robots`.

So a withheld robot still cannot reach the sitemap, and the guarantee is not weakened.

## 12. Final test results (branch head)

- Typecheck, ESLint (`--max-warnings=0`), `git diff --check`: clean.
- Vitest: 841/841 passed (after the PR review fix restricting the `/robots` link to the bare page).
- `next build`: passed.
- Playwright desktop, CI catalogue state: 242/242 passed.
- Playwright mobile, CI state: 83/84 passed. The one failure, `ux02.spec.ts:156` ("Region help", Space key), is a **pre-existing flaky test**. On a clean build of the baseline commit `54aa4d6` it failed 3 of 5 runs; on this branch, 2 of 5. It does not touch any changed file; CI's one retry normally absorbs it.
- `@zeromatch` (all robots unpublished): 2/2 passed, including the availability empty state. This was run before the audit; the audit only adds the switch gate.
- Outage (API unreachable, no cached response): HTTP 500 through the error boundary, no empty-state text.
- Kit checks: `build.py`, `test_manifest.py`, `test_preview.py`, `test.mjs` passed. `smoke.py --availability`: 0 issues in both the CI state and the production-parity state.
- Not run: the switch-off state in a real build (covered by Vitest using Next's real `notFound`), and the post-deploy production check (§5).

## 13. Remaining deployment risks

- The production curated pair set differs from CI's, because the published sets differ. Pages render from production data, so this is expected, not a risk to this change.
- Data Cache (5 minutes): during a short outage a page may serve the last real catalogue response. This is existing behaviour site-wide.
- The 500 page keeps the page's static title, as on other static-metadata routes.
- `ux02.spec.ts:156` remains flaky on mobile, pre-existing (follow-up).
- `/robots/available` is a new indexable URL. Its performance should be judged only after the §7 windows.

## 14. Proposed PR

**Title:** `SEO-05: reviewed contextual links and /robots/available`

**Description:**

> Adds a reviewed, static internal-linking table (`lib/seo-context.ts`) and the `/robots/available` page.
>
> - **Change set 1:** wizard links on NEO, Ameca and Digit; related comparisons on four pair pages; G1 Basic vs Atlas (electric) as one explicit curated pair, offered only while both are published.
> - **Change set 2:** `/robots/available` (published robots with a current offer, sorted by name; honest empty state; errors reach the error boundary), one sitemap entry, and six incoming links. `AVAILABILITY_LIVE` disables all of it at once.
> - 18 candidate 4NE1 Mini links held on relevance after a production parity audit. Dispositions, rollback and measurement plan: `docs/reviews/SEO-05_CONTEXTUAL_LINKS_AND_AVAILABILITY.md`.
> - No schema, API, catalogue, robots.txt or analytics change.
>
> Tests: Vitest 836/836, Playwright desktop 242/242, mobile 83/84 (one pre-existing flaky test, `ux02.spec.ts:156`), zero-match 2/2, kit smoke 0 issues.
>
> Built with [Cloudroom](https://cloudroom.dev)

## 15. Recommendation

**GO** for opening the PR and merging after review. The audit found a data discrepancy that is by design and changes no code path. All 18 held links were re-judged on production facts and stay held for stated relevance reasons. The rollback switch is now complete, and the regression suites pass except for one pre-existing flaky mobile test. Release still needs the owner's separate push, merge and deploy instruction, followed by the §5 post-deploy smoke check.
