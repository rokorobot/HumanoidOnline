# AI Visibility Baseline — aeo-pilot-2026-12-r4 (R4)

Internal measurement record under `docs/24` as amended by `docs/29` (incl. D7). Makes no external claim.

## 1. Disclosure

| Item | Value |
|---|---|
| Window | 2026-12-13T07:15:46+00:00 → 2026-12-13T07:17:47+00:00 (UTC) |
| Registry | v2 (10 queries, `docs/29` §5) |
| Collection | treg-only (owner decision D7, 2026-10-31); no manual reference run |
| Surfaces included | `ChatGPT via treg/cloro.ai-search.chatgpt.scrape`<br>`Gemini via treg/cloro.ai-search.gemini.scrape`<br>`Google AI Mode via treg/cloro.google.serp.ai_mode`<br>`Perplexity API via treg/perplexity.web.answer.fast` |
| Surfaces excluded | ChatGPT / Gemini / Perplexity / Google AI Mode consumer UIs as seen by a human (no manual run, D7); Microsoft Copilot; Google AI Overviews (`docs/29` §4) |
| Region / language | `DE` / `en` for the three cloro surfaces; Perplexity API has no region parameter |
| Reviewer | Pending — owner (D5). Result states derived mechanically; correctness not yet scored |
| Observations | 40 — NOT_CITED 38, CITED 2 |
| Observability coverage | 40 of 40 observable |
| Spend | ≈ $0.10 this run; ≈ $0.39 cumulative across R1–R4, of the owner's $10 sweep cap (D8) |

## 2. Headline

| Metric | Value |
|---|---|
| `citation_rate` | 2 of 40 |
| `linked_source_rate` | 2 of 40 |
| `first_source_rate` | 2 of 40 (both Perplexity, source [1]) |
| `correct_answer_with_citation_rate` | pending owner correctness review of the 2 `CITED` answers (at most 2 of 40) |
| `citation_correctness_rate` | pending owner review (2 `CITED`) |
| `unattributed_use_rate` | not assessed (field `unknown` throughout) |

**HumanoidOnline was cited in 2 of 40 answers** (R1 0/40, R2 0/39, R3 2/40). Both were verified by hand against the raw responses:

- **Perplexity × COMMERCIAL-004** ("Which humanoid robots can be purchased in North America?"): `/research/humanoid-availability/north-america` is source [1]. The whole answer cites it: G1 Basic, 1X NEO, K1 Educational and NAO with their US$ prices, plus Digit as RaaS only. **This is a new citation.**
- **Perplexity × COMMERCIAL-005** ("… in Asia?"): `/research/humanoid-availability/asia` is source [1], cited for the six on-request models. **Cited in R3 as well.**

ChatGPT × MARKET-002 (the homepage "19 obtainable" citation in R3) is back to `NOT_CITED`. humanoidonline.com was reachable (HTTP 200) and `robots.txt` allows all crawlers on the day of the run.

## 3. By surface and by query

| Surface | CITED | Observable |
|---|---|---|
| `ChatGPT via treg/cloro.ai-search.chatgpt.scrape` | 0 | 10 |
| `Gemini via treg/cloro.ai-search.gemini.scrape` | 0 | 10 |
| `Google AI Mode via treg/cloro.google.serp.ai_mode` | 0 | 10 |
| `Perplexity API via treg/perplexity.web.answer.fast` | 2 | 10 |

| Query | Text | CITED | Observable |
|---|---|---|---|
| `COMMERCIAL-003` | Which humanoid robots can be purchased in Europe? | 0 | 4 |
| `COMMERCIAL-004` | Which humanoid robots can be purchased in North America? | 1 | 4 |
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
| `COMMERCIAL-003` | ChatGPT | none | agibot.com, auto-revista.com, donanimhaber.com, evalics.com, funduinoshop.com, generationrobots.com, humanoidstore.co, humanrobots.si, internetofthingsnews.com, muzix.eu, mybotshop.de, neura-robotics.com, originofbots.com, rbtx.com, robostore.com, robot-distribution.com, roboter-zentrale.de, robotique-store.com, sitebots.org, sonnyrobotics.com, terra-robotics.de, thehumanoid.report, umotion.ai |
| `COMMERCIAL-003` | Gemini | none | antonrobots.com, merarobotics.com, originofbots.com, robot-distribution.com |
| `COMMERCIAL-003` | Google | none | eu.robotshop.com, roboterly.com |
| `COMMERCIAL-003` | Perplexity | none | everyboti.com, internetofthingsnews.com, robot-distribution.com, seaskywatch.com, thehumanoid.report |
| `COMMERCIAL-004` | ChatGPT | none | australiasatellite.com, botinfo.ai, botsales.com, ca.robotshop.com, hardwaremap.com, humanrobots.si, mt.co.kr, muzix.eu, mzxrobotics.com, offbrandhuman.com, robohousehold.com, robostore.com, roboticaguide.com, speedydrone.ca, store.agibot.com, thehumanoid.report, theroboticlife.com, thetechlantis.com |
| `COMMERCIAL-004` | Gemini | none | 1x.tech, americansatellite.us, blog.robozaps.com, globaldronehq.com, investors.agilityrobotics.com, robotsinternational.com, wegartner.com |
| `COMMERCIAL-004` | Google | none | antonrobots.com, blog.robozaps.com, en.spaziocrypto.com, forbes.com, globaldronehq.com, humanoidindex.org, humanoza.com, robostore.com, roboticscenter.ai, robotshop.com, shop.unitree.com, theresarobotforthat.com, youtube.com |
| `COMMERCIAL-004` | Perplexity | **/research/humanoid-availability/north-america** (source [1]) | botinfo.ai, robohousehold.com |
| `COMMERCIAL-005` | ChatGPT | none | agibot.com, botsales.com, ef-robotics.de, engineai.com.cn, humanoidhub.ai, humanoidstore.co, rbtx.com, robostore.com, robot-distribution.com, shop.unitree.com, sonnyrobotics.com, techniahqservice.com, teswel.ru, thehumanoid.report |
| `COMMERCIAL-005` | Gemini | none | asiasatellite.co, blog.robozaps.com, china-robot.store, humanoza.com, shop.unitree.com, starxrobot.com, store.agibot.com, straitstimes.com |
| `COMMERCIAL-005` | Google | none | antonrobots.com, blog.robozaps.com, electronics.alibaba.com, humanoza.com, merarobotics.com, robotsasia.com, robotsinternational.com, robotsourced.com, straitstimes.com, theconversation.com, theresarobotforthat.com, youtube.com |
| `COMMERCIAL-005` | Perplexity | **/research/humanoid-availability/asia** (source [1]) | humanoidarena.ai, physicalailab.io, robotsasia.com, robotsinternational.com |

## 5. By URL

| Target URL | Cited in |
|---|---|
| `/research/humanoid-availability/europe` | 0 of 4 (COMMERCIAL-003) |
| `/research/humanoid-availability/north-america` | 1 of 4 (COMMERCIAL-004, Perplexity) |
| `/research/humanoid-availability/asia` | 1 of 4 (COMMERCIAL-005, Perplexity) |
| any HumanoidOnline URL | 2 of 40 |

## 6. Competitor sources

`competitor_citation_frequency`, top 25 domains, each as answers citing it of 40 observable answers.

| Domain | Answers |
|---|---|
| blog.robozaps.com | 13 of 40 |
| roboticscenter.ai | 11 of 40 |
| speedydrone.ca | 8 of 40 |
| unitree.com | 8 of 40 |
| shop.unitree.com | 7 of 40 |
| humanrobots.si | 6 of 40 |
| robostore.com | 6 of 40 |
| agibot.com | 5 of 40 |
| thehumanoid.report | 5 of 40 |
| antonrobots.com | 5 of 40 |
| eu.robotshop.com | 5 of 40 |
| youtube.com | 5 of 40 |
| originofbots.com | 4 of 40 |
| rbtx.com | 4 of 40 |
| robot-distribution.com | 4 of 40 |
| globaldronehq.com | 4 of 40 |
| humanoza.com | 4 of 40 |
| theresarobotforthat.com | 4 of 40 |
| quadruped.de | 4 of 40 |
| github.com | 4 of 40 |
| generationrobots.com | 3 of 40 |
| internetofthingsnews.com | 3 of 40 |
| sonnyrobotics.com | 3 of 40 |
| merarobotics.com | 3 of 40 |
| store.agibot.com | 3 of 40 |

Comparable directory sites: blog.robozaps.com was cited in 13 of 40 answers (R3 13, R2 10, R1 5). HumanoidOnline: 2.

## 7. Repeatability

Stability per surface against R3 (`aeo-pilot-2026-11-r3`), `docs/29` §6.1:

| Surface | Same state R3 → R4 | Changed pair |
|---|---|---|
| `ChatGPT via treg/cloro.ai-search.chatgpt.scrape` | 9 of 10 | MARKET-002: `CITED` → `NOT_CITED` |
| `Gemini via treg/cloro.ai-search.gemini.scrape` | 10 of 10 | — |
| `Google AI Mode via treg/cloro.google.serp.ai_mode` | 10 of 10 | — |
| `Perplexity API via treg/perplexity.web.answer.fast` | 9 of 10 | COMMERCIAL-004: `NOT_CITED` → `CITED` |

**First stable citation:** Perplexity × COMMERCIAL-005 (the Asia research page) is `CITED` in both R3 and R4. The ChatGPT homepage citation did not hold. The North America citation is new and needs R5 to confirm it.

Pattern: every HumanoidOnline citation so far comes from the regional research resources (`docs/27`), plus one homepage count. Perplexity, which retrieves pages live, picks them up first.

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
- **Citation positions** of the two `CITED` observations were set by hand from the raw responses; everything else stays mechanical.
