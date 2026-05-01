import { Star } from "lucide-react";

export const REVIEWS = [
  { name: "Sarah M.", suburb: "Berwick", rating: 5, text: "Burst pipe at 11pm — they were here within the hour and had it fixed before midnight. Lifesavers. Fair price too." },
  { name: "David L.", suburb: "Glen Waverley", rating: 5, text: "Replaced our hot water system same day. Clear quote up front, no surprises. Will use again." },
  { name: "Priya S.", suburb: "Cranbourne", rating: 5, text: "Blocked drain that two other plumbers couldn't sort. CCTV inspection found tree roots, jetted it clean. Excellent." },
  { name: "Mark T.", suburb: "Frankston", rating: 5, text: "Honest, on time, and the kitchen was spotless when they left. Hard to find tradies like this." },
  { name: "Jess R.", suburb: "Brighton", rating: 5, text: "Gas leak — they treated it as a real emergency. Calm, professional, sorted in an hour." },
  { name: "Tom H.", suburb: "Mornington", rating: 5, text: "Whole bathroom rough-in for our reno. Communication was top notch the whole way through." },
];

export const ReviewsStrip = () => (
  <section className="bg-secondary border-y border-border">
    <div className="container-prose py-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
      <div>
        <div className="flex items-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-accent text-accent" />)}
        </div>
        <p className="font-bold text-primary">4.9 / 5 from local customers</p>
        <p className="text-sm text-muted-foreground">Across Google & Facebook</p>
      </div>
      {REVIEWS.slice(0, 3).map((r) => (
        <figure key={r.name} className="text-sm">
          <div className="flex gap-0.5 mb-1">
            {[...Array(r.rating)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />)}
          </div>
          <blockquote className="text-foreground leading-snug">"{r.text.slice(0, 90)}..."</blockquote>
          <figcaption className="text-muted-foreground mt-1">— {r.name}, {r.suburb}</figcaption>
        </figure>
      ))}
    </div>
  </section>
);
