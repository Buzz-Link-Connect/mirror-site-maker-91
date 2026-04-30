import { Link } from "react-router-dom";
import { Phone, MessageSquare, Shield, Clock, Star, Wrench, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { SITE, SERVICES, SUBURBS } from "@/lib/site";
import hero from "@/assets/hero-plumber.jpg";

const Home = () => (
  <>
    <Seo
      title="JO Plumbing Australia | 24/7 Sydney Plumbers"
      description="Licensed Sydney plumbers available 24/7. Blocked drains, hot water, gas fitting, leak detection and emergency plumbing. Upfront pricing, same-day service."
      path="/"
    />

    {/* HERO */}
    <section className="relative overflow-hidden">
      <img src={hero} alt="JO Plumbing technician at work in a Sydney kitchen" width={1600} height={1024} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[image:var(--gradient-overlay)]" />
      <div className="container-prose relative py-24 md:py-36 text-primary-foreground">
        <p className="eyebrow text-accent">Sydney's trusted plumbers · 24/7</p>
        <h1 className="text-primary-foreground max-w-3xl mb-6">
          Fast, reliable plumbing across Greater Sydney
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-8">
          From a dripping tap to a midnight emergency, JO Plumbing Australia delivers licensed,
          insured tradespeople with upfront pricing — every job, every time.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)] text-base h-12 px-6">
            <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-5 w-5" />{SITE.phoneDisplay}</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground h-12 px-6">
            <Link to="/contact"><MessageSquare className="mr-2 h-5 w-5" />Get a free quote</Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
          {[
            { icon: Clock, label: "24/7 emergency" },
            { icon: Shield, label: "Licensed & insured" },
            { icon: Star, label: "5-star service" },
            { icon: Wrench, label: "Upfront pricing" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm text-primary-foreground/90">
              <Icon className="h-5 w-5 text-accent" /> {label}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* SERVICES */}
    <section className="section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">What we do</p>
          <h2 className="mb-4">Complete plumbing services</h2>
          <p className="text-muted-foreground text-lg">
            Residential, commercial and emergency plumbing — all from one trusted local team.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group bg-card p-7 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-[var(--transition-smooth)]"
            >
              <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{s.short}</p>
              <span className="text-accent text-sm font-medium">Learn more →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* WHY US */}
    <section className="bg-secondary section">
      <div className="container-prose grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">Why JO Plumbing</p>
          <h2 className="mb-6">Sydney homeowners and businesses trust us</h2>
          <ul className="space-y-4">
            {[
              "Fully licensed plumbers and gas fitters",
              "Transparent, upfront pricing — no surprises",
              "Same-day service and 24/7 emergency response",
              "Workmanship guarantee on every job",
              "Local team that knows Sydney homes inside out",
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
            { n: "10+", l: "Years serving Sydney" },
            { n: "5,000+", l: "Jobs completed" },
            { n: "24/7", l: "Emergency response" },
            { n: "100%", l: "Licensed & insured" },
          ].map((s) => (
            <div key={s.l} className="bg-card p-6 rounded-xl text-center shadow-[var(--shadow-card)]">
              <p className="text-4xl font-bold text-accent mb-1">{s.n}</p>
              <p className="text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* AREAS */}
    <section className="section">
      <div className="container-prose text-center">
        <p className="eyebrow">Service areas</p>
        <h2 className="mb-4">Plumbers across Greater Sydney</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          Our team services suburbs right across Sydney — from the CBD to the Inner West, Eastern
          Suburbs, North Shore and beyond.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {SUBURBS.map((s) => (
            <span key={s} className="px-4 py-2 bg-secondary rounded-full text-sm text-foreground">{s}</span>
          ))}
        </div>
        <Button asChild variant="outline"><Link to="/areas">View all service areas</Link></Button>
      </div>
    </section>

    <CtaBand />
  </>
);

export default Home;
