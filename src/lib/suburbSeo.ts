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

  const phone = SITE.phoneDisplay;

  // Title templates — primary keyword always appears first, each with a
  // trust or price hook.
  const titleTemplates = [
    `${primaryKeyword} | 4.9★ Rated, 24/7 | ${brand}`,
    `${primaryKeyword} ${pc} | $55 Call-Out | ${brand}`,
    `${primaryKeyword} | 4.9★, 330+ Reviews | ${brand}`,
    `${primaryKeyword} ${pc} | 24/7, Fixed Quotes | ${brand}`,
    `${primaryKeyword} | $55 Call-Out, 24/7 | ${brand}`,
  ];

  // Description templates — each carries a concrete trust or price hook and
  // weaves in unique suburb metadata (problem, housing, landmark, postcode,
  // region) so the meta description stays distinct across every page.
  const descTemplates = [
    `Plumber in ${suburb} ${pc} for ${meta.problem}. 4.9★ from 330+ Google reviews, 24/7 emergency. Call ${phone}.`,
    `${suburb} plumber near ${meta.landmark}: $55 weekday call-out (credited if you go ahead), fixed written quote before work starts. ${phone}.`,
    `Licensed VBA plumbers in ${suburb} ${pc} for ${meta.housing}. $55 weekday call-out, fixed written quote before work starts. ${phone}.`,
    `Local ${region} plumbers in ${suburb} ${pc}. 4.9★ from 330+ Google reviews, $55 weekday call-out (credited if you go ahead). Call ${phone}.`,
    `${suburb} plumber for ${meta.housing} near ${meta.landmark}. Licensed VBA plumbers, 24/7 emergency, $55 weekday call-out. ${phone}.`,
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
    `Plumber in ${suburb} ${pc}. 4.9★ from 330+ Google reviews, 24/7 emergency, fixed written quote before work starts. Call ${phone}.`;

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
