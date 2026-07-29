import { createFileRoute } from "@tanstack/react-router";
import PropertyManagers from "@/pages/PropertyManagers";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/property-managers")({
  component: PropertyManagers,
  head: () =>
    pageHead({
    title: "Plumber for Property Managers & Owners Corporations Melbourne",
    description: "Same-day attendance, photo reports and 30-day accounts for Melbourne property and OC managers. Trusted by Woodards, Ray White, Harcourts and Jellis Craig.",
    path: "/property-managers",
    keywords: ["plumber for property managers melbourne", "owners corporation plumber melbourne", "strata plumber melbourne", "real estate maintenance plumber", "body corporate plumber melbourne"],
    }),
});
