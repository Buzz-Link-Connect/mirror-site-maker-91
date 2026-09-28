// Pure helpers that build the internal-link sets shown on each suburb page.
// Extracted so they can be audited by tests without rendering React.
//
// Anchor policy (Round 4 SEO): short, natural anchors only — no postcodes,
// landmarks, problem descriptions, arrows or the source suburb name inside
// the <a>. Variation is deterministic so a given source→target pair always
// renders the same anchor.

import { SUBURBS } from "./site";
import { SUBURB_META } from "./suburbs";

export const slugifySuburb = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export type SuburbLink = { suburb: string; href: string; anchor: string };

const hashStr = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
};

// Plain anchor forms only. `salt` varies lightly between page sections.
export const suburbAnchor = (target: string, src: string, salt = "") => {
  const forms = [`Plumber in ${target}`, `${target} plumber`, `Plumbing in ${target}`, target];
  return forms[hashStr(`${src}|${salt}|${target}`) % forms.length];
};

export function getSuburbInternalLinks(suburb: string): SuburbLink[] {
  const meta = SUBURB_META[suburb];
  if (!meta) return [];

  const sameRegion = SUBURBS.filter(
    (s) => s !== suburb && SUBURB_META[s]?.region === meta.region,
  );
  const otherNearby = SUBURBS.filter(
    (s) => s !== suburb && SUBURB_META[s]?.region !== meta.region,
  ).slice(0, 8);

  const links: SuburbLink[] = [];

  // 1. Body "Streets and suburbs we cover near X" — first 4 same-region + 2 other nearby.
  sameRegion.slice(0, 4).forEach((s) => {
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: suburbAnchor(s, suburb, "body") });
  });
  otherNearby.slice(0, 2).forEach((s) => {
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: suburbAnchor(s, suburb, "body") });
  });

  // 2. Coverage grid — same-region minus those already linked in the body list.
  sameRegion.slice(4).forEach((s) => {
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: suburbAnchor(s, suburb, "grid") });
  });

  // 3. Coverage chips — other nearby minus those already linked in the body list.
  otherNearby.slice(2).forEach((s) => {
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: suburbAnchor(s, suburb, "chip") });
  });

  return links;
}
