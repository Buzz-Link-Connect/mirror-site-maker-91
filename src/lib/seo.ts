import { SITE, SUBURBS, SE_SUBURBS } from "./site";

// ---------- Reviews ----------
// Rating + Review markup is emitted ONLY on pages that visibly show those
// reviews (home, /reviews), as standalone nodes that point at the business by
// @id. The sitewide business node itself carries no rating or reviews.
export const aggregateRatingSchema = {
  "@type": "AggregateRating",
  ratingValue: "4.9",
  reviewCount: "331",
  bestRating: "5",
  worstRating: "1",
};

export const visibleReviewsGraph = (reviews: readonly { name: string; rating: number; text: string }[]) => [
  { ...aggregateRatingSchema, itemReviewed: { "@id": `${SITE.url}/#business` } },
  ...reviews.map((r) => ({
    "@type": "Review",
    itemReviewed: { "@id": `${SITE.url}/#business` },
    author: { "@type": "Person", name: r.name },
    reviewBody: r.text,
    reviewRating: { "@type": "Rating", ratingValue: String(r.rating), bestRating: "5", worstRating: "1" },
  })),
];

// ---------- LocalBusiness (Plumber) ----------
// Parse "Forest Hill VIC 3131" (no street address published)
const localityChunk = SITE.address.split(",").pop()?.trim();
const postalMatch = localityChunk?.match(/^(.*)\s+([A-Z]{2,3})\s+(\d{4})$/);
const addressLocality = postalMatch?.[1] ?? SITE.city;
const addressRegion = postalMatch?.[2] ?? SITE.state;
const postalCode = postalMatch?.[3] ?? "";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Plumber"],
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  image: `${SITE.url}/og.jpg`,
  logo: `${SITE.url}/og.jpg`,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "$$",
  currenciesAccepted: "AUD",
  paymentAccepted: "Cash, Credit Card, EFT",
  address: {
    "@type": "PostalAddress",
    addressLocality,
    addressRegion,
    postalCode,
    addressCountry: "AU",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: SITE.region },
    ...[...SUBURBS, ...SE_SUBURBS].map((s) => ({
      "@type": "City",
      name: s,
      containedInPlace: { "@type": "AdministrativeArea", name: SITE.state, "address": { "@type": "PostalAddress", addressCountry: "AU" } },
    })),
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "07:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      description: "24/7 Emergency Response",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    contactType: "emergency",
    areaServed: "AU",
    availableLanguage: ["English"],
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  },
};

// ---------- FAQ ----------
export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

// ---------- Service ----------
// Service references the Plumber via @id so the business's rating/reviews are
// associated with it, without nesting Review under Service (which Google does
// not treat as a review-snippet-eligible type).
export const serviceSchema = (title: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: title,
  name: `${title} — ${SITE.name}`,
  description,
  areaServed: SITE.region,
  provider: { "@id": `${SITE.url}/#business` },
});

// Pages reference the single sitewide business node (emitted in __root) by @id only.
export const businessRef = { "@id": `${SITE.url}/#business` };

// ---------- Breadcrumbs ----------
export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE.url}${it.path === "/" ? "" : it.path}`,
  })),
});

// ---------- Article (blog posts) ----------
// Author and publisher point at the single business node rather than
// repeating an Organization block on every post.
export const articleSchema = (
  a: { slug: string; headline: string; description: string; datePublished: string; dateModified?: string; image?: string | null },
  base: Record<string, unknown> = {},
) => {
  const url = `${SITE.url}/blog/${a.slug}`;
  return {
    ...base,
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    author: businessRef,
    publisher: businessRef,
    image: a.image || `${SITE.url}/og-default.jpg`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
};
