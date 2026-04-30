import { Link } from "react-router-dom";
import { Wrench } from "lucide-react";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES } from "@/lib/site";

const Services = () => (
  <>
    <Seo
      title="Plumbing Services Sydney | JO Plumbing Australia"
      description="Full range of plumbing services across Sydney: blocked drains, hot water, leak detection, gas fitting, taps & toilets, 24/7 emergency and commercial plumbing."
      path="/services"
    />
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Our services</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">Plumbing services for every Sydney home and business</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          One trusted team for every plumbing job — from quick fixes to full installations and 24/7 emergencies.
        </p>
      </div>
    </section>
    <section className="section">
      <div className="container-prose grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <Link key={s.slug} to={`/services/${s.slug}`} className="group bg-card p-7 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-[var(--transition-smooth)]">
            <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
              <Wrench className="h-5 w-5" />
            </div>
            <h3 className="mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
            <p className="text-muted-foreground text-sm mb-4">{s.short}</p>
            <span className="text-accent text-sm font-medium">View service →</span>
          </Link>
        ))}
      </div>
    </section>
    <CtaBand />
  </>
);

export default Services;
