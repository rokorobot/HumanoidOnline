/**
 * SEO-05 — reviewed contextual links and the /robots/available page, against the
 * verified catalogue. Server-rendered anchors, title, canonical, sitemap and link
 * status, plus the two enquiry journeys. No form is ever submitted: every POST to
 * the lead or requirement endpoints fails the test.
 *
 * @responsive tests run on desktop and the Pixel 7 profile. The empty and error
 * states need a different catalogue; they are covered by the page's Vitest fixtures
 * (__tests__/robots-available.test.tsx), and the empty state also by the isolated
 * zero-match job (@zeromatch below).
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type APIRequestContext } from "@playwright/test";

const AVAILABLE = "/robots/available";

/** Fails the test if the page tries to send a lead or a buyer requirement. */
function forbidSubmissions(page: Page) {
  const sent: string[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST" && /\/api\/(commercial-leads|buyer-requirements)/.test(r.url())) sent.push(r.url());
  });
  return () => expect(sent, "no lead or requirement may be submitted").toEqual([]);
}

async function noHorizontalOverflow(page: Page, where: string) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, `${where}: horizontal overflow of ${overflow}px`).toBeLessThanOrEqual(1);
}

/** The SSR HTML of a path (no JavaScript), with a 200 status. */
async function ssr(request: APIRequestContext, path: string): Promise<string> {
  const res = await request.get(path, { maxRedirects: 0 });
  expect(res.status(), path).toBe(200);
  return res.text();
}

const markedHrefs = (html: string) =>
  [...html.matchAll(/<a\b[^>]*>/g)]
    .map((m) => m[0])
    .filter((a) => a.includes('data-seo-context="1"'))
    .map((a) => a.match(/href="([^"]+)"/)?.[1]);

test("@responsive manufacturers -> availability -> model -> Request Availability dialog", async ({ page }) => {
  const check = forbidSubmissions(page);
  await page.goto("/manufacturers");
  await noHorizontalOverflow(page, "manufacturers");
  await page.getByRole("link", { name: "humanoid robots currently available" }).click();
  await expect(page).toHaveURL(new RegExp(`${AVAILABLE}$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Which humanoid robots are currently available?");
  await noHorizontalOverflow(page, "availability");

  const table = page.getByTestId("available-table");
  await expect(table).toBeVisible();
  // Sorted by display name (then slug): a display order the page states.
  const names = await table.locator("tbody .cb-name").allTextContents();
  expect(names.length).toBeGreaterThan(0);
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en")));

  const first = table.locator("tbody .cb-name").first();
  const href = await first.getAttribute("href");
  expect(href).toMatch(/^\/robots\/[^/#?]+$/);
  await first.scrollIntoViewIfNeeded();
  await first.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));

  await page.getByRole("button", { name: /Request Availability/i }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  check();
});

test("@responsive availability page -> buyer wizard (not submitted)", async ({ page }) => {
  const check = forbidSubmissions(page);
  await page.goto(AVAILABLE);
  await page.getByRole("link", { name: /Describe your requirements in the buyer wizard/i }).click();
  await expect(page).toHaveURL(/\/find-a-humanoid$/);
  // The wizard starts blank: no task preselected by the link.
  await expect(page.locator("#wz-usecase")).toHaveValue("");
  await noHorizontalOverflow(page, "wizard");
  check();
});

test("@responsive model page wizard link and related comparison", async ({ page }) => {
  await page.goto("/robots/1x-neo");
  const wizard = page.getByRole("link", { name: "describe your deployment requirements" });
  await expect(wizard).toHaveAttribute("href", "/find-a-humanoid");
  await noHorizontalOverflow(page, "1x-neo");

  await page.goto("/compare/1x-neo-vs-figure-03");
  const related = page.getByTestId("related-comparisons");
  await expect(related).toBeVisible();
  await related.getByRole("link", { name: "1X NEO vs Unitree H2" }).click();
  await expect(page).toHaveURL(/\/compare\/1x-neo-vs-unitree-h2$/);
  await expect(page.getByTestId("related-comparisons").getByRole("link", { name: "compare other humanoid robots" })).toHaveAttribute(
    "href",
    "/compare",
  );
  await noHorizontalOverflow(page, "pair");
});

test("keyboard: availability link and model links are reachable by Tab", async ({ page }) => {
  await page.goto("/manufacturers");
  let reached = false;
  for (let i = 0; i < 40 && !reached; i++) {
    await page.keyboard.press("Tab");
    reached = await page.evaluate(() => document.activeElement?.getAttribute("href") === "/robots/available");
  }
  expect(reached, "availability link reachable by keyboard").toBe(true);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`${AVAILABLE}$`));

  reached = false;
  for (let i = 0; i < 60 && !reached; i++) {
    await page.keyboard.press("Tab");
    reached = await page.evaluate(() => /^\/robots\/[^/#]+$/.test(document.activeElement?.getAttribute("href") ?? "") && !!document.activeElement?.closest("[data-testid=available-table]"));
  }
  expect(reached, "a model link in the table is reachable by keyboard").toBe(true);
});

test("SSR: availability page title, canonical, one H1 and sitemap entry", async ({ request, baseURL }) => {
  const html = await ssr(request, AVAILABLE);
  expect(html).toContain("<title>Humanoid Robots Currently Available — HumanoidOnline</title>");
  expect(html).toContain(`<link rel="canonical" href="${baseURL}${AVAILABLE}"/>`);
  expect(html).not.toMatch(/<meta name="robots"[^>]*noindex/);
  expect(html.match(/<h1[\s>]/g)).toHaveLength(1);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.split(`<loc>${baseURL}${AVAILABLE}</loc>`)).toHaveLength(2);
  expect(sitemap).toContain(`<loc>${baseURL}/compare/boston-dynamics-atlas-electric-vs-unitree-g1</loc>`);
  // /robots stays the full catalogue with its own canonical.
  expect(await ssr(request, "/robots")).toContain(`<link rel="canonical" href="${baseURL}/robots"/>`);
});

test("SSR: each marked link renders once and resolves to a 200 page", async ({ request }) => {
  const expected: Record<string, string[]> = {
    "/manufacturers": [AVAILABLE],
    "/robots": [AVAILABLE],
    "/compare": [AVAILABLE],
    "/robots/1x-neo": ["/find-a-humanoid"],
    "/robots/engineered-arts-ameca": ["/find-a-humanoid"],
    "/robots/agility-digit": ["/find-a-humanoid"],
    "/compare/1x-neo-vs-unitree-h2": ["/compare"],
    "/compare/boston-dynamics-atlas-electric-vs-unitree-g1": ["/compare"],
    "/compare/unitree-g1-vs-unitree-r1": ["/compare/boston-dynamics-atlas-electric-vs-unitree-g1"],
    "/compare/1x-neo-vs-figure-03": ["/compare/1x-neo-vs-unitree-h2"],
  };
  const targets = new Set<string>();
  for (const [source, hrefs] of Object.entries(expected)) {
    expect(markedHrefs(await ssr(request, source)), source).toEqual(hrefs);
    hrefs.forEach((h) => targets.add(h));
  }
  for (const t of targets) await ssr(request, t);
  // Query-state compare is unchanged; held 4NE1 Mini pairs gain nothing.
  expect(markedHrefs(await ssr(request, "/compare?ids=1x-neo,unitree-h2"))).toEqual([]);
  for (const q of ["view=board", "transaction_type=PURCHASE", "compare=1x-neo,unitree-h2"]) {
    const html = await ssr(request, `/robots?${q}`);
    expect(markedHrefs(html), `/robots?${q}`).toEqual([]);
    expect(html, `/robots?${q}`).toMatch(/<meta name="robots" content="noindex, follow"/);
  }
  expect(markedHrefs(await ssr(request, "/compare/4ne1-mini-vs-pal-reem-c"))).toEqual([]);
  // The existing record links on a pair page stay (Keep rows).
  const pair = await ssr(request, "/compare/1x-neo-vs-unitree-h2");
  expect(pair).toContain('href="/robots/1x-neo"');
  expect(pair).toContain('href="/robots/unitree-h2"');
});

test("@a11y availability page and a pair page with related comparisons pass axe (WCAG 2.2 AA)", async ({ page }) => {
  for (const path of [AVAILABLE, "/compare/1x-neo-vs-figure-03", "/robots/agility-digit"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => `${path}: ${v.id} x${v.nodes.length}`)).toEqual([]);
  }
});

test("@zeromatch availability page shows an honest empty state with no published robots", async ({ page }) => {
  const res = await page.goto(AVAILABLE);
  expect(res?.status()).toBe(200);
  await expect(page.getByTestId("available-empty")).toBeVisible();
  await expect(page.getByTestId("available-table")).toHaveCount(0);
});
