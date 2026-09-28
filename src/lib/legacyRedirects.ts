import { SUBURBS } from "./site";
import { slugify } from "./slug";

const SUBURB_SLUGS = new Set(SUBURBS.map(slugify));
const SUBURB_ALIASES: Record<string, string> = { "ringwood-east": "ringwood" };

const EXACT: Record<string, string> = {
  "/plumbing/gas-fitter-melbourne": "/services/gas-installations",
  "/plumbing/gas-appliance-repair": "/services/gas-repairs",
  "/plumbing/cctv-drainage-inspections": "/services/cctv-drain-inspections",
  "/plumbing/drain-relining": "/services/drain-relining",
  "/drain-relining": "/services/drain-relining",
  "/plumbing/dishwasher-installations": "/services",
  "/blog/process-and-benefits-of-trenchless-drain-relining": "/services/drain-relining",
  "/2020/03/03/plumbing-tools": "/learning-centre",
};

/** Returns the 301 target for a legacy/trailing-slash path, or null. */
export function getLegacyRedirect(pathname: string): string | null {
  const hadSlash = pathname.length > 1 && pathname.endsWith("/");
  const path = hadSlash ? pathname.replace(/\/+$/, "") || "/" : pathname;
  const lower = path.toLowerCase();

  if (EXACT[lower]) return EXACT[lower];

  const area = lower.match(/^\/(?:vic|service-areas)\/plumber-([a-z0-9-]+)$/);
  if (area) {
    const slug = SUBURB_ALIASES[area[1]] ?? area[1];
    return SUBURB_SLUGS.has(slug) ? `/areas/${slug}` : "/areas";
  }
  if (/^\/plumbing(\/|$)/.test(lower)) return "/services";
  if (/^\/(vic|service-areas)(\/|$)/.test(lower)) return "/areas";

  // Current pages (and old /blog/{slug}/ posts) with a trailing slash → no slash.
  // Unknown blog slugs are then 301'd to /learning-centre by the blog loader.
  if (hadSlash) return path;
  return null;
}
