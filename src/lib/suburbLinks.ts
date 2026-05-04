// Pure helpers that build the internal-link sets shown on each suburb page.
// Extracted so they can be audited by tests without rendering React.

import { SUBURBS } from "./site";
import { SUBURB_META, type SuburbMeta } from "./suburbs";

export const slugifySuburb = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export type SuburbLink = { suburb: string; href: string; anchor: string };

// Each anchor is parameterised on the SOURCE suburb as well as the target,
// so anchor text never collides across the site.
const sameRegionPhrasings = (m: SuburbMeta, src: string) => [
  `From ${src}: ${m.name} ${m.postcode} plumbers — local help with ${m.problem}`,
  `${src} to ${m.name}: plumber for ${m.problem} near ${m.landmark}`,
  `${src} team in ${m.name} ${m.postcode} — licensed work on ${m.housing}`,
  `${src}-based same-day ${m.name} plumber covering ${m.problem}`,
];

const otherNearbyPhrasings = (m: SuburbMeta, src: string) => [
  `${src} crew also serving ${m.name} ${m.postcode} for ${m.problem}`,
  `${m.name} plumbing — ${m.region} response from the ${src} team`,
];

const coverageGridPhrasings = (m: SuburbMeta, src: string) => [
  `${src} → ${m.name} ${m.postcode}: plumber for ${m.problem}`,
  `${src} dispatch to ${m.name} — emergency plumbing near ${m.landmark}`,
  `Local ${m.name} plumber from our ${src} run — ${m.housing}`,
  `${src} & ${m.name} ${m.postcode} — blocked drains, gas & burst pipes`,
];

const coverageChipAnchors = (target: string, src: string, m: SuburbMeta | undefined) => [
  `${target} plumber from ${src}`,
  `Plumbing ${target} ${m?.postcode ?? ""} (via ${src})`.replace(/\s+/g, " ").trim(),
  `${target} same-day plumbing — ${src} team`,
  `Licensed plumber in ${target} (${src} dispatch)`,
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
    const phrasings = sameRegionPhrasings(m, suburb);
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
    const anchors = coverageGridPhrasings(m, suburb);
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: anchors[i % anchors.length] });
  });

  // 4. Coverage chips — other nearby
  otherNearby.forEach((s, i) => {
    const m = SUBURB_META[s];
    const anchors = coverageChipAnchors(s, suburb, m);
    links.push({ suburb: s, href: `/areas/${slugifySuburb(s)}`, anchor: anchors[i % anchors.length] });
  });

  return links;
}
