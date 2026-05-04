// Pure helpers that build the internal-link sets shown on each suburb page.
// Extracted so they can be audited by tests without rendering React.

import { SUBURBS } from "./site";
import { SUBURB_META, type SuburbMeta } from "./suburbs";

export const slugifySuburb = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export type SuburbLink = { suburb: string; href: string; anchor: string };

const sameRegionPhrasings = (m: SuburbMeta) => [
  `${m.name} ${m.postcode} plumbers — local help with ${m.problem}`,
  `Plumber in ${m.name} for ${m.problem} near ${m.landmark}`,
  `Licensed plumbing in ${m.name} ${m.postcode} — ${m.housing}`,
  `Same-day ${m.name} plumber covering ${m.problem}`,
];

const otherNearbyPhrasings = (m: SuburbMeta, suburb: string) => [
  `Also serving ${m.name} ${m.postcode} for ${m.problem}`,
  `${m.name} plumbing — ${m.region} response from the ${suburb} team`,
];

const coverageGridPhrasings = (m: SuburbMeta) => [
  `Plumber ${m.name} ${m.postcode} — ${m.problem}`,
  `${m.name} emergency plumbing near ${m.landmark}`,
  `Local ${m.name} plumber for ${m.housing}`,
  `${m.name} ${m.postcode} blocked drains, gas & burst pipes`,
];

const coverageChipAnchors = (s: string, m: SuburbMeta | undefined) => [
  `${s} plumber`,
  `Plumbing ${s} ${m?.postcode ?? ""}`.trim(),
  `${s} same-day plumbing`,
  `Licensed plumber in ${s}`,
];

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

  // 1. Body "Streets and suburbs we cover near X" — first 4 same-region
  sameRegion.slice(0, 4).forEach((s, i) => {
    const m = SUBURB_META[s];
    if (!m) return;
    const phrasings = sameRegionPhrasings(m);
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: phrasings[i % phrasings.length] });
  });

  // 2. Body "Streets and suburbs we cover near X" — first 2 other nearby
  otherNearby.slice(0, 2).forEach((s, i) => {
    const m = SUBURB_META[s];
    if (!m) return;
    const phrasings = otherNearbyPhrasings(m, suburb);
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: phrasings[i % phrasings.length] });
  });

  // 3. Coverage grid — full same-region
  sameRegion.forEach((s, i) => {
    const m = SUBURB_META[s];
    if (!m) return;
    const anchors = coverageGridPhrasings(m);
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: anchors[i % anchors.length] });
  });

  // 4. Coverage chips — other nearby
  otherNearby.forEach((s, i) => {
    const m = SUBURB_META[s];
    const anchors = coverageChipAnchors(s, m);
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: anchors[i % anchors.length] });
  });

  return links;
}
