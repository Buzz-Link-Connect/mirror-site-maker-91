// Analytics helpers. Events go to the GTM dataLayer; Google Tag Manager
// forwards them to the main GA4 property.
declare global {
  interface Window {
    dataLayer: any[];
  }
}

const push = (payload: Record<string, any>) => {
  if (typeof window === "undefined") return;
  (window.dataLayer ??= []).push(payload);
};

export const pageview = (path: string) => {
  if (typeof window === "undefined") return;
  push({
    event: "virtual_page_view",
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
};

export const trackEvent = (
  name: string,
  params: Record<string, any> = {},
) => {
  push({ event: name, ...params });
};
