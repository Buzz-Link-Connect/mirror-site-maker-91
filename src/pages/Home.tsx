import { Link } from "react-router-dom";
import { Phone, MessageSquare, Shield, Clock, Star, Wrench, Check, Download, ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { ProblemSelector } from "@/components/ProblemSelector";
import { ReviewsStrip } from "@/components/Reviews";
import { SITE, SERVICES } from "@/lib/site";
import { faqSchema, localBusinessSchema } from "@/lib/seo";
import { POSTS } from "./Blog";
import hero from "@/assets/hero-plumber.jpg";

const FAQS = [
  { q: "How quickly can you get a plumber to me?", a: "For genuine emergencies in Melbourne's eastern suburbs, we usually arrive within the hour. Standard call-outs are same-day or next-day." },
  { q: "Do you charge a call-out fee?", a: "Our standard call-out is $55 (Mon–Fri) or $165 (after-hours, weekends & 24/7 emergency). It's credited toward the job when you go ahead." },
  { q: "Are you licensed and insured?", a: "Yes — every plumber and gas fitter is licensed by the Victorian Building Authority and we carry full public liability insurance." },
  { q: "Do you offer fixed pricing?", a: "Always. You get a written, fixed quote before any work starts — no surprises on the invoice." },
  { q: "What areas do you cover?", a: "All of Melbourne's eastern suburbs — Forest Hill, Box Hill, Blackburn, Ringwood, Glen Waverley, Camberwell, Doncaster, Croydon, Ferntree Gully and surrounding suburbs." },
  { q: "Do you do payment plans?", a: "Yes, larger jobs can be split over multiple payments — just ask when getting your quote." },
];

const Home = () => (
  <>
    <Seo
      title="Plumber Melbourne | 24/7 Emergency Plumbing | J.O. Plumbing"
      description="Licensed Melbourne plumbers available 24/7. Blocked drains, CCTV inspections, drain relining, burst pipes, leak detection and gas work. Upfront pricing, same-day service across Melbourne's eastern suburbs."
      path="/"
      jsonLd={{ "@context": "https://schema.org", "@graph": [localBusinessSchema, faqSchema(FAQS)] }}
    />

    {/* HERO */}
    <section className="relative overflow-hidden min-h-[520px] md:min-h-[640px] flex items-center">
      <img src={hero} alt="J.O. Plumbing Australia team standing in front of branded work van in Melbourne" width={1920} height={1440} className="absolute inset-0 w-full h-full object-cover object-[60%_30%] md:object-[55%_35%]" />
      <div className="absolute inset-0 bg-[image:var(--gradient-overlay)]" />
      <div className="container-prose relative py-12 md:py-20 text-primary-foreground">
        <p className="eyebrow text-accent">Melbourne's trusted plumbers · 24/7</p>
        <h1 className="text-primary-foreground max-w-3xl mb-5">
          Burst pipe? Blocked drain? Cracked pipe needing relining? We'll be there fast.
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-8">
          Licensed Melbourne plumbers, on the road 24/7. Upfront fixed pricing, same-day service, no nasty surprises on the invoice.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)] text-base h-12 px-6">
            <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-5 w-5" />Call now — 24/7</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground h-12 px-6">
            <Link to="/estimate"><MessageSquare className="mr-2 h-5 w-5" />Get instant estimate</Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
          {[
            { icon: Star, label: "4.9★ rated locally" },
            { icon: Shield, label: "Licensed & insured" },
            { icon: Clock, label: "Same-day service" },
            { icon: Wrench, label: "Upfront fixed pricing" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm text-primary-foreground/90">
              <Icon className="h-5 w-5 text-accent" /> {label}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* REVIEWS STRIP */}
    <ReviewsStrip />

    {/* SERVICES */}
    <section className="section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">What we do</p>
          <h2 className="mb-4">Complete plumbing services across Melbourne</h2>
          <p className="text-muted-foreground text-lg">
            Residential, commercial and emergency plumbing — all from one trusted local team.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group bg-card p-6 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5 transition-all"
            >
              <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{s.short}</p>
              <span className="text-accent text-sm font-medium inline-flex items-center gap-1">Learn more <ArrowRight className="h-3 w-3" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* PROBLEM SELECTOR */}
    <ProblemSelector />

    {/* PROCESS */}
    <section className="section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">How it works</p>
          <h2 className="mb-3">Call. Quote. Fix. Done.</h2>
          <p className="text-muted-foreground text-lg">No surprises, no run-around. Three simple steps.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: "1", t: "Call or get an estimate", d: "Tell us what's going on. We'll book a time that suits — same-day if you need it." },
            { n: "2", t: "Fixed-price quote", d: "Our plumber arrives, diagnoses the issue, and gives you a written fixed-price quote before starting." },
            { n: "3", t: "Job done right", d: "We do the work, clean up, and back it with our workmanship guarantee. Pay only the quoted amount." },
          ].map((s) => (
            <div key={s.n} className="bg-card p-7 rounded-xl border border-border shadow-[var(--shadow-card)] relative">
              <div className="absolute -top-4 left-7 h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold shadow-[var(--shadow-cta)]">{s.n}</div>
              <h3 className="text-xl mt-3 mb-2">{s.t}</h3>
              <p className="text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHY US + STATS */}
    <section className="bg-secondary section">
      <div className="container-prose grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">Why JO Plumbing</p>
          <h2 className="mb-6">Melbourne homeowners and businesses trust us</h2>
          <ul className="space-y-4">
            {[
              "Fully licensed Victorian plumbers and gas fitters",
              "Transparent, upfront pricing — written quote before work starts",
              "Same-day service and 24/7 emergency response",
              "Workmanship guarantee on every job",
              "Local team that knows Melbourne's eastern suburbs homes inside out",
            ].map((p) => (
              <li key={p} className="flex gap-3">
                <Check className="h-6 w-6 text-success flex-shrink-0" />
                <span className="text-base">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { n: "10+", l: "Years serving Melbourne" },
            { n: "5,000+", l: "Jobs completed" },
            { n: "24/7", l: "Emergency response" },
            { n: "4.9★", l: "Average rating" },
          ].map((s) => (
            <div key={s.l} className="bg-card p-6 rounded-xl text-center shadow-[var(--shadow-card)]">
              <p className="text-4xl font-bold text-accent mb-1">{s.n}</p>
              <p className="text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* PRICING TEASER */}
    <section className="section">
      <div className="container-prose">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="mb-4">Fixed prices. No surprises.</h2>
            <p className="text-muted-foreground text-lg mb-6">
              You get a written, fixed-price quote before any work starts. The number we say is the number you pay — even at 3am.
            </p>
            <ul className="space-y-3 mb-8">
              {["No hidden fees or 'emergency surcharge' tricks","Call-out credited to the job when you proceed","Payment plans available on larger jobs"].map((b) => (
                <li key={b} className="flex gap-3"><Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />{b}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90"><Link to="/pricing">View pricing guide</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/estimate">Get instant estimate</Link></Button>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-elevated)]">
            <div className="flex items-baseline justify-between gap-3 mb-4">
              <h3 className="mb-0">Sample estimate prices</h3>
              <span className="text-xs text-muted-foreground whitespace-nowrap">VIC market avg.</span>
            </div>
            <ul className="divide-y divide-border">
              {[
                ["Tap washer replacement", "$130 – $250"],
                ["Toilet cistern repair", "$180 – $370"],
                ["Blocked drain (standard)", "$250 – $420"],
                ["Hot water service", "$180 – $550"],
                ["Dishwasher install", "$220 – $380"],
              ].map(([j, p]) => (
                <li key={j} className="flex justify-between py-3">
                  <span className="font-medium">{j}</span>
                  <span className="text-accent font-semibold">{p}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Estimate ranges based on the Victorian plumbing market average (Apr 2026). Final price confirmed in a fixed written quote on site.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* LEAD MAGNET */}
    <section className="bg-primary text-primary-foreground section">
      <div className="container-prose grid md:grid-cols-[auto_1fr_auto] items-center gap-8">
        <div className="h-16 w-16 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
          <Download className="h-8 w-8" />
        </div>
        <div>
          <p className="eyebrow text-accent">Free download</p>
          <h2 className="text-primary-foreground mb-2">The Melbourne homeowner's plumbing checklist</h2>
          <p className="text-primary-foreground/85">10 things to check every season to avoid burst pipes, blocked drains and surprise bills.</p>
        </div>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 whitespace-nowrap"><Link to="/contact">Get the checklist</Link></Button>
      </div>
    </section>

    {/* BLOG PREVIEW */}
    <section className="section">
      <div className="container-prose">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="eyebrow">Learning centre</p>
            <h2>Plumbing tips from the team</h2>
          </div>
          <Link to="/blog" className="text-accent font-semibold inline-flex items-center gap-1 hover:underline">All articles <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.slice(0, 3).map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:border-accent transition-all">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">{p.category}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(p.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>
              <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="bg-secondary section">
      <div className="container-prose max-w-3xl">
        <div className="text-center mb-10">
          <p className="eyebrow">FAQs</p>
          <h2 className="mb-3">Frequently asked questions</h2>
          <p className="text-muted-foreground">Quick answers to the things Melbourne customers ask us most.</p>
        </div>
        <Faq items={FAQS} />
      </div>
    </section>

    <CtaBand title="Got a plumbing problem? Don't wait — it gets worse." subtitle="One call, fixed-price quote, sorted today. We're on the road across Melbourne's eastern suburbs 24/7." />
  </>
);

export default Home;
