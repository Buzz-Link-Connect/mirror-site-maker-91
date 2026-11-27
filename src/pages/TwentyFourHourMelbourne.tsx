import { Link } from "@/lib/router-compat";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Clock, Phone, MapPin, AlertTriangle, DollarSign, CheckCircle } from "lucide-react";
import { SUBURBS, SITE } from "@/lib/site";
import { SE_REGION, SE_SUBURBS } from "@/lib/southEastSuburbs";
import { slugify } from "@/lib/slug";

const FAQS = [
  {
    q: "Is there really a 24 hour plumber available in Melbourne tonight?",
    a: "Yes. J.O. Plumbing runs a 24/7 on-call roster covering Melbourne's eastern suburbs every night, weekend and public holiday. Call +61 489 260 640 — a real licensed plumber answers, not a call centre. Average dispatch from call to van rolling is 8–12 minutes after hours.",
  },
  {
    q: "How much does a 24 hour plumber cost in Melbourne?",
    a: "After-hours call-out is $275, weekends (Sat & Sun 7am–5pm) are $185, weekday daytime is $55. On-site labour after hours is typically $220–$380/hr. Most after-hours jobs land between $280 and $650 all up — burst pipe make-safe, blocked drain clear, leaking toilet isolation. Public holidays usually add another 25–50%. Quoted in writing before we start work.",
  },
  {
    q: "How fast can a 24 hour plumber actually get to my suburb?",
    a: "For inner-east suburbs (Box Hill, Camberwell, Hawthorn, Burwood, Glen Waverley) — 45–75 minutes after hours. Middle-ring (Ringwood, Doncaster, Wantirna, Mulgrave) — 60–90 minutes. Outer (Croydon, Rowville, Ferntree Gully, Warrandyte) — 75–120 minutes. Anyone promising 15 minutes anywhere in Melbourne after midnight is exaggerating.",
  },
  {
    q: "What counts as needing a 24 hour plumber vs waiting until morning?",
    a: "Call now if: water is actively flooding, you can't shut the main off, you smell gas (call 132 771 first), sewage is overflowing inside, or you have no water at all with kids/elderly. Wait until morning if: only no hot water, a single tap is dripping, or a toilet is leaking but you've isolated it at the wall. Waiting saves 50–70% on the bill.",
  },
  {
    q: "Are you actually licensed to do gas and hot water work after hours?",
    a: "Yes. Every after-hours plumber on the J.O. team is Victorian Building Authority licensed for water, sanitary, drainage and gas. After-hours gas and hot water repairs ship with the same VBA compliance certificate as daytime work, emailed to you within 48 hours.",
  },
  {
    q: "Do I pay extra if it's past midnight or a public holiday?",
    a: "Same after-hours rate applies from 8pm to 7am weeknights and all day Saturday/Sunday. Public holidays (Christmas Day, Good Friday, ANZAC Day morning, etc.) add 25–50% on top of the after-hours rate — it's quoted up-front so you can decide whether to wait.",
  },
];

const TwentyFourHourMelbourne = () => {
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "24 Hour Plumber Melbourne",
        item: `${SITE.url}/24-hour-plumber-melbourne`,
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
    name: "24 Hour Plumber Melbourne",
    serviceType: "24/7 Emergency Plumbing",
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: [...SUBURBS, ...SE_SUBURBS].map((s) => ({ "@type": "City", name: s })),
    url: `${SITE.url}/24-hour-plumber-melbourne`,
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  };

  return (
    <>
      <Seo
        title="24 Hour Plumber Melbourne | 24/7 Near You | J.O. Plumbing"
        description="Need a 24 hour plumber in Melbourne? We answer every call, every hour, across 42 eastern suburbs — burst pipes, blocked drains and gas, quoted upfront."
        path="/24-hour-plumber-melbourne"
        keywords={[
          "24 hour plumber melbourne",
          "24 hour plumber near me",
          "24/7 plumber melbourne",
          "after hours plumber melbourne",
          "emergency plumber near me",
          "plumber near me",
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
            <Clock className="h-4 w-4" /> Answering calls right now
          </p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">
            24 hour plumber in Melbourne — real plumber, real phone, every hour
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mb-8">
            Burst pipe at 2am? No water before school? Gas smell on a Sunday? A licensed J.O. plumber
            is on call across Melbourne's eastern suburbs — 365 nights a year. Call answered by a
            plumber, not a call centre. Quote in writing before we leave the depot.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
            >
              <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
            </a>
            <Link
              to="/emergency-plumber-melbourne"
              className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 px-6 py-3 rounded-md font-semibold hover:bg-primary-foreground/20 transition"
            >
              See emergency hub
            </Link>
          </div>
        </div>
      </section>

      {/* Why us 24/7 */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">What "24 hour" actually means here</p>
          <h2 className="mb-6">Most "24/7" plumbers in Melbourne aren't</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Try calling them at 3am. You'll get an answering machine, an overseas call centre, or a
            quote-broker who sells your job to whoever bids first. Here's what's different:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Phone, t: "A plumber answers", d: "Not a call centre. The person who picks up is the one driving to your house." },
              { icon: Clock, t: "8–12 min dispatch", d: "Average time from your call to a van rolling out of Forest Hill, any hour." },
              { icon: DollarSign, t: "Price in writing first", d: "Even at 2am — you get the after-hours rate and a job quote before work starts." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-lg border bg-card p-6">
                <Icon className="h-6 w-6 text-accent mb-3" />
                <h3 className="text-lg font-semibold mb-2">{t}</h3>
                <p className="text-muted-foreground text-sm">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing table */}
      <section className="section bg-muted/30">
        <div className="container-prose">
          <p className="eyebrow text-accent">After-hours pricing</p>
          <h2 className="mb-4">What you'll actually pay at 11pm on a Tuesday</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl">
            Real ranges from real jobs over the last 12 months. Quoted in writing before we start —
            no "we'll work it out at the end."
          </p>
          <div className="overflow-x-auto rounded-lg border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-foreground">
                <tr>
                  <th className="text-left p-4 font-semibold">After-hours job</th>
                  <th className="text-left p-4 font-semibold">Typical all-in</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr><td className="p-4">Weekend call-out fee (Sat & Sun 7am–5pm)</td><td className="p-4 font-medium">$185</td></tr>
                <tr><td className="p-4">After-hours call-out fee</td><td className="p-4 font-medium">$275</td></tr>
                <tr><td className="p-4">Burst pipe — make safe + isolate</td><td className="p-4 font-medium">$280–$450</td></tr>
                <tr><td className="p-4">Blocked drain clear (after hours)</td><td className="p-4 font-medium">$380–$650</td></tr>
                <tr><td className="p-4">Hot water unit isolation + temporary fix</td><td className="p-4 font-medium">$220–$420</td></tr>
                <tr><td className="p-4">Leaking toilet — isolate at wall</td><td className="p-4 font-medium">$220–$340</td></tr>
                <tr><td className="p-4">Gas leak — find, isolate, certify</td><td className="p-4 font-medium">$420–$780</td></tr>
                <tr><td className="p-4">Public holiday surcharge</td><td className="p-4 font-medium">+25–50%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground text-sm mt-4">
            Full breakdown:{" "}
            <Link to="/pricing" className="text-accent underline-offset-4 hover:underline font-medium">
              J.O. Plumbing pricing guide
            </Link>{" "}
            · daytime rates apply 7am–8pm weekdays.
          </p>
        </div>
      </section>

      {/* Suburbs */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">Coverage</p>
          <h2 className="mb-2">42 Melbourne suburbs, every hour</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            We're on call across Boroondara, Whitehorse, Manningham, Maroondah, Knox and Monash. Tap
            your suburb for local response times and recent jobs.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...SUBURBS].sort().map((s) => (
              <Link
                key={s}
                to={`/areas/${slugify(s)}`}
                className="rounded-md border bg-card px-4 py-3 text-sm font-medium hover:border-accent hover:text-accent transition-colors flex items-center gap-2"
              >
                <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
                24/7 plumber {s}
              </Link>
            ))}
          </div>
          <h3 className="mt-10 mb-4">{SE_REGION}</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...SE_SUBURBS].sort().map((s) => (
              <Link
                key={s}
                to={`/areas/${slugify(s)}`}
                className="rounded-md border bg-card px-4 py-3 text-sm font-medium hover:border-accent hover:text-accent transition-colors flex items-center gap-2"
              >
                <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
                24/7 plumber {s}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wait vs call */}
      <section className="section bg-muted/30">
        <div className="container-prose">
          <h2 className="mb-6">Should you actually call us tonight?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg border-l-4 border-destructive bg-card p-6">
              <p className="eyebrow text-destructive flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4" /> Call now
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /> Water actively flooding</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /> Can't shut the main off</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /> Sewage overflowing inside</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /> No water at all (kids/elderly)</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /> Gas smell (ring 132 771 first)</li>
              </ul>
            </div>
            <div className="rounded-lg border-l-4 border-accent bg-card p-6">
              <p className="eyebrow text-accent flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4" /> Wait until 7am
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" /> No hot water (cold shower for one morning)</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" /> Single dripping tap</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" /> Slow draining sink</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" /> Toilet isolated at the wall</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" /> Saves 50–70% on the bill</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">FAQ</p>
          <h2 className="mb-8">24 hour plumber Melbourne — common questions</h2>
          <div className="space-y-4">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-lg border bg-card p-5 open:border-accent"
              >
                <summary className="cursor-pointer font-semibold list-none flex justify-between items-center">
                  {f.q}
                  <span className="text-accent ml-4 group-open:rotate-180 transition-transform">⌄</span>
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

export default TwentyFourHourMelbourne;
