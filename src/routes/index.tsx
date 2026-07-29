import { createFileRoute } from "@tanstack/react-router";
import Home from "@/pages/Home";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/")({
  component: Home,
  head: () =>
    pageHead({
    title: "Plumber Near Me — Melbourne's Eastern Suburbs | J.O. Plumbing",
    description: "Looking for a plumber near you? We cover 42 suburbs across Melbourne's east. Fixed prices in writing, same-day service and 24/7 emergency call-outs.",
    path: "/",
    keywords: ["plumber near me", "plumbers near me", "emergency plumber near me", "local plumber near me", "24 hour plumber near me", "plumber melbourne", "plumber melbourne eastern suburbs"],
    }),
});
