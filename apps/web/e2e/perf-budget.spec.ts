/**
 * WS8.6 / R24 (Part B) — deterministic built-route budget.
 *
 * Complements the manifest-level bundle budget (scripts/perf-budget.mjs) by
 * exercising the ACTUAL built routes served against the fixed WS2B catalogue and
 * asserting reproducible, non-timing quantities:
 *   - the server-rendered document (HTML) byte size,
 *   - the number of route JS assets requested,
 *   - their total (decompressed) byte size.
 *
 * No CPU-time / LCP / timing thresholds — those are noisy in CI and belong to the
 * post-release field SLO (§11.1), not this release gate. Against a fixed
 * catalogue these byte/count measurements are deterministic.
 *
 * Budgets were measured from the baseline at `main @ 2b9cd53` with headroom
 * (~30% on the document, ~15% on JS weight; asset count baseline 6 → cap 8).
 */
import { expect, test, type Page } from "@playwright/test";

interface Budget {
  path: string;
  // baseline: home 47.0 catalogue 43.9 detail 68.1 compare 24.0 wizard 35.1 matches 42.8
  // (`catalogue` = /robots, now scale-aware and asserted in its own test below)
  docKB: number;
  jsRawKB: number; // baseline ~351-375 kB
}
const JS_COUNT_MAX = 8; // baseline 6 on every route

async function measure(page: Page, path: string) {
  let jsCount = 0;
  const jsBodies: Promise<Buffer>[] = [];
  const onResp = (resp: { url(): string; body(): Promise<Buffer> }) => {
    if (/\/_next\/static\/.*\.js(\?|$)/.test(resp.url())) {
      jsCount++;
      jsBodies.push(resp.body().catch(() => Buffer.alloc(0)));
    }
  };
  page.on("response", onResp);
  const resp = await page.goto(path, { waitUntil: "networkidle" });
  page.off("response", onResp);
  const docKB = (await resp!.body()).length / 1024;
  const jsRawKB =
    (await Promise.all(jsBodies)).reduce((a, b) => a + b.length, 0) / 1024;
  return { docKB, jsCount, jsRawKB };
}

// `/robots` is deliberately NOT in this table — see the scale-aware test below.
const STATIC: Budget[] = [
  // SOCIAL-01: the three caps below were raised for the social sharing cards.
  // Every document now carries 18 Open Graph / Twitter tags (the route's own
  // title and description for each, plus the card image), and Next repeats
  // them in the streamed payload: +3.2 to +4.9 kB per document, measured
  // against production. Owner-approved; no other limit changed.
  // SOCIAL-01: 62 -> 65 (measured 63.8).
  // SEO-02 (#219): 65 -> 68 (measured 66.5 in CI). WebSite + Organization JSON-LD for Bing's
  // "No Markup found"; Next repeats the inline script in the streamed payload. Owner-approved.
  // DR-UI2 (#247, owner-approved 2026-11-05): 68 -> 90 (measured 87.3 in CI). The obtainable-now board (8 rows, each
  // headline price with its seller, region and terms), the requirement brief, the
  // ecosystem section and the site-wide ecosystem rail + font tags, repeated in the
  // streamed payload. No JS change.
  { path: "/", docKB: 90, jsRawKB: 404 },
  // SOCIAL-01: 89 -> 95 (measured 93.6). The largest increase: this route has
  // the longest description, and it is the one repeated per card.
  // A4 promotion batch 1: 95 -> 102 (measured 101.1 in CI). Content, not code: the record gains
  // six manufacturer-sourced extended specs, each rendered with its source label (carrying the
  // discovery claim id and verbatim value) and repeated in the streamed payload.
  // First governed promotion (#178, compute_base): 102 -> 104 (measured 102.6 in CI). Content,
  // not code: one more manufacturer-sourced extended spec with its source label.
  // G1 Basic promotion (#187, five extended specs): 104 -> 109 (measured 108.0 in CI). Content,
  // not code: five more manufacturer-sourced extended specs with their source labels.
  // HO-RESEARCH-ASIA-01 batch: 109 -> 117 (measured 116.0 in CI). Content, not code: two new
  // offers (Unitree China, GMO AI & Robotics Japan) and a CNY list price, with their evidence.
  // SEO-04 (#238): 117 -> 121 (measured 119.7 in CI). The "<Robot> alternatives" block: four
  // links to curated A-vs-B pages, repeated in the streamed payload. Owner-approved.
  // DR-UI2 (#247, owner-approved 2026-11-05): 121 -> 141 (measured 139.0 in CI). The offer board: per offer row, the
  // availability status, the price with its terms, evidence for each record and the
  // Request action with its selected-offer stub; plus the ecosystem rail + font tags.
  // Dalebotics IT rental (#270): 141 -> 150 (measured 148.2 in CI). Content, not code: one new
  // rental offer row (price and availability) with its provider and evidence.
  { path: "/robots/unitree-g1", docKB: 150, jsRawKB: 412 },
  // UX-01: 32 -> 33 (measured 32.06). The compare price cell now carries its configuration,
  // basis tag, order note and the shared summary line, plus data-enum traceability.
  // SOCIAL-01: 33 -> 37 (measured 35.4).
  // UX-03: 37 -> 38 (measured 36.8 with SOCIAL-01's tags on the same build). Mobile compare
  // adds about 1.6 kB of its own: per robot, the seller/region line and the "Offers & evidence"
  // control; the observed date beside each availability status; the collapsed Buyer context
  // toggle; one legend entry; and the link to the compare-only stylesheet. The sheet's contents
  // and the Buyer context controls are rendered only when opened, and the paging control only
  // for three or more robots, so none of those reach this document.
  // 38 is the measured size plus about 1.2 kB of headroom, NOT the sum of the two increases
  // (33 + 4 + 2 = 39): SOCIAL-01's cap already carried 1.6 kB of headroom, which this reuses.
  // A4 promotion batch 1: 38 -> 40 (measured 39.4 in CI): unitree-g1's six new extended specs
  // appear in its compare column. Measured size plus ~0.6 kB headroom.
  // G1 Basic promotion (#187): 40 -> 43 (measured 41.9 in CI): the five new extended specs (and
  // #178's compute_base) appear in unitree-g1's compare column. Measured size plus ~1 kB headroom.
  // HO-RESEARCH-ASIA-01 batch: 43 -> 45 (measured 44.5 in CI): unitree-g1's two new offers and
  // CNY price reach its compare column. Measured size plus ~0.5 kB headroom.
  // CID-04 (#217): 45 -> 46 (measured 45.2 in CI): the canonical link and the "<A> vs <B>" pair
  // title/description (repeated in og/twitter meta). Measured size plus ~0.8 kB headroom.
  // DR-UI2 (#247, owner-approved 2026-11-05): 46 -> 51 (measured 49.5 in CI). Site-wide ecosystem rail + font tags only.
  // Dalebotics IT rental (#270): 51 -> 52 (measured 51.2 in CI): the new offer reaches unitree-g1's
  // compare column. Measured size plus ~0.8 kB headroom.
  { path: "/compare?ids=unitree-g1,agility-digit", docKB: 52, jsRawKB: 431 },
  // DR-UI2 (#247, owner-approved 2026-11-05): 46 -> 49 (measured 47.2 in CI). Site-wide ecosystem rail + font tags only.
  { path: "/find-a-humanoid", docKB: 49, jsRawKB: 424 },
];

for (const b of STATIC) {
  test(`@perf built-route budget: ${b.path}`, async ({ page }) => {
    const m = await measure(page, b.path);
    expect(m.docKB, `${b.path} document ${m.docKB.toFixed(1)}kB`).toBeLessThanOrEqual(b.docKB);
    expect(m.jsCount, `${b.path} JS asset count`).toBeLessThanOrEqual(JS_COUNT_MAX);
    expect(m.jsRawKB, `${b.path} JS total ${m.jsRawKB.toFixed(1)}kB`).toBeLessThanOrEqual(b.jsRawKB);
  });
}

/**
 * `/robots` is the one route whose document size is a function of catalogue
 * SIZE, not of page complexity: it renders every published robot card in a
 * single document (`limit: 100`, no pagination controls). A flat byte cap
 * therefore measures how many robots the product owner has published, which is
 * not a performance property. The original 58 kB cap was calibrated against 7
 * published robots and was exhausted at 10 — ordinary editorial work would keep
 * breaking it, and raising the number would only postpone that.
 *
 * So the budget scales with the number of rendered cards. Measured on the
 * built route against the verified catalogue: ~20.1 kB fixed page cost plus
 * ~3.68 kB per card (fitted across 4, 5 and 13 rendered robots). The allowance
 * below adds modest regression headroom to both terms.
 *
 * What this still catches — the reason the gate exists:
 *   - fixed page overhead growing (chrome, filter panel, head, footer, scripts),
 *   - per-card payload growing (a heavier card, a new embedded field),
 *   - JS asset count/weight regressions, which stay flat-budgeted below.
 * What it deliberately tolerates:
 *   - publishing more robots.
 *
 * The card count is read from the RENDERED page, never assumed, so the gate
 * stays correct as the catalogue changes.
 */
// DR-UI2 (#247, owner-approved 2026-11-05): 22 -> 27 (measured 232.4 kB for 44 cards = 25.6 kB fixed at 4.7 kB/card). Fixed
// page cost only: the mode tabs with counts, the Cards / Board switch, the ecosystem rail and
// font tags. The per-card cost is unchanged.
const ROBOTS_FIXED_KB = 27; // measured 20.1 (pre-DR-UI2)
// UX-01: 4.0 -> 4.35 (measured 4.32/card; main 3.96). Per card: the one-line commercial summary,
// buyer-facing labels with data-enum, and the "Price terms" disclosure - each counted twice
// because the RSC payload repeats the server-rendered tree.
// HO-RESEARCH-NA-02: 4.35 -> 4.40. The NA-02 batch gives NAO its first price and offers, so its
// card gains the commercial summary and price terms: measured 209.2kB for 43 cards (4.353/card
// over the 22kB fixed term), 0.14kB over the 4.35 allowance. Content growth, not a heavier card.
// SEO-02 (#219): 4.40 -> 4.70 (measured 221.5 kB for 43 cards, ~0.24 kB/card over). Each rendered
// robot gets an ItemList entry (name + canonical URL) in the catalogue JSON-LD, repeated in the
// streamed payload. Owner-approved.
const ROBOTS_PER_CARD_KB = 4.7;
const ROBOTS_JS_RAW_KB = 411; // unchanged from the flat budget

test("@perf built-route budget: /robots (scales with rendered cards)", async ({
  page,
}) => {
  const m = await measure(page, "/robots");
  // One <article class="rcard"> per rendered published robot.
  const cards = await page.locator("article.rcard").count();
  expect(cards, "/robots rendered no robot cards").toBeGreaterThan(0);

  const allowedKB = ROBOTS_FIXED_KB + ROBOTS_PER_CARD_KB * cards;
  expect(
    m.docKB,
    `/robots document ${m.docKB.toFixed(1)}kB for ${cards} rendered card(s) ` +
      `— allowance ${allowedKB.toFixed(1)}kB ` +
      `(${ROBOTS_FIXED_KB}kB fixed + ${ROBOTS_PER_CARD_KB}kB/card)`,
  ).toBeLessThanOrEqual(allowedKB);

  expect(m.jsCount, "/robots JS asset count").toBeLessThanOrEqual(JS_COUNT_MAX);
  expect(
    m.jsRawKB,
    `/robots JS total ${m.jsRawKB.toFixed(1)}kB`,
  ).toBeLessThanOrEqual(ROBOTS_JS_RAW_KB);
});

test("@perf built-route budget: /matches/[id]", async ({ page, request }) => {
  const created = await request.post("/api/buyer-requirements", {
    data: {
      contact_name: "Test Buyer",
      organization: "Test Org",
      contact_email: "buyer@example.com",
      country: "US",
      preferred_transaction: "UNKNOWN",
      raw_input: {
        wizard_version: 1,
        answers: { country: { state: "ANSWERED", value: "US" } },
      },
    },
  });
  const id = (await created.json()).id as string;
  const m = await measure(page, `/matches/${id}`);
  expect(m.docKB, `matches document ${m.docKB.toFixed(1)}kB`).toBeLessThanOrEqual(56);
  expect(m.jsCount, "matches JS asset count").toBeLessThanOrEqual(JS_COUNT_MAX);
  expect(m.jsRawKB, `matches JS total ${m.jsRawKB.toFixed(1)}kB`).toBeLessThanOrEqual(417);
});
