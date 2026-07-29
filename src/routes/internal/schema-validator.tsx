import { createFileRoute } from "@tanstack/react-router";
import SchemaValidator from "@/pages/SchemaValidator";

export const Route = createFileRoute("/internal/schema-validator")({ component: SchemaValidator });
