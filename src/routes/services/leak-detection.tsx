import { createFileRoute } from "@tanstack/react-router";
import { LeakDetection } from "@/pages/services";

export const Route = createFileRoute("/services/leak-detection")({ component: LeakDetection });
