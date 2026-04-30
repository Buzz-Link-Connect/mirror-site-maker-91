import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { MapPin } from "lucide-react";
import { SUBURBS, SITE } from "@/lib/site";

const Areas = () => (
  <>
    <Seo
      title="Service Areas | Plumbers Across Greater Sydney"
      description="JO Plumbing Australia services suburbs right across Greater Sydney including the CBD, Inner West, Eastern Suburbs, North Shore and beyond."
      path="/areas"
    />
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Service areas</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">Plumbers across {SITE.region}</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          Local response, anywhere in Sydney. Don't see your suburb? Give us a call — we travel.
        </p>
      </div>
    </section>
    <section className="section">
      <div className="container-prose">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SUBURBS.map((s) => (
            <div key={s} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg shadow-[var(--shadow-card)]">
              <MapPin className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="font-medium">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
    <CtaBand />
  </>
);

export default Areas;
