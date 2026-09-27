import { createFileRoute } from "@tanstack/react-router";
import Reviews from "@/pages/Reviews";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/reviews")({
  component: Reviews,
  head: () =>
    pageHead({
    title: "Customer Reviews | J.O. Plumbing Melbourne",
    description: "Real reviews from JO Plumbing customers across Melbourne's eastern suburbs. See what locals say about our service, pricing and workmanship.",
    path: "/reviews",
    }),
});
