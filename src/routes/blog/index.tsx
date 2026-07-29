import { createFileRoute } from "@tanstack/react-router";
import RedirectTo from "@/components/RedirectTo";

export const Route = createFileRoute("/blog/")({
  component: () => <RedirectTo to="/learning-centre" />,
});
