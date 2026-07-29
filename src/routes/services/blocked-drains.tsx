import { createFileRoute } from "@tanstack/react-router";
import { BlockedDrains } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/blocked-drains")({
  component: BlockedDrains,
  head: () =>
    pageHead({
      title: SERVICE_SEO["blocked-drains"].title,
      description: SERVICE_SEO["blocked-drains"].description,
      path: "/services/blocked-drains",
    }),
});
