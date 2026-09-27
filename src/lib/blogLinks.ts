// Pure helpers that choose the internal links shown on every blog post:
// one relevant service page + four suburb pages. Deterministic per slug.
import { SUBURBS } from "./site";
import { slugifySuburb } from "./suburbLinks";

export type ServiceLink = { href: string; anchor: string; lead: string };

const GENERAL: ServiceLink = { href: "/services", anchor: "our full range of plumbing services", lead: "See" };

// Topics with no dedicated service page go to /services.
const NO_MATCH = /rough-in|septic|rainwater|choose-a-plumber|how-to-choose|stormwater-drain-installation|sewer-connection|bathroom-renovation|backflow|water-pressure/;

const RULES: { test: RegExp; link: ServiceLink }[] = [
  { test: /relin/, link: { href: "/services/drain-relining", anchor: "our drain relining service", lead: "Talk to us about" } },
  { test: /cctv|camera|excavation/, link: { href: "/services/cctv-drain-inspections", anchor: "a CCTV drain inspection", lead: "Book" } },
  { test: /gas-leak|gas-repair|gas-compliance/, link: { href: "/services/gas-repairs", anchor: "licensed gas repairs", lead: "Book" } },
  { test: /tap|toilet|cistern/, link: { href: "/services/leaking-taps-toilets", anchor: "toilet and tap repairs", lead: "Book" } },
  { test: /leak/, link: { href: "/services/leak-detection", anchor: "non-invasive leak detection", lead: "Book" } },
  { test: /burst/, link: { href: "/services/burst-pipes", anchor: "24/7 burst pipe repairs", lead: "Call us for" } },
  { test: /drain|sewer|blocked/, link: { href: "/services/blocked-drains", anchor: "same-day blocked drain clearing", lead: "Book" } },
  { test: /hot-water|hot water|heat-pump/, link: { href: "/services/gas-installations", anchor: "hot water unit installation", lead: "Ask about" } },
  { test: /gas-meter|install|gas-vs/, link: { href: "/services/gas-installations", anchor: "licensed gas installations", lead: "Book" } },
  { test: /gas/, link: { href: "/services/gas-repairs", anchor: "licensed gas repairs", lead: "Book" } },
];

export function getBlogServiceLink(slug: string, category = ""): ServiceLink {
  const s = slug.toLowerCase();
  if (NO_MATCH.test(s)) return GENERAL;
  const hay = `${s} ${category.toLowerCase()}`;
  return RULES.find((r) => r.test.test(hay))?.link ?? GENERAL;
}

const PRIORITY = ["Box Hill", "Croydon", "Ringwood", "Mount Waverley"];
// All 6 pairs — each priority suburb appears in 3 of 6 (half of posts).
const PAIRS: [number, number][] = [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2]];
const OTHERS = SUBURBS.filter((s) => !PRIORITY.includes(s));

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

export type SuburbAnchor = { suburb: string; href: string; anchor: string };

export function getBlogSuburbLinks(slug: string): SuburbAnchor[] {
  const h = hash("k" + slug);
  const [a, b] = PAIRS[h % PAIRS.length];
  const i = Math.floor(h / 7) % OTHERS.length;
  const j = (i + Math.floor(OTHERS.length / 2)) % OTHERS.length;
  return [PRIORITY[a], PRIORITY[b], OTHERS[i], OTHERS[j]].map((s) => ({
    suburb: s,
    href: `/areas/${slugifySuburb(s)}`,
    anchor: `Plumber in ${s}`,
  }));
}
