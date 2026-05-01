import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { MapPin } from "lucide-react";
import { SUBURBS, SITE } from "@/lib/site";
import { slugify } from "./SuburbPage";

const Areas = () => (
  <>
    <Seo
      title="Service Areas | Plumbers Across South-East Melbourne | JO Plumbing"
      description="J.O. Plumbing services suburbs right across Melbourne's eastern suburbs — Forest Hill, Box Hill, Blackburn, Ringwood, Glen Waverley, Camberwell, Doncaster, Croydon and beyond."
      path="/areas"
    />
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Service areas</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">Plumbers across {SITE.region}</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          Local response, anywhere in Melbourne's eastern suburbs. Click your suburb for local info, or call us if you don't see it — we travel.
        </p>
      </div>
    </section>
    <section className="section">
      <div className="container-prose">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {SUBURBS.map((s) => (
            <Link
              key={s}
              to={`/areas/${slugify(s)}`}
              className="group flex items-center gap-3 p-4 bg-card border border-border rounded-lg shadow-[var(--shadow-card)] hover:border-accent hover:shadow-[var(--shadow-elevated)] transition-all"
            >
              <MapPin className="h-5 w-5 text-accent flex-shrink-0" />
              <span className="font-medium group-hover:text-accent transition-colors">{s}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
    <CtaBand />
  </>
);

export default Areas;
