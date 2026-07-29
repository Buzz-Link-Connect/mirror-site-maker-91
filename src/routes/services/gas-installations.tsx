import { createFileRoute } from "@tanstack/react-router";
import { GasInstallations } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/gas-installations")({
  component: GasInstallations,
  head: () =>
    pageHead({
      title: SERVICE_SEO["gas-installations"].title,
      description: SERVICE_SEO["gas-installations"].description,
      path: "/services/gas-installations",
    }),
});
