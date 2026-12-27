# SEO-05 — Reviewed contextual links and the availability page

> **Status:** implemented on a local branch, not released. Reference revision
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
- The six "After launch" links: `/manufacturers` (after the intro), `/robots` (below the mode tabs), bare `/compare` only (below the tool), and the regional report component after its confirmed-offer sections. The regional links render only inside a resource the publication gate already opened.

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
| 19 | 4NE1 Mini vs Apollo 2 → vs UBTECH Walker | Hold | Apollo 2 and Walker are unpublished: both pages 404. |
| 20 | vs Atlas electric → vs Apollo 2 | Hold | Target model (Apollo 2) unpublished. |
| 21 | vs Figure 02 → vs Walker | Hold | Target model (Walker) unpublished. |
| 22 | vs ASIMO → vs Figure 02 | Hold | Both published, but the only link is the shared 4NE1 Mini. Figure 02 is discontinued with no height, payload or offer on record, so a buyer gets no task from it. |
| 23 | vs LimX Luna → vs LimX Oli | Hold | Both models unpublished. |
| 24 | vs LimX Oli → vs LimX Luna | Hold | Both models unpublished. |
| 25 | vs PAL REEM-C → vs PAL TALOS | Hold | The relevance is REEM-C ↔ TALOS (same maker, both research bipeds), not 4NE1 Mini. 4NE1 Mini has no use-case fit on record, and sizes and payloads differ. A REEM-C vs TALOS pair would be the right target (follow-up). |
| 26 | vs PAL TALOS → vs Figure 02 | Hold | As 22. |
| 27 | vs Rainbow HUBO → vs Figure 02 | Hold | As 22. HUBO has no mobility, size or offer on record. |
| 28 | vs SoftBank NAO → vs Figure 02 | Hold | As 22. NAO (57 cm, offers on record) has no comparable dimension with Figure 02. |
| 29 | vs SoftBank Pepper → vs Figure 02 | Hold | As 22. Pepper is wheeled. |
| 30 | vs Walker → vs Walker C | Hold | Both models unpublished. |
| 31 | vs Walker C → vs Walker | Hold | Both models unpublished. |
| 32 | vs Walker C1 → vs Walker | Hold | Both models unpublished. |
| 33 | vs Walker S → vs Walker | Hold | Both models unpublished. |
| 34 | vs Walker X → vs Walker | Hold | Both models unpublished. |
| 35 | vs G1 EDU Plus (U2) → vs Figure 02 | Hold | As 22. A buyer of a 132 cm purchasable research biped gets nothing from a discontinued full-size model. |
| 36 | vs XPENG IRON → vs Walker | Hold | Target model (Walker) unpublished. |
| 37 | /compare/unitree-g1-vs-unitree-r1 → /compare/atlas-electric-vs-unitree-g1 | Add | Both pairs published. The target gains its curated sitemap entry. |
| 38 | /compare/1x-neo-vs-figure-03 → /compare/1x-neo-vs-unitree-h2 | Add | Both curated pairs published. |

Totals: 7 Add, 6 Add (launch), 7 Keep, 18 Hold. The scores were advisory: the 4NE1 Mini rows scored 0.68–1.0 because the pages share one template, not because their content matches. "4NE1 Mini" is never used for the full-size 4NE1, which is unpublished.

The machine-readable record is `MANIFEST` in `apps/web/__tests__/seo-context.test.ts`. It asserts that the table holds exactly the 13 shipped edges and none of the held ones.

## 3. /robots/available

- **Route:** a static segment that takes precedence over `/robots/[slug]`, so `available` is a reserved robot slug. `robots-available.test.tsx` fails if any catalogue robot (or any future static segment under `app/robots`) collides. No robot uses it today.
- **Data:** `listAllRobots()` (paginated, every page; tested with 130 items and a qualifying item past offset 100) plus `getMarketSnapshot()` for the catalogue freshness date (`latest_catalogue_updated_at`; omitted when null; never the build date).
- **Rule:** `available_modes.length > 0`, the same rule as "Obtainable now" without its slice of eight. Sorted by display name, then slug.
- **Copy:** H1 "Which humanoid robots are currently available?". The page says what counts as an offer, and that being listed is not stock or immediate delivery. The list read has no per-offer status, so waitlist, preorder and quote are explained in general and never pinned on a robot. Each row links to the record and its offer board, where status, region, seller, price and evidence sit together. Prices come from the existing `PriceStateCard`, which keeps seller, market and terms with the amount and labels estimates.
- **States:** an empty valid response shows an honest empty state. An API failure throws to the error boundary (verified: HTTP 500, no empty-state text). A valid response held in the 5-minute Data Cache may be served briefly during an outage; that is existing catalogue behaviour, never a fabricated zero.
- **SEO:** a distinct title and description, one H1, an absolute self-canonical via `absoluteUrl`, indexable, and one sitemap entry. `/robots` stays the full catalogue with its canonical. robots.txt, `/compare?` and other canonicals are unchanged. CDN caching applies through the existing `/robots/:slug` rule.
- **Not added:** no schema, provider, scrape, checkout, booking, matching logic or JSON-LD.

## 4. Reviewed, no change

- **NEO, Unitree G1 and H2 pricing.** The offer board already shows each offer's seller, region, price type, tax basis and availability status. There is no deposit field, and NEO has no price basis on record, so nothing was added and unknown stays unknown. No price-only pages.
- **/manufacturers/unitree comparison section.** Not built. The governed data holds no sourced claim about competing models, and the similarity ranking is not a sourced comparison. Recorded as a follow-up.

## 5. Release sequence

1. Merge change set 1 and change set 2 together. The six launch links must not ship without the route. To ship change set 1 alone, set `AVAILABILITY_LIVE = false` in `lib/seo-context.ts`.
2. After deploy, run the kit's `smoke.py --availability` against production (read-only), and check that `/sitemap.xml` lists `/robots/available` once.
3. Record the deployment date here, only after release.

## 6. Rollback

- **Availability (route, sitemap entry and six links together):** revert the change-set-2 commit. For a faster hold, set `AVAILABILITY_LIVE = false`. That removes the six links and the sitemap entry, and leaves the page unlinked.
- **Existing-content links:** revert the change-set-1 commit. It is independent of change set 2 except for `ContextLinks` and `lib/seo-context.ts`, which change set 2 also imports, so revert change set 2 first.
- No data, schema or environment change to undo.

## 7. Measurement handoff (14-day review)

- Compare equal, complete 14-day windows before and after the release date, with the same weekday mix. Use a control group of model pages this change does not touch (for example the Booster and R1 EDU records).
- **Changed URLs:** /robots/available, /manufacturers, /robots, /compare, the three regional reports, the three model pages, and the four pair pages in rows 17, 18, 37 and 38.
- Track impressions, clicks, CTR and position (Search Console) separately from verified accepted catalogue enquiries (`commercial_lead`; a requirement-linked lead is one per buyer requirement and a repeat submission extends it, per `services/leads/service.py`, but direct Request Availability leads must be checked for repeats before counting) and completed buyer requirements. Missing attribution stays unknown.
- The baseline is small (tens of clicks over about 11 weeks). If clicks or leads are sparse, add further windows before drawing a conclusion. No tracking script, PII or monitoring job is added.

## 8. Outreach shortlist (not sent)

The three regional availability reports are the only Tier 2 citation candidates. Before proposing any outreach, confirm for each that it is published, shows a current snapshot and latest-evidence date, and has methodology, sources and exclusions on the page. Choosing publications is an owner decision. This change sends nothing.

## 9. Open decisions

- REEM-C vs TALOS as a related pair (row 25 follow-up).
- Whether to publish UBTECH Walker, Apollo 2, LimX Luna or Oli. Rows 19–24 and 30–36 stay held until then, and need a fresh review even after publication.
- A sourced comparison section for /manufacturers/unitree.
