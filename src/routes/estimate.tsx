import { createFileRoute } from "@tanstack/react-router";
import Estimate from "@/pages/Estimate";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/estimate")({
  component: Estimate,
  head: () =>
    pageHead({
    title: "Get an Instant Plumbing Estimate | JO Plumbing Melbourne",
    description: "Get a fast, no-obligation plumbing estimate online. Tell us your problem, property type and urgency — we'll get back to you in minutes.",
    path: "/estimate",
    }),
});
