import { useState } from "react";
import { Link } from "@/lib/router-compat";
import { Droplets, Flame, Wrench, AlertTriangle, Search, Toilet, Camera, Pipette, ArrowRight } from "lucide-react";

const PROBLEMS = [
  { icon: AlertTriangle, label: "Burst or leaking pipe", to: "/services/burst-pipes", urgent: true },
  { icon: Droplets, label: "Blocked drain or toilet", to: "/services/blocked-drains" },
  { icon: Camera, label: "Need a CCTV inspection", to: "/services/cctv-drain-inspections" },
  { icon: Pipette, label: "Cracked / collapsed drain", to: "/services/drain-relining" },
  { icon: Search, label: "Hidden water leak", to: "/services/leak-detection" },
  { icon: Flame, label: "Gas leak or appliance", to: "/services/gas-repairs" },
  { icon: Toilet, label: "Leaking tap or toilet", to: "/services/leaking-taps-toilets" },
  { icon: Wrench, label: "Something else", to: "/contact" },
];

export const ProblemSelector = () => {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section className="section bg-secondary">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">Tell us what's wrong</p>
          <h2 className="mb-3">What's the plumbing problem?</h2>
          <p className="text-muted-foreground text-lg">Pick the issue closest to yours and we'll get you sorted fast.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROBLEMS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.label}
                to={p.to}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className={`group flex items-center gap-3 p-5 rounded-xl border-2 bg-card transition-all ${
                  hover === i ? "border-accent shadow-[var(--shadow-elevated)] -translate-y-0.5" : "border-border"
                }`}
              >
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  p.urgent ? "bg-emergency/10 text-emergency" : "bg-accent/10 text-accent"
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="flex-1 text-sm font-semibold text-primary">{p.label}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
