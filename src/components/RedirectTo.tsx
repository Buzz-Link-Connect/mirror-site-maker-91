import { useEffect } from "react";
import { Navigate, useLocation } from "@/lib/router-compat";

/**
 * Permanent-style redirect for a retired URL.
 *
 * A static SPA can't emit a real HTTP 301, so we do the closest equivalent that
 * crawlers honour: an immediate client-side replace (no history entry) plus a
 * self-consolidating canonical pointing at the new URL and a noindex hint on
 * the old one. Link equity is passed via the canonical.
 */
export const RedirectTo = ({ to }: { to: string }) => {
  const location = useLocation();
  const target = `${to}${location.search}${location.hash}`;

  useEffect(() => {
    const canonical =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
      document.head.appendChild(Object.assign(document.createElement("link"), { rel: "canonical" }));
    canonical.href = `https://joplumbing.com.au${to}`;

    const robots =
      document.querySelector<HTMLMetaElement>('meta[name="robots"]') ??
      document.head.appendChild(Object.assign(document.createElement("meta"), { name: "robots" }));
    robots.content = "noindex, follow";

    return () => {
      robots.content = "index, follow";
    };
  }, [to]);

  return <Navigate to={target} replace />;
};

export default RedirectTo;
