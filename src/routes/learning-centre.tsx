import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/learning-centre")({
  component: Blog,
  head: () =>
    pageHead({
    title: "Learning Centre | Plumbing Guides, Costs & FAQs | J.O. Plumbing",
    description: "Everything Melbourne homeowners, renters and property managers need before booking a plumber — costs, emergency steps, drain guides and straight answers.",
    path: "/learning-centre",
    }),
});
