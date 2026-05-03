// Lightweight Rich Results-style validator for JSON-LD focused on
// Review / AggregateRating / LocalBusiness / FAQ / Service eligibility.
// Mirrors the most common Google rich-result requirements; not a full
// schema.org validator.

export type Severity = "error" | "warning" | "info";

export interface Finding {
  severity: Severity;
  path: string;        // dot path inside the JSON-LD node
  type?: string;       // @type the finding refers to
  message: string;
  docs?: string;
}

// Types Google supports for the Review snippet rich result.
// https://developers.google.com/search/docs/appearance/structured-data/review-snippet
const REVIEW_ELIGIBLE_TYPES = new Set([
  "Book","Course","CreativeWorkSeason","CreativeWorkSeries","Episode","Event",
  "Game","HowTo","LocalBusiness","MediaObject","Movie","MusicPlaylist","MusicRecording",
  "Organization","Product","Recipe","SoftwareApplication",
  // Common LocalBusiness sub-types we use:
  "Plumber","HomeAndConstructionBusiness","Restaurant","Store","Dentist","Electrician",
]);

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const typeOf = (node: Record<string, unknown>): string[] => {
  const t = node["@type"];
  if (!t) return [];
  return Array.isArray(t) ? t.map(String) : [String(t)];
};

const isReviewEligible = (types: string[]) =>
  types.some((t) => REVIEW_ELIGIBLE_TYPES.has(t));

function visit(
  node: unknown,
  path: string,
  parentTypes: string[],
  out: Finding[],
) {
  if (Array.isArray(node)) {
    node.forEach((n, i) => visit(n, `${path}[${i}]`, parentTypes, out));
    return;
  }
  if (!isObj(node)) return;

  const types = typeOf(node);
  const here = types[0] ?? parentTypes[0] ?? "(unknown)";

  // ---- AggregateRating ----
  if (types.includes("AggregateRating")) {
    const rv = node.ratingValue;
    const rc = node.reviewCount;
    const cnt = node.ratingCount;
    if (rv === undefined) out.push({ severity: "error", path, type: here, message: "AggregateRating missing required ratingValue." });
    if (rc === undefined && cnt === undefined) out.push({ severity: "error", path, type: here, message: "AggregateRating must include reviewCount or ratingCount." });
    if (node.bestRating === undefined) out.push({ severity: "warning", path, type: here, message: "AggregateRating missing bestRating (defaults to 5; declare explicitly)." });
    if (node.worstRating === undefined) out.push({ severity: "warning", path, type: here, message: "AggregateRating missing worstRating (defaults to 1; declare explicitly)." });
    const rvNum = Number(rv);
    if (rv !== undefined && (Number.isNaN(rvNum) || rvNum < 1 || rvNum > 5)) {
      out.push({ severity: "warning", path, type: here, message: `ratingValue ${rv} outside the typical 1–5 range.` });
    }
    if (!isReviewEligible(parentTypes)) {
      out.push({
        severity: "error", path, type: here,
        message: `AggregateRating attached to "${parentTypes.join(",") || "?"}" — Google only shows review snippets when attached to an eligible type (e.g. LocalBusiness, Product, Organization).`,
        docs: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet",
      });
    }
  }

  // ---- Review ----
  if (types.includes("Review")) {
    if (!node.author) out.push({ severity: "error", path, type: here, message: "Review missing author." });
    else if (isObj(node.author)) {
      const at = typeOf(node.author);
      if (!at.includes("Person") && !at.includes("Organization")) {
        out.push({ severity: "warning", path: `${path}.author`, type: here, message: "Review.author should be Person or Organization." });
      }
      if (!("name" in node.author)) out.push({ severity: "error", path: `${path}.author`, type: here, message: "Review.author missing name." });
    }
    const rr = node.reviewRating;
    if (!rr) out.push({ severity: "error", path, type: here, message: "Review missing reviewRating." });
    else if (isObj(rr)) {
      if (rr.ratingValue === undefined) out.push({ severity: "error", path: `${path}.reviewRating`, type: here, message: "reviewRating missing ratingValue." });
      if (rr.bestRating === undefined) out.push({ severity: "warning", path: `${path}.reviewRating`, type: here, message: "reviewRating missing bestRating (defaults to 5)." });
    }
    if (!node.itemReviewed && !isReviewEligible(parentTypes)) {
      out.push({ severity: "warning", path, type: here, message: "Review has no itemReviewed and parent is not a review-eligible type." });
    }
    if (isObj(node.itemReviewed)) {
      const it = typeOf(node.itemReviewed);
      if (!isReviewEligible(it)) {
        out.push({
          severity: "error", path: `${path}.itemReviewed`, type: here,
          message: `Review.itemReviewed type "${it.join(",")}" is not eligible for Google review snippets.`,
        });
      }
    }
    if (!node.datePublished) out.push({ severity: "info", path, type: here, message: "Review missing datePublished (recommended)." });
    if (!node.reviewBody && !node.name) out.push({ severity: "info", path, type: here, message: "Review missing reviewBody/name (recommended)." });
  }

  // ---- LocalBusiness / Plumber etc. ----
  if (isReviewEligible(types) && types.some(t => t !== "Product" && t !== "SoftwareApplication")) {
    if (!node.name) out.push({ severity: "error", path, type: here, message: `${here} missing name.` });
    if (!node.address) out.push({ severity: "warning", path, type: here, message: `${here} missing address (required for LocalBusiness rich results).` });
    if (!node.telephone) out.push({ severity: "info", path, type: here, message: `${here} missing telephone (recommended).` });
    if (!node.image) out.push({ severity: "warning", path, type: here, message: `${here} missing image (required for LocalBusiness rich results).` });
  }

  // ---- FAQPage ----
  if (types.includes("FAQPage")) {
    const me = node.mainEntity;
    if (!me || (Array.isArray(me) && me.length === 0)) {
      out.push({ severity: "error", path, type: here, message: "FAQPage requires non-empty mainEntity." });
    }
  }
  if (types.includes("Question")) {
    if (!node.name) out.push({ severity: "error", path, type: here, message: "Question missing name." });
    const ans = node.acceptedAnswer;
    if (!ans) out.push({ severity: "error", path, type: here, message: "Question missing acceptedAnswer." });
    else if (isObj(ans) && !ans.text) out.push({ severity: "error", path: `${path}.acceptedAnswer`, type: here, message: "acceptedAnswer missing text." });
  }

  // ---- Service ----
  if (types.includes("Service")) {
    if (!node.name && !node.serviceType) out.push({ severity: "warning", path, type: here, message: "Service should declare name or serviceType." });
    if (node.aggregateRating || node.review) {
      out.push({
        severity: "error", path, type: here,
        message: "Service is NOT eligible for Google review snippets. Move aggregateRating/review onto LocalBusiness or Product.",
        docs: "https://developers.google.com/search/docs/appearance/structured-data/review-snippet",
      });
    }
  }

  // Recurse
  for (const [k, v] of Object.entries(node)) {
    if (k === "@context" || k === "@type" || k === "@id") continue;
    visit(v, path ? `${path}.${k}` : k, types.length ? types : parentTypes, out);
  }
}

export interface ValidationResult {
  label: string;
  raw: unknown;
  findings: Finding[];
  counts: { error: number; warning: number; info: number };
}

export function validateJsonLd(label: string, raw: unknown): ValidationResult {
  const findings: Finding[] = [];
  // Unwrap @graph
  const roots: unknown[] = [];
  const push = (v: unknown) => {
    if (isObj(v) && Array.isArray((v as { ["@graph"]?: unknown[] })["@graph"])) {
      ((v as { "@graph": unknown[] })["@graph"]).forEach(push);
    } else {
      roots.push(v);
    }
  };
  if (Array.isArray(raw)) raw.forEach(push); else push(raw);

  roots.forEach((r, i) => visit(r, `#${i}`, [], findings));

  const counts = { error: 0, warning: 0, info: 0 };
  findings.forEach(f => { counts[f.severity]++; });
  return { label, raw, findings, counts };
}
