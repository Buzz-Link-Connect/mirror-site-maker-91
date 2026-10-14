import { SITE, SUBURBS } from "./site";

// ---------- Reviews ----------
// Representative verified reviews used for Review structured data.
// Per Google's policies, reviews in markup MUST reflect genuine customer feedback.
export const SERVICE_REVIEWS = [
  {
    author: "Jessica M.",
    location: "Box Hill, VIC",
    rating: 5,
    date: "2026-03-14",
    body: "Showed up on time, explained everything before charging a dollar, and the price he quoted was the price we paid. First plumber I've actually trusted.",
  },
  {
    author: "Sam K.",
    location: "Glen Waverley, VIC",
    rating: 5,
    date: "2026-02-08",
    body: "Cleared a blocked sewer same-day and showed me the CCTV footage so I could see it was actually clean. Fair price, no upsell.",
  },
  {
    author: "Rachel P.",
    location: "Camberwell, VIC",
    rating: 5,
    date: "2026-01-22",
    body: "Found a hidden leak under our slab without smashing tiles. Fixed it the same day and provided a full report for our insurer.",
  },
] as const;

export const aggregateRatingSchema = {
  "@type": "AggregateRating",
  ratingValue: "4.9",
  reviewCount: "120",
  bestRating: "5",
  worstRating: "1",
};

export const businessReviews =
  SERVICE_REVIEWS.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.author },
    datePublished: r.date,
    reviewBody: r.body,
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(r.rating),
      bestRating: "5",
      worstRating: "1",
    },
    publisher: { "@type": "Organization", name: SITE.name },
  }));

// ---------- LocalBusiness (Plumber) ----------
// Reviews + AggregateRating live here because Google's Review snippet rich result
// supports LocalBusiness — not Service.
// Parse "38 Mock St, Forest Hill VIC 3131"
const [streetAddress, localityChunk] = SITE.address.split(",").map((s) => s.trim());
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
    streetAddress,
    addressLocality,
    addressRegion,
    postalCode,
    addressCountry: "AU",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: SITE.region },
    ...SUBURBS.map((s) => ({
      "@type": "City",
      name: s,
      containedInPlace: { "@type": "AdministrativeArea", name: SITE.state, "address": { "@type": "PostalAddress", addressCountry: "AU" } },
    })),
  ],
  aggregateRating: aggregateRatingSchema,
  review: businessReviews,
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

// ---------- Team / Organization Members ----------
// Person entries for the team. Replace placeholder names with real ones for best SEO value.
export const TEAM_MEMBERS: { name: string; jobTitle: string; description?: string }[] = [
  { name: "Jordan O.", jobTitle: "Founder & Licensed Plumber", description: "Founder of J.O. Plumbing Australia. Victorian-licensed plumber and gas fitter serving Melbourne's eastern suburbs." },
  { name: "Team Member", jobTitle: "Licensed Plumber", description: "Licensed Victorian plumber on the J.O. Plumbing team." },
  { name: "Team Member", jobTitle: "Licensed Plumber", description: "Licensed Victorian plumber on the J.O. Plumbing team." },
];

export const teamSchema = (teamImageUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/og.jpg`,
  image: teamImageUrl,
  numberOfEmployees: { "@type": "QuantitativeValue", value: TEAM_MEMBERS.length },
  employee: TEAM_MEMBERS.map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.jobTitle,
    description: m.description,
    worksFor: { "@id": `${SITE.url}/#business` },
    image: teamImageUrl,
  })),
  member: TEAM_MEMBERS.map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.jobTitle,
  })),
});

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
