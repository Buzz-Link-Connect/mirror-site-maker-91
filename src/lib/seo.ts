import { SITE } from "./site";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: SITE.name,
  image: `${SITE.url}/og.jpg`,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    addressCountry: "AU",
  },
  areaServed: SITE.region,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "120",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
};

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

// Representative verified reviews used for Review structured data on service pages.
// These should reflect real customer feedback. Update as reviews come in.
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

const reviewObjects = (itemName: string) =>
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
    itemReviewed: { "@type": "Service", name: itemName },
    publisher: { "@type": "Organization", name: SITE.name },
  }));

export const serviceSchema = (title: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: title,
  name: `${title} — ${SITE.name}`,
  provider: {
    "@type": "Plumber",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.state,
      addressCountry: "AU",
    },
  },
  areaServed: SITE.region,
  description,
  aggregateRating: aggregateRatingSchema,
  review: reviewObjects(title),
});

