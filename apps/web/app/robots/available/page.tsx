// SEO-05 — /robots/available: which humanoid robots currently have an offer on record.
//
// A read-only projection of the public catalogue: every published robot whose canonical
// `available_modes` is non-empty (the home page's "Obtainable now" rule, without its
// slice of eight), sorted by display name, then slug. A mode is a way to obtain a robot,
// never a stock or delivery claim; per-offer status, region, seller and evidence stay on
// each model record's offer board, which every row links to. Nothing is computed here.
//
// A static segment takes precedence over /robots/[slug], so `available` is a reserved
// robot slug (guarded by __tests__/robots-available.test.tsx). /robots stays the full
// catalogue. An API failure throws to the error boundary; it is never shown as zero supply.
// With AVAILABILITY_LIVE off the route answers 404, exactly as if it had never shipped.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getMarketSnapshot } from "@/lib/api-client";
import { formatObservedDate, modeLabel } from "@/lib/format";
import { listAllRobots } from "@/lib/seo";
import { AVAILABILITY_LIVE, AVAILABILITY_PATH, WIZARD_PATH, offerRows } from "@/lib/seo-context";
import { absoluteUrl } from "@/lib/site";
import type { RobotListItem } from "@/lib/types";
import { PriceStateCard } from "@/components/PricingState";
import { RobotThumb } from "@/components/RobotThumb";
import { SectionIndex } from "@/components/SectionIndex";
import { SiteNav } from "@/components/SiteNav";
import { StatusBracket } from "@/components/StatusBadge";
import { SystemHeader } from "@/components/SystemHeader";
import { SystemLabel } from "@/components/SystemLabel";

export const dynamic = "force-dynamic";

// AVAILABILITY_LIVE is the complete feature switch: off, this route is a 404 (noindex, no
// canonical), the sitemap entry and the six incoming links disappear, and no API read runs.
export function generateMetadata(): Metadata {
  if (!AVAILABILITY_LIVE) return { title: "Not found", robots: { index: false, follow: false } };
  return {
    title: "Humanoid Robots Currently Available",
    description:
      "Humanoid robots with a current offer on record: how each can be obtained, the headline price with its seller and region, and a link to the full evidence.",
    alternates: { canonical: absoluteUrl(AVAILABILITY_PATH) },
  };
}

export default async function AvailableRobotsPage() {
  if (!AVAILABILITY_LIVE) notFound();
  const [robots, snapshot] = await Promise.all([listAllRobots(), getMarketSnapshot()]);
  const rows = offerRows(robots);
  // The database's own record of the last public catalogue change; omitted when unknown.
  const updated = formatObservedDate(snapshot.latest_catalogue_updated_at);

  return (
    <>
      <SystemHeader
        title="CURRENT OFFERS"
        fields={[
          { value: rows.length, label: "" },
          { value: rows.length === 1 ? "ROBOT WITH AN OFFER" : "ROBOTS WITH AN OFFER", label: "" },
          ...(updated ? [{ label: "CATALOGUE UPDATED", value: updated }] : []),
        ]}
      />
      <div className="wrap">
        <SiteNav active="robots" />

        <div className="pagebar">
          <div>
            <SectionIndex>CATALOGUE — CURRENT OFFERS</SectionIndex>
            <h1>Which humanoid robots are currently available?</h1>
          </div>
          {updated && <span className="meta" data-testid="catalogue-updated">CATALOGUE UPDATED {updated}</span>}
        </div>

        <section className="blk" aria-labelledby="what-counts">
          <h2 id="what-counts">What counts as an offer</h2>
          <p>
            A robot is listed here when its catalogue record holds at least one current offer that is
            not marked unavailable or discontinued. Each offer is one way to obtain the robot, such as
            purchase, rental, lease, subscription or robot-as-a-service, from one seller in one market.
          </p>
          <p>
            Listed does not mean in stock or ready for immediate delivery. An offer may be a waitlist,
            a preorder, or a request for a quote, and it applies only to the market it was recorded
            for. Open a robot&apos;s record to see each offer&apos;s status, region, seller, price and
            evidence together.
          </p>
        </section>

        <section className="blk" aria-labelledby="robots-with-offers">
          <div className="blk-head">
            <div>
              <SectionIndex>01 — ROBOTS WITH A CURRENT OFFER</SectionIndex>
              <h2 id="robots-with-offers">Robots with a current offer</h2>
            </div>
            <SystemLabel>Sorted by name — a display order, never a ranking</SystemLabel>
          </div>
          {rows.length > 0 ? <AvailableBoard robots={rows} /> : (
            <div className="empty-state" data-testid="available-empty">
              <p>No robot in the catalogue has a current offer on record right now.</p>
              <p>
                That is a statement about our records, not about the market. Browse the{" "}
                <Link href="/robots" style={{ textDecoration: "underline" }}>full catalogue</Link> for every
                tracked robot.
              </p>
            </div>
          )}
          <p className="note">
            The headline price is one recorded offer, shown with its seller, market and terms. An
            estimate is labelled as an estimate. Unknown stays unknown, never zero or unavailable.
          </p>
        </section>

        <section className="blk" aria-labelledby="not-sure" style={{ paddingBottom: "var(--ho-sp-8)" }}>
          <h2 id="not-sure">Not sure which robot fits?</h2>
          <p>
            <Link href={WIZARD_PATH} style={{ textDecoration: "underline" }}>
              Describe your requirements in the buyer wizard
            </Link>{" "}
            to see which catalogue robots match your task, country and budget. To ask about one robot,
            open its record and use Request Availability.
          </p>
        </section>
      </div>
    </>
  );
}

// The catalogue board's light register (CatalogueBoard), reduced to the columns that answer
// "can I get it": no compare tray, tabs or counts. Each row claims only what the list read holds.
function AvailableBoard({ robots }: { robots: RobotListItem[] }) {
  return (
    <div className="cat-board" tabIndex={0} role="group" aria-label="Robots with a current offer">
      <table data-testid="available-table">
        <thead>
          <tr>
            <th scope="col">Robot</th>
            <th scope="col">Obtainable as</th>
            <th scope="col">Headline price</th>
            <th scope="col">Maturity</th>
            <th scope="col">
              <span className="sr-only">Offers</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {robots.map((r) => (
            <tr key={r.slug} data-slug={r.slug}>
              <td>
                <div className="cb-robot">
                  <RobotThumb slug={r.slug} name={r.name} image={r.primary_image} />
                  <div>
                    <Link className="cb-name" href={`/robots/${r.slug}`}>
                      {r.name}
                    </Link>
                    <span className="cb-mfr">{r.manufacturer.name}</span>
                  </div>
                </div>
              </td>
              <td>
                <span className="cb-modes" data-enum={r.available_modes.join(",")}>
                  {r.available_modes.map((m) => (
                    <span key={m} className="ob-flap">
                      {modeLabel(m)}
                    </span>
                  ))}
                </span>
              </td>
              <td>
                <PriceStateCard price={r.price_display} />
              </td>
              <td>
                <StatusBracket status={r.commercial_status} />
              </td>
              <td>
                <Link href={`/robots/${r.slug}#pricing`} aria-label={`${r.name}: all offers and evidence`}>
                  Offers →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
