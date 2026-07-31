import { Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { SITE } from "@/lib/site";

export const CtaBand = ({ title = "Need a plumber now?", subtitle = "Same-day service across Melbourne's eastern suburbs. Speak to a licensed plumber 24/7." }: { title?: string; subtitle?: string }) => (
  <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
    <div className="container-prose py-14 md:py-20 grid md:grid-cols-[1fr_auto] items-center gap-8">
      <div>
        <h2 className="text-primary-foreground mb-3">{title}</h2>
        <p className="text-primary-foreground/85 text-lg max-w-2xl">{subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}><Phone className="mr-2 h-5 w-5" />Call now — 24/7</a>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
          <Link to="/estimate"><MessageSquare className="mr-2 h-5 w-5" />60-sec instant estimate</Link>
        </Button>
      </div>
    </div>
  </section>
);
