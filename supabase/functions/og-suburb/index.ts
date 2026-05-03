// Dynamic Open Graph image generator for suburb pages.
// Renders a branded 1200x630 PNG with the suburb name + its primary local
// service so social shares look distinct per page.
//
// URL: /functions/v1/og-suburb?suburb=Box%20Hill&postcode=3128&problem=...&region=Whitehorse
//
// Returns: image/png with long cache headers.

import { Resvg, initWasm } from "https://esm.sh/@resvg/resvg-wasm@2.6.2";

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

// Naive width-aware wrapping for the headline (avg char widths for the chosen size).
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
  // If overflow, ellipsize last line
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

  <!-- Decorative pipe lines -->
  <g stroke="#FFFFFF" stroke-opacity="0.05" stroke-width="2" fill="none">
    <path d="M0,560 Q300,500 600,560 T1200,560"/>
    <path d="M0,600 Q300,540 600,600 T1200,600"/>
  </g>

  <!-- Top bar: brand + region pill -->
  <g font-family="Inter, system-ui, sans-serif">
    <text x="80" y="100" fill="#FFFFFF" font-size="32" font-weight="700" letter-spacing="-0.5">
      J.O. Plumbing
    </text>
    <text x="80" y="135" fill="#FFFFFF" fill-opacity="0.6" font-size="18" font-weight="500">
      Licensed plumbers · ${escapeXml(region)}
    </text>

    <!-- Postcode pill -->
    <g transform="translate(960, 75)">
      <rect width="160" height="50" rx="25" fill="#FFFFFF" fill-opacity="0.1" stroke="#FFFFFF" stroke-opacity="0.2"/>
      <text x="80" y="33" fill="#FFFFFF" font-size="22" font-weight="600" text-anchor="middle">
        VIC ${escapeXml(postcode)}
      </text>
    </g>
  </g>

  <!-- Headline -->
  <g font-family="Inter, system-ui, sans-serif" fill="#FFFFFF">
    ${lines
      .map((l, i) => `
    <text x="80" y="${headlineY + i * lineHeight}" font-size="96" font-weight="800" letter-spacing="-2.5">
      ${escapeXml(l)}
    </text>`)
      .join("")}
  </g>

  <!-- Accent underline -->
  <rect x="80" y="${headlineY + lines.length * lineHeight - 70}" width="120" height="8" rx="4" fill="url(#accent)"/>

  <!-- Primary local service / problem -->
  <g font-family="Inter, system-ui, sans-serif">
    <text x="80" y="${headlineY + lines.length * lineHeight - 10}" fill="#FBBF24" font-size="20" font-weight="700" letter-spacing="2">
      MOST COMMON LOCAL JOB
    </text>
    ${problemLines
      .map((l, i) => `
    <text x="80" y="${headlineY + lines.length * lineHeight + 30 + i * 42}" fill="#FFFFFF" fill-opacity="0.92" font-size="34" font-weight="500">
      ${escapeXml(l)}
    </text>`)
      .join("")}
  </g>

  <!-- Footer: trust signals -->
  <g font-family="Inter, system-ui, sans-serif" font-size="22" font-weight="600" fill="#FFFFFF">
    <g transform="translate(80, 540)">
      <circle cx="14" cy="14" r="14" fill="url(#accent)"/>
      <text x="42" y="22">24/7 Emergency · Same-day · Fixed price</text>
    </g>
    <text x="1120" y="562" text-anchor="end" fill="#FBBF24" font-size="28" font-weight="800">
      0489 260 640
    </text>
  </g>
</svg>`;
};

Deno.serve(async (req) => {
  const cors = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  };
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });

  try {
    const url = new URL(req.url);
    const suburb = url.searchParams.get("suburb") || "Melbourne";
    const postcode = url.searchParams.get("postcode") || "";
    const region = url.searchParams.get("region") || "Melbourne's Eastern Suburbs";
    const problem = url.searchParams.get("problem") || "Same-day plumbing across Melbourne";

    await ensureWasm();
    const svg = buildSvg({ suburb, postcode, region, problem });
    const resvg = new Resvg(svg, {
      fitTo: { mode: "width", value: 1200 },
      font: { loadSystemFonts: false, defaultFontFamily: "sans-serif" },
    });
    const png = resvg.render().asPng();

    return new Response(png, {
      headers: {
        ...cors,
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (e) {
    console.error("og-suburb error", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : String(e) }), {
      status: 500,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  }
});
