import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import {
  Building2, Clock, FileText, Phone, Receipt, ShieldCheck,
  CheckCircle, Users, CalendarClock, Camera,
} from "lucide-react";
import { SITE, SERVICES } from "@/lib/site";

const AGENCIES = [
  "Flare Real Estate",
  "Woodards",
  "Ray White",
  "Harcourts",
  "Jellis Craig",
  "Dockings",
  "Biggin & Scott",
  "Ace Body Corporate",
];

const FAQS = [
  {
    q: "Can you attend a tenant maintenance request the same day?",
    a: "Yes. Jobs logged before 12pm on a weekday are almost always attended same day across Melbourne's eastern suburbs. Urgent items under the Residential Tenancies Act — burst pipes, blocked toilets, no hot water, sewage overflow — are treated as priority and attended within hours, 24/7.",
  },
  {
    q: "What do your reports include?",
    a: "Every job returns a written report with the fault found, work completed, parts used, photos before and after, CCTV footage where relevant, recommended follow-up works, and a clear cost breakdown. Reports are emailed as a PDF you can forward straight to the owner or committee.",
  },
  {
    q: "Do you liaise directly with tenants?",
    a: "Yes. Give us the tenant's name and number and we'll book access, confirm the window, send an on-the-way text and report back to you once we're done. You don't have to sit in the middle.",
  },
  {
    q: "How do you handle quotes and owner approval?",
    a: "Small works are attended and invoiced against your standing approval limit. Anything above the limit gets a written quote with photos within 24 hours so you can seek owner or committee approval before we proceed.",
  },
  {
    q: "Are you licensed and insured for owners corporation work?",
    a: "Yes — Victorian Building Authority licensed for water, sanitary, drainage and gas, with $20m public liability. Certificates of currency and compliance certificates are supplied on request or attached to the job report.",
  },
  {
    q: "Can you invoice monthly instead of per job?",
    a: "Yes. Agencies and OC managers can run on 30-day account terms with a consolidated monthly statement broken down by property address, so reconciliation and owner on-charging is simple.",
  },
  {
    q: "Do you do common-property and multi-dwelling work?",
    a: "Yes — sewer and stormwater mains, common-property drainage, CCTV of shared lines, drain relining, gas services to multiple units, hot water plant, and backflow devices. We'll map the shared lines so responsibility between owner and OC is documented clearly.",
  },
];

const PropertyManagers = () => {
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Property Managers & Owners Corporations",
        item: `${SITE.url}/property-managers`,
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
    name: "Plumbing for Property Managers & Owners Corporations",
    serviceType: "Commercial and strata plumbing maintenance",
    provider: { "@id": `${SITE.url}/#business` },
    url: `${SITE.url}/property-managers`,
    audience: {
      "@type": "BusinessAudience",
      name: "Real estate agencies, property managers and owners corporation managers",
    },
    areaServed: { "@type": "City", name: "Melbourne" },
  };

  return (
    <>
      <Seo
        title="Plumber for Property Managers & Owners Corporations Melbourne"
        description="Same-day attendance, photo reports and 30-day accounts for Melbourne property managers and OC managers. Trusted by Woodards, Ray White, Harcourts, Jellis Craig and more."
        path="/property-managers"
        keywords={[
          "plumber for property managers melbourne",
          "owners corporation plumber melbourne",
          "strata plumber melbourne",
          "real estate maintenance plumber",
          "body corporate plumber melbourne",
        ]}
        jsonLd={{ "@context": "https://schema.org", "@graph": [breadcrumbList, faqJsonLd, serviceJsonLd] }}
      />

      {/* Hero */}
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-20 md:py-28">
          <p className="eyebrow text-accent flex items-center gap-2">
            <Building2 className="h-4 w-4" /> For agencies & OC managers
          </p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">
            The plumber your property managers stop chasing
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mb-8">
            Same-day attendance on tenant maintenance requests, photo-documented reports you can
            forward straight to the owner, direct tenant liaison and 30-day account terms. Licensed
            across all 42 eastern suburbs, 24/7 for urgent works.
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
              Open a trade account
            </Link>
          </div>
        </div>
      </section>

      {/* Agencies */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">Who we work with</p>
          <h2 className="mb-4">Trusted by Melbourne agencies and OC managers</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            We're on the maintenance panel for offices across Melbourne's east, handling everything
            from a leaking mixer in a rental to common-property sewer works in a 40-lot complex.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {AGENCIES.map((a) => (
              <div
                key={a}
                className="rounded-lg border bg-card px-4 py-5 text-center text-sm font-semibold"
              >
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="section bg-muted/30">
        <div className="container-prose">
          <p className="eyebrow text-accent">How we work</p>
          <h2 className="mb-8">Built around how a property office actually runs</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Clock, t: "Same-day attendance", d: "Jobs logged before midday are attended the same day. Urgent RTA items — burst pipes, no hot water, sewage — attended 24/7." },
              { icon: FileText, t: "Detailed written reports", d: "Fault found, work done, parts used, recommendations and costs. PDF you can forward to the owner or committee unedited." },
              { icon: Camera, t: "Photos & CCTV footage", d: "Before and after photos on every job, plus HD drain camera footage where the cause needs proving to an owner or insurer." },
              { icon: Users, t: "Direct tenant liaison", d: "We book access, confirm the window, text on the way and report back. You're not the middleman." },
              { icon: Receipt, t: "30-day account terms", d: "Consolidated monthly statement broken down by property address so reconciliation and on-charging is painless." },
              { icon: ShieldCheck, t: "Licensed & insured", d: "VBA licensed for water, sanitary, drainage and gas. $20m public liability, compliance certificates supplied." },
              { icon: CalendarClock, t: "Approval limits respected", d: "Small works done under your standing limit. Anything over gets a written quote with photos within 24 hours." },
              { icon: Building2, t: "Common property expertise", d: "Shared sewer and stormwater, drain relining, hot water plant, backflow devices and multi-unit gas services." },
              { icon: Phone, t: "One number, one plumber", d: "No call centre and no rotating subbies — you deal with the same licensed team every time." },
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

      {/* Split: PM vs OC */}
      <section className="section">
        <div className="container-prose">
          <h2 className="mb-6">Two different jobs — handled differently</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg border-l-4 border-accent bg-card p-6">
              <p className="eyebrow text-accent mb-3">Property managers</p>
              <ul className="space-y-2 text-sm">
                {[
                  "Same-day tenant maintenance attendance",
                  "Urgent repairs handled within RTA timeframes",
                  "Photo report for the owner on every job",
                  "Quotes for owner approval within 24 hours",
                  "Routine hot water, taps, toilets and blocked drains",
                  "Vacate and pre-lease plumbing checks",
                ].map((i) => (
                  <li key={i} className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" /> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border-l-4 border-primary bg-card p-6">
              <p className="eyebrow text-primary mb-3">Owners corporations</p>
              <ul className="space-y-2 text-sm">
                {[
                  "Common-property sewer and stormwater works",
                  "CCTV mapping of shared lines to settle responsibility",
                  "No-dig drain relining to avoid tearing up common areas",
                  "Hot water plant service and replacement",
                  "Backflow prevention testing and certification",
                  "Committee-ready reports and staged quotes",
                ].map((i) => (
                  <li key={i} className="flex gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-muted/30">
        <div className="container-prose">
          <p className="eyebrow text-accent">Services</p>
          <h2 className="mb-8">Everything a managed property needs</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="rounded-md border bg-card px-4 py-3 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
              >
                {s.title}
              </Link>
            ))}
          </div>
          <p className="text-muted-foreground text-sm mt-6">
            Call-out fees and typical job costs are on the{" "}
            <Link to="/pricing" className="text-accent underline-offset-4 hover:underline font-medium">
              pricing guide
            </Link>
            . Account holders are quoted per job in writing before work starts.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">FAQ</p>
          <h2 className="mb-8">Property manager & OC questions</h2>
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

      <CtaBand
        title="Open a trade account with J.O. Plumbing"
        subtitle="Same-day attendance, photo reports and 30-day terms for Melbourne agencies and owners corporations."
      />
    </>
  );
};

export default PropertyManagers;
