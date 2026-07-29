import { createFileRoute } from "@tanstack/react-router";
import Pricing from "@/pages/Pricing";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/pricing")({
  component: Pricing,
  head: () =>
    pageHead({
    title: "Plumbing Pricing Melbourne | Real Prices, No Surprises | JO Plumbing",
    description: "Honest Melbourne plumbing prices: real call-out fees, common job ranges and why prices vary. Fixed written quotes before any work starts.",
    path: "/pricing",
    }),
});
