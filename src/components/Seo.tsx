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

    setLink("canonical", url);

    let script = document.getElementById("page-jsonld") as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "page-jsonld";
        document.head.appendChild(script);
      }
      script.text = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, jsonLd, ogTitle, ogDescription, ogImage, canonical, keywords]);
  return null;
};
