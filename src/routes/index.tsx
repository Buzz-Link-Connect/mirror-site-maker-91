import { createFileRoute } from "@tanstack/react-router";
import Home from "@/pages/Home";
import { pageHead } from "@/lib/pageHead";
import hero800 from "@/assets/hero-plumber-800.webp";
import hero1280 from "@/assets/hero-plumber-1280.webp";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => {
    const h = pageHead({
    title: "Plumber Near Me — Melbourne's East | J.O. Plumbing",
    description: "Looking for a plumber near you? We cover 42 suburbs across Melbourne's east. Fixed prices in writing, same-day service and 24/7 emergency call-outs.",
    path: "/",
    keywords: ["plumber near me", "plumbers near me", "emergency plumber near me", "local plumber near me", "24 hour plumber near me", "plumber melbourne", "plumber melbourne eastern suburbs"],
    });
    return {
      ...h,
      links: [
        ...h.links,
        { rel: "preload", as: "image", href: hero800, media: "(max-width: 767px)", fetchPriority: "high" },
        { rel: "preload", as: "image", href: hero1280, media: "(min-width: 768px)" },
      ],
    };
  },
});
