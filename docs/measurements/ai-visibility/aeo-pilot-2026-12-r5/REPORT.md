# AI Visibility Baseline — aeo-pilot-2026-12-r5 (R5)

Internal measurement record under `docs/24` as amended by `docs/29` (incl. D7). Makes no external claim.

## 1. Disclosure

| Item | Value |
|---|---|
| Window | 2026-12-28T07:15:55+00:00 → 2026-12-28T07:18:06+00:00 (UTC) |
| Registry | v2 (10 queries, `docs/29` §5) |
| Collection | treg-only (owner decision D7, 2026-10-31); no manual reference run |
| Surfaces included | `ChatGPT via treg/cloro.ai-search.chatgpt.scrape`<br>`Gemini via treg/cloro.ai-search.gemini.scrape`<br>`Google AI Mode via treg/cloro.google.serp.ai_mode`<br>`Perplexity API via treg/perplexity.web.answer.fast` |
| Surfaces excluded | ChatGPT / Gemini / Perplexity / Google AI Mode consumer UIs as seen by a human (no manual run, D7); Microsoft Copilot; Google AI Overviews (`docs/29` §4) |
| Region / language | `DE` / `en` for the three cloro surfaces; Perplexity API has no region parameter |
| Reviewer | Pending — owner (D5). Result states derived mechanically; correctness not yet scored |
| Observations | 40 — NOT_CITED 37, CITED 3 |
| Observability coverage | 40 of 40 observable |
| Spend | ≈ $0.09 this run; ≈ $0.48 cumulative across R1–R5, of the owner's $10 sweep cap (D8) |

## 2. Headline

| Metric | Value |
|---|---|
| `citation_rate` | 3 of 40 |
| `linked_source_rate` | 3 of 40 |
| `first_source_rate` | 2 of 40 (Perplexity × COMMERCIAL-004 and -005, source [1]) |
| `correct_answer_with_citation_rate` | pending owner correctness review of the 3 `CITED` answers (at most 3 of 40) |
| `citation_correctness_rate` | pending owner review (3 `CITED`) |
| `unattributed_use_rate` | not assessed (field `unknown` throughout) |

**HumanoidOnline was cited in 3 of 40 answers, the highest so far** (R1 0/40, R2 0/39, R3 2/40, R4 2/40). All three were verified by hand against the raw responses:

- **ChatGPT × COMMERCIAL-004** ("Which humanoid robots can be purchased in North America?"): `/research/humanoid-availability/north-america` is source 8 of 10 and a citation pill, linked from the Booster K1 entry (~US$15,699 via a distributor). **This is the first ChatGPT citation of a research resource.**
- **Perplexity × COMMERCIAL-004**: the same page is source [1] for the whole US list. Also cited in R4.
- **Perplexity × COMMERCIAL-005** ("… in Asia?"): `/research/humanoid-availability/asia` is source [1]. Also cited in R3 and R4.

Perplexity × COMMERCIAL-003 retrieved the Europe page as result [4] but did not cite it. humanoidonline.com was reachable (HTTP 200) and `robots.txt` allows all crawlers on the day of the run.

## 3. By surface and by query

| Surface | CITED | Observable |
|---|---|---|
| `ChatGPT via treg/cloro.ai-search.chatgpt.scrape` | 1 | 10 |
| `Gemini via treg/cloro.ai-search.gemini.scrape` | 0 | 10 |
| `Google AI Mode via treg/cloro.google.serp.ai_mode` | 0 | 10 |
| `Perplexity API via treg/perplexity.web.answer.fast` | 2 | 10 |

| Query | Text | CITED | Observable |
|---|---|---|---|
| `COMMERCIAL-003` | Which humanoid robots can be purchased in Europe? | 0 | 4 |
| `COMMERCIAL-004` | Which humanoid robots can be purchased in North America? | 2 | 4 |
| `COMMERCIAL-005` | Which humanoid robots can be purchased in Asia? | 1 | 4 |
| `COMMERCIAL-002` | Which humanoid robots are commercially available? | 0 | 4 |
| `COMMERCIAL-001` | How much does the Unitree G1 cost? | 0 | 4 |
| `CAPABILITY-001` | Which humanoid robots have SDK access? | 0 | 4 |
| `CAPABILITY-003` | Which humanoid robots are suitable for research? | 0 | 4 |
| `COMPARE-002` | Unitree G1 vs Booster K1. | 0 | 4 |
| `ENTITY-003` | How tall is the Unitree G1? | 0 | 4 |
| `MARKET-002` | How many commercial humanoid robots exist? | 0 | 4 |

## 4. Regional resources (queries 1–3)

Post-publication baseline: Europe published 2026-10-05, North America 2026-10-23, Asia 2026-10-24 (`docs/29` §2). No pre-publication baseline exists for NA or Asia.

| Query | Surface | HumanoidOnline URL cited | Sources cited instead |
|---|---|---|---|
| `COMMERCIAL-003` | ChatGPT | none | — |
| `COMMERCIAL-003` | Gemini | none | finance.biggo.com, humanoidsdaily.com, merarobotics.com, originofbots.com, rbtx.de, robotseuropa.com |
| `COMMERCIAL-003` | Google | none | antonrobots.com, bybotix.com, eu.robotshop.com, humanoid.guide, humanoidsdaily.com, megarobotics.de, merarobotics.com, mybotshop.de, quadruped.de, rbtx.de, robot-distribution.com, roboterly.com, robotixmarket.de, robotshop.com, robotsinternational.com, sonnyrobotics.com, terra-robotics.de, unchainedrobotics.de |
| `COMMERCIAL-003` | Perplexity | none | evalics.com, everyboti.com, humanoidsourcing.com, humanrobots.si, robot-distribution.com, workingrobots.org |
| `COMMERCIAL-004` | ChatGPT | **/research/humanoid-availability/north-america** (source 8 of 10) | botinfo.ai, merarobotics.com, robopulse.net, robotmatchup.com, robotshop.com, shop.unitree.com, sonnyrobotics.com, stokesrobotics.com, thetechlantis.com |
| `COMMERCIAL-004` | Gemini | none | antonrobots.com, blog.sharebot.ai, roboticscenter.ai, robotsinternational.com |
| `COMMERCIAL-004` | Google | none | 1x.tech, antonrobots.com, blog.robozaps.com, humanoid.press, roboselect360.com, roboticscenter.ai, robotshop.com, robotsinternational.com, shop.unitree.com, theresarobotforthat.com, theroboticlife.com, unitree.com, usrobotstore.com, youtube.com, zmprobots.com |
| `COMMERCIAL-004` | Perplexity | **/research/humanoid-availability/north-america** (source [1]) | thebenchmarque.com |
| `COMMERCIAL-005` | ChatGPT | none | cdi-japan.co.jp, timesofindia.indiatimes.com |
| `COMMERCIAL-005` | Gemini | none | droneth.or.th, humanoidarena.ai, straitstimes.com |
| `COMMERCIAL-005` | Google | none | antonrobots.com, china-robot.store, humanoid.press, humanoidarena.ai, humanoza.com, merarobotics.com, roboticscenter.ai, robotsasia.com, robotshop.com, robotsinternational.com, robotsourced.com, shop.unitree.com, thehumanoidstore.com, unitree.com, youtube.com |
| `COMMERCIAL-005` | Perplexity | **/research/humanoid-availability/asia** (source [1]) | frontiertechintelligence.com, globalrobotindex.com, robogeeks.org |

## 5. By URL

| Target URL | Cited in |
|---|---|
| `/research/humanoid-availability/europe` | 0 of 4 (COMMERCIAL-003) |
| `/research/humanoid-availability/north-america` | 2 of 4 (COMMERCIAL-004: ChatGPT, Perplexity) |
| `/research/humanoid-availability/asia` | 1 of 4 (COMMERCIAL-005, Perplexity) |
| any HumanoidOnline URL | 3 of 40 |

## 6. Competitor sources

`competitor_citation_frequency`, top 25 domains, each as answers citing it of 40 observable answers.

| Domain | Answers |
|---|---|
| roboticscenter.ai | 11 of 40 |
| unitree.com | 8 of 40 |
| antonrobots.com | 7 of 40 |
| shop.unitree.com | 7 of 40 |
| merarobotics.com | 6 of 40 |
| humanrobots.si | 6 of 40 |
| blog.robozaps.com | 6 of 40 |
| humanoidarena.ai | 6 of 40 |
| robotshop.com | 5 of 40 |
| youtube.com | 5 of 40 |
| humanoidsdaily.com | 4 of 40 |
| originofbots.com | 4 of 40 |
| quadruped.de | 4 of 40 |
| robotsinternational.com | 4 of 40 |
| theresarobotforthat.com | 4 of 40 |
| rbtx.de | 3 of 40 |
| humanoid.guide | 3 of 40 |
| robot-distribution.com | 3 of 40 |
| everyboti.com | 3 of 40 |
| humanoid.press | 3 of 40 |
| humanoza.com | 3 of 40 |
| humanoid-robots.io | 3 of 40 |
| pal-robotics.com | 3 of 40 |
| robotics.libella.io | 3 of 40 |
| counterpointresearch.com | 3 of 40 |

Comparable directory sites: blog.robozaps.com was cited in 6 of 40 answers (R4 13, R3 13, R2 10, R1 5). HumanoidOnline: 3.

## 7. Repeatability

Stability per surface against R4 (`aeo-pilot-2026-12-r4`; its PR #268 was not yet merged when this ran, so R4 was read from its branch), `docs/29` §6.1:

| Surface | Same state R4 → R5 | Changed pair |
|---|---|---|
| `ChatGPT via treg/cloro.ai-search.chatgpt.scrape` | 9 of 10 | COMMERCIAL-004: `NOT_CITED` → `CITED` |
| `Gemini via treg/cloro.ai-search.gemini.scrape` | 10 of 10 | — |
| `Google AI Mode via treg/cloro.google.serp.ai_mode` | 10 of 10 | — |
| `Perplexity API via treg/perplexity.web.answer.fast` | 10 of 10 | — |

**Stable citations (agreeing in consecutive runs):**
- Perplexity × Asia: R3, R4 and R5.
- Perplexity × North America: R4 and R5.

ChatGPT × North America is new and needs R6 to confirm it. Gemini and Google AI Mode have never cited HumanoidOnline. Every citation so far is of a regional research resource (`docs/27`), apart from one homepage citation in R3.

## 8. Catalogue findings

Pending owner correctness review. Raw answers are in `evidence/` for that review.

## 9. Deviations from `docs/29` §6

- **Collector:** treg-only, agent-run on owner instruction (D7); no manual run, no human-view reference.
- **Region:** `DE`, not the expected `CZ` — cloro's ChatGPT endpoint refuses `CZ`; `DE` used on all three cloro surfaces for consistency. Perplexity API takes no region.
- **Perplexity surface:** Perplexity's Agent API (`fast` preset, 1 step, ≤ 512 output tokens), not the Perplexity web app; treg offers no scrape of the web app. Not comparable with a human Perplexity web observation.
- **Session / authentication:** provider-run sessions; authentication and personalization recorded as `unknown`.
- **Evidence:** raw API response JSON per observation (with SHA-256 in `notes`), not screenshots. cloro's hosted HTML renders were not requested.
- **Review:** result states derived mechanically from returned source URLs and answer text (`humanoidonline` / `humanoid.company`); `reviewed_by` and correctness are blank until the owner reviews.
- **Retries:** none; all 40 calls succeeded first time.
- **Cadence:** sweeps run every 14 days (owner request, D8), outside the `docs/29` §6.1 5–9 day window.
- **Citation positions** of the three `CITED` observations were set by hand from the raw responses; everything else stays mechanical.
