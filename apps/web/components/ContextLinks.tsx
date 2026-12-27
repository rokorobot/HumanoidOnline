// SEO-05 — renders reviewed contextual links (lib/seo-context.ts) as ordinary
// server-rendered anchors inside page content. data-seo-context marks them for the
// local release check; there is no hidden, footer or repeated placement.
import Link from "next/link";

import type { ContextEntry } from "@/lib/seo-context";

export function ContextLinks({ links, className = "note" }: { links: ContextEntry[]; className?: string }) {
  if (links.length === 0) return null;
  return (
    <>
      {links.map((l) => (
        <p key={l.href} className={className} data-testid="seo-context">
          {l.before}
          <Link href={l.href} data-seo-context="1" style={{ textDecoration: "underline" }}>
            {l.anchor}
          </Link>
          {l.after}
        </p>
      ))}
    </>
  );
}
