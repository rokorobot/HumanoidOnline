/**
 * SEO-05 — AVAILABILITY_LIVE = false is a complete disable, not a partial rollback:
 * the route is a 404 with noindex and no canonical, it makes no API read, the sitemap
 * omits it, and the six incoming links do not render.
 */
import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/seo-context", async (importOriginal) => {
  const real = await importOriginal<typeof import("@/lib/seo-context")>();
  // Emulates the shipped constant set to false: every reader sees false, including the
  // default `availabilityLive` argument of contextualLinks.
  return {
    ...real,
    AVAILABILITY_LIVE: false,
    contextualLinks: (
      source: string,
      published: ReadonlySet<string>,
      existing?: ReadonlySet<string>,
      live = false,
      placement?: Parameters<typeof real.contextualLinks>[4],
    ) => real.contextualLinks(source, published, existing, live, placement),
  };
});

import AvailablePage, { generateMetadata } from "../app/robots/available/page";
import ManufacturersPage from "../app/manufacturers/page";
import sitemap from "../app/sitemap";
import { ResearchResource } from "../components/ResearchResource";
import { projection } from "./research-fixture";

const ORIGIN = "https://disabled.test.invalid";
const fetchMock = vi.fn();

beforeEach(() => {
  process.env.NEXT_PUBLIC_SITE_URL = ORIGIN;
  fetchMock.mockReset();
  fetchMock.mockImplementation(async (raw: string) => {
    const url = new URL(String(raw));
    if (url.pathname === "/api/product-lines") return Response.json([]);
    if (url.pathname.startsWith("/api/research")) return new Response("Not found", { status: 404 });
    return Response.json({ items: [], total: 0, limit: 100, offset: 0 });
  });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete process.env.NEXT_PUBLIC_SITE_URL;
});

describe("AVAILABILITY_LIVE = false", () => {
  it("the route is a 404 and reads nothing", async () => {
    await expect(AvailablePage()).rejects.toThrow(/NEXT_HTTP_ERROR_FALLBACK;404|NEXT_NOT_FOUND/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("metadata is noindex with no canonical", () => {
    const meta = generateMetadata();
    expect(meta.robots).toEqual({ index: false, follow: false });
    expect(meta.alternates).toBeUndefined();
  });

  it("the sitemap omits the page", async () => {
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls.some((u) => new URL(u).pathname === "/robots/available")).toBe(false);
    expect(urls).toContain(`${ORIGIN}/robots`);
  });

  it("incoming links do not render (directory and regional report)", async () => {
    const { container } = render(await ManufacturersPage());
    expect(container.querySelector('a[href="/robots/available"]')).toBeNull();
    cleanup();
    const report = render(<ResearchResource data={projection()} preview={false} canonicalUrl={`${ORIGIN}/r`} />);
    expect(report.container.querySelector('a[href="/robots/available"]')).toBeNull();
  });
});
