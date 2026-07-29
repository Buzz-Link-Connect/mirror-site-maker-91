import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/about")({
  component: About,
  head: () =>
    pageHead({
    title: "About J.O. Plumbing | Melbourne's Local Plumbers",
    description: "Learn about JO Plumbing — a family-run, licensed plumbing company servicing Melbourne's eastern suburbs with honest pricing and quality workmanship.",
    path: "/about",
    }),
});
