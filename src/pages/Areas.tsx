import { Link } from "@/lib/router-compat";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { MapPin } from "lucide-react";
import { SUBURBS, SITE } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { slugify } from "@/lib/slug";
import { SE_REGION, SE_SUBURBS } from "@/lib/southEastSuburbs";

const REGION_ORDER = [
  "Whitehorse",
  "Manningham",
  "Maroondah",
  "Boroondara",
  "Knox",
  "Monash",
  "Glen Eira / Stonnington",
];

const slugifyRegion = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Group suburbs by region, preserving REGION_ORDER then alpha within region.
const grouped = REGION_ORDER.map((region) => ({
  region,
  slug: slugifyRegion(region),
  suburbs: SUBURBS.filter((s) => SUBURB_META[s]?.region === region).sort(),
}))
  .filter((g) => g.suburbs.length > 0)
  .concat([{ region: SE_REGION, slug: slugifyRegion(SE_REGION), suburbs: [...SE_SUBURBS].sort() }]);

const Areas = () => {
  // Top-level breadcrumb: Home › Service Areas
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: `${SITE.url}/areas` },
    ],
  };

  // One BreadcrumbList per region anchor so SERPs surfacing region anchors
  // (e.g. /areas#whitehorse) get the correct 3-tier trail.
  const regionBreadcrumbs = grouped.map((g) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: `${SITE.url}/areas` },
      { "@type": "ListItem", position: 3, name: `${g.region} plumbers`, item: `${SITE.url}/areas#${g.slug}` },
    ],
  }));

  return (
    <>
      <Seo
        title="Plumbers Melbourne Eastern Suburbs | J.O. Plumbing"
        description="Licensed plumbers across Melbourne's east — Forest Hill, Box Hill, Blackburn, Ringwood, Glen Waverley, Camberwell, Doncaster, Croydon and beyond."
        path="/areas"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbList, ...regionBreadcrumbs],
        }}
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
      <section className="section pb-0">
        <div className="container-prose max-w-4xl">
          <h2 className="mb-4">42 suburbs across {"Melbourne's"} east</h2>
          <p className="text-muted-foreground text-lg mb-4">
            {SITE.name} is based in Forest Hill and covers 42 suburbs across Whitehorse, Manningham, Boroondara, Maroondah, Knox and Monash, plus the Glen Eira and Stonnington border. Because we work locally, standard jobs are usually same-day or first thing next morning, and genuine emergencies — burst pipes, no water, sewage backing up — are answered 24/7.
          </p>
          <p className="text-muted-foreground text-lg">
            Wherever you are, it works the same way: we turn up, take a proper look, and give you a fixed price in writing before any work starts. Call-out fees are {SITE.callOutWeekdayDisplay} on weekdays, {SITE.callOutWeekendDisplay} on weekends and {SITE.callOutAfterHoursDisplay} after hours. Pick your suburb below for local information.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-prose space-y-12">
          {grouped.map((g) => (
            <div key={g.region} id={g.slug} className="scroll-mt-24">
              <h2 className="mb-4">{g.region} plumbers</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {g.suburbs.map((s) => (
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
          ))}
        </div>
      </section>
      <section className="section bg-secondary">
        <div className="container-prose max-w-4xl">
          <h2 className="mb-4">Common plumbing issues in the eastern suburbs</h2>
          <p className="text-muted-foreground text-lg mb-4">
            A lot of homes in {"Melbourne's"} east are decades old, and so are the pipes under them. The most common call we get is tree-root blockages in older clay sewer lines — roots find their way into the joints, then catch everything that goes down the drain. Leafy streets and established gardens make it one of the most common jobs we do.
          </p>
          <p className="text-muted-foreground text-lg mb-4">
            In older homes you'll also find lead-jointed cast iron and ageing copper that eventually gives up. In areas on a clay soil base, ground movement puts stress on pipe joints over the years, which leads to cracks, leaks and burst water mains. Apartment blocks have their own issues, like shared sewer stacks and grease build-up.
          </p>
          <p className="text-muted-foreground text-lg">
            The fix depends on what's actually going on, so we run a{" "}
            <Link to="/services/cctv-drain-inspections" className="text-accent font-medium">CCTV camera inspection</Link> on anything suspicious and show you the footage. Root-damaged pipes can often be repaired with{" "}
            <Link to="/services/drain-relining" className="text-accent font-medium">no-dig drain relining</Link>, and simple{" "}
            <Link to="/services/blocked-drains" className="text-accent font-medium">blocked drains</Link> are usually cleared in under an hour.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
};

export default Areas;
