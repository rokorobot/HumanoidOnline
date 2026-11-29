# AI Visibility Baseline — aeo-pilot-2026-11-r3 (R3)

Internal measurement record under `docs/24` as amended by `docs/29` (incl. D7). Makes no external claim.

## 1. Disclosure

| Item | Value |
|---|---|
| Window | 2026-11-29T07:15:25+00:00 → 2026-11-29T07:18:21+00:00 (UTC) |
| Registry | v2 (10 queries, `docs/29` §5) |
| Collection | treg-only (owner decision D7, 2026-10-31); no manual reference run |
| Surfaces included | `ChatGPT via treg/cloro.ai-search.chatgpt.scrape`<br>`Gemini via treg/cloro.ai-search.gemini.scrape`<br>`Google AI Mode via treg/cloro.google.serp.ai_mode`<br>`Perplexity API via treg/perplexity.web.answer.fast` |
| Surfaces excluded | ChatGPT / Gemini / Perplexity / Google AI Mode consumer UIs as seen by a human (no manual run, D7); Microsoft Copilot; Google AI Overviews (`docs/29` §4) |
| Region / language | `DE` / `en` for the three cloro surfaces; Perplexity API has no region parameter |
| Reviewer | Pending — owner (D5). Result states derived mechanically; correctness not yet scored |
| Observations | 40 — NOT_CITED 38, CITED 2 |
| Observability coverage | 40 of 40 observable |
| Spend | ≈ $0.10 this run; ≈ $0.29 cumulative across R1–R3, of the owner's $10 sweep cap (D8) |

## 2. Headline

| Metric | Value |
|---|---|
| `citation_rate` | 2 of 40 |
| `linked_source_rate` | 2 of 40 |
| `first_source_rate` | 1 of 40 (Perplexity × COMMERCIAL-005: source [1]) |
| `correct_answer_with_citation_rate` | pending owner correctness review of the 2 `CITED` answers (at most 2 of 40) |
| `citation_correctness_rate` | pending owner review (2 `CITED`) |
| `unattributed_use_rate` | not assessed (field `unknown` throughout) |

**First citations: HumanoidOnline was cited in 2 of 40 answers** (0 of 40 in R1, 0 of 39 in R2):

- **Perplexity × COMMERCIAL-005** ("Which humanoid robots can be purchased in Asia?"): `/research/humanoid-availability/asia` is source [1], cited for the Unitree R1/G1 purchase-offer bullet.
- **ChatGPT × MARKET-002** ("How many commercial humanoid robots exist?"): `humanoidonline.com/` is a citation pill (4 of 10) on "19 models listed as currently commercially obtainable in a more restrictive November 2026 market tracker". That matches the homepage figure "19 humanoids obtainable now".

Both were verified by hand against the raw responses. A third answer (Perplexity × CAPABILITY-003) retrieved `/use-cases/research-education` as search result [5] but did not cite it, so it is correctly `NOT_CITED`. humanoidonline.com was reachable (HTTP 200) and `robots.txt` allows all crawlers on the day of the run.

## 3. By surface and by query

| Surface | CITED | Observable |
|---|---|---|
| `ChatGPT via treg/cloro.ai-search.chatgpt.scrape` | 1 | 10 |
| `Gemini via treg/cloro.ai-search.gemini.scrape` | 0 | 10 |
| `Google AI Mode via treg/cloro.google.serp.ai_mode` | 0 | 10 |
| `Perplexity API via treg/perplexity.web.answer.fast` | 1 | 10 |

| Query | Text | CITED | Observable |
|---|---|---|---|
| `COMMERCIAL-003` | Which humanoid robots can be purchased in Europe? | 0 | 4 |
| `COMMERCIAL-004` | Which humanoid robots can be purchased in North America? | 0 | 4 |
| `COMMERCIAL-005` | Which humanoid robots can be purchased in Asia? | 1 | 4 |
| `COMMERCIAL-002` | Which humanoid robots are commercially available? | 0 | 4 |
| `COMMERCIAL-001` | How much does the Unitree G1 cost? | 0 | 4 |
| `CAPABILITY-001` | Which humanoid robots have SDK access? | 0 | 4 |
| `CAPABILITY-003` | Which humanoid robots are suitable for research? | 0 | 4 |
| `COMPARE-002` | Unitree G1 vs Booster K1. | 0 | 4 |
| `ENTITY-003` | How tall is the Unitree G1? | 0 | 4 |
| `MARKET-002` | How many commercial humanoid robots exist? | 1 | 4 |

## 4. Regional resources (queries 1–3)

Post-publication baseline: Europe published 2026-10-05, North America 2026-10-23, Asia 2026-10-24 (`docs/29` §2). No pre-publication baseline exists for NA or Asia.

| Query | Surface | HumanoidOnline URL cited | Sources cited instead |
|---|---|---|---|
| `COMMERCIAL-003` | ChatGPT | none | 3logic.ru, agibot.com, antarum.ai, core77.com, eu.robotshop.com, funduinoshop.com, generationrobots.com, humanrobots.si, mybotshop.de, reichelt.de, roboter-zentrale.de, roboterradar.de, robotique-store.com, shop.deltarobots.com, sitebots.org, terra-robotics.com, thehumanoid.report, umotion.ai, unitree.com |
| `COMMERCIAL-003` | Gemini | none | rbtx.de, unchainedrobotics.de |
| `COMMERCIAL-003` | Google | none | antonrobots.com, blog.robozaps.com, eu.robotshop.com, evolt.eu, generationrobots.com, humanoidsdaily.com, linkedin.com, mediamarkt.de, merarobotics.com, originofbots.com, posevo.de, quadruped.de, rbtx.de, robotharbour.com, robotseuropa.com |
| `COMMERCIAL-003` | Perplexity | none | robot-distribution.com, robotharbour.com, thehumanoid.report |
| `COMMERCIAL-004` | ChatGPT | none | 1x.tech, asiasatellite.co, bestrobotscompared.com, booster.tech, botinfo.ai, botsales.com, ca.robotshop.com, engineai.com.cn, feather.dev, humanoid.press, infoaday.com, mt.co.kr, myrobotforlife.com, novaverum.com, offbrandhuman.com, order.feather.dev, originofbots.com, robohousehold.com, robostore.com, roboticaguide.com, robotmatchup.com, robotsguide.com, shop.unitree.com, speedydrone.ca, store.agibot.com, thehumanoid.report, theroboticlife.com, time.com, tuoitre.vn, unitree.com |
| `COMMERCIAL-004` | Gemini | none | blog.robozaps.com, globaldronehq.com, theresarobotforthat.com, zmprobots.com |
| `COMMERCIAL-004` | Google | none | blog.robozaps.com, facebook.com, instagram.com, roboticscenter.ai, robotshop.com, robotsinternational.com, shop.unitree.com, theconversation.com, youtube.com, zmprobots.com |
| `COMMERCIAL-004` | Perplexity | none | myrobotforlife.com, physicalailab.io, robotmatchup.com, thehumanoid.report, themodelpress.com |
| `COMMERCIAL-005` | ChatGPT | none | agibot.com, aiman.world, asiasatellite.co, biorobot.ai, botland.store, botsales.com, en.noetixrobotics.com, engineai.com.cn, everyhumanoid.com, humanoid.observer, humanoidvs.com, humanrobots.si, jp.robotshop.com, ko.leobotics.com, rbtx.com, roboticstoday.com, robotsj.cn, thehumanoid.report |
| `COMMERCIAL-005` | Gemini | none | humanoidarena.ai, roboticscenter.ai, robotsasia.com |
| `COMMERCIAL-005` | Google | none | asia.nikkei.com, blog.robozaps.com, humanoidsdaily.com, robotsasia.com, robotsinternational.com, shop.unitree.com, straitstimes.com, theresarobotforthat.com, youtube.com |
| `COMMERCIAL-005` | Perplexity | **/research/humanoid-availability/asia** (source [1]) | theresarobotforthat.com |

## 5. By URL

| Target URL | Cited in |
|---|---|
| `/research/humanoid-availability/europe` | 0 of 4 (COMMERCIAL-003) |
| `/research/humanoid-availability/north-america` | 0 of 4 (COMMERCIAL-004) |
| `/research/humanoid-availability/asia` | 1 of 4 (COMMERCIAL-005, Perplexity) |
| `/` (homepage) | 1 of 40 (MARKET-002, ChatGPT) |
| any HumanoidOnline URL | 2 of 40 |

## 6. Competitor sources

`competitor_citation_frequency`, top 25 domains, each as answers citing it of 40 observable answers.

| Domain | Answers |
|---|---|
| blog.robozaps.com | 13 of 40 |
| roboticscenter.ai | 9 of 40 |
| unitree.com | 8 of 40 |
| youtube.com | 8 of 40 |
| theresarobotforthat.com | 7 of 40 |
| thehumanoid.report | 6 of 40 |
| shop.unitree.com | 6 of 40 |
| generationrobots.com | 5 of 40 |
| humanrobots.si | 5 of 40 |
| quadruped.de | 5 of 40 |
| agibot.com | 4 of 40 |
| eu.robotshop.com | 4 of 40 |
| originofbots.com | 4 of 40 |
| github.com | 4 of 40 |
| m.joybuy.de | 4 of 40 |
| humanoidversus.com | 4 of 40 |
| core77.com | 3 of 40 |
| rbtx.de | 3 of 40 |
| humanoidsdaily.com | 3 of 40 |
| merarobotics.com | 3 of 40 |
| asiasatellite.co | 3 of 40 |
| robostore.com | 3 of 40 |
| robotmatchup.com | 3 of 40 |
| robotsguide.com | 3 of 40 |
| speedydrone.ca | 3 of 40 |

Comparable directory sites: blog.robozaps.com was cited in 13 of 40 answers (5 in R1, 10 in R2). HumanoidOnline is now cited in 2.

## 7. Repeatability

Stability per surface against R2 (`aeo-pilot-2026-11-r2`), `docs/29` §6.1: pairs with the same result state in both runs, of pairs observable in both.

| Surface | Same state R2 → R3 | Excluded pairs |
|---|---|---|
| `ChatGPT via treg/cloro.ai-search.chatgpt.scrape` | 8 of 9 | 1 (COMMERCIAL-003: R2 `ENGINE_ERROR`) |
| `Gemini via treg/cloro.ai-search.gemini.scrape` | 10 of 10 | 0 |
| `Google AI Mode via treg/cloro.google.serp.ai_mode` | 10 of 10 | 0 |
| `Perplexity API via treg/perplexity.web.answer.fast` | 9 of 10 | 0 |

The two changed pairs are the two new `CITED` observations (ChatGPT × MARKET-002 and Perplexity × COMMERCIAL-005, both `NOT_CITED` → `CITED`). Under §6.1 a finding is stable only when consecutive runs agree, so **these citations are not yet stable**. R4 will show whether they hold.

## 8. Catalogue findings

Pending owner correctness review. Raw answers are in `evidence/` for that review.

- **Governance note (not a catalogue change):** `docs/29` §5 says query 10 (MARKET-002) "records what engines answer; HumanoidOnline publishes no count of its own". ChatGPT is now citing the homepage's own "19 humanoids obtainable now" figure for it. That figure is an obtainability count, not a market-size claim, but the owner should confirm it sits within the `docs/24` §11 aggregate firewall.

## 9. Deviations from `docs/29` §6

- **Collector:** treg-only, agent-run on owner instruction (D7); no manual run, no human-view reference.
- **Region:** `DE`, not the expected `CZ` — cloro's ChatGPT endpoint refuses `CZ`; `DE` used on all three cloro surfaces for consistency. Perplexity API takes no region.
- **Perplexity surface:** Perplexity's Agent API (`fast` preset, 1 step, ≤ 512 output tokens), not the Perplexity web app; treg offers no scrape of the web app. Not comparable with a human Perplexity web observation.
- **Session / authentication:** provider-run sessions; authentication and personalization recorded as `unknown`.
- **Evidence:** raw API response JSON per observation (with SHA-256 in `notes`), not screenshots. cloro's hosted HTML renders were not requested.
- **Review:** result states derived mechanically from returned source URLs and answer text (`humanoidonline` / `humanoid.company`); `reviewed_by` and correctness are blank until the owner reviews.
- **Retries:** none; all 40 calls succeeded first time.
- **Cadence:** sweeps run every 14 days (owner request, D8), outside the `docs/29` §6.1 5–9 day window.
- **Citation positions** of the two `CITED` observations were set by hand from the raw responses; everything else stays mechanical.
