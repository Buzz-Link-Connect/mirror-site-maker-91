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
  "springvale", "beaconsfield", "koo-wee-rup", "emerald", "bunyip",
];

// Page-specific dates: when the page was created or its content last changed.
const LASTMOD = Object.fromEntries(southEastSuburbs.map((s) => [`/areas/${s}`, "2026-11-27"]));

// --- Blog posts (currently published) --------------------------------------
// [slug, publish date]. Published rows in the blog_posts table (published_at)
// followed by the 4 built-in posts in src/lib/blogPosts.ts (date). Add a line
// here when a new post is published.
const blogPostDates = [
  ["leak-detection-cost-melbourne", "2026-11-28"],
  ["burst-pipe-repair-cost-melbourne", "2026-11-28"],
  ["blocked-drains-forest-hill", "2026-11-27"],
  ["emergency-plumber-box-hill", "2026-11-27"],
  ["hot-water-systems-blackburn", "2026-11-27"],
  ["gas-fitting-mitcham", "2026-11-27"],
  ["leaking-taps-and-toilets-nunawading", "2026-11-27"],
  ["burst-pipes-and-leak-detection-vermont", "2026-11-27"],
  ["drain-relining-and-cctv-inspections-burwood", "2026-11-27"],
  ["plumber-cost-and-quotes-burwood-east", "2026-11-27"],
  ["blocked-drains-glen-waverley", "2026-11-27"],
  ["emergency-plumber-mount-waverley", "2026-11-27"],
  ["hot-water-systems-wheelers-hill", "2026-11-27"],
  ["gas-fitting-mulgrave", "2026-11-27"],
  ["leaking-taps-toilets-notting-hill", "2026-11-27"],
  ["burst-pipes-leak-detection-clayton", "2026-11-27"],
  ["emergency-plumber-pakenham-what-to-do-before-we-arrive", "2026-11-27"],
  ["hot-water-system-repair-pakenham-guide", "2026-11-27"],
  ["blocked-drains-pakenham-causes-diy-fixes", "2026-11-27"],
  ["gas-leak-warning-signs-gas-fitting-victoria", "2026-11-27"],
  ["leaking-taps-toilets-small-drip-expensive-problem", "2026-11-27"],
  ["plumber-cost-pakenham-pricing-factors", "2026-11-27"],
  ["blocked-drains-berwick", "2026-11-27"],
  ["emergency-plumber-cranbourne", "2026-11-27"],
  ["hot-water-systems-clyde", "2026-11-27"],
  ["gas-fitting-clyde-north", "2026-11-27"],
  ["leaking-taps-toilets-officer", "2026-11-27"],
  ["burst-pipes-leak-detection-hampton-park", "2026-11-27"],
  ["drain-relining-cctv-inspections-narre-warren", "2026-11-27"],
  ["plumber-cost-quotes-pakenham", "2026-11-27"],
  ["3-ways-to-block-a-bathtub-drain-without-using-a-plug", "2026-10-14"],
  ["cracked-pipes-signs-causes-repairs-melbourne", "2026-10-14"],
  ["smelly-bathroom-drain-causes-fixes", "2026-10-14"],
  ["best-plumber-melbourne-how-to-judge", "2026-05-28"],
  ["plumber-cost-melbourne-callout-hourly-after-hours", "2026-05-27"],
  ["local-plumber-melbourne-how-to-find-trustworthy", "2026-05-26"],
  ["emergency-plumber-near-me-first-10-minutes", "2026-05-25"],
  ["hot-water-changeover-cost-melbourne", "2026-05-01"],
  ["rainwater-tank-installation-cost-melbourne", "2026-04-30"],
  ["sewer-connection-cost-melbourne", "2026-04-29"],
  ["bathroom-renovation-plumbing-cost-melbourne", "2026-04-28"],
  ["hydronic-heating-installation-cost-melbourne", "2026-04-27"],
  ["gas-meter-upgrade-cost-melbourne", "2026-04-26"],
  ["septic-system-cost-melbourne", "2026-04-25"],
  ["new-build-rough-in-plumbing-cost-melbourne", "2026-04-24"],
  ["backflow-prevention-device-cost-melbourne", "2026-04-23"],
  ["stormwater-drain-installation-cost-melbourne", "2026-04-22"],
  ["how-to-choose-a-plumber-melbourne", "2026-04-21"],
  ["burst-pipes-home-insurance-australia", "2026-04-20"],
  ["gas-compliance-vba-melbourne", "2026-04-19"],
  ["low-water-pressure-causes-melbourne", "2026-04-18"],
  ["cost-install-replace-toilet-melbourne", "2026-04-17"],
  ["tree-roots-in-drains-melbourne", "2026-04-16"],
  ["cost-replace-sewer-line-melbourne", "2026-04-15"],
  ["gas-vs-electric-vs-heat-pump-hot-water", "2026-04-14"],
  ["no-hot-water-troubleshooting-melbourne", "2026-04-13"],
  ["how-much-replace-hot-water-system-melbourne", "2026-04-12"],
  ["gas-repairs-installation-cost-melbourne", "2026-04-11"],
  ["gas-leak-warning-signs-what-to-do", "2026-04-10"],
  ["pipe-relining-methods-reviewed", "2026-04-09"],
  ["best-blocked-drain-plumbers-melbourne", "2026-04-08"],
  ["hidden-water-leak-signs", "2026-04-07"],
  ["drain-relining-cost-melbourne", "2026-04-06"],
  ["drain-relining-vs-replacement", "2026-04-05"],
  ["cctv-inspection-vs-excavation", "2026-04-04"],
  ["drain-blockage-warning-signs", "2026-04-03"],
  ["blocked-drain-cost-melbourne", "2026-04-02"],
  ["blocked-drains-melbourne", "2026-04-12"],
  ["hot-water-system-buying-guide", "2026-03-28"],
  ["burst-pipe-emergency-checklist", "2026-03-10"],
  ["leak-detection-warning-signs", "2026-02-22"],
];
const blogPosts = blogPostDates.map(([slug]) => slug);
for (const [slug, date] of blogPostDates) LASTMOD[`/blog/${slug}`] = date;

// --- Build XML --------------------------------------------------------------
const urls = [
  ...staticPages.map((p) => ({ ...p })),
  ...services.map((s) => ({ path: `/services/${s}`, priority: 0.9, changefreq: "monthly" })),
  ...suburbNames.map((n) => ({ path: `/areas/${slugify(n)}`, priority: 0.8, changefreq: "monthly" })),
  ...southEastSuburbs.map((s) => ({ path: `/areas/${s}`, priority: 0.8, changefreq: "monthly" })),
  ...blogPosts.map((s) => ({ path: `/blog/${s}`, priority: 0.5, changefreq: "monthly" })),
];

const seen = new Set();
for (const { path } of urls) {
  if (seen.has(path)) {
    console.error(`⚠️  Duplicate sitemap URL: ${path}`);
    process.exit(1);
  }
  seen.add(path);
}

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
