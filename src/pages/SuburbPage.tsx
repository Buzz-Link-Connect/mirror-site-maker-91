import { useParams, Link } from "@/lib/router-compat";
import NotFound from "@/pages/NotFound";
import SouthEastSuburbPage from "@/pages/SouthEastSuburbPage";
import { seSuburbBySlug } from "@/lib/southEastSuburbs";
import { useState } from "react";
import {
  Check, Phone, ChevronRight, MapPin, Star, Mail, Send,
  ShieldCheck, Clock, FileText, BadgeCheck, PlayCircle, MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { SuburbAiBlock } from "@/components/SuburbAiBlock";
import { ReviewsWidget } from "@/components/ReviewsWidget";
import { SITE, SUBURBS, SERVICES } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { faqSchema } from "@/lib/seo";
import { buildSuburbSeo } from "@/lib/suburbSeo";
import { suburbAnchor } from "@/lib/suburbLinks";
import { SUBURB_GEO } from "@/lib/suburbGeo";
import { SUBURB_PRICE_JOBS } from "@/lib/pricing";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const SuburbPage = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const suburb = SUBURBS.find((s) => slugify(s) === slug);
  const meta = suburb ? SUBURB_META[suburb] : undefined;

  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const seSuburb = seSuburbBySlug(slug);
  if (seSuburb) return <SouthEastSuburbPage suburb={seSuburb} />;
  if (!suburb || !meta) return <NotFound />;

  const sameRegion = SUBURBS.filter((s) => s !== suburb && SUBURB_META[s]?.region === meta.region);
  const otherNearby = SUBURBS.filter((s) => s !== suburb && SUBURB_META[s]?.region !== meta.region).slice(0, 8);
  const tel = `tel:${SITE.phone.replace(/\s/g, "")}`;
  const url = `${SITE.url}/areas/${slug}`;
  const ogFallback = `${SITE.url}/og-default.jpg`;
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const ogImage = supabaseUrl
    ? `${supabaseUrl}/functions/v1/og-suburb?` +
      new URLSearchParams({
        suburb,
        postcode: meta.postcode,
        region: meta.region,
        problem: meta.problem,
      }).toString()
    : ogFallback;

  // Suburb-specific SEO templates: title + meta description vary per suburb
  // (chosen via stable hash of suburb name) and weave in unique metadata
  // so no two pages share the same title or description pattern.
  const seoTpl = buildSuburbSeo(suburb, meta);
  const title = seoTpl.title;
  const description = seoTpl.description;
  const keywords = seoTpl.keywords;

  const neighbours = sameRegion.slice(0, 3).join(", ") || otherNearby.slice(0, 3).join(", ");

  const faqs = [
    {
      q: `How quickly can a plumber get to ${suburb} ${meta.postcode}?`,
      a: `${SITE.shortName} runs plumbers across ${meta.region} every day, so for ${suburb} ${meta.postcode} we typically reach you within the hour for emergencies and same-day for standard jobs. If you're near ${meta.landmark}, we're often only minutes away.`,
    },
    {
      q: `What's the most common plumbing problem in ${suburb}?`,
      a: `In ${suburb} the job we get called to most often is ${meta.problem}. It's typical of the ${meta.housing} you find around ${meta.landmark}. We carry the gear to diagnose and fix it on the first visit, including CCTV camera inspections when we need to see what's happening underground.`,
    },
    {
      q: `Do you charge a call-out fee for ${suburb} jobs?`,
      a: `Our call-out is a flat ${SITE.callOutWeekdayDisplay} weekday / ${SITE.callOutAfterHoursDisplay} after-hours across ${suburb} and ${meta.region}. You get a fixed-price quote up front before any work starts — the price we quote is the price you pay.`,
    },
    {
      q: `Can you handle emergency burst pipes or gas leaks in ${suburb} after hours?`,
      a: `Yes — ${SITE.shortName} runs 24/7 emergency response across ${suburb} and the ${meta.region} area for burst pipes, major leaks and suspected gas leaks. Call ${SITE.phoneDisplay} any time, day or night, and a licensed plumber or gas fitter will be dispatched straight away.`,
    },
    {
      q: `Which suburbs near ${suburb} do you also service?`,
      a: `As well as ${suburb}, ${SITE.shortName} services the wider ${meta.region} area${neighbours ? ` — including ${neighbours}` : ""}. Same local team, same upfront pricing, same workmanship guarantee.`,
    },
    {
      q: `Are your plumbers licensed and insured to work in ${suburb}?`,
      a: `Yes — every plumber and gas fitter on the ${SITE.shortName} team is fully licensed by the Victorian Building Authority (VBA) and carries public liability insurance. All work in ${suburb} is compliant with Victorian plumbing regulations and comes with a workmanship guarantee.`,
    },
  ];

  // BreadcrumbList — gives Google a hierarchical trail to render in SERPs
  // (Home › Service Areas › {Region} › {Suburb}). Each item has an absolute URL.
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: `${SITE.url}/areas` },
      { "@type": "ListItem", position: 3, name: `${meta.region} plumbers`, item: `${SITE.url}/areas#${slugify(meta.region)}` },
      { "@type": "ListItem", position: 4, name: `${suburb} ${meta.postcode}`, item: url },
    ],
  };

  const geo = SUBURB_GEO[suburb];
  const suburbBusinessSchema = {
    "@context": "https://schema.org",
    // Merges into the single sitewide business node — no extra type/rating.
    "@id": `${SITE.url}/#business`,
    areaServed: [
      { "@type": "Place", name: `${suburb}, VIC ${meta.postcode}` },
      { "@type": "AdministrativeArea", name: `${meta.region}, Victoria` },
      ...(geo
        ? [{
            "@type": "GeoCircle",
            geoMidpoint: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
            geoRadius: 5000,
          }]
        : []),
    ],
    knowsAbout: [
      meta.problem,
      "Blocked drains",
      "Burst pipes",
      "Hot water systems",
      "Gas fitting",
      "Leak detection",
      "CCTV drain inspections",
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
      areaServed: { "@type": "Place", name: `${suburb}, VIC ${meta.postcode}` },
      availableLanguage: ["English"],
    },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      toast({ title: "Name, phone and email are required", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.functions.invoke("submit-lead", {
        body: { ...form, suburb, source: `suburb-page:${slug}` },
      });
      if (error) throw error;
      toast({ title: "Request received", description: `We'll call you back about your job in ${suburb} shortly.` });
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      toast({ title: "Couldn't send right now", description: `Please call ${SITE.phoneDisplay} directly.`, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title={title}
        description={description}
        path={`/areas/${slug}`}
        canonical={url}
        keywords={keywords}
        ogTitle={title}
        ogDescription={description}
        ogType="business.business"
        ogSiteName={SITE.name}
        ogLocale="en_AU"
        ogImage={ogImage}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [suburbBusinessSchema, breadcrumbSchema, faqSchema(faqs)],
        }}
      />

      {/* Breadcrumb */}
      <section className="bg-secondary border-b border-border">
        <div className="container-prose py-4 text-sm text-muted-foreground flex items-center gap-1">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/areas" className="hover:text-accent">Service Areas</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary font-medium">{suburb}</span>
        </div>
      </section>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-14 md:py-20 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium text-primary-foreground/90 mb-5 border border-primary-foreground/15">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>{suburb}, VIC {meta.postcode} · {meta.region}</span>
            </div>
            <h1 className="text-primary-foreground mb-5">Plumber in {suburb} {meta.postcode}</h1>
            <p className="text-lg text-primary-foreground/85 mb-6 max-w-xl">
              {meta.intro}
            </p>
            <p className="text-sm font-medium text-primary-foreground/90 mb-6">
              4.9★ from 330+ Google reviews · Licensed VBA plumbers · Fixed written quotes
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
                <a href={tel}><Phone className="mr-2 h-5 w-5" />Call now — {SITE.phoneDisplay}</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link to="/estimate"><MessageSquare className="mr-2 h-5 w-5" />60-sec instant estimate</Link>
              </Button>
            </div>

            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {[
                `Local team across ${meta.region}`,
                "VBA licensed plumbers & gas fitters",
                "Fixed price before work starts",
                "24/7 emergency — no inflated rates",
              ].map((b) => (
                <li key={b} className="flex gap-2.5 text-sm text-primary-foreground/90">
                  <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Floating local card */}
          <div className="relative">
            <div className="bg-card text-foreground rounded-2xl shadow-[var(--shadow-elevated)] p-6 border border-border">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}</div>
                <span className="text-sm text-muted-foreground">4.9/5 from {suburb} customers</span>
              </div>
              <p className="eyebrow">Most common job in {suburb}</p>
              <p className="text-lg font-semibold text-primary mb-3 capitalize">{meta.problem}</p>
              <p className="text-sm text-muted-foreground mb-5">
                Typical of {meta.housing} around {meta.landmark}. We diagnose and fix on the first visit.
              </p>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">Weekday call-out</p>
                  <p className="text-lg font-bold text-primary">{SITE.callOutWeekdayDisplay}</p>
                </div>
                <div className="bg-secondary rounded-lg p-3">
                  <p className="text-xs text-muted-foreground">After-hours</p>
                  <p className="text-lg font-bold text-primary">{SITE.callOutAfterHoursDisplay}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-card border-b border-border">
        <div className="container-prose py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: BadgeCheck, label: "VBA licensed", sub: "Plumbing & gas" },
            { icon: Clock, label: "Same-day", sub: `In ${meta.region}` },
            { icon: FileText, label: "Fixed price", sub: "Quoted in writing" },
            { icon: ShieldCheck, label: "Guaranteed", sub: "Workmanship" },
          ].map((t) => (
            <div key={t.label} className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <t.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-primary text-sm leading-tight">{t.label}</p>
                <p className="text-xs text-muted-foreground">{t.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN CONTENT + STICKY SIDEBAR */}
      <section className="section">
        <div className="container-prose grid lg:grid-cols-[1fr_320px] gap-10">
          <div className="space-y-6">
            <div className="mb-2">
              <p className="eyebrow">Trusted local plumbers</p>
              <h2 className="mb-2">Plumbing in {suburb} {meta.postcode}</h2>
              <p className="text-muted-foreground">
                {SITE.founder} and the {SITE.shortName} team have been fixing plumbing problems across {meta.region} for years. We know {suburb} — the streets around {meta.landmark}, the {meta.housing}, and the issues that come with them.
              </p>
            </div>

            <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">1</span>
                <h3 className="text-xl m-0">The most common job in {suburb}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-3">
                {meta.localNote}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Local tip:</strong> {meta.tip}
              </p>
            </article>

            <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">2</span>
                <h3 className="text-xl m-0">Honest pricing in {meta.region}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Flat {SITE.callOutWeekdayDisplay} weekday call-out, {SITE.callOutAfterHoursDisplay} after-hours — no surcharge on parts or hourly rate at night or on weekends. Every job is quoted in writing before we start, and the price we quote is the price you pay.
              </p>
            </article>

            <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">3</span>
                <h3 className="text-xl m-0">Why {suburb} locals choose {SITE.shortName}</h3>
              </div>
              <ul className="space-y-2.5">
                {[
                  `Local team — fast response anywhere in ${meta.region}`,
                  "Licensed Victorian plumbers and gas fitters (VBA registered)",
                  "Fixed-price quotes before any work starts",
                  "Workmanship guarantee on every job",
                  "24/7 emergency response with no inflated surcharges",
                ].map((b) => (
                  <li key={b} className="flex gap-2.5 text-muted-foreground"><Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />{b}</li>
                ))}
              </ul>
            </article>

            <div id="prices" className="scroll-mt-24">
              <h2 className="mb-2">Plumbing prices in {suburb}</h2>
              <p className="text-muted-foreground mb-4">
                Our call-out fees are the same in {suburb} as everywhere else we work — there are no travel surcharges by suburb.
              </p>
              <ul className="space-y-2.5 mb-5">
                {[
                  `${SITE.callOutWeekdayDisplay} call-out, Mon–Fri 7am–5pm — credited toward the job if you go ahead`,
                  `${SITE.callOutWeekendDisplay} call-out, Sat–Sun 7am–5pm`,
                  `${SITE.callOutAfterHoursDisplay} call-out, after-hours & public holidays`,
                ].map((b) => (
                  <li key={b} className="flex gap-2.5 text-muted-foreground"><Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />{b}</li>
                ))}
              </ul>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                {SUBURB_PRICE_JOBS.map((c, i) => (
                  <div key={c.job} className={`flex items-start justify-between gap-4 p-4 ${i % 2 ? "bg-secondary/40" : ""}`}>
                    <div className="font-medium text-primary">{c.job}</div>
                    <span className="text-accent font-semibold whitespace-nowrap">{c.price}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                <strong>Estimates only.</strong> Ranges reflect the Victorian residential plumbing market average. Your price is confirmed in a fixed written quote on site, before any work starts.{" "}
                <Link to="/pricing" className="text-accent hover:underline">See our full pricing guide</Link>.
              </p>
            </div>

            {/* Context-aware internal links to neighbouring suburb pages.
                Short, natural anchors only (Round 4 SEO); richer context stays
                in plain text outside the <a>. */}
            {(sameRegion.length > 0 || otherNearby.length > 0) && (
              <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">4</span>
                  <h3 className="text-xl m-0">Streets and suburbs we cover near {suburb}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Because we run a local team across {meta.region}, when we're booked into {suburb} we're often only a few minutes from a job in the next suburb over. That means faster response times and the same fixed-price quoting wherever you are.
                </p>
                <ul className="space-y-2.5">
                  {sameRegion.slice(0, 4).map((s) => {
                    const m = SUBURB_META[s];
                    if (!m) return null;
                    return (
                      <li key={s} className="flex gap-2.5 text-muted-foreground">
                        <ChevronRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <Link to={`/areas/${slugify(s)}`} className="hover:text-accent transition-colors">
                          {suburbAnchor(s, suburb, "body")}
                        </Link>
                        <span aria-hidden="true"> — {m.problem} near {m.landmark}</span>
                      </li>
                    );
                  })}
                  {otherNearby.slice(0, 2).map((s) => {
                    const m = SUBURB_META[s];
                    if (!m) return null;
                    return (
                      <li key={s} className="flex gap-2.5 text-muted-foreground">
                        <ChevronRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <Link to={`/areas/${slugify(s)}`} className="hover:text-accent transition-colors">
                          {suburbAnchor(s, suburb, "body")}
                        </Link>
                        <span aria-hidden="true"> — {m.region}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            )}

            {/* Services we cover */}
            <div className="pt-2">
              <h3 className="mb-4">Plumbing services we cover in {suburb}</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="group bg-card border border-border rounded-xl p-4 hover:border-accent hover:shadow-[var(--shadow-card)] transition-all"
                  >
                    <p className="font-semibold text-primary group-hover:text-accent transition-colors flex items-center justify-between">
                      {s.title}
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{s.short}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky sidebar — callback form */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-4">
            <div className="bg-[image:var(--gradient-hero)] text-primary-foreground p-6 rounded-xl shadow-[var(--shadow-elevated)]">
              <p className="text-xs uppercase tracking-wider text-primary-foreground/85 font-semibold mb-2">Talk to a real plumber</p>
              <p className="text-2xl font-bold text-primary-foreground mb-1">{SITE.phoneDisplay}</p>
              <p className="text-sm text-primary-foreground/80 mb-4">{SITE.hours}</p>
              <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
                <a href={tel}><Phone className="mr-2 h-4 w-4" />Call now</a>
              </Button>
            </div>

            <div className="bg-card border border-border rounded-xl p-5 shadow-[var(--shadow-card)]">
              <h3 className="text-base mb-1">Request a callback in {suburb}</h3>
              <p className="text-xs text-muted-foreground mb-3">Quick estimate or book a visit — we'll call you back fast.</p>
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div>
                  <Label htmlFor="name" className="sr-only">Name</Label>
                  <Input id="name" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div>
                  <Label htmlFor="phone" className="sr-only">Phone</Label>
                  <Input id="phone" type="tel" placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <div>
                  <Label htmlFor="email" className="sr-only">Email</Label>
                  <Input id="email" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div>
                  <Label htmlFor="message" className="sr-only">What's the issue?</Label>
                  <Textarea id="message" placeholder={`Briefly describe the issue in ${suburb}…`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3} />
                </div>
                <Button type="submit" disabled={submitting} className="w-full bg-accent hover:bg-accent/90">
                  <Send className="mr-2 h-4 w-4" />{submitting ? "Sending…" : "Request callback"}
                </Button>
              </form>
              <a href={`mailto:${SITE.email}?subject=Plumbing enquiry — ${suburb}`} className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-accent">
                <Mail className="h-3.5 w-3.5" />{SITE.email}
              </a>
            </div>

            <div className="bg-secondary p-5 rounded-xl border border-border">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-accent" />
                <p className="text-xs uppercase tracking-wider text-primary font-semibold">Service area</p>
              </div>
              <p className="text-sm text-muted-foreground">{suburb} {meta.postcode} & all of {meta.region}.</p>
            </div>
          </aside>
        </div>
      </section>

      {/* WHAT TO EXPECT — VIDEO PLACEHOLDER */}
      <section className="bg-secondary section">
        <div className="container-prose">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="eyebrow">Watch before you book</p>
            <h2 className="mb-3">What to expect from a {suburb} call-out</h2>
            <p className="text-muted-foreground">Short videos walking you through exactly what happens when we arrive on a job in {suburb} — so there are no surprises.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { label: "What to expect", desc: `From the moment we knock on your ${suburb} door until we leave the site clean.` },
              { label: "How it works", desc: `The actual diagnosis-to-fix process for ${meta.problem}.` },
              { label: "Cost & options", desc: "What drives the price and which option suits your situation." },
            ].map((v) => (
              <div key={v.label} className="group relative aspect-video bg-primary/90 rounded-xl overflow-hidden cursor-pointer shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all">
                <div className="absolute inset-0 bg-[image:var(--gradient-overlay)]" />
                <div className="relative h-full flex flex-col items-center justify-center text-primary-foreground p-5 text-center">
                  <PlayCircle className="h-14 w-14 mb-3 text-primary-foreground/90 group-hover:text-accent group-hover:scale-110 transition-all" />
                  <p className="font-semibold mb-1">{v.label}</p>
                  <p className="text-xs text-primary-foreground/80">{v.desc}</p>
                  <span className="absolute top-3 right-3 text-[10px] uppercase tracking-wider bg-accent text-accent-foreground px-2 py-0.5 rounded-full font-bold">Coming soon</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container-prose">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow">Our process</p>
            <h2 className="mb-3">Four steps, zero surprises</h2>
            <p className="text-muted-foreground">The same process whether it's a $250 tap repair in {suburb} or a $15,000 relining job.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "You call or request a callback", d: `Speak to a real plumber — never a call centre. We listen, ask the right questions and book the right slot for ${suburb}.` },
              { n: "02", t: "We diagnose on site", d: `Licensed plumber arrives in a marked van — often within the hour anywhere in ${meta.region}. We assess and show you the actual issue.` },
              { n: "03", t: "Fixed quote in writing", d: "You see the price before any work starts. If there are options, you see all of them — repair vs. replace." },
              { n: "04", t: "We fix it & clean up", d: "Workmanship guaranteed. Compliance certificate where required. Site left cleaner than we found it." },
            ].map((s) => (
              <div key={s.n} className="bg-card p-6 rounded-xl border border-border hover:border-accent transition-colors">
                <div className="text-4xl font-bold text-accent/20 mb-2">{s.n}</div>
                <h3 className="text-lg mb-2">{s.t}</h3>
                <p className="text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE REVIEWS WIDGET */}
      <ReviewsWidget />

      {/* COVERAGE */}
      {sameRegion.length > 0 && (
        <section className="bg-secondary section">
          <div className="container-prose">
            {sameRegion.slice(4).length > 0 && (
              <>
            <p className="eyebrow">Service coverage</p>
            <h2 className="mb-3">We also cover {meta.region}</h2>
            <p className="text-muted-foreground mb-6 max-w-3xl">
              {SITE.shortName} services every suburb across {meta.region} — same local team, same upfront pricing. If you're near {suburb}, we're already in your neighbourhood.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {/* Same-region suburbs already linked in the "Streets and suburbs
                  we cover near X" list are excluded — each target is linked once. */}
              {sameRegion.slice(4).map((s) => {
                const m = SUBURB_META[s];
                if (!m) return null;
                return (
                  <div
                    key={s}
                    className="group bg-card border border-border rounded-lg p-4 hover:border-accent hover:shadow-[var(--shadow-card)] transition-all"
                  >
                    <Link to={`/areas/${slugify(s)}`} className="font-semibold text-primary hover:text-accent transition-colors text-sm leading-snug">
                      {suburbAnchor(s, suburb, "grid")}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-1">
                      {m.region} · {m.postcode}
                    </p>
                  </div>
                );
              })}
            </div>
              </>
            )}
            {otherNearby.slice(2).length > 0 && (
              <>
                <h3 className={`${sameRegion.slice(4).length > 0 ? "mt-10 " : ""}mb-3 text-base text-muted-foreground font-medium`}>Other nearby suburbs we service from {suburb}</h3>
                <div className="flex flex-wrap gap-2">
                  {/* Suburbs already linked in the body list are excluded. */}
                  {otherNearby.slice(2).map((s) => (
                    <Link key={s} to={`/areas/${slugify(s)}`} className="px-3 py-1.5 bg-background rounded-full text-sm text-muted-foreground hover:text-accent transition-colors">
                      {suburbAnchor(s, suburb, "chip")}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* AI-search optimised content: Q&A H2s, pricing table, related reading */}
      <SuburbAiBlock suburb={suburb} meta={meta} />

      {/* FAQ */}
      <section className="section">
        <div className="container-prose max-w-3xl">
          <div className="text-center mb-10">
            <p className="eyebrow">FAQs</p>
            <h2 className="mb-3">Common questions from {suburb}</h2>
            <p className="text-muted-foreground">Still not sure? Call us — there's no charge for a phone conversation.</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand
        title={`Need a plumber in ${suburb}?`}
        subtitle={`Same-day local service across ${meta.region}. Speak to a licensed plumber 24/7 — fixed price quoted before any work starts.`}
      />
    </>
  );
};

export default SuburbPage;
export { slugify };
