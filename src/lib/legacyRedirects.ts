import { SUBURBS } from "./site";
import { SE_SUBURBS } from "./southEastSuburbs";
import { slugify } from "./slug";

const SUBURB_SLUGS = new Set([...SUBURBS, ...SE_SUBURBS].map(slugify));
const SUBURB_ALIASES: Record<string, string> = { "ringwood-east": "ringwood" };

/** /areas/{slug} when the slug is one of our suburbs, otherwise /areas. */
function suburbTarget(raw: string): string {
  const slug = SUBURB_ALIASES[raw] ?? raw;
  return SUBURB_SLUGS.has(slug) ? `/areas/${slug}` : "/areas";
}

const EXACT: Record<string, string> = {
  "/plumbing/gas-fitter-melbourne": "/services/gas-installations",
  "/plumbing/gas-appliance-repair": "/services/gas-repairs",
  "/plumbing/cctv-drainage-inspections": "/services/cctv-drain-inspections",
  "/plumbing/drain-relining": "/services/drain-relining",
  "/drain-relining": "/services/drain-relining",
  "/plumbing/dishwasher-installations": "/services",
  "/blog/process-and-benefits-of-trenchless-drain-relining": "/services/drain-relining",
  "/2020-03-03/plumbing-tools": "/learning-centre",
  "/blog": "/learning-centre",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/request-callback": "/contact",
  "/past-jobs": "/reviews",
  "/search": "/",
  "/how-long-does-drain-relining-last": "/services/drain-relining",
  "/how-long-does-drain-relining-take": "/services/drain-relining",
  "/plumbing/leak-detection": "/services/leak-detection",
  "/plumbing/burst-pipes": "/services/burst-pipes",
  "/plumbing/blocked-drain": "/services/blocked-drains",
  "/plumbing/leaking-taps-and-toilets": "/services/leaking-taps-toilets",
  "/plumbing/toilet-repairs": "/services/leaking-taps-toilets",
  "/plumbing/toilet-cistern": "/services/leaking-taps-toilets",
  "/plumbing/emergency-plumbing": "/emergency-plumber-melbourne",
};

/** Returns the 301 target for a legacy/trailing-slash path, or null. */
export function getLegacyRedirect(pathname: string): string | null {
  const hadSlash = pathname.length > 1 && pathname.endsWith("/");
  const path = hadSlash ? pathname.replace(/\/+$/, "") || "/" : pathname;
  const lower = path.toLowerCase();

  if (EXACT[lower]) return EXACT[lower];

  const area = lower.match(/^\/(?:vic|service-areas)\/plumber-([a-z0-9-]+)$/);
  if (area) return suburbTarget(area[1]);

  // Old root-level suburb pages: /plumber-ashburton → /areas/ashburton
  const rootArea = lower.match(/^\/plumber-([a-z0-9-]+)$/);
  if (rootArea) return suburbTarget(rootArea[1]);

  // Old dated WordPress posts and day archives: /2017/12/06/modern-plumbing-history
  if (/^\/\d{4}\/\d{2}\/\d{2}(?:\/.*)?$/.test(lower)) return "/learning-centre";

  // Old location pages: /locations/ringwood → /areas/ringwood
  const location = lower.match(/^\/locations\/([a-z0-9-]+)$/);
  if (location) return suburbTarget(location[1]);

  // WordPress web stories and blog category/tag archives.
  if (/^\/web-stories(\/|$)/.test(lower)) return "/learning-centre";
  if (/^\/blog\/(?:category|tag)(\/|$)/.test(lower)) return "/learning-centre";

  if (/^\/plumbing(\/|$)/.test(lower)) return "/services";
  if (/^\/(vic|service-areas)(\/|$)/.test(lower)) return "/areas";

  // Current pages (and old /blog/{slug}/ posts) with a trailing slash → no slash.
  // Unknown blog slugs are then 301'd to /learning-centre by the blog loader.
  if (hadSlash) return path;
  return null;
}
