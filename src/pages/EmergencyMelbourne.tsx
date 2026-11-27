import { Link } from "@/lib/router-compat";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { AlertTriangle, Clock, Phone, MapPin, Droplet, Flame } from "lucide-react";
import { SUBURBS, SITE } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { SE_REGION, SE_SUBURBS } from "@/lib/southEastSuburbs";
import { slugify } from "@/lib/slug";

const REGION_ORDER = [
  "Whitehorse",
  "Manningham",
  "Maroondah",
  "Boroondara",
  "Knox",
  "Monash",
  "Glen Eira / Stonnington",
];

const slugifyRegion = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const grouped = REGION_ORDER.map((region) => ({
  region,
  slug: slugifyRegion(region),
  suburbs: SUBURBS.filter((s) => SUBURB_META[s]?.region === region).sort(),
}))
  .filter((g) => g.suburbs.length > 0)
  .concat([{ region: SE_REGION, slug: slugifyRegion(SE_REGION), suburbs: [...SE_SUBURBS].sort() }]);

const FAQS = [
  {
    q: "What counts as a real plumbing emergency in Melbourne?",
    a: "Active flooding from a burst pipe, no water at all to a household with kids or elderly, a gas smell (call 132 771 first), or sewer overflowing inside the home. No hot water alone is usually not a true emergency — waiting until business hours can save 40–60% on the bill.",
  },
  {
    q: "How fast can an emergency plumber get to my suburb?",
    a: "For inner and middle Melbourne suburbs (Whitehorse, Boroondara, Monash, Stonnington), expect 45–90 minutes after hours. Outer suburbs like outer Knox, Maroondah and Manningham can be 60–120 minutes. Anyone promising 15-minute arrival anywhere in Melbourne is either lucky or lying.",
  },
  {
    q: "How much does an after-hours emergency plumber cost in Melbourne?",
    a: "Expect a call-out fee of $180–$280 after hours and labour at $220–$380/hr. Public holidays usually double the standard rate. See our full pricing breakdown for line-item examples on the 12 most common emergency jobs.",
  },
  {
    q: "What should I do before the plumber arrives?",
    a: "Three things: turn the water main off at the meter (front of the property), switch off power at the mains if water is near electrical fittings, and open the lowest tap in the house (laundry or outside) to drain residual pressure. Take photos for insurance before you start cleaning up.",
  },
  {
    q: "Will my home insurance cover the emergency plumber bill?",
    a: "Most Australian home insurance covers the damage caused by a burst — wet carpet, ruined plaster, replaced flooring — but not the plumbing repair itself. Hidden pipe bursts inside walls are sometimes covered under 'escape of liquid'. Lodge the claim within 24 hours with your photos and the plumber's invoice.",
  },
];

const EmergencyMelbourne = () => {
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Emergency Plumber Melbourne",
        item: `${SITE.url}/emergency-plumber-melbourne`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "24/7 Emergency Plumber Melbourne",
    serviceType: "Emergency Plumbing",
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: [...SUBURBS, ...SE_SUBURBS].map((s) => ({ "@type": "City", name: s })),
    url: `${SITE.url}/emergency-plumber-melbourne`,
  };

  return (
    <>
      <Seo
        title="Emergency Plumber Melbourne | 24/7 | J.O. Plumbing"
        description="24/7 emergency plumber for Melbourne's eastern suburbs — burst pipes, blocked drains, gas leaks. Find your suburb and see honest after-hours pricing."
        path="/emergency-plumber-melbourne"
        keywords={[
          "emergency plumber melbourne",
          "emergency plumber near me",
          "24 hour plumber melbourne",
          "burst pipe melbourne",
          "after hours plumber",
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbList, faqJsonLd, serviceJsonLd],
        }}
      />

      {/* Hero */}
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-20 md:py-28">
          <p className="eyebrow text-accent-bright flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" /> 24/7 emergency response
          </p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">
            Emergency plumber in Melbourne — your suburb, in the next 60 minutes
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mb-8">
            Burst pipe, blocked drain, gas leak or no hot water at 2am? We cover every suburb in
            Melbourne's east. Quoted before we leave the depot, compliance certificate in your inbox.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
            >
              <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 px-6 py-3 rounded-md font-semibold hover:bg-primary-foreground/20 transition"
            >
              Request a callback
            </Link>
          </div>
        </div>
      </section>

      {/* What to do first */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">First 10 minutes</p>
          <h2 className="mb-6">Before we arrive — do these three things</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-lg border bg-card p-6">
              <Droplet className="h-6 w-6 text-accent mb-3" />
              <h3 className="text-lg font-semibold mb-2">1. Kill the water main</h3>
              <p className="text-muted-foreground text-sm">
                Concrete pit at the front of the property. Turn clockwise until it stops — don't
                force past the stop.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <AlertTriangle className="h-6 w-6 text-accent mb-3" />
              <h3 className="text-lg font-semibold mb-2">2. Kill the power</h3>
              <p className="text-muted-foreground text-sm">
                If water is near power points, downlights or the switchboard, flip the main off.
                Non-negotiable.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <Clock className="h-6 w-6 text-accent mb-3" />
              <h3 className="text-lg font-semibold mb-2">3. Open the lowest tap</h3>
              <p className="text-muted-foreground text-sm">
                Laundry or outside tap. Drains residual pressure and stops the leak weeping while
                you wait.
              </p>
            </div>
          </div>
          <p className="text-muted-foreground">
            Full step-by-step:{" "}
            <Link
              to="/blog/emergency-plumber-near-me-first-10-minutes"
              className="text-accent underline-offset-4 hover:underline font-medium"
            >
              Emergency plumber near me — what to do in the first 10 minutes
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Suburbs grid by region */}
      <section className="section bg-muted/30">
        <div className="container-prose">
          <p className="eyebrow text-accent">Coverage</p>
          <h2 className="mb-2">Find your Melbourne suburb</h2>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            Every suburb below has its own page with local response times, recent jobs and council
            water-authority info. Click yours for suburb-specific detail.
          </p>
          <div className="space-y-10">
            {grouped.map((g) => (
              <div key={g.region}>
                <h3 className="mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" /> {g.region}
                </h3>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {g.suburbs.map((s) => (
                    <Link
                      key={s}
                      to={`/areas/${slugify(s)}`}
                      className="rounded-md border bg-card px-4 py-3 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
                    >
                      Emergency plumber {s}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing + related reading */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">Honest pricing</p>
          <h2 className="mb-4">What an after-hours plumber actually costs</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl">
            Our call-out is{" "}
            <strong className="text-foreground">{SITE.callOutWeekdayDisplay} weekday</strong> /{" "}
            <strong className="text-foreground">{SITE.callOutAfterHoursDisplay} after hours</strong>,
            quoted in writing before we leave. For full line-item pricing on the most common
            emergency jobs:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              to="/blog/plumber-cost-melbourne-callout-hourly-after-hours"
              className="rounded-lg border bg-card p-6 hover:border-accent transition-colors group"
            >
              <p className="eyebrow text-accent mb-2">Pricing guide</p>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent">
                How much does a plumber cost in Melbourne? (2026)
              </h3>
              <p className="text-sm text-muted-foreground">
                Call-out, hourly, after-hours, and fixed prices on the 12 most common jobs.
              </p>
            </Link>
            <Link
              to="/blog/emergency-plumber-near-me-first-10-minutes"
              className="rounded-lg border bg-card p-6 hover:border-accent transition-colors group"
            >
              <p className="eyebrow text-accent mb-2">First response</p>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent">
                Emergency plumber near me — first 10 minutes
              </h3>
              <p className="text-sm text-muted-foreground">
                Exactly what to do before the plumber arrives, by minute.
              </p>
            </Link>
            <Link
              to="/blog/local-plumber-melbourne-how-to-find-trustworthy"
              className="rounded-lg border bg-card p-6 hover:border-accent transition-colors group"
            >
              <p className="eyebrow text-accent mb-2">Hiring</p>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent">
                How to find a local Melbourne plumber you can trust
              </h3>
              <p className="text-sm text-muted-foreground">
                The 7 checks that separate a real local from a lead-gen front.
              </p>
            </Link>
            <Link
              to="/services/burst-pipes"
              className="rounded-lg border bg-card p-6 hover:border-accent transition-colors group"
            >
              <p className="eyebrow text-accent mb-2">Service</p>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-accent">
                Burst pipe repair
              </h3>
              <p className="text-sm text-muted-foreground">
                24/7 emergency response — make-safe tonight, permanent fix quoted in writing.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Gas emergencies notice */}
      <section className="section bg-muted/30">
        <div className="container-prose">
          <div className="rounded-lg border-l-4 border-accent bg-card p-6 flex gap-4">
            <Flame className="h-6 w-6 text-accent shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold mb-2">Smell gas? Call 132 771 first</h3>
              <p className="text-muted-foreground text-sm">
                For any suspected gas leak, ring the Victorian gas emergency line on{" "}
                <a href="tel:132771" className="text-accent font-medium">
                  132 771
                </a>{" "}
                before you call us. They'll isolate at the meter. Then call us for the licensed
                repair and VBA compliance certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">FAQ</p>
          <h2 className="mb-8">Melbourne emergency plumber — common questions</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-lg border bg-card p-5 open:border-accent"
              >
                <summary className="cursor-pointer font-semibold list-none flex justify-between items-center">
                  {f.q}
                  <span className="text-accent ml-4 group-open:rotate-180 transition-transform">
                    ⌄
                  </span>
                </summary>
                <p className="text-muted-foreground mt-3 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default EmergencyMelbourne;
