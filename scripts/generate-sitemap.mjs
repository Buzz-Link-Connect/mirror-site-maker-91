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
const today = new Date().toISOString().slice(0, 10);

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
  { path: "/blog",      priority: 0.7, changefreq: "weekly"  },
  { path: "/estimate",  priority: 0.9, changefreq: "monthly" },
  { path: "/contact",   priority: 0.9, changefreq: "monthly" },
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

// --- Static blog fallbacks --------------------------------------------------
const blogPosts = [
  "blocked-drains-melbourne",
  "hot-water-system-buying-guide",
  "burst-pipe-emergency-checklist",
  "leak-detection-warning-signs",
];

// --- Build XML --------------------------------------------------------------
const urls = [
  ...staticPages.map((p) => ({ ...p })),
  ...services.map((s) => ({ path: `/services/${s}`, priority: 0.9, changefreq: "monthly" })),
  ...suburbNames.map((n) => ({ path: `/areas/${slugify(n)}`, priority: 0.8, changefreq: "monthly" })),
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
        `    <lastmod>${today}</lastmod>\n` +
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
  `Sitemap: ${SITE_URL}/sitemap.xml\n`;

writeFileSync(resolve(root, "public/robots.txt"), robots);

console.log(`✅ sitemap.xml written (${urls.length} URLs)`);
console.log(`✅ robots.txt written`);
