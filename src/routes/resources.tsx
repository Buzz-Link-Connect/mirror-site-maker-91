import { createFileRoute } from "@tanstack/react-router";
import RedirectTo from "@/components/RedirectTo";

export const Route = createFileRoute("/resources")({
  component: () => <RedirectTo to="/learning-centre" />,
});
