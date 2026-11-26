#!/usr/bin/env node
/**
 * Generates public/sitemap.xml and public/robots.txt from canonical route data.
 *
 * Run:   node scripts/generate-sitemap.mjs
 * Output: public/sitemap.xml, public/robots.txt
 *
 * Re-run whenever you add/remove suburbs, services, or static pages.
 */
import { writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const SITE_URL = "https://joplumbing.com.au";
// <lastmod> is only written for pages with a real, page-specific date (see
// LASTMOD below). It is never derived from the build date: a date that changes
// on every build tells search engines nothing.

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// --- Static pages -----------------------------------------------------------
const staticPages = [
  { path: "/",          priority: 1.0, changefreq: "weekly"  },
  { path: "/about",     priority: 0.7, changefreq: "monthly" },
  { path: "/services",  priority: 0.9, changefreq: "monthly" },
  { path: "/areas",     priority: 0.7, changefreq: "monthly" },
  { path: "/pricing",   priority: 0.8, changefreq: "monthly" },
  { path: "/reviews",   priority: 0.7, changefreq: "weekly"  },
  { path: "/learning-centre", priority: 0.8, changefreq: "weekly"  },
  { path: "/estimate",  priority: 0.9, changefreq: "monthly" },
  { path: "/contact",   priority: 0.9, changefreq: "monthly" },
  { path: "/emergency-plumber-melbourne",  priority: 0.9, changefreq: "weekly" },
  { path: "/24-hour-plumber-melbourne",    priority: 0.9, changefreq: "weekly" },
  { path: "/property-managers",            priority: 0.8, changefreq: "monthly" },
  { path: "/trusted-partners",             priority: 0.6, changefreq: "monthly" },
];

// --- Services ---------------------------------------------------------------
const services = [
  "blocked-drains",
  "cctv-drain-inspections",
  "drain-relining",
  "burst-pipes",
  "leak-detection",
  "gas-repairs",
  "gas-installations",
  "leaking-taps-toilets",
];

// --- Suburbs (parsed from src/lib/suburbs.ts) -------------------------------
const suburbsSrc = readFileSync(resolve(root, "src/lib/suburbs.ts"), "utf8");
const suburbNames = [...suburbsSrc.matchAll(/"([^"]+)":\s*\{\s*name:\s*"([^"]+)"/g)]
  .map((m) => m[2]);

if (suburbNames.length === 0) {
  console.error("⚠️  No suburbs parsed from src/lib/suburbs.ts");
  process.exit(1);
}

// --- South-east Melbourne suburbs (src/lib/southEastSuburbs.ts) --------------
const southEastSuburbs = [
  "berwick", "cranbourne", "clyde", "clyde-north",
  "officer", "hampton-park", "narre-warren", "pakenham",
];

// Page-specific dates: when the page was created or its content last changed.
const LASTMOD = Object.fromEntries(southEastSuburbs.map((s) => [`/areas/${s}`, "2026-11-27"]));

// --- Blog posts (currently published) --------------------------------------
const blogPosts = [
  "3-ways-to-block-a-bathtub-drain-without-using-a-plug",
  "cracked-pipes-signs-causes-repairs-melbourne",
  "smelly-bathroom-drain-causes-fixes",
  "hot-water-changeover-cost-melbourne",
  "rainwater-tank-installation-cost-melbourne",
  "sewer-connection-cost-melbourne",
  "bathroom-renovation-plumbing-cost-melbourne",
  "hydronic-heating-installation-cost-melbourne",
  "gas-meter-upgrade-cost-melbourne",
  "septic-system-cost-melbourne",
  "new-build-rough-in-plumbing-cost-melbourne",
  "backflow-prevention-device-cost-melbourne",
  "stormwater-drain-installation-cost-melbourne",
  "how-to-choose-a-plumber-melbourne",
  "burst-pipes-home-insurance-australia",
  "gas-compliance-vba-melbourne",
  "low-water-pressure-causes-melbourne",
  "cost-install-replace-toilet-melbourne",
  "tree-roots-in-drains-melbourne",
  "cost-replace-sewer-line-melbourne",
  "gas-vs-electric-vs-heat-pump-hot-water",
  "no-hot-water-troubleshooting-melbourne",
  "how-much-replace-hot-water-system-melbourne",
  "gas-repairs-installation-cost-melbourne",
  "gas-leak-warning-signs-what-to-do",
  "pipe-relining-methods-reviewed",
  "best-blocked-drain-plumbers-melbourne",
  "hidden-water-leak-signs",
  "drain-relining-cost-melbourne",
  "drain-relining-vs-replacement",
  "cctv-inspection-vs-excavation",
  "drain-blockage-warning-signs",
  "blocked-drain-cost-melbourne",
];

// --- Build XML --------------------------------------------------------------
const urls = [
  ...staticPages.map((p) => ({ ...p })),
  ...services.map((s) => ({ path: `/services/${s}`, priority: 0.9, changefreq: "monthly" })),
  ...suburbNames.map((n) => ({ path: `/areas/${slugify(n)}`, priority: 0.8, changefreq: "monthly" })),
  ...southEastSuburbs.map((s) => ({ path: `/areas/${s}`, priority: 0.8, changefreq: "monthly" })),
  ...blogPosts.map((s) => ({ path: `/blog/${s}`, priority: 0.5, changefreq: "monthly" })),
];

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map(
      ({ path, priority, changefreq }) =>
        `  <url>\n` +
        `    <loc>${SITE_URL}${path}</loc>\n` +
        (LASTMOD[path] ? `    <lastmod>${LASTMOD[path]}</lastmod>\n` : "") +
        `    <changefreq>${changefreq}</changefreq>\n` +
        `    <priority>${priority.toFixed(1)}</priority>\n` +
        `  </url>`
    )
    .join("\n") +
  `\n</urlset>\n`;

writeFileSync(resolve(root, "public/sitemap.xml"), xml);

// --- robots.txt -------------------------------------------------------------
const robots =
  `# https://joplumbing.com.au/robots.txt\n` +
  `User-agent: *\n` +
  `Allow: /\n` +
  `\n` +
  `# Internal-only tools — keep out of the index\n` +
  `Disallow: /internal/\n` +
  `Disallow: /blog-admin\n` +
  `\n` +
  `# Search Atlas / BuzzLink crawlers\n` +
  `User-agent: SearchAtlas\n` +
  `Allow: /\n` +
  `\n` +
  `User-agent: Googlebot\n` +
  `Allow: /\n` +
  `\n` +
  `Sitemap: ${SITE_URL}/sitemap.xml\n`;

writeFileSync(resolve(root, "public/robots.txt"), robots);

console.log(`✅ sitemap.xml written (${urls.length} URLs)`);
console.log(`✅ robots.txt written`);
