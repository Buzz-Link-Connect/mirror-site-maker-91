import { Link } from "react-router-dom";
import { Wrench, Droplets, Flame, Search, AlertTriangle, Toilet, Camera, Pipette } from "lucide-react";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES } from "@/lib/site";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "blocked-drains": Droplets,
  "cctv-drain-inspections": Camera,
  "drain-relining": Pipette,
  "burst-pipes": AlertTriangle,
  "leak-detection": Search,
  "gas-repairs": Flame,
  "gas-installations": Flame,
  "leaking-taps-toilets": Toilet,
};

const Services = () => (
  <>
    <Seo
      title="Plumbing Services Melbourne | JO Plumbing Australia"
      description="Full range of plumbing services across Melbourne: blocked drains, CCTV inspections, drain relining, burst pipes, leak detection, gas repairs and installations, leaking taps and toilets."
      path="/services"
    />
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Our services</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">Plumbing services for every Melbourne home and business</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          One trusted local team for every plumbing job — from quick fixes to full installations and 24/7 emergencies.
        </p>
      </div>
    </section>
    <section className="section">
      <div className="container-prose grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => {
          const Icon = ICONS[s.slug] ?? Wrench;
          return (
            <Link key={s.slug} to={`/services/${s.slug}`} className="group bg-card p-7 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all">
              <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-xl mb-2 group-hover:text-accent transition-colors">{s.title}</h2>
              <p className="text-muted-foreground text-sm mb-4">{s.short}</p>
              <span className="text-accent text-sm font-medium">View service →</span>
            </Link>
          );
        })}
      </div>
    </section>
    <CtaBand />
  </>
);

export default Services;
