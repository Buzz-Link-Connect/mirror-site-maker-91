import { createFileRoute } from "@tanstack/react-router";
import TwentyFourHourMelbourne from "@/pages/TwentyFourHourMelbourne";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/24-hour-plumber-melbourne")({
  component: TwentyFourHourMelbourne,
  head: () =>
    pageHead({
    title: "24 Hour Plumber Melbourne — Real 24/7 Plumber Near You | J.O. Plumbing",
    description: "Need a 24 hour plumber in Melbourne tonight? We answer every call, every hour, across 42 eastern suburbs — burst pipes, blocked drains and gas, quoted upfront.",
    path: "/24-hour-plumber-melbourne",
    keywords: ["24 hour plumber melbourne", "24 hour plumber near me", "24/7 plumber melbourne", "after hours plumber melbourne", "emergency plumber near me", "plumber near me"],
    }),
});
