import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { MapPin } from "lucide-react";
import { SUBURBS, SITE } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { slugify } from "./SuburbPage";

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
})).filter((g) => g.suburbs.length > 0);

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
        title="Service Areas | Plumbers Across South-East Melbourne | JO Plumbing"
        description="J.O. Plumbing services suburbs right across Melbourne's eastern suburbs — Forest Hill, Box Hill, Blackburn, Ringwood, Glen Waverley, Camberwell, Doncaster, Croydon and beyond."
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
      <CtaBand />
    </>
  );
};

export default Areas;
