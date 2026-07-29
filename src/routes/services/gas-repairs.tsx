import { createFileRoute } from "@tanstack/react-router";
import { GasRepairs } from "@/pages/services";

export const Route = createFileRoute("/services/gas-repairs")({ component: GasRepairs });
