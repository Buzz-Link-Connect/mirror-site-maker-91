import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  jsonLd?: Record<string, unknown>;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  ogSiteName?: string;
  ogLocale?: string;
  canonical?: string;
  keywords?: string[];
  robots?: string;
}

function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export const Seo = ({
  title,
  description,
  path,
  jsonLd,
  ogTitle,
  ogDescription,
  ogImage,
  ogType,
  ogSiteName,
  ogLocale,
  canonical,
  keywords,
  robots,
}: SeoProps) => {
  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    if (keywords && keywords.length) setMeta("keywords", keywords.join(", "));
    setMeta("robots", robots || "index, follow");

    const url = canonical || `https://joplumbing.com.au${path ?? window.location.pathname}`;
    if (canonical === "") {
      // Explicitly no canonical (e.g. the 404 page): remove any existing tag.
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }
    const image = ogImage || "https://joplumbing.com.au/og.jpg";
    setMeta("og:title", ogTitle || title, "property");
    setMeta("og:description", ogDescription || description, "property");
    setMeta("og:url", url, "property");
    setMeta("og:type", ogType || "website", "property");
    setMeta("og:site_name", ogSiteName || "J.O. Plumbing", "property");
    setMeta("og:locale", ogLocale || "en_AU", "property");
    setMeta("og:image", image, "property");
    setMeta("og:image:alt", ogTitle || title, "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", ogTitle || title);
    setMeta("twitter:description", ogDescription || description);
    setMeta("twitter:image", image);

    if (canonical !== "") setLink("canonical", url);
  }, [title, description, path, ogTitle, ogDescription, ogImage, ogType, ogSiteName, ogLocale, canonical, keywords, robots]);

  // JSON-LD is rendered into the markup (not injected via effect) so it is
  // present in the server-rendered HTML for crawlers that don't run JS.
  if (!jsonLd) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

