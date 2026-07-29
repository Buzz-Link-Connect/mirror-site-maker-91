import { createFileRoute } from "@tanstack/react-router";
import { DrainRelining } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/drain-relining")({
  component: DrainRelining,
  head: () =>
    pageHead({
      title: SERVICE_SEO["drain-relining"].title,
      description: SERVICE_SEO["drain-relining"].description,
      path: "/services/drain-relining",
    }),
});
