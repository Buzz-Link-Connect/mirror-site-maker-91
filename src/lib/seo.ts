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

export const serviceSchema = (title: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: title,
  provider: { "@type": "Plumber", name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: SITE.region,
  description,
});
