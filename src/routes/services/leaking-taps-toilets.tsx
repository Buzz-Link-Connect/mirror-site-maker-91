import { createFileRoute } from "@tanstack/react-router";
import { LeakingTapsToilets } from "@/pages/services";
import { pageHead } from "@/lib/pageHead";
import { SERVICE_SEO } from "@/lib/serviceSeo";

export const Route = createFileRoute("/services/leaking-taps-toilets")({
  component: LeakingTapsToilets,
  head: () =>
    pageHead({
      title: SERVICE_SEO["leaking-taps-toilets"].title,
      description: SERVICE_SEO["leaking-taps-toilets"].description,
      path: "/services/leaking-taps-toilets",
    }),
});
