import { createFileRoute } from "@tanstack/react-router";
import SuburbPage from "@/pages/SuburbPage";
import { pageHead } from "@/lib/pageHead";
import { SITE, SUBURBS } from "@/lib/site";
import { SUBURB_META } from "@/lib/suburbs";
import { buildSuburbSeo } from "@/lib/suburbSeo";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const Route = createFileRoute("/areas/$slug")({
  component: SuburbPage,
  head: ({ params }) => {
    const suburb = SUBURBS.find((s) => slugify(s) === params.slug);
    const meta = suburb ? SUBURB_META[suburb] : undefined;

    if (!suburb || !meta) {
      return pageHead({
        title: "Service Areas | Plumbers Across Melbourne's Eastern Suburbs | JO Plumbing",
        description:
          "Licensed plumbers across Melbourne's eastern suburbs — find your suburb for local response times, pricing and services.",
        path: "/areas",
        robots: "noindex, follow",
      });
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
