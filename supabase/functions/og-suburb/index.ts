// Dynamic Open Graph image generator for suburb pages, cached in storage.
//
// Flow:
//   1. Build a deterministic cache key from the input params.
//   2. If the PNG already exists in the og-images bucket, 302 to its public URL.
//   3. Otherwise render the SVG -> PNG, upload to storage, then 302.
// Subsequent crawls (and future deployments) reuse the stored PNG.
//
// URL: /functions/v1/og-suburb?suburb=Box%20Hill&postcode=3128&problem=...&region=Whitehorse

import { Resvg, initWasm } from "https://esm.sh/@resvg/resvg-wasm@2.6.2";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const BUCKET = "og-images";
const CACHE_VERSION = "v1"; // bump to invalidate all cached images
const FALLBACK_URL = "https://joplumbing.com.au/og-default.jpg";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

let wasmReady: Promise<void> | null = null;
const ensureWasm = () => {
  if (!wasmReady) {
    wasmReady = fetch("https://esm.sh/@resvg/resvg-wasm@2.6.2/index_bg.wasm")
      .then((r) => r.arrayBuffer())
      .then((buf) => initWasm(buf));
  }
  return wasmReady;
};

const escapeXml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]!));

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const buf = await crypto.subtle.digest("SHA-1", data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const wrap = (text: string, maxChars: number, maxLines = 2): string[] => {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > maxChars && cur) {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    } else {
      cur = next;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  const used = lines.join(" ").split(/\s+/).length;
  if (used < words.length) {
    lines[lines.length - 1] = lines[lines.length - 1].replace(/\s*\S*$/, "") + "…";
  }
  return lines;
};

const titleCase = (s: string) =>
  s.replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());

const buildSvg = (opts: {
  suburb: string;
  postcode: string;
  region: string;
  problem: string;
}) => {
  const { suburb, postcode, region, problem } = opts;
  const headline = `Plumber in ${suburb}`;
  const lines = wrap(headline, 22, 2);
  const problemLines = wrap(titleCase(problem), 46, 2);
  const headlineY = 250;
  const lineHeight = 110;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B2447"/>
      <stop offset="55%" stop-color="#19376D"/>
      <stop offset="100%" stop-color="#0B2447"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.15" r="0.6">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g stroke="#FFFFFF" stroke-opacity="0.05" stroke-width="2" fill="none">
    <path d="M0,560 Q300,500 600,560 T1200,560"/>
    <path d="M0,600 Q300,540 600,600 T1200,600"/>
  </g>
  <g font-family="Inter, system-ui, sans-serif">
    <text x="80" y="100" fill="#FFFFFF" font-size="32" font-weight="700" letter-spacing="-0.5">J.O. Plumbing</text>
    <text x="80" y="135" fill="#FFFFFF" fill-opacity="0.6" font-size="18" font-weight="500">Licensed plumbers · ${escapeXml(region)}</text>
    <g transform="translate(960, 75)">
      <rect width="160" height="50" rx="25" fill="#FFFFFF" fill-opacity="0.1" stroke="#FFFFFF" stroke-opacity="0.2"/>
      <text x="80" y="33" fill="#FFFFFF" font-size="22" font-weight="600" text-anchor="middle">VIC ${escapeXml(postcode)}</text>
    </g>
  </g>
  <g font-family="Inter, system-ui, sans-serif" fill="#FFFFFF">
    ${lines.map((l, i) => `<text x="80" y="${headlineY + i * lineHeight}" font-size="96" font-weight="800" letter-spacing="-2.5">${escapeXml(l)}</text>`).join("")}
  </g>
  <rect x="80" y="${headlineY + lines.length * lineHeight - 70}" width="120" height="8" rx="4" fill="url(#accent)"/>
  <g font-family="Inter, system-ui, sans-serif">
    <text x="80" y="${headlineY + lines.length * lineHeight - 10}" fill="#FBBF24" font-size="20" font-weight="700" letter-spacing="2">MOST COMMON LOCAL JOB</text>
    ${problemLines.map((l, i) => `<text x="80" y="${headlineY + lines.length * lineHeight + 30 + i * 42}" fill="#FFFFFF" fill-opacity="0.92" font-size="34" font-weight="500">${escapeXml(l)}</text>`).join("")}
  </g>
  <g font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="600" fill="#FFFFFF">
    <g transform="translate(80, 540)">
      <circle cx="14" cy="14" r="14" fill="url(#accent)"/>
      <text x="42" y="22">24/7 Emergency · Same-day · Fixed price</text>
    </g>
    <text x="1120" y="562" text-anchor="end" fill="#FBBF24" font-size="28" font-weight="800">0489 260 640</text>
  </g>
</svg>`;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const url = new URL(req.url);
    const suburb = (url.searchParams.get("suburb") || "Melbourne").trim();
    const postcode = (url.searchParams.get("postcode") || "").trim();
    const region = (url.searchParams.get("region") || "Melbourne's Eastern Suburbs").trim();
    const problem = (url.searchParams.get("problem") || "Same-day plumbing across Melbourne").trim();
    const force = url.searchParams.get("refresh") === "1";

    // Deterministic cache key — content hash so changing copy yields a new file.
    const contentHash = (await sha1Hex(`${CACHE_VERSION}|${suburb}|${postcode}|${region}|${problem}`)).slice(0, 10);
    const objectPath = `suburbs/${slugify(suburb) || "melbourne"}-${postcode || "0000"}-${contentHash}.png`;
    const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${objectPath}`;

    // Cache check via HEAD on the public URL.
    if (!force) {
      const head = await fetch(publicUrl, { method: "HEAD" });
      if (head.ok) {
        return Response.redirect(publicUrl, 302);
      }
    }

    // Render — fall back to static OG if rendering fails entirely.
    let png: Uint8Array;
    try {
      await ensureWasm();
      const svg = buildSvg({ suburb, postcode, region, problem });
      png = new Resvg(svg, {
        fitTo: { mode: "width", value: 1200 },
        font: { loadSystemFonts: false, defaultFontFamily: "sans-serif" },
      }).render().asPng();
    } catch (renderErr) {
      console.error("og-suburb render error — serving static fallback", renderErr);
      return Response.redirect(FALLBACK_URL, 302);
    }

    // Upload (best-effort — still serve the image even if upload fails)
    const { error: uploadErr } = await admin.storage
      .from(BUCKET)
      .upload(objectPath, png, {
        contentType: "image/png",
        cacheControl: "31536000",
        upsert: true,
      });

    if (uploadErr) {
      console.error("og-suburb upload error — serving inline PNG", uploadErr);
      return new Response(png, {
        headers: {
          ...corsHeaders,
          "Content-Type": "image/png",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    return Response.redirect(publicUrl, 302);
  } catch (e) {
    console.error("og-suburb fatal error — serving static fallback", e);
    return Response.redirect(FALLBACK_URL, 302);
  }
});
