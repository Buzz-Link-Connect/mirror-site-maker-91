import { Link } from "react-router-dom";
import { Check, Phone, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { SITE, SERVICES } from "@/lib/site";
import { faqSchema, serviceSchema } from "@/lib/seo";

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
  faqs?: { q: string; a: string }[];
}

export const ServicePage = ({ slug, title, metaTitle, metaDescription, hero, intro, bullets, body, image, faqs = [] }: ServicePageProps) => {
  const related = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);
  return (
    <>
      <Seo
        title={metaTitle}
        description={metaDescription}
        path={`/services/${slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [serviceSchema(title, metaDescription), ...(faqs.length ? [faqSchema(faqs)] : [])],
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
                <Link to="/estimate">Get instant estimate</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <img src={image} alt={`${title} service in Melbourne`} loading="lazy" width={1024} height={768} className="rounded-xl shadow-[var(--shadow-elevated)] w-full h-auto" />
          </div>
        </div>
      </section>

      <section className="bg-secondary section">
        <div className="container-prose grid md:grid-cols-2 gap-10">
          {body.map((b) => (
            <article key={b.heading} className="bg-card p-8 rounded-xl shadow-[var(--shadow-card)]">
              <h2 className="text-2xl mb-3">{b.heading}</h2>
              <p className="text-muted-foreground">{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section">
          <div className="container-prose max-w-3xl">
            <p className="eyebrow text-center">FAQs</p>
            <h2 className="text-center mb-8">Frequently asked</h2>
            <Faq items={faqs} />
          </div>
        </section>
      )}

      <section className="bg-secondary section">
        <div className="container-prose">
          <h2 className="text-center mb-8">Related services</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {related.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="group bg-card p-6 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all">
                <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Book your ${title.toLowerCase()} service today`} />
    </>
  );
};
