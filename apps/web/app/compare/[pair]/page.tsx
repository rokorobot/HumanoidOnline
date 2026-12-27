// SEO-04 — clean, indexable "A vs B" page: /compare/<a>-vs-<b> (slugs sorted).
// The same comparison as /compare?ids=a,b (whose canonical points here), rendered at a
// stable path search engines can rank. Reverse order permanently redirects to the
// sorted path; a pair that does not resolve to two published robots is a 404.
// View-state changes inside CompareView navigate to /compare?ids=… as before.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";

import { compareRobots } from "@/lib/api-client";
import { pairPath, pairPublished, parsePair } from "@/lib/compare-pairs";
import { contextTable, contextualLinks } from "@/lib/seo-context";
import { listAllRobots } from "@/lib/seo";
import { ContextLinks } from "@/components/ContextLinks";
import { fitDescription, fitTitle } from "@/lib/meta-text";
import { absoluteUrl } from "@/lib/site";
import { SectionIndex } from "@/components/SectionIndex";
import { SiteNav } from "@/components/SiteNav";
import { SystemHeader } from "@/components/SystemHeader";
import { CompareView } from "../CompareView";
import { slimForClient } from "../slim";
import "../compare.css";

export const dynamic = "force-dynamic";

// One API read per request, shared by generateMetadata and the page.
const loadPair = cache(async (segment: string) => {
  const pair = parsePair(segment);
  if (!pair) return null;
  const data = await compareRobots(pair);
  return data && data.robots.length === 2 ? data : null;
});

// "Unitree H2", not "Unitree Robotics Unitree H2"; "1X Technologies NEO" when the name lacks the maker.
function label(r: { name: string; manufacturer: { name: string } }): string {
  const first = r.manufacturer.name.split(/\s+/)[0].toLowerCase();
  return r.name.toLowerCase().startsWith(first) ? r.name : `${r.manufacturer.name.split(/\s+/)[0]} ${r.name}`;
}

export async function generateMetadata({ params }: { params: Promise<{ pair: string }> }): Promise<Metadata> {
  const { pair } = await params;
  const data = await loadPair(pair);
  if (!data) return { title: "Not found" };
  const [a, b] = data.robots.map(label);
  const [x, y] = data.robots.map((r) => r.slug);
  return {
    title: fitTitle(`${a} vs ${b}: Specs, Price & Availability`),
    description: fitDescription(
      `${a} vs ${b}: side-by-side comparison of specs, price, commercial availability and deployment evidence.`,
      "Every value links to its source; unknown stays unknown.",
    ),
    alternates: { canonical: absoluteUrl(pairPath(x, y)) },
  };
}

export default async function PairComparePage({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const parsed = parsePair(pair);
  if (!parsed) notFound();
  const canonical = pairPath(...parsed);
  if (canonical !== `/compare/${decodeURIComponent(pair)}`) permanentRedirect(canonical);
  const data = await loadPair(pair);
  if (!data) notFound();
  const [a, b] = data.robots.map(label);
  const related = await relatedComparisons(canonical, data.robots.map((r) => r.slug));

  return (
    <>
      <SystemHeader
        title="COMPARISON MATRIX"
        fields={[
          { value: 2, label: "" },
          { value: "PLATFORMS SELECTED", label: "" },
        ]}
      />
      <div className="wrap">
        <SiteNav active="compare" />

        <div className="pagebar">
          <div>
            <SectionIndex>COMPARE — SIDE BY SIDE</SectionIndex>
            <h1>
              {a} vs {b}
            </h1>
            <p>
              <Link href={`/robots/${data.robots[0].slug}`}>{a}</Link> and{" "}
              <Link href={`/robots/${data.robots[1].slug}`}>{b}</Link> compared on specs, price,
              availability and deployment evidence.
            </p>
          </div>
        </div>

        <CompareView
          data={slimForClient(data)}
          ids={data.robots.map((r) => r.slug)}
          state={{ ref: null, units: "metric", view: "matrix", region: null, market: null }}
          context={{ region: null, market: null, applicable: null, marketCodes: null }}
        />

        {related.length > 0 && (
          <section className="blk" aria-labelledby="related-comparisons" data-testid="related-comparisons">
            <SectionIndex>RELATED COMPARISONS</SectionIndex>
            <h2 id="related-comparisons">Related comparisons</h2>
            <ContextLinks links={related} />
          </section>
        )}
      </div>
    </>
  );
}

// SEO-05: reviewed related comparisons for this pair (lib/seo-context.ts). A pair target
// is offered only while both of its robots are published, checked against the cached
// catalogue read the robot pages and sitemap already share (one read, never one request
// per candidate). The catalogue is read only for pages that have a pair target; if that
// read fails, pair targets are suppressed and the page still renders.
async function relatedComparisons(source: string, slugs: string[]) {
  const entries = contextTable()[source] ?? [];
  if (entries.length === 0) return [];
  const published = new Set([source, "/compare"]);
  const pairTargets = entries.map((e) => e.href).filter((h) => h.startsWith("/compare/"));
  if (pairTargets.length > 0) {
    const catalogue = await listAllRobots().catch(() => null);
    const live = new Set((catalogue ?? []).map((r) => r.slug));
    for (const href of pairTargets) if (pairPublished(href, live)) published.add(href);
  }
  // The intro already links both robot records; never repeat an equivalent content link.
  const existing = new Set(slugs.map((s) => `/robots/${s}`));
  return contextualLinks(source, published, existing);
}
