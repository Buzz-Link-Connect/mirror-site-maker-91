import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/pages/Contact";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () =>
    pageHead({
    title: "Contact J.O. Plumbing Melbourne | Get a Quote 24/7",
    description: "Get in touch with JO Plumbing. Call 24/7 for emergencies or request a free quote online. Servicing Melbourne's eastern suburbs.",
    path: "/contact",
    }),
});
