import type { MetadataRoute } from "next";

import { fetchResearchProjection, researchSitemapEntries } from "@/lib/research";
import { insightPath, publishedInsights } from "@/lib/insights";
import { curatedPairPaths } from "@/lib/compare-pairs";
import { AVAILABILITY_LIVE, AVAILABILITY_PATH } from "@/lib/seo-context";
import { siteUrl } from "@/lib/site";
import {
  lastMod,
  listAllManufacturers,
  listAllProductLines,
  listAllRobots,
  listAllUseCases,
} from "@/lib/seo";

// AGENT-01 (docs/10): the sitemap is a projection of the governed reads, so it
// lists ONLY is_published canonical entities (AGENT-01.7) — discovery candidates
// and promoted-but-unpublished robots never appear. Dynamic so it stays current;
// `lastModified` is the real canonical `updated_at`.
//
// Neon Transfer Optimization Phase 1 — `dynamic = "force-dynamic"` is kept
// deliberately (removing it made `next build` attempt to statically prerender
// this route, which requires a reachable API/Neon at BUILD time — verified by
// reproducing the build failure locally). The Neon-transfer win instead comes
// from listAllRobots/listAllManufacturers/listAllUseCases now going through
// governed reads that carry their own `revalidate` (see lib/api-client.ts):
// Next's per-fetch Data Cache still applies within a force-dynamic route
// whenever the fetch itself sets `next: { revalidate }`, so repeated crawl
// hits within the TTL reuse the cached catalogue data instead of re-querying
// Neon, without changing this route's build-time behaviour at all.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // WS8.2 / R8 — one authoritative origin resolver for every machine surface.
  const origin = siteUrl();

  // WS8.5 / R23 — enumerate the ENTIRE published canonical set of every public
  // entity type (robots, manufacturers, use cases), paginated via the governed
  // reads. No 100-entity ceiling.
  const [robots, manufacturers, useCases, lines] = await Promise.all([
    listAllRobots(),
    listAllManufacturers(),
    listAllUseCases(),
    listAllProductLines(),
  ]);

  const core: MetadataRoute.Sitemap = [
    { url: `${origin}/`, changeFrequency: "daily", priority: 1 },
    { url: `${origin}/robots`, changeFrequency: "daily", priority: 0.9 },
    // SEO-05: the current-offers page, released with its six incoming links. No
    // lastModified: it is a projection of the list read, never a build date.
    ...(AVAILABILITY_LIVE
      ? [{ url: `${origin}${AVAILABILITY_PATH}`, changeFrequency: "daily" as const, priority: 0.8 }]
      : []),
    { url: `${origin}/manufacturers`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${origin}/use-cases`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${origin}/about`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const robotPages: MetadataRoute.Sitemap = robots.map((r) => ({
    url: `${origin}/robots/${r.slug}`,
    ...lastMod(r.updated_at),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const mfrPages: MetadataRoute.Sitemap = manufacturers.map((m) => ({
    url: `${origin}/manufacturers/${m.slug}`,
    ...lastMod(m.updated_at),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  // Use-case list items carry no `updated_at`, so lastModified is honestly
  // omitted (never fabricated).
  const useCasePages: MetadataRoute.Sitemap = useCases.map((u) => ({
    url: `${origin}/use-cases/${u.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  // DR-L1: published product lines. A line has no timestamp of its own, so lastModified is
  // the newest `updated_at` among its published member robots, or omitted when none is known.
  const updatedBySlug = new Map(robots.map((r) => [r.slug, r.updated_at]));
  const linePages: MetadataRoute.Sitemap = lines.map((l) => {
    const stamps = l.robot_slugs
      .map((s) => updatedBySlug.get(s))
      .filter((v): v is string => !!v && !Number.isNaN(new Date(v).getTime()))
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    return {
      url: `${origin}/lines/${l.slug}`,
      ...lastMod(stamps[0]),
      changeFrequency: "weekly",
      priority: 0.7,
    };
  });

  // SEO-04: the curated "A vs B" pages — the same bounded set robot pages link to.
  const pairPages: MetadataRoute.Sitemap = curatedPairPaths(robots).map((path) => ({
    url: `${origin}${path}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  // ADR-027: regional research resources appear ONLY once published (closed and
  // preview-only resources must not be discoverable); lastModified is the real
  // latest evidence date, never the render time.
  const researchPages = await researchSitemapEntries(origin, (region) =>
    fetchResearchProjection(region, { mode: "published" }),
  );

  // The Research hub exists only while at least one resource is published, so it
  // joins the sitemap together with the first one (no lastModified: it is an index).
  const researchHub: MetadataRoute.Sitemap =
    researchPages.length > 0
      ? [{ url: `${origin}/research`, changeFrequency: "weekly", priority: 0.7 }]
      : [];

  // DR-I1: published editorial insights only (drafts are never exported). The index joins with the first one.
  const insightPages: MetadataRoute.Sitemap =
    publishedInsights.length > 0
      ? [
          { url: `${origin}/insights`, changeFrequency: "weekly", priority: 0.6 },
          ...publishedInsights.map((i) => ({
            url: `${origin}${insightPath(i.slug)}`,
            lastModified: i.updatedAt,
            changeFrequency: "monthly" as const,
            priority: 0.6,
          })),
        ]
      : [];

  // Grouped by entity type. At catalogue scale this is one file; Next's
  // generateSitemaps() is the split-by-type path when the catalogue grows.
  return [...core, ...robotPages, ...linePages, ...mfrPages, ...useCasePages, ...pairPages, ...researchHub, ...researchPages, ...insightPages];
}
