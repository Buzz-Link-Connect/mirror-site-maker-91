import { createFileRoute } from "@tanstack/react-router";
import { LeakingTapsToilets } from "@/pages/services";

export const Route = createFileRoute("/services/leaking-taps-toilets")({ component: LeakingTapsToilets });
