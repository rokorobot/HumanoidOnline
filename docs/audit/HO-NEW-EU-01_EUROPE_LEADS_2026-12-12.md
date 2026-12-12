# HO-NEW-EU-01: European humanoid leads into identity drafts

**Date:** 2026-12-12 · **Authority:** standing work order `HO-DATA-STANDING 2026-10-22` (DR-D1 §1) · **Lead source:** @techniahqrobot "41 humanoid robot companies in Europe" infographic (X, Dec 2026). The infographic is used **as a lead only**. It is not the source for any field.
**Status:** identity drafts only. Nothing is imported, published, or added to `robots/` or `manufacturers.json`. Every promotion is an owner decision.

## 1. Result

41 leads. 6 were already in the catalogue: 1X NEO, Engineered Arts Ameca, NEURA 4NE1, PAL TALOS, Clone Protoclone and NAO6 (`softbank-nao`, see §3). The remaining 35 leads gave:

- **28 identity drafts** in `db/catalogue/identity_drafts/`. Some leads produced more than one draft: HMND 01 has two maker pages (wheeled and bipedal), and Oversonic has 3 RoBee models.
- **25 leads drafted, 10 held, no draft:** navel, Prosper Alfie, TeknTrash ALPHA, Touchlab Välkky, UMA Northstar, Hexagon AEON, Generative Bionics GENE.01, Anigon FA-L, Prometheus, AIDOL. Reasons are in §4. Synthia 1 was not drafted; only the Synthia 2 concept was.

Draft rules:
- Specs are recorded only when the maker's page states them verbatim. Everything else is `null`.
- `commercial_status` is `null` in every draft. The proposed status and its quote are in the reports below.
- All drafts pass the template shape check: same keys as `aimoga-mobo.json`, `is_published: false`, empty evidence and offer arrays, and an `official_url`.
- Orchestrator spot-check: the HMND 01 Alpha Wheeled values (300 kg, 220 cm, 29 DoF, 4 hr, 15 kg) and the Agile ONE `data-counter-value` values (174 cm, 69 kg, 2.0 m/s, 20 kg) were re-read against the raw maker HTML and match.

## 2. Owner decisions needed

1. **Scope.** Many drafts are wheeled, torso-only, tabletop or toy-class robots: Robody, iggyRob, Workerbot9, PLEXA One, RH5 Manus, WORKMATE, HMND 01 Wheeled, KR1, Marty V2, Reachy 2, Mirokaï, AIR01, DXTR, Theo, RoBee R/M/F, QTrobot. Decide which fit humanoid scope (docs/16 §17.1) before promotion.
2. **Status.** Set `commercial_status` per draft from the proposed quotes.
3. **Manufacturers.** None of the new makers exist in `manufacturers.json`. Promotion needs manufacturer profiles. Open naming questions:
   - Devanthro → Plim Robotics rebrand.
   - Kinisi → Bear Robotics acquisition (announced, close not confirmed).
   - Pollen Robotics: the maker's own site says "Part of Hugging Face".
4. **Sber Green 2.0** (Russia): a listing-policy or sanctions call.
5. **Variants not split:** Agile ONE S/SN, Iggy Rob Industrial/Home, uMe Uno/Duo/Trio, Workerbot9 application variants.
6. **Conflicts kept, not resolved:**
   - uMe: "can be ordered now" vs. "technological prototype" on the CES page.
   - iggyRob: payload figures disagree across igus pages.
   - fruitcore: 16 vs. 17 axes.

## 3. NAO6 attribution (existing record; nothing edited)

`softbank-nao.json` points to `softbank-robotics`. First-party: since 2025-08-28 Maxtronics Robotics SAS (Issy-les-Moulineaux) has made and sold NAO6. `aldebaran.com` redirects to `maxtronics.com`. Decision: add a `maxtronics` manufacturer and re-point NAO6, or keep SoftBank as the originator. `softbank-pepper` may have the same question. Details are in the group B report.

## 4. Worker reports (verbatim; per-lead quotes and every URL fetched)

## Group A report (HO-NEW 2026-12-12, standing order HO-DATA-STANDING 2026-10-22)

Result: 11 drafted, 1 held (navel), 0 rejected. `check.py` prints OK for all 11 and exits 0. `git status --short` shows only new identity_drafts files (mine plus other workers').
Every spec below is from the maker's own page. Spec values were read from the page; none came from the infographic.

| Company | Robot | Outcome | official_url | Specs captured | Proposed commercial_status (verbatim quote, URL) | Scope question |
|---|---|---|---|---|---|---|
| Agile Robots | Agile ONE | DRAFTED `agile-robots-agile-one` | https://www.agile-robots.com/en/products/humanoid-robots/agile-one/ | height_cm=174, weight_kg=69, walk_speed_ms=2.0, payload_kg=20 (page: "powerful payload", not per arm or total), has_manipulation=true, has_vision=true | None stated. Page is a product page with no availability, price or deployment. Suggest UNKNOWN. | None (full-size). Sibling models Agile ONE S (140 cm, 40 kg, 31 DoF, 3 kg per arm) and ONE SN (140 cm, 43 kg) are on separate maker pages; not drafted. |
| Devanthro | Robody | DRAFTED `devanthro-robody` | https://www.devanthro.com/technology/ | height_cm=165 (1.65 m), weight_kg=60, runtime_minutes=360 (6h), payload_kg=1.5 (per arm), hand_type="2-finger gripper", ros_support=true, has_teleoperation=true, has_vision=true | LIMITED_COMMERCIAL or PILOT. "In private homes since early 2024" and "We deploy humanoid robots today using human-in-the-loop telepresence" (https://www.devanthro.com/ , /technology/). No price or order terms. | Wheeled ("Differential drive"), two arms, 2-finger gripper, telepresence/care. Maker site shows banner "Devanthro is now Plim Robotics!" linking to plim.com (rename not confirmed on a spec page). |
| igus | Iggy Rob (page name: iggyRob) | DRAFTED `igus-iggy-rob` | https://www.igus.eu/product/22702 | weight_kg=101, reach_cm=66.4 (664 mm), runtime_minutes=480 (up to 8 h), degrees_of_freedom=16 (press release), ros_support=true, has_manipulation=true, has_vision=true. payload_kg left null: igus pages disagree (1.5 kg component, 2 kg per arm, 2.5 kg each, AMR 100 kg). | COMMERCIAL. "Ready to ship from 24 hours", Part No. 0-LCA-IROB (https://www.igus.eu/product/0-LCA-IROB?artnr=0-LCA-IROB); press release: "the Iggy Rob Home starting at €55,000" (https://press.igus.eu/humanoid-robotics-from-germany-igus-launches-new-service-robot/). | Legless, AMR base (ReBeLMove Pro) with two cobot arms. Industrial (2025) and Home (June 2026) variants exist; one record drafted. |
| United Robotics Group | uMe | DRAFTED `united-robotics-group-ume` | https://unitedrobotics.group/en/robots/ume | height_cm=120 (1,200 mm), runtime_minutes=360 ("up to approx. 6 hours"), degrees_of_freedom=23, ros_support=true, has_api=true, has_vision=true, has_language_ui=true, has_teleoperation=true. weight null ("from 30 kg depending on configuration"). | COMMERCIAL (maker says so). "uMe can be ordered now. Delivery within approximately 8 weeks." (same URL). Conflict: CES page says "a technological prototype with selected core functions" (https://unitedrobotics.group/en/news-events-press/events/united-robotics-group-at-ces-2026). | 1.2 m education/research/care humanoid; variants Uno, Duo (gripper), Trio (LiDAR). Infographic domain united-robotics-group.com did not respond; maker site is unitedrobotics.group. |
| fruitcore robotics | PLEXA One | DRAFTED `fruitcore-robotics-plexa-one` | https://www.fruitcore-robotics.com/en/industrial-humanoid-platform | payload_kg=7 ("up to 7 kg per robot arm", press release). DoF null: pages say 16 and 17 axes. | ANNOUNCED or PILOT. "PLEXA One is now available for planning in initial customer projects." and "will be available in its first configurations for industrial applications later this year" (https://www.fruitcore-robotics.com/en/horstblog-news/industrial-humanoid-platform, May 5, 2026). | Modular industrial arm platform (single/dual arm, stationary or mobile), not a legged humanoid; three configurations. Is it a humanoid for the catalogue? |
| Vesoma | Vesoma 1 | DRAFTED `vesoma-vesoma-1` | https://vesoma.com/ | none (no spec on site) | DEVELOPMENT. "Vesoma 1 - design visualisation. Under development. Our alpha robots are already in the lab." (https://vesoma.com/) | Unreleased; nothing to compare. |
| Pink Robotics | P0 | DRAFTED `pink-robotics-p0` | https://www.pink-robotics.com/ | height_cm=175 (1,75m), weight_kg=82, degrees_of_freedom=32, payload_kg=8 (page does not say per arm or total) | None stated. Suggest UNKNOWN. | One-page site; maturity unknown. |
| isento robotics | pib.Pro | DRAFTED `isento-robotics-pib-pro` | https://isento-robotics.com/en/ | none | ANNOUNCED. "All media are AI-generated concept studies and show a design vision of pib.Pro that does not yet exist physically." and "Become a pilot customer for pib.Pro." (https://isento-robotics.com/en/) | Concept only, does not yet exist physically. Classic pib (pib.rocks) is a separate project, not drafted. |
| navel robotics | navel | **HELD** (no draft) | https://navelrobotics.com/en/ | (for owner decision: 72 cm tall, 8 kg in tech table; "Weighs 8.5 kg and is 75 cm tall" in text; 2 drive motors, 2 shoulder servos; "pre-series model", buy or lease, delivery 10-14 weeks) | n/a | The maker calls it "the social robot" with "an abstracted human-like figure", never "humanoid". It is a small wheeled-drive social robot. I would reject; draft on request. |
| pi4 Robotics | Workerbot9 | DRAFTED `pi4-robotics-workerbot9` | https://pi4.de/product-wb9_research.html | height_cm=166.2 (1662 mm), has_vision=true, has_teleoperation=true, has_language_ui=true. Weight page says "/ kg", null. | COMMERCIAL. "Buy" and "Rent" buttons on the product pages (no price). | Wheeled mobile platform, torso display, arm optional; maker lists "Humanoid appearance". Nine variants (Care-Home, Care-Hospital, Concierge, Security, Waiter, Customer-Service, Research, Baggage-Service, Care-Home PT) share the same stated dimensions. |
| DFKI GmbH | RH5 Manus | DRAFTED `dfki-rh5-manus` | https://robotik.dfki-bremen.de/en/research/robot-systems/rh5-manus/ | weight_kg=36 (excluding platform, with two 4-finger grippers), hand_type="optional 2-, 3- and 4-finger gripper, passive adaptive", has_vision=true | PROTOTYPE. "Humanoid robot as an assistance system in a human-optimized environment", developed in project TransFIT (same URL). No sale stated. | Research prototype, upper body on a platform (size "340 x 580 x 1870 mm (on platform)"); height not recorded. Separate model from RH5? |
| IONO Robotics | WORKMATE | DRAFTED `iono-robotics-workmate` | https://www.iono.tech/ | none (page gives "24/7", "20+ sensors", "Hybrid WALK + DRIVE", no numbers) | PILOT. "IONO Robotics is already working with industrial partners on pilot projects in Austria, Germany and Italy." (https://www.iono.tech/press/austrian-humanoid-robot-%E2%80%9Cworkmate%E2%80%9D-presented-publicly-for-the-first-time) | Hybrid walk+drive. Infographic domain ionorobotics.com is a GoDaddy for-sale page, not the maker's; the real site is iono.tech. |

### Manufacturer slugs proposed (none exist in manufacturers.json; file not edited)
agile-robots, devanthro, igus, united-robotics-group, fruitcore-robotics, vesoma, pink-robotics, isento-robotics, pi4-robotics, dfki, iono-robotics

### URLs fetched (one line per lead)
- Agile Robots: https://www.agile-robots.com/ ; /robots.txt ; /en/ ; /en/products/humanoid-robots/ ; /en/products/humanoid-robots/agile-one/ ; /agile-one-s/ ; /agile-one-sn/
- Devanthro: https://www.devanthro.com/ ; /robots.txt ; /technology/ ; /care/ ; (context only, not a source for specs) https://plim.com/ and https://plim.com/robots.txt (returned an HTML app shell, not a robots file)
- igus: https://www.igus.de/ ; https://www.igus.de/robots.txt ; https://www.igus.eu/product/22702 (redirects to /product/0-LCA-IROB?artnr=0-LCA-IROB) ; https://www.igus.com/robolink/humanoid-robots ; https://press.igus.eu/robots.txt ; https://press.igus.eu/humanoid-robotics-from-germany-igus-launches-new-service-robot/ ; https://www.igus.com/automation/news/humanoid-robot (menu text only, not used). The "Technical data" tab of the product page did not load in curl, so no table values were read.
- United Robotics Group: https://united-robotics-group.com/ (no response) ; https://unitedrobotics.group/robots.txt ; /en/robots/ume ; /en/robots/ume-uno ; /en/news-events-press/events/united-robotics-group-at-ces-2026
- fruitcore robotics: https://www.fruitcore-robotics.com/ ; /robots.txt ; /en/ ; /en/industrial-humanoid-platform ; /sitemap.xml ; /en/horstblog-news/industrial-humanoid-platform ; /en/industrial-humanoid-platform-configurator
- Vesoma: https://vesoma.com/ ; /robots.txt ; /approach (404) ; /news ; /news/feed.xml ; /news/introducing-vesoma. Accordion panels on the home page ("Humanoid, deliberately", "Limits of use") did not render in curl; their text was not read.
- Pink Robotics: https://www.pink-robotics.com/ ; /robots.txt
- isento robotics: https://isento-robotics.com/de/ ; /robots.txt ; /en/
- navel robotics: https://navelrobotics.com/ ; /robots.txt ; /en/ ; /en/social-robots/ ; /en/navel-empathic-roboter-for-care/ ; /en/developer/ ; https://doc.navelrobotics.com/ (HTTP 200, status only, not read)
- pi4 Robotics: https://pi4.de/ ; /robots.txt (404) ; /product-wb9_care-home.html ; /product-wb9_research.html ; /product-wb9_concierge.html
- DFKI: https://www.dfki.de/ (403, not used) ; https://robotik.dfki-bremen.de/robots.txt ; /en/research/robot-systems/rh5-manus/ ; /fileadmin/content/ric/research/robots/RH5/Systemblatt_RH5_eng.pdf (RH5 base robot sheet, not used for Manus values)
- IONO Robotics: https://ionorobotics.com/ (redirects to GoDaddy for-sale page) ; /lander ; /llms.txt ; /sitemap.xml ; https://iono.ai/ and a few guessed domains (no maker site) ; https://www.iono.tech/ ; /robots.txt ; /press/austrian-humanoid-robot-%E2%80%9Cworkmate%E2%80%9D-presented-publicly-for-the-first-time ; /technology and /vision (404)

Web searches (only to find maker domains/pages, not sources): "igus Iggy Rob humanoid robot", "United Robotics Group uMe humanoid robot", "DFKI ... RH5 Manus ...", "IONO Robotics WORKMATE ...".

## Group B report (HO-NEW 2026-12-12; lead = @techniahqrobot Europe infographic, lead only)

All research under `HO-DATA-STANDING 2026-10-22`. Pages fetched with curl on 2026-12-12 (generic browser UA; no login, no bot wall met).
`python3 -I /tmp/eu-leads/check.py` on all 7 slugs: OK, exit 0. Nothing was git-added, committed or pushed. `manufacturers.json` untouched.

Summary: 7 drafts written for 6 leads (HMND gives two), 4 leads HELD (Prosper, TeknTrash, Touchlab, UMA), 0 REJECTED.

### Per lead

| Company | Robot | Outcome | official_url | Specs captured | Proposed status + verbatim quote + URL | Scope question |
|---|---|---|---|---|---|---|
| Humanoid (SKL Robotics LTD) | HMND 01 Alpha (Wheeled) | DRAFTED `humanoid-hmnd-01-alpha-wheeled` (manufacturer_slug `humanoid`) | https://thehumanoid.ai/hmnd-01-alpha-wheeled/ | height_cm=220, weight_kg=300, payload_kg=15, runtime_minutes=240 (4 hr converted), mobility=WHEELED, degrees_of_freedom=29 | PILOT (proposal only). Wheeled page links the case study "HMND 01 Alpha goes to work: Humanoid completes automotive manufacturing logistics POC with SAP and Martur Fompak"; the same page's call to action is "Early Access" / "Request early access". https://thehumanoid.ai/hmnd-01-alpha-wheeled/ | Wheeled humanoid (omnidirectional base), not legged. |
| Humanoid (SKL Robotics LTD) | HMND 01 Alpha (Bipedal) | DRAFTED `humanoid-hmnd-01-alpha-bipedal` | https://thehumanoid.ai/hmnd-01-alpha-bipedal/ | height_cm=179, weight_kg=90, payload_kg=15, runtime_minutes=240 (4 hr converted), mobility=BIPEDAL, degrees_of_freedom=29 | PROTOTYPE or ANNOUNCED (proposal only). "HMND 01 Alpha Bipedal is autonomous, adaptive, and built for real-world impact. Developed in just five months ... it accelerates AI and R&D for home and service applications." Only an "Early Access" request is offered. https://thehumanoid.ai/hmnd-01-alpha-bipedal/ | None on form. Page frames it as an R&D platform. The maker splits the lead "HMND 01 Alpha" into two pages, so I drafted two; owner may merge or keep them separate. |
| Kinisi Robotics (being acquired by Bear Robotics) | KR1 | DRAFTED `kinisi-kr1` (manufacturer_slug `kinisi-robotics`; owner may prefer `bear-robotics`) | https://www.bearrobotics.ai/kinisi (kinisi.com 301-redirects here) | mobility=WHEELED only. Payload and reach are "To be confirmed at launch", so null. | PILOT (proposal only). "Recycling & materials sorting: Already sorting glass in live deployments"; specs "To be confirmed at launch"; "Contact sales". https://www.bearrobotics.ai/kinisi | Wheeled mobile manipulator that the maker calls a "wheeled humanoid". Also: the acquisition post (2026-06-22) said closing was "expected ... in the coming days"; closing is not confirmed on any page I read. The product page headline says "Kinisi"; "KR1" appears in the acquisition post. |
| Prosper Robotics | Alfie | HELD | n/a (no draft) | none | none | The only first-party page found says "Prosper is bringing Alfie, a robot whose purpose is to serve people, to Earth." It does not say humanoid, gives no specs, and has no product page. |
| TeknTrash Robotics | ALPHA | HELD | n/a | none | none | Maker site unreachable from this sandbox (see below). Press and wiki results say ALPHA is hardware from RealMan Robotics adapted by TeknTrash, so it may be a re-badged robot. That is unverified lead material, not a source. |
| Touchlab | Välkky | HELD | n/a | none | none | Maker page https://www.touchlab.io/avatar calls it "Touchlab Avatar: Välkky ... Välkky Avatar Robot ... Telerobot", "Now undergoing clinical trials within the healthcare system in Finland", with "Anthropomorphic and 2-finger gripper". The word "humanoid" does not appear on that page or on /technology. It is a telerobot, not stated to be a humanoid. No specs. If the owner wants it recorded anyway, I can write a draft with every spec null. |
| Robotical | Marty V2 | DRAFTED `robotical-marty-v2` (manufacturer_slug `robotical`) | https://robotical.io/product/marty-the-robot-v2/ | none (all null). The page gives no height, weight or DOF. "Up to 3 hours" battery not captured (it is an "up to" figure). | COMMERCIAL (proposal only). Shop page: "Marty the Robot V2 $449.00 ex VAT / Tax ... Add to cart". https://robotical.io/product/marty-the-robot-v2/ | Educational STEM coding robot (toy-class, "Designed for learners as young as 4"). The maker calls it "humanoid coding robot". Very small. |
| Wandercraft | Calvin-40 | DRAFTED `wandercraft-calvin-40` (manufacturer_slug `wandercraft`) | https://www.wandercraft.eu/calvin | none (all null). The page gives no height, weight, payload figure or DOF. | ANNOUNCED (proposal only). "First series delivery expected in H1 2027". Meta description: "Calvin-40 is our first humanoid robot, built on more than a decade of exoskeleton engineering." https://www.wandercraft.eu/calvin | None on form. Pre-series; no price. |
| Pollen Robotics | Reachy 2 | DRAFTED `pollen-reachy-2` (manufacturer_slug `pollen-robotics`) | https://pollen-robotics.com/reachy-2/ | has_manipulation=true, has_teleoperation=true, has_vision=true, has_sdk=true, ros_support=true. Not captured: height (136-166 cm range), weight ("Up to 50 kg"), payload (~3 kg per arm), DOF (7 per arm only), mobility (base is optional). | COMMERCIAL or unknown (owner call). The Reachy 2 page shows no price or order button. Home page: "10,000+ shipped worldwide", but that is not tied to Reachy 2, and the "Pre-order $399" is Reachy Mini. https://pollen-robotics.com/ | Bimanual upper-body robot on an optional omnidirectional wheeled base; research platform. Maker calls it "open-source humanoid robot". |
| Enchanted Tools | Mirokaï | DRAFTED `enchanted-tools-mirokai` (manufacturer_slug `enchanted-tools`) | https://enchanted.tools/robot/ | none (all null). No height, weight or DOF on the pages read. | LIMITED_COMMERCIAL or PILOT (owner call). "Buy Mirokaï", "Request a demo", reseller list; FAQ: "in 2026, for safety reasons, a robot handler should stay close to them ... Full autonomy will be available in Q1 2027". No price. https://enchanted.tools/buy-mirokai/ | The maker calls it a "social robot" and "robotic characters". Its only use of "humanoid" is on the About page: "We offer the unique opportunity of working on humanoid robots". Humanoid status and wheeled/legged are not stated on product pages. |
| UMA | Northstar | HELD | n/a | none | none | UMA's own site (https://uma.bot) does not mention Northstar. Its post dated 2026-12-11 says "Following the Machina Summit 2026, where we gave a first glimpse of our humanoid Astro V0". Press (not a source) reports the robot as "Northstar". I could not confirm on a first-party page that Northstar and Astro V0 are the same robot, so I did not draft either. If the owner accepts the match, an `uma-astro-v0` draft is possible (name per maker; all specs null). |

### Prosper and TeknTrash detail

- **Prosper:** `prosper-robotics.com`, `prosperrobotics.com`, `.ai`, `.io` and `.co.uk` variants do not resolve. `meetalfie.com` is a parked page. The one first-party site is https://prosper.org/ (also mirrored at https://prosper-site.onrender.com/), "Made in Hackney", and it has no product page (`/alfie`, `/about` and `/contact` return 404). The prosper.org domain was found through a wiki and a web search. I treat it as the maker's site because it names Alfie and Prosper together, but ownership is not independently proven.
- **TeknTrash:** `tekntrash.com` resolves to 85.233.160.215 but refuses connections on ports 80 and 443 from this sandbox ("Connection refused"). It is a network refusal, not a bot wall, and I did not try to bypass it. The Wayback archive is excluded by the standing order. Retrying later or from another network may work.

### URLs fetched (one line per lead)

- **Humanoid:** https://hmnd.ai/robots.txt (-> https://thehumanoid.ai/robots.txt: `Disallow:` empty) ; https://thehumanoid.ai/ ; https://thehumanoid.ai/sitemap_index.xml ; https://thehumanoid.ai/hmnd-01-alpha-wheeled/ ; https://thehumanoid.ai/hmnd-01-alpha-bipedal/ . Failed (no DNS/connection): https://humanoid.guru , https://www.hmnd.ai .
- **Kinisi:** https://kinisi.com/ and https://kinisi.com/robots.txt (both 301 to https://www.bearrobotics.ai/kinisi, so kinisi.com's own robots.txt is not served) ; https://www.bearrobotics.ai/robots.txt (Squarespace defaults; /kinisi allowed) ; https://www.bearrobotics.ai/kinisi ; https://www.bearrobotics.ai/sitemap.xml ; https://www.bearrobotics.ai/blog ; https://www.bearrobotics.ai/blog/bear-robotics-to-acquire-kinisi-robotics .
- **Prosper:** https://prosper-robotics.com/ and https://www.prosper-robotics.com/ (no DNS) ; https://prosperrobotics.com/ , https://www.prosperrobotics.com/ , https://prosperrobotics.ai/ , https://prosper-robotics.ai/ , https://prosper-robotics.co.uk/ , https://prosperrobotics.co.uk/ , https://prosperrobotics.io/ (all no connection) ; https://www.prosper.ai/ and https://prosper.ai/ (domain for sale) ; https://prosper.bot/ (domain-sale redirect) ; https://alfie.ai/ (403 domain-sale page) ; https://meetalfie.com/ (parked) ; https://prosper-site.onrender.com/ ; https://prosper.org/ , https://prosper.org/robots.txt (404), https://prosper.org/alfie , /about , /contact (404). Lead-finding only (never a source): aiwiki.ai/wiki/prosper_robotics/raw, web search results.
- **TeknTrash:** https://tekntrash.com/ , https://www.tekntrash.com/ , http://tekntrash.com/ , http://www.tekntrash.com/ , https://www.tekntrash.com/london.php , https://hololab.tekntrash.com/ , https://tekntrash.co.uk/ , https://tekntrashrobotics.com/ , https://www.tekntrashrobotics.com/ (all failed: connection refused or no DNS). Lead-finding only: aiwiki.ai/wiki/tekntrash/raw, web search results; https://www.sharpskips.co.uk/waste-humanoid (HTTP 200 reached for a connectivity check only; content not read or used).
- **Touchlab:** https://www.touchlab.io/ ; https://www.touchlab.io/robots.txt (`Allow: /`; PetalBot disallowed) ; https://www.touchlab.io/sitemap.xml ; https://www.touchlab.io/store-products-sitemap.xml , /blog-posts-sitemap.xml , /pages-sitemap.xml ; every page listed in blog-posts-sitemap and pages-sitemap was scanned for "Välkky" ; https://www.touchlab.io/avatar ; https://www.touchlab.io/technology .
- **Robotical:** https://robotical.io/ ; https://robotical.io/robots.txt ; https://robotical.io/sitemap.xml ; https://robotical.io/shop/ ; https://robotical.io/about/all-about-marty/ ; https://robotical.io/product/marty-the-robot-v2/ .
- **Wandercraft:** https://www.wandercraft.eu/ ; https://www.wandercraft.eu/robots.txt ; https://www.wandercraft.eu/sitemap.xml ; https://www.wandercraft.eu/calvin ; https://www.wandercraft.eu/articles/wandercraft-and-sapa-announce-deployment-partnership-in-industrial-manufacturing-cementing-europes-emerging-championship-in-the-humanoids-race ; https://www.wandercraft.eu/articles/how-human-should-a-humanoid-be-a-builders-perspective (neither article gave specs).
- **Pollen:** https://pollen-robotics.com/ ; https://pollen-robotics.com/robots.txt ; https://pollen-robotics.com/reachy-2/ ; https://pollen-robotics.com/about-us/ (via /about/) ; https://pollen-robotics.com/legal-notice/ .
- **Enchanted Tools:** https://enchanted.tools/ ; https://enchanted.tools/robots.txt ; https://enchanted.tools/robot/ ; https://enchanted.tools/buy-mirokai/ ; https://enchanted.tools/about ; https://enchanted.tools/characters .
- **UMA:** https://uma.ai/ (domain for sale) ; https://uma.company/ , https://umarobotics.com/ , https://uma.so/ (probed for ownership only; content not read or used) ; https://uma.bot/ ; https://uma.bot/robots.txt (404) ; https://uma.bot/sitemap-index.xml ; https://uma.bot/sitemap-0.xml ; https://uma.bot/tendon-driven-hands/ . The uma.bot domain was found through a TNW article link (lead only).
- **NAO (extra):** https://maxtronics.com/robots.txt (`Allow: /`) ; https://maxtronics.com/en/ ; https://maxtronics.com/en/nao6/ ; https://maxtronics.com/en/nao7/ ; https://maxtronics.com/en/company/ ; https://www.aldebaran.com/en and https://www.aldebaran.com/en/nao (both redirect to maxtronics.com) ; https://www.softbankrobotics.com/ ; https://us.softbankrobotics.com/nao (redirects to the SoftBank Robotics America home page, no NAO content).

### EXTRA 1: who makes NAO6 now (report only; nothing edited)

First-party answer: **Maxtronics Robotics SAS**, 11 rue Camille Desmoulins, 92130 Issy-les-Moulineaux, France (footer of https://maxtronics.com/en/nao6/ and https://maxtronics.com/en/company/). The infographic's "Maxtronics: NAO6 · Issy-les-Moulineaux" matches the maker's own address.

Verbatim, https://maxtronics.com/en/company/:
- "Maxtronics is a French company developing social humanoid robots to improve people's lives."
- "Maxtronics was established in France on August 28, 2025, to pursue the technological adventure of NAO, including product development, sales and customer support, and to shape its new generation NAO7."
- "In July 2025, Maxvision Technology Corporation acquired the core assets of the Aldebaran, formerly SoftBank Robotics Europe, the humanoid robotics pioneer founded in Paris in 2005."
- "Aldebaran ... created NAO ... with +20 000 units deployed worldwide, Pepper (+ 17 000), Plato (+3 000 ) and Romeo."

Verbatim, https://maxtronics.com/en/nao6/: "NAO is a proven humanoid robot designed to interact naturally with people in education, research, healthcare and elderly environments. Standing 58 cm tall with 25 degrees of freedom ..." plus "Get a quote". https://maxtronics.com/en/nao7/: "The next generation of the robot, NAO7, is currently under development. Its price and release date have not yet been announced."

aldebaran.com now redirects to maxtronics.com (HTTP redirect; https://www.aldebaran.com/en -> https://maxtronics.com/en/). softbankrobotics.com (Japan group) and us.softbankrobotics.com show no NAO page in what I read.

Assessment: **the attribution `manufacturer_slug: softbank-robotics` on `db/catalogue/robots/softbank-nao.json` looks out of date** for current NAO6 production and sales. Maxtronics is the first-party maker and seller from 2025-08-28, and it took over Aldebaran's core assets (formerly SoftBank Robotics Europe). The record's own summary already says "the current NAO6 page is published by Maxtronics", so the catalogue knows; the open issue is that `manufacturer_slug` still points to `softbank-robotics`, and `manufacturers.json` has no `maxtronics` entry (its `softbank-robotics` profile describes the Tokyo group). Owner decision needed: add a `maxtronics` manufacturer (possibly noting Aldebaran / SoftBank Robotics Europe as predecessor) and re-point NAO6, or keep SoftBank as the historical originator. Related, not checked: `softbank-pepper` may have the same question, since Maxtronics' story lists Pepper under Aldebaran.

### EXTRA 2: Pollen Robotics and Hugging Face

The maker's own pages confirm a Hugging Face link, but they state no ownership terms.
- https://pollen-robotics.com/ : nav banner "Pollen Robotics × Hugging Face"; footer "© 2026 Pollen Robotics · Open source under Apache 2.0 Part of Hugging Face"; links to https://huggingface.co/.
- https://pollen-robotics.com/reachy-2/ : same banner and footer ("Part of Hugging Face").
- https://pollen-robotics.com/legal-notice/ : "Site Publisher Pollen Robotics SAS 2 Place Jean Jaurès 33000 Bordeaux, France".
- https://pollen-robotics.com/about-us/ : "Pollen Robotics is based in the beautiful city of Bordeaux"; "2023 ... we secured our seed funding agreement for a sum of €2.4 million". It does not mention Hugging Face (the page text was searched for "Hugging" and "acqui").
So "Part of Hugging Face" is first-party text, but whether that is an acquisition, a majority stake or a partnership is not stated on any page read. The draft's specs_note records this, and the draft keeps `manufacturer_slug: pollen-robotics`.

### Files written

`db/catalogue/identity_drafts/`: `humanoid-hmnd-01-alpha-wheeled.json`, `humanoid-hmnd-01-alpha-bipedal.json`, `kinisi-kr1.json`, `robotical-marty-v2.json`, `wandercraft-calvin-40.json`, `pollen-reachy-2.json`, `enchanted-tools-mirokai.json`. Other workers' draft files also appear in `git status` and were not touched.

## Group C report (HO-NEW 2026-12-12)

10 drafts written, all pass `check.py` (exit 0). 4 leads HELD (Hexagon, Generative Bionics, Anigon, Prometheus), 1 REJECTED (AIDOL). No git add/commit/push done. All 10 drafts have `commercial_status: null`.

| Company | Robot | Outcome | official_url | Specs captured | Proposed status + verbatim quote + URL | Scope question |
|---|---|---|---|---|---|---|
| Hexagon Robotics | AEON | HELD | none | none | none | none |
| Embodied AI | AIR | DRAFTED `embodied-ai-air01` (name "AIR01") | https://embodiedai.ch/ | mobility=WHEELED; has_manipulation=true; has_teleoperation=true | ANNOUNCED. "Embodied AI will open orders for AIR after the unveiling." (press release PDF, 6 Nov 2026, linked from the maker's home page) | Wheeled torso, two arms, no legs. |
| Duatic | DXTR | DRAFTED `duatic-dxtr` | https://www.duatic.com/dxtr | reach_cm=99.0 (0.990 m per arm, converted); mobility=WHEELED; has_vision=true; has_manipulation=true; ros_support=true | Owner to set. Page has no status, price or order text, only "Contact us!". | Maker says "half-humanoid robot"; wheeled dual-arm manipulator. |
| Theseus Robotics | Theo | DRAFTED `theseus-theo` | https://theseus.bot/ | reach_cm=80.0 (0.8 m arms, converted); mobility=WHEELED; has_vision=true | PILOT, weak. "See Theo in Zürich and San Francisco" and "On the job. Zürich / San Francisco". Page has no "pilot" wording, so owner decides. | Wheeled two-armed grocery robot; no legs stated. |
| Anigon | FA-L | HELD (no draft) | none | none | none | none |
| Generative Bionics | GENE.01 | HELD | none | none | none | none |
| Oversonic Robotics | RoBee R | DRAFTED `oversonic-robee-r` | https://www.oversonicrobotics.com/robee-r/ | reach_cm=95; has_manipulation=true; has_vision=true | Owner to set. Page has no sale or deployment statement. | Humanoid upper body on a mobile base; no legs stated. |
| Oversonic Robotics | RoBee M | DRAFTED `oversonic-robee-m` | https://www.oversonicrobotics.com/robee-m/ | height_cm=180; weight_kg=150; reach_cm=70; mobility=WHEELED (8 mecanum wheels); has_vision=true | PILOT. "Clinical trials in Fondazione Santa Lucia" (same page; owner decides) | Table lists "Legs 6 + 6 DoF" and also "Wheels 8, mecanum". |
| Oversonic Robotics | RoBee F | DRAFTED `oversonic-robee-f` | https://www.oversonicrobotics.com/robee-f/ | height_cm=200; weight_kg=850; reach_cm=120; has_manipulation=true; has_vision=true | Owner to set. Page has no sale statement. | 850 kg intralogistics platform, base plus rear module; no legs stated. |
| Syntheva Robotics | Synthia | DRAFTED `syntheva-synthia-2` (name "Synthia 2", SNT-02F/02X, one record) | https://robotics.syntheva.no/products/synthia/ | degrees_of_freedom=36; has_manipulation=true; has_vision=true | ANNOUNCED (or LIMITED_COMMERCIAL if owner reads the waitlist and price as sale). "Ordering starts with the waitlist, and no payment is taken when you join." Maker labels Synthia 2 "2027 model concept". (https://robotics.syntheva.no/products/synthia/) | Companion robot; gen 2 shown as concept. Synthia 1 (SNT-01A, 24 DoF prototype) is not drafted. |
| Macco Robotics | Kime v5 | DRAFTED `macco-kime-v5` (name "Kime V5") | https://maccorobotics.com/ | none (all null) | Owner to set. Quote: "Deployed across 5 countries" (hero badge, same script). No per-robot sale text. | Bartender/kitchen/kiosk robots; the maker calls them humanoid; form not shown in text. The V5-to-bartender-card match is my reading. |
| Sber Robotics | Green 2.0 | DRAFTED `sber-green-2-0` | https://sber.ru/robocenter | none (all null) | ANNOUNCED. "Грин 2.0 — новый антропоморфный робот Сбера" and "Премьера / Роботы Сбера" (https://sber.ru/robocenter) | Russian maker (Sberbank). Owner decides on sanctions/policy. The 180 cm/75 kg/41 DoF figures belong to the first Green only and are not recorded. |
| AIDOL | AIDOL | HELD (wrong site found) | none | none | none | none |
| Prometheus Robotics | Prometheus | HELD | none | none | none | none |
| LuxAI | QTrobot | DRAFTED `luxai-qtrobot` | https://luxai.com/humanoid-social-robot-for-research-and-teaching/ | has_vision=true; has_sdk=true; ros_support=true | COMMERCIAL. "Purchase/Quote" buttons and a listed price (10.900,00€ RD-V3 i5) on the same page. | Tabletop autism-education and research robot with a "humanoid upper body". |

### Held / rejected reasons
- **Hexagon AEON: HELD.** hexagon.com returns a Cloudflare "Just a moment" challenge (HTTP 403) for `/`, `/robots.txt` and the product URLs I tried. I did not bypass it.
- **Generative Bionics GENE.01: HELD.** generativebionics.com redirects to gbionics.ai, which is behind the same kind of Cloudflare challenge. Its robots.txt loads (`Content-Signal: search=yes,ai-train=no`) but the pages do not.
- **Anigon FA-L: HELD.** anigon.ch/robots.txt disallows ClaudeBot, Claude-User, anthropic-ai and Claude-Web. Two pages were fetched before robots.txt was read; per orchestrator decision the disallow is binding, so nothing read there is recorded or used. Needs a human-sourced check.
- **AIDOL: HELD (worker proposed REJECTED; overridden).** aidol.ai is an AI video-agent / "digital human" software platform, which is likely a different entity from the Moscow humanoid robot named AIDOL. The robot maker's own site was not found. Needs another search.
- **Prometheus Robotics: HELD.** Two searches found no company by that name. Guessed domains (prometheusrobotics.com, .eu, .io, .ai, prometheus-robotics.hu/.eu/.io, prometheus.hu, prometheusrobot.com) did not resolve. No first-party site found.

### URLs fetched, per lead
- **Hexagon AEON:** https://hexagon.com/ ; https://hexagon.com/robots.txt ; https://hexagon.com/products/aeon ; https://hexagon.com/products/hexagon-aeon ; https://hexagon.com/company/divisions/robotics (all 403 challenge); https://www.hexagonrobotics.com (no connection).
- **Embodied AI:** https://embodiedai.ch/ ; https://embodiedai.ch/robots.txt ; https://embodiedai.ch/sitemap.xml ; https://cdn.prod.website-files.com/696e4d2b681829764d29ce1c/6aed7eac45a2f3ef02919537_2026%20Press%20Release%20-%20Embodied%20AI%20AIR%20Launch_v2%20LOOK%20AI.pdf
- **Duatic:** https://www.duatic.com/ ; https://www.duatic.com/robots.txt ; https://www.duatic.com/dxtr
- **Theseus:** https://theseus.bot/ ; https://theseus.bot/robots.txt ; https://theseus-robotics.com/ and /robots.txt (status check only; not used). Also theseusrobotics.com, which redirected to a domain-for-sale page (not used).
- **Anigon:** https://anigon.ch/ ; https://anigon.ch/robots.txt ; https://anigon.ch/robot-platform/ (see HELD note).
- **Generative Bionics:** https://generativebionics.com/ (redirect) ; https://gbionics.ai/ ; https://gbionics.ai/robots.txt
- **Oversonic:** https://www.oversonicrobotics.com/ ; /robots.txt ; /sitemap.xml ; /robee-r/ ; /robee-m/ ; /robee-f/ ; /healthcare/ (status check only). Also oversonic.it and oversonic.com (no connection).
- **Syntheva:** https://syntheva.no/ (404 page) ; https://syntheva.no/robots.txt ; https://robotics.syntheva.no/ ; https://robotics.syntheva.no/robots.txt ; https://robotics.syntheva.no/products/synthia/ ; https://robotics.syntheva.no/products/synthia/specs/
- **Macco:** https://maccorobotics.com/ ; https://maccorobotics.com/robots.txt (404) ; https://maccorobotics.com/sitemap.xml (404) ; https://maccorobotics.com/assets/index-mv20261209.js (the earlier guessed `index-4OTl_blJ.js` returned 404)
- **Sber:** https://sber.ru/robots.txt (404) ; https://sber.ru/robocenter ; https://sber.ru/robocenter/en ; https://sber.ru/robocenter/en/green ; https://sber.ru/robocenter/green
- **AIDOL:** https://aidol.ai/ ; https://aidol.ai/robots.txt ; https://aidol.ru/ (status check only)
- **Prometheus:** only the domain guesses listed above (no response).
- **LuxAI:** https://luxai.com/ ; https://luxai.com/robots.txt ; https://luxai.com/humanoid-social-robot-for-research-and-teaching/ ; https://luxai.com/assistive-tech-robot-for-special-needs-education/ ; https://luxai.com/robot-for-teaching-children-with-autism-at-home/

Search-engine queries (WebSearch) were used only to find maker sites for Syntheva, Oversonic, Theseus, Prometheus and Sber. Their results are not a source for any field.

Verify: `python3 -I /tmp/eu-leads/check.py` on the 10 slugs gave OK for all, exit 0. `git status --short` shows my 10 new files plus other workers' files, and nothing else.


## 5. Promotion record (owner approval 2026-12-12)

Owner instruction: "promote the ones with clear humanoid specs". The criterion applied: the maker calls the robot a humanoid, it has a full humanoid form (not torso-only, an arm platform, a tabletop robot or a toy), and the maker's page states core physical specs (height plus weight or DoF).

Moved to `robots/` **unpublished**, `commercial_status: UNKNOWN` (status proposals stay open for the owner), each with a HO-UC-01 assessment:

| Robot | Specs | Fits (all MEDIUM, commercial_readiness NULL) |
|---|---|---|
| `agile-robots-agile-one` | 174 cm, 69 kg, 20 kg payload, 2.0 m/s | manufacturing (primary), warehouse-logistics: maker names both |
| `humanoid-hmnd-01-alpha-bipedal` | 179 cm, 90 kg, 15 kg, 4 h, 29 DoF, bipedal | none; home and retail-service UNSUPPORTED_POSSIBILITY |
| `humanoid-hmnd-01-alpha-wheeled` | 220 cm, 300 kg, 15 kg, 4 h, 29 DoF, wheeled | manufacturing (primary): maker's own PoC page (SAP / Martur Fompak, 2026-03-30) |
| `pink-robotics-p0` | 175 cm, 82 kg, 8 kg, 32 DoF | none (no use stated) |
| `united-robotics-group-ume` | 120 cm, 23 DoF, 6 h | research-education (primary), healthcare-rehabilitation (no clinical claim) |

New manufacturer profiles, minimal and evidence-backed: `agile-robots`, `humanoid`, `pink-robotics`, `united-robotics-group`.

Left as drafts. These are wheeled, torso or arm platforms, desktop or toy-class, concept-only, or have no specs: Robody, iggyRob, Workerbot9, PLEXA One, RH5 Manus, WORKMATE, KR1, Marty V2, Reachy 2, Mirokaï, AIR01, DXTR, Theo, RoBee R/M/F, QTrobot, Synthia 2, Kime v5, Green 2.0, Vesoma 1, pib.Pro, Calvin-40.

Verification: a full `import_catalogue.py` into a scratch database (84 robots, 35 manufacturers), then `validate_catalogue.py` (G2 OK) and `readiness_check.py integrity` (PASS). The catalogue, use-case and manufacturer test files pass.
