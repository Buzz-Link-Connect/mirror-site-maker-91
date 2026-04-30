import { Link } from "react-router-dom";
import { Check, Phone, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { SITE } from "@/lib/site";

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
}

export const ServicePage = ({ slug, title, metaTitle, metaDescription, hero, intro, bullets, body, image }: ServicePageProps) => (
  <>
    <Seo
      title={metaTitle}
      description={metaDescription}
      path={`/services/${slug}`}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: title,
        provider: { "@type": "Plumber", name: SITE.name, url: SITE.url },
        areaServed: SITE.region,
        description: metaDescription,
      }}
    />
    <section className="bg-secondary border-b border-border">
      <div className="container-prose py-4 text-sm text-muted-foreground flex items-center gap-1">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/services" className="hover:text-accent">Services</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-primary font-medium">{title}</span>
      </div>
    </section>

    <section className="section">
      <div className="container-prose grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">{hero}</p>
          <h1 className="mb-6">{title}</h1>
          <p className="text-lg text-muted-foreground mb-6">{intro}</p>
          <ul className="space-y-3 mb-8">
            {bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-4 w-4" />Call now</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">Request a quote</Link>
            </Button>
          </div>
        </div>
        <div className="relative">
          <img src={image} alt={`${title} service`} loading="lazy" width={1024} height={768} className="rounded-xl shadow-[var(--shadow-elevated)] w-full h-auto" />
        </div>
      </div>
    </section>

    <section className="bg-secondary section">
      <div className="container-prose grid md:grid-cols-2 gap-10">
        {body.map((b) => (
          <article key={b.heading} className="bg-card p-8 rounded-xl shadow-[var(--shadow-card)]">
            <h3 className="mb-3">{b.heading}</h3>
            <p className="text-muted-foreground">{b.text}</p>
          </article>
        ))}
      </div>
    </section>

    <CtaBand title={`Book your ${title.toLowerCase()} service today`} />
  </>
);
