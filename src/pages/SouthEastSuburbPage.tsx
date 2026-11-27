import { useState } from "react";
import { Link } from "@/lib/router-compat";
import {
  Check, Phone, ChevronRight, MapPin, Mail, Send,
  ShieldCheck, Clock, FileText, BadgeCheck, MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { SuburbGuideLink } from "@/components/PlumbingTipsLinks";
import { ReviewsWidget } from "@/components/ReviewsWidget";
import { SITE, SERVICES } from "@/lib/site";
import { faqSchema, breadcrumbSchema, businessRef } from "@/lib/seo";
import { suburbAnchor } from "@/lib/suburbLinks";
import { slugify } from "@/lib/slug";
import { SE_REGION, SE_SUBURBS, SE_SUBURB_META, SE_CALL_OUT_FEES, seSuburbTitle } from "@/lib/southEastSuburbs";

const AREA = "south-east Melbourne";

/**
 * Suburb page for the south-east Melbourne suburbs.
 * Same layout and styling as SuburbPage, but the copy uses business facts
 * only — see the content rule in src/lib/southEastSuburbs.ts.
 */
const SouthEastSuburbPage = ({ suburb }: { suburb: (typeof SE_SUBURBS)[number] }) => {
  const meta = SE_SUBURB_META[suburb];
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  if (!meta) return null;

  const slug = slugify(suburb);
  const tel = `tel:${SITE.phone.replace(/\s/g, "")}`;
  const others = SE_SUBURBS.filter((s) => s !== suburb);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Plumbing",
    name: `Plumber ${suburb} — ${SITE.name}`,
    description: meta.description,
    areaServed: { "@type": "Place", name: `${suburb}, VIC` },
    provider: businessRef,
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
        title={seSuburbTitle(suburb)}
        description={meta.description}
        path={`/areas/${slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            serviceJsonLd,
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Service Areas", path: "/areas" },
              { name: suburb, path: `/areas/${slug}` },
            ]),
            faqSchema(meta.faqs),
          ],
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
              <MapPin className="h-3.5 w-3.5 text-accent-bright" />
              <span>{suburb}, VIC{meta.council ? ` · ${meta.council}` : ""}</span>
            </div>
            <h1 className="text-primary-foreground mb-5">Plumber {suburb}</h1>
            <p className="text-lg text-primary-foreground/85 mb-6 max-w-xl">{meta.intro}</p>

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
                "Licensed and insured",
                "Written fixed-price quote before work starts",
                "Same-day service for standard jobs",
                "24/7 emergency service",
              ].map((b) => (
                <li key={b} className="flex gap-2.5 text-sm text-primary-foreground/90">
                  <Check className="h-4 w-4 text-accent-bright flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Floating local card */}
          <div className="relative">
            <div className="bg-card text-foreground rounded-2xl shadow-[var(--shadow-elevated)] p-6 border border-border">
              <p className="eyebrow">Before any work starts in {suburb}</p>
              <p className="text-lg font-semibold text-primary mb-3">A written fixed-price quote</p>
              <p className="text-sm text-muted-foreground mb-5">
                Licensed and insured. Same-day service for standard jobs and a 24/7 emergency service.
              </p>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { label: "Standard call-out", value: SITE.callOutWeekdayDisplay },
                  { label: "Weekend", value: SITE.callOutWeekendDisplay },
                  { label: "After-hours", value: SITE.callOutAfterHoursDisplay },
                ].map((f) => (
                  <div key={f.label} className="bg-secondary rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">{f.label}</p>
                    <p className="text-lg font-bold text-primary">{f.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-card border-b border-border">
        <div className="container-prose py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: BadgeCheck, label: "Licensed", sub: "And insured" },
            { icon: Clock, label: "Same-day", sub: "Standard jobs" },
            { icon: FileText, label: "Fixed price", sub: "Quoted in writing" },
            { icon: ShieldCheck, label: "24/7", sub: "Emergency service" },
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
              <p className="eyebrow">Licensed and insured plumbers</p>
              <h2 className="mb-2">Plumbing in {suburb}</h2>
              <p className="text-muted-foreground">{meta.about}</p>
            </div>

            <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">1</span>
                <h3 className="text-xl m-0">{meta.focus.heading}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{meta.focus.body}</p>
            </article>

            <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">2</span>
                <h3 className="text-xl m-0">Call-out fees in {suburb}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Our call-out fees are {SE_CALL_OUT_FEES}. Every job is quoted as a fixed price, in writing, before work starts. See the{" "}
                <Link to="/pricing" className="text-accent font-medium">full call-out fee table</Link>.
              </p>
            </article>

            <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">3</span>
                <h3 className="text-xl m-0">What you get with {SITE.shortName} in {suburb}</h3>
              </div>
              <ul className="space-y-2.5">
                {[
                  "Licensed and insured plumbers",
                  "A written fixed-price quote before work starts",
                  "Same-day service for standard jobs",
                  `24/7 emergency service on ${SITE.phoneDisplay}`,
                ].map((b) => (
                  <li key={b} className="flex gap-2.5 text-muted-foreground"><Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />{b}</li>
                ))}
              </ul>
            </article>

            {/* Links to the other south-east suburb pages. Short plain anchors
                only; each target is linked once per page (first 4 here, the
                rest in the coverage grid below). */}
            <article className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">4</span>
                <h3 className="text-xl m-0">Suburbs we cover near {suburb}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                As well as {suburb}, we take plumbing jobs in these {AREA} suburbs, with the same call-out fees and written fixed-price quotes.
              </p>
              <ul className="space-y-2.5">
                {others.slice(0, 4).map((s) => (
                  <li key={s} className="flex gap-2.5 text-muted-foreground">
                    <ChevronRight className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <Link to={`/areas/${slugify(s)}`} className="hover:text-accent transition-colors">
                      {suburbAnchor(s, suburb, "body")}
                    </Link>
                    {meta.council && SE_SUBURB_META[s]?.council && (
                      <span aria-hidden="true"> — {SE_SUBURB_META[s]?.council}</span>
                    )}
                  </li>
                ))}
              </ul>
            </article>

            {/* Services we cover */}
            <div className="pt-2">
              <h3 className="mb-4">Plumbing services we cover in {suburb}</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  ...SERVICES.map((s) => ({ to: `/services/${s.slug}`, title: s.title as string, short: s.short as string })),
                  { to: "/emergency-plumber-melbourne", title: "Emergency Plumber", short: "24/7 emergency service for urgent plumbing problems." },
                ].map((s) => (
                  <Link
                    key={s.to}
                    to={s.to}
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
              <p className="text-xs text-muted-foreground mb-3">Quick estimate or book a visit — we'll call you back.</p>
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
              <p className="text-sm text-muted-foreground">{suburb}{meta.council ? ` (${meta.council})` : ""} and nearby {AREA} suburbs.</p>
            </div>
          </aside>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-secondary section">
        <div className="container-prose">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow">Our process</p>
            <h2 className="mb-3">Four steps, zero surprises</h2>
            <p className="text-muted-foreground">The same process for every job in {suburb}, big or small.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "You call or request a callback", d: `Call ${SITE.phoneDisplay} or send the callback form and tell us what's happening in ${suburb}.` },
              { n: "02", t: "We take a look on site", d: "A licensed and insured plumber attends — same-day for standard jobs, 24/7 for emergencies." },
              { n: "03", t: "Fixed quote in writing", d: "You see the price in writing before any work starts, so you decide with the full cost in front of you." },
              { n: "04", t: "We do the work", d: "Once you've agreed to the quote, the job goes ahead at the fixed price." },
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
      <section className="bg-secondary section">
        <div className="container-prose">
          <p className="eyebrow">Service coverage</p>
          <h2 className="mb-3">We also cover {AREA}</h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            {SITE.shortName} also takes jobs in the suburbs below — same call-out fees, same written fixed-price quotes.{" "}
            <Link to="/areas" className="text-accent font-medium">See all service areas</Link>.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {others.slice(4).map((s) => (
              <div
                key={s}
                className="group bg-card border border-border rounded-lg p-4 hover:border-accent hover:shadow-[var(--shadow-card)] transition-all"
              >
                <Link to={`/areas/${slugify(s)}`} className="font-semibold text-primary hover:text-accent transition-colors text-sm leading-snug">
                  {suburbAnchor(s, suburb, "grid")}
                </Link>
                {meta.council && SE_SUBURB_META[s]?.council && (
                  <p className="text-xs text-muted-foreground mt-1">{SE_SUBURB_META[s]?.council}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-prose max-w-3xl">
          <div className="text-center mb-10">
            <p className="eyebrow">FAQs</p>
            <h2 className="mb-3">Common questions from {suburb}</h2>
            <p className="text-muted-foreground">Still not sure? Call us on {SITE.phoneDisplay}.</p>
          </div>
          <Faq items={meta.faqs} />
          <SuburbGuideLink slug={slug} suburb={suburb} />
        </div>
      </section>

      <CtaBand
        title={`Need a plumber in ${suburb}?`}
        subtitle="Licensed and insured. Written fixed-price quote before any work starts, same-day service for standard jobs and a 24/7 emergency service."
      />
    </>
  );
};

export default SouthEastSuburbPage;
