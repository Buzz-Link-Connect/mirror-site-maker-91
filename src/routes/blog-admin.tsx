import { createFileRoute } from "@tanstack/react-router";
import BlogAdmin from "@/pages/BlogAdmin";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/blog-admin")({
  component: BlogAdmin,
  head: () =>
    pageHead({
    title: "Blog admin | J.O. Plumbing",
    description: "Manage scheduled blog topics.",
    path: "/blog-admin",
    robots: "noindex, nofollow",
    }),
});
