// SEO-05 — reviewed contextual links (internal-linking manifest, 2026-12-27 review).
//
// A small static table of editorially reviewed links, not a crawler or a model call: each
// row was checked against the governed catalogue and the server HTML. Rows the review
// held, and links the pages already render (Keep rows), are deliberately absent here.
// The search data that informed the review stays outside the application.
//
// Server-side only. Callers pass the set of destinations they already know to be
// published (from a governed read they already make, or a route that always exists) and
// the links their content already renders, so a stale or duplicate destination is
// suppressed. Pure: same input -> same output.

/** The dedicated availability page (Tier 1). */
export const AVAILABILITY_PATH = "/robots/available";
/** The buyer requirements wizard (Tier 1). */
export const WIZARD_PATH = "/find-a-humanoid";

/**
 * Complete feature switch for SEO-05 change set 2. On: /robots/available renders, it has
 * one sitemap entry and the six "After launch" links render. Off: the route answers 404
 * with noindex and no canonical, the sitemap entry and all six links are gone, and the
 * page makes no API read. See docs/reviews/SEO-05_CONTEXTUAL_LINKS_AND_AVAILABILITY.md §6.
 */
export const AVAILABILITY_LIVE = true;

export type Tier = 1 | 2 | 3;

/**
 * Link tier of a public path. 1 = model profiles, the requirements wizard and the
 * availability page; 2 = catalogue, comparison hub, manufacturers, use cases, product
 * lines and regional reports; 3 = pair comparisons and editorial articles. Utility pages
 * (home, about, contact, policies) and query-state URLs sit outside the ranking (null).
 */
export function tierOf(path: string): Tier | null {
  if (!path.startsWith("/") || path.includes("?") || path.includes("#")) return null;
  if (path === AVAILABILITY_PATH || path === WIZARD_PATH) return 1;
  if (/^\/robots\/[^/]+$/.test(path)) return 1;
  if (
    path === "/robots" ||
    path === "/compare" ||
    path === "/research" ||
    /^\/(manufacturers|use-cases)(\/[^/]+)?$/.test(path) ||
    /^\/lines\/[^/]+$/.test(path) ||
    /^\/research\/humanoid-availability\/[^/]+$/.test(path)
  ) {
    return 2;
  }
  if (/^\/compare\/[^/]+-vs-[^/]+$/.test(path) || /^\/insights(\/[^/]+)?$/.test(path)) return 3;
  return null;
}

export type Placement = "intro" | "filters" | "after-tool" | "offers" | "deployments" | "regional" | "related";

export interface ContextEntry {
  href: string;
  anchor: string;
  /** Text around the anchor; it must not imply a preselected task, region or stock. */
  before?: string;
  after?: string;
  placement: Placement;
  /** An "After launch" row: rendered only while AVAILABILITY_LIVE is on. */
  availability: boolean;
}

const regional = (): ContextEntry => ({
  href: AVAILABILITY_PATH,
  anchor: "review offers across all regions",
  before: "This report covers one region. You can also ",
  after: " on one page, listing every robot with a current offer on record.",
  placement: "regional",
  availability: true,
});

const toCompareHub: ContextEntry = {
  href: "/compare",
  anchor: "compare other humanoid robots",
  before: "You can also ",
  after: " side by side.",
  placement: "related",
  availability: false,
};

// The general wizard starts blank: the reader chooses the task and country.
const WIZARD_NOTE = " in the buyer wizard. It starts blank, so you choose the task and country.";

// Reviewed rows only (Add and After launch). Keys are canonical source paths.
const TABLE: Readonly<Record<string, readonly ContextEntry[]>> = {
  "/manufacturers": [
    {
      href: AVAILABILITY_PATH,
      anchor: "humanoid robots currently available",
      before: "Looking for a robot you can obtain now? See the ",
      after: ", with how each can be obtained and where its offer is recorded.",
      placement: "intro",
      availability: true,
    },
  ],
  "/robots": [
    {
      href: AVAILABILITY_PATH,
      anchor: "check current purchase and rental offers",
      before: "Only want robots with a current offer? You can ",
      after: " on one page.",
      placement: "filters",
      availability: true,
    },
  ],
  "/compare": [
    {
      href: AVAILABILITY_PATH,
      anchor: "check which models have current offers",
      before: "Not sure which robots to compare? You can ",
      after: " first.",
      placement: "after-tool",
      availability: true,
    },
  ],
  "/robots/1x-neo": [
    {
      href: WIZARD_PATH,
      anchor: "describe your deployment requirements",
      before: "Not sure NEO fits? You can ",
      after: WIZARD_NOTE,
      placement: "offers",
      availability: false,
    },
  ],
  "/robots/engineered-arts-ameca": [
    {
      href: WIZARD_PATH,
      anchor: "describe your event requirements",
      before: "Planning an event or exhibit? You can ",
      after: WIZARD_NOTE,
      placement: "offers",
      availability: false,
    },
  ],
  "/robots/agility-digit": [
    {
      href: WIZARD_PATH,
      anchor: "submit a warehouse robotics brief",
      before: "Evaluating humanoids for a warehouse? You can ",
      after: WIZARD_NOTE,
      placement: "deployments",
      availability: false,
    },
  ],
  "/research/humanoid-availability/europe": [regional()],
  "/research/humanoid-availability/north-america": [regional()],
  "/research/humanoid-availability/asia": [regional()],
  "/compare/1x-neo-vs-unitree-h2": [toCompareHub],
  "/compare/boston-dynamics-atlas-electric-vs-unitree-g1": [toCompareHub],
  "/compare/unitree-g1-vs-unitree-r1": [
    {
      href: "/compare/boston-dynamics-atlas-electric-vs-unitree-g1",
      anchor: "Unitree G1 Basic vs Boston Dynamics Atlas (electric)",
      placement: "related",
      availability: false,
    },
  ],
  "/compare/1x-neo-vs-figure-03": [
    {
      href: "/compare/1x-neo-vs-unitree-h2",
      anchor: "1X NEO vs Unitree H2",
      placement: "related",
      availability: false,
    },
  ],
};

/** Every reviewed edge, for tests and the release check. */
export function contextTable(): Readonly<Record<string, readonly ContextEntry[]>> {
  return TABLE;
}

/**
 * The reviewed links for one page. Empty unless the source is a canonical path the caller
 * knows is published. A link is dropped when its destination is not known to be published,
 * when the page's content already links there, when it would point at itself, or when it
 * is an "After launch" row while the availability route is held.
 */
export function contextualLinks(
  source: string,
  published: ReadonlySet<string>,
  existingContent: ReadonlySet<string> = new Set(),
  availabilityLive: boolean = AVAILABILITY_LIVE,
  placement?: Placement,
): ContextEntry[] {
  if (tierOf(source) === null || !published.has(source)) return [];
  const seen = new Set<string>();
  return (TABLE[source] ?? []).filter((e) => {
    if (placement && e.placement !== placement) return false;
    if (e.availability && !availabilityLive) return false;
    if (e.href === source || !published.has(e.href) || existingContent.has(e.href)) return false;
    if (seen.has(e.href)) return false;
    seen.add(e.href);
    return true;
  });
}

/**
 * Robots for the availability page: those with at least one commercially accessible mode
 * (the API's canonical `available_modes`, the same rule as the home page's "Obtainable
 * now"), sorted by display name, then slug. A mode is a way to obtain the robot, never a
 * stock or delivery claim. The input is not mutated.
 */
export function offerRows<T extends { slug: string; name: string; available_modes: readonly string[] }>(
  robots: readonly T[],
): T[] {
  return robots
    .filter((r) => Array.isArray(r.available_modes) && r.available_modes.length > 0)
    .sort((a, b) => a.name.localeCompare(b.name, "en") || a.slug.localeCompare(b.slug, "en"));
}
