import { createFileRoute } from "@tanstack/react-router";
import { GasInstallations } from "@/pages/services";

export const Route = createFileRoute("/services/gas-installations")({ component: GasInstallations });
