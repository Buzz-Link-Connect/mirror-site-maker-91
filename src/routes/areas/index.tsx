import { createFileRoute } from "@tanstack/react-router";
import Areas from "@/pages/Areas";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/areas/")({
  component: Areas,
  head: () =>
    pageHead({
    title: "Plumbers Melbourne Eastern Suburbs | J.O. Plumbing",
    description: "Licensed plumbers across Melbourne's east — Forest Hill, Box Hill, Blackburn, Ringwood, Glen Waverley, Camberwell, Doncaster, Croydon and beyond.",
    path: "/areas",
    }),
});
