import { createFileRoute } from "@tanstack/react-router";
import TrustedPartners from "@/pages/TrustedPartners";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/trusted-partners")({
  component: TrustedPartners,
  head: () =>
    pageHead({
      title: "Trusted Partners | J.O. Plumbing Melbourne",
      description:
        "The Melbourne agencies, owners corporation managers and trade partners J.O. Plumbing works alongside — plus how to join our partner network.",
      path: "/trusted-partners",
      keywords: [
        "trusted plumbing partners melbourne",
        "plumber trade partners melbourne",
        "preferred plumber real estate melbourne",
      ],
    }),
});
