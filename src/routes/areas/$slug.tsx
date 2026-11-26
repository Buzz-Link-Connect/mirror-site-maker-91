import { createFileRoute, notFound } from "@tanstack/react-router";
import SuburbPage from "@/pages/SuburbPage";
import { pageHead } from "@/lib/pageHead";
import { SITE, SUBURBS } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { buildSuburbSeo } from "@/lib/suburbSeo";
import { SE_SUBURB_META, seSuburbBySlug, seSuburbTitle } from "@/lib/southEastSuburbs";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const Route = createFileRoute("/areas/$slug")({
  component: SuburbPage,
  // Only real suburbs render a page; anything else is a true 404.
  beforeLoad: ({ params }) => {
    if (seSuburbBySlug(params.slug)) return;
    const suburb = SUBURBS.find((s) => slugify(s) === params.slug);
    if (!suburb || !SUBURB_META[suburb]) throw notFound();
  },
  head: ({ params }) => {
    const se = seSuburbBySlug(params.slug);
    const seMeta = se ? SE_SUBURB_META[se] : undefined;
    if (se && seMeta) {
      return pageHead({
        title: seSuburbTitle(se),
        description: seMeta.description,
        path: `/areas/${params.slug}`,
        ogType: "business.business",
        ogImage: `${SITE.url}/og-default.jpg`,
      });
    }
    const suburb = SUBURBS.find((s) => slugify(s) === params.slug);
    const meta = suburb ? SUBURB_META[suburb] : undefined;

    if (!suburb || !meta) {
      return {
        meta: [
          { title: "Page not found | J.O. Plumbing" },
          { name: "robots", content: "noindex, follow" },
        ],
      };
    }

    const seo = buildSuburbSeo(suburb, meta);
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const ogImage = supabaseUrl
      ? `${supabaseUrl}/functions/v1/og-suburb?` +
        new URLSearchParams({
          suburb,
          postcode: meta.postcode,
          region: meta.region,
          problem: meta.problem,
        }).toString()
      : `${SITE.url}/og-default.jpg`;

    return pageHead({
      title: seo.title,
      description: seo.description,
      path: `/areas/${params.slug}`,
      keywords: seo.keywords,
      ogType: "business.business",
      ogImage,
    });
  },
});
