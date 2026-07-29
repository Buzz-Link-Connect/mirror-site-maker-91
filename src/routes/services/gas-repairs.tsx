import { createFileRoute } from "@tanstack/react-router";
import { GasRepairs } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/gas-repairs")({
  component: GasRepairs,
  head: () =>
    pageHead({
      title: SERVICE_SEO["gas-repairs"].title,
      description: SERVICE_SEO["gas-repairs"].description,
      path: "/services/gas-repairs",
    }),
});
