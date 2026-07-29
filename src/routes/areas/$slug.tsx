import { createFileRoute } from "@tanstack/react-router";
import SuburbPage from "@/pages/SuburbPage";

export const Route = createFileRoute("/areas/$slug")({ component: SuburbPage });
