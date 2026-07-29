import { createFileRoute } from "@tanstack/react-router";
import { BurstPipes } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/burst-pipes")({
  component: BurstPipes,
  head: () =>
    pageHead({
      title: SERVICE_SEO["burst-pipes"].title,
      description: SERVICE_SEO["burst-pipes"].description,
      path: "/services/burst-pipes",
    }),
});
