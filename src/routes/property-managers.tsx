import { createFileRoute } from "@tanstack/react-router";
import PropertyManagers from "@/pages/PropertyManagers";

export const Route = createFileRoute("/property-managers")({ component: PropertyManagers });
