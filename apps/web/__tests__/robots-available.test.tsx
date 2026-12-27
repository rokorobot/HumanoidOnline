/**
 * SEO-05 — /robots/available through the real page, metadata and sitemap against a
 * stubbed API: pagination beyond 100 items, sort order, empty, stale and errored
 * reads, one H1, absolute self-canonical, one sitemap entry, and the reserved slug.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve } from "node:path";

import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import AvailablePage, { generateMetadata } from "../app/robots/available/page";
import ManufacturersPage from "../app/manufacturers/page";
import { ResearchResource } from "../components/ResearchResource";
import { projection } from "./research-fixture";
import sitemap from "../app/sitemap";
import { AVAILABILITY_PATH } from "../lib/seo-context";
import type { RobotListItem } from "../lib/types";

const ORIGIN = "https://available.test.invalid";

function item(slug: string, name: string, modes: string[], extra: Partial<RobotListItem> = {}): RobotListItem {
  return {
    id: slug,
    slug,
    name,
    manufacturer: { slug: `m-${slug}`, name: `Maker ${slug}` },
    commercial_status: "COMMERCIAL",
    available_modes: modes,
    deployment_count: 0,
    updated_at: "2026-12-01T00:00:00Z",
    price_display: null,
    ...extra,
  } as RobotListItem;
}

// 130 published robots: none on the first page has a mode, except one; a qualifying
// robot sits beyond the first page (offset >= 100).
function catalogue(): RobotListItem[] {
  const all = Array.from({ length: 130 }, (_, i) => item(`r${String(i).padStart(3, "0")}`, `Robot ${String(i).padStart(3, "0")}`, []));
  all[5] = item("zeta-five", "Zeta", ["RENTAL"]);
  all[120] = item("alpha-deep", "Alpha", ["PURCHASE", "LEASE"], {
    price_display: {
      type: "PUBLIC",
      amount: 1000,
      amount_min: null,
      amount_max: null,
      currency: "EUR",
      billing_period: "ONE_TIME",
      provider: "seller-x",
      provider_name: "Seller X",
      region: "DE",
      price_basis: null,
    } as RobotListItem["price_display"],
  });
  all[121] = item("alpha-b", "Alpha", ["RAAS"]);
  return all;
}

let robots: RobotListItem[] = [];
let snapshot: Record<string, unknown> = {};
let failRobots = false;
const fetchMock = vi.fn();

beforeEach(() => {
  process.env.NEXT_PUBLIC_SITE_URL = ORIGIN;
  robots = catalogue();
  snapshot = { latest_catalogue_updated_at: "2026-12-20T09:00:00Z" };
  failRobots = false;
  fetchMock.mockReset();
  fetchMock.mockImplementation(async (raw: string) => {
    const url = new URL(String(raw));
    if (url.pathname === "/api/robots") {
      if (failRobots) return new Response("boom", { status: 503 });
      const limit = Number(url.searchParams.get("limit") ?? 100);
      const offset = Number(url.searchParams.get("offset") ?? 0);
      return Response.json({ items: robots.slice(offset, offset + limit), total: robots.length, limit, offset });
    }
    if (url.pathname === "/api/market-snapshot") return Response.json(snapshot);
    if (url.pathname === "/api/product-lines") return Response.json([]);
    if (url.pathname.startsWith("/api/")) return Response.json({ items: [], total: 0, limit: 100, offset: 0 });
    return new Response("Not found", { status: 404 });
  });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete process.env.NEXT_PUBLIC_SITE_URL;
});

const robotCalls = () =>
  fetchMock.mock.calls.map(([u]) => new URL(String(u))).filter((u) => u.pathname === "/api/robots");

describe("page", () => {
  it("walks every page and lists qualifying robots by name, then slug", async () => {
    render(await AvailablePage());
    expect(robotCalls().map((u) => u.searchParams.get("offset"))).toEqual(["0", "100"]);
    const rows = within(screen.getByTestId("available-table")).getAllByRole("row").slice(1);
    expect(rows.map((r) => r.getAttribute("data-slug"))).toEqual(["alpha-b", "alpha-deep", "zeta-five"]);
    // Each row links to the model's canonical record.
    expect(screen.getAllByRole("link", { name: "Alpha" }).map((a) => a.getAttribute("href"))).toEqual([
      "/robots/alpha-b",
      "/robots/alpha-deep",
    ]);
    // The price stays with its seller and market (same offer row as the amount).
    expect(rows[1].textContent).toContain("Seller X");
  });

  it("has one H1, the catalogue freshness date and a same-tier wizard link", async () => {
    const { container } = render(await AvailablePage());
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Which humanoid robots are currently available?");
    expect(screen.getByTestId("catalogue-updated").textContent).toContain("20 DEC 2026");
    const wizard = screen.getByRole("link", { name: /describe your requirements/i });
    expect(wizard.getAttribute("href")).toBe("/find-a-humanoid");
  });

  it("shows a stale freshness date as recorded, never the render date", async () => {
    snapshot = { latest_catalogue_updated_at: "2025-01-02T00:00:00Z" };
    render(await AvailablePage());
    expect(screen.getByTestId("catalogue-updated").textContent).toContain("02 JAN 2025");
  });

  it("omits the freshness date when the catalogue has none", async () => {
    snapshot = { latest_catalogue_updated_at: null };
    render(await AvailablePage());
    expect(screen.queryByTestId("catalogue-updated")).toBeNull();
  });

  it("renders an honest empty state on a valid empty response", async () => {
    robots = [item("a", "A", []), item("b", "B", [])];
    render(await AvailablePage());
    expect(screen.getByTestId("available-empty").textContent).toContain("not about the market");
    expect(screen.queryByTestId("available-table")).toBeNull();
  });

  it("propagates an API failure instead of claiming zero supply", async () => {
    failRobots = true;
    await expect(AvailablePage()).rejects.toThrow(/API 503/);
  });
});

describe("metadata and sitemap", () => {
  it("has a distinct title, description and absolute self-canonical", () => {
    const meta = generateMetadata();
    expect(meta.title).toBe("Humanoid Robots Currently Available");
    expect(String(meta.description).length).toBeLessThanOrEqual(160);
    expect(meta.alternates?.canonical).toBe(`${ORIGIN}${AVAILABILITY_PATH}`);
    expect(meta.robots).toBeUndefined();
  });

  it("appears in the sitemap exactly once", async () => {
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls.filter((u) => u === `${ORIGIN}${AVAILABILITY_PATH}`)).toHaveLength(1);
    expect(urls.filter((u) => u === `${ORIGIN}/robots`)).toHaveLength(1);
  });
});

describe("incoming links while live (counterpart of robots-available-disabled.test.tsx)", () => {
  it("the directory and a regional report each render one marked link to the page", async () => {
    const { container } = render(await ManufacturersPage());
    expect(container.querySelectorAll('a[data-seo-context="1"][href="/robots/available"]')).toHaveLength(1);
    cleanup();
    const report = render(<ResearchResource data={projection()} preview={false} canonicalUrl={`${ORIGIN}/r`} />);
    expect(report.container.querySelectorAll('a[data-seo-context="1"][href="/robots/available"]')).toHaveLength(1);
  });
});

describe("reserved slug", () => {
  const web = resolve(process.cwd());
  // Static segments under app/robots shadow /robots/[slug]; no robot may use one as a slug.
  const reserved = readdirSync(resolve(web, "app/robots")).filter(
    (d) => !d.startsWith("[") && statSync(resolve(web, "app/robots", d)).isDirectory(),
  );

  it("reserves `available`", () => {
    expect(reserved).toContain("available");
  });

  it("no catalogue robot uses a reserved segment as its slug", () => {
    const dir = resolve(web, "../../db/catalogue/robots");
    const slugs = readdirSync(dir)
      .filter((f) => f.endsWith(".json"))
      .map((f) => (JSON.parse(readFileSync(resolve(dir, f), "utf8")) as { slug: string }).slug);
    expect(slugs.length).toBeGreaterThan(0);
    for (const s of reserved) expect(slugs).not.toContain(s);
  });
});
