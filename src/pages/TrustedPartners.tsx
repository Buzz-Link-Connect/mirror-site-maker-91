import { Link } from "@/lib/router-compat";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Handshake, Phone, Mail, Globe, ShieldCheck, Building2, Wrench, CheckCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import uvLogo from "@/assets/uv-window-coatings-full-logo.png.asset.json";
import driveCreativeLogo from "@/assets/drive-creative-logo.webp.asset.json";
import newlinePaintingLogo from "@/assets/newline-painting-logo.png.asset.json";
import jtwLogo from "@/assets/jtw-building-logo.webp.asset.json";
import buzzlinkLogo from "@/assets/buzzlink-logo.png.asset.json";
import fullyPromotedLogo from "@/assets/fully-promoted-logo.webp.asset.json";
import signaramaLogo from "@/assets/signarama-logo.png.asset.json";


/**
 * Edit this list to add or remove partners.
 * `name` is required; `category`, `blurb` and `url` are optional.
 */
export const PARTNERS: {
  name: string;
  category: string;
  blurb: string;
  url?: string;
  phone?: string;
  email?: string;
  logoUrl?: string;
  logoOnDark?: boolean;
}[] = [
  {
    name: "Buzzlink Connect",
    category: "Trade & supply",
    blurb:
      "Australian AI sales and lead-response platform for trades businesses — website chat, 24/7 call answering and automated follow-up that turns enquiries into booked jobs.",
    url: "https://buzzlink.com.au/",
    phone: "0481 614 999",
    email: "support@buzzlinkconnect.au",

    logoUrl: buzzlinkLogo.url,
    logoOnDark: true,
  },
  {
    name: "UV Window Coatings",
    category: "Trade & supply",
    blurb: "Premium window film, tinting and protective coatings for residential and commercial properties across Melbourne.",
    url: "https://www.uvwindowcoatings.com.au/",
    phone: "1300 137 036",
    email: "mail@uvwindowcoatings.com.au",
    logoUrl: uvLogo.url,
  },
  {
    name: "Drive Creative",
    category: "Trade & supply",
    blurb:
      "Melbourne vehicle wrap specialists — fleet branding, commercial vehicle wraps and custom graphics designed, printed and installed in-house.",
    url: "https://drivecreative.com.au/",
    phone: "03 9580 9595",
    email: "info@drivecreative.com.au",
    logoUrl: driveCreativeLogo.url,
  },
  {
    name: "Newline Painting",
    category: "Trade & supply",
    blurb:
      "Award-winning Melbourne painters handling interior and exterior residential and commercial painting, with a focus on premium finishes and clean site work.",
    url: "https://www.newlinepainting.com.au/",
    phone: "1300 044 206",
    email: "support@newlinepainting.com.au",
    logoUrl: newlinePaintingLogo.url,
  },
  {
    name: "JTW Building Group",
    category: "Trade & supply",
    blurb:
      "South East Melbourne custom home builders and luxury renovation specialists — knockdown rebuilds, extensions and major renovations across the eastern, south eastern and bayside suburbs.",
    url: "https://www.jtwbuildinggroup.com.au/",
    phone: "+61 424 023 677",
    email: "admin@jtwbuildinggroup.com.au",
    logoUrl: jtwLogo.url,
  },
  {
    name: "Fully Promoted Mount Waverley",
    category: "Trade & supply",
    blurb:
      "Mount Waverley promotional products, branded apparel and corporate uniform specialists — custom embroidery, screen printing and merchandise for trades and local businesses.",
    url: "https://fullypromoted.com.au/stores/mount-waverley",
    phone: "(03) 8566 8480",
    email: "mtwaverley@fullypromoted.com.au",
    logoUrl: fullyPromotedLogo.url,
  },
  {
    name: "Signarama Mount Waverley",
    category: "Trade & supply",
    blurb:
      "Full-service Mount Waverley sign centre — building and fascia signs, vehicle graphics, window frosting, banners and 3D router-cut signage designed, printed and installed for South East Melbourne businesses.",
    url: "https://www.signarama.com.au/store/mount-waverley",
    phone: "1300 810 350",
    email: "noel.mtwav@signarama.com.au",
    logoUrl: signaramaLogo.url,
  },

  {
    name: "Flare Real Estate",
    category: "Property management",
    blurb: "Maintenance panel plumber for rental portfolios across Melbourne's east.",
  },
  {
    name: "Woodards",
    category: "Property management",
    blurb: "Same-day tenant maintenance attendance with photo-documented reports.",
  },
  {
    name: "Ray White",
    category: "Property management",
    blurb: "Urgent and routine plumbing works across managed properties.",
  },
  {
    name: "Harcourts",
    category: "Property management",
    blurb: "Trade-account plumbing support for property managers and owners.",
  },
  {
    name: "Jellis Craig",
    category: "Property management",
    blurb: "Reporting and quoting built around owner approval workflows.",
  },
  {
    name: "Dockings",
    category: "Property management",
    blurb: "Blocked drains, hot water and gas works across managed homes.",
  },
  {
    name: "Biggin & Scott",
    category: "Property management",
    blurb: "Responsive plumbing maintenance for rentals and vacant properties.",
  },
  {
    name: "Ace Body Corporate",
    category: "Owners corporations",
    blurb: "Common-property drainage, CCTV of shared lines and relining works.",
  },
];

const CATEGORIES = ["Trade & supply", "Owners corporations", "Property management"] as const;

const WHY = [
  {
    icon: ShieldCheck,
    t: "Licensed and insured",
    d: "Victorian Building Authority licensed for water, sanitary, drainage and gas, with $20m public liability. Certificates supplied on request.",
  },
  {
    icon: Building2,
    t: "Account terms that suit offices",
    d: "30-day trade accounts with a consolidated monthly statement broken down by property address.",
  },
  {
    icon: Wrench,
    t: "One trade, whole scope",
    d: "Blocked drains, CCTV, relining, burst pipes, leak detection, gas repairs and installations — no juggling multiple contractors.",
  },
];

const TrustedPartners = () => {
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Trusted Partners", item: `${SITE.url}/trusted-partners` },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "J.O. Plumbing trusted partners",
    itemListElement: PARTNERS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Organization", name: p.name, ...(p.url ? { url: p.url } : {}) },
    })),
  };

  return (
    <>
      <Seo
        title="Trusted Partners | J.O. Plumbing Melbourne"
        description="The Melbourne agencies, owners corporation managers and trade partners J.O. Plumbing works alongside every week — and how to join our partner network."
        path="/trusted-partners"
        keywords={[
          "trusted plumbing partners melbourne",
          "plumber trade partners melbourne",
          "preferred plumber real estate melbourne",
        ]}
        jsonLd={{ "@context": "https://schema.org", "@graph": [breadcrumbList, itemListJsonLd] }}
      />

      {/* Hero */}
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground min-h-[calc(100vh-80px)] flex items-center">
        <div className="container-prose py-20 md:py-28">
          <p className="eyebrow text-accent flex items-center gap-2">
            <Handshake className="h-4 w-4" /> Our partner network
          </p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">Trusted partners</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mb-8">
            We work alongside property offices, owners corporation managers and fellow trades across
            Melbourne's eastern suburbs. These are the people who send us work — and the people we
            happily send work back to.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
            >
              <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 px-6 py-3 rounded-md font-semibold hover:bg-primary-foreground/20 transition"
            >
              Become a partner
            </Link>
          </div>
        </div>
      </section>

      {/* Partners by category */}
      <section className="section">
        <div className="container-prose">
          <p className="eyebrow text-accent">Who we work with</p>
          <h2 className="mb-8">Partners across Melbourne's east</h2>

          {CATEGORIES.map((cat) => {
            const list = PARTNERS.filter((p) => p.category === cat);
            if (list.length === 0) return null;
            return (
              <div key={cat} className="mb-10 last:mb-0">
                <h3 className="text-lg font-semibold mb-4">{cat}</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {list.map((p) => (
                    <div key={p.name} className="rounded-lg border bg-card p-5">
                      {p.logoUrl && (
                        <div
                          className={
                            p.logoOnDark
                              ? "mb-4 inline-flex rounded-md bg-primary px-3 py-2 max-w-[220px]"
                              : "mb-4"
                          }
                        >
                          <img
                            src={p.logoUrl}
                            alt={`${p.name} logo`}
                            className="h-auto w-full max-w-[200px] object-contain"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <p className="font-semibold mb-1">
                        {p.url ? (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="hover:text-accent"
                          >
                            {p.name}
                          </a>
                        ) : (
                          p.name
                        )}
                      </p>
                      <p className="text-sm text-muted-foreground mb-3">{p.blurb}</p>
                      {(p.phone || p.email || p.url) && (
                        <div className="space-y-1.5">
                          {p.url && (
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer nofollow"
                              className="flex items-center gap-1.5 text-sm text-accent hover:underline"
                            >
                              <Globe className="h-3.5 w-3.5" />{" "}
                              {p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                            </a>
                          )}
                          {p.phone && (
                            <a
                              href={`tel:${p.phone.replace(/[\s()]/g, "")}`}
                              data-external-tel
                              className="flex items-center gap-1.5 text-sm text-accent hover:underline"
                            >
                              <Phone className="h-3.5 w-3.5" /> {p.phone}
                            </a>
                          )}
                          {p.email && (
                            <a
                              href={`mailto:${p.email}`}
                              className="flex items-center gap-1.5 text-sm text-accent hover:underline"
                            >
                              <Mail className="h-3.5 w-3.5" /> {p.email}
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why partner */}
      <section className="section bg-muted/30">
        <div className="container-prose">
          <p className="eyebrow text-accent">Why offices stay with us</p>
          <h2 className="mb-8">What a partnership with J.O. Plumbing looks like</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {WHY.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-lg border bg-card p-6">
                <Icon className="h-6 w-6 text-accent mb-3" />
                <h3 className="text-base font-semibold mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a partner */}
      <section className="section">
        <div className="container-prose grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow text-accent">Join the network</p>
            <h2 className="mb-4">Want to become a trusted partner?</h2>
            <p className="text-muted-foreground mb-6">
              If you're an agency, owners corporation manager, builder or fellow trade working across
              Melbourne's eastern suburbs, we'd like to hear from you. Partners get a direct line, a
              30-day account and priority scheduling on urgent works.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
              >
                Get in touch
              </Link>
              <Link
                to="/property-managers"
                className="inline-flex items-center gap-2 border px-6 py-3 rounded-md font-semibold hover:bg-secondary transition"
              >
                For property managers
              </Link>
            </div>
          </div>
          <ul className="space-y-3">
            {[
              "Direct mobile line to a licensed plumber, not a call centre",
              "Same-day attendance on jobs logged before midday",
              "Photo and CCTV documented reports on every job",
              "Written quotes within 24 hours for works over your approval limit",
              "30-day account with consolidated monthly statements",
            ].map((li) => (
              <li key={li} className="flex gap-3 text-sm">
                <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                <span>{li}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default TrustedPartners;
