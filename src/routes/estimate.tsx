import { createFileRoute } from "@tanstack/react-router";
import Estimate from "@/pages/Estimate";

export const Route = createFileRoute("/estimate")({ component: Estimate });
