import { createFileRoute } from "@tanstack/react-router";
import { BlockedDrains } from "@/pages/services";

export const Route = createFileRoute("/services/blocked-drains")({ component: BlockedDrains });
