import { useParams, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { Check, Phone, ChevronRight, MapPin, Star, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { SITE, SUBURBS, SERVICES } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { faqSchema } from "@/lib/seo";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const SuburbPage = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const suburb = SUBURBS.find((s) => slugify(s) === slug);
  const meta = suburb ? SUBURB_META[suburb] : undefined;

  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  if (!suburb || !meta) return <Navigate to="/areas" replace />;

  // Region-aware nearby suburbs (same council/region first, then a few extras)
  const sameRegion = SUBURBS.filter((s) => s !== suburb && SUBURB_META[s]?.region === meta.region);
  const otherNearby = SUBURBS.filter((s) => s !== suburb && SUBURB_META[s]?.region !== meta.region).slice(0, 8);

  const title = `Plumber ${suburb} ${meta.postcode} | 24/7 Local Plumbing | ${SITE.shortName}`;
  const description = `Licensed plumber in ${suburb} ${meta.postcode}. Local same-day service for ${meta.problem}, blocked drains, burst pipes, gas and leak detection. Upfront pricing, ${SITE.phoneDisplay}.`;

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
      a: `No hidden call-out fees in ${suburb} or anywhere in ${meta.region}. You get a fixed-price quote up front before any work starts — including after-hours and weekends. The price we quote is the price you pay.`,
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      toast({ title: "Name, phone and email are required", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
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
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "LocalBusiness",
              "@id": `${SITE.url}/areas/${slug}#business`,
              name: `${SITE.name} — ${suburb}`,
              areaServed: { "@type": "Place", name: `${suburb}, VIC ${meta.postcode}` },
              telephone: SITE.phone,
              url: `${SITE.url}/areas/${slug}`,
              address: { "@type": "PostalAddress", addressLocality: suburb, postalCode: meta.postcode, addressRegion: "VIC", addressCountry: "AU" },
            },
            faqSchema(faqs),
          ],
        }}
      />

      <section className="bg-secondary border-b border-border">
        <div className="container-prose py-4 text-sm text-muted-foreground flex items-center gap-1">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/areas" className="hover:text-accent">Service Areas</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary font-medium">{suburb}</span>
        </div>
      </section>

      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-16 md:py-24">
          <p className="eyebrow text-accent flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{suburb}, VIC {meta.postcode} · {meta.region}</p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">Plumber in {suburb}</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mb-6">
            Local, licensed plumbers servicing {suburb} and the {meta.region} area 24/7. From a dripping tap near {meta.landmark} to a flooded bathroom — we'll be on your doorstep fast, with upfront pricing and a workmanship guarantee.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
              <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-4 w-4" />{SITE.phoneDisplay}</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Link to="/estimate">Get instant estimate</Link>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm">
            <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}</div>
            <span className="text-primary-foreground/90">4.9/5 from local {suburb} customers</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-prose grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h2>Trusted local plumbers in {suburb} {meta.postcode}</h2>
            <p className="text-muted-foreground text-lg">
              {SITE.founder} and the {SITE.shortName} team have been fixing plumbing problems across {meta.region} for years. We know {suburb} — the streets around {meta.landmark}, the {meta.housing}, and the issues that come with them. The most common job we get called to in {suburb}? <strong className="text-foreground">{meta.problem}</strong>.
            </p>
            <p className="text-muted-foreground">
              Whether you're in a heritage cottage, a 90s townhouse or a brand-new build, our licensed plumbers and gas fitters carry the right gear to handle your job on the first visit. No coming back, no surprise fees, no fuss.
            </p>

            <h3 className="pt-4">Plumbing services we cover in {suburb}</h3>
            <ul className="grid sm:grid-cols-2 gap-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-accent/10 hover:text-accent transition-colors">
                    <Check className="h-4 w-4 text-success flex-shrink-0" />
                    <span className="text-sm font-medium">{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="pt-4">Why {suburb} locals choose {SITE.shortName}</h3>
            <ul className="space-y-3">
              {[
                `Local team — fast response anywhere in ${meta.region}`,
                "Licensed Victorian plumbers and gas fitters",
                "Fixed-price quotes before any work starts",
                "Workmanship guarantee on every job",
                "24/7 emergency response with no inflated surcharges",
              ].map((b) => (
                <li key={b} className="flex gap-3"><Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />{b}</li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] sticky top-28">
              <h3 className="text-lg mb-1">Request a callback in {suburb}</h3>
              <p className="text-sm text-muted-foreground mb-4">Quick estimate or book a visit — we'll call you back fast.</p>
              <form onSubmit={handleSubmit} className="space-y-3">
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
                  <Send className="mr-2 h-4 w-4" />{submitting ? "Sending…" : `Request callback`}
                </Button>
              </form>
              <div className="mt-4 pt-4 border-t border-border space-y-2">
                <Button asChild variant="outline" className="w-full">
                  <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-4 w-4" />{SITE.phoneDisplay}</a>
                </Button>
                <a href={`mailto:${SITE.email}?subject=Plumbing enquiry — ${suburb}`} className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-accent">
                  <Mail className="h-3.5 w-3.5" />{SITE.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {sameRegion.length > 0 && (
        <section className="bg-secondary section">
          <div className="container-prose">
            <p className="eyebrow">Service coverage</p>
            <h2 className="mb-3">We also cover {meta.region}</h2>
            <p className="text-muted-foreground mb-6 max-w-3xl">
              {SITE.shortName} services every suburb across the {meta.region} area — same local team, same upfront pricing. If you're near {suburb}, we're already in your neighbourhood.
            </p>
            <div className="flex flex-wrap gap-2">
              {sameRegion.map((s) => (
                <Link key={s} to={`/areas/${slugify(s)}`} className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium hover:border-accent hover:text-accent transition-colors">
                  {s} {SUBURB_META[s]?.postcode}
                </Link>
              ))}
            </div>
            {otherNearby.length > 0 && (
              <>
                <h3 className="mt-10 mb-3 text-base text-muted-foreground font-medium">Other nearby suburbs</h3>
                <div className="flex flex-wrap gap-2">
                  {otherNearby.map((s) => (
                    <Link key={s} to={`/areas/${slugify(s)}`} className="px-3 py-1.5 bg-background rounded-full text-sm text-muted-foreground hover:text-accent transition-colors">
                      {s}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-prose max-w-3xl">
          <p className="eyebrow text-center">FAQs</p>
          <h2 className="text-center mb-8">Common questions from {suburb}</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title={`Need a plumber in ${suburb}?`} subtitle={`Same-day local service across ${meta.region}. Speak to a licensed plumber 24/7.`} />
    </>
  );
};

export default SuburbPage;
export { slugify };
