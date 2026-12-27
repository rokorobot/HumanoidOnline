/**
 * SEO-05 — reviewed contextual links: tier direction, publication gates, duplicate
 * suppression, the availability launch guard, reversed pairs and the offer-row rule.
 *
 * MANIFEST below is the row-by-row disposition of the 38 baseline edges (paths and
 * actions only; no search data). Keep = the page already renders the link; Hold = not
 * shipped, with the reason recorded in docs/seo/SEO-05_CONTEXTUAL_LINKS.md.
 */
import { describe, expect, it } from "vitest";

import { EXPLICIT_PAIRS, alternativesFor, curatedPairPaths, pairPath, pairPublished } from "../lib/compare-pairs";
import {
  AVAILABILITY_PATH,
  WIZARD_PATH,
  contextTable,
  contextualLinks,
  offerRows,
  tierOf,
} from "../lib/seo-context";

type Action = "Keep" | "Add" | "After launch" | "Hold";
const A = AVAILABILITY_PATH;
const M = "/compare/4ne1-mini-vs-";
const MANIFEST: [source: string, target: string, action: Action][] = [
  ["/manufacturers", A, "After launch"],
  ["/robots", A, "After launch"],
  ["/compare", A, "After launch"],
  ["/robots/1x-neo", WIZARD_PATH, "Add"],
  ["/robots/engineered-arts-ameca", WIZARD_PATH, "Add"],
  ["/robots/agility-digit", WIZARD_PATH, "Add"],
  ["/research/humanoid-availability/europe", A, "After launch"],
  ["/research/humanoid-availability/north-america", A, "After launch"],
  ["/research/humanoid-availability/asia", A, "After launch"],
  ["/compare/boston-dynamics-atlas-electric-vs-unitree-g1", "/robots/unitree-g1", "Keep"],
  ["/compare/boston-dynamics-atlas-electric-vs-unitree-g1", "/robots/boston-dynamics-atlas-electric", "Keep"],
  ["/compare/1x-neo-vs-unitree-h2", "/robots/1x-neo", "Keep"],
  ["/compare/1x-neo-vs-unitree-h2", "/robots/unitree-h2", "Keep"],
  ["/use-cases/warehouse-logistics", "/robots/agility-digit", "Keep"],
  ["/manufacturers/agility-robotics", "/robots/agility-digit", "Keep"],
  ["/lines/unitree-g1", "/robots/unitree-g1", "Keep"],
  ["/compare/1x-neo-vs-unitree-h2", "/compare", "Add"],
  ["/compare/boston-dynamics-atlas-electric-vs-unitree-g1", "/compare", "Add"],
  [`${M}apptronik-apollo-2`, `${M}ubtech-walker`, "Hold"],
  [`${M}boston-dynamics-atlas-electric`, `${M}apptronik-apollo-2`, "Hold"],
  [`${M}figure-02`, `${M}ubtech-walker`, "Hold"],
  [`${M}honda-asimo`, `${M}figure-02`, "Hold"],
  [`${M}limx-dynamics-luna`, `${M}limx-dynamics-oli`, "Hold"],
  [`${M}limx-dynamics-oli`, `${M}limx-dynamics-luna`, "Hold"],
  [`${M}pal-reem-c`, `${M}pal-talos`, "Hold"],
  [`${M}pal-talos`, `${M}figure-02`, "Hold"],
  [`${M}rainbow-hubo`, `${M}figure-02`, "Hold"],
  [`${M}softbank-nao`, `${M}figure-02`, "Hold"],
  [`${M}softbank-pepper`, `${M}figure-02`, "Hold"],
  [`${M}ubtech-walker`, `${M}ubtech-walker-c`, "Hold"],
  [`${M}ubtech-walker-c`, `${M}ubtech-walker`, "Hold"],
  [`${M}ubtech-walker-c1`, `${M}ubtech-walker`, "Hold"],
  [`${M}ubtech-walker-s`, `${M}ubtech-walker`, "Hold"],
  [`${M}ubtech-walker-x`, `${M}ubtech-walker`, "Hold"],
  [`${M}unitree-g1-edu-plus-u2`, `${M}figure-02`, "Hold"],
  [`${M}xpeng-iron`, `${M}ubtech-walker`, "Hold"],
  ["/compare/unitree-g1-vs-unitree-r1", "/compare/boston-dynamics-atlas-electric-vs-unitree-g1", "Add"],
  ["/compare/1x-neo-vs-figure-03", "/compare/1x-neo-vs-unitree-h2", "Add"],
];

const edges = () =>
  Object.entries(contextTable()).flatMap(([source, list]) => list.map((e) => ({ source, ...e })));
const everything = () => new Set(edges().flatMap((e) => [e.source, e.href]));

describe("manifest reconciliation", () => {
  it("covers exactly the 38 baseline edges, each once", () => {
    expect(MANIFEST).toHaveLength(38);
    expect(new Set(MANIFEST.map(([s, t]) => `${s} ${t}`)).size).toBe(38);
  });

  it("the table holds every Add and After launch row and nothing else", () => {
    const shipped = MANIFEST.filter(([, , a]) => a === "Add" || a === "After launch")
      .map(([s, t]) => `${s} ${t}`)
      .sort();
    expect(edges().map((e) => `${e.source} ${e.href}`).sort()).toEqual(shipped);
    expect(shipped).toHaveLength(13);
  });

  it("After launch rows, and only they, point at the availability page (six)", () => {
    const launch = edges().filter((e) => e.availability);
    expect(launch).toHaveLength(6);
    expect(launch.every((e) => e.href === AVAILABILITY_PATH)).toBe(true);
    expect(edges().filter((e) => !e.availability).some((e) => e.href === AVAILABILITY_PATH)).toBe(false);
  });

  it("no held 4NE1 Mini comparison appears as a source or destination", () => {
    for (const e of edges()) {
      expect(e.source.includes("4ne1-mini")).toBe(false);
      expect(e.href.includes("4ne1-mini")).toBe(false);
    }
  });
});

describe("tier direction", () => {
  it("classifies the three tiers and leaves utility pages and query URLs outside", () => {
    expect(tierOf("/robots/1x-neo")).toBe(1);
    expect(tierOf(WIZARD_PATH)).toBe(1);
    expect(tierOf(AVAILABILITY_PATH)).toBe(1);
    expect(tierOf("/robots")).toBe(2);
    expect(tierOf("/compare")).toBe(2);
    expect(tierOf("/manufacturers/unitree")).toBe(2);
    expect(tierOf("/lines/unitree-g1")).toBe(2);
    expect(tierOf("/research/humanoid-availability/asia")).toBe(2);
    expect(tierOf("/compare/1x-neo-vs-unitree-h2")).toBe(3);
    expect(tierOf("/insights/some-article")).toBe(3);
    expect(tierOf("/")).toBeNull();
    expect(tierOf("/about")).toBeNull();
    expect(tierOf("/compare?ids=a,b")).toBeNull();
  });

  it("every edge points to the same or a higher tier, never down", () => {
    for (const e of edges()) {
      const from = tierOf(e.source);
      const to = tierOf(e.href);
      expect(from, e.source).not.toBeNull();
      expect(to, e.href).not.toBeNull();
      expect(to!, `${e.source} -> ${e.href}`).toBeLessThanOrEqual(from!);
      expect(e.href).not.toBe(e.source);
      expect(e.anchor.trim().length).toBeGreaterThan(0);
    }
  });

  it("anchors to the general wizard never carry a preselection parameter", () => {
    for (const e of edges().filter((x) => x.href.startsWith(WIZARD_PATH))) expect(e.href).toBe(WIZARD_PATH);
  });
});

describe("contextualLinks — gates and suppression", () => {
  const src = "/manufacturers";
  const both = new Set([src, AVAILABILITY_PATH]);

  it("holds availability rows while the route is not live", () => {
    expect(contextualLinks(src, both, new Set(), false)).toEqual([]);
    expect(contextualLinks(src, both, new Set(), true).map((l) => l.href)).toEqual([AVAILABILITY_PATH]);
  });

  it("drops an unpublished source or destination", () => {
    expect(contextualLinks(src, new Set([AVAILABILITY_PATH]), new Set(), true)).toEqual([]);
    expect(contextualLinks(src, new Set([src]), new Set(), true)).toEqual([]);
  });

  it("suppresses a destination the content already links", () => {
    expect(contextualLinks(src, both, new Set([AVAILABILITY_PATH]), true)).toEqual([]);
  });

  it("returns nothing for a query-state or unknown source", () => {
    expect(contextualLinks("/manufacturers?x=1", new Set(["/manufacturers?x=1", AVAILABILITY_PATH]), new Set(), true)).toEqual([]);
    expect(contextualLinks("/not-a-page", new Set(["/not-a-page"]), new Set(), true)).toEqual([]);
  });

  it("filters by placement", () => {
    const page = "/robots/agility-digit";
    const pub = new Set([page, WIZARD_PATH]);
    expect(contextualLinks(page, pub, new Set(), true, "deployments")).toHaveLength(1);
    expect(contextualLinks(page, pub, new Set(), true, "offers")).toEqual([]);
  });

  it("each model gets at most one wizard link", () => {
    for (const slug of ["1x-neo", "engineered-arts-ameca", "agility-digit"]) {
      const page = `/robots/${slug}`;
      expect(contextualLinks(page, new Set([page, WIZARD_PATH]))).toHaveLength(1);
    }
  });

  it("all published: every table edge renders exactly once per source", () => {
    const pub = everything();
    for (const [source, list] of Object.entries(contextTable())) {
      expect(contextualLinks(source, pub, new Set(), true)).toHaveLength(list.length);
    }
  });
});

describe("explicit pair and reversed pairs", () => {
  const robot = (slug: string, extra: Partial<Parameters<typeof alternativesFor>[0]> = {}) => ({
    slug,
    name: slug,
    manufacturer: { slug: `m-${slug}`, name: `M ${slug}` },
    commercial_status: "UNKNOWN",
    mobility: null,
    height_cm: null,
    payload_kg: null,
    ...extra,
  });
  const atlasG1 = pairPath("unitree-g1", "boston-dynamics-atlas-electric");

  it("joins the curated set only while both robots are published", () => {
    expect(EXPLICIT_PAIRS).toHaveLength(1);
    // Five mutually similar robots; Atlas and G1 resemble them more than each other, so
    // the similarity ranking never pairs Atlas with G1 on its own.
    const others = [1, 2, 3, 4, 5].map((i) => robot(`o${i}`, { commercial_status: "COMMERCIAL", mobility: "BIPEDAL" }));
    const atlas = robot("boston-dynamics-atlas-electric", { mobility: "BIPEDAL" });
    const g1 = robot("unitree-g1", { commercial_status: "COMMERCIAL", mobility: "WHEELED" });
    const all = [...others, atlas, g1];
    expect(alternativesFor(atlas, all).map((o) => o.slug)).not.toContain("unitree-g1");
    expect(alternativesFor(g1, all).map((o) => o.slug)).not.toContain(atlas.slug);
    const paths = curatedPairPaths(all);
    expect(paths.filter((p) => p === atlasG1)).toHaveLength(1);
    expect(paths).toEqual([...paths].sort());
    // Atlas unpublished: the explicit pair is not offered.
    expect(curatedPairPaths([...others, g1])).not.toContain(atlasG1);
  });

  it("is de-duplicated deterministically when the ranking also selects it", () => {
    // Two robots only: the ranking necessarily pairs them, and the explicit pair repeats it.
    const paths = curatedPairPaths([robot("unitree-g1"), robot("boston-dynamics-atlas-electric")]);
    expect(paths).toEqual([atlasG1]);
    expect(curatedPairPaths([robot("unitree-g1"), robot("boston-dynamics-atlas-electric")])).toEqual(paths);
  });

  it("checks pair publication on the canonical sorted path only", () => {
    const live = new Set(["unitree-g1", "boston-dynamics-atlas-electric"]);
    expect(pairPublished(atlasG1, live)).toBe(true);
    expect(pairPublished("/compare/unitree-g1-vs-boston-dynamics-atlas-electric", live)).toBe(false);
    expect(pairPublished(atlasG1, new Set(["unitree-g1"]))).toBe(false);
    expect(pairPublished("/compare/unitree-g1", live)).toBe(false);
    expect(pairPublished("/robots/unitree-g1", live)).toBe(false);
  });

  it("every pair path in the table is canonical (sorted)", () => {
    for (const e of edges()) {
      for (const p of [e.source, e.href]) {
        const m = p.match(/^\/compare\/(.+)-vs-(.+)$/);
        if (m) expect(pairPath(m[1], m[2])).toBe(p);
      }
    }
  });
});

describe("offerRows — the availability page rule", () => {
  const r = (slug: string, name: string, modes: string[] | undefined) => ({
    slug,
    name,
    available_modes: modes as string[],
  });

  it("keeps only robots with a mode, sorted by name then slug, without mutating input", () => {
    const input = [r("b", "Beta", ["RENTAL"]), r("x", "Xeno", []), r("a2", "Alpha", ["LEASE"]), r("a1", "Alpha", ["PURCHASE"])];
    const copy = input.map((x) => x.slug);
    expect(offerRows(input).map((x) => x.slug)).toEqual(["a1", "a2", "b"]);
    expect(input.map((x) => x.slug)).toEqual(copy);
  });

  it("treats a missing modes list as no offer, never as available", () => {
    expect(offerRows([r("a", "A", undefined)])).toEqual([]);
  });

  it("returns an empty list for an empty catalogue", () => {
    expect(offerRows([])).toEqual([]);
  });
});
