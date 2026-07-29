import { createFileRoute } from "@tanstack/react-router";
import { LeakDetection } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/leak-detection")({
  component: LeakDetection,
  head: () =>
    pageHead({
      title: SERVICE_SEO["leak-detection"].title,
      description: SERVICE_SEO["leak-detection"].description,
      path: "/services/leak-detection",
    }),
});
