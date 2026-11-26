// Per-suburb SEO title + meta description templates.
//
// Each suburb gets a deterministic-but-varied template chosen from the pool
// below. The choice is keyed off the suburb name so it never changes between
// renders, but two adjacent suburbs almost always get different templates.
// This avoids the "every page has the same <title> formula" duplicate-pattern
// signal that hurts local SEO.
//
// Title is kept under 60 chars; description under 155 chars.

import type { SuburbMeta } from "./suburbs";
import { SITE } from "./site";

export type SuburbSeo = {
  title: string;
  description: string;
  keywords: string[];
  primaryKeyword: string;
};

const clamp = (s: string, max: number) =>
  s.length <= max ? s : s.slice(0, max - 1).trimEnd() + "…";

// Stable hash so each suburb consistently picks the same template variant.
const pickIndex = (key: string, length: number) => {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h % length;
};

export function buildSuburbSeo(suburb: string, meta: SuburbMeta): SuburbSeo {
  const primaryKeyword = `Plumber ${suburb}`;
  const brand = SITE.shortName;
  const pc = meta.postcode;
  const region = meta.region;

  // Title templates — primary keyword always appears first.
  const titleTemplates = [
    `${primaryKeyword} ${pc} | 24/7 Local Plumbing | ${brand}`,
    `${primaryKeyword} | Same-Day ${region} Plumbing | ${brand}`,
    `${primaryKeyword} ${pc} — Licensed Local Plumbers | ${brand}`,
    `${primaryKeyword} | Emergency & Fixed-Price | ${brand}`,
    `${primaryKeyword} ${pc} | Trusted ${region} Plumber | ${brand}`,
  ];

  // Description templates — each weaves in unique suburb metadata
  // (problem, housing, landmark) so the meta description stays distinct
  // across every page.
  const descTemplates = [
    `Local ${suburb} ${pc} plumbers fixing ${meta.problem} in ${meta.housing}. 24/7 emergency, fixed-price quotes, ${SITE.phoneDisplay}.`,
    `Need a plumber in ${suburb}? Same-day help with ${meta.problem} near ${meta.landmark}. Licensed VBA team, upfront pricing — ${SITE.phoneDisplay}.`,
    `${brand} services ${suburb} ${pc} every day — ${meta.problem}, hot water, gas & drains. Fixed prices, no after-hours surcharge.`,
    `Plumbing in ${suburb} ${pc}: blocked drains, burst pipes, hot water & gas. Local ${region} team, fixed-price quotes before any work.`,
    `Trusted ${suburb} plumber for ${meta.problem} in ${meta.housing}. 24/7 across ${region}, workmanship guaranteed. Call ${SITE.phoneDisplay}.`,
  ];

  const tIdx = pickIndex(suburb, titleTemplates.length);
  // Offset so title + description rarely use the "same row" — keeps pages varied
  const dIdx = pickIndex(suburb + ":d", descTemplates.length);

  // Keep titles at 60 chars or fewer: try the chosen template, then the rest,
  // then fall back to the bare keyword + brand.
  const ordered = [...titleTemplates.slice(tIdx), ...titleTemplates.slice(0, tIdx)];
  const title =
    ordered.find((t) => t.length < 60) ?? `${primaryKeyword} ${pc} | ${brand}`;
  // Same approach for descriptions: use the first template that fits under
  // 155 characters whole, so nothing is ever cut off mid-sentence.
  const orderedDesc = [...descTemplates.slice(dIdx), ...descTemplates.slice(0, dIdx)];
  const description =
    orderedDesc.find((d) => d.length < 155) ??
    clamp(`Local plumber in ${suburb} ${pc}. 24/7 emergency response and fixed-price quotes. Call ${SITE.phoneDisplay}.`, 154);

  const keywords = [
    primaryKeyword.toLowerCase(),
    `plumber ${suburb} ${pc}`.toLowerCase(),
    `emergency plumber ${suburb}`.toLowerCase(),
    `blocked drains ${suburb}`.toLowerCase(),
    `hot water ${suburb}`.toLowerCase(),
    `gas fitter ${suburb}`.toLowerCase(),
    `leak detection ${suburb}`.toLowerCase(),
    `local plumber ${region}`.toLowerCase(),
  ];

  return { title, description, keywords, primaryKeyword };
}
