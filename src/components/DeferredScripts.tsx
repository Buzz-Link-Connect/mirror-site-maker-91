import { useEffect } from "react";

/**
 * Loads third-party tags (GTM/GA4, Search Atlas, chat widget) after the page has
 * settled instead of during head parsing. This keeps them off the critical path,
 * which is what was costing ~1s of main-thread blocking on mobile.
 */

const GTM_ID = "GTM-WXJ8XWQ6";
const GA4_ID = "G-6MN8ZKY6C3";
const CHAT_COMPANY_ID = "6a7052cb1a2a748318768304";
const OTTO_UUID = "06f7f975-7be9-4f9e-b792-fcc66d1ff161";

function addScript(attrs: Record<string, string>, inline?: string) {
  const el = document.createElement("script");
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  if (inline) el.text = inline;
  document.head.appendChild(el);
}

function loadAnalytics() {
  const w = window as unknown as Record<string, unknown>;
  if (w.__joTagsLoaded) return;
  w.__joTagsLoaded = true;

  // GTM
  const dataLayer = ((w.dataLayer as unknown[]) ??= []);
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  addScript({ src: `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`, async: "true" });

  // GA4
  addScript({ src: `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`, async: "true" });
  addScript(
    {},
    `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}',{send_page_view:false});`,
  );

  // Search Atlas dynamic optimization
  addScript({
    id: "sa-dynamic-optimization",
    "data-uuid": OTTO_UUID,
    src: "https://aiseo.buzzlink.com.au/scripts/dynamic_optimization.js",
    nowprocket: "",
    "nitro-exclude": "",
    async: "true",
  });
  addScript({
    src: `https://sa.searchatlas.com/api/v2/otto-url-handler/${OTTO_UUID}/?nowprocket`,
    async: "true",
  });
}

function loadChatWidget() {
  const w = window as unknown as Record<string, unknown>;
  if (w.__joChatLoaded) return;
  w.__joChatLoaded = true;
  w.company_id = CHAT_COMPANY_ID;
  addScript({ src: "https://api.nextlevelai.site/widget/widget.js", async: "true" });
}

export function DeferredScripts() {
  useEffect(() => {
    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      loadAnalytics();
      // Chat widget is the heaviest and least urgent — give the page another beat.
      window.setTimeout(loadChatWidget, 1500);
    };

    const schedule = () => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void })
        .requestIdleCallback;
      // Wait a few seconds after load so the page is interactive before any tag runs.
      window.setTimeout(() => {
        if (ric) ric(run, { timeout: 3000 });
        else run();
      }, 3500);
    };

    const onInteract = () => run();
    const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown"];
    events.forEach((e) => window.addEventListener(e, onInteract, { once: true, passive: true }));

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      events.forEach((e) => window.removeEventListener(e, onInteract));
    };
  }, []);

  return null;
}
