import { Phone } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { SITE } from "@/lib/site";

const NotFound = () => (
  <>
    <Seo
      title="Page not found | J.O. Plumbing"
      description="The page you were looking for doesn't exist. Head back to the J.O. Plumbing homepage."
      robots="noindex, follow"
      canonical=""
    />
    <section className="bg-muted">
      <div className="container-prose py-20 md:py-28 text-center">
        <p className="eyebrow text-accent mb-3">Error 404</p>
        <h1 className="mb-4">Page not found</h1>
        <p className="mx-auto mb-8 max-w-xl text-lg text-muted-foreground">
          Sorry, we couldn't find that page. It may have moved, or the address might be
          mistyped. Try one of the links below, or give us a call and we'll point you in
          the right direction.
        </p>
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" size="lg">
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/services">Services</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/areas">Service Areas</Link>
          </Button>
        </div>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
            <Phone className="mr-2 h-5 w-5" />
            Call now — {SITE.phoneDisplay}
          </a>
        </Button>
      </div>
    </section>
  </>
);

export default NotFound;
