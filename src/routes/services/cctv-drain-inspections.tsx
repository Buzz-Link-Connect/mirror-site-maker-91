import { createFileRoute } from "@tanstack/react-router";
import { CCTVDrainInspections } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/cctv-drain-inspections")({
  component: CCTVDrainInspections,
  head: () =>
    pageHead({
      title: SERVICE_SEO["cctv-drain-inspections"].title,
      description: SERVICE_SEO["cctv-drain-inspections"].description,
      path: "/services/cctv-drain-inspections",
    }),
});
