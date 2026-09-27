import { Star } from "lucide-react";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { REVIEWS } from "@/components/Reviews";

const Reviews = () => (
  <>
    <Seo
      title="Customer Reviews | J.O. Plumbing Melbourne"
      description="Real reviews from JO Plumbing customers across Melbourne's eastern suburbs. See what locals say about our service, pricing and workmanship."
      path="/reviews"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "J.O. Plumbing",
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: REVIEWS.length },
        review: REVIEWS.map((r) => ({
          "@type": "Review",
          author: { "@type": "Person", name: r.name },
          reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
          reviewBody: r.text,
        })),
      }}
    />
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Reviews</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">What Melbourne locals say</h1>
        <div className="flex items-center gap-3 mt-4">
          <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-6 w-6 fill-accent text-accent" />)}</div>
          <span className="text-lg font-semibold">4.9 / 5 average rating</span>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container-prose grid md:grid-cols-2 gap-6">
        {REVIEWS.map((r) => (
          <figure key={r.name} className="bg-card border border-border rounded-xl p-7 shadow-[var(--shadow-card)]">
            <div className="flex gap-1 mb-3">{[...Array(r.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}</div>
            <blockquote className="text-foreground leading-relaxed mb-4">"{r.text}"</blockquote>
            <figcaption className="text-sm text-muted-foreground">— <span className="font-semibold text-primary">{r.name}</span>, {r.suburb}</figcaption>
          </figure>
        ))}
      </div>
    </section>
    <CtaBand />
  </>
);

export default Reviews;
