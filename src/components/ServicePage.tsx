import { Link } from "@/lib/router-compat";
import { Check, Phone, ChevronRight, ShieldCheck, Clock, Star, BadgeCheck, PlayCircle, FileText, MessageSquare, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { ReviewsWidget } from "@/components/ReviewsWidget";
import { SITE, SERVICES } from "@/lib/site";
import { faqSchema, serviceSchema, businessRef, breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { ServiceGuides } from "@/components/PlumbingTipsLinks";
import type { ReactNode } from "react";

interface ServicePageProps {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  hero: string;
  intro: string;
  bullets: string[];
  body: { heading: string; text: string }[];
  image: string;
  video?: string;
  faqs?: { q: string; a: string }[];
  /** Optional custom H1 (defaults to "{title} in Melbourne"). */
  h1?: string;
  /** Optional extra server-rendered H2 sections shown after the main content. */
  sections?: { heading: string; content: ReactNode }[];
}

/**
 * CRO-optimised service page layout built on the They Ask, You Answer
 * (Endless Customer) framework. The structure intentionally mirrors the
 * buyer's decision journey:
 *   1. Hero with trust signals + dual CTA above the fold
 *   2. Trust bar (licence, response, pricing, reviews)
 *   3. "What you'll learn" body cards (cost, problems, comparisons, how-to)
 *   4. "What to expect" video placeholder (videos coming soon)
 *   5. How it works — 4-step process
 *   6. Sticky CTA / pricing transparency callout
 *   7. FAQs (schema.org/FAQPage)
 *   8. Related services + final CtaBand
 */
export const ServicePage = ({ slug, title, metaTitle, metaDescription, hero, intro, bullets, body, image, video, faqs = [], h1, sections = [] }: ServicePageProps) => {
  const related = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);
  const tel = `tel:${SITE.phone.replace(/\s/g, "")}`;

  return (
    <>
      <Seo
        title={metaTitle}
        description={metaDescription}
        path={`/services/${slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            businessRef,
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: title, path: `/services/${slug}` },
            ]),
            serviceSchema(title, metaDescription),
            ...(faqs.length ? [faqSchema(faqs)] : []),
          ],
        }}
      />

      {/* Breadcrumb */}
      <section className="bg-secondary border-b border-border">
        <div className="container-prose py-4 text-sm text-muted-foreground flex items-center gap-1">
          <Link to="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/services" className="hover:text-accent">Services</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary font-medium">{title}</span>
        </div>
      </section>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-14 md:py-20 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium text-primary-foreground/90 mb-5 border border-primary-foreground/15">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              <span>{hero} · Licensed & insured in Victoria</span>
            </div>
            <h1 className="text-primary-foreground mb-5">{h1 ?? `${title} in Melbourne`}</h1>
            <p className="text-lg text-primary-foreground/85 mb-7 max-w-xl">{intro}</p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
                <a href={tel}><Phone className="mr-2 h-5 w-5" />Call now — {SITE.phoneDisplay}</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link to="/estimate"><MessageSquare className="mr-2 h-5 w-5" />60-sec instant estimate</Link>
              </Button>
            </div>

            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {bullets.map((b) => (
                <li key={b} className="flex gap-2.5 text-sm text-primary-foreground/90">
                  <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={cn("relative", video && "space-y-4")}>
            {video ? (
              <div className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border border-primary-foreground/10 bg-black/20 aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${video}`}
                  title={`${title} process video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            ) : (
              <img
                src={image}
                alt={`${title} service in Melbourne by ${SITE.name}`}
                loading="eager"
                width={1024}
                height={768}
                className="rounded-2xl shadow-[var(--shadow-elevated)] w-full h-auto object-cover aspect-[4/3]"
              />
            )}
            {/* Floating review card */}
            <div className={cn(
              "hidden md:flex bg-card text-foreground rounded-xl shadow-[var(--shadow-elevated)] p-4 gap-3 items-center max-w-[260px] border border-border",
              video ? "" : "absolute -bottom-6 -left-6"
            )}>
              <div className="flex -space-x-2">
                <div className="h-9 w-9 rounded-full bg-accent/20 border-2 border-card flex items-center justify-center text-xs font-bold text-accent">JM</div>
                <div className="h-9 w-9 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs font-bold text-primary">SK</div>
                <div className="h-9 w-9 rounded-full bg-success/20 border-2 border-card flex items-center justify-center text-xs font-bold text-success">RP</div>
              </div>
              <div>
                <div className="flex gap-0.5 text-accent">
                  {[0,1,2,3,4].map(i => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">330+ Google reviews</p>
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
            { icon: Clock, label: "Same-day", sub: "Eastern suburbs" },
            { icon: FileText, label: "Fixed price", sub: "Quoted in writing" },
            { icon: Star, label: "4.9 rating", sub: "330+ Google reviews" },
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
              <p className="eyebrow">What homeowners ask us</p>
              <h2 className="mb-2">Honest answers before you book</h2>
              <p className="text-muted-foreground">No jargon, no upsells — just the information we'd want if it were our home.</p>
            </div>
            {body.map((b, i) => (
              <article key={b.heading} className="bg-card p-7 rounded-xl shadow-[var(--shadow-card)] border border-border hover:shadow-[var(--shadow-elevated)] transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-8 w-8 rounded-full bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  <h3 className="text-xl m-0">{b.heading}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{b.text}</p>
              </article>
            ))}
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-4">
            <div className="bg-[image:var(--gradient-hero)] text-primary-foreground p-6 rounded-xl shadow-[var(--shadow-elevated)]">
              <p className="text-xs uppercase tracking-wider text-primary-foreground/85 font-semibold mb-2">Talk to a real plumber</p>
              <p className="text-2xl font-bold text-primary-foreground mb-1">{SITE.phoneDisplay}</p>
              <p className="text-sm text-primary-foreground/80 mb-4">{SITE.hours}</p>
              <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
                <a href={tel}><Phone className="mr-2 h-4 w-4" />Call now</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link to="/estimate"><MessageSquare className="mr-2 h-4 w-4" />60-sec instant estimate</Link>
              </Button>
            </div>

            <div className="bg-card p-5 rounded-xl border border-border">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">Transparent call-out</p>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-muted-foreground">Weekday</span>
                <span className="font-bold text-primary">{SITE.callOutWeekdayDisplay}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted-foreground">After-hours</span>
                <span className="font-bold text-primary">{SITE.callOutAfterHoursDisplay}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">No surcharge on parts or hourly rate after hours.</p>
            </div>

            <div className="bg-secondary p-5 rounded-xl border border-border">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-accent" />
                <p className="text-xs uppercase tracking-wider text-primary font-semibold">Service area</p>
              </div>
              <p className="text-sm text-muted-foreground">{SITE.region} — Boroondara, Whitehorse, Manningham, Knox & Monash.</p>
            </div>
          </aside>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="section pt-0">
          <div className="container-prose max-w-3xl space-y-10">
            {sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="mb-3">{sec.heading}</h2>
                <div className="space-y-3 text-muted-foreground leading-relaxed [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">{sec.content}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* WHAT TO EXPECT — VIDEO PLACEHOLDER */}
      <section className="bg-secondary section">
        <div className="container-prose">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="eyebrow">Watch before you book</p>
            <h2 className="mb-3">What to expect when we arrive</h2>
            <p className="text-muted-foreground">Short videos walking you through exactly what happens on a {title.toLowerCase()} job — so there are no surprises.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { label: "What to expect", desc: "From the moment we knock until we leave the site clean." },
              { label: "How it works", desc: `The actual ${title.toLowerCase()} process, explained in plain English.` },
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
            <p className="text-muted-foreground">The same process whether it's a $250 tap repair or a $15,000 relining job.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 relative">
            {[
              { n: "01", t: "You call or request a quote", d: "Speak to a real plumber — never a call centre. We listen first, ask the right questions and book the right slot." },
              { n: "02", t: "We diagnose on site", d: "Licensed plumber arrives in a marked van. We assess, explain what we find, and show you the actual issue." },
              { n: "03", t: "Fixed quote in writing", d: "You see the price before any work starts. If there are options, you see all of them — repair vs replace, dig vs reline." },
              { n: "04", t: "We fix it & clean up", d: "Workmanship guaranteed. Compliance certificate where required. Site left cleaner than we found it." },
            ].map((s) => (
              <div key={s.n} className="bg-card p-6 rounded-xl border border-border hover:border-accent transition-colors relative">
                <div className="text-4xl font-bold text-accent/20 mb-2">{s.n}</div>
                <h3 className="text-lg mb-2">{s.t}</h3>
                <p className="text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE REVIEWS WIDGET (Google + Facebook) */}
      <ReviewsWidget />

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="section">
          <div className="container-prose max-w-3xl">
            <div className="text-center mb-10">
              <p className="eyebrow">FAQs</p>
              <h2 className="mb-3">Questions we get every week</h2>
              <p className="text-muted-foreground">Still not sure? Call us — there's no charge for a phone conversation.</p>
            </div>
            <Faq items={faqs} />
          </div>
        </section>
      )}

      {/* RELATED SERVICES */}
      <section className="bg-secondary section">
        <div className="container-prose">
          <div className="text-center mb-10">
            <p className="eyebrow">Related services</p>
            <h2>Other ways we can help</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {related.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group bg-card p-6 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all flex flex-col"
              >
                <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                <p className="text-muted-foreground text-sm flex-1">{s.short}</p>
                <span className="mt-4 text-sm font-semibold text-accent inline-flex items-center gap-1">
                  Learn more <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HELPFUL GUIDES (Plumbing Tips blog) */}
      <ServiceGuides slug={slug} />

      <CtaBand
        title={`Book your ${title.toLowerCase()} job today`}
        subtitle="Same-day service across Melbourne's eastern suburbs. Speak to a licensed plumber 24/7 — fixed price quoted before any work starts."
      />
    </>
  );
};
