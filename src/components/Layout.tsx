import { useEffect } from "react";
import { Outlet, useLocation } from "@/lib/router-compat";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { StickyCallBar } from "./StickyCallBar";
import { CallbackButton } from "./CallbackButton";
import { pageview } from "@/lib/analytics";
import { SITE } from "@/lib/site";

const wrongPhonePattern = /(?:\+?61\s*)?1800[\s-]*\d{3}[\s-]*\d{3}/g;
const correctTelHref = `tel:${SITE.phone}`;

const restoreCorrectPhoneNumber = () => {
  const body = document.body;
  if (!body) return;

  document.querySelectorAll<HTMLAnchorElement>('a[href^="tel:"]:not([data-external-tel])').forEach((anchor) => {
    if (anchor.getAttribute("href") !== correctTelHref) {
      anchor.setAttribute("href", correctTelHref);
    }
  });

  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();

  while (node) {
    const parent = node.parentElement;
    if (parent && !["SCRIPT", "STYLE", "TEXTAREA", "INPUT"].includes(parent.tagName)) {
      const corrected = node.nodeValue?.replace(wrongPhonePattern, SITE.phoneDisplay);
      if (corrected && corrected !== node.nodeValue) {
        node.nodeValue = corrected;
      }
    }
    node = walker.nextNode();
  }
};

export const Layout = () => {
  const location = useLocation();

  useEffect(() => {
    let queued = false;
    const scheduleRestore = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(() => {
        queued = false;
        restoreCorrectPhoneNumber();
      });
    };

    restoreCorrectPhoneNumber();
    const observer = new MutationObserver(scheduleRestore);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["href"] });

    return () => observer.disconnect();
  }, []);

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
    </div>
  );
};
