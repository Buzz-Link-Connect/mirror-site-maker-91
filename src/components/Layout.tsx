import { useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { StickyCallBar } from "./StickyCallBar";
import { CallbackButton } from "./CallbackButton";
import { pageview } from "@/lib/analytics";

export const Layout = () => {
  const location = useLocation();

  useEffect(() => {
    // Defer to allow updated <title> from page-level SEO components
    const id = window.setTimeout(() => {
      pageview(location.pathname + location.search);
    }, 0);
    return () => window.clearTimeout(id);
  }, [location.pathname, location.search]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <StickyCallBar />
      <CallbackButton />
      <ScrollRestoration />
    </div>
  );
};
