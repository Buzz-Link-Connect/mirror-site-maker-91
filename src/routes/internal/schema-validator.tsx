import { createFileRoute } from "@tanstack/react-router";
import SchemaValidator from "@/pages/SchemaValidator";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/internal/schema-validator")({
  component: SchemaValidator,
  head: () =>
    pageHead({
    title: "Schema Validator (Internal) | J.O. Plumbing",
    description: "Internal Rich Results-style validator for site JSON-LD. Surfaces Review and AggregateRating eligibility issues before publishing.",
    path: "/internal/schema-validator",
    robots: "noindex, nofollow",
    }),
});
