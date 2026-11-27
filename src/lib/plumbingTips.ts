// Links to the Plumbing Tips blog (separate site on a subdomain).
// Every link to the blog is built here so exact article addresses can be
// dropped in later without touching page code.
export const TIPS_BLOG_URL = "https://plumbertips.joplumbing.com.au/tips";
export const TIPS_BLOG_TITLE = "Plumbing Tips and Local Guides";
export const TIPS_BLOG_SUMMARY =
  "Plumbing guides and suburb-by-suburb articles on blocked drains, hot water, gas, leaks and costs.";

export type GuideLink = { label: string; url: string };

// "Helpful guides" shown at the bottom of each service page.
// Replace a url with the exact article address once it is confirmed.
const SERVICE_GUIDES: Record<string, GuideLink[]> = {
  "blocked-drains": [
    { label: "Blocked drains guides and tips", url: TIPS_BLOG_URL },
    { label: "Blocked drain cost guides", url: TIPS_BLOG_URL },
    { label: "Blocked drains guides by suburb", url: TIPS_BLOG_URL },
  ],
  "cctv-drain-inspections": [
    { label: "CCTV drain inspection guides", url: TIPS_BLOG_URL },
    { label: "Drain problem guides by suburb", url: TIPS_BLOG_URL },
  ],
  "drain-relining": [
    { label: "Drain relining guides", url: TIPS_BLOG_URL },
    { label: "Drain repair cost guides", url: TIPS_BLOG_URL },
  ],
  "burst-pipes": [
    { label: "Burst pipe and leak guides", url: TIPS_BLOG_URL },
    { label: "Plumbing emergency guides by suburb", url: TIPS_BLOG_URL },
  ],
  "leak-detection": [
    { label: "Water leak guides and tips", url: TIPS_BLOG_URL },
    { label: "Leak guides by suburb", url: TIPS_BLOG_URL },
  ],
  "gas-repairs": [
    { label: "Gas repair guides and tips", url: TIPS_BLOG_URL },
    { label: "Hot water guides", url: TIPS_BLOG_URL },
    { label: "Gas guides by suburb", url: TIPS_BLOG_URL },
  ],
  "gas-installations": [
    { label: "Gas installation guides", url: TIPS_BLOG_URL },
    { label: "Hot water system guides", url: TIPS_BLOG_URL },
    { label: "Gas and hot water cost guides", url: TIPS_BLOG_URL },
  ],
  "leaking-taps-toilets": [
    { label: "Leaking tap and toilet guides", url: TIPS_BLOG_URL },
    { label: "Plumbing repair cost guides", url: TIPS_BLOG_URL },
  ],
};

export const serviceGuides = (serviceSlug: string): GuideLink[] => SERVICE_GUIDES[serviceSlug] ?? [];

// One guide link per suburb page, keyed by suburb slug (e.g. "berwick").
// Add an entry here once the article address for that suburb is confirmed,
// e.g. berwick: { label: "Blocked drains guide for Berwick",
//                 url: "https://plumbertips.joplumbing.com.au/post/blocked-drains-berwick" }
const SUBURB_GUIDES: Record<string, GuideLink> = {};

export const suburbGuide = (suburbSlug: string, suburbName: string): GuideLink =>
  SUBURB_GUIDES[suburbSlug] ?? { label: `Plumbing guides for ${suburbName}`, url: TIPS_BLOG_URL };
