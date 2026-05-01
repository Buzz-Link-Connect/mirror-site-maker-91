import { Star } from "lucide-react";

export const REVIEWS = [
  { name: "Sarah M.", suburb: "Blackburn", rating: 5, text: "Burst pipe at 11pm — they were here within the hour and had it fixed before midnight. Lifesavers. Fair price too." },
  { name: "Dave R.", suburb: "Box Hill", rating: 5, text: "Quoted $820 elsewhere for a new toilet supply, install and removal. Johnny did the lot for $634. Honest pricing, clean job." },
  { name: "Priya S.", suburb: "Ringwood", rating: 5, text: "Blocked drain that two other plumbers couldn't sort. CCTV inspection found tree roots, jetted it clean. Excellent." },
  { name: "Mark T.", suburb: "Glen Waverley", rating: 5, text: "Honest, on time, and the kitchen was spotless when they left. Hard to find tradies like this." },
  { name: "Amelia K.", suburb: "Camberwell", rating: 5, text: "Gas leak detected and certified the same day. Sarah explained everything clearly. Total peace of mind." },
  { name: "Tom H.", suburb: "Doncaster", rating: 5, text: "Whole bathroom rough-in for our reno. Communication was top notch the whole way through." },
];

export const ReviewsStrip = () => (
  <section className="section bg-muted/30">
    <div className="container-prose">
      <div className="flex items-center gap-3 mb-8">
        <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-accent text-accent" />)}</div>
        <span className="font-semibold">4.9 / 5 from local customers</span>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.slice(0, 3).map((r) => (
          <figure key={r.name} className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)]">
            <div className="flex gap-1 mb-3">{[...Array(r.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}</div>
            <blockquote className="text-foreground leading-relaxed mb-3 text-sm">"{r.text}"</blockquote>
            <figcaption className="text-xs text-muted-foreground">— <span className="font-semibold text-primary">{r.name}</span>, {r.suburb}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
