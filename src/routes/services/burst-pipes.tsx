import { createFileRoute } from "@tanstack/react-router";
import { BurstPipes } from "@/pages/services";

export const Route = createFileRoute("/services/burst-pipes")({ component: BurstPipes });
