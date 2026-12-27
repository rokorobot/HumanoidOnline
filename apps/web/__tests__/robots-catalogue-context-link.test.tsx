/**
 * SEO-05 — the /robots -> /robots/available contextual link renders only on the bare,
 * canonical catalogue. Every query state (view, mode tab, compare tray) keeps its
 * controls and its noindex policy, and gains no link. Rendered through the real page
 * against a stubbed list API.
 */
import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import RobotsPage, { generateMetadata } from "../app/robots/page";
import type { RobotListItem } from "../lib/types";

const robot = (slug: string, name: string): RobotListItem =>
  ({
    id: slug,
    slug,
    name,
    manufacturer: { slug: `m-${slug}`, name: `Maker ${slug}` },
    commercial_status: "COMMERCIAL",
    available_modes: ["PURCHASE"],
    deployment_count: 0,
    updated_at: "2026-12-01T00:00:00Z",
    price_display: null,
  }) as RobotListItem;

const ITEMS = [robot("1x-neo", "NEO"), robot("unitree-h2", "H2")];
const fetchMock = vi.fn();

beforeEach(() => {
  process.env.NEXT_PUBLIC_SITE_URL = "https://catalogue.test.invalid";
  fetchMock.mockReset();
  fetchMock.mockImplementation(async () => Response.json({ items: ITEMS, total: ITEMS.length, limit: 100, offset: 0 }));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete process.env.NEXT_PUBLIC_SITE_URL;
});

async function visit(sp: Record<string, string>) {
  const { container } = render(await RobotsPage({ searchParams: Promise.resolve(sp) }));
  return container;
}
const marked = (c: HTMLElement) => c.querySelectorAll('a[data-seo-context="1"][href="/robots/available"]');

describe("/robots availability contextual link", () => {
  it("renders once on the bare catalogue, beside the mode tabs", async () => {
    const c = await visit({});
    expect(marked(c)).toHaveLength(1);
    expect(c.querySelector(".mode-tabs")).not.toBeNull();
  });

  it.each([
    ["view=board", { view: "board" }],
    ["transaction_type=PURCHASE", { transaction_type: "PURCHASE" }],
    ["compare=1x-neo,unitree-h2", { compare: "1x-neo,unitree-h2" }],
  ])("is absent on /robots?%s, whose controls stay intact", async (_label, sp) => {
    const c = await visit(sp);
    expect(marked(c)).toHaveLength(0);
    expect(c.querySelector('a[href="/robots/available"]')).toBeNull();
    expect(c.querySelector(".mode-tabs")).not.toBeNull();
    expect(c.querySelector(".view-switch")).not.toBeNull();
  });

  it("keeps the index policy: bare is canonical, every query state is noindex, follow", async () => {
    const bare = await generateMetadata({ searchParams: Promise.resolve({}) });
    expect(bare.alternates).toEqual({ canonical: "/robots" });
    expect(bare.robots).toBeUndefined();
    for (const sp of [{ view: "board" }, { transaction_type: "PURCHASE" }, { compare: "1x-neo,unitree-h2" }]) {
      const meta = await generateMetadata({ searchParams: Promise.resolve(sp) });
      expect(meta.robots).toEqual({ index: false, follow: true });
    }
  });
});
