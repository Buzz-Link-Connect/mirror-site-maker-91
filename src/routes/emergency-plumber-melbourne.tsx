import { createFileRoute } from "@tanstack/react-router";
import EmergencyMelbourne from "@/pages/EmergencyMelbourne";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/emergency-plumber-melbourne")({
  component: EmergencyMelbourne,
  head: () =>
    pageHead({
    title: "Emergency Plumber Melbourne | 24/7 Response Across the East | J.O. Plumbing",
    description: "24/7 emergency plumber for Melbourne's eastern suburbs — burst pipes, blocked drains, gas leaks. Find your suburb and see honest after-hours pricing.",
    path: "/emergency-plumber-melbourne",
    keywords: ["emergency plumber melbourne", "emergency plumber near me", "24 hour plumber melbourne", "burst pipe melbourne", "after hours plumber"],
    }),
});
