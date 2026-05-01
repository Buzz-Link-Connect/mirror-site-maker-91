import { useParams, Link, Navigate } from "react-router-dom";
import { Check, Phone, ChevronRight, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { SITE, SUBURBS, SERVICES } from "@/lib/site";
import { faqSchema } from "@/lib/seo";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const SuburbPage = () => {
  const { slug } = useParams();
  const suburb = SUBURBS.find((s) => slugify(s) === slug);
  if (!suburb) return <Navigate to="/areas" replace />;

  const title = `Plumber ${suburb} | 24/7 Local Plumbing | JO Plumbing`;
  const description = `Licensed plumber in ${suburb}. Local 24/7 service for blocked drains, drain relining, burst pipes, leak detection and gas work. Upfront pricing, same-day response.`;

  const faqs = [
    { q: `How quickly can you get a plumber to ${suburb}?`, a: `We've got plumbers operating across Melbourne's eastern suburbs every day. For ${suburb} we typically reach you within the hour for emergencies and same-day for standard jobs.` },
    { q: `Do you charge extra for after-hours work in ${suburb}?`, a: `Our after-hours rates are clearly published — no inflated emergency surcharges. You'll always get a fixed quote before we start.` },
    { q: `Are your plumbers licensed in Victoria?`, a: `Yes — every plumber and gas fitter is fully licensed by the Victorian Building Authority and carries public liability insurance.` },
    { q: `What plumbing services do you offer in ${suburb}?`, a: `Everything in our priority list: blocked drains, CCTV camera inspections, drain relining, burst pipes, leak detection, gas repairs and installations, and leaking taps and toilets.` },
  ];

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
              areaServed: { "@type": "Place", name: `${suburb}, VIC` },
              telephone: SITE.phone,
              url: `${SITE.url}/areas/${slug}`,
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
          <p className="eyebrow text-accent flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{suburb}, VIC</p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">Plumber in {suburb}</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mb-6">
            Local, licensed plumbers servicing {suburb} 24/7. From a dripping tap to a flooded bathroom, we'll be on your doorstep fast — with upfront pricing and a workmanship guarantee.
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
            <span className="text-primary-foreground/90">4.9/5 from local customers</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-prose grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h2>Trusted local plumbers in {suburb}</h2>
            <p className="text-muted-foreground text-lg">
              We've been fixing plumbing problems for {suburb} homeowners and businesses for years. The streets, the soil, the older stormwater systems — we know the area, so we know what usually goes wrong and how to fix it properly.
            </p>
            <p className="text-muted-foreground">
              Whether you're in a heritage cottage, a 90s townhouse or a brand-new build, our licensed plumbers and gas fitters carry the right gear to handle your job on the first visit. No coming back, no surprise fees, no fuss.
            </p>

            <h3 className="pt-4">Plumbing services we offer in {suburb}</h3>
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

            <h3 className="pt-4">Why {suburb} locals choose us</h3>
            <ul className="space-y-3">
              {[
                "Local team — fast response across Melbourne's eastern suburbs",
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
              <h3 className="text-lg mb-2">Need a plumber in {suburb} now?</h3>
              <p className="text-sm text-muted-foreground mb-4">Same-day and 24/7 emergency service available.</p>
              <Button asChild className="w-full bg-accent hover:bg-accent/90 mb-2">
                <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-4 w-4" />{SITE.phoneDisplay}</a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/estimate">Get instant estimate</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-secondary section">
        <div className="container-prose max-w-3xl">
          <p className="eyebrow text-center">FAQs</p>
          <h2 className="text-center mb-8">Common questions from {suburb}</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container-prose">
          <h3 className="text-center mb-6">Other suburbs we service nearby</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {SUBURBS.filter((s) => s !== suburb).slice(0, 16).map((s) => (
              <Link key={s} to={`/areas/${slugify(s)}`} className="px-4 py-2 bg-secondary rounded-full text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">{s}</Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Need a plumber in ${suburb}?`} />
    </>
  );
};

export default SuburbPage;
export { slugify };
