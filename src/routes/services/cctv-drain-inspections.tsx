import { createFileRoute } from "@tanstack/react-router";
import { CCTVDrainInspections } from "@/pages/services";

export const Route = createFileRoute("/services/cctv-drain-inspections")({ component: CCTVDrainInspections });
