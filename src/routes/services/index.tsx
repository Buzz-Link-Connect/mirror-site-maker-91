import { createFileRoute } from "@tanstack/react-router";
import Services from "@/pages/Services";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/services/")({
  component: Services,
  head: () =>
    pageHead({
    title: "Plumbing Services Melbourne | J.O. Plumbing",
    description: "Plumbing services across Melbourne: blocked drains, CCTV inspections, drain relining, burst pipes, leak detection, gas work, leaking taps and toilets.",
    path: "/services",
    }),
});
